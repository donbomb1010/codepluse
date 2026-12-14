import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2SwiftCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Swift', 'simulated', [
    {
      id: 'swift-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Swift compiler & Apple/Linux ecosystems, Swift Package Manager, syntax, let vs var, types & Optionals, numeric conversion, I/O, operators, and Unicode Strings.',
      topics: [
        {
          id: 'swift-intro-uses',
          title: 'Introduction to Swift, Safety Philosophy & Modern Platforms',
          chapterTitle: 'Chapter 1: Swift Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['LLVM native speed + Expressive safety', 'ARC deterministic memory', 'iOS/macOS SwiftUI & Linux Server Swift', 'Swift 6 strict concurrency'],
          shortSummary: 'Swift combines native compiled performance with compile-time Optionals, value-type structs, and automatic reference counting (ARC).',
          whyImportant: 'Replacing Objective-C’s unsafe nil messaging with strict Swift Optionals and Copy-on-Write value types eliminates entire classes of iOS crashes.',
          realWorldUse: 'iOS/macOS/visionOS SwiftUI apps, Vapor backend servers, and cross-platform Swift Embedded/Server CLI tools.',
          explanation: [
            'Developed at Apple and open-sourced across Linux and Windows, Swift compiles via LLVM straight into native machine code without a garbage-collector stop-the-world pause.',
            'Swift’s three pillars: **value-type safety** (`Array`, `Dictionary`, `String` are structs with Copy-on-Write!), **Optional null safety** (`String?`), and **protocol-oriented design**.'
          ],
          howItWorks: 'Top-level Swift scripts execute sequentially cleanly with zero boilerplate class wrappers.',
          syntax: 'print("Swift Native Ready")',
          keyRules: ['Prefer immutable `let` constants by default over mutable `var`.', 'Avoid forced unwrapping `!` (`opt!`) in production code.', 'Use value-type `struct` and `enum` before reaching for reference `class`.'],
          commonMistakes: ['Writing semicolons `;` unnecessarily at line ends.', 'Force-unwrapping Optionals with `x!` on network/UI inputs.'],
          terminology: [{ term: 'Copy-on-Write (CoW)', definition: 'Optimization sharing array/dictionary storage on assignment until one copy mutates.' }],
          code: 'let version = 6\nprint("Swift \\(version) Safe & Fast")',
          expectedOutput: 'Swift 6 Safe & Fast',
          lineByLine: [{ line: 'let version = 6', explanation: 'Declares immutable type-inferred integer constant.' }],
          exercise: {
            title: 'Swift Interpolation Greeting',
            question: 'Declare `let platform = "Swift"` and `let year = 2026`, and print `"CodePulse Swift@2026"` using `\\(...)` interpolation.',
            requirements: ['Use let constants and \\() string interpolation'],
            starterCode: 'let platform = "Swift"\nlet year = 2026\n// Print CodePulse Swift@2026\n',
            hint: 'print("CodePulse \\(platform)@\\(year)")',
            testCases: [{ input: '(none)', expectedOutput: 'CodePulse Swift@2026' }],
            solutionCode: 'let platform = "Swift"\nlet year = 2026\nprint("CodePulse \\(platform)@\\(year)")',
            solutionExplanation: 'Swift embeds expressions inside strings cleanly using backslash-paren `\\(...)`.'
          },
          mcqs: [
            { q: 'How does Swift manage heap class lifetimes at runtime without a tracing garbage collector?', opts: ['Manual free()', 'Automatic Reference Counting (ARC) inserted deterministically at compile time', 'JVM', 'Stack only'], ans: 1, exp: 'ARC inserts retain/release instructions at compile time (watch for retain cycles via `weak`!).' },
            { q: 'Are Swift `Array`, `Dictionary`, and `String` reference objects or value types?', opts: ['Reference classes', 'Value-type `struct`s with Copy-on-Write optimization!', 'Raw pointers', 'Tuples'], ans: 1, exp: 'Passing an `Array` to another variable produces independent value semantics cleanly.' },
            { q: 'Which feature guards against null crashes in Swift unlike Objective-C `nil` silent no-ops?', opts: ['try/catch everywhere', 'Compile-time `Optional<T>` (`String?`) requiring explicit unwrapping', 'Runtime exceptions', 'Zero pointers'], ans: 1, exp: 'Calling methods on `String?` fails compilation until unwrapped.' },
            { q: 'Which Swift language version introduced compile-time full data-race checking by default (`@Sendable`, `actor`)?', opts: ['Swift 3', 'Swift 4', 'Swift 6', 'Swift 1'], ans: 2, exp: 'Swift 6 enables complete concurrency checking preventing data races at compile time.' },
            { q: 'Where does Swift run outside Apple iOS/macOS devices?', opts: ['Nowhere', 'Linux & Windows servers (Vapor, Hummingbird, Swift on Server) and WebAssembly!', 'Android UI native only', 'Browser JVM'], ans: 1, exp: 'Official Swift toolchains ship for Ubuntu, Amazon Linux, and Windows.' }
          ]
        },
        {
          id: 'swift-setup-spm',
          title: 'Swift Package Manager (`Package.swift`), Toolchain & Build Configs',
          chapterTitle: 'Chapter 1: Swift Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['swift package init & Package.swift', 'swift build / swift test', 'Debug vs release (-c release)', 'Access control (internal, public, open)'],
          shortSummary: 'Scaffold modular apps/libraries using `Package.swift`, run `swift test`, and respect Swift’s 5 access control levels.',
          whyImportant: 'Default `internal` access keeps multi-module Swift packages encapsulated while `swift test` and `-c release` unlock full LLVM optimizations cleanly!',
          realWorldUse: 'Modular iOS SwiftPM packages, Vapor backends, and open-source Swift libraries.',
          explanation: [
            'Swift Package Manager (`swift package init --type executable`) manages dependencies inside `Package.swift` and locks exact versions inside `Package.resolved`.',
            'Access tiers from tightest to widest: **`private`** (lexical scope), **`fileprivate`** (same file), **`internal`** (default—same module), **`public`** (subclassable only inside defining module), and **`open`** (subclassable everywhere).'
          ],
          howItWorks: 'Separate reusable code cleanly into target libraries inside `Sources/Core/` tested by `Tests/CoreTests/`.',
          syntax: 'public struct TokenConfig { public let port: Int }',
          keyRules: ['Keep helpers `internal` (default) or `private` unless exposing a public module API.', 'Remember public structs get `internal` auto-generated memberwise `init` ONLY unless you write an explicit `public init(...)`!', 'Run benchmarks under `swift run -c release`.'],
          commonMistakes: ['Exporting `public struct User { public let id: Int }` without writing `public init(id: Int)` (other modules cannot construct `User`!).', 'Timing unoptimized debug builds instead of `-c release`.'],
          terminology: [{ term: 'Package.swift', definition: 'Swift source manifest declaring targets, dependencies, and compiler language modes.' }],
          code: 'struct ModuleSpec { let name: String; let targets: Int }\nlet spec = ModuleSpec(name: "CoreKit", targets: 2)\nprint("\\(spec.name):\\(spec.targets)")',
          expectedOutput: 'CoreKit:2',
          lineByLine: [{ line: 'ModuleSpec(name: "CoreKit", targets: 2)', explanation: 'Auto-synthesized internal memberwise initializer works across the same module.' }],
          exercise: {
            title: 'Explicit Public Init Value Config',
            question: 'Define `struct NetCfg { let host: String; init(host: String = "localhost") { self.host = host } }` and print `NetCfg().host` -> `"localhost"`.',
            requirements: ['Write explicit init with default argument cleanly'],
            starterCode: 'struct NetCfg {\n    let host: String\n    // Add init(host: String = "localhost")\n}\nprint(NetCfg().host)',
            hint: 'init(host: String = "localhost") { self.host = host }',
            testCases: [{ input: '(none)', expectedOutput: 'localhost' }],
            solutionCode: 'struct NetCfg {\n    let host: String\n    init(host: String = "localhost") { self.host = host }\n}\nprint(NetCfg().host)',
            solutionExplanation: 'Explicit initializer ensures clean default values and external visibility across modules.'
          },
          mcqs: [
            { q: 'Why can another module NOT initialize `public struct User { public let name: String }` unless an explicit `public init` is written?', opts: ['No init in structs', 'Auto-synthesized memberwise initializers default to `internal` access!', 'Needs class', 'Needs var'], ans: 1, exp: 'Public structs consumed across SwiftPM modules require explicit `public init`.' },
            { q: 'What is the difference between `public` and `open` classes in Swift?', opts: ['Identical', '`open` lets external modules subclass and override methods, whereas `public` prevents subclassing outside the module!', 'open is faster', 'public is file-local'], ans: 1, exp: '`open` grants external subclassing permissions intentionally.' },
            { q: 'Which file locks resolved dependency git commits reproducibly in Swift Package Manager?', opts: ['Package.lock', 'Package.resolved', 'Cargo.lock', 'Podfile'], ans: 1, exp: '`Package.resolved` records exact dependency pins.' },
            { q: 'How does `fileprivate` differ from `private` in modern Swift 4+?', opts: ['Identical', '`private` limits visibility to the enclosing declaration + same-file extensions; `fileprivate` shares across all declarations in the `.swift` file', 'Global file', 'Module-wide'], ans: 1, exp: '`private` pairs cleanly with same-file `extension` helpers.' },
            { q: 'Which flag switches `swift build` / `swift test` to release LLVM optimizations?', opts: ['--prod', '-c release', '--O2', '-fast'], ans: 1, exp: '`swift run -c release` builds optimized native code.' }
          ]
        },
        {
          id: 'swift-hello',
          title: 'Swift Syntax, Semicolons, `///` Doc Comments & Entry Script',
          chapterTitle: 'Chapter 1: Swift Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Whitespace sensitivity on operators!', 'Semicolon omissions & @main', 'Nested block comments /* /* */ */', 'Swift doc /// comments'],
          shortSummary: 'Follow Swift’s strict operator whitespace rules (`a + b` vs `a+b`), nested comments, and clean `@main` entrypoints.',
          whyImportant: 'Swift enforces symmetrical spaces around binary operators (`let x = 1+2` works, yet **`let x = 1+ 2` FAILS compilation** because `1+` looks like a postfix operator!).',
          realWorldUse: 'Clean iOS/SwiftUI app `@main` App structs and error-free operator spacing.',
          explanation: [
            'Swift checks spacing symmetry strictly around operators (`1 + 2` or `1+2`—NEVER `1+ 2`!).',
            'Block comments `/* ... /* nested */ ... */` safely nest cleanly when commenting out large blocks containing inner comments, and `@main` designates app entry structs concisely.'
          ],
          howItWorks: 'Backticks ``let `class` = "A"`` escape reserved Swift keywords cleanly when mapping JSON/Objective-C APIs.',
          syntax: '/// Computes greeting.\nfunc hi(_ name: String) -> String { "Hello \\(name)" }',
          keyRules: ['Keep symmetric spacing around binary operators (`a + b`, `a == b`).', 'Skip semicolons except multiple statements on one line.', 'Use `///` documentation markup with `- Parameter` / `- Returns` for Xcode Quick Help.'],
          commonMistakes: ['Asymmetric `a +b` spacing around prefix/infix `-`/`!` operators!', 'Forgetting Swift implicit single-expression `return` works inside single-line functions and closures cleanly.'],
          terminology: [{ term: 'Operator Spacing Symmetry', definition: 'Swift lexer rule distinguishing prefix (`!x`), postfix (`x!`), and binary (`a + b`) operators by surrounding spaces.' }],
          code: 'func greet(_ name: String) -> String { "Hello \\(name)" }\nprint(greet("Swift"))',
          expectedOutput: 'Hello Swift',
          lineByLine: [{ line: 'func greet(_ name: String) -> String { "Hello \\(name)" }', explanation: 'Implicit single-expression return omits `return` cleanly.' }],
          exercise: {
            title: 'Implicit Single-Expression Greeting',
            question: 'Write `func banner(_ tag: String) -> String` with implicit single-expression return `"Tag:\\(tag)"` and print `banner("Core")`.',
            requirements: ['Use _ unlabeled parameter and implicit single-expression return'],
            starterCode: 'func banner(_ tag: String) -> String {\n    // Implicit single expression\n    ""\n}\nprint(banner("Core"))',
            hint: '"Tag:\\(tag)"',
            testCases: [{ input: '(none)', expectedOutput: 'Tag:Core' }],
            solutionCode: 'func banner(_ tag: String) -> String {\n    "Tag:\\(tag)"\n}\nprint(banner("Core"))',
            solutionExplanation: 'Swift 5.1+ allows omitting `return` on any single-expression function body or getter.'
          },
          mcqs: [
            { q: 'Why does `let y = 5+ 3` throw a Swift compile error while `let y = 5 + 3` compiles cleanly?', opts: ['No + operator', 'Asymmetric whitespace causes Swift’s lexer to parse `5+` as a postfix operator rather than binary `+`!', 'Missing mut', 'Type missing'], ans: 1, exp: 'Put spaces on BOTH sides (or neither) of infix operators.' },
            { q: 'Unlike C/Java, how do nested `/* outer /* inner */ outer */` block comments behave in Swift?', opts: ['Syntax error after inner */', 'Compile cleanly—Swift supports arbitrarily nested multi-line block comments!', 'Deleted inner', 'Preprocessor error'], ans: 1, exp: 'Nested comments let you comment out blocks safely during debugging.' },
            { q: 'Which attribute marks the entry point `struct MyApp` cleanly in Swift 5.3+ without separate `main.swift` boilerplate?', opts: ['@Entry', '@main', '@Bootstrap', '@Runnable'], ans: 1, exp: '`@main` works across SwiftUI Apps and async CLI tools cleanly (`static func main() async`).' },
            { q: 'How do you name a variable matching a Swift keyword (`default` or `repeat`) when interoperating cleanly?', opts: ['_default', 'Wrap in backticks: ``let `default` = true``', '@keyword', 'Impossible'], ans: 1, exp: 'Backtick identifiers escape reserved keywords cleanly.' },
            { q: 'Can single-expression functions (`func sq(_ n: Int) -> Int { n * n }`) omit the `return` keyword?', opts: ['No, closures only', 'Yes—since Swift 5.1, single-expression functions, getters, and closures implicitly return cleanly!', 'Only Void', 'Debug only'], ans: 1, exp: 'Single-expression bodies eliminate unnecessary `return` boilerplate.' }
          ]
        },
        {
          id: 'swift-vars-optionals',
          title: 'Variables (`let` vs `var`), Type Inference & Optionals (`?`, `??`, `if let`)',
          chapterTitle: 'Chapter 1: Swift Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Immutable let vs mutable var', 'Optional<T> unwrap via if let / ??', 'Swift 5.7 shorthand `if let name`!', 'Avoiding ! force unwrap'],
          shortSummary: 'Default bindings to `let`, unwrap Optionals safely via Swift 5.7 `if let x` shorthand and nil-coalescing `??`, and banish force `!`.',
          whyImportant: 'Swift 5.7 introduced concise `if let user { ... }` (and `guard let user else { ... }`) omitting noisy `if let user = user` duplication!',
          realWorldUse: 'Safe iOS JSON parsing, optional view models, and nil-safe dictionary lookups.',
          explanation: [
            '`let` locks constants (AND freezes copied value structs like `[Int]`!). Use `var` only when reassignment or mutation is intended.',
            'Because `Optional<T>` is an actual enum (`case none, case some(Wrapped)`), safely unwrap with `x ?? default` or Swift 5.7+ **`if let x { ... }`** cleanly without `x!` crashes.'
          ],
          howItWorks: 'Optional chaining `user?.address?.city ?? "NA"` collapses nested Optionals to single fallback value cleanly.',
          syntax: 'let nick: String? = "Ada"\nif let nick { print(nick) } // Swift 5.7 shorthand!',
          keyRules: ['Start with `let` everywhere; switch to `var` only when compiler flags an intended mutation.', 'Use Swift 5.7 `if let name` / `guard let name` shorthand cleanly.', 'NEVER use `!` (`value!`) outside tightly verified IBOutlets/static URLs.'],
          commonMistakes: ['Force-unwrapping `Int(userInput)!` crashing the whole iOS app on invalid text.', 'Writing redundant `if let foo = foo` in modern Swift 5.7+.'],
          terminology: [{ term: 'Shorthand Optional Binding (Swift 5.7)', definition: '`if let x { ... }` unwrapping `x` cleanly into a shadowed non-optional `let x`.' }],
          code: 'let input: String? = " Swift "\nlet out = input?.trimmingCharacters(in: .whitespaces) ?? "empty"\nif let input {\n    print("\\(out) len=\\(input.count)")\n}',
          expectedOutput: 'Swift len=7',
          lineByLine: [{ line: 'if let input {', explanation: 'Swift 5.7 shorthand unwraps optional `input` into local non-optional `String`.' }],
          exercise: {
            title: 'Optional Shorthand & Nil-Coalescing Unwrap',
            question: 'Write `unwrapTag(_ raw: String?) -> String` returning `let clean = raw ?? "none"`, unwrap `opt: String? = "ok"` via `if let opt`, and print `"ok | none"`.',
            requirements: ['Use nil-coalescing ?? and Swift 5.7 shorthand if let'],
            starterCode: 'func unwrapTag(_ raw: String?) -> String {\n    // Return raw ?? "none"\n    ""\n}\nlet a: String? = "ok"\nlet b: String? = nil\nprint("\\(unwrapTag(a)) | \\(unwrapTag(b))")',
            hint: 'raw ?? "none"',
            testCases: [{ input: '(none)', expectedOutput: 'ok | none' }],
            solutionCode: 'func unwrapTag(_ raw: String?) -> String {\n    raw ?? "none"\n}\nlet a: String? = "ok"\nlet b: String? = nil\nprint("\\(unwrapTag(a)) | \\(unwrapTag(b))")',
            solutionExplanation: '`??` unwraps Optionals cleanly while providing default fallback only when `nil`.'
          },
          mcqs: [
            { q: 'Which Swift 5.7 syntax cleanly shortens `if let userName = userName`?', opts: ['if userName != nil', '`if let userName { ... }` (auto-shadows unwrapped non-optional variable!)', 'unwrap userName', 'guard userName?'], ans: 1, exp: 'Works equally for `if let`, `guard let`, and `while let`.' },
            { q: 'What happens if `let arr = [1, 2]; arr.append(3)` tries to compile in Swift?', opts: ['Appends cleanly (`arr` reference constant)', 'Compile error: arrays are value structs so `let arr` freezes BOTH binding AND contents!', 'Runtime crash', 'Returns new array'], ans: 1, exp: 'Value semantics mean `let` guarantees deep array immutability cleanly!' },
            { q: 'What lies underneath Swift’s `Int?` (`Optional<Int>`) in the standard library?', opts: ['Special nil pointer hardware', 'An ordinary generic `enum Optional<Wrapped> { case none; case some(Wrapped) }`!', 'Class box', 'NSNull'], ans: 1, exp: 'Optionals can wrap even primitive `Int` and `Bool` with zero null pointers.' },
            { q: 'What is `Int("abc") ?? 0` vs `Int("abc")!` when parsing untrusted input `"abc"`?', opts: ['Both return 0', '`?? 0` returns `0` cleanly while `!` crashes immediately with Fatal error!', 'Both crash', 'Compile error'], ans: 1, exp: 'Never force-unwrap failible `Int(str)` parsers on external strings.' },
            { q: 'Can you unwrap TWO Optionals cleanly in one `if` statement in Swift?', opts: ['Must nest two ifs', 'Yes—comma-separate conditions: `if let a = optA, let b = optB, a > 0 { ... }`!', 'Use &&', 'Tuple only'], ans: 1, exp: 'Multi-clause bindings prevent pyramid of doom cleanly.' }
          ]
        },
        {
          id: 'swift-types-casting',
          title: 'Data Types (`Int`, `Double`, `Decimal`), Explicit Conversions & `as?` Casts',
          chapterTitle: 'Chapter 1: Swift Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Strict numeric constructors Double(x)', 'Decimal / integer cents for money', 'Upcast `as` vs Safe downcast `as?`', 'Any vs AnyObject'],
          shortSummary: 'Convert Swift numbers explicitly (`Double(n)`), protect money calculations from `Double` precision drift, and downcast safely via `as?`.',
          whyImportant: 'Swift rejects even adding `Int + Double` implicitly—AND using `x as? Type` prevents `as!` downcast crashes on dynamic `Any` dictionaries!',
          realWorldUse: 'CoreGraphics `CGFloat` conversions, JSON `Any` safe casting (`as? [String: Any]`), and currency rounding.',
          explanation: [
            'Swift performs zero silent numeric promotions (`let x: Int = 5; let y: Double = 2.0; Double(x) + y` requires explicit **`Double(x)`**!). Notice `Int(3.9)` truncates toward zero cleanly to `3`.',
            'When casting polymorphic `Any` instances, ALWAYS use optional downcast **`as?`** (`if let dict = raw as? [String: Any]`) instead of panicking **`as!`**!'
          ],
          howItWorks: '`Any` matches any type including structs/functions; `AnyObject` matches class instances only.',
          syntax: 'let sum = Double(count) * price\nlet name = raw as? String ?? "NA"',
          keyRules: ['Convert mixed arithmetic explicitly via `Double(n)` / `Int(d)`.', 'Always downcast using safe `as?` (`as!` crashes on mismatch!).', 'Avoid `Float`/`Double` binary floats for banking money—use integer cents or `Decimal`.'],
          commonMistakes: ['Writing `let ratio = 5 / 2.0; let half = total * ratio` mixing `Int` and `Double`.', 'Writing `json["port"] as! Int` crashing when server sends `"8080"` string!'],
          terminology: [{ term: 'Safe Downcast (as?)', definition: 'Conditional type cast returning `Optional<T>` (`nil` on mismatch) instead of trapping.' }],
          code: 'func readInt(_ v: Any) -> Int {\n    if let n = v as? Int { return n }\n    if let s = v as? String, let n = Int(s) { return n }\n    return -1\n}\nprint("\\(readInt(42)) \\(readInt("19")) \\(readInt(true))")',
          expectedOutput: '42 19 -1',
          lineByLine: [{ line: 'if let n = v as? Int', explanation: 'Safely inspects `Any` runtime value returning `nil` rather than crashing on non-Int.' }],
          exercise: {
            title: 'Explicit Numeric Mix & Safe Any Cast',
            question: 'Compute `Double(7) / 2.0` (`3.5`) and safely extract `String` from `let box: Any = "Swift"` with `as? String ?? "miss"`, printing `"3.5 Swift"`.',
            requirements: ['Convert Int to Double explicitly and use safe as? downcast'],
            starterCode: 'let a = 7\nlet box: Any = "Swift"\n// Print Double(a)/2.0 and box as? String ?? "miss"\n',
            hint: 'print("\\(Double(a) / 2.0) \\(box as? String ?? "miss")")',
            testCases: [{ input: '(none)', expectedOutput: '3.5 Swift' }],
            solutionCode: 'let a = 7\nlet box: Any = "Swift"\nprint("\\(Double(a) / 2.0) \\(box as? String ?? "miss")")',
            solutionExplanation: 'Explicit `Double(a)` avoids integer division truncation while `as?` prevents unchecked cast traps.'
          },
          mcqs: [
            { q: 'Why does `let x = 5; let y = 2.5; let z = x + y` fail compilation in Swift?', opts: ['No + on floats', 'Swift requires explicit numeric conversion (`Double(x) + y`) eliminating implicit rounding/width surprises', 'Must use var', 'CGFloat required'], ans: 1, exp: 'Convert explicitly via `Double(x)` or `Int(y)`.' },
            { q: 'What happens if `let x: Any = "hello"; let n = x as? Int` runs?', opts: ['Fatal runtime crash', 'Safely assigns `nil` (`Int?`) to `n` cleanly without trapping!', 'Compile error', 'Returns 0'], ans: 1, exp: 'Safe `as?` turns invalid casts into handleable Optionals.' },
            { q: 'What does `Int(3.9)` vs `Int(-3.9)` return in Swift?', opts: ['4 and -4', '3 and -3 (truncates fractional part toward zero cleanly)', 'Compile error', 'Nil'], ans: 1, exp: '`Int(double)` truncates cleanly toward 0; use `Int(val.rounded())` for rounding.' },
            { q: 'What separates `Any` from `AnyObject` in Swift?', opts: ['Identical', '`Any` holds structs, enums, functions, AND classes; `AnyObject` holds ONLY class reference types!', 'AnyObject includes structs', 'Any deprecated'], ans: 1, exp: '`AnyObject` protocol constraint enables `weak var delegate: MyDelegate?`!' },
            { q: 'Wait—when mixing `Foundation.Decimal` vs `Double` for invoice prices, why prefer `Decimal` or integer cents?', opts: ['Faster GPU', 'Eliminates binary `0.1 + 0.2 == 0.30000000000000004` drift cleanly!', 'Required by SwiftUI', 'Smaller struct'], ans: 1, exp: 'Decimal/minor-unit arithmetic prevents rounding errors on base-10 money.' }
          ]
        },
        {
          id: 'swift-io-operators',
          title: 'Console I/O (`readLine`), Operators, Overflow Rules & Ranges (`..<` / `...`)',
          chapterTitle: 'Chapter 1: Swift Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['readLine() -> String? optional stdin', 'Closed a...b vs Half-open a..<b ranges', 'Checked arithmetic traps vs `&+`', 'Ternary ?: & identity ==='],
          shortSummary: 'Read stdin via `readLine()`, distinguish half-open `0..<n` from closed `1...n` ranges, and understand Swift’s overflow-trapping `+` vs explicit `&+` wrap.',
          whyImportant: 'Notice Swift arithmetic (`+`, `-`, `*`) TRAPS loudly on integer overflow in ALL builds (even Release!) unlike silent C/Java wraparound—catching integer-overflow vulnerabilities automatically!',
          realWorldUse: 'Safe array slicing (`arr[..<idx]`), checked integer math, and interactive CLI stdin scripts.',
          explanation: [
            '`readLine()` returns `String?` cleanly (returning `nil` at EOF) already stripped of newline! Combine `while let line = readLine()` to consume stdin cleanly.',
            'Swift provides closed ranges **`1...5`** (`1..5`), half-open **`0..<5`** (`0..4`), and one-sided **`arr[2...]`** / **`arr[..<3]`**—AND explicit wrapping operators (`&+`, `&-`) only when modular wrap is genuinely wanted.'
          ],
          howItWorks: '`===` / `!==` compare reference class pointer identity (`==` compares values via `Equatable`).',
          syntax: 'let items = Array(0..<4) // [0, 1, 2, 3]',
          keyRules: ['Use `0..<count` cleanly for zero-based sequence indices rather than `0...count - 1`.', 'Remember standard `+`/`-`/`*` traps on overflow; use `&+` strictly for intentional bit-hash wrapping.', 'Avoid postfix `++`/`--` (removed cleanly in Swift 3—write `i += 1`!).'],
          commonMistakes: ['Writing `i++` (removed in Swift 3! Use `i += 1`).', 'Slicing `arr[0...5]` when `arr.count == 3` without clamping (out-of-bounds runtime trap!).'],
          terminology: [{ term: 'Half-Open Range (a..<b)', definition: 'Range covering `a` up to `b - 1` cleanly matching `0..<array.count`.' }],
          code: 'let arr = [10, 20, 30, 40]\nlet sliceSum = arr[1..<3].reduce(0, +)\nlet clamped = 200.clampedDemo\nprint("\\(sliceSum) \\(Array(1...3))")',
          expectedOutput: '50 [1, 2, 3]',
          lineByLine: [{ line: 'arr[1..<3].reduce(0, +)', explanation: 'Sums indices 1 and 2 (`20 + 30`) directly using operator reference `+`.' }],
          exercise: {
            title: 'Range Bounds & Safe Overflow Verification',
            question: 'Sum `0..<5` (`10`) and wrap `UInt8.max &+ 1` (`0`), printing `"10 0"`.',
            requirements: ['Use half-open ..< range and wrapping &+ operator'],
            starterCode: 'let total = (0..<5).reduce(0, +)\nlet wrapped = UInt8.max &+ 1\nprint("\\(total) \\(wrapped)")',
            hint: 'Notice UInt8.max (255) &+ 1 wraps safely to 0 without trapping!',
            testCases: [{ input: '(none)', expectedOutput: '10 0' }],
            solutionCode: 'let total = (0..<5).reduce(0, +)\nlet wrapped = UInt8.max &+ 1\nprint("\\(total) \\(wrapped)")',
            solutionExplanation: 'Demonstrates clean operator reference `.reduce(0, +)` and explicit modular wrapping `&+`.'
          },
          mcqs: [
            { q: 'What happens if `var x: UInt8 = 255; x += 1` executes in a Swift release binary?', opts: ['Wraps silently to 0', 'Traps/crashes deterministically to catch unintended integer overflow bugs (use `&+=` if wrapping IS wanted!)', 'Promotes to UInt16', 'Compile error'], ans: 1, exp: 'Swift protects cryptographic and allocation math by trapping overflow unless explicit `&+` opts into wraparound.' },
            { q: 'Does Swift support `i++` or `--i` increment operators?', opts: ['Yes, everywhere', 'No—removed in Swift 3! Always write explicit `i += 1` or `i -= 1`', 'Only inside loops', 'Only integers'], ans: 1, exp: 'Removing `++` prevented C-style ambiguous side-effect expressions cleanly.' },
            { q: 'What does `let r = (10...5)` do if mistakenly reversed with lower > upper?', opts: ['Counts down 10..5', 'Traps immediately at runtime (`Range requires lowerBound <= upperBound`)—use `(5...10).reversed()`!', 'Empty range quietly', 'Compile error'], ans: 1, exp: 'Always pair ascending bounds `lo...hi` with `.reversed()` when counting down.' },
            { q: 'Why does `arr.indices` beat `0..<arr.count` when indexing slices?', opts: ['Faster math', 'Handles non-zero-based `ArraySlice` indices (`slice = arr[2..<4]` starts at index **`2`**, NOT `0`!!)', 'Returns Optionals', 'Sorts elements'], ans: 1, exp: 'Crucial Swift pitfall: `ArraySlice` preserves the original startIndex `2`, NOT `0`!' },
            { q: 'What does `readLine()` return on standard input end-of-file (EOF)?', opts: ['Empty string ""', '`nil` (`String?`), cleanly ending `while let line = readLine()` loops!', 'Throws IOException', '"EOF"'], ans: 1, exp: '`while let line = readLine()` idiomatic EOF loop requires zero manual stripping.' }
          ]
        },
        {
          id: 'swift-strings-unicode',
          title: 'Extended Grapheme Cluster `String`s, Indexing & Substrings',
          chapterTitle: 'Chapter 1: Swift Foundations',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Grapheme cluster `.count` accuracy', 'Why str[0] integer indexing is forbidden', 'String.Index & Substring slicing', 'Multiline """ """ & trimming'],
          shortSummary: 'Handle human-perceived characters (emojis, combined accents) accurately with Swift’s `Character` grapheme clusters and `String.Index` slicing.',
          whyImportant: 'In Swift, `"👨‍👩‍👧‍👦".count == 1` AND `"e\\u{301}".count == 1`! Because grapheme clusters have variable byte lengths, Swift uses `String.Index` instead of O(n)-hiding `str[0]`!',
          realWorldUse: 'Accurate iOS TextField character limits, prefix/suffix extraction (`dropFirst`, `prefix`), and CSV splitting.',
          explanation: [
            'Notice why `str[0]` does NOT exist on Swift `String`: Swift treats each `Character` as an **Extended Grapheme Cluster** (varying 1–25+ UTF-8 bytes!), so indexing by integer offset could trick devs into writing `O(n^2)` loops silently!',
            'Instead use clean O(1)/O(k) helpers: **`.prefix(n)`**, **`.suffix(n)`**, **`.dropFirst(n)`**, **`.split(separator: ",")`**, and convert `Substring` slices (`String(sub)`) when escaping long source strings so old buffers free cleanly!'
          ],
          howItWorks: '`Substring` shares storage with the parent `String`—wrap `String(sub)` if holding a tiny slice long-term.',
          syntax: 'let tag = String("v2_swift".dropFirst(3))\nlet c = "👨‍👩‍👧".count // 1 grapheme!',
          keyRules: ['Keep character slicing clean using `.prefix()`, `.suffix()`, `.dropFirst()`, `.firstIndex(of:)`, and `.split()`.', 'Convert long-lived `Substring` slices (`String(sub)`) so massive original response strings don’t stay pinned in RAM.', 'Use `s.trimmingCharacters(in: .whitespacesAndNewlines)` (or Swift 5.7 Regex) cleanly.'],
          commonMistakes: ['Holding onto a 5-character `Substring` sliced from a 50MB downloaded JSON string (pins the entire 50MB buffer in ARC memory until converted via `String(sub)`!).', 'Trying `str[i]` integer subscript on Swift String.'],
          terminology: [{ term: 'Extended Grapheme Cluster', definition: 'Single human-perceived Unicode symbol (e.g. combining accent or family emoji) stored cleanly as one Swift `Character`.' }],
          code: 'let url = "https://codepulse.dev"\nlet host = url.hasPrefix("https://") ? String(url.dropFirst(8)) : url\nprint("\\(host) count=\\("café".count)")',
          expectedOutput: 'codepulse.dev count=4',
          lineByLine: [{ line: 'String(url.dropFirst(8))', explanation: 'Safely strips prefix and constructs independent `String` copy cleanly.' }],
          exercise: {
            title: 'Grapheme Count & Substring Extractor',
            question: 'Split `"lang=swift=6"` once via `.split(separator: "=", maxSplits: 1)` into `parts`, print `"\\(parts[0])->\\(parts[1]) len=\\("🚀!".count)"` -> `"lang->swift=6 len=2"`.',
            requirements: ['Use split(separator:maxSplits:1) keeping second = cleanly'],
            starterCode: 'let raw = "lang=swift=6"\n// Split maxSplits: 1 and verify grapheme count of "🚀!"\n_ = raw\n',
            hint: 'let p = raw.split(separator: "=", maxSplits: 1); print("\\(p[0])->\\(p[1]) len=\\("🚀!".count)")',
            testCases: [{ input: '(none)', expectedOutput: 'lang->swift=6 len=2' }],
            solutionCode: 'let raw = "lang=swift=6"\nlet p = raw.split(separator: "=", maxSplits: 1)\nprint("\\(p[0])->\\(p[1]) len=\\("🚀!".count)")',
            solutionExplanation: '`maxSplits: 1` avoids splitting past the first separator while `.count` counts grapheme clusters accurately.'
          },
          mcqs: [
            { q: 'Why does Swift forbid `str[0]` integer indexing directly on `String`?', opts: ['Missing operator', 'Grapheme clusters vary in UTF-8 length, making `str[i]` O(n) scanning—use `String.Index` or `.first` / `.dropFirst()` explicitly!', 'Only ASCII supported', 'Swift 6 only'], ans: 1, exp: 'Swift refuses to hide hidden O(n) character scans behind O(1)-looking `str[i]` syntax.' },
            { q: 'What memory leak trap happens when storing `let small: Substring = huge50MBString.prefix(10)` globally long-term?', opts: ['No issue', '`Substring` retains a strong reference keeping the entire 50MB buffer alive in ARC until wrapped via `String(small)`!', 'Truncates text', 'Crashes UI'], ans: 1, exp: 'Wrap persistent slices inside `String(...)` cleanly.' },
            { q: 'What does `"👨‍👩‍👧".count` return in Swift vs UTF-16 `.length` (`5`–`8`) in Java/JS?', opts: ['8', '1 (`"👨‍👩‍👧"` is ONE combined Extended Grapheme Cluster Character in Swift!)', '3', '11'], ans: 1, exp: 'Swift’s `String` gets human-perceived emoji counts right out of the box!' },
            { q: 'Wait—what happens by default on `"a,,b".split(separator: ",")` in Swift (`omittingEmptySubsequences`)?', opts: ['Returns ["a", "", "b"]', 'Returns `["a", "b"]` because `omittingEmptySubsequences` defaults to `true` (pass `false` when parsing strict CSV empty columns)!', 'Throws error', 'Drops last'], ans: 1, exp: 'Pass `omittingEmptySubsequences: false` whenever blank fields between commas matter!' },
            { q: 'Which check safely compares a Swift `String` to `"admin"` even when trailing accents compose differently (`é` vs `e + \\u{301}`)?', opts: ['UTF-8 byte memcmp only', 'Swift `==` performs canonical Unicode equivalence normalization automatically!', 'Only lowercase', 'Objective-C NSString'], ans: 1, exp: 'Swift `==` treats canonically equivalent Unicode sequences as equal automatically.' }
          ]
        },
        {
          id: 'swift-guard',
          title: '`guard` Early-Exit Statements, `if` Expressions & `switch` Pattern Matching',
          chapterTitle: 'Chapter 2: Control Flow & Functional Swift',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['`guard let ... else { return }` pyramid buster', 'Swift 5.9 `if`/`switch` expressions', 'Exhaustive switch without break', 'Where clauses & tuple/range patterns'],
          shortSummary: 'Eliminate rightward arrow-nesting cleanly using `guard` early exits, and leverage exhaustive `switch` pattern matching plus Swift 5.9 value expressions.',
          whyImportant: '`guard let user else { return }` forces compilers to prove early exit—unlocking `user` in clean flat scope right underneath!',
          realWorldUse: 'iOS ViewModel validators, network response checks, and SwiftUI/UIKit router switches.',
          explanation: [
            'Signature Swift control-flow superpower: **`guard condition else { return / throw / break }`** guarantees the compiler you NEVER fall through when preconditions fail—keeping unwrapped bindings flat across the rest of the function!',
            'Swift `switch` must be exhaustive, NEVER falls through implicitly, matches ranges (`90...100`), tuples (`(let x, 0)`), and `where` guards cleanly—and Swift 5.9+ lets `if`/`switch` directly assign variables!'
          ],
          howItWorks: 'The `else` clause of `guard` must exit its enclosing scope (`return`, `throw`, `break`, `continue`, or fatalError).',
          syntax: 'guard let val = opt, val > 0 else { return -1 }\nlet label = switch score { case 90...100: "A" default: "B" }',
          keyRules: ['Use `guard` cleanly for input validation and optional unwrapping at the top of functions.', 'Never add `break` inside non-empty `switch` cases unless intentionally doing nothing (`case .none: break`).', 'Omit `default:` on closed `enum` switches so new enum cases trigger helpful compiler errors!'],
          commonMistakes: ['Falling out of a `guard` `else` block without `return`/`throw`/`break`/`continue` (compiler rejects!).', 'Adding `default:` on an enum switch silencing future missing-case warnings.'],
          terminology: [{ term: 'guard Statement', definition: 'Swift early-exit gate asserting preconditions and binding non-optional values cleanly into the outer scope.' }],
          code: 'func formatPositive(_ raw: Int?) -> String {\n    guard let n = raw, n > 0 else { return "INVALID" }\n    switch n {\n    case 1...9: return "SINGLE:\\(n)"\n    default: return "MULTI:\\(n)"\n    }\n}\nprint("\\(formatPositive(7)) \\(formatPositive(-2))")',
          expectedOutput: 'SINGLE:7 INVALID',
          lineByLine: [{ line: 'guard let n = raw, n > 0 else { return "INVALID" }', explanation: 'Unwraps and validates condition together before continuing flatly.' }],
          exercise: {
            title: 'Guard Chain & Tuple Switch Router',
            question: 'Write `route(_ code: Int, _ msg: String?) -> String`: guard `let m = msg, !m.isEmpty else { return "EMPTY" }`, switch `code`: `200...299 -> "OK:\\(m)"`, `404 -> "MISSING"`, `default -> "ERR"`. Print `(201, "saved")` and `(404, nil)`.',
            requirements: ['Use guard let with boolean precondition and exhaustive switch'],
            starterCode: 'func route(_ code: Int, _ msg: String?) -> String {\n    // guard let msg non-empty, switch code range\n    return ""\n}\nprint("\\(route(201, "saved")) | \\(route(404, nil))")',
            hint: 'guard let m = msg, !m.isEmpty else { return "EMPTY" }; switch code { case 200...299: return "OK:\\(m)"; case 404: return "MISSING"; default: return "ERR" }',
            testCases: [{ input: '(none)', expectedOutput: 'OK:saved | EMPTY' }],
            solutionCode: 'func route(_ code: Int, _ msg: String?) -> String {\n    guard let m = msg, !m.isEmpty else { return "EMPTY" }\n    switch code {\n    case 200...299: return "OK:\\(m)"\n    case 404: return "MISSING"\n    default: return "ERR"\n    }\n}\nprint("\\(route(201, "saved")) | \\(route(404, nil))")',
            solutionExplanation: 'Guarding early avoids nested `if let` pyramids cleanly.'
          },
          mcqs: [
            { q: 'How does `guard let x = opt else { return }` expose `x` differently from `if let x = opt { ... }`?', opts: ['Inside else only', '`guard` keeps unwrapped `x` cleanly in scope AFTER the statement for the entire enclosing block!', 'Makes x mutable', 'Throws on nil'], ans: 1, exp: 'Eliminating deep nested `if let` pyramids is why `guard` exists!' },
            { q: 'What MUST the `else { ... }` block of a `guard` statement ALWAYS execute?', opts: ['print()', 'Transfer control out of the enclosing scope (`return`, `throw`, `break`, `continue`, or `fatalError()`)', 'Assign default', 'Do nothing'], ans: 1, exp: 'Compiler statically guarantees failure branches never execute subsequent lines.' },
            { q: 'Does Swift `switch` fall through from `case 1:` into `case 2:` automatically like C?', opts: ['Yes', 'No—each `case` breaks automatically cleanly unless `fallthrough` is explicitly written', 'Only ints', 'Requires break;'], ans: 1, exp: 'Stack multiple values on one line cleanly via `case 1, 2:`.' },
            { q: 'What Swift feature arrived in Swift 5.9 letting `let tier = switch score { ... }` return values directly?', opts: ['Ternary extension', '`if` and `switch` expressions!', 'Macros only', 'Guard expressions'], ans: 1, exp: 'Single-expression branches inside `if`/`switch` bind values cleanly without temporary `var`s.' },
            { q: 'What happens if `case 1:` inside Swift `switch` has an empty body (`case 1: case 2: print("hi")`)?', opts: ['Shares body', 'Compile error (`case label in a switch must have at least one executable statement`—write `case 1, 2:`!)', 'Falls through', 'Prints warning'], ans: 1, exp: 'Combine shared match conditions with commas: `case 1, 2:`!' }
          ]
        },
        {
          id: 'swift-loops-control',
          title: 'Loops (`for-in`, `while`, `repeat-while`, `where`) & Labelled Jumps',
          chapterTitle: 'Chapter 2: Control Flow & Functional Swift',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['for-in with `where` filter clause', 'stride(from:to:by:)', 'repeat-while post-test loops', 'outerLoop: break outerLoop'],
          shortSummary: 'Iterate collections concisely using `for item in list where item > 0`, fixed-step `stride`, and `repeat { } while` post-test loops.',
          whyImportant: 'Adding `where` straight onto a `for-in` loop avoids cluttered inner `if !cond { continue }` indentation, and `stride` replaces C `for (i = 0; i < n; i += 2)`!',
          realWorldUse: 'Stepped iteration (`stride`), indexed `enumerated()`, and clean 2D search labels.',
          explanation: [
            'Swift omitted C `for (i=0; ...)` completely in favor of `for x in seq`, **`for x in seq where cond`** (filters right in loop header!), and **`stride(from: 0, to: 10, by: 2)`**!',
            'Notice `do { ... } while` is spelled **`repeat { ... } while cond`** in Swift (since `do { try ... }` starts error handling scopes cleanly).'
          ],
          howItWorks: 'Always prefer `for (idx, val) in arr.enumerated()` or `zip(a, b)` over manual index arithmetic.',
          syntax: 'for n in nums where n > 0 { total += n }\nrepeat { step() } while running',
          keyRules: ['Use `stride(from:to:by:)` or `.reversed()` cleanly for descending or multi-step counts.', 'Use `for x in seq where ...` to keep loop bodies cleanly unnested.', 'Remember `do` in Swift opens `do/catch` error blocks—post-test loops use `repeat { ... } while cond`.'],
          commonMistakes: ['Writing `do { x += 1 } while x < 5` (compile error—Swift uses `repeat { ... } while`!).', 'Indexing `arr[i]` manually over `ArraySlice` forgetting `ArraySlice` starts at offset `slice.startIndex`, not `0` (`for x in slice` or `zip(slice.indices, slice)` avoids the trap!).'],
          terminology: [{ term: 'stride(from:to:by:)', definition: 'Swift standard sequence generator stepping by positive or negative increments cleanly.' }],
          code: 'var sum = 0\nfor x in stride(from: 10, through: 2, by: -2) where x != 6 {\n    sum += x\n}\nprint(sum)',
          expectedOutput: '24',
          lineByLine: [{ line: 'stride(from: 10, through: 2, by: -2) where x != 6', explanation: 'Steps `10, 8, (skip 6), 4, 2` summing `24` cleanly without inner `if`/`continue`.' }],
          exercise: {
            title: 'Stepped Loop & Labelled 2D Exit',
            question: 'Scan `let grid = [[1, 3], [4, -9], [7, 8]]` using `outer: for row in grid` to break out immediately upon finding the first negative (`-9`), and print `"-9"`.',
            requirements: ['Use labelled outer loop break cleanly'],
            starterCode: 'let grid = [[1, 3], [4, -9], [7, 8]]\nvar found = 0\n// Break outer loop immediately on first negative\nprint(found)',
            hint: 'outer: for row in grid { for v in row where v < 0 { found = v; break outer } }',
            testCases: [{ input: '(none)', expectedOutput: '-9' }],
            solutionCode: 'let grid = [[1, 3], [4, -9], [7, 8]]\nvar found = 0\nouter: for row in grid {\n    for v in row where v < 0 {\n        found = v\n        break outer\n    }\n}\nprint(found)',
            solutionExplanation: 'Combines `where` filter directly inside `for-in` with clean `break outer`.'
          },
          mcqs: [
            { q: 'Which Swift syntax runs a loop body at least ONCE before testing continuation?', opts: ['do { ... } while cond', '`repeat { ... } while cond`', 'loop { ... }', 'while true do'], ans: 1, exp: '`do` is reserved for `do { try ... } catch`; loops use `repeat-while`.' },
            { q: 'How do you iterate `10, 8, 6, 4` cleanly descending by 2 in Swift?', opts: ['for i in 10...4 step -2', '`for i in stride(from: 10, through: 4, by: -2)`', 'for i in 10..<4', 'for (var i=10; i>=4; i-=2)'], ans: 1, exp: '`stride(from:through:by:)` steps inclusively cleanly in either direction.' },
            { q: 'What is `for item in items where item.isActive` equivalent to cleanly?', opts: ['Throws error', 'Skips non-active items directly without nesting an `if !item.isActive { continue }` block inside!', 'Filters list permanently', 'Creates copy'], ans: 1, exp: '`where` clauses keep `for` bodies focused and shallow.' },
            { q: 'Wait—what index does `arr.enumerated()` yield when passed an `ArraySlice` `let sub = [10, 20, 30][1...2]`?', opts: ['(1, 20), (2, 30)', 'ALWAYS 0-based counter offsets `(0, 20), (1, 30)`—NOT slice indices! Use `zip(sub.indices, sub)` when real indices are needed!', 'Throws error', 'Reverse'], ans: 1, exp: '`enumerated()` is a 0-based counter, NOT guaranteed collection indices!' },
            { q: 'Can you modify elements cleanly via `for var item in items`?', opts: ['Mutates original items array', 'Mutates ONLY the local `var item` copy because `Array` yields value copies—index `for i in items.indices { items[i] ... }` instead!', 'Compile error', 'Crash'], ans: 1, exp: 'Index via `items.indices` when updating struct elements inside a mutable array.' }
          ]
        }
      ]
    },
    {
      id: 'swift-m2-core',
      title: 'Module 2: Functions, Closures, Collections & Value Semantics',
      description: 'Argument labels, inout params, trailing closures & capture lists, Array/Set/Dictionary, Copy-on-Write, higher-order maps, and recursion.',
      topics: [
        {
          id: 'swift-functions-params',
          title: 'Functions, Argument Labels (`from`/`_`), `inout` & Variadic Params',
          chapterTitle: 'Chapter 2: Functions & Collections',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['External label vs internal parameter name', 'Omitting labels with `_`', '`inout` copy-in copy-out mutation', 'Default & variadic args'],
          shortSummary: 'Design English-like Swift call sites using expressive external argument labels (`move(from: a, to: b)`) and controlled `inout` mutations.',
          whyImportant: 'Swift’s external argument labels make call sites self-documenting (`insert("Ada", at: 0)` instead of mysterious `insert("Ada", 0)` booleans/indices)!',
          realWorldUse: 'iOS UIKit/SwiftUI ergonomic APIs, swapping utilities (`swap(&a, &b)`), and readable domain helpers.',
          explanation: [
            'Every parameter can define TWO names: external label (`from`) seen by callers and internal variable (`source`) used inside the body—or `_` to omit the label at the call site.',
            'Parameters default to immutable `let` constants inside functions; add **`inout`** (`func bump(_ x: inout Int)`) and pass `&val` strictly when mutating caller variables in place.'
          ],
          howItWorks: '`inout` uses deterministic copy-in / copy-out semantics under Swift’s exclusivity rules (never pass the same variable twice as two `inout` args simultaneously!).',
          syntax: 'func move(item name: String, from a: String, to b: String) -> String { "\\(name):\\(a)->\\(b)" }',
          keyRules: ['Follow Swift API Design Guidelines: call sites should read like grammatical English phrases.', 'Pass `&val` explicitly whenever calling an `inout` parameter.', 'Keep mutations small (`mutating func` on structs beats global `inout` functions where applicable).'],
          commonMistakes: ['Passing two references to the same mutable variable (`swap(&arr[i], &arr[i])` -> overlapping `inout` exclusivity crash—use `arr.swapAt(i, j)`!).', 'Using `_` on ALL parameters losing Swift API clarity.'],
          terminology: [{ term: 'Argument Label vs Parameter Name', definition: 'Call-site readability label (`to`) paired cleanly with internal body identifier (`dest`).' }],
          code: 'func clamp(_ x: inout Int, max hi: Int = 100) {\n    if x > hi { x = hi }\n}\nvar score = 150\nclamp(&score, max: 95)\nprint(score)',
          expectedOutput: '95',
          lineByLine: [{ line: 'func clamp(_ x: inout Int, max hi: Int = 100)', explanation: 'Takes mutable `inout` target cleanly with expressive `max:` external label.' }],
          exercise: {
            title: 'Expressive Labels & In-Place Swap',
            question: 'Write `func scale(_ v: inout Int, by factor: Int = 2) { v *= factor }`, apply to `var n = 7` with default factor then `by: 3`, and print `"42"`.',
            requirements: ['Use unlabeled first inout param and default `by` external label'],
            starterCode: 'func scale(_ v: inout Int, by factor: Int = 2) {\n    // Multiply v by factor\n}\nvar n = 7\nscale(&n)\nscale(&n, by: 3)\nprint(n)',
            hint: 'v *= factor',
            testCases: [{ input: '(none)', expectedOutput: '42' }],
            solutionCode: 'func scale(_ v: inout Int, by factor: Int = 2) {\n    v *= factor\n}\nvar n = 7\nscale(&n)\nscale(&n, by: 3)\nprint(n)',
            solutionExplanation: 'Call reads fluently (`scale(&n, by: 3)`) while defaulting smoothly when omitted.'
          },
          mcqs: [
            { q: 'Why does `swap(&arr[0], &arr[1])` FAIL Swift exclusivity checks (`Overlapping accesses to arr`)?', opts: ['Arrays immutable', 'Passing two `&arr[...]` slices simultaneously creates two overlapping `inout` writes on `arr`—use `arr.swapAt(0, 1)`!', 'Only classes work', 'Compiler bug'], ans: 1, exp: '`MutableCollection.swapAt(i, j)` avoids overlapping `inout` exclusivity errors safely.' },
            { q: 'Inside `func send(msg text: String, to recipient: String)`, what identifier does the function body read?', opts: ['msg and to', '`text` and `recipient` (external labels `msg`/`to` appear only at caller sites!)', 'Both', 'Compile error'], ans: 1, exp: 'First word = external label; second word = internal body variable name.' },
            { q: 'What enforces Swift’s Copy-on-Write / Exclusivity guarantee when passing `var x = 5` as `inout`?', opts: ['Thread lock', 'Compiler forbids reading/writing `x` through any other alias while `&x` `inout` access is active!', 'Copies stack', 'Optional'], ans: 1, exp: 'Static + dynamic Law of Exclusivity prevents aliasing corruption cleanly.' },
            { q: 'When is omitting an external label with `_` recommended by Swift API Guidelines?', opts: ['All params', 'First parameter when the function name already supplies the verb/noun cleanly (`remove(_ item)` or `min(a, b)`)', 'Last boolean flags', 'Never'], ans: 1, exp: 'Omit redundant labels cleanly when context is already explicit.' },
            { q: 'Can you pass a `let` constant into an `inout` parameter?', opts: ['Yes, makes local copy', 'Compile error: immutable `let` value cannot pass `&` to `inout`', 'Only structs', 'Only strings'], ans: 1, exp: '`inout` strictly requires mutable `var` lvalues.' }
          ]
        },
        {
          id: 'swift-arrays-sets-dicts',
          title: 'Collections (`Array`, `Set`, `Dictionary`), CoW & Higher-Order Transforms',
          chapterTitle: 'Chapter 2: Functions & Collections',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Value-type CoW collections', 'dict[k, default: 0] clean counting!', 'map, filter, compactMap, reduce', 'Set algebra (intersection, union, subtracting)'],
          shortSummary: 'Master Swift’s CoW collections (`Array`, `Set`, `Dictionary`), crisp `dict[k, default: 0] += 1` counting, and `compactMap` nil filtering.',
          whyImportant: '`Dictionary` subscripts ALWAYS return `Optional<V>`, AND **`dict[word, default: 0] += 1`** eliminates `if dict[word] == nil` checks cleanly in 1 line!',
          realWorldUse: 'SwiftUI list pipelines (`compactMap`), O(1) frequency histograms, and Set tag diffs.',
          explanation: [
            'Because `Array`, `Set`, and `Dictionary` are value structs using **Copy-on-Write**, passing a 10,000-element `Array` across functions is O(1) until one copy mutates!',
            'Count frequencies effortlessly using **`counts[k, default: 0] += 1`**, and transform+drop `nil`s in one pass via **`.compactMap { Int($0) }`**!'
          ],
          howItWorks: '`dict[key]` returns `Value?`; `dict[key] = nil` deletes the entry cleanly!',
          syntax: 'var counts: [String: Int] = [:]\ncounts["swift", default: 0] += 1',
          keyRules: ['Use `dict[key, default: val]` cleanly for counters and grouping buckets.', 'Use `.compactMap` to map AND unwrap/discard `nil` results in one traversal.', 'Note `dict[k] = nil` REMOVES key `k` cleanly from `[String: Any]`.'],
          commonMistakes: ['Writing `var b = a` expecting mutations on `b` to affect `a` (Swift `Array` and `Dictionary` are value types—mutating `b` triggers Copy-on-Write keeping `a` untouched!).', 'Calling `.map { Int($0) }` then `.filter { $0 != nil }.map { $0! }` instead of `.compactMap { Int($0) }`.'],
          terminology: [{ term: 'compactMap', definition: 'Single-pass collection transform mapping elements to `Optional<U>` and keeping only unwrapped non-nil values.' }],
          code: 'let words = ["swift", "ios", "swift", "api"]\nvar freq: [String: Int] = [:]\nfor w in words { freq[w, default: 0] += 1 }\nlet nums = ["5", "bad", "15"].compactMap { Int($0) }\nprint("\\(freq["swift"] ?? 0) \\(nums)")',
          expectedOutput: '2 [5, 15]',
          lineByLine: [{ line: 'freq[w, default: 0] += 1', explanation: 'Safely initializes missing count to 0 and increments in one clean subscript.' }],
          exercise: {
            title: 'Frequency Counter + Sorted Tuple Formatter',
            question: 'Count `["b", "a", "b", "c", "a", "b"]` via `dict[k, default: 0] += 1`, sort keys cleanly with `.sorted { $0.key < $1.key }`, map to `"\\($0.key):\\($0.value)"`, and print `"a:2,b:3,c:1"`.',
            requirements: ['Use Dictionary default subscript and sorted keys'],
            starterCode: 'let items = ["b", "a", "b", "c", "a", "b"]\nvar freq: [String: Int] = [:]\n// Count, sort by key ascending, print "a:2,b:3,c:1"\n_ = items; _ = freq\n',
            hint: 'for w in items { freq[w, default: 0] += 1 }; let out = freq.sorted { $0.key < $1.key }.map { "\\($0.key):\\($0.value)" }.joined(separator: ","); print(out)',
            testCases: [{ input: '(none)', expectedOutput: 'a:2,b:3,c:1' }],
            solutionCode: 'let items = ["b", "a", "b", "c", "a", "b"]\nvar freq: [String: Int] = [:]\nfor w in items { freq[w, default: 0] += 1 }\nlet out = freq.sorted { $0.key < $1.key }.map { "\\($0.key):\\($0.value)" }.joined(separator: ",")\nprint(out)',
            solutionExplanation: 'Combines default-subscript grouping with deterministic key sorting cleanly.'
          },
          mcqs: [
            { q: 'After `var a = [1, 2]; var b = a; b.append(3)`, what is `a.count` in Swift?', opts: ['3', '2 (Swift `Array` uses value semantics with Copy-on-Write—`b` splits cleanly on mutation!)', 'Compile error', 'Nil'], ans: 1, exp: 'Value semantics isolate mutations cleanly between `a` and `b`.' },
            { q: 'What single Swift stdlib transform parses strings to `Int` while dropping invalid `nil` entries cleanly?', opts: ['flatMap', 'compactMap { Int($0) }', 'filterMap', 'mapNotNull'], ans: 1, exp: '`compactMap` unpacks `Optional<T>` smoothly in one traversal.' },
            { q: 'What does executing `scores["Ada"] = nil` do to a `[String: Int]` Dictionary?', opts: ['Sets value to 0', 'Removes key `"Ada"` completely from the dictionary!', 'Compile error', 'Stores NSNull'], ans: 1, exp: 'Assigning `nil` deletes dictionary keys cleanly in Swift.' },
            { q: 'Why pass `[1, 2, 3].lazy.filter(...).map(...).first` on giant arrays before calling `.first`?', opts: ['Thread safe', '`.lazy` stops evaluating after element #1 instead of allocating intermediate mapped arrays for all elements!', 'Sorts faster', 'ARC rule'], ans: 1, exp: 'Lazy sequences mirror Kotlin `asSequence()` / Rust lazy iterators.' },
            { q: 'Which check is O(1) vs O(n) when testing `if allowed.contains(tag)` across 50,000 items?', opts: ['Array is O(1)', '`Set<String>` `.contains()` is O(1) hash lookup whereas `Array.contains()` scans O(n)!', 'Both O(n)', 'Dictionary fails'], ans: 1, exp: 'Store lookup pools inside a `Set` cleanly.' }
          ]
        },
        {
          id: 'swift-closures-arc',
          title: 'Closures, Capture Lists (`[weak self]`) & Retain Cycle Prevention',
          chapterTitle: 'Chapter 2: Functions & Collections',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Trailing closure syntax', 'Shorthand $0, $1', 'Strong reference cycles in escaping closures', '[weak self] & [unowned self]'],
          shortSummary: 'Write crisp trailing closures, understand `@escaping` callbacks, and break ARC memory retain cycles cleanly using `[weak self]` capture lists.',
          whyImportant: 'Closures capture `self` STRONGLY by default—holding an escaping closure on a ViewController/ViewModel leaks BOTH objects forever unless `[weak self]` is added!',
          realWorldUse: 'Network callbacks, NotificationCenter observers, SwiftUI/Combine sinks, and async UI handlers.',
          explanation: [
            'Swift closures shine ergonomically: infer parameter/return types, shorten arguments to `$0`/`$1`, and move the final closure parameter outside parentheses (`items.sorted { $0 < $1 }`).',
            'Important ARC rule: inside `@escaping` stored closures (async network handlers/timers), capture **`[weak self]`** + **`guard let self else { return }`**—while short synchronous non-escaping helpers like `.map`/`withAnimation` NEVER leak and need no `[weak self]`!'
          ],
          howItWorks: 'Capture lists `[x = obj]` snapshot value/reference state at closure creation time rather than referencing mutable variables later.',
          syntax: 'loader.onDone = { [weak self] data in\n    guard let self else { return }\n    self.render(data)\n}',
          keyRules: ['Add `[weak self]` inside escaping/stored closures referencing `self`.', 'Avoid `[unowned self]` unless `self` is mathematically guaranteed to outlive the closure (dangling `[unowned self]` crashes immediately!).', 'Skip noisy `[weak self]` inside short non-escaping `map`/`filter`/`DispatchQueue` calls when lifetime bounds are desired.'],
          commonMistakes: ['Writing `[unowned self]` inside network callbacks when users can dismiss screens mid-flight -> crash on pop!', 'Mutating an outer `var n` captured inside a delayed closure expecting initial value instead of snapshotting `[n]` in the capture list!'],
          terminology: [{ term: 'Capture List ([weak self])', definition: 'Square-bracket header at closure start controlling strong/weak ownership or copying snapshotted values.' }],
          code: 'var x = 10\nlet snap = { [x] in x + 5 }\nx = 99\nprint("\\(snap()) \\(x)")',
          expectedOutput: '15 99',
          lineByLine: [{ line: '{ [x] in x + 5 }', explanation: 'Capture list snapshots value `10` at closure creation time rather than observing later `x = 99`.' }],
          exercise: {
            title: 'Trailing Closure Sort & Capture List Snapshot',
            question: 'Sort `[("b", 2), ("a", 9), ("c", 5)]` descending by `.1` using trailing closure `.sorted { $0.1 > $1.1 }`, format top tag `"a:9"`, and test `[tag]` snapshot capture returning `"a:9"`.',
            requirements: ['Use trailing closure shorthand $0/$1 and capture list [top]'],
            starterCode: 'let rows = [("b", 2), ("a", 9), ("c", 5)]\n// Sort descending by .1 via trailing closure, capture top string cleanly in [top]\n_ = rows\n',
            hint: 'let topRow = rows.sorted { $0.1 > $1.1 }[0]; let top = "\\(topRow.0):\\(topRow.1)"; let fn = { [top] in top }; print(fn())',
            testCases: [{ input: '(none)', expectedOutput: 'a:9' }],
            solutionCode: 'let rows = [("b", 2), ("a", 9), ("c", 5)]\nlet topRow = rows.sorted { $0.1 > $1.1 }[0]\nvar top = "\\(topRow.0):\\(topRow.1)"\nlet snapshot = { [top] in top }\ntop = "mutated"\nprint(snapshot())',
            solutionExplanation: 'Trailing closure simplifies sort comparator while `[top]` preserves the original `"a:9"` despite later mutation.'
          },
          mcqs: [
            { q: 'Why does storing `self.onComplete = { self.refresh() }` inside a `class ViewModel` cause a memory leak under ARC?', opts: ['No leak in Swift', 'Strong reference cycle: `ViewModel` strongly owns `onComplete`, AND `onComplete` strongly captures `self` (`ViewModel`)—refcount never hits 0!', 'Stack overflow', 'Compiler catches always'], ans: 1, exp: 'Break the cycle using `[weak self]` inside the closure capture list.' },
            { q: 'What happens if a closure captures `[unowned self]` and `self` deallocates BEFORE an async response calls the closure?', opts: ['Becomes nil safely', 'Immediate fatal crash! Prefer `[weak self]` + `guard let self else { return }` whenever unsure', 'No-op', 'Leak only'], ans: 1, exp: '`weak` becomes `nil` safely; `unowned` traps like a dangling pointer!' },
            { q: 'Why does `let fn = { [count] in print(count) }` print `0` even after `count = 50` runs before calling `fn()`?', opts: ['Closure error', 'Putting `[count]` in a capture list copies `count`’s value at closure CREATION time rather than capturing the variable box by reference!', 'Needs var', 'Escaping only'], ans: 1, exp: 'Value capture snapshots primitives cleanly at definition time.' },
            { q: 'What does `@escaping` on `func fetch(done: @escaping () -> Void)` tell the Swift compiler?', opts: ['Throws errors', '`done` outlives the `fetch()` function body (stored for async callback), forcing explicit `self.` / `[weak self]` awareness!', 'Runs on GPU', 'Value type only'], ans: 1, exp: 'Non-escaping closures guarantee immediate execution before the call returns.' },
            { q: 'How does multiple-trailing-closure syntax (`Swift 5.3+`) simplify SwiftUI `Button` calls cleanly?', opts: ['Nested braces', 'Omits the first label and labels subsequent trailing closures: `Button { action() } label: { Text("Go") }`', 'Uses tuples', 'Deprecated'], ans: 0, exp: 'Powers ergonomic SwiftUI component APIs everywhere.' }
          ]
        },
        {
          id: 'swift-recursion-enums',
          title: 'Value Enums with Associated Values, `indirect` Trees & Recursion',
          chapterTitle: 'Chapter 2: Functions & Collections',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Associated-value enums (ADT)', 'Recursive `indirect enum` AST trees', 'CaseIterable & raw values', 'Memoized Dictionary DP'],
          shortSummary: 'Build algebraic `enum` types carrying typed payloads per case, model recursive trees cleanly with `indirect enum`, and memoize recursive work.',
          whyImportant: 'Swift `enum`s can even have methods, computed properties, and protocol conformances—and `indirect` enables clean value-type AST/tree enums without class overhead!',
          realWorldUse: 'SwiftUI navigation routes, API `Result<Success, Failure>`, and JSON/AST expressions.',
          explanation: [
            'Swift enums match Rust/Kotlin sealed variants cleanly: `enum Payment { case cash(Int); case card(last4: String, cents: Int) }`.',
            'Recursive enums (like binary math trees) mark **`indirect enum Expr`** so the compiler boxes recursive payloads neatly without infinite struct sizes!'
          ],
          howItWorks: 'Add `: CaseIterable` to parameterless enums to iterate `MyEnum.allCases` cleanly.',
          syntax: 'indirect enum Expr { case val(Int); case add(Expr, Expr) }',
          keyRules: ['Use `enum` with associated values instead of untyped dictionaries or loose boolean flags.', 'Mark recursive enums `indirect` cleanly.', 'Avoid deep > 10k stack recursion—convert long linear steps to iterative loops.'],
          commonMistakes: ['Writing recursive enum `case node(Node, Node)` without `indirect` (compile error: recursive enum is not marked `indirect`).', 'Forgetting `indirect` can apply either to one `case` or the whole `enum`.'],
          terminology: [{ term: 'indirect enum', definition: 'Allows recursive enum cases by storing child enum payloads indirectly on heap cleanly.' }],
          code: 'indirect enum Expr {\n    case num(Int)\n    case add(Expr, Expr)\n    func eval() -> Int {\n        switch self {\n        case .num(let n): return n\n        case .add(let a, let b): return a.eval() + b.eval()\n        }\n    }\n}\nlet tree = Expr.add(.num(4), .add(.num(3), .num(8)))\nprint(tree.eval())',
          expectedOutput: '15',
          lineByLine: [{ line: 'indirect enum Expr', explanation: 'Permits recursive `.add(Expr, Expr)` children cleanly as value enums.' }],
          exercise: {
            title: 'CaseIterable & Associated Value Calculator',
            question: 'Define `enum Op { case sq(Int); case add(Int, Int) }` with `func run() -> Int`, print `Op.sq(6).run()` and `Op.add(10, 5).run()` -> `"36 15"`.',
            requirements: ['Use Swift associated-value enum with instance method switch self'],
            starterCode: 'enum Op {\n    case sq(Int)\n    case add(Int, Int)\n    func run() -> Int {\n        // Switch self exhaustively\n        return 0\n    }\n}\nprint("\\(Op.sq(6).run()) \\(Op.add(10, 5).run())")',
            hint: 'switch self { case .sq(let n): return n * n; case .add(let a, let b): return a + b }',
            testCases: [{ input: '(none)', expectedOutput: '36 15' }],
            solutionCode: 'enum Op {\n    case sq(Int)\n    case add(Int, Int)\n    func run() -> Int {\n        switch self {\n        case .sq(let n): return n * n\n        case .add(let a, let b): return a + b\n        }\n    }\n}\nprint("\\(Op.sq(6).run()) \\(Op.add(10, 5).run())")',
            solutionExplanation: 'Methods attached directly to enums keep domain behavior co-located cleanly with variants.'
          },
          mcqs: [
            { q: 'Why does `enum Tree { case leaf(Int); case node(Tree, Tree) }` fail to compile unless marked `indirect`?', opts: ['No generics', 'Recursive containment implies infinite value size unless `indirect` moves nested payloads into indirect storage!', 'Only classes recurse', 'Missing RawValue'], ans: 1, exp: '`indirect` adds pointer indirection automatically for recursive enum variants.' },
            { q: 'Which protocol gives parameterless Swift enums automatic `.allCases` iteration (`Color.allCases`)?', opts: ['Enumerable', 'CaseIterable', 'Iterable', 'Sequence'], ans: 1, exp: 'Conformance to `CaseIterable` synthesizes `.allCases` array cleanly.' },
            { q: 'How does `Color(rawValue: "blue")` behave on `enum Color: String { case red, blue }`?', opts: ['Throws', 'Returns `Optional<Color>` (`Color?`), yielding `nil` safely on unknown strings!', 'Returns red', 'Compile error'], ans: 1, exp: 'Failable `init?(rawValue:)` eliminates invalid-enum runtime crashes.' },
            { q: 'Why do Swift `enum`s NOT require a separate `data class` wrapper like Kotlin `sealed interface`?', opts: ['Less type safe', 'Every Swift `enum` case natively accepts custom associated tuples/fields directly inside one declaration!', 'Only 1 field', 'JVM rule'], ans: 1, exp: 'Swift enums are first-class Algebraic Data Types out of the box.' },
            { q: 'What happens if you attach `static func` or `var` computed properties inside a Swift `enum`?', opts: ['Compile error', 'Allowed natively—making Swift enums clean self-contained domain types (only stored instance `var` properties are disallowed)!', 'Deprecated', 'Classes only'], ans: 1, exp: 'Computed properties and methods work seamlessly on enums.' }
          ]
        },
        {
          id: 'swift-struct-prod',
          title: 'Value `struct` vs Reference `class`, `mutating`, Property Observers (`didSet`) & Protocols',
          chapterTitle: 'Chapter 3: Value Modeling, Protocols & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Value struct default over class', '`mutating func` vs pure returns', 'Property observers willSet / didSet', 'Equatable / Hashable synthesis'],
          shortSummary: 'Default to Swift `struct` value types with compiler-synthesized `Equatable`/`Hashable`, explicit `mutating func`, and clean `didSet` observers.',
          whyImportant: 'In Swift, **`struct` beats `class`** by default: zero ARC retain/release traffic, zero accidental shared mutation across threads, and automatic `Equatable`/`Hashable`/`Codable` synthesis!',
          realWorldUse: 'SwiftUI `View`s (all `struct`s!), data models, and thread-safe state snapshots.',
          explanation: [
            'Apple’s core guideline: **choose `struct` first!** Use `class` ONLY when identity (`===`), reference sharing (`Observable`/`UIView`), `deinit`, or Cocoa Objective-C interop is required.',
            'Methods modifying struct fields MUST declare **`mutating func`**, and property observers **`didSet { count = max(0, count) }`** run cleanly after initialization!'
          ],
          howItWorks: 'Notice `didSet` does NOT trigger during `init()`—only on subsequent assignments!',
          syntax: 'struct Counter: Equatable {\n    var val: Int = 0\n    mutating func inc() { val += 1 }\n}',
          keyRules: ['Prefer `struct` over `class` for models and SwiftUI state.', 'Conform structs cleanly to `Equatable`, `Hashable`, and `Sendable` when stored/passed across concurrency.', 'Remember `willSet`/`didSet` do NOT fire inside `init()`.'],
          commonMistakes: ['Writing a `class User` needlessly when value `struct User: Equatable, Codable` eliminates retain cycles completely!', 'Modifying a struct field inside a method missing `mutating`.'],
          terminology: [{ term: 'mutating func', definition: 'Struct/enum method modifier permitting in-place `self` modification only on `var` instances.' }],
          code: 'struct Wallet: Equatable {\n    var cents: Int = 0 {\n        didSet { if cents < 0 { cents = 0 } }\n    }\n    mutating func add(_ n: Int) { cents += n }\n}\nvar w = Wallet(cents: 50)\nw.add(25)\nprint("\\(w.cents) \\(w == Wallet(cents: 75))")',
          expectedOutput: '75 true',
          lineByLine: [{ line: 'mutating func add(_ n: Int)', explanation: 'Explicitly opts into modifying `self.cents` cleanly on mutable `var w`.' }],
          exercise: {
            title: 'Immutable & Mutating Value Struct Modeling',
            question: 'Create `struct Box: Equatable { var items: Int; mutating func push(_ n: Int) { items += n } }`, create `var a = Box(items: 3)`, assign `let b = a` (copy!), call `a.push(4)`, and print `"a=\\(a.items) b=\\(b.items)"` -> `"a=7 b=3"`.',
            requirements: ['Demonstrate independent value-struct semantics on struct assignment + mutating func'],
            starterCode: 'struct Box: Equatable {\n    var items: Int\n    // Add mutating func push(_ n: Int)\n}\nvar a = Box(items: 3)\nlet b = a\na.push(4)\nprint("a=\\(a.items) b=\\(b.items)")',
            hint: 'mutating func push(_ n: Int) { items += n }',
            testCases: [{ input: '(none)', expectedOutput: 'a=7 b=3' }],
            solutionCode: 'struct Box: Equatable {\n    var items: Int\n    mutating func push(_ n: Int) { items += n }\n}\nvar a = Box(items: 3)\nlet b = a\na.push(4)\nprint("a=\\(a.items) b=\\(b.items)")',
            solutionExplanation: 'Value-type copying ensures mutating `a` leaves `b` isolated cleanly.'
          },
          mcqs: [
            { q: 'Why does Swift synthesize `Equatable` (`==`) and `Hashable` automatically for a `struct Point { let x: Int; let y: Int }` when declared `: Equatable, Hashable`?', opts: ['Uses pointer compare', 'All stored fields (`Int`) already conform to `Equatable`/`Hashable`, so compiler auto-generates fieldwise checks!', 'Needs Objective-C', 'Only classes'], ans: 1, exp: 'Zero boilerplate `==` and hashing for value structs (classes require manual `==` + `hash(into:)`!).' },
            { q: 'When MUST you choose `class` (or `actor`) instead of `struct` in Swift?', opts: ['For every model DTO', 'When shared mutable identity (`===`), inheritance, `deinit` cleanup hooks, or weak references are needed!', 'For arrays', 'For SwiftUI View'], ans: 1, exp: 'SwiftUI `View`s and pure models should stay lightweight value `struct`s.' },
            { q: 'What happens if you try calling `w.add(10)` (`mutating func`) on `let w = Wallet(cents: 50)`?', opts: ['Modifies w anyway', 'Compile error: cannot use mutating member on immutable value `w` (`let`!)—change to `var w`', 'Runtime trap', 'Makes a copy'], ans: 1, exp: '`let` protects value structs deeply from accidental mutations.' },
            { q: 'Does `didSet { clamp() }` trigger when `Wallet(cents: -5)` sets initial property value inside `init()`?', opts: ['Yes, always', 'No—Swift `willSet` and `didSet` observers skip initial assignments inside `init()`!', 'Only classes', 'Only structs'], ans: 1, exp: 'Validate initial state explicitly inside `init()` as well if invariants apply on creation.' },
            { q: 'What memory overhead does an unused `struct Rect { var w, h: Double }` allocate on heap vs `class Rect`?', opts: ['Both heap', '`struct Rect` sits inline on the stack (or container array buffer) with ZERO heap alloc or ARC overhead!', 'More heap', '2x memory'], ans: 1, exp: 'Inline value storage avoids pointer indirection and refcount updates completely.' }
          ]
        },
        {
          id: 'swift-protocols-ext',
          title: 'Protocol-Oriented Programming (`protocol`, `extension`, Generics & `some`/`any`)',
          chapterTitle: 'Chapter 3: Value Modeling, Protocols & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Protocols & default extension impls!', 'Associated types (`associatedtype`)', '`some Protocol` vs `any Protocol` (Swift 5.6+)', 'Retroactive extension conformances'],
          shortSummary: 'Compose shared reusable behaviors horizontally using Swift `protocol` extensions, generics (`some P`), and explicit boxed existentials (`any P`).',
          whyImportant: 'Protocol Extensions let you add default method implementations EVEN TO BUILT-IN `Int`/`Array`/`String` types—without inheritance coupling!',
          realWorldUse: 'SwiftUI `some View` opaque returns, heterogeneous `[any Shape]` arrays, and mockable API services.',
          explanation: [
            'In Swift, you don’t need deep abstract base classes: declare a `protocol Describable { var tag: String { get } }` and provide default methods right inside **`extension Describable { func upperTag() -> String { tag.uppercase() } }`**!',
            'Understand Swift 5.6/5.7’s crisp split: **`some P`** (static opaque type—fast, compiler knows concrete type, powers SwiftUI `var body: some View`) vs **`any P`** (dynamic existential box allowing mixed concrete types inside `[any P]`)!'
          ],
          howItWorks: 'IMPORTANT Swift quirk: methods declared ONLY inside a `protocol extension` (NOT listed in the `protocol` body itself) use STATIC dispatch rather than dynamic override!',
          syntax: 'protocol Area { func area() -> Double }\nfunc show(_ s: some Area) { print(s.area()) }',
          keyRules: ['List customizable methods inside the `protocol` body before giving default bodies in `extension`, so overrides dispatch dynamically!', 'Default to static `some Protocol` parameters/returns before reaching for boxed `any Protocol`.', 'Use protocols + extensions to avoid inheritance hierarchies on value structs.'],
          commonMistakes: ['Putting a method ONLY in `extension MyProto` (missing requirement in `protocol MyProto`) and wondering why subclass override didn’t run on a `any MyProto` variable!', 'Using `any View` unnecessarily where `some View` avoids existential boxing.'],
          terminology: [{ term: 'some vs any Protocol (Swift 5.7+)', definition: '`some P` preserves one concrete hidden static type (zero boxing); `any P` creates an existential box holding varied types at runtime.' }],
          code: 'protocol Summable { var score: Int { get } }\nextension Summable { func doubled() -> Int { score * 2 } }\nstruct Player: Summable { let score: Int }\nfunc show(_ x: some Summable) { print(x.doubled()) }\nshow(Player(score: 21))',
          expectedOutput: '42',
          lineByLine: [{ line: 'func show(_ x: some Summable)', explanation: 'Accepts any `Summable` statically with zero existential boxing overhead.' }],
          exercise: {
            title: 'Protocol Extension Default + Heterogeneous Array',
            question: 'Create `protocol Priced { var cents: Int { get } }`, `extension Priced { func formatted() -> String { "\\(cents)c" } }`, struct `Fee: Priced { let cents: Int }`, sum `[any Priced]` `[Fee(15), Fee(25)]` -> print `"40c"` via `.formatted()`.',
            requirements: ['Use protocol + extension default method + any Priced collection'],
            starterCode: 'protocol Priced { var cents: Int { get } }\nextension Priced { func formatted() -> String { "\\(cents)c" } }\nstruct Fee: Priced { let cents: Int }\nlet items: [any Priced] = [Fee(15), Fee(25)]\n// Sum cents, wrap in Fee(total), and print formatted()\n',
            hint: 'let total = items.reduce(0) { $0 + $1.cents }; print(Fee(cents: total).formatted())',
            testCases: [{ input: '(none)', expectedOutput: '40c' }],
            solutionCode: 'protocol Priced { var cents: Int { get } }\nextension Priced { func formatted() -> String { "\\(cents)c" } }\nstruct Fee: Priced { let cents: Int }\nlet items: [any Priced] = [Fee(15), Fee(25)]\nlet total = items.reduce(0) { $0 + $1.cents }\nprint(Fee(cents: total).formatted())',
            solutionExplanation: 'Protocol extension supplies shared formatting cleanly while `[any Priced]` stores conforming types together.'
          },
          mcqs: [
            { q: 'Why does `protocol Animal { }` + `extension Animal { func sound() -> String { "..." } }` fail dynamic override on `let a: any Animal = Dog()` unless `func sound() -> String` ALSO sits inside `protocol Animal`?!', opts: ['Swift compiler bug', 'Extension-only methods lacking a protocol requirement witness use STATIC dispatch based on variable type `Animal`, NOT `Dog`!', 'Needs class', 'Needs public'], ans: 1, exp: 'Declare customizable methods inside `protocol { ... }` AND default implementations inside `extension`!' },
            { q: 'How does `func makeBox() -> some Shape` differ cleanly from `func makeBox() -> any Shape`?', opts: ['Identical', '`some Shape` guarantees ONE concrete hidden type enabling inlining/Equatable, whereas `any Shape` boxes heterogeneous dynamic values at runtime!', 'any is faster', 'some allows mutating types'], ans: 1, exp: 'SwiftUI uses `some View` specifically for static diffing speed.' },
            { q: 'Can you add a computed property/method retroactively onto Swift’s built-in `Int` or `Array` using `extension Int`?', opts: ['No, final type', 'Yes—`extension` adds methods cleanly to ANY type including stdlib/system types (just no stored properties)!', 'Only classes', 'Only Objective-C'], ans: 1, exp: 'Extensions add methods, computed properties, initializers, and protocol conformances everywhere cleanly.' },
            { q: 'What constraint restricts a generic array helper `extension Array where Element: Numeric`?', opts: ['Compile error', 'Conditional extension making `.sum()` available ONLY when elements conform to `Numeric`!', 'Applies to Any', 'Copies array'], ans: 1, exp: 'Conditional conformances (`extension Array: Equatable where Element: Equatable`) keep Swift’s stdlib clean.' },
            { q: 'Why did Swift 5.6 introduce the explicit `any` keyword (`[any Codable]` vs old `[Codable]`)?', opts: ['Shorter word', 'Makes existential heap-boxing cost visible explicitly in source code instead of hiding it!', 'Deprecated protocols', 'Concurrency lock'], ans: 1, exp: 'Swift 6 requires explicit `any Protocol` syntax for existential types.' }
          ]
        }
      ]
    },
    {
      id: 'swift-m3-intermediate',
      title: 'Module 3: Error Handling, Generics, File I/O & Modular Design',
      description: 'Throwing functions (throws/try/catch/defer) & typed throws (Swift 6), generics & where constraints, inheritance/classes vs structs, FileManager/URL paths, and SwiftPM modules.',
      topics: [
        {
          id: 'swift-errors-closures',
          title: 'Error Handling (`throws`, `do`/`try`/`catch`, `Result`, Typed Throws & `defer`)',
          chapterTitle: 'Chapter 3: Errors, Generics & System I/O',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Error enum conforming to Error', 'do { try ... } catch & `try?` / `Result(catching:)`', 'Swift 6 typed throws(MyError)', 'LIFO `defer` cleanup'],
          shortSummary: 'Model failure cases as clean Swift `Error` enums, handle calls safely with `do/try/catch` or `try?`, and ensure cleanup via LIFO `defer`.',
          whyImportant: 'Every throwing call in Swift MUST be marked explicitly with `try` right at the call site—eliminating surprise hidden exceptions!',
          realWorldUse: 'JSON decoding errors, network retries, file locking cleanup (`defer`), and Swift 6 typed error contracts.',
          explanation: [
            'Define domain errors cleanly with **`enum AppError: Error { case empty, outOfRange(Int) }`**. Callers see `try` explicitly at every throwing statement and handle them via `do { ... } catch AppError.empty { ... }`, `try?` (turns failure into `nil`), or `Result { try ... }`.',
            'Use **`defer { file.close() }`** directly after opening resources—running cleanly in LIFO order even when errors throw!'
          ],
          howItWorks: 'Swift 6 added `throws(MyError)` typed throws for embedded/library boundaries needing exact error types.',
          syntax: 'enum BadInput: Error { case neg }\nfunc check(_ n: Int) throws -> Int { if n < 0 { throw BadInput.neg }; return n }',
          keyRules: ['Avoid `try!` except guaranteed static literals (`Bundle.main` JSON fixtures in tests).', 'Prefer `do { try ... } catch` or `try?` (or `Result`) on user/network boundaries.', 'Put `defer` immediately after acquiring resources so cleanup always executes on early returns or throws.'],
          commonMistakes: ['Writing `try! JSONDecoder().decode(...)` on untrusted network data crashing the app cleanly!', 'Swallowing errors silently via empty `catch {}` without logging or recovery.'],
          terminology: [{ term: 'Explicit try Marking', definition: 'Swift rule forcing visible `try`/`try?` at every call expression capable of throwing.' }],
          code: 'enum MathErr: Error { case divZero }\nfunc divide(_ a: Int, _ b: Int) throws -> Int {\n    guard b != 0 else { throw MathErr.divZero }\n    return a / b\n}\nlet ok = (try? divide(20, 4)) ?? -1\nlet bad = (try? divide(5, 0)) ?? -1\nprint("\\(ok) \\(bad)")',
          expectedOutput: '5 -1',
          lineByLine: [{ line: '(try? divide(5, 0)) ?? -1', explanation: 'Converts thrown error safely into `nil` and defaults via `??`.' }],
          exercise: {
            title: 'Do-Catch & LIFO Defer Tracker',
            question: 'Write `parsePos(_ s: String) throws -> Int` throwing `ParseErr.invalid` if `Int(s)` fails or `<= 0`; catch with `do/try/catch` printing `"OK:8"` for `"8"` and `"ERR"` for `"-3"`.',
            requirements: ['Define enum Error, throw via guard, handle with do/try/catch'],
            starterCode: 'enum ParseErr: Error { case invalid }\nfunc parsePos(_ s: String) throws -> Int {\n    // Throw ParseErr.invalid if not int > 0\n    return 0\n}\nfunc run(_ s: String) -> String {\n    do { return "OK:\\(try parsePos(s))" } catch { return "ERR" }\n}\nprint("\\(run("8")) \\(run("-3"))")',
            hint: 'guard let n = Int(s), n > 0 else { throw ParseErr.invalid }; return n',
            testCases: [{ input: '(none)', expectedOutput: 'OK:8 ERR' }],
            solutionCode: 'enum ParseErr: Error { case invalid }\nfunc parsePos(_ s: String) throws -> Int {\n    guard let n = Int(s), n > 0 else { throw ParseErr.invalid }\n    return n\n}\nfunc run(_ s: String) -> String {\n    do { return "OK:\\(try parsePos(s))" } catch { return "ERR" }\n}\nprint("\\(run("8")) \\(run("-3"))")',
            solutionExplanation: 'Combines enum `Error`, `guard` throw, and exhaustive `do/try/catch` boundary.'
          },
          mcqs: [
            { q: 'What is the danger of `try! decoder.decode(User.self, from: data)` in an iOS/server app?', opts: ['Slows decode', 'Crashes the entire app immediately if remote JSON ever omits or changes one expected field!', 'Returns nil', 'Compile warning'], ans: 1, exp: 'Handle decode errors via `do { try ... } catch` cleanly.' },
            { q: 'Wait—in Swift, if a throwing closure `items.map { try parse($0) }` runs, does `items.map` ITSELF throw?', opts: ['No, hides error', 'Yes! Standard methods marked `rethrows` throw ONLY when caller passes a throwing closure!', 'Always throws', 'Compile error'], ans: 1, exp: '`rethrows` avoids wrapping non-throwing `map` calls in pointless `try` blocks.' },
            { q: 'In what order do two `defer` blocks inside one function run when `throw` fires?', opts: ['FIFO top-down', 'LIFO bottom-up (last-declared `defer` executes first cleanly!)', 'Skipped on throw', 'Only first runs'], ans: 1, exp: 'Identical to Go LIFO `defer` cleanup semantics.' },
            { q: 'Which feature introduced in Swift 6 lets a function signature specify the exact error enum (`func load() throws(ParseErr) -> Data`)?', opts: ['Checked throws', 'Typed throws (`throws(ConcreteError)`) cleanly avoiding untyped `any Error` boxing!', 'Result alias only', 'throwable trait'], ans: 1, exp: 'Typed throws makes `catch` blocks exhaustively aware of exact error cases cleanly.' },
            { q: 'What happens if you put a `return` statement INSIDE a `defer { ... }` block?', opts: ['Overrides function return', 'Compile error: Swift forbids transferring control out of a `defer` block (`return`, `break`, `throw`)!', 'Warning only', 'Infinite loop'], ans: 1, exp: '`defer` stays cleanly scoped strictly to teardown actions.' }
          ]
        },
        {
          id: 'swift-generics-where',
          title: 'Generics (`<T: Equatable>`), Primary Associated Types & `where` Clauses',
          chapterTitle: 'Chapter 3: Errors, Generics & System I/O',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Generic types & functions', '`where` constraints & conditional conformance', 'Primary associated types `Collection<String>` (5.7)', 'Equatable vs Comparable'],
          shortSummary: 'Author fast unboxed Swift generics constrained with `Equatable`, `Comparable`, and Swift 5.7 primary associated types (`some Collection<Int>`).',
          whyImportant: 'Swift specializes generics cleanly at compile time AND Swift 5.7 **`some Collection<String>`** eliminates verbose `where C.Element == String` boilerplate!',
          realWorldUse: 'Reusable caches, repository protocols (`Store<Item>`), and generic SwiftUI View components.',
          explanation: [
            'Constrain type parameters inline (`func findIndex<T: Equatable>(_ target: T, in items: [T]) -> Int?`) or via trailing **`where`** clauses when tying multiple associated types together.',
            'Swift 5.7 introduced **Primary Associated Types** (`protocol Collection<Element>`), letting you write ultra-clean **`func total(_ nums: some Collection<Int>) -> Int`**!'
          ],
          howItWorks: 'Unlike Java type erasure, Swift reifies generic type metadata at runtime and specializes hot generic loops natively.',
          syntax: 'func sumNums(_ c: some Collection<Int>) -> Int { c.reduce(0, +) }',
          keyRules: ['Constrain generics cleanly to minimal protocols (`Equatable`, `Comparable`, `Hashable`, `Sendable`).', 'Use Swift 5.7 `some Collection<T>` syntax when writing sequence/collection utilities.', 'Remember `Comparable` extends `Equatable` automatically.'],
          commonMistakes: ['Comparing `a == b` inside `<T>` without `: Equatable` constraint.', 'Overusing `any Collection` instead of static `some Collection<T>`.'],
          terminology: [{ term: 'Primary Associated Type', definition: 'Swift 5.7 angle-bracket syntax (`Collection<Element>`) allowing clean `some Collection<Int>` constraints.' }],
          code: 'func sumAll(_ nums: some Collection<Int>) -> Int { nums.reduce(0, +) }\nprint("\\(sumAll([1, 2, 3])) \\(sumAll(Set([10, 20])))")',
          expectedOutput: '6 30',
          lineByLine: [{ line: 'func sumAll(_ nums: some Collection<Int>)', explanation: 'Works seamlessly on BOTH `[Int]` Arrays and `Set<Int>` without conversions!' }],
          exercise: {
            title: 'Generic Bounded Clamp Helper',
            question: 'Write `func clampVal<T: Comparable>(_ v: T, lo: T, hi: T) -> T` returning `min(max(v, lo), hi)`, test `-5` clamped `[0, 100]` (`0`) and `"z"` clamped `["a", "m"]` (`"m"`), printing `"0 m"`.',
            requirements: ['Constrain generic parameter with T: Comparable'],
            starterCode: 'func clampVal<T: Comparable>(_ v: T, lo: T, hi: T) -> T {\n    // Return bounded value\n    return v\n}\nprint("\\(clampVal(-5, lo: 0, hi: 100)) \\(clampVal("z", lo: "a", hi: "m"))")',
            hint: 'min(max(v, lo), hi)',
            testCases: [{ input: '(none)', expectedOutput: '0 m' }],
            solutionCode: 'func clampVal<T: Comparable>(_ v: T, lo: T, hi: T) -> T {\n    min(max(v, lo), hi)\n}\nprint("\\(clampVal(-5, lo: 0, hi: 100)) \\(clampVal("z", lo: "a", hi: "m"))")',
            solutionExplanation: 'Single `Comparable` generic handles integers, floats, Dates, and Strings with zero duplication.'
          },
          mcqs: [
            { q: 'Which single Swift 5.7 parameter signature accepts BOTH `[Int]`, `Set<Int>`, AND `ArraySlice<Int>` cleanly?', opts: ['nums: [Int]', '`nums: some Collection<Int>`', 'nums: Array<Int>', 'nums: Any'], ans: 1, exp: 'Primary associated types make generic `Collection` inputs clean and fast.' },
            { q: 'Does `struct Pair<T: Hashable>` automatically conform to `Equatable` as well?', opts: ['No, must list both', 'Yes—`Hashable` inherits `Equatable` in Swift stdlib (and `Comparable` also inherits `Equatable`!)', 'Only classes', 'Swift 6 only'], ans: 1, exp: 'Protocol hierarchy links `Comparable` -> `Equatable` and `Hashable` -> `Equatable`.' },
            { q: 'Wait—when should you conform a custom `struct` to `Sendable`?', opts: ['Never', 'When instances cross Swift concurrency actor/Task boundaries cleanly (value structs whose fields are `Sendable` conform implicitly inside the same module!)', 'Only arrays', 'Only actors'], ans: 1, exp: '`Sendable` proves cross-concurrency safety cleanly at compile time.' },
            { q: 'What syntax declares a protocol `Repository` whose stored item type varies per implementor?', opts: ['protocol Repository<Item> only', 'Use `associatedtype Item` inside `protocol Repository` (optionally `<Item>` in Swift 5.7+ for primary associated type!)', 'template<Item>', 'Any only'], ans: 1, exp: '`associatedtype` decouples concrete store types cleanly.' },
            { q: 'Why does Swift `Dictionary<Key, Value>` require `Key: Hashable`?', opts: ['Sorting', 'Buckets compute integer hashes via `Hasher` and resolve collisions via `Equatable` `==`', 'UTF-8 conversion', 'ARC refcount'], ans: 1, exp: 'Only `Hashable` types can act as Set elements or Dictionary keys.' }
          ]
        },
        {
          id: 'swift-classes-inheritance',
          title: 'Reference `class`es, `final`, Inheritance (`override`), `weak` & `deinit`',
          chapterTitle: 'Chapter 3: Errors, Generics & System I/O',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Classes reference identity (===)', 'Marking non-subclassed classes `final`', 'Designated vs convenience init', 'Breaking delegate retain cycles with `weak`'],
          shortSummary: 'Use `class` cleanly when shared reference identity or `deinit` is needed, mark leaf classes `final` for devirtualization speed, and keep delegates `weak`.',
          whyImportant: 'Leaving delegates `var delegate: MyDelegate?` (strong instead of **`weak var`**) silently leaks whole UI screens in iOS memory forever!',
          realWorldUse: 'UIKit ViewControllers, `@Observable` SwiftUI models, network session delegates, and resource handles with `deinit`.',
          explanation: [
            'Mark classes **`final class ViewModel`** whenever subclassing isn’t designed—Swift then eliminates virtual vtable lookups completely AND improves compile times!',
            'Use **`weak var delegate: SomeClassProtocol?`** (where protocol inherits `: AnyObject`) so two-way parent/child references clean up immediately via **`deinit`** when owners vanish!'
          ],
          howItWorks: 'Two-phase initialization enforces assigning all child stored properties BEFORE calling `super.init()`, unlike Java!',
          syntax: 'final class Box { let n: Int; init(_ n: Int) { self.n = n } }',
          keyRules: ['Mark classes `final` by default unless intentionally designed for subclassing.', 'Declare delegates as `weak var` (`protocol FooDelegate: AnyObject`) to prevent retain cycles.', 'Assign all derived class stored properties BEFORE calling `super.init(...)`.'],
          commonMistakes: ['Calling `super.init()` BEFORE initializing child class fields (`property self.x not initialized at super.init call`!).', 'Forgetting `: AnyObject` on delegate protocols when using `weak var`.'],
          terminology: [{ term: 'Two-Phase Initialization', definition: 'Swift rule ensuring all subclass fields initialize before delegating upward to `super.init()`, then allowing `self` methods.' }],
          code: 'class Base { func tag() -> String { "base" } }\nfinal class Child: Base { override func tag() -> String { "child->" + super.tag() } }\nlet a = Child(); let b = a\nprint("\\(a.tag()) \\(a === b)")',
          expectedOutput: 'child->base true',
          lineByLine: [{ line: 'a === b', explanation: 'Checks reference identity (`true` because `b` shares the same `Child` instance).' }],
          exercise: {
            title: 'Two-Phase Subclass Init & Weak Reference Check',
            question: 'Create `class Node { var name: String; init(_ n: String) { self.name = n } }`, keep `weak var ref: Node? = strongNode` inside a helper scope, confirm `ref != nil` while strong lives, then print `"alive=true cleared=true"` once strong reference sets to `nil`.',
            requirements: ['Demonstrate weak ARC zeroing automatically when strong owner clears'],
            starterCode: 'class Node { let name: String; init(_ n: String) { self.name = n } }\nvar strong: Node? = Node("A")\nweak var ref = strong\nlet alive = (ref != nil)\nstrong = nil\n// Print alive=... cleared=(ref == nil)\n',
            hint: 'print("alive=\\(alive) cleared=\\(ref == nil)")',
            testCases: [{ input: '(none)', expectedOutput: 'alive=true cleared=true' }],
            solutionCode: 'class Node { let name: String; init(_ n: String) { self.name = n } }\nvar strong: Node? = Node("A")\nweak var ref = strong\nlet alive = (ref != nil)\nstrong = nil\nprint("alive=\\(alive) cleared=\\(ref == nil)")',
            solutionExplanation: 'ARC decrements refcount cleanly to 0 when `strong = nil`, automatically zeroing `weak var ref` to `nil`.'
          },
          mcqs: [
            { q: 'Why does `weak var delegate: LoginDelegate?` fail to compile unless `protocol LoginDelegate: AnyObject`?', opts: ['Syntax bug', 'Value structs have no ARC refcounts—only reference `class` (`AnyObject`) instances can be referenced weakly!', 'Delegates forbidden', 'Needs unowned'], ans: 1, exp: 'Constrain protocols used with `weak var` to `: AnyObject`.' },
            { q: 'In Swift two-phase class initialization, which MUST happen BEFORE `super.init()` runs in a subclass?', opts: ['Nothing', 'Every new stored property declared on the subclass MUST already be initialized first!', 'Override call', 'deinit setup'], ans: 1, exp: 'Prevents base constructors reading uninitialized subclass memory via overrides.' },
            { q: 'Why mark concrete ViewModels/Services `final class` when not designing a hierarchy?', opts: ['Avoids protocol', 'Enables compiler static devirtualization (faster calls) AND guarantees subclasses cannot accidentally break invariants!', 'Required by Codable', 'Saves struct copy'], ans: 1, exp: '`final` sharpens both design intent and optimization.' },
            { q: 'Why MUST `weak` references always be declared as `weak var` (mutable Optional) rather than `weak let`?', opts: ['No reason', 'ARC automatically mutates the reference to `nil` at runtime when the pointed object deallocates!', 'Speed', 'Only iOS'], ans: 1, exp: 'Because ARC clears it to `nil`, it must be mutable `var` and Optional `?`.' },
            { q: 'When does `deinit { ... }` execute on a Swift `class`?', opts: ['At random GC ticks', 'Deterministically the exact moment the strong reference count drops to `0`!', 'Only on app quit', 'Structs also have deinit'], ans: 1, exp: 'Only classes support `deinit`; deterministic teardown prevents leaked observers/handles.' }
          ]
        },
        {
          id: 'swift-files-urls',
          title: 'Files (`FileManager`, `URL`), Path Safety & `Data` Streams',
          chapterTitle: 'Chapter 3: Errors, Generics & System I/O',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Foundation URL vs raw String paths!', 'appending(path:) iOS Sandbox paths', 'Atomic Data.write(options: .atomic)', 'Sandboxed traversal check'],
          shortSummary: 'Build cross-platform file paths safely using `Foundation.URL` (`.appending(path:)`), write corrupt-free `.atomic` files, and validate path components.',
          whyImportant: 'Using `String` path concatenation (`dir + "/" + file`) breaks with `file://` URLs and allows `../` traversal; `URL.standardizedFileURL` prevents escapes cleanly!',
          realWorldUse: 'iOS Documents/Caches file storage, Swift CLI config readers, and safe atomic file persistence.',
          explanation: [
            'Modern Swift uses **`URL`** (not raw `String` paths) with `.appending(component:)` / `.appending(path:)` (`Swift 5.7+` / `Foundation`) rather than deprecated `appendingPathComponent`.',
            'When saving config or user files via `try data.write(to: url, options: .atomic)`, Swift writes to a temp file and atomically swaps cleanly so power loss never leaves half-written corrupted JSON!'
          ],
          howItWorks: 'Always verify `fileURL.standardizedFileURL.path.hasPrefix(baseDir.standardizedFileURL.path + "/")` when accepting external filenames!',
          syntax: 'let safe = !filename.contains("..") && !filename.hasPrefix("/")',
          keyRules: ['Prefer `Foundation.URL` over `String` for file paths.', 'Pass `.atomic` (`data.write(to: url, options: .atomic)`) on persistent writes.', 'Reject `..` and leading `/` cleanly on untrusted file segments before appending to base directory URLs.'],
          commonMistakes: ['Writing `data.write(to: url)` without `.atomic` leaving half-written broken JSON on crash.', 'Hardcoding iOS `/var/mobile/...` absolute paths instead of querying `FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)`.'],
          terminology: [{ term: 'Atomic File Write (.atomic)', definition: 'Writes bytes completely to a staging temp file before renaming cleanly into place.' }],
          code: 'func safeUploadPath(dir: String, file: String) -> String? {\n    guard !file.isEmpty, !file.hasPrefix("/"), !file.contains("..") else { return nil }\n    return "\\(dir)/\\(file)"\n}\nprint("\\(safeUploadPath(dir: "/docs", file: "a.json") ?? "BAD") | \\(safeUploadPath(dir: "/docs", file: "../x") ?? "BAD")")',
          expectedOutput: '/docs/a.json | BAD',
          lineByLine: [{ line: 'guard !file.isEmpty, !file.hasPrefix("/"), !file.contains("..")', explanation: 'Sanitizes relative segments before joining onto root folder.' }],
          exercise: {
            title: 'Path Traversal Guard & Filename Cleaner',
            question: 'Write `cleanPath(base: String, name: String) -> String`: return `"BLOCKED"` if `name` contains `".."` or `"/"`, else `"\\(base)/\\(name)"`. Print results for `("cache", "img.png")` and `("cache", "../../secret")`.',
            requirements: ['Guard .. and / traversal characters cleanly'],
            starterCode: 'func cleanPath(base: String, name: String) -> String {\n    // Block .. and /, else base/name\n    return ""\n}\nprint("\\(cleanPath(base: "cache", name: "img.png")) | \\(cleanPath(base: "cache", name: "../../secret"))")',
            hint: 'guard !name.contains(".."), !name.contains("/") else { return "BLOCKED" }; return "\\(base)/\\(name)"',
            testCases: [{ input: '(none)', expectedOutput: 'cache/img.png | BLOCKED' }],
            solutionCode: 'func cleanPath(base: String, name: String) -> String {\n    guard !name.isEmpty, !name.contains(".."), !name.contains("/") else { return "BLOCKED" }\n    return "\\(base)/\\(name)"\n}\nprint("\\(cleanPath(base: "cache", name: "img.png")) | \\(cleanPath(base: "cache", name: "../../secret"))")',
            solutionExplanation: 'Prevents directory escaping before resolving local cache/document paths.'
          },
          mcqs: [
            { q: 'Why pass `options: .atomic` to `try data.write(to: url, options: .atomic)` when saving important local files?', opts: ['Faster encryption', 'Writes to an auxiliary file first and renames atomically—guaranteeing crashes never corrupt half-written files!', 'Compresses data', 'Auto-deletes backups'], ans: 1, exp: 'Atomic writes preserve either old intact data or complete new data.' },
            { q: 'Which Apple iOS directory should temporary downloaded thumbnails go into (`NSCachesDirectory`), NOT `Documents`?', opts: ['Documents always', '`cachesDirectory` (`FileManager.SearchPathDirectory.cachesDirectory`) so iCloud doesn’t reject huge non-user backups!', 'Bundle', 'System root'], ans: 1, exp: 'App Store rejects apps storing reproducible caches inside iCloud-backed `Documents/`!' },
            { q: 'Why normalize with `.standardizedFileURL` before verifying prefix containment (`url.path.hasPrefix(root.path)`)?', opts: ['Adds https', 'Resolves `..` and `.` segments cleanly so `"root/sub/../secret"` cannot sneak past string checks!', 'Formats UTF-8', 'Locks file'], ans: 1, exp: 'Always canonicalize paths before prefix boundary verification.' },
            { q: 'What happens if you pass a web `https://...` URL vs `file:///...` to `FileManager` without checking `url.isFileURL`?', opts: ['Downloads HTTPS', 'Fails cleanly because `FileManager` operates solely on `file://` URLs (`URL(fileURLWithPath:)` vs `URL(string:)`)!', 'Panics', 'Caches URL'], ans: 1, exp: 'Keep file URLs vs network HTTP URLs distinct explicitly.' },
            { q: 'What encoding parameter must accompany `try String(contentsOf: url, encoding: .utf8)` safely?', opts: ['No encoding needed', '`.utf8` explicitly (paired cleanly with `do/try/catch`!)', '.ascii always', 'Base64'], ans: 1, exp: 'Explicit `.utf8` encoding avoids locale-dependent garbling cleanly.' }
          ]
        },
        {
          id: 'swift-dates-regex',
          title: 'Dates (`Date`, `Duration`, `ISO8601FormatStyle`) & Swift 5.7 `Regex` Literals',
          chapterTitle: 'Chapter 3: Errors, Generics & System I/O',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Date value timestamps vs Calendar', 'ContinuousClock & Duration.seconds', 'Swift 5.7 `/.../` Regex literals & captures', 'Reusing DateFormatter / FormatStyle'],
          shortSummary: 'Format dates cleanly with modern `Date.ISO8601FormatStyle`, measure intervals with `ContinuousClock`, and parse structured text with Swift 5.7 `/regex/` literals.',
          whyImportant: 'Creating `let df = DateFormatter()` inside a SwiftUI/UITableView cell loop is horribly slow—Swift’s `FormatStyle` (`.formatted()`) caches safely and reads cleanly!',
          realWorldUse: 'iOS ISO-8601 API dates, elapsed metrics (`ContinuousClock`), and typed Swift Regex matching.',
          explanation: [
            'Old `DateFormatter` is slow to allocate and thread-unsafe if mutated—modern Swift (iOS 15+) provides value-type **`.formatted(.iso8601)`** and **`Duration.seconds(2)`** + **`ContinuousClock`** (monotonic timing immune to clock changes!).',
            'Swift 5.7+ added first-class typed **Regex literals (`let re = /v(\\d+)\\.(\\d+)/`)** with compile-time checked capture tuples `match.1`, `match.2`!'
          ],
          howItWorks: 'Always decode API ISO timestamps via `JSONDecoder.DateDecodingStrategy.iso8601` cleanly.',
          syntax: 'let timeout: Duration = .seconds(5)\n// Swift 5.7 Regex literal: let re = /(?<env>[a-z]+)-(?<port>\\d+)/',
          keyRules: ['Reuse `DateFormatter` statically (or prefer modern `.formatted()` `FormatStyle`).', 'Use `ContinuousClock` (`clock.measure { ... }`) for elapsed durations—never `Date()` diffs.', 'Keep dynamic regex creation outside loops and guard optional matches (`if let m = str.wholeMatch(of: re)`).'],
          commonMistakes: ['Instantiating `DateFormatter()` inside `cellForRowAt` / `.map` loops (huge CPU stutter!).', 'Computing `let elapsed = Date().timeIntervalSince(start)` which breaks if OS adjusts NTP clock!'],
          terminology: [{ term: 'ContinuousClock (Swift 5.7)', definition: 'Monotonic high-resolution clock tracking elapsed durations unaffected by wall-clock shifts.' }],
          code: 'func formatSeconds(_ ms: Int) -> String {\n    let s = Double(ms) / 1000.0\n    return "\\(s)s"\n}\nprint(formatSeconds(1500))',
          expectedOutput: '1.5s',
          lineByLine: [{ line: 'Double(ms) / 1000.0', explanation: 'Converts explicit milliseconds cleanly to floating seconds.' }],
          exercise: {
            title: 'Version Capture & Duration Formatter',
            question: 'Parse `"v4.12"` manually/cleanly verifying `"v"` prefix and `"."` split into two positive integers, returning `"maj=4 min=12"` (or `"BAD"`), and print calls for `"v4.12"` and `"bad"`.',
            requirements: ['Validate prefix and integer parts cleanly without ! force-unwraps'],
            starterCode: 'func parseVer(_ s: String) -> String {\n    // Validate "v" + major + "." + minor -> maj=X min=Y else BAD\n    return "BAD"\n}\nprint("\\(parseVer("v4.12")) | \\(parseVer("bad"))")',
            hint: 'guard s.hasPrefix("v") else { return "BAD" }; let p = s.dropFirst().split(separator: "."); guard p.count == 2, let a = Int(p[0]), let b = Int(p[1]) else { return "BAD" }; return "maj=\\(a) min=\\(b)"',
            testCases: [{ input: '(none)', expectedOutput: 'maj=4 min=12 | BAD' }],
            solutionCode: 'func parseVer(_ s: String) -> String {\n    guard s.hasPrefix("v") else { return "BAD" }\n    let p = s.dropFirst().split(separator: ".")\n    guard p.count == 2, let a = Int(p[0]), let b = Int(p[1]) else { return "BAD" }\n    return "maj=\\(a) min=\\(b)"\n}\nprint("\\(parseVer("v4.12")) | \\(parseVer("bad"))")',
            solutionExplanation: 'Guarded validation parses structured versions cleanly without unsafe regex or force unwraps.'
          },
          mcqs: [
            { q: 'Why do iOS performance engineers avoid `let fmt = DateFormatter()` inside UITableView / SwiftUI list rows?', opts: ['Memory leak', 'Constructing and setting locales on `DateFormatter` parses ICU tables expensively—cache statically OR use Swift `.formatted()`!', 'Thread panic always', 'No ISO support'], ans: 1, exp: 'Cache `DateFormatter` once or use value-type `FormatStyle`.' },
            { q: 'Which Swift 5.7+ clock measures elapsed elapsed execution accurately even if the user changes OS timezone/clock?', opts: ['Date()', 'ContinuousClock (`clock.measure { ... }`)', 'CFAbsoluteTime', 'Calendar.current'], ans: 1, exp: '`ContinuousClock` ticks steadily regardless of wall-clock jumps.' },
            { q: 'What compile-time safety benefit do Swift 5.7 `/([a-z]+)-(\\d+)/` Regex literals provide?', opts: ['No strings', 'Syntax errors fail AT COMPILE TIME and typed captures (`match.1` = `Substring`) autocomplete in IDE!', 'Runs GPU', 'JSON built-in'], ans: 1, exp: 'Typed regex literals catch syntax mistakes before launching.' },
            { q: 'How does `str.wholeMatch(of: regex)` differ from `str.firstMatch(of: regex)`?', opts: ['Identical', '`wholeMatch` requires matching the ENTIRE string start-to-end safely, whereas `firstMatch` finds substrings!', 'Case insensitive', 'Slow'], ans: 1, exp: 'Use `wholeMatch` cleanly for validation!' },
            { q: 'Which locale MUST always be set on a `DateFormatter` parsing fixed API dates (`"2026-12-11"`)?', opts: ['Locale.current', 'Locale(identifier: "en_US_POSIX") (otherwise user 12-hour/Buddhist calendar phone settings break date parsing!!)', 'nil', 'UTF-8'], ans: 1, exp: 'Using `Locale.current` for fixed server ISO formats breaks on non-Gregorian or 12h devices!' }
          ]
        }
      ]
    },
    {
      id: 'swift-m4-advanced',
      title: 'Module 4: Concurrency (`async`/`await`, Actors), Networking, Persistence & Testing',
      description: 'Structured Concurrency (async/await, TaskGroup, actors, Sendable), URLSession & Codable JSON, SwiftData/SQLite safety, Swift Testing (@Test) / XCTest, and Clean Swift idioms.',
      topics: [
        {
          id: 'swift-async-actors',
          title: 'Modern Concurrency (`async`/`await`, `TaskGroup`, `actor` Isolation & `Sendable`)',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['async let concurrent bindings', 'TaskGroup bounded fan-out', 'actor data-race isolation + reentrancy trap!', '@MainActor UI thread safety'],
          shortSummary: 'Eliminate data races statically with `actor`s, run parallel tasks concisely via `async let`, and guard UI mutations safely with `@MainActor`.',
          whyImportant: 'Subtle `actor` pitfall: while an `actor` method pauses at `await`, OTHER callers can enter the actor (**actor reentrancy**!)—always re-check cached assumptions after `await`!',
          realWorldUse: 'SwiftUI `@MainActor` ViewModels, `TaskGroup` batch downloads, and actor-protected caches.',
          explanation: [
            'Use **`async let a = fetchA(); async let b = fetchB(); return await (a, b)`** to execute independent async calls in parallel cleanly—and cancel cleanly via structured `TaskGroup` or SwiftUI `.task { ... }`.',
            'An **`actor Cache`** protects mutable state safely across threads by serializing access—just watch out for **actor reentrancy**: state read BEFORE an `await` inside an actor method may change by the time `await` resumes!'
          ],
          howItWorks: 'Mark UI controllers/ViewModels `@MainActor` so Swift guarantees UI property updates run solely on the main thread.',
          syntax: 'actor Counter { private var n = 0; func inc() -> Int { n += 1; return n } }',
          keyRules: ['Mark UI ViewModels `@MainActor`.', 'Use `async let` / `TaskGroup` for parallel work instead of sequential `await` calls.', 'Re-validate actor state AFTER every `await` suspension inside actor methods (reentrancy!).'],
          commonMistakes: ['Writing an actor cache check `if map[k] == nil { map[k] = await load(k) }` without re-checking after `await` (two concurrent callers both miss and fetch twice!).', 'Using `Task.detached` needlessly everywhere breaking `@MainActor` & priority inheritance.'],
          terminology: [{ term: 'Actor Reentrancy', definition: 'Other callers can interleave into an actor whenever an active actor method suspends at an `await`.' }],
          code: 'func concurrencyAdvice(_ caseName: String) -> String {\n    switch caseName {\n    case "ui": return "@MainActor"\n    case "shared_state": return "actor"\n    default: return "async let"\n    }\n}\nprint("\\(concurrencyAdvice("ui")) | \\(concurrencyAdvice("shared_state"))")',
          expectedOutput: '@MainActor | actor',
          lineByLine: [{ line: 'case "shared_state": return "actor"', explanation: 'Maps shared mutable cross-task state cleanly to Swift actor isolation.' }],
          exercise: {
            title: 'Swift Concurrency Safety Selector',
            question: 'Write `pickAsyncTool(_ kind: String) -> String`: `"two_calls"` -> `"async let"`, `"many_calls"` -> `"TaskGroup"`, `"ui_state"` -> `"@MainActor"`. Print all 3 separated by `" | "`.',
            requirements: ['Classify Swift structured concurrency primitives cleanly'],
            starterCode: 'func pickAsyncTool(_ kind: String) -> String {\n    // Map two_calls, many_calls, ui_state\n    ""\n}\nprint("\\(pickAsyncTool("two_calls")) | \\(pickAsyncTool("many_calls")) | \\(pickAsyncTool("ui_state"))")',
            hint: 'switch kind { case "two_calls": return "async let"; case "many_calls": return "TaskGroup"; default: return "@MainActor" }',
            testCases: [{ input: '(none)', expectedOutput: 'async let | TaskGroup | @MainActor' }],
            solutionCode: 'func pickAsyncTool(_ kind: String) -> String {\n    switch kind {\n    case "two_calls": return "async let"\n    case "many_calls": return "TaskGroup"\n    default: return "@MainActor"\n    }\n}\nprint("\\(pickAsyncTool("two_calls")) | \\(pickAsyncTool("many_calls")) | \\(pickAsyncTool("ui_state"))")',
            solutionExplanation: 'Distinguishes fixed concurrency (`async let`), dynamic fan-out (`TaskGroup`), and main-thread isolation.'
          },
          mcqs: [
            { q: 'Why can `if cache[url] == nil { cache[url] = await download(url) }` inside a Swift `actor` STILL download the same URL twice?', opts: ['No thread safety', 'Actor reentrancy: while Task A suspends at `await download`, Task B enters `if cache[url] == nil` cleanly!', 'Actor drops keys', 'Needs MainActor'], ans: 1, exp: 'Store an in-flight `Task` handle in the dictionary synchronously BEFORE hitting `await`!' },
            { q: 'How do you run `loadProfile()` and `loadPosts()` in PARALLEL inside one `async` function?', opts: ['let a = await loadProfile(); let b = await loadPosts()', '`async let a = loadProfile(); async let b = loadPosts(); let (p, posts) = await (a, b)`', 'DispatchQueue.sync', 'Thread.sleep'], ans: 1, exp: '`async let` spawns structured child tasks concurrently.' },
            { q: 'What guarantees SwiftUI `.task { ... }` provides over firing `Task { ... }` manually inside `onAppear`?', opts: ['Runs on background', 'SwiftUI `.task` cancels the structured Task automatically when the View disappears!', 'Loops forever', 'Skips MainActor'], ans: 1, exp: 'Automatic view-lifecycle cancellation prevents stale updates.' },
            { q: 'When does `Task.detached { ... }` hurt compared to `Task { ... }`?', opts: ['Never', 'Detached tasks lose parent priority, task-locals, and `@MainActor` isolation context needlessly!', 'Compilation slower', 'Fails Linux'], ans: 1, exp: 'Reserve `Task.detached` only when explicitly escaping actor context cleanly.' },
            { q: 'What Swift 6 protocol proves a value can pass safely between concurrency domains/actors without data races?', opts: ['Codable', 'Sendable', 'Identifiable', 'Observable'], ans: 1, exp: 'Value types with `Sendable` fields satisfy `Sendable` automatically.' }
          ]
        },
        {
          id: 'swift-networking-codable',
          title: 'Networking (`URLSession`) & Type-Safe `Codable` JSON Serialization',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Codable & CodingKeys snake_case', 'URLSession async (data, response)', 'Checking HTTPURLResponse 200..299!', 'Custom JSONDecoder strategies'],
          shortSummary: 'Decode REST JSON safely without fragile manual dictionaries via `Codable` + `.convertFromSnakeCase`, and verify HTTP status codes on `URLSession`.',
          whyImportant: '`URLSession.shared.data(for: req)` does NOT throw on HTTP 404 or 500—just like JS `fetch()`, check `(resp as? HTTPURLResponse)?.statusCode` BEFORE decoding JSON!',
          realWorldUse: 'Every iOS REST API client, Vapor DTO validation, and resilient mobile offline/sync layers.',
          explanation: [
            '`struct User: Codable { let id: Int; let fullName: String }` maps snake_case JSON (`full_name`) seamlessly in 1 line using `decoder.keyDecodingStrategy = .convertFromSnakeCase`!',
            'Always cast `guard let http = resp as? HTTPURLResponse, (200..<300).contains(http.statusCode) else { throw ApiError.http(...) }` BEFORE passing `data` into `JSONDecoder`.'
          ],
          howItWorks: '`URLRequest` sets `timeoutInterval` explicitly so stalled mobile networks fail gracefully rather than spinning forever.',
          syntax: 'struct ApiItem: Codable { let id: Int; let userName: String }',
          keyRules: ['Verify `HTTPURLResponse.statusCode` is `200..<300` BEFORE `JSONDecoder().decode(...)`.', 'Use `.convertFromSnakeCase` or `enum CodingKeys` to keep Swift `camelCase` cleanly independent from snake_case API keys.', 'Reuse `URLSession` and `JSONDecoder` instances cleanly rather than re-allocating in loops.'],
          commonMistakes: ['Decoding `data` straight into `JSONDecoder` on a 502 HTML error page and wondering why `DecodingError` fires instead of reporting HTTP 502!', 'Using untyped `JSONSerialization` casts (`as! [String: Any]`) instead of `Codable` structs.'],
          terminology: [{ term: 'CodingKeys Enum', definition: 'Nested Swift enum mapping API JSON key names (`case createdAt = "created_at"`) onto Swift properties.' }],
          code: 'func validateResponse(status: Int) -> String {\n    guard (200..<300).contains(status) else { return "HTTP_ERR:\\(status)" }\n    return "DECODE_READY"\n}\nprint("\\(validateResponse(status: 200)) | \\(validateResponse(status: 500))")',
          expectedOutput: 'DECODE_READY | HTTP_ERR:500',
          lineByLine: [{ line: '(200..<300).contains(status)', explanation: 'Guards non-2xx HTTP statuses before passing body bytes to `JSONDecoder`.' }],
          exercise: {
            title: 'Snake-to-Camel Key & HTTP Guard Helper',
            question: 'Write `toCamel(_ snake: String) -> String` converting `"user_id"` -> `"userId"` cleanly, plus validate HTTP `status == 201` -> print `"userId ok"`.',
            requirements: ['Implement clean snake_case to camelCase transformation'],
            starterCode: 'func toCamel(_ snake: String) -> String {\n    // Convert snake_case to camelCase\n    return snake\n}\nlet statusOk = (200..<300).contains(201) ? "ok" : "err"\nprint("\\(toCamel("user_id")) \\(statusOk)")',
            hint: 'let parts = snake.split(separator: "_"); let head = String(parts[0]); let tail = parts.dropFirst().map { $0.capitalized }.joined(); return head + tail',
            testCases: [{ input: '(none)', expectedOutput: 'userId ok' }],
            solutionCode: 'func toCamel(_ snake: String) -> String {\n    let parts = snake.split(separator: "_")\n    guard let first = parts.first else { return "" }\n    return String(first) + parts.dropFirst().map { $0.capitalized }.joined()\n}\nlet statusOk = (200..<300).contains(201) ? "ok" : "err"\nprint("\\(toCamel("user_id")) \\(statusOk)")',
            solutionExplanation: 'Mirrors `JSONDecoder.KeyDecodingStrategy.convertFromSnakeCase` cleanly.'
          },
          mcqs: [
            { q: 'Why does `let (data, _) = try await URLSession.shared.data(from: url)` ignore checking whether the server returned HTTP `404` or `500`?', opts: ['URLSession throws on 404', 'Transport succeeded so `data(from:)` returns normally—ALWAYS cast `response as? HTTPURLResponse` and verify `(200..<300).contains(http.statusCode)`!', 'Returns empty data', 'JSONDecoder checks status'], ans: 1, exp: 'Only network loss/timeout/DNS failures throw from `URLSession.data` directly.' },
            { q: 'What 1-line setting on `JSONDecoder` maps `"first_name"` JSON directly to Swift `let firstName: String`?', opts: ['decoder.useCamel = true', 'decoder.keyDecodingStrategy = .convertFromSnakeCase', 'CodingKeys.auto', 'Codable.snake'], ans: 1, exp: '`.convertFromSnakeCase` eliminates tedious `CodingKeys` boilerplate on consistent snake_case APIs.' },
            { q: 'How do you skip decoding optional/new fields that older saved structs don’t list cleanly in `Codable`?', opts: ['Throw error', '`Decodable` ignores extra unknown JSON keys automatically by default (and optional `var bio: String?` handles missing keys cleanly!)', 'Need custom init', 'Use @Ignore'], ans: 1, exp: 'Unknown JSON fields are skipped safely by default.' },
            { q: 'Why avoid `try!` / force-cast on `CodingKeys` + custom `init(from:)` decoding?', opts: ['No difference', 'Using `decodeIfPresent` safely handles optional/missing wire keys instead of throwing `keyNotFound`!', 'Faster JSON', 'SwiftUI rule'], ans: 1, exp: 'Preserve resilience across server schema migrations.' },
            { q: 'Which JSON date strategy matches RFC-3339 timestamps (`"2026-12-11T10:30:00Z"`) automatically?', opts: ['.secondsSince1970', '.iso8601 (`decoder.dateDecodingStrategy = .iso8601`)', '.deferredToDate', '.formattedDefault'], ans: 1, exp: '`.deferredToDate` expects Apple 2001 epoch numbers; REST APIs normally send `.iso8601` strings!' }
          ]
        },
        {
          id: 'swift-persistence-db',
          title: 'Local Persistence (`SwiftData` / `Keychain` / `SQLite` Parameterization)',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['UserDefaults vs Keychain security!', 'SwiftData @Model declarative store', 'Parameterized SQLite sqlite3_bind_*', 'Avoiding SQL string interpolation'],
          shortSummary: 'Choose safe storage layers accurately on Apple platforms: `Keychain` for auth tokens, `SwiftData`/SQLite for structured data, and `UserDefaults` solely for tiny preferences.',
          whyImportant: 'Storing JWT auth tokens or API keys inside `UserDefaults` stores plaintext easily extracted from backups—ALWAYS keep tokens inside iOS **Keychain**!',
          realWorldUse: 'iOS Keychain token persistence, SwiftData offline caching, and parameterized SQLite queries (`GRDB`).',
          explanation: [
            'Match persistence to sensitivity & size cleanly: **`UserDefaults`** = tiny boolean/theme settings ONLY (slowly loaded all at once at boot!); **`Keychain`** = encrypted passwords & JWT tokens; **`SwiftData` (`@Model`)** or **`SQLite`/`GRDB`** = searchable structured relational records.',
            'When running raw SQLite queries (`sqlite3_prepare_v2`), ALWAYS bind parameters via `?` placeholders (`sqlite3_bind_text`) rather than string interpolation `"\\(query)"`!'
          ],
          howItWorks: 'SwiftData compiles `#Predicate<Task> { $0.done == false }` safely at compile time with zero runtime string typos.',
          syntax: 'func storageFor(kind: String) -> String { kind == "token" ? "Keychain" : "SwiftData" }',
          keyRules: ['NEVER store passwords, private tokens, or PII inside `UserDefaults`.', 'Use `Keychain` for sensitive secrets and `SwiftData`/SQLite for structured records.', 'Bind SQL inputs via prepared parameters—never `\\(userText)` inside SQL strings.'],
          commonMistakes: ['Putting 5MB cached JSON blobs inside `UserDefaults` stalling app launch time.', 'Interpolating search text straight into `sqlite3_exec` strings.'],
          terminology: [{ term: 'Keychain Services', definition: 'Hardware-backed encrypted Apple credential store protecting auth tokens and keys across backups.' }],
          code: 'func pickStore(_ item: String) -> String {\n    switch item {\n    case "jwt", "secret": return "Keychain"\n    case "prefs": return "UserDefaults"\n    default: return "SwiftData / SQLite"\n    }\n}\nprint("\\(pickStore("jwt")) | \\(pickStore("orders"))")',
          expectedOutput: 'Keychain | SwiftData / SQLite',
          lineByLine: [{ line: 'case "jwt", "secret": return "Keychain"', explanation: 'Routes sensitive tokens strictly to encrypted Keychain storage.' }],
          exercise: {
            title: 'Storage Layer & SQL Safety Audit',
            question: 'Write `auditStorage(_ key: String) -> String`: `"authToken"` -> `"Keychain"`, `"darkMode"` -> `"UserDefaults"`, `"invoices"` -> `"SwiftData"`. Print all 3 separated by `" | "`.',
            requirements: ['Classify Apple persistence layers accurately'],
            starterCode: 'func auditStorage(_ key: String) -> String {\n    // Map authToken, darkMode, invoices\n    ""\n}\nprint("\\(auditStorage("authToken")) | \\(auditStorage("darkMode")) | \\(auditStorage("invoices"))")',
            hint: 'switch key { case "authToken": return "Keychain"; case "darkMode": return "UserDefaults"; default: return "SwiftData" }',
            testCases: [{ input: '(none)', expectedOutput: 'Keychain | UserDefaults | SwiftData' }],
            solutionCode: 'func auditStorage(_ key: String) -> String {\n    switch key {\n    case "authToken": return "Keychain"\n    case "darkMode": return "UserDefaults"\n    default: return "SwiftData"\n    }\n}\nprint("\\(auditStorage("authToken")) | \\(auditStorage("darkMode")) | \\(auditStorage("invoices"))")',
            solutionExplanation: 'Enforces secure boundary between tiny plain preferences, encrypted secrets, and structured databases.'
          },
          mcqs: [
            { q: 'Why MUST iOS apps NEVER save OAuth access tokens or PINs inside `UserDefaults.standard`?', opts: ['UserDefaults clears hourly', 'UserDefaults writes an unencrypted `.plist` file readable cleanly via backups/device inspection—use **Keychain**!', 'Too slow', '50-byte limit'], ans: 1, exp: 'Store secrets strictly in Keychain Services.' },
            { q: 'How does Swift 5.9 `#Predicate<Item> { $0.priority > 2 }` prevent query typos compared to old CoreData `NSPredicate(format: ...)`?', opts: ['Sorts RAM', 'Compiler checks exact property names and types at compile time instead of stringly-typed runtime crashes!', 'Saves SQL only', 'No generics'], ans: 1, exp: 'Macros turn predicates into compile-time-checked expressions.' },
            { q: 'Why keep `UserDefaults` restricted solely to lightweight settings (`theme`, `onboardingDone`) rather than full JSON lists?', opts: ['Cannot hold arrays', 'The entire plist loads synchronously into memory on access, hurting app cold-start latency!', 'Auto-deletes monthly', 'Needs Swift 6'], ans: 1, exp: 'Use file storage, SwiftData, or SQLite for growing collections.' },
            { q: 'How do you prevent SQL injection when using the C `sqlite3` library in Swift?', opts: ['Trim quotes', 'Prepare statement with `?` placeholders and bind values using `sqlite3_bind_text`/`sqlite3_bind_int`', 'Base64 encode', 'Disable writes'], ans: 1, exp: 'Prepared binding guarantees inputs never alter query structure.' },
            { q: 'What attribute enables automatic SwiftUI view updates from `SwiftData` queries directly inside Views?', opts: ['@State', '@Query', '@Published', '@Binding'], ans: 1, exp: '`@Query` observes SwiftData model contexts declaratively.' }
          ]
        },
        {
          id: 'swift-testing-clean-code',
          title: 'Testing (`Swift Testing` `@Test`/`#expect` & `XCTest`) + Clean Swift Best Practices',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Swift Testing @Test & #expect (Swift 6!)', 'Parameterized @Test(arguments:)', 'Protocol-backed Fakes over global singletons', 'Clean Swift checklist'],
          shortSummary: 'Write expressive modern tests using Swift 6’s `@Test` & `#expect` macro assertions alongside clean protocol dependency injection and zero force-unwraps.',
          whyImportant: 'Swift 6’s `Testing` framework (`#expect(a == b)`, parameterized `@Test(arguments:)`) inspects failing sub-expressions directly without 20 `XCTAssertEqual`/`XCTAssertTrue` variants!',
          realWorldUse: 'Modular iOS & Server CI suites (`swift test`) and protocol-injected testable ViewModels.',
          explanation: [
            'Notice modern **Swift Testing** (Xcode 16 / Swift 6): annotate **`@Test func clampsHigh() { #expect(clamp(150) == 100) }`** cleanly inside value `struct` test suites—every test instance isolates cleanly with zero shared mutable class state!',
            'Clean Swift checklist: default to `let` + `struct`, banish `!` force-unwraps/casts, use `guard` flatly, inject clock/API dependencies via small protocols, and break retain cycles with `[weak self]`.'
          ],
          howItWorks: '`#expect(throws: MyErr.self) { try ... }` verifies error cases cleanly with expressive failure diagnostics.',
          syntax: '// @Test(arguments: [-5, 0, 150])\n// func bounds(x: Int) { #expect((0...100).contains(clamp(x))) }',
          keyRules: ['Avoid shared `.shared` singletons inside domain logic—inject small protocol dependencies for fast test Fakes.', 'Never leave `!` or `try!` inside production features.', 'Use `guard` early exits and value `struct` models cleanly.'],
          commonMistakes: ['Calling `API.shared.fetch()` statically inside ViewModels making unit tests hit live servers!', 'Ignoring retain cycle tests (`addTeardownBlock` verifying `weak` ref becomes `nil` on dealloc!).'],
          terminology: [{ term: 'Swift Testing (#expect)', definition: 'Modern Swift 6 macro-based testing framework replacing boilerplate `XCTAssert*` methods.' }],
          code: 'func clamp(_ x: Int) -> Int { min(max(x, 0), 100) }\nassert(clamp(-5) == 0)\nassert(clamp(150) == 100)\nprint("PASS:\\(clamp(82))")',
          expectedOutput: 'PASS:82',
          lineByLine: [{ line: 'min(max(x, 0), 100)', explanation: 'Pure testable helper verifying lower/upper bounds cleanly.' }],
          exercise: {
            title: 'Assertion & Protocol Fake Verifier',
            question: 'Create `protocol Clock { func now() -> Int }`, `struct FakeClock: Clock { let t: Int; func now() -> Int { t } }`, verify `FakeClock(t: 500).now() == 500` via `precondition(...)`, and print `"FAKE_OK:500"`.',
            requirements: ['Use protocol + struct Fake dependency injection pattern'],
            starterCode: 'protocol Clock { func now() -> Int }\nstruct FakeClock: Clock {\n    let t: Int\n    func now() -> Int { t }\n}\n// Verify FakeClock(t: 500).now() == 500 with precondition and print FAKE_OK:500\n',
            hint: 'let c = FakeClock(t: 500); precondition(c.now() == 500); print("FAKE_OK:\\(c.now())")',
            testCases: [{ input: '(none)', expectedOutput: 'FAKE_OK:500' }],
            solutionCode: 'protocol Clock { func now() -> Int }\nstruct FakeClock: Clock {\n    let t: Int\n    func now() -> Int { t }\n}\nlet c = FakeClock(t: 500)\nprecondition(c.now() == 500)\nprint("FAKE_OK:\\(c.now())")',
            solutionExplanation: 'Dependency injection via clean value protocols runs deterministic unit checks instantaneously.'
          },
          mcqs: [
            { q: 'How does Swift 6’s `Testing` framework (`#expect`) improve diagnostics over old `XCTAssertTrue(a == b)`?', opts: ['No difference', '`#expect` macro inspects the failing AST sub-expression (`a => 4, b => 5`) cleanly using ONE single assertion API!', 'Only runs macOS', 'Skips throws'], ans: 1, exp: '`#expect` replaces dozens of `XCTAssertEqual`/`XCTAssertNil`/`XCTAssertGreaterThan` APIs!' },
            { q: 'Why do Swift Testing suites default to `struct` tests rather than `class XCTestCase`?', opts: ['Classes forbidden', 'Each `@Test` gets a brand-new fresh `struct` value instance eliminating accidental state leaks between tests!', 'Faster UI', 'ARC disabled'], ans: 1, exp: 'Parallel randomized test execution stays completely isolated.' },
            { q: 'How can an `XCTest` verify a ViewModel has NO memory retain cycle cleanly?', opts: ['Manual malloc', 'Keep `weak var weakSut = sut`, clear strong `sut` / end test, and assert `weakSut == nil` in `addTeardownBlock`!', 'Print debug', 'Use Struct'], ans: 1, exp: 'Automated weak-reference teardown assertions catch subtle `[weak self]` omissions!' },
            { q: 'Why avoid `Database.shared.query()` hardwired singletons inside ViewModels?', opts: ['Slows app launch', 'Couples business logic to real DB/network making isolated fast unit tests nearly impossible!', 'Compile error', 'Needs Swift 6'], ans: 1, exp: 'Constructor-inject small protocols (`init(repo: any Repo)`) cleanly.' },
            { q: 'Which macro fails a Swift test early immediately when a precondition fails (`guard let user = try #require(opt)`)?', opts: ['#expect', '#require (unwraps Optionals cleanly failing only that test rather than crashing whole test runner like `!`!)', '#assert', '#guard'], ans: 1, exp: '`try #require(...)` safely replaces `!` inside tests without crashing the whole suite process.' }
          ]
        },
        {
          id: 'swift-packages-clean-idioms',
          title: 'Swift Clean Code, Compiler Performance & Modular Idioms',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Explicit types on complex expressions', 'Eliminating pyramid nesting with guard', 'SwiftLint / swift-format hygiene', 'Value-type immutability discipline'],
          shortSummary: 'Keep Swift builds fast and readable using explicit return types on closures/complex literals, `guard` early exits, and `swift-format`.',
          whyImportant: 'Giant deeply nested untyped closures/SwiftUI literals cause exponential type-inference timeouts (`unable to type-check this expression in reasonable time`)—breaking helpers into typed functions solves both readability and compile speed!',
          realWorldUse: 'Fast Xcode incremental builds, SwiftLint CI rules, and clean team pull requests.',
          explanation: [
            'Avoid Swift’s famous `"compiler unable to type-check expression in reasonable time"` error: keep expressions modular into small typed functions/variables rather than chaining 8 untyped arithmetic/dictionary literals together!',
            'Run `swift-format` / `SwiftLint` in CI to catch force-unwraps (`!`), retain-cycle patterns, and excessive nesting automatically.'
          ],
          howItWorks: 'Breaking complex SwiftUI bodies into focused small sub-structs speeds up BOTH type checking AND SwiftUI diffing!',
          syntax: 'func formatTag(_ s: String?) -> String {\n    guard let t = s?.trimmingCharacters(in: .whitespaces), !t.isEmpty else { return "NA" }\n    return t.uppercased()\n}',
          keyRules: ['Keep expressions modular cleanly with explicit types on tricky closures/collections.', 'Favor flat `guard` checks over nested `if let` ladders.', 'Extract subviews into dedicated `struct SubView: View` components in SwiftUI.'],
          commonMistakes: ['Chaining 6 mixed `Int`/`Double`/literal additions in one line hitting type-checker timeout.', 'Keeping giant 300-line monolithic `View.body` functions.'],
          terminology: [{ term: 'Expression Type-Check Timeout', definition: 'Exponential constraint solver slowdown fixed by extracting small explicitly typed helper variables/functions.' }],
          code: 'func cleanCoupon(_ s: String?, pct: Int) -> String {\n    guard let raw = s, !raw.isEmpty, (1...90).contains(pct) else { return "INVALID" }\n    return "\\(raw.uppercased()):\\(pct)%"\n}\nprint("\\(cleanCoupon("save", 20)) | \\(cleanCoupon(nil, 20))")',
          expectedOutput: 'SAVE:20% | INVALID',
          lineByLine: [{ line: 'guard let raw = s, !raw.isEmpty, (1...90).contains(pct)', explanation: 'Multi-condition flat guard keeps formatting unnested and crystal clear.' }],
          exercise: {
            title: 'Type-Clear Multi-Condition Guard Pipeline',
            question: 'Write `normalizeTitle(_ s: String?) -> String`: unwrap via `guard let t = s?.split(separator: " ").filter { !$0.isEmpty }.joined(separator: "-").lowercased(), !t.isEmpty else { return "untitled" }` and print calls for `"  Swift  Clean  "` and `"  "`.',
            requirements: ['Use multi-clause guard cleanly without !'],
            starterCode: 'func normalizeTitle(_ s: String?) -> String {\n    // Split whitespace, join with -, lowercase, default "untitled"\n    return "untitled"\n}\nprint("\\(normalizeTitle("  Swift  Clean  ")) | \\(normalizeTitle("  "))")',
            hint: 'guard let slug = s?.split(separator: " ").joined(separator: "-").lowercased(), !slug.isEmpty else { return "untitled" }; return slug',
            testCases: [{ input: '(none)', expectedOutput: 'swift-clean | untitled' }],
            solutionCode: 'func normalizeTitle(_ s: String?) -> String {\n    guard let slug = s?.split(separator: " ").joined(separator: "-").lowercased(), !slug.isEmpty else {\n        return "untitled"\n    }\n    return slug\n}\nprint("\\(normalizeTitle("  Swift  Clean  ")) | \\(normalizeTitle("  "))")',
            solutionExplanation: 'Remember Swift `.split(separator: " ")` skips empty space segments automatically!'
          },
          mcqs: [
            { q: 'What causes Xcode’s `"The compiler is unable to type-check this expression in reasonable time"` error?', opts: ['RAM full', 'Exponential type-inference search over complex chained operators/closures missing explicit helper types or variables!', 'ARC cycle', 'CocoaPods bug'], ans: 1, exp: 'Split huge nested expressions into small explicitly typed locals or subviews.' },
            { q: 'Which standard formatting tool ships natively inside recent Swift toolchains (`Swift 6`)?', opts: ['rustfmt', 'swift-format (`swift format`)', 'prettier-swift', 'black'], ans: 1, exp: '`swift format` ships built into the official Swift 6 toolchain.' },
            { q: 'Why does decomposing huge SwiftUI `body` Views into separate `struct ChildView: View` structs improve BOTH build AND runtime?', opts: ['No difference', 'Compiler type-checks tiny views instantly AND SwiftUI skips re-evaluating unchanged child structs!', 'Saves ARC only', 'Mandatory for SwiftData'], ans: 1, exp: 'Modular subviews isolate invalidation boundaries cleanly.' },
            { q: 'Which check replaces `s.count == 0` idiomatic in Swift?', opts: ['s.empty()', 's.isEmpty (runs in O(1) cleanly instead of scanning multi-byte `String.count` O(n)!!)', 's == ""', 's.len == 0'], ans: 1, exp: 'Critical Swift tip: `String.isEmpty` is O(1) while `String.count` scans grapheme clusters in O(n)!' },
            { q: 'Why verify `s.isEmpty` rather than `s.count == 0` specifically on a huge Swift `String`?', opts: ['Cleaner spelling only', 'Swift `String.count` counts Extended Grapheme Clusters in O(n) time whereas `.isEmpty` checks bounds in O(1)!', 'Fails Optionals', 'UTF-16 quirk'], ans: 1, exp: 'NEVER write `.count == 0` on Strings or lazy Sequences—always use `.isEmpty`!' }
          ]
        },
        {
          id: 'swift-property-wrappers-keypaths',
          title: 'KeyPaths (`\\Root.prop`) & `@propertyWrapper` Architecture',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Type-safe KeyPath<Root, Value>', 'WritableKeyPath mutations', '@propertyWrapper wrappedValue & projectedValue ($prop)', 'SwiftUI @State / @AppStorage mechanics'],
          shortSummary: 'Reference properties as first-class values with `KeyPath` and encapsulate reusable validation/storage rules via `@propertyWrapper`.',
          whyImportant: 'SwiftUI’s `@State`, `@Binding`, and `@AppStorage` aren’t compiler magic—they are standard `@propertyWrapper` structs using `KeyPath` and `$projectedValue`!',
          realWorldUse: 'SwiftUI declarative bindings, dynamic sorting (`sorted(using: KeyPathComparator)`), and form-field clamping.',
          explanation: [
            '**`KeyPath<Root, Value>`** writes `\\User.name` cleanly as a type-safe, hashable reference to any property (no fragile raw string names that silently break during refactoring!).',
            'A **`@propertyWrapper`** struct defines `var wrappedValue` (and optional `var projectedValue` exposed via `$field`) automatically rewriting every read/write on annotated properties.'
          ],
          howItWorks: '`@Clamped(0...100) var hp = 150` synthesizes `private var _hp = Clamped(...)` and routes `hp` transparently through `wrappedValue`.',
          syntax: '@propertyWrapper struct Trimmed { var wrappedValue: String { didSet { wrappedValue = wrappedValue.trimmingCharacters(in: .whitespaces) } } }',
          keyRules: ['Provide `init(wrappedValue:)` inside custom `@propertyWrapper` structs so `= defaultValue` works naturally.', 'Remember `didSet` does NOT fire inside initializers unless extracted or initialized carefully inside `init(wrappedValue:)`.', 'Use `KeyPath` for reusable sorting/filtering predicates cleanly without duplicate closures.'],
          commonMistakes: ['Writing mutating normalization solely in `didSet` of a `@propertyWrapper` forgetting `init(wrappedValue:)` never triggers `didSet`!'],
          terminology: [
            { term: 'KeyPath', definition: 'Type-safe compiler-checked reference to a property (`\\Type.property`) without invoking it immediately.' },
            { term: '@propertyWrapper', definition: 'Wrapper type adding custom getter/setter behavior (`wrappedValue`) and auxiliary handle (`$projectedValue`).' }
          ],
          code: '@propertyWrapper\nstruct Clamped {\n    private var val: Int; let minV: Int; let maxV: Int\n    init(wrappedValue: Int, _ r: ClosedRange<Int>) { self.minV = r.lowerBound; self.maxV = r.upperBound; self.val = min(max(wrappedValue, minV), maxV) }\n    var wrappedValue: Int { get { val } set { val = min(max(newValue, minV), maxV) } }\n}\nstruct Player { @Clamped(0...100) var hp: Int = 140 }\nvar p = Player(); p.hp = -10\nprint(p.hp)',
          expectedOutput: '0',
          lineByLine: [{ line: 'init(wrappedValue: Int, _ r: ClosedRange<Int>)', explanation: 'Clamps the initial value immediately during construction, not just subsequent sets.' }],
          exercise: {
            title: 'Case-Normalizing Wrapper & KeyPath Extractor',
            question: 'Write generic `extract<T, V>(_ items: [T], by keyPath: KeyPath<T, V>) -> [V]` returning `items.map { $0[keyPath: keyPath] }`, apply to `[User(name:"Ada"), User(name:"Lin")]` with `\\User.name`, and print `Ada,Lin`.',
            requirements: ['Use KeyPath<T, V> parameter syntax cleanly'],
            starterCode: 'struct User { let name: String }\nfunc extract<T, V>(_ items: [T], by kp: KeyPath<T, V>) -> [V] {\n    // Map via $0[keyPath: kp]\n    return []\n}\nlet users = [User(name: "Ada"), User(name: "Lin")]\nprint(extract(users, by: \\User.name).joined(separator: ","))',
            hint: 'return items.map { $0[keyPath: kp] }',
            testCases: [{ input: '(none)', expectedOutput: 'Ada,Lin' }],
            solutionCode: 'struct User { let name: String }\nfunc extract<T, V>(_ items: [T], by kp: KeyPath<T, V>) -> [V] {\n    return items.map { $0[keyPath: kp] }\n}\nlet users = [User(name: "Ada"), User(name: "Lin")]\nprint(extract(users, by: \\User.name).joined(separator: ","))',
            solutionExplanation: '`KeyPath` enables generic type-safe projection without fragile reflection strings.'
          },
          mcqs: [
            { q: 'Inside `@State private var count = 0`, what syntax accesses the wrapper’s `projectedValue` (`Binding<Int>`)?', opts: ['_count', '$count', '#count', '&count'], ans: 1, exp: '`$prop` accesses `projectedValue`, while `_prop` accesses the backing wrapper storage inside its owning type.' },
            { q: 'Which `KeyPath` variant permits modifying the target property through a mutable instance?', opts: ['AnyKeyPath', 'WritableKeyPath<Root, Value> (or ReferenceWritableKeyPath for classes)', 'PartialKeyPath', 'ReadOnlyKeyPath'], ans: 1, exp: '`WritableKeyPath` supports mutation on `var` instances.' },
            { q: 'Why normalize inside `init(wrappedValue:)` of a `@propertyWrapper`, not only `didSet`?', opts: ['Faster binary', 'Swift property observers (`didSet`) deliberately do NOT fire during `init` assignment!', 'Syntax rule', 'ARC safety'], ans: 1, exp: 'Initial values bypass `didSet`—normalize explicitly inside `init(wrappedValue:)`.' },
            { q: 'Can KeyPaths chain across nested structs like `\\Order.customer.city`?', opts: ['Single hop only', 'Yes! KeyPaths compose arbitrarily deep with compile-time type safety', 'Classes only', 'Requires Objective-C @objc'], ans: 1, exp: 'Pure Swift KeyPaths compose across arbitrarily nested properties and even subscripts.' },
            { q: 'Since Swift 5.2, what can a `(Root) -> Value` closure parameter accept automatically?', opts: ['Nothing', 'A literal `KeyPath<Root, Value>` (`users.map(\\.name)`) directly!', 'Only Strings', 'Unsafe pointers'], ans: 1, exp: 'Swift converts `\\.prop` key-path expressions seamlessly where `(Root) -> Value` functions are expected.' }
          ]
        },
        {
          id: 'swift-result-builders-dsl',
          title: 'Result Builders (`@resultBuilder`), Declarative DSLs & Swift Macros',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['@resultBuilder static buildBlock', 'buildOptional / buildEither for if/else DSLs', 'SwiftUI VStack { ... } mechanics', 'Swift 5.9 Macros (@Observable) overview'],
          shortSummary: 'Build clean declarative tree DSLs with `@resultBuilder` and understand how Swift 5.9+ `@Observable` macros generate tracked code at compile time.',
          whyImportant: 'Every SwiftUI `View.body` block compiles via `@ViewBuilder`, a `@resultBuilder` turning bare expressions and `if/else` branches into type-safe trees!',
          realWorldUse: 'SwiftUI views, structured HTML/SQL builders, and Swift Testing / Observation `@Observable` macro expansions.',
          explanation: [
            'A **`@resultBuilder`** rewrites multi-line statements inside a closure into nested `buildBlock(...)`, `buildOptional(...)` (`if`), and `buildEither(...)` (`if/else`) static method calls at compile time!',
            'In Swift 5.9+, **`@Observable`** is a **Swift Macro** transforming stored properties into tracked storage cleanly without old `@Published` boilerplate.'
          ],
          howItWorks: 'Statements inside `{ "A"; if ok { "B" } }` desugar transparently into `buildBlock("A", ok ? buildOptional("B") : buildOptional(nil))` cleanly.',
          syntax: '@resultBuilder struct LineBuilder {\n    static func buildBlock(_ parts: String...) -> String { parts.joined(separator: "|") }\n}',
          keyRules: ['Implement `buildOptional` AND `buildEither(first:)/buildEither(second:)` whenever `if`/`else` control flow should work inside your DSL.', 'Reserve `@resultBuilder` cleanly for genuinely hierarchical/declarative trees (HTML, UI, queries) rather than ordinary arrays.', 'Use Xcode `"Expand Macro"` context menu when debugging generated `@Observable` code.'],
          commonMistakes: ['Writing a `@resultBuilder` with only `buildBlock` and wondering why `if condition { ... }` fails to compile inside the block (`buildOptional` / `buildEither` missing!).'],
          terminology: [
            { term: '@resultBuilder', definition: 'Compile-time closure rewriter turning bare sequential statements and branches into structured builder calls.' },
            { term: 'Swift Macro', definition: 'Type-checked AST transformer inspecting syntax trees cleanly at compile time (`@Observable`, `#expect`).' }
          ],
          code: '@resultBuilder\nstruct CSVBuilder {\n    static func buildBlock(_ items: String...) -> String { items.joined(separator: ",") }\n}\nfunc makeRow(@CSVBuilder _ content: () -> String) -> String { content() }\nlet row = makeRow {\n    "id"\n    "name"\n    "score"\n}\nprint(row)',
          expectedOutput: 'id,name,score',
          lineByLine: [{ line: '@CSVBuilder _ content: () -> String', explanation: 'Marks the closure parameter so every bare statement joins via `CSVBuilder.buildBlock`.' }],
          exercise: {
            title: 'Conditional `@resultBuilder` Tag List',
            question: 'Write `@resultBuilder struct TagBuilder` with `buildBlock(_ xs: [String]...) -> [String]`, `buildExpression(_ s: String) -> [String] { [s] }`, and `buildOptional(_ xs: [String]?) -> [String] { xs ?? [] }`. Print tags joined by `-` when `includePro = true` -> `"core-pro"`.',
            requirements: ['Implement buildExpression, buildOptional, buildBlock cleanly'],
            starterCode: '@resultBuilder\nstruct TagBuilder {\n    // Implement buildExpression, buildOptional, buildBlock\n    static func buildBlock(_ parts: [String]...) -> [String] { [] }\n}\nfunc tags(@TagBuilder _ f: () -> [String]) -> [String] { f() }\nlet inc = true\nprint(tags {\n    "core"\n    if inc { "pro" }\n}.joined(separator: "-"))',
            hint: 'static func buildExpression(_ s: String) -> [String] { [s] }; static func buildOptional(_ xs: [String]?) -> [String] { xs ?? [] }; static func buildBlock(_ parts: [String]...) -> [String] { parts.flatMap { $0 } }',
            testCases: [{ input: '(none)', expectedOutput: 'core-pro' }],
            solutionCode: '@resultBuilder\nstruct TagBuilder {\n    static func buildExpression(_ s: String) -> [String] { [s] }\n    static func buildOptional(_ xs: [String]?) -> [String] { xs ?? [] }\n    static func buildBlock(_ parts: [String]...) -> [String] { parts.flatMap { $0 } }\n}\nfunc tags(@TagBuilder _ f: () -> [String]) -> [String] { f() }\nlet inc = true\nprint(tags {\n    "core"\n    if inc { "pro" }\n}.joined(separator: "-"))',
            solutionExplanation: '`buildOptional` enables optional `if` blocks directly inside the declarative DSL.'
          },
          mcqs: [
            { q: 'Which static builder method enables bare `if cond { ... }` (without `else`) inside a custom `@resultBuilder`?', opts: ['buildIf', 'buildOptional(_ component: Component?)', 'buildBranch', 'buildCond'], ans: 1, exp: '`buildOptional` turns absent `if` branches cleanly into empty components.' },
            { q: 'Why use `@Observable` (Swift 5.9 Macro) instead of legacy `ObservableObject` + `@Published` in iOS 17+?', opts: ['Slower updates', 'Views re-render ONLY when a specific property READ in `body` mutates—eliminating whole-object spurious redraws!', 'Works without structs', 'Objective-C dependency'], ans: 1, exp: 'Observation tracks per-property reads cleanly.' },
            { q: 'Which static pair allows BOTH `if` AND `else` branches returning distinct inner types inside a `@resultBuilder`?', opts: ['buildYes / buildNo', 'buildEither(first:) and buildEither(second:)', 'buildPair', 'buildTuple'], ans: 1, exp: 'SwiftUI `ViewBuilder` uses `buildEither` to create `_ConditionalContent` nodes cleanly.' },
            { q: 'What guarantees Swift Macros (`#expect`, `@Observable`) remain IDE-friendly and sandboxed?', opts: ['Shell scripts', 'Macros run out-of-process with zero network/file side effects and strictly typed SwiftSyntax AST expansion!', 'C preprocessor text #define', 'Runtime reflection'], ans: 1, exp: 'Swift Macros expand strictly from parsed syntax cleanly in an isolated plugin binary.' },
            { q: 'What happens if `buildArray` is added to a `@resultBuilder`?', opts: ['Sorts arrays', 'Unlocks `for item in sequence { ... }` loops directly inside the DSL closure!', 'Converts Sets', 'Compresses strings'], ans: 1, exp: '`buildArray` lifts standard `for..in` loops seamlessly inside custom builders.' }
          ]
        },
        {
          id: 'swift-cow-memory-internals',
          title: 'Copy-on-Write (`isKnownUniquelyReferenced`), Memory Layout & Value Performance',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['How Array/Dictionary/String implement CoW', 'isKnownUniquelyReferenced(&storage)', 'Struct stack vs heap existential boxing', 'Unsafe/Contiguous array performance'],
          shortSummary: 'Build custom Copy-on-Write value types cleanly using private reference storage + `isKnownUniquelyReferenced(&box)` while mastering stack vs existential heap layout.',
          whyImportant: 'Copying a 1,000,000-element Swift `Array` takes **O(1)** time—neither full deep copy nor accidental shared mutation—thanks to **Copy-on-Write (`CoW`)**!',
          realWorldUse: 'High-throughput audio/image buffers, Swift Collections library types, and zero-allocation parsing pipelines.',
          explanation: [
            'Custom large value types stay `O(1)` on assignment by wrapping an internal `final class Storage` inside a `struct` and cloning `Storage` BEFORE mutation ONLY when `!isKnownUniquelyReferenced(&storage)`!',
            'Note `var` vs `any Protocol` boxing: small `struct`s fit inline (`inline existential buffer`), whereas large existential `any Protocol` values allocate on the heap—generics `<T: Proto>` avoid boxing completely.'
          ],
          howItWorks: '`isKnownUniquelyReferenced` checks strong refcount == 1 atomically in O(1); if shared (refcount >= 2), mutating allocates a fresh clone first.',
          syntax: 'mutating func mutate() {\n    if !isKnownUniquelyReferenced(&box) { box = Box(box.data) }\n    box.data.append(1)\n}',
          keyRules: ['Keep custom `Storage` `final private class` so Swift avoids dynamic dispatch checks on refcounts.', 'Remember passing a struct into a closure OR temporary variable increments refcount to 2, triggering a CoW copy on the next write.', 'Avoid retaining `Array` simultaneously in multiple copies inside tight mutation loops (unexpected O(n) clone per iteration!).'],
          commonMistakes: ['Holding an extra live copy of an `Array` (`let snap = arr`) BEFORE mutating `arr[i] = ...` inside a tight loop—forcing an unexpected deep copy!', 'Testing `isKnownUniquelyReferenced` on an `@objc` / `NSObject` subclass (fails cleanly: Swift refcount check ONLY returns true for pure Swift classes!).'],
          terminology: [
            { term: 'isKnownUniquelyReferenced', definition: 'Stdlib check returning true iff a pure Swift class instance has strong retain count 1, enabling safe in-place CoW mutation.' },
            { term: 'Existential Container', definition: 'Box used by `any Protocol` values allocating heap storage whenever concrete structs exceed 3 machine words.' }
          ],
          code: 'final class BufStorage { var items: [Int]; init(_ items: [Int]) { self.items = items } }\nstruct CowBuf {\n    private var box: BufStorage\n    init(_ items: [Int]) { self.box = BufStorage(items) }\n    var items: [Int] { box.items }\n    mutating func push(_ x: Int) {\n        if !isKnownUniquelyReferenced(&box) { box = BufStorage(box.items) }\n        box.items.append(x)\n    }\n}\nvar a = CowBuf([1, 2]); var b = a; b.push(3)\nprint("\\(a.items) | \\(b.items)")',
          expectedOutput: '[1, 2] | [1, 2, 3]',
          lineByLine: [{ line: 'if !isKnownUniquelyReferenced(&box)', explanation: 'Clones `box` cleanly ONLY because both `a` and `b` hold references to it (`refcount == 2`).' }],
          exercise: {
            title: 'CoW Buffer Isolation Verification',
            question: 'Modify `CowBuf` with `mutating func reset()` clearing `box.items` safely via `isKnownUniquelyReferenced`. Create `var a = CowBuf([7, 8]); var b = a; b.reset(); b.push(9)` and print `a.items` (`[7, 8]`) vs `b.items` (`[9]`).',
            requirements: ['Guard BOTH reset() and push() with isKnownUniquelyReferenced'],
            starterCode: 'final class Box { var xs: [Int]; init(_ xs: [Int]) { self.xs = xs } }\nstruct Buf {\n    private var b: Box\n    init(_ xs: [Int]) { b = Box(xs) }\n    var xs: [Int] { b.xs }\n    mutating func reset() {\n        // CoW reset safely\n    }\n    mutating func push(_ v: Int) {\n        if !isKnownUniquelyReferenced(&b) { b = Box(b.xs) }\n        b.xs.append(v)\n    }\n}\nvar a = Buf([7, 8]); var b = a; b.reset(); b.push(9)\nprint("\\(a.xs) | \\(b.xs)")',
            hint: 'if !isKnownUniquelyReferenced(&b) { b = Box([]) } else { b.xs.removeAll() }',
            testCases: [{ input: '(none)', expectedOutput: '[7, 8] | [9]' }],
            solutionCode: 'final class Box { var xs: [Int]; init(_ xs: [Int]) { self.xs = xs } }\nstruct Buf {\n    private var b: Box\n    init(_ xs: [Int]) { b = Box(xs) }\n    var xs: [Int] { b.xs }\n    mutating func reset() {\n        if !isKnownUniquelyReferenced(&b) { b = Box([]) } else { b.xs.removeAll() }\n    }\n    mutating func push(_ v: Int) {\n        if !isKnownUniquelyReferenced(&b) { b = Box(b.xs) }\n        b.xs.append(v)\n    }\n}\nvar a = Buf([7, 8]); var b = a; b.reset(); b.push(9)\nprint("\\(a.xs) | \\(b.xs)")',
            solutionExplanation: 'Even optimization: when shared during `reset()`, allocate `Box([])` directly without needlessly copying old `[7, 8]` first!'
          },
          mcqs: [
            { q: 'Does writing a small custom `struct Point { var x, y: Double }` automatically get Copy-on-Write?', opts: ['Yes, all structs do', 'No! Plain structs copy bytes directly on assignment; ONLY structs wrapping a reference buffer (`Array`, `String`, `Dictionary`, or custom CoW `Box`) lazily copy on write!', 'Only classes', 'Swift 6 only'], ans: 1, exp: 'Small flat structs copy in registers faster than allocating a heap `Box` anyway.' },
            { q: 'What happens if `Storage` inside CoW accidentally inherited from `NSObject`?', opts: ['Faster ARC', '`isKnownUniquelyReferenced` ALWAYS returns `false` for Objective-C bridged classes, forcing redundant defensive clones every mutation!', 'Compiler error', 'Memory leak'], ans: 1, exp: 'Use pure Swift `final class` storage for true CoW!' },
            { q: 'Inside `var a = [1,2,3]; let b = a; a[0] = 99`, WHEN does memory duplication occur?', opts: ['At `let b = a`', 'During `a[0] = 99` because `a` detects `refcount == 2`!', 'Never', 'On print'], ans: 1, exp: 'Assignment bumps refcount O(1); write allocates O(n) copy lazily.' },
            { q: 'Why does `<T: Drawable>` run faster in hot loops than `[any Drawable]`?', opts: ['Identical speed', 'Generics specialize statically at compile time with zero heap boxing or witness table indirect calls!', 'Uses Objective-C', 'Skips bounds check'], ans: 1, exp: 'Generic specialization eliminates existential container allocation.' },
            { q: 'What bug happens if you pass `isKnownUniquelyReferenced(&box)` while forgetting `&` or after copying `let ref = box`?', opts: ['Compiler warning', 'Having `let ref = box` in scope bumps strong refcount to `2`, so `isKnownUniquelyReferenced` cleanly returns `false`!', 'Crashes', 'Bypassed'], ans: 1, exp: 'Ensure no duplicate local strong alias exists when testing uniqueness.' }
          ]
        },
        {
          id: 'swift-subscripts-operators',
          title: 'Custom Subscripts (`subscript`), Dynamic Member Lookup & Operator Overloading',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Instance & static subscript signatures', 'Safe bounds-returning Optional subscripts', 'Equatable / Comparable / Hashable custom types', 'Custom operator precedence & @dynamicMemberLookup'],
          shortSummary: 'Design safe bounds-checked `subscript` APIs (like `[safe: index]`), conform value types cleanly to `Equatable`/`Hashable`/`Comparable`, and add domain operators sparingly.',
          whyImportant: 'Swift’s stdlib `Array[outOfBounds]` deliberately crashes (`fatalError`)—adding a clean `subscript(safe index: Int) -> Element?` prevents production mobile crashes!',
          realWorldUse: 'Safe array indexing extensions, 2D game grid coordinates `grid[r, c]`, and `Equatable`/`Hashable` SwiftUI list diffing IDs.',
          explanation: [
            '**`subscript`** supports multiple parameters (`grid[row, col]`), external argument labels (`arr[safe: 9]`), AND `static subscript` on metatypes.',
            'Always implement `==` (for `Equatable`) and `hash(into:)` (for `Hashable`) consistently: two instances where `a == b` MUST produce identical `Hasher` feeds!'
          ],
          howItWorks: '`Hashable` synthesizes cleanly for structs if every stored property is `Hashable`; custom `==` overrides MUST accompany matching `hash(into:)`.',
          syntax: 'extension Collection { subscript(safe i: Index) -> Element? { indices.contains(i) ? self[i] : nil } }',
          keyRules: ['Never override `==` on a `Hashable` type without overriding `hash(into:)` over the exact same fields!', 'Reserve custom infix operators strictly for mathematical domains (`Vector2D + Vector2D`).', 'Guard multi-dimensional `Grid[r, c]` subscripts cleanly against negative/out-of-range coordinates.'],
          commonMistakes: ['Overriding custom `==` ignoring one field (like `timestamp`) WITHOUT updating `hash(into:)`, causing `Set` / `Dictionary` lookups to fail silently!'],
          terminology: [{ term: 'Hashable Invariant', definition: 'Strict rule requiring `a == b` implies `a.hashValue == b.hashValue` over matching fields.' }],
          code: 'extension Array {\n    subscript(safe idx: Int) -> Element? {\n        (0..<count).contains(idx) ? self[idx] : nil\n    }\n}\nlet xs = ["a", "b"]\nprint("\\(xs[safe: 1] ?? "none") | \\(xs[safe: 9] ?? "none")")',
          expectedOutput: 'b | none',
          lineByLine: [{ line: '(0..<count).contains(idx) ? self[idx] : nil', explanation: 'Safely protects both negative and oversized indices cleanly without trapping.' }],
          exercise: {
            title: 'Comparable Version Struct & Safe Subscript',
            question: 'Write `struct Ver: Comparable { let major: Int; let minor: Int; static func < (l: Ver, r: Ver) -> Bool { (l.major, l.minor) < (r.major, r.minor) } }` and sort `[Ver(major: 2, minor: 0), Ver(major: 1, minor: 9), Ver(major: 2, minor: 1)]`, printing `"1.9,2.0,2.1"`.',
            requirements: ['Conform Ver to Comparable via static func <'],
            starterCode: 'struct Ver: Comparable {\n    let major: Int; let minor: Int\n    static func < (l: Ver, r: Ver) -> Bool {\n        // Compare tuple (major, minor)\n        return false\n    }\n}\nlet list = [Ver(major: 2, minor: 0), Ver(major: 1, minor: 9), Ver(major: 2, minor: 1)].sorted()\nprint(list.map { "\\($0.major).\\($0.minor)" }.joined(separator: ","))',
            hint: 'return (l.major, l.minor) < (r.major, r.minor)',
            testCases: [{ input: '(none)', expectedOutput: '1.9,2.0,2.1' }],
            solutionCode: 'struct Ver: Comparable {\n    let major: Int; let minor: Int\n    static func < (l: Ver, r: Ver) -> Bool {\n        return (l.major, l.minor) < (r.major, r.minor)\n    }\n}\nlet list = [Ver(major: 2, minor: 0), Ver(major: 1, minor: 9), Ver(major: 2, minor: 1)].sorted()\nprint(list.map { "\\($0.major).\\($0.minor)" }.joined(separator: ","))',
            solutionExplanation: 'Swift tuple `<` compares elements left-to-right automatically cleanly!'
          },
          mcqs: [
            { q: 'Why does `Array` indexing `arr[99]` trap in Swift while `Dictionary["missing"]` returns `nil`?', opts: ['Compiler oversight', 'Valid contiguous array accesses expect caller bounds invariants (O(1) speed), whereas absent keys are routine in maps!', 'Dictionaries can’t trap', 'Array uses Optionals internally'], ans: 1, exp: 'Use `arr[safe: i]` extensions cleanly whenever reading untrusted user indices.' },
            { q: 'If `User` overrides `static func == (l, r)` comparing ONLY `id` (ignoring `lastSeen`), what MUST also be overridden if `User: Hashable`?', opts: ['Nothing', '`func hash(into hasher: inout Hasher)` hashing ONLY `id` (or `Set`/`Dictionary` silently misroutes equal users!)', 'Comparable', 'description'], ans: 1, exp: 'Equal values (`a == b`) MUST hash identically via `hash(into:)`.' },
            { q: 'Notice implementing `Equatable` + `static func <` on a Swift `Comparable` type automatically gives you what?', opts: ['Hashing', 'Default implementations of `>`, `<=`, `>=`, `.sorted()`, `.min()`, and `ClosedRange` `...`!', 'Codable', 'Copy-on-Write'], ans: 1, exp: '`Comparable` protocol extensions derive all other comparison operators from `<` and `==`.' },
            { q: 'What allows `grid[2, 3]` matrix indexing cleanly in Swift?', opts: ['Nested `[2][3]` only', 'Declaring `subscript(r: Int, c: Int) -> Cell` with `get`/`set` inside `struct Grid`!', 'Requires Obj-C', 'C pointers'], ans: 1, exp: 'Subscripts take arbitrary typed parameters natively in Swift.' },
            { q: 'When should you define custom infix operators like `<|>` or `+*+` in production Swift apps?', opts: ['Every helper', 'Rarely—prefer readable named functions unless implementing established domain math/optics where symbols carry universal meaning!', 'Required for SwiftUI', 'To hide methods'], ans: 1, exp: 'Named methods communicate intent without forcing teammates to learn custom precedence groups.' }
          ]
        },
        {
          id: 'swift-pointers-bitwise-cinterop',
          title: 'Bitwise Operations (`OptionSet`), C Interop & Unsafe Buffer Discipline',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Type-safe OptionSet bitmasks (no raw integer errors!)', 'Bitwise operators (&, |, ^, ~, <<, >>)', 'UnsafeBufferPointer & withUnsafeBytes lifetime scopes', 'Seamless C header bridging via Swift'],
          shortSummary: 'Replace fragile raw bit-flag integers with type-safe `OptionSet` structs and scope unsafe C buffer pointers safely with `withUnsafeBytes`.',
          whyImportant: 'Talking to C libraries, Metal/Accelerate buffers, or Apple `POSIX`/Security frameworks uses `OptionSet` flags and scoped `withUnsafeBytes` lifetimes!',
          realWorldUse: 'Crypto `CommonCrypto`/Metal GPU uniforms, `FileManager` permission flags, and C/SQLite3 Swift wrappers.',
          explanation: [
            '**`OptionSet`** gives type-safe set algebra (`.contains(.write)`, `[.read, .write]`, `.union(...)`) over an underlying bitmask integer with zero runtime overhead!',
            'Whenever C functions expect `UnsafeRawPointer`, scope access tightly inside **`data.withUnsafeBytes { ptr in ... }`** — NEVER escape `ptr` outside that closure (dangling use-after-free!).'
          ],
          howItWorks: '`struct Perms: OptionSet { let rawValue: UInt8; static let read = Perms(rawValue: 1 << 0); ... }` compiles right down to bitwise `&`/`|` CPU instructions.',
          syntax: 'struct Flags: OptionSet { let rawValue: UInt8; static let a = Flags(rawValue: 1 << 0) }',
          keyRules: ['Prefer `OptionSet` over raw `let FLAG_A = 1 << 0` constants so unrelated integer flags can’t mix.', 'Never store or return an `UnsafePointer` out of a `withUnsafeBytes` closure body.', 'Check bit masks cleanly via `flags.contains(.write)` instead of `(raw & 2) != 0`.'],
          commonMistakes: ['Returning `ptr.baseAddress!` from inside `arr.withUnsafeBufferPointer { $0.baseAddress! }`—array memory moves/frees immediately when the closure returns!'],
          terminology: [
            { term: 'OptionSet', definition: 'Swift protocol modeling bitwise flags with clean Set syntax (`[.read, .write]`) over an integer `rawValue`.' },
            { term: 'withUnsafeBytes Scope', definition: 'Scoped closure guaranteeing memory pointer validity solely while executing its body.' }
          ],
          code: 'struct Perms: OptionSet {\n    let rawValue: UInt8\n    static let read  = Perms(rawValue: 1 << 0)\n    static let write = Perms(rawValue: 1 << 1)\n    static let exec  = Perms(rawValue: 1 << 2)\n}\nvar p: Perms = [.read, .write]\np.insert(.exec)\nprint("w=\\(p.contains(.write)) raw=\\(p.rawValue)")',
          expectedOutput: 'w=true raw=7',
          lineByLine: [{ line: 'var p: Perms = [.read, .write]', explanation: 'Initializes bitmask cleanly via SetAlgebra array-literal syntax (`1 | 2 = 3`).' }],
          exercise: {
            title: 'OptionSet Permission Mask Verifier',
            question: 'Write `Perms: OptionSet` (`UInt8`) with `read = 1 << 0`, `write = 1 << 1`, `admin = 1 << 2`. Initialize `let role: Perms = [.read, .admin]` and print `"canWrite=\\(role.contains(.write)) raw=\\(role.rawValue)"` -> `"canWrite=false raw=5"`.',
            requirements: ['Conform struct to OptionSet with rawValue UInt8'],
            starterCode: 'struct RoleFlags: OptionSet {\n    let rawValue: UInt8\n    // Define read, write, admin bit flags\n}\nlet role: RoleFlags = [.read, .admin]\nprint("canWrite=\\(role.contains(.write)) raw=\\(role.rawValue)")',
            hint: 'static let read = RoleFlags(rawValue: 1 << 0); static let write = RoleFlags(rawValue: 1 << 1); static let admin = RoleFlags(rawValue: 1 << 2)',
            testCases: [{ input: '(none)', expectedOutput: 'canWrite=false raw=5' }],
            solutionCode: 'struct RoleFlags: OptionSet {\n    let rawValue: UInt8\n    static let read  = RoleFlags(rawValue: 1 << 0)\n    static let write = RoleFlags(rawValue: 1 << 1)\n    static let admin = RoleFlags(rawValue: 1 << 2)\n}\nlet role: RoleFlags = [.read, .admin]\nprint("canWrite=\\(role.contains(.write)) raw=\\(role.rawValue)")',
            solutionExplanation: 'Bit 0 (1) + Bit 2 (4) gives rawValue = 5 while `.contains(.write)` checks bit 1 safely.'
          },
          mcqs: [
            { q: 'Why wrap C integer bitmasks inside Swift `struct MyFlags: OptionSet`?', opts: ['Slower runtime', 'Enforces compile-time flag type safety AND clean Set syntax (`[.a, .b]`, `.contains(.a)`) with zero overhead!', 'Heap allocates every flag', 'Mandatory for SwiftUI'], ans: 1, exp: '`OptionSet` gives rich type-checked set ergonomics compiled directly into integer bit ops.' },
            { q: 'What bug hits `let ptr = data.withUnsafeBytes { $0.baseAddress! }; use(ptr)`?', opts: ['Syntax error', 'Undefined use-after-free: `UnsafeRawPointer` is ONLY guaranteed valid inside the `withUnsafeBytes` closure!', 'Leak only', 'Works always'], ans: 1, exp: 'Perform pointer reads/writes strictly INSIDE the `withUnsafe*` closure!' },
            { q: 'In Swift (`0b1011 & 0b0011`), what value does bitwise AND return?', opts: ['0b1011', '0b0011 (3)', '0b1000', 'true'], ans: 1, exp: 'Only bits set in BOTH operands remain set.' },
            { q: 'What C pointer maps cleanly in Swift to `UnsafePointer<CChar>` (read-only C string)?', opts: ['var String', 'Passing a Swift `String` directly to C functions taking `const char *` bridges a temporary null-terminated UTF-8 buffer cleanly!', 'Data only', 'AnyObject'], ans: 1, exp: 'Swift seamlessly bridges `String` arguments into `const char *` C calls.' },
            { q: 'How does `UnsafeMutableBufferPointer` prevent common C off-by-one confusion?', opts: ['Dynamic resizing', 'Bundles BOTH base pointer AND `.count` together so loops iterate `for (i, b) in buf.enumerated()` bounds-checked in debug!', 'No pointers', 'Copies array'], ans: 1, exp: 'Always prefer `BufferPointer` (pointer + count) over bare `UnsafePointer`.' }
          ]
        },
        {
          id: 'swift-sorting-algorithms-stdlib',
          title: 'Swift Standard Library Collections, `Algorithms` & High-Performance Pipelines',
          chapterTitle: 'Chapter 4: Concurrency, Network & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Lazy sequences (.lazy.filter.map)', 'Dictionary(grouping:by:) & uniquingKeysWith', 'ContiguousArray vs Array bridging overhead', 'reduce(into:) O(n) vs reduce O(n^2) trap!'],
          shortSummary: 'Eliminate quadratic `reduce` copies using `reduce(into:)`, group collections cleanly in 1 pass, and stream pipelines lazily with `.lazy`.',
          whyImportant: 'Classic hidden Swift trap: writing `items.reduce([]) { $0 + [$1] }` copies the entire output array on EVERY step — **O(n^2)** instead of O(n) with **`reduce(into: []) { $0.append($1) }`**!!',
          realWorldUse: 'Fast 50k-row UITableView/List diff preparation, grouping chat messages by date, and zero-copy parsing.',
          explanation: [
            '**`reduce(into:)`** mutates an `inout` accumulator (`$0.append(...)` or `$0[key, default: 0] += 1`) cleanly in **O(n)** instead of reallocating arrays with `+` on every step!',
            '**`Dictionary(grouping: items, by: \\.category)`** buckets sequences cleanly in a single O(n) pass; **`.lazy`** chains `.filter`/`.map` without allocating intermediate arrays before `.prefix(k)`.'
          ],
          howItWorks: '`Dictionary(xs, uniquingKeysWith: +)` merges duplicate keys (`O(n)`) safely without crashing on collisions.',
          syntax: 'let counts = words.reduce(into: [String: Int]()) { $0[$1, default: 0] += 1 }',
          keyRules: ['Always use `reduce(into:)` instead of `reduce(:)` when accumulating arrays, sets, or dictionaries.', 'Add `.lazy` BEFORE chaining `.filter`/`.map` whenever taking `.first` or `.prefix(5)` from large datasets.', 'Use `Dictionary(grouping:by:)` rather than manual loop-and-append boilerplate.'],
          commonMistakes: ['Writing `arr.reduce([:]) { var m = $0; m[$1] = 1; return m }` copying the entire Dictionary per element (`O(n^2)`) instead of `reduce(into: [:])` (`O(n)`)!'],
          terminology: [{ term: 'reduce(into:)', definition: 'In-place `inout` accumulator fold eliminating intermediate CoW copies inside loops.' }],
          code: 'let words = ["go", "swift", "go", "rust", "go"]\nlet freq = words.reduce(into: [String: Int]()) { $0[$1, default: 0] += 1 }\nlet grouped = Dictionary(grouping: words, by: { $0.count })\nprint("go=\\(freq["go"] ?? 0) len2=\\(grouped[2]?.count ?? 0)")',
          expectedOutput: 'go=3 len2=3',
          lineByLine: [{ line: 'words.reduce(into: [String: Int]()) { $0[$1, default: 0] += 1 }', explanation: 'Mutates dictionary accumulator cleanly in-place with zero CoW clones.' }],
          exercise: {
            title: 'O(n) Frequency Merge & Lazy First-Match',
            question: 'Use `Dictionary(pairs, uniquingKeysWith: +)` on `[("a", 2), ("b", 3), ("a", 4)]` to sum duplicates cleanly, sort keys, and print `"a:6,b:3"`.',
            requirements: ['Use Dictionary(_:uniquingKeysWith: +) cleanly'],
            starterCode: 'let pairs = [("a", 2), ("b", 3), ("a", 4)]\n// Build summed dictionary via uniquingKeysWith: +\nlet m: [String: Int] = [:]\nprint(m.keys.sorted().map { "\\($0):\\(m[$0] ?? 0)" }.joined(separator: ","))',
            hint: 'let m = Dictionary(pairs, uniquingKeysWith: +)',
            testCases: [{ input: '(none)', expectedOutput: 'a:6,b:3' }],
            solutionCode: 'let pairs = [("a", 2), ("b", 3), ("a", 4)]\nlet m = Dictionary(pairs, uniquingKeysWith: +)\nprint(m.keys.sorted().map { "\\($0):\\(m[$0] ?? 0)" }.joined(separator: ","))',
            solutionExplanation: '`Dictionary(_:uniquingKeysWith: +)` merges duplicate keys cleanly in one stdlib call.'
          },
          mcqs: [
            { q: 'Why does `items.reduce([]) { $0 + [$1 * 2] }` degrade to O(n^2) while `reduce(into: []) { $0.append($1 * 2) }` stays O(n)?', opts: ['Faster closures', '`reduce` copies the entire array on `+` EVERY element (`refcount > 1`), whereas `reduce(into:)` mutates `$0` uniquely in-place!', 'Stack allocation', 'SIMD'], ans: 1, exp: 'Use `reduce(into:)` for ALL collection accumulators!' },
            { q: 'What happens if `Dictionary(uniqueKeysWithValues: pairs)` receives duplicate keys?', opts: ['Keeps last silently', 'Traps at runtime (`Fatal error: Duplicate values for key`)! Use `uniquingKeysWith:` whenever keys may collide!', 'Throws error', 'Skips second'], ans: 1, exp: '`uniqueKeysWithValues` assumes strict uniqueness; pass `uniquingKeysWith:` to resolve duplicates safely.' },
            { q: 'When does `(1...10_000_000).lazy.filter { $0 % 7 == 0 }.first` beat plain `.filter { ... }.first` dramatically?', opts: ['Never', '`.lazy` evaluates only the first 7 elements (`O(1)` time/RAM), whereas eager `.filter` allocates 1.4M ints before taking 1!', 'Uses threads', 'Sorts first'], ans: 1, exp: 'Lazy sequences short-circuit intermediate allocations completely.' },
            { q: 'What stdlib call groups `[Order]` into `[CustomerID: [Order]]` in one readable expression?', opts: ['orders.groupBy()', '`Dictionary(grouping: orders, by: \\.customerId)`', 'Set(orders)', 'orders.split()'], ans: 1, exp: '`Dictionary(grouping:by:)` handles single-pass grouping cleanly.' },
            { q: 'When does `ContiguousArray<T>` beat `Array<T>` in compute-heavy Swift code?', opts: ['Always smaller', 'Whenever `T` is a class/protocol so Swift avoids checking Objective-C `NSArray` bridging indirection on element reads!', 'Only Strings', 'Only iOS 18'], ans: 1, exp: '`Array` checks for Objective-C `NSArray` bridging on reference elements unless stored in `ContiguousArray`.' }
          ]
        }
      ]
    },
    {
      id: 'swift-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Senior iOS/Swift engineering interview prep plus Beginner, Intermediate, and Capstone Swift projects.',
      topics: [
        {
          id: 'swift-interview-prep',
          title: 'Top Swift Interview Questions (`struct` vs `class`, ARC Weak/Unowned, CoW, Protocol Dispatch)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['CoW value semantics vs ref classes', 'weak vs unowned ARC semantics', 'Static extension vs dynamic protocol dispatch', 'O(1) isEmpty vs O(n) String.count'],
          shortSummary: 'Explain Copy-on-Write, ARC retain cycles, protocol witness dispatch vs static extension dispatch, and `struct` vs `class` trade-offs concisely.',
          whyImportant: 'Senior Swift interviews test internal understanding of CoW, ARC cycles, `String.isEmpty` vs `.count`, and Swift concurrency `actor` reentrancy.',
          realWorldUse: 'Staff/Senior iOS & Server-Side Swift technical interviews.',
          explanation: [
            'Master these 4 classic interview distinctions: (1) `struct` (value CoW, stack inline, no retain cycles) vs `class` (shared ref, `deinit`, `===`); (2) `[weak self]` (safe Optional nil) vs `[unowned self]` (traps if dead); (3) protocol requirement dispatch (dynamic witness table) vs extension-only static dispatch; (4) `String.isEmpty` (`O(1)`) vs `String.count` (`O(n)`).',
            'Always highlight how `@MainActor`, `Sendable`, and `actor` isolation prevent data races at compile time in Swift 6.'
          ],
          howItWorks: 'Understanding compiler trade-offs enables clean architectural decisions without blind boilerplate.',
          syntax: '// Key pillars: Value struct CoW | [weak self] | O(1) .isEmpty | dynamic witness dispatch',
          keyRules: ['Articulate clearly why `Array`/`Dictionary` copy lazily on mutation (CoW).', 'Prefer `[weak self]` unless lifetime guarantees strictly justify `unowned`.', 'Check `isEmpty` (`O(1)`), not `.count == 0` (`O(n)` on String/Collection!).'],
          commonMistakes: ['Saying Swift arrays allocate a deep copy immediately on `let b = a` (false—CoW defers copying until write!).', 'Writing `.count == 0` inside hot String parsers.'],
          terminology: [{ term: 'Witness Table', definition: 'Compiler-generated dispatch table mapping protocol requirements cleanly per conforming `struct` or `class`.' }],
          code: 'func dispatchType(inProtoBody: Bool) -> String {\n    inProtoBody ? "Dynamic Witness Dispatch" : "Static Extension Dispatch"\n}\nprint("\\(dispatchType(inProtoBody: true)) vs \\(dispatchType(inProtoBody: false))")',
          expectedOutput: 'Dynamic Witness Dispatch vs Static Extension Dispatch',
          lineByLine: [{ line: 'inProtoBody ? ... : ...', explanation: 'Summarizes Swift’s subtle protocol-extension dispatch rule cleanly.' }],
          exercise: {
            title: 'Swift Semantics Diagnostic Helper',
            question: 'Write `checkCost(_ op: String) -> String`: `"string_isempty"` -> `"O(1)"`, `"string_count"` -> `"O(n)"`, `"array_assign"` -> `"O(1)_CoW"`. Print all 3 separated by `" | "`.',
            requirements: ['Match Swift complexity & CoW guarantees accurately'],
            starterCode: 'func checkCost(_ op: String) -> String {\n    // Map string_isempty, string_count, array_assign\n    ""\n}\nprint("\\(checkCost("string_isempty")) | \\(checkCost("string_count")) | \\(checkCost("array_assign"))")',
            hint: 'switch op { case "string_isempty": return "O(1)"; case "string_count": return "O(n)"; default: return "O(1)_CoW" }',
            testCases: [{ input: '(none)', expectedOutput: 'O(1) | O(n) | O(1)_CoW' }],
            solutionCode: 'func checkCost(_ op: String) -> String {\n    switch op {\n    case "string_isempty": return "O(1)"\n    case "string_count": return "O(n)"\n    default: return "O(1)_CoW"\n    }\n}\nprint("\\(checkCost("string_isempty")) | \\(checkCost("string_count")) | \\(checkCost("array_assign"))")',
            solutionExplanation: 'Highlights `isEmpty` vs `count` complexity and Copy-on-Write array assignment.'
          },
          mcqs: [
            { q: 'Does `var b = big100kArray` immediately copy 100,000 elements in Swift?', opts: ['Yes, slow deep copy', 'No—Copy-on-Write shares the backing buffer in O(1) until `b` (or original) actually mutates while refcount > 1!', 'Always reference class', 'Only strings'], ans: 1, exp: 'CoW delivers value-semantics isolation at reference-copy speed on reads.' },
            { q: 'Wait—when mutating a Swift `Array` inside ONE variable (`a.append(4)`) with NO other copies alive (`isKnownUniquelyReferenced`), does it copy the whole array?', opts: ['Yes every append', 'No! It appends IN PLACE cleanly when refcount == 1!', 'Creates Set', 'Throws'], ans: 1, exp: '`isKnownUniquelyReferenced` lets custom Swift structs implement CoW cleanly too!' },
            { q: 'Why does `.isEmpty` beat `.count == 0` on `String` and `Set`/`LazySequence`?', opts: ['No difference', '`isEmpty` is strictly `O(1)` (`startIndex == endIndex`), whereas `String.count` walks every grapheme cluster in `O(n)`!', 'Avoids nil', 'Optional support'], ans: 1, exp: 'Always reach for `.isEmpty`!' },
            { q: 'What crash occurs if an object with `[unowned self]` deallocates before its closure runs?', opts: ['Returns nil', 'Immediate fatal runtime crash (`Attempted to read an unowned reference...`)', 'Memory leak', 'Silent no-op'], ans: 1, exp: 'Prefer `[weak self]` whenever lifetimes are decoupled.' },
            { q: 'Why do SwiftUI Views (`struct HomeView: View`) hold NO `deinit` and recreate cleanly on state changes?', opts: ['No classes in Swift', 'SwiftUI Views are lightweight immutable value structs allocated inline and diffed cleanly!', 'ARC disabled', 'Run on server'], ans: 1, exp: 'Value-type views keep SwiftUI rendering fast and memory-leak free.' }
          ]
        },
        {
          id: 'swift-project-beginner',
          title: 'Project 1 (Beginner): Integer-Cents Expense Tracker (`Dictionary` + `guard`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 12,
          subtopics: ['Value struct Entry', 'Integer cents money hygiene', 'Dictionary [k, default: 0] grouping', 'Sorted deterministic CLI format'],
          shortSummary: 'Build a floating-drift-free Expense Tracker using value `struct` records, `Dictionary[k, default: 0]` counting, and deterministic key sorting.',
          whyImportant: 'Combines Swift `struct` modeling, default dictionary subscripts, and `O(n)` zero-padded cents reporting cleanly.',
          realWorldUse: 'iOS personal finance widgets and Swift CLI billing summaries.',
          explanation: [
            'Represent money cleanly in integer cents (`Int`), group via `totals[e.cat, default: 0] += e.cents`, and sort category names alphabetically for clean reproducible reports.',
            'Format 2-digit cents cleanly (`let dec = String(format: ...)` or manual `c < 10 ? "0\\(c)" : "\\(c)"` requiring zero Foundation imports!).'
          ],
          howItWorks: 'Pure value aggregation runs identically across iOS, macOS, and Linux Swift.',
          syntax: 'totals[tx.cat, default: 0] += tx.cents',
          keyRules: ['Avoid `Double` binary floats for currency math.', 'Sort dictionary keys explicitly before printing summaries.', 'Validate non-negative inputs cleanly with `guard`.'],
          commonMistakes: ['Formatting `5` cents as `$10.5` instead of `$10.05` (`c < 10 ? "0\\(c)" : "\\(c)"`).'],
          terminology: [{ term: 'Default Subscript Grouping', definition: '`dict[key, default: 0] += val` single-line aggregation idiom in Swift.' }],
          code: 'struct Tx { let cat: String; let cents: Int }\nlet list = [Tx(cat: "food", cents: 1205), Tx(cat: "books", cents: 2000), Tx(cat: "food", cents: 795)]\nvar totals: [String: Int] = [:]\nfor t in list { totals[t.cat, default: 0] += t.cents }\nfor k in totals.keys.sorted() {\n    let c = totals[k]!; let rem = c % 100\n    print("\\(k)=$\\(c / 100).\\(rem < 10 ? "0\\(rem)" : "\\(rem)")")\n}',
          expectedOutput: 'books=$20.00\nfood=$20.00',
          lineByLine: [{ line: 'for k in totals.keys.sorted()', explanation: 'Iterates category totals cleanly in deterministic alphabetical order.' }],
          exercise: {
            title: 'Single-Line Sorted Category Summary',
            question: 'Aggregate `[(cat: "api", c: 405), (cat: "dev", c: 1505), (cat: "dev", c: 495)]` into `[String: Int]`, format sorted entries joined by `" "` as `"api=$4.05 dev=$20.00"`, and print.',
            requirements: ['Use default dictionary subscript and sorted keys'],
            starterCode: 'let items = [("api", 405), ("dev", 1505), ("dev", 495)]\nvar map: [String: Int] = [:]\n// Group, sort keys, format api=$4.05 dev=$20.00\n_ = items; _ = map\n',
            hint: 'for (k, c) in items { map[k, default: 0] += c }; let out = map.keys.sorted().map { k in let v = map[k] ?? 0; let r = v % 100; return "\\(k)=$\\(v/100).\\(r < 10 ? "0\\(r)" : "\\(r)")" }.joined(separator: " "); print(out)',
            testCases: [{ input: '(none)', expectedOutput: 'api=$4.05 dev=$20.00' }],
            solutionCode: 'let items = [("api", 405), ("dev", 1505), ("dev", 495)]\nvar map: [String: Int] = [:]\nfor (k, c) in items { map[k, default: 0] += c }\nlet out = map.keys.sorted().map { k -> String in\n    let v = map[k] ?? 0\n    let r = v % 100\n    return "\\(k)=$\\(v / 100).\\(r < 10 ? "0\\(r)" : "\\(r)")"\n}.joined(separator: " ")\nprint(out)',
            solutionExplanation: 'Clean map aggregation avoids float drift and random hash order simultaneously.'
          },
          mcqs: [
            { q: 'Why does `totals.keys.sorted()` matter before asserting printed Dictionary output in Swift tests?', opts: ['Dictionaries empty otherwise', 'Swift randomizes Dictionary hash seeds per execution just like Go/Rust!', 'Slower map', 'Compiler rule'], ans: 1, exp: 'Always sort keys explicitly for deterministic reports.' },
            { q: 'How does Swift’s `map[k, default: 0] += 5` avoid reading `Optional<Int>` directly?', opts: ['Unsafe wrap', 'Supplies `0` whenever `k` is absent, mutating the slot in place cleanly!', 'Sets nil', 'Creates Set'], ans: 1, exp: 'Default-value subscripting supports direct `+=` mutation.' },
            { q: 'What zero-Foundation helper safely formats single-digit remainder `5` -> `"05"` cleanly on Linux & iOS?', opts: ['NSString only', 'Ternary `rem < 10 ? "0\\(rem)" : "\\(rem)"` (zero external imports!)', 'printf', 'Double format'], ans: 1, exp: 'Works cleanly in pure Swift stdlib everywhere.' },
            { q: 'Why keep `Tx` as `struct Tx` rather than `class Tx` here?', opts: ['No reason', 'Value structs have zero ARC overhead and auto-free trivially!', 'Classes disallowed in Arrays', 'More inheritance'], ans: 1, exp: 'Immutable data records belong as `struct`s in Swift.' },
            { q: 'Wait—in Swift’s `totals[k]`, why prefer `totals[k] ?? 0` over `totals[k]!` even right after iterating `totals.keys`?', opts: ['Faster', 'Avoids `!` habits that crash if code refactors concurrently or elsewhere!', 'Required Swift 6', 'String cast'], ans: 1, exp: 'Safe `??` or iterating `for (k, v) in totals.sorted { $0.key < $1.key }` eliminates `!` completely!' }
          ]
        },
        {
          id: 'swift-project-intermediate',
          title: 'Project 2 (Intermediate): Enum-Driven Order State Machine & Reducer',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Associated-value enum State/Event', 'Pure mutating/returning reducer', 'Guard transition validation', 'Unit-testable without UI'],
          shortSummary: 'Implement a pure value-type state machine managing checkout transitions (`pending -> paid -> shipped`) with exhaustive `switch` rules.',
          whyImportant: 'Pure enum reducers isolate business transition invariants cleanly from SwiftUI Views and network side effects!',
          realWorldUse: 'iOS Composable Architecture (TCA) reducers, checkout wizards, and Bluetooth connection state machines.',
          explanation: [
            'Pair `enum OrderState: Equatable` (`pending`, `paid(amount: Int)`, `shipped(tracking: String)`) with `enum OrderEvent` inside a pure `func reduce(_ state: OrderState, _ event: OrderEvent) -> OrderState`.',
            'Only allow `.ship(id)` when state is `.paid`—returning state unchanged (or throwing explicit transition error) for out-of-order jumps!'
          ],
          howItWorks: 'Switching over `(state, event)` tuples expresses every legal state transition matrix exhaustively.',
          syntax: 'switch (state, event) { case (.pending, .pay(let amt)): ... }',
          keyRules: ['Model states as mutually exclusive `enum` cases rather than conflicting booleans (`isPaid`, `isShipped`).', 'Test state transitions purely in plain Swift tests.', 'Match `(state, event)` tuples cleanly for guarded transitions.'],
          commonMistakes: ['Allowing `.pending` directly to `.shipped` without checking payment state first.'],
          terminology: [{ term: 'Tuple Transition Matrix', definition: '`switch (state, event)` pattern cleanly matching source-state + trigger pairs.' }],
          code: 'enum OrdState: Equatable { case draft, paid(Int), shipped(String) }\nenum OrdEv { case pay(Int), ship(String) }\nfunc reduce(_ s: OrdState, _ e: OrdEv) -> OrdState {\n    switch (s, e) {\n    case (.draft, .pay(let amt)) where amt > 0: return .paid(amt)\n    case (.paid, .ship(let code)): return .shipped(code)\n    default: return s\n    }\n}\nlet s1 = reduce(.draft, .pay(100))\nlet s2 = reduce(s1, .ship("TRK9"))\nprint("\\(s1) | \\(s2)")',
          expectedOutput: 'paid(100) | shipped("TRK9")',
          lineByLine: [{ line: 'case (.draft, .pay(let amt)) where amt > 0:', explanation: 'Guards valid source state AND positive amount in a single declarative pattern!' }],
          exercise: {
            title: 'Tuple-Switch Payment Guard Machine',
            question: 'Write `step(_ s: String, _ ev: String) -> String` handling `("IDLE", "START") -> "RUN"`, `("RUN", "STOP") -> "DONE"`, else `s`. Print calls `("IDLE","START")`, `("IDLE","STOP")` -> `"RUN IDLE"`.',
            requirements: ['Use tuple switch `(s, ev)` cleanly enforcing valid state edges'],
            starterCode: 'func step(_ s: String, _ ev: String) -> String {\n    // Tuple switch guarding transitions\n    return s\n}\nprint("\\(step("IDLE", "START")) \\(step("IDLE", "STOP"))")',
            hint: 'switch (s, ev) { case ("IDLE", "START"): return "RUN"; case ("RUN", "STOP"): return "DONE"; default: return s }',
            testCases: [{ input: '(none)', expectedOutput: 'RUN IDLE' }],
            solutionCode: 'func step(_ s: String, _ ev: String) -> String {\n    switch (s, ev) {\n    case ("IDLE", "START"): return "RUN"\n    case ("RUN", "STOP"): return "DONE"\n    default: return s\n    }\n}\nprint("\\(step("IDLE", "START")) \\(step("IDLE", "STOP"))")',
            solutionExplanation: 'Tuple switching blocks invalid `IDLE -> DONE` skips declaratively.'
          },
          mcqs: [
            { q: 'Why does `switch (state, event)` shine for implementing finite state machines in Swift?', opts: ['Loops faster', 'Unpacks BOTH current state AND incoming event together with `where` guards cleanly in flat readable arms!', 'Mutable classes only', 'Avoids enums'], ans: 1, exp: 'Tuple switching maps state diagrams directly into verified code.' },
            { q: 'What guarantees `enum OrdState: Equatable` supports instant unit test `assert(reduce(...) == .paid(100))`?', opts: ['Compiler synthesizes `Equatable` automatically whenever associated values are `Equatable`!', 'NSObject superclass', 'Manual operator', 'JSON encode'], ans: 0, exp: 'Enums with `Equatable` payloads synthesize `==` cleanly.' },
            { q: 'Why prevent `.draft -> .shipped` directly inside `reduce` rather than relying on UI button disabling alone?', opts: ['Faster UI', 'Defense in depth: async network retries or deeplinks could still dispatch `.ship` while `.draft`!', 'SwiftUI requires it', 'Saves RAM'], ans: 1, exp: 'Always enforce business invariants inside the reducer itself.' },
            { q: 'How do Redux/TCA SwiftUI apps turn async API side effects cleanly inside pure state architectures?', opts: ['Global callbacks', 'Reducer updates state cleanly and returns an `Effect` run outside the pure state function!', 'sleep() in reducer', 'Force unwrap'], ans: 1, exp: 'Separates deterministic state transitions from async I/O cleanly.' },
            { q: 'Which check validates `amt > 0` right inside a `case` arm cleanly?', opts: ['if after case:', '`case .pay(let amt) where amt > 0:`', 'guard case', 'try pay'], ans: 1, exp: '`where` clauses refine pattern matches right in the case header.' }
          ]
        },
        {
          id: 'swift-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window Rate Limiter (`struct` / `actor` Ready)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Value/Actor RateLimiter design', 'Expired timestamp sliding eviction', 'Injectable clock testability', 'Clean remaining quota API'],
          shortSummary: 'Engineer a sliding-window Rate Limiter tracking per-tenant hit arrays with injectable time testing and actor-ready encapsulation.',
          whyImportant: 'Combines Swift collections, `mutating` / `actor` isolation, sliding time eviction, and instant deterministic testing.',
          realWorldUse: 'Vapor backend API throttling, iOS search-debounce/quota guards, and SDK retry limiters.',
          explanation: [
            'Per client key, filter timestamps cleanly inside `[nowMs - winMs + 1 ... nowMs]` (or remove stale hits while `first <= nowMs - winMs`), check `hits.count < maxReq`, and append `nowMs` only when admitted!',
            'Notice encapsulating inside `struct RateLimiter` works seamlessly either single-threaded OR wrapped cleanly inside **`actor RateLimiter`** for multi-task Swift 6 concurrency!'
          ],
          howItWorks: 'Accepting `nowMs: Int` directly eliminates brittle `Task.sleep` inside test cases.',
          syntax: 'mutating func allow(_ key: String, nowMs: Int) -> Bool',
          keyRules: ['Append timestamp ONLY when `allow` admits the request (`hits.count < maxReq`).', 'Prune expired timestamps before checking quota count.', 'Wrap inside an `actor` cleanly whenever multiple async `Task`s share the limiter concurrently.'],
          commonMistakes: ['Recording denied retries inside `hits` (locking legitimate callers out!).', 'Using wall `Date()` internally without allowing injected clock timestamps in tests.'],
          terminology: [{ term: 'Actor-Wrappable Core', definition: 'Pure `struct` state logic cleanly isolated inside an `actor` shell for thread-safe async access.' }],
          code: 'struct RateLimiter {\n    let maxReq: Int; let winMs: Int\n    private var hits: [String: [Int]] = [:]\n    mutating func allow(_ key: String, nowMs: Int) -> Bool {\n        var kept = (hits[key] ?? []).filter { nowMs - $0 < winMs }\n        if kept.count >= maxReq { hits[key] = kept; return false }\n        kept.append(nowMs)\n        hits[key] = kept\n        return true\n    }\n}\nvar lim = RateLimiter(maxReq: 2, winMs: 1000)\nprint("\\(lim.allow("u1", 100)) \\(lim.allow("u1", 200)) \\(lim.allow("u1", 300)) \\(lim.allow("u1", 1200))")',
          expectedOutput: 'true true false true',
          lineByLine: [{ line: '(hits[key] ?? []).filter { nowMs - $0 < winMs }', explanation: 'Retains active timestamps cleanly within the rolling window.' }],
          exercise: {
            title: 'Sliding Quota Decision & Remaining Count',
            question: 'Write `RateLimiter(maxReq: 2, winMs: 500)` pruning expired hits (`now - $0 < winMs`), test `"a"` at `t = 0, 100, 200, 600`, and print `"true true false true"`.',
            requirements: ['Filter expired timestamps and count only admitted hits'],
            starterCode: 'struct Quota {\n    let maxReq: Int; let winMs: Int\n    private var map: [String: [Int]] = [:]\n    mutating func allow(_ k: String, now: Int) -> Bool {\n        // Filter now - $0 < winMs, reject if >= maxReq, else append\n        return false\n    }\n}\nvar q = Quota(maxReq: 2, winMs: 500)\nprint("\\(q.allow("a", 0)) \\(q.allow("a", 100)) \\(q.allow("a", 200)) \\(q.allow("a", 600))")',
            hint: 'var kept = (map[k] ?? []).filter { now - $0 < winMs }; if kept.count >= maxReq { map[k] = kept; return false }; kept.append(now); map[k] = kept; return true',
            testCases: [{ input: '(none)', expectedOutput: 'true true false true' }],
            solutionCode: 'struct Quota {\n    let maxReq: Int; let winMs: Int\n    private var map: [String: [Int]] = [:]\n    mutating func allow(_ k: String, now: Int) -> Bool {\n        var kept = (map[k] ?? []).filter { now - $0 < winMs }\n        if kept.count >= maxReq { map[k] = kept; return false }\n        kept.append(now)\n        map[k] = kept\n        return true\n    }\n}\nvar q = Quota(maxReq: 2, winMs: 500)\nprint("\\(q.allow("a", 0)) \\(q.allow("a", 100)) \\(q.allow("a", 200)) \\(q.allow("a", 600))")',
            solutionExplanation: 'Prunes expired entries before quota test so t=600 clears earlier entries cleanly.'
          },
          mcqs: [
            { q: 'How do you promote `struct RateLimiter` safely to concurrent async Vapor route handlers in Swift 6?', opts: ['Use unsafe pointer', 'Wrap it inside an `actor RateLimiter` so Swift serializes mutations free from data races!', 'Make global var', 'Use NotificationCenter'], ans: 1, exp: '`actor` protects mutable map state cleanly across concurrent `async` calls.' },
            { q: 'Why pass `nowMs` directly into `allow(key, nowMs: Int)` during unit tests?', opts: ['No Date in Swift', 'Allows deterministic millisecond-exact window boundary tests running in microseconds!', 'Saves memory', 'Avoids ARC'], ans: 1, exp: 'Time injection avoids flaky `Task.sleep` timing waits.' },
            { q: 'When `kept.isEmpty`, why remove empty key entries (`hits[key] = nil`) cleanly?', opts: ['Syntax requirement', 'Evicts stale keys from memory so long-running servers don’t retain millions of idle client keys!', 'Faster sort', 'Swift 6 rule'], ans: 1, exp: 'Assigning `nil` deletes expired dictionary keys freeing memory.' },
            { q: 'Why NEVER append rejected (`false`) request timestamps into `hits[key]`?', opts: ['Smaller binary', 'Counting rejected retries keeps extending lockouts unfairly!', 'Array sort bug', 'Integer overflow'], ans: 1, exp: 'Only admitted timestamps belong inside the quota window.' },
            { q: 'For extreme request rates (`10k req/s` per key), what collection cuts front removal from `O(n)` to `O(1)`?', opts: ['Array', 'Swift Collections `Deque` (`Collections` package) or ring buffer index!', 'Set', 'Dictionary'], ans: 1, exp: '`Deque.popFirst()` runs in O(1) while preserving contiguous cache locality.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'swift-proj-budget',
      title: 'Cents-Safe Swift Expense Ledger',
      difficulty: 'Beginner',
      overview: 'Aggregate expenses cleanly in integer cents inside a Dictionary sorted deterministically by category name.',
      objectives: ['Use value structs and default Dictionary subscripting', 'Eliminate Double rounding errors cleanly'],
      requiredConcepts: ['struct', 'dict[k, default: 0]', 'keys.sorted()', 'Zero-padded cents'],
      steps: [
        'Model entries as immutable `struct Tx` holding integer `cents`.',
        'Sum totals via `totals[t.cat, default: 0] += t.cents`.',
        'Iterate sorted keys to print deterministic `$X.YY` outputs.'
      ],
      sourceCode: 'let items = [("api", 405), ("dev", 1505), ("dev", 495)]\nvar map: [String: Int] = [:]\nfor (k, c) in items { map[k, default: 0] += c }\nfor k in map.keys.sorted() { let v = map[k] ?? 0; let r = v % 100; print("\\(k)=$\\(v/100).\\(r < 10 ? "0\\(r)" : "\\(r)")") }',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Demonstrates safe Optional-free grouping and deterministic formatting.',
      extensions: ['Conform `Tx` to `Codable` for JSON persistence.', 'Add SwiftUI summary chart card.'],
      languageLabel: 'Swift'
    },
    {
      id: 'swift-proj-fsm',
      title: 'Enum-Driven Order State Machine',
      difficulty: 'Intermediate',
      overview: 'Design a pure value-type state reducer using associated-value enums and tuple `(state, event)` switches.',
      objectives: ['Eliminate impossible states via closed enum definitions', 'Verify valid transition guards cleanly'],
      requiredConcepts: ['enum associated values', 'Tuple switch', 'where guards', 'Equatable'],
      steps: [
        'Define `enum OrdState: Equatable` and `enum OrdEv`.',
        'Implement pure `reduce(state, event)` matching valid edges.',
        'Assert happy and rejected transitions in isolated unit tests.'
      ],
      sourceCode: 'enum S: Equatable { case draft, paid(Int), shipped(String) }\nenum E { case pay(Int), ship(String) }\nfunc red(_ s: S, _ e: E) -> S { switch (s, e) { case (.draft, .pay(let a)) where a > 0: return .paid(a); case (.paid, .ship(let c)): return .shipped(c); default: return s } }\nprint(red(red(.draft, .pay(100)), .ship("T9")))',
      expectedResult: 'shipped("T9")',
      explanation: 'Pure state modeling ready directly for iOS MVI/TCA architectures.',
      extensions: ['Wrap inside `@Observable` SwiftUI store.', 'Log transitions via structured OSLog.'],
      languageLabel: 'Swift'
    },
    {
      id: 'swift-proj-limiter',
      title: 'Actor-Ready Sliding-Window Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Build a deterministic quota limiter filtering expired hit timestamps cleanly with injectable timestamps.',
      objectives: ['Maintain rolling window cleanly without sleeping tests', 'Design cleanly for actor isolation in Swift 6'],
      requiredConcepts: ['mutating / actor', 'Dictionary pruning', 'Time injection', 'filter'],
      steps: [
        'Maintain `[String: [Int]]` hit arrays per tenant key.',
        'Prune expired timestamps `now - ts < windowMs` before comparing `maxReq`.',
        'Verify burst rejection and post-window reset deterministically.'
      ],
      sourceCode: 'struct Q { let maxReq: Int; let win: Int; var m: [String: [Int]] = [:]; mutating func ok(_ k: String, now: Int) -> Bool { var kept = (m[k] ?? []).filter { now - $0 < win }; if kept.count >= maxReq { m[k] = kept; return false }; kept.append(now); m[k] = kept; return true } }\nvar q = Q(maxReq: 2, win: 500); print("\\(q.ok("a",0)) \\(q.ok("a",100)) \\(q.ok("a",200)) \\(q.ok("a",600))")',
      expectedResult: 'true true false true',
      explanation: 'Ready for both client debounce throttling and Vapor backend middleware.',
      extensions: ['Convert `struct` to Swift 6 `actor` for concurrent tasks.', 'Use Swift Collections `Deque` for O(1) eviction.'],
      languageLabel: 'Swift'
    }
  ]
};
