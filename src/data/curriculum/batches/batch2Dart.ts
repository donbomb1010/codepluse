import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2DartCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Dart', 'simulated', [
    {
      id: 'dart-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Dart 3 SDK & AOT/JIT compiler, Pub/syntax & entry main(), final/const/late & sound null safety, data types & casting, I/O & cascade operators (..), Strings, control flow & Dart 3 switch patterns, and loops.',
      topics: [
        {
          id: 'dart-intro-uses',
          title: 'Introduction to Dart 3, Sound Null Safety & JIT vs AOT Runtimes',
          chapterTitle: 'Chapter 1: Dart 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Dart dual JIT (hot reload) + AOT (ARM64 native) engine', 'Dart 3 sound null safety & pattern matching', 'Dart VM CLI, Web (Wasm/JS) & Flutter targets', 'void main() entry point'],
          shortSummary: 'Dart 3 compiles both dynamically with sub-second Flutter Hot Reload (JIT) and natively to ARM64 machine binaries (AOT) with 100% sound null safety.',
          whyImportant: 'Dart’s dual-mode compiler explains why Flutter feels fast like a scripting framework while shipping zero-bridge 60–120fps native apps!',
          realWorldUse: 'Flutter cross-platform iOS/Android/Desktop apps, Serverpod backends, and CLI binaries compiled via `dart compile exe`.',
          explanation: [
            'During development, **Dart JIT** injects code changes directly into a running VM (**Stateful Hot Reload**). In release builds, **Dart AOT** compiles directly to native ARM/x64 machine instructions.',
            '**Sound Null Safety** (100% enforced in Dart 3+) proves at compile time which variables can NEVER be `null`, shrinking binary size and preventing null-pointer crashes!'
          ],
          howItWorks: 'Every program starts inside top-level `void main() { ... }` and optimizes away null-checks cleanly using sound type guarantees.',
          syntax: 'void main() {\n  const lang = "Dart 3";\n  print("Hello $lang!");\n}',
          keyRules: ['Every Dart CLI/app starts inside top-level `void main()`.', 'Use `$var` and `${expr}` inside strings instead of `+` concatenation.', 'End statements cleanly with semicolons `;`.'],
          commonMistakes: ['Writing `"Result: " + count` without `.toString()` (Dart does NOT implicitly coerce `int` into `String` on `+`—always use `"Result: $count"`!).'],
          terminology: [
            { term: 'Dart JIT vs AOT', definition: 'Just-In-Time VM for fast dev Hot Reload vs Ahead-Of-Time machine compilation for production performance.' },
            { term: 'Sound Null Safety', definition: 'Compiler-guaranteed separation between nullable (`String?`) and strictly non-nullable (`String`) types.' }
          ],
          code: 'void main() {\n  const version = 3;\n  print("Hello Dart $version!");\n}',
          expectedOutput: 'Hello Dart 3!',
          lineByLine: [{ line: 'print("Hello Dart $version!");', explanation: 'Interpolates integer constant cleanly without `.toString()` boilerplate.' }],
          exercise: {
            title: 'Dart 3 Interpolated Greeting',
            question: 'Write `void main()` declaring `final name = "Flutter"` and `const year = 3`, printing `"Dart $year + $name"`.',
            requirements: ['Use final, const, and $ interpolation inside void main()'],
            starterCode: 'void main() {\n  final name = "Flutter";\n  const year = 3;\n  // Print Dart 3 + Flutter\n}',
            hint: 'print("Dart $year + $name");',
            testCases: [{ input: '(none)', expectedOutput: 'Dart 3 + Flutter' }],
            solutionCode: 'void main() {\n  final name = "Flutter";\n  const year = 3;\n  print("Dart $year + $name");\n}',
            solutionExplanation: 'String interpolation embeds `int` and `String` values cleanly in one readable literal.'
          },
          mcqs: [
            { q: 'Why does Flutter’s Sub-Second Hot Reload work seamlessly in debug mode while production APKs hit native 120fps speeds?', opts: ['Runs JS bridge', 'Dart runs a fast JIT VM during development AND compiles AOT ARM64 machine code for release!', 'Caches HTML', 'Uses JVM bytecode'], ans: 1, exp: 'Dual JIT/AOT execution is one of Dart’s biggest engineering advantages.' },
            { q: 'What compiler error occurs for `print("Count: " + 5);` in Dart?', opts: ['Works silently', 'TypeError: `int` cannot be assigned to `+` on `String` — use string interpolation `"Count: $n"` instead!', 'Prints 5', 'Throws NullError'], ans: 1, exp: 'Dart enforces explicit `+` types; interpolation `"$n"` calls `.toString()` cleanly.' },
            { q: 'In Dart 3+, can a variable declared `String s` EVER hold `null` at runtime?', opts: ['Yes, via reflection', 'No! Sound Null Safety prohibits `null` inside non-nullable types completely at compile time and runtime!', 'Only uninitialized', 'Only maps'], ans: 1, exp: 'Only explicit `String?` types permit `null`.' },
            { q: 'Which CLI command compiles a standalone native executable from a Dart CLI tool?', opts: ['dart build native', '`dart compile exe bin/main.dart`', 'dart pack', 'flutter apk'], ans: 1, exp: '`dart compile exe` builds zero-dependency AOT binaries.' },
            { q: 'When does `$expr` require braces `${expr}` inside a Dart string?', opts: ['Always', 'Whenever accessing a property/expression more complex than a single identifier (`"${user.name}"` or `"${a + b}"`)!', 'Only ints', 'Only single quotes'], ans: 1, exp: 'Single variables use `$name`; member access or math needs `${...}`.' }
          ]
        },
        {
          id: 'dart-hello',
          title: 'Syntax, `pubspec.yaml`, Semicolons, `///` Doc Comments & `assert`',
          chapterTitle: 'Chapter 1: Dart 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['pubspec.yaml & dart pub get', 'dart analyze + dart format built-in toolchain', '/// Markdown doc comments & [symbol] links', 'Debug-only assert() checks'],
          shortSummary: 'Format, lint, and verify Dart projects natively using built-in `dart format`, strict `dart analyze`, `pubspec.yaml` lockfiles, and debug `assert(...)`.',
          whyImportant: 'Notice `assert(condition)` runs **ONLY in debug/dev mode** and is stripped completely from AOT release builds—ideal for checking expensive invariants during testing without costing release CPU!',
          realWorldUse: 'Every Flutter/Dart package (`pubspec.yaml` + `pubspec.lock`), CI (`dart analyze --fatal-infos && dart test`).',
          explanation: [
            'Dart includes official formatting (`dart format`) and static analysis (`dart analyze`) out of the box—no third-party config wars needed!',
            'Check invariants cheaply during dev/tests with **`assert(cond, "msg")`** (runs zero instructions in AOT production binaries!).'
          ],
          howItWorks: 'Run `dart test` & `dart analyze` before pushing; commit `pubspec.lock` for apps (omit `pubspec.lock` when publishing libraries!).',
          syntax: '/// Clamps [n] inside 0..100.\nint clampPct(int n) => n.clamp(0, 100);',
          keyRules: ['Commit `pubspec.lock` for applications; gitignore it for reusable pub packages.', 'Remember `assert()` expressions DO NOT EXECUTE in release AOT mode—never put side effects inside `assert(...)`!', 'Use `dart format` consistently across every file.'],
          commonMistakes: ['Writing `assert(saveToDb());` expecting `saveToDb()` to execute in production release builds (`saveToDb` gets stripped completely!!).', 'Ignoring `dart analyze` warnings leaving dead variables or un-awaited Futures (`unawaited_futures`).'],
          terminology: [{ term: 'Release Assert Stripping', definition: 'Dart AOT compiler removes all `assert(...)` calls completely in release builds for zero overhead.' }],
          code: 'int clampPct(int n) => n.clamp(0, 100);\nvoid main() {\n  assert(clampPct(-5) == 0 && clampPct(150) == 100);\n  print("DART_READY:${clampPct(85)}");\n}',
          expectedOutput: 'DART_READY:85',
          lineByLine: [{ line: 'assert(clampPct(-5) == 0 && clampPct(150) == 100);', explanation: 'Verifies boundary invariants in dev/VM runs (`dart --enable-asserts`).' }],
          exercise: {
            title: 'Arrow Helper & Safe Normalization Verifier',
            question: 'Write single-expression arrow function `String slug(String s) => s.trim().toLowerCase().replaceAll(" ", "-");`, verify inside `if (slug("Code Pulse") != "code-pulse") throw Exception("fail");`, and print `slug("Dart Three")`.',
            requirements: ['Use => arrow function and runtime verification inside main()'],
            starterCode: 'String slug(String s) => ""; // Implement trim, toLowerCase, replaceAll(" ", "-")\nvoid main() {\n  if (slug("Code Pulse") != "code-pulse") throw Exception("fail");\n  print(slug("Dart Three"));\n}',
            hint: 'String slug(String s) => s.trim().toLowerCase().replaceAll(" ", "-");',
            testCases: [{ input: '(none)', expectedOutput: 'dart-three' }],
            solutionCode: 'String slug(String s) => s.trim().toLowerCase().replaceAll(" ", "-");\nvoid main() {\n  if (slug("Code Pulse") != "code-pulse") throw Exception("fail");\n  print(slug("Dart Three"));\n}',
            solutionExplanation: 'Notice using real `if (...) throw` for checks that must survive even without `--enable-asserts`!'
          },
          mcqs: [
            { q: 'What serious production bug occurs if you write `assert(initConfig());` inside a Flutter app?', opts: ['Runs twice', 'Flutter release AOT builds strip `assert(...)` completely—so `initConfig()` NEVER runs in production!', 'Throws SyntaxError', 'Blocks UI thread'], ans: 1, exp: 'Never put required side-effecting logic inside `assert()`!' },
            { q: 'Which two built-in Dart CLI commands format and statically lint every `.dart` file out of the box?', opts: ['dart prettier && dart eslint', '`dart format` and `dart analyze`', 'dart fmt && dart vet', 'flutter clean && lint'], ans: 1, exp: 'Standard official tooling ships with every Dart SDK.' },
            { q: 'Should reusable libraries published on `pub.dev` commit `pubspec.lock` vs runnable end-user apps?', opts: ['Both commit', 'End-user apps commit `pubspec.lock` for reproducible builds; libraries leave it out so consumers resolve flexible dependency ranges!', 'Libraries only', 'Neither'], ans: 1, exp: 'Standard Dart/Flutter ecosystem convention cleanly.' },
            { q: 'What comment style populates `dart doc` API documentation with clickable cross-links `[MyClass]`?', opts: ['/* * */', '`/// Triple-slash doc comments`', '// @doc', '#'], ans: 1, exp: 'Effective Dart mandates `///` Markdown doc comments cleanly.' },
            { q: 'When writing single-expression pure getters or helpers in Dart, what concise syntax eliminates braces?', opts: ['def ...', '`=> expression;` arrow body syntax', 'fn()', '->'], ans: 1, exp: '`=>` evaluates and returns a single expression concisely.' }
          ]
        },
        {
          id: 'dart-null-extensions',
          title: 'Variables (`final` vs `const`, `late`), Sound Null Safety (`?`, `?.`, `??`, `!`)',
          chapterTitle: 'Chapter 1: Dart 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['var vs final (runtime single-assign) vs const (compile-time canonical)', 'Why avoid late where possible & risky ! operator', 'Null-aware ?. / ?? / ??= / ?.. cascade', 'Flow promotion on local vars (NOT instance fields pre-3.2 unless private final!)'],
          shortSummary: 'Distinguish runtime `final` from compile-time `const`, safely unwrap nullable `T?` values via `??` / `?.` / local promotion, and avoid crashes from `!`.',
          whyImportant: 'Top Dart surprise: nullable **instance fields** (`String? name;`) do NOT auto-promote after `if (name != null)` (unless `private final`) because getters can be overridden—copy into a local `final n = name;` or pattern match `if (name case final n?)`!',
          realWorldUse: 'Flutter `const EdgeInsets` widget optimization, JSON optional fields (`user?.bio ?? "None"`), and safe null promotion.',
          explanation: [
            '**`final`** evaluates once at runtime (`final now = DateTime.now()`); **`const`** is fixed deeply at compile time (`const list = [1, 2]` is immutable AND canonicalized in memory!).',
            'Replace unsafe force-unwrap `!` (`LateInitializationError` / `Null check operator used on a null value`) with fallback **`??`** or Dart 3 **`if (val case final v?)`**!'
          ],
          howItWorks: 'Copying a nullable mutable field `var raw = obj.tag;` into `final raw` allows Dart flow analysis to promote it cleanly inside `if (raw != null)`.',
          syntax: 'final label = raw?.trim() ?? "default";\nif (raw case final v?) { print(v.length); }',
          keyRules: ['Prefer `final` (or `const` on widgets/literals) over `var` whenever not reassigned.', 'Use `??` or `if (x != null)` promotion instead of `!` force-unwrap.', 'Avoid `late` unless initialization order guarantees assignment cleanly (prefer nullable `T?` over `late` risk!).'],
          commonMistakes: ['Writing `final x = [1, 2]; x.add(3)` thinking `final` freezes the list (`final` freezes ONLY the variable binding—only **`const`** deeply freezes the object!).', 'Using `late` field that throws `LateInitializationError` at runtime when forgotten in one code branch!'],
          terminology: [
            { term: 'final vs const', definition: '`final` assigns once at runtime (referenced collections stay mutable); `const` produces deeply immutable compile-time constants.' },
            { term: 'Local Null Promotion', definition: 'Flow-typing narrowing `T?` to `T` automatically after `if (x != null)` on locals or `private final` fields (Dart 3.2+).' }
          ],
          code: 'String greet(String? raw) {\n  final clean = raw?.trim();\n  if (clean == null || clean.isEmpty) return "Guest";\n  return clean.toUpperCase();\n}\nvoid main() {\n  print("${greet("  ada ")} | ${greet(null)}");\n}',
          expectedOutput: 'ADA | Guest',
          lineByLine: [{ line: 'final clean = raw?.trim();', explanation: 'Safely invokes `.trim()` only if `raw` is non-null, promoting `clean` cleanly on line 3.' }],
          exercise: {
            title: 'Zero-Bang Null Coalescing & Pattern Promotion',
            question: 'Write `int textLen(String? s)` using `??` or `if (s == null) return 0;` cleanly WITHOUT `!`, then print `"${textLen("dart")} ${textLen(null)}"` -> `"4 0"`.',
            requirements: ['Avoid ! null assertion operator completely'],
            starterCode: 'int textLen(String? s) {\n  // Return s.length safely without using !\n  return 0;\n}\nvoid main() {\n  print("${textLen("dart")} ${textLen(null)}");\n}',
            hint: 'if (s == null) return 0; return s.length;',
            testCases: [{ input: '(none)', expectedOutput: '4 0' }],
            solutionCode: 'int textLen(String? s) => s?.length ?? 0;\nvoid main() {\n  print("${textLen("dart")} ${textLen(null)}");\n}',
            solutionExplanation: '`s?.length ?? 0` safely returns `0` for `null` without risking runtime crashes.'
          },
          mcqs: [
            { q: 'Does `final nums = [1, 2]; nums.add(3);` compile and run in Dart?', opts: ['Runtime UnsupportedError', 'Yes! `final` prevents reassigning `nums = ...`, NOT mutating the list—use `const [1, 2]` for deep immutability!', 'Compile error', 'Silently drops 3'], ans: 1, exp: '`final` = single variable binding; `const` = deeply immutable compile constant.' },
            { q: 'Why does `if (user.email != null) { send(user.email); }` STILL show a null-safety error on a public `String? email;` class property?!', opts: ['Compiler bug', 'Public fields in Dart generate getters that subclasses or concurrent logic could override—copy to `final e = user.email;` first!', 'Requires late', 'Needs !'], ans: 1, exp: 'Dart 3.2+ promotes `private final` fields automatically; public fields copy to locals cleanly.' },
            { q: 'When does `late String title;` pose a runtime hazard matching old null bugs?', opts: ['Never', 'Reading `title` before assigning it throws a runtime `LateInitializationError` bypassing compile-time null checks!', 'Slows JIT', 'Breaks JSON'], ans: 1, exp: 'Use constructor parameters or `String?` instead of `late` whenever possible.' },
            { q: 'What operator assigns a default value ONLY if a variable currently holds `null`?', opts: ['?=', '`??=` (`cache ??= compute()`)', '||=', ':=?'], ans: 1, exp: 'Null-aware assignment `??=` initializes lazily cleanly.' },
            { q: 'Notice identical `const Text("Hi")` widgets in Flutter share ONE memory allocation—why?', opts: ['GC deduplicates strings', '`const` expressions are **canonicalized** (`identical(const [1], const [1]) == true`)!', 'Hot reload', 'VM heap sweep'], ans: 1, exp: '`const` lets Flutter compare widget subtrees cleanly with `identical()` in O(1)!' }
          ]
        },
        {
          id: 'dart-types-casting',
          title: 'Data Types (`int`, `double`, `num`, `Record`), Explicit Conversions & `as`/`is`',
          chapterTitle: 'Chapter 1: Dart 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['int (64-bit) / double / num base type', 'Truncating ~/ vs float / division', 'int.tryParse vs crashing int.parse', 'Dart 3 Positional & Named Records ((int, String))'],
          shortSummary: 'Master Dart numbers (`~/`, `int.tryParse`), safe type checking (`is` auto-promoting vs throwing `as`), and zero-boilerplate Dart 3 typed **Records**.',
          whyImportant: 'Remember Dart `5 / 2` returns **`double` `2.5`** (even on integers!), whereas **`5 ~/ 2`** gives integer division **`2`**! Plus Dart 3 **Records** `(int, {String msg})` return multiple typed values cleanly without wrapper classes!',
          realWorldUse: 'Safe form parsing (`int.tryParse`), multi-value returns `(ok, err)` via Records, and JSON `is Map<String, dynamic>` checks.',
          explanation: [
            'Call **`int.tryParse(raw)`** returning `int?` (`null` on invalid input) instead of crashing `int.parse` on user text!',
            '**Dart 3 Records** (`(int code, String msg)`) are anonymous, immutable, value-equal (`==`) tuples usable directly as return types or Map keys!'
          ],
          howItWorks: '`if (raw is String)` automatically promotes `raw` cleanly inside the block without needing an unsafe `(raw as String)` cast!',
          syntax: '(int, {bool ok}) parsePair(String s) => (int.tryParse(s) ?? 0, ok: int.tryParse(s) != null);',
          keyRules: ['Use `tryParse` (`int.tryParse`, `double.tryParse`, `DateTime.tryParse`) on all untrusted strings.', 'Guard unknown dynamic JSON via `if (x is String)` rather than crashing `x as String`.', 'Use `~/` for integer quotient (`7 ~/ 2 == 3`) since `/` ALWAYS returns `double`.'],
          commonMistakes: ['Writing `int mid = (low + high) / 2;` (`double` fails assigning to `int`—write `(low + high) ~/ 2`!).', 'Writing `x as int` on untrusted `Object?` causing uncaught `TypeError` instead of `x is int ? ...`!'],
          terminology: [
            { term: 'Truncating Division (~/)', definition: 'Dart integer quotient operator (`7 ~/ 2 == 3`) complementing floating-point `/` (`7 / 2 == 3.5`).' },
            { term: 'Dart 3 Record', definition: 'Immutable anonymous value-equal fixed collection (`(int, String)`) returning multiple typed values cleanly.' }
          ],
          code: '(int, String) divMod(int a, int b) => (a ~/ b, "rem:${a % b}");\nvoid main() {\n  final (q, r) = divMod(17, 5);\n  final bad = int.tryParse("9x") ?? -1;\n  print("$q $r $bad");\n}',
          expectedOutput: '3 rem:2 -1',
          lineByLine: [{ line: 'final (q, r) = divMod(17, 5);', explanation: 'Pattern-destructures returned Dart 3 Record tuple cleanly into two typed variables!' }],
          exercise: {
            title: 'Record Multi-Return & Safe `tryParse`',
            question: 'Write `({int val, bool ok}) parseIntSafe(String s)` returning `(val: v ?? 0, ok: v != null)` using `int.tryParse(s)`. Print `"${a.val}:${a.ok} | ${b.val}:${b.ok}"` for `"42"` and `"bad"` -> `"42:true | 0:false"`.',
            requirements: ['Use Dart 3 named Record return and int.tryParse'],
            starterCode: '({int val, bool ok}) parseIntSafe(String s) {\n  final v = int.tryParse(s);\n  return (val: 0, ok: false);\n}\nvoid main() {\n  final a = parseIntSafe("42");\n  final b = parseIntSafe("bad");\n  print("${a.val}:${a.ok} | ${b.val}:${b.ok}");\n}',
            hint: 'return (val: v ?? 0, ok: v != null);',
            testCases: [{ input: '(none)', expectedOutput: '42:true | 0:false' }],
            solutionCode: '({int val, bool ok}) parseIntSafe(String s) {\n  final v = int.tryParse(s);\n  return (val: v ?? 0, ok: v != null);\n}\nvoid main() {\n  final a = parseIntSafe("42");\n  final b = parseIntSafe("bad");\n  print("${a.val}:${a.ok} | ${b.val}:${b.ok}");\n}',
            solutionExplanation: 'Named Records provide readable field names (`a.val`, `a.ok`) with zero boilerplate classes.'
          },
          mcqs: [
            { q: 'What type and value returns `10 / 4` vs `10 ~/ 4` in Dart?', opts: ['2 and 2', '`double` `2.5` for `/` and `int` `2` for `~/`!', 'Both throw', '2 and 2.5'], ans: 1, exp: 'Remember `~/` for midpoint binary search indices (`(lo + hi) ~/ 2`)!' },
            { q: 'How do you parse a string `"12px"` safely in Dart WITHOUT throwing `FormatException`?', opts: ['int.parse("12px")', '`int.tryParse("12px")` returning `null` cleanly on invalid input!', 'int.cast()', 'as int'], ans: 1, exp: 'All core `parse` functions expose `.tryParse` returning nullable results cleanly.' },
            { q: 'Compare `(1, "ok") == (1, "ok")` in Dart 3 Records vs `List` `[1, "ok"] == [1, "ok"]`:', opts: ['Both true', 'Record equality `==` compares FIELDS (`true`!), whereas List `==` compares identity (`false` for two distinct lists)!', 'Both false', 'Error'], ans: 1, exp: 'Dart 3 Records support structural value equality out of the box!' },
            { q: 'Why prefer `if (v is int)` over `v as int` when inspecting `Object? v` from JSON?', opts: ['Shorter code', '`is` checks safely AND flow-promotes `v` cleanly inside the `if`, whereas `as` throws an exception on mismatch!', 'Faster GC', 'AOT rule'], ans: 1, exp: 'Only use `as` when mismatch truly signals a programmer/protocol bug.' },
            { q: 'Wait—on Web (`dart compile js`) vs Native (`dart compile exe`), what integer difference matters for 64-bit IDs?', opts: ['None', 'Native Dart uses full signed 64-bit `int`; JS targets store numbers inside 53-bit safe IEEE floats (serialize huge >2^53 IDs as `String` in JSON APIs)!', 'Web uses 32-bit int only', 'Native uses BigInt default'], ans: 1, exp: 'Keep Snowflake IDs as Strings across JSON APIs for Web compatibility.' }
          ]
        },
        {
          id: 'dart-io-operators-cascade',
          title: 'Cascade Operators (`..` / `?..`), Spread (`...`), Strings & Runes',
          chapterTitle: 'Chapter 1: Dart 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Cascade .. & null-shorting ?.. returning receiver cleanly', 'Spread ... and collection if/for builders', 'StringBuffer vs O(n^2) += concatenation', 'Unicode Runes vs UTF-16 String.length (.characters)'],
          shortSummary: 'Build concise fluent setups with `..` cascades, declarative UI-ready lists with collection `if`/`for` + `...`, and `O(n)` string joins with `StringBuffer`.',
          whyImportant: 'Dart’s **cascade (`..`)** and **collection `if` / `for`** let you configure builders and Flutter widget trees declaratively without temporary variables or `return this;` boilerplate!',
          realWorldUse: 'Flutter declarative `Column(children: [if (loggedIn) Badge(), ...items])`, Paint configuration (`Paint()..color = red..strokeWidth = 2`), and fast `StringBuffer` builders.',
          explanation: [
            '**`obj..methodA()..prop = 2`** invokes methods/setters on `obj` and returns `obj` itself (not the void result of `methodA`!)—ideal for builders cleanly!',
            'Inside list/map literals, Dart supports inline **`if (cond) x`**, **`for (final x in xs) x * 2`**, and **`...?nullableList`** spread operators!'
          ],
          howItWorks: 'Avoid looping `s += part;` (`O(n^2)` reallocations)—use **`StringBuffer`** (`sb.write(...)`) or **`list.join(",")`** (`O(n)`).',
          syntax: 'final items = ["head", if (pro) "vip", ...extras];\nfinal buf = StringBuffer()..write("A")..write("B");',
          keyRules: ['Use `StringBuffer` (or `parts.join()`) instead of `+=` inside string-building loops.', 'Use `?..` cascade on nullable receivers so the entire chain skips gracefully on `null`.', 'Note `String.length` counts UTF-16 code units (emoji `"🚀".length == 2`!)—use `runes.length` or `package:characters` for user glyphs!'],
          commonMistakes: ['Writing `final len = "🚀".length;` expecting `1` (`2` UTF-16 surrogates—`.runes.length` gives `1` code point!).', 'Using `..` thinking each step chains the return value of the previous call (cascade ALWAYS calls on the ORIGINAL object—use `.` for pipeline chaining!).'],
          terminology: [
            { term: 'Cascade Operator (..)', definition: 'Evaluates multiple setters/methods on the exact same receiver object cleanly, yielding that receiver.' },
            { term: 'Collection if / for', definition: 'Declarative conditional and loop items directly inside `[...]`, `{...}` list, set, and map literals.' }
          ],
          code: 'void main() {\n  const pro = true;\n  final tags = ["core", if (pro) "pro", for (final i in [1, 2]) "v$i"];\n  final buf = StringBuffer()..writeAll(tags, "|");\n  print("${buf.toString()} emojiUnits=${"🚀".length} runes=${"🚀".runes.length}");\n}',
          expectedOutput: 'core|pro|v1|v2 emojiUnits=2 runes=1',
          lineByLine: [{ line: 'StringBuffer()..writeAll(tags, "|")', explanation: 'Cascade builds and returns the `StringBuffer` cleanly in one expression.' }],
          exercise: {
            title: 'Collection-If/For + StringBuffer Cascade Builder',
            question: 'Construct `final list = ["start", if (showMid) "mid", for (final n in [1, 2]) "step$n"];` with `const showMid = false;`, cascade `StringBuffer()..writeAll(list, "-")`, and print `"start-step1-step2"`.',
            requirements: ['Use collection if, collection for, and StringBuffer cascade .. cleanly'],
            starterCode: 'void main() {\n  const showMid = false;\n  // Build list with collection if/for and join via StringBuffer cascade\n  print("");\n}',
            hint: 'final list = ["start", if (showMid) "mid", for (final n in [1, 2]) "step$n"];\nfinal sb = StringBuffer()..writeAll(list, "-");\nprint(sb.toString());',
            testCases: [{ input: '(none)', expectedOutput: 'start-step1-step2' }],
            solutionCode: 'void main() {\n  const showMid = false;\n  final list = ["start", if (showMid) "mid", for (final n in [1, 2]) "step$n"];\n  final sb = StringBuffer()..writeAll(list, "-");\n  print(sb.toString());\n}',
            solutionExplanation: 'Declarative collection controls plus cascades keep builder code compact and readable.'
          },
          mcqs: [
            { q: 'What is the crucial difference between `.` chaining (`a.foo().bar()`) and `..` cascade (`a..foo()..bar()`)?', opts: ['No difference', '`.` invokes `.bar()` on whatever `foo()` RETURNED, whereas `..` invokes BOTH `foo()` and `bar()` on original `a`!', '`..` only works on Strings', '`.` ignores void'], ans: 1, exp: 'Cascades eliminate fluent `return this;` boilerplate across Dart classes!' },
            { q: 'Why does `"👩‍🚀".length` print `5` in Dart Strings?', opts: ['Compiler bug', 'Dart `String` exposes UTF-16 code units cleanly (`length`); use `package:characters` for human grapheme clusters!', 'Includes null byte', 'Whitespace'], ans: 1, exp: 'Always slice user text with `.characters` (Flutter includes it built-in!) to avoid corrupting emoji.' },
            { q: 'What happens if you spread a nullable `List<int>? extra = null;` cleanly via `[1, ...?extra]`?', opts: ['Throws NullError', 'Null-aware spread `...?` safely inserts zero elements when `extra` is `null`!', 'Inserts null', 'Compile error'], ans: 1, exp: '`...?` avoids verbose `if (extra != null) ...extra`.' },
            { q: 'Why prefer `StringBuffer` or `.join()` over `str += item` inside a 10,000-step loop?', opts: ['Strings are immutable in Dart—each `+=` allocates and copies a growing string in `O(n^2)` total work!', 'Syntax error', 'Strings cap at 1KB', 'UTF-8 conversion'], ans: 1, exp: '`StringBuffer` appends in amortized `O(n)` total.' },
            { q: 'If `sb` has type `StringBuffer?`, how do you safely write to it cleanly in one cascade?', opts: ['sb..write("x")', '`sb?..write("x")..write("y")` (null-shorting cascade skips the whole chain if `sb` is `null`!)', 'sb.?.write()', 'sb!..write()'], ans: 1, exp: '`?..` checks null once at the start of the cascade chain.' }
          ]
        },
        {
          id: 'dart-control-patterns',
          title: 'Control Flow, Exhaustive `switch` Expressions & Dart 3 Pattern Matching',
          chapterTitle: 'Chapter 2: Control Flow & Dart 3 Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Dart 3 switch expression (no break needed!)', 'Relational/logical patterns (in range 200..299: >= 200 && < 300)', 'Object & Record destructuring patterns', 'if-case conditional destructuring'],
          shortSummary: 'Replace verbose `switch/break` blocks with concise Dart 3 **switch expressions** verified exhaustively by the compiler, plus `if-case` destructuring.',
          whyImportant: 'Dart 3 **switch expressions** check exhaustiveness cleanly at compile time, require zero `break` statements, and match ranges (`>= 200 && < 300`), Records, and `sealed class` payloads simultaneously!',
          realWorldUse: 'Flutter BLoC state rendering (`switch (state) { Loading() => Spinner(), Data(:final items) => ... }`), API response decoding.',
          explanation: [
            '**Switch Expressions** return a single value cleanly (`final tag = switch (code) { >= 200 && < 300 => "OK", 404 => "MISS", _ => "ERR" };`) with zero fallthrough bugs!',
            '**`if (json case {"id": int id, "role": String role})`** validates JSON types AND binds typed locals in one readable check!'
          ],
          howItWorks: 'Relational patterns (`< 0`, `>= 90`) and `when` guards (`(int a, int b) when a > b`) eliminate nested `if/else` chains cleanly.',
          syntax: 'final label = switch (code) { >= 200 && < 300 => "ok", _ => "err" };',
          keyRules: ['Prefer switch expressions cleanly whenever every case produces a value.', 'Use `if (val case Pattern p)` cleanly to validate and extract dynamic JSON/Records safely.', 'Avoid relying on switch statement case-fallthrough—use logical OR (`401 || 403 => ...`)!'],
          commonMistakes: ['Writing comma-separated cases `case 1, 2:` thinking Dart switches like Python (write **`1 || 2`** in Dart 3!).'],
          terminology: [{ term: 'Switch Expression', definition: 'Dart 3 functional `switch (x) { pattern => value }` form checked for exhaustiveness without `break`.' }],
          code: 'String describe(Object msg) => switch (msg) {\n  (int a, int b) when a > b => "INC:$a>$b",\n  {"ok": true, "n": int n} => "JSON:$n",\n  _ => "OTHER"\n};\nvoid main() {\n  print("${describe((9, 4))} | ${describe({"ok": true, "n": 7})}");\n}',
          expectedOutput: 'INC:9>4 | JSON:7',
          lineByLine: [{ line: '{"ok": true, "n": int n} => "JSON:$n"', explanation: 'Checks Map shape + type AND extracts `n` safely as strongly typed `int`!' }],
          exercise: {
            title: 'Dart 3 Switch Expression Tier Classifier',
            question: 'Write `String grade(int s) => switch (s) { >= 90 => "A", >= 75 => "B", >= 50 => "C", _ => "F" };` and print `grade(92) + grade(75) + grade(40)` -> `"ABF"`.',
            requirements: ['Use Dart 3 exhaustive switch expression with relational patterns'],
            starterCode: 'String grade(int s) => "F"; // Implement Dart 3 switch expression\nvoid main() {\n  print(grade(92) + grade(75) + grade(40));\n}',
            hint: 'String grade(int s) => switch (s) { >= 90 => "A", >= 75 => "B", >= 50 => "C", _ => "F" };',
            testCases: [{ input: '(none)', expectedOutput: 'ABF' }],
            solutionCode: 'String grade(int s) => switch (s) {\n  >= 90 => "A",\n  >= 75 => "B",\n  >= 50 => "C",\n  _ => "F"\n};\nvoid main() {\n  print(grade(92) + grade(75) + grade(40));\n}',
            solutionExplanation: 'Relational patterns test top-to-bottom cleanly with zero `break` clutter.'
          },
          mcqs: [
            { q: 'How do you combine multiple values matching one arm inside a Dart 3 `switch` expression?', opts: ['case 401, 403 =>', '`401 || 403 => "AuthError"` (logical-OR pattern `||`!)', '401 | 403 =>', 'in [401, 403]'], ans: 1, exp: 'Dart 3 uses `||` (and `&&`) pattern combinators cleanly.' },
            { q: 'Wait—in Dart 3, how does `if (val case {"port": int p}) { ... }` behave if `val["port"]` is `"80"` (`String`)?!', opts: ['Throws TypeError', 'Cleanly evaluates `false` skipping the `if` body (NO crash!) because `"80"` is not `int`!', 'Parses 80', 'Crashes compile'], ans: 1, exp: 'Pattern matching validates types AND extracts safely without unsafe `as` casts!' },
            { q: 'In Dart 3, what happens if a switch expression over a `sealed class` omits one subclass AND has no `_` wildcard?', opts: ['Returns null', 'Compile-time non-exhaustive switch error catching unhandled states immediately!', 'Throws runtime error', 'Ignores subclass'], ans: 1, exp: 'Compiler guarantees every sealed subtype is handled.' },
            { q: 'What shorthand destructures a class getter `user.name` cleanly inside a pattern `case User(:final name)`?', opts: ['User(name)', '`User(:final name)` (or `User(name: final n)`)!', 'User.name', 'User{name}'], ans: 1, exp: 'Leading colon `:final prop` binds a variable of the same name cleanly.' },
            { q: 'Inside `switch (pair) { (int x, int y) when x == y => ... }`, what role does `when x == y` serve?', opts: ['Loops values', 'Guard clause evaluated AFTER `(x, y)` structurally matches, refining when that arm applies!', 'Alias variable', 'Throws on fail'], ans: 1, exp: 'Guards express cross-field relational conditions cleanly.' }
          ]
        },
        {
          id: 'dart-loops-iterables',
          title: 'Loops (`for-in`, `while`, Labels) & Safe Collection Iteration',
          chapterTitle: 'Chapter 2: Control Flow & Dart 3 Modeling',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['for-in vs index loops vs List.generate', 'ConcurrentModificationError trap during list.remove!', 'break/continue & labeled outer loop exits', 'Iterable laziness (.where/.map/.take)'],
          shortSummary: 'Choose crisp `for-in` / `List.generate` loops, prevent `ConcurrentModificationError` when removing items during iteration, and leverage lazy `Iterable` transforms.',
          whyImportant: 'Classic bug across Dart/Flutter lists: **`for (final x in list) { if (bad(x)) list.remove(x); }`** throws **`ConcurrentModificationError`** at runtime—always call **`list.removeWhere(bad)`** instead!!',
          realWorldUse: 'Filtering state lists (`todos.removeWhere((t) => t.done)`), building indexed grids (`List.generate`), and lazy pagination streams.',
          explanation: [
            'Modify lists in-place safely via **`list.removeWhere(predicate)`** or create filtered views with **`.where(predicate).toList()`**—NEVER call `.add`/`.remove` during active `for-in`!',
            'Notice **`xs.where(...).map(...)`** returns a **lazy `Iterable`**: elements aren’t processed until `.toList()`, `.first`, or `for..in` consumes them!'
          ],
          howItWorks: 'Labeled loops (`outer: for (...) { ... break outer; }`) exit nested 2D grid searches cleanly without extra boolean flags.',
          syntax: 'final nums = List.generate(4, (i) => i * 2);\nnums.removeWhere((n) => n == 4);',
          keyRules: ['Use `list.removeWhere(...)` rather than removing inside `for..in` (`ConcurrentModificationError`).', 'Use `List.generate(n, (i) => ...)` instead of manual `for` push boilerplate.', 'Remember `.map` / `.where` are LAZY—call `.toList()` when freezing a snapshot or avoiding re-running side effects per iteration!'],
          commonMistakes: ['Writing `items.map((x) { save(x); return x; });` WITHOUT iterating or `.toList()` (`save(x)` NEVER runs because `Iterable.map` is lazy!!).'],
          terminology: [{ term: 'Lazy Iterable Pitfall', definition: 'Callbacks inside `.map`/`.where` never run until enumerated AND re-run on every new traversal unless `.toList()` is called.' }],
          code: 'void main() {\n  final xs = List.generate(5, (i) => i + 1);\n  xs.removeWhere((n) => n.isEven);\n  print(xs.join(","));\n}',
          expectedOutput: '1,3,5',
          lineByLine: [{ line: 'xs.removeWhere((n) => n.isEven);', explanation: 'Removes matching items cleanly in a single pass avoiding `ConcurrentModificationError`.' }],
          exercise: {
            title: '2D Labeled Search Break & Lazy First-Match',
            question: 'Search `final grid = [[2, 4], [6, 7], [8, 9]];` using a labeled `outer: for` loop breaking immediately on the first odd number `v`, printing `"FOUND:$v"` -> `"FOUND:7"`.',
            requirements: ['Use labeled outer: for loop and break outer'],
            starterCode: 'void main() {\n  final grid = [[2, 4], [6, 7], [8, 9]];\n  int found = -1;\n  // Use labeled outer loop breaking on first odd element\n  print("FOUND:$found");\n}',
            hint: 'outer: for (final row in grid) {\n  for (final v in row) {\n    if (v.isOdd) { found = v; break outer; }\n  }\n}',
            testCases: [{ input: '(none)', expectedOutput: 'FOUND:7' }],
            solutionCode: 'void main() {\n  final grid = [[2, 4], [6, 7], [8, 9]];\n  int found = -1;\n  outer:\n  for (final row in grid) {\n    for (final v in row) {\n      if (v.isOdd) { found = v; break outer; }\n    }\n  }\n  print("FOUND:$found");\n}',
            solutionExplanation: 'Labeled `break outer;` exits both nested loops cleanly on the first hit.'
          },
          mcqs: [
            { q: 'What runtime exception hits `for (final x in list) { if (x < 0) list.remove(x); }`?', opts: ['RangeError', '`ConcurrentModificationError`! Use `list.removeWhere((x) => x < 0)` cleanly instead!', 'NullError', 'None'], ans: 1, exp: '`removeWhere` mutates safely in-place in linear O(n) time.' },
            { q: 'Why does `logs.map((m) => print(m));` print NOTHING?!', opts: ['No void callback', '`Iterable.map` returns a LAZY `Iterable`—nothing executes until `.toList()` or `.forEach` iterates it (use plain `for..in` for side effects!)', 'Syntax error', 'JIT cache'], ans: 1, exp: 'Use `for (final m in logs) print(m);` cleanly for side-effect loops!' },
            { q: 'Notice calling `.where((x) => expensiveCheck(x))` storing an `Iterable`, then reading `.isEmpty` AND `.length`:', opts: ['Cached automatically', 'Re-runs `expensiveCheck` TWICE over the entire collection unless converted once via `.toList()`!', 'Throws error', 'Skips nulls'], ans: 1, exp: 'Call `.toList()` once whenever querying a lazy filtered result multiple times.' },
            { q: 'Which constructor builds `["v0", "v1", "v2"]` concisely without creating a temporary empty list?', opts: ['List.filled(3, ...)', '`List.generate(3, (i) => "v$i")`', 'List.of()', 'List.empty()'], ans: 1, exp: 'Caution: `List.filled(3, [])` shares ONE inner list across all 3 slots—use `List.generate(3, (_) => [])` for distinct objects!' },
            { q: 'What trap waits inside `final rows = List.filled(3, <int>[]); rows[0].add(1);`?!', opts: ['Fixed-length error on rows[0]', 'Every row `rows[0]`, `rows[1]`, `rows[2]` points to the EXACT SAME list (`[1]`)—use `List.generate(3, (_) => <int>[])`!', 'Adds to rows[2] only', 'Compiler rejects'], ans: 1, exp: 'NEVER pass a mutable object to `List.filled`!' }
          ]
        }
      ]
    },
    {
      id: 'dart-m2-core',
      title: 'Module 2: Functions, Collections, OOP, Mixins, Generics & Sealed Modeling',
      description: 'Named/optional parameters & closures, Lists/Sets/Maps, Recursion, Classes/Constructors (factory/const), Inheritance & Abstract interfaces (Dart 3 modifiers), Mixins & Extensions, and Generics & Sealed ADTs.',
      topics: [
        {
          id: 'dart-functions-closures',
          title: 'Functions (`required` Named Params, Optional Positional `[]`) & Lexical Closures',
          chapterTitle: 'Chapter 2: Control Flow & Dart 3 Modeling',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Named {required int id, bool active = true}', 'Optional positional [int step = 1]', 'First-class Function tear-offs (print / int.parse)', 'Lexical closures & Function call() ergonomics'],
          shortSummary: 'Design clean Flutter-style APIs using `{required ...}` named parameters with compile-time defaults, function tear-offs (`items.map(fn)`), and lexical closures.',
          whyImportant: 'Every Flutter Widget uses Dart’s `{required ..., this.optional = ...}` constructor signature—knowing tear-offs (`map(trimIt)`) keeps transforms ultra-concise!',
          realWorldUse: 'Flutter Widget constructors, callback props (`void Function(int) onSelect`), and clean curried validators.',
          explanation: [
            'Prefer **named parameters `{required int max, int min = 0}`** over long positional lists, and declare typed callbacks clearly (`void Function(String) onDone`) instead of raw untyped `Function`!',
            'Pass existing functions cleanly by name (**tear-off**: `nums.forEach(print)` or `strs.map(int.parse)`) rather than wrapping `{ (x) => fn(x) }`!'
          ],
          howItWorks: 'Closures capture surrounding lexical bindings directly, including per-iteration loop variables cleanly inside Dart `for` loops!',
          syntax: 'String fmt(int id, {String prefix = "u", required bool upper}) { ... }',
          keyRules: ['Type callback parameters explicitly (`int Function(int)`), never untyped `Function`.', 'Use `{required T param}` whenever named parameters are mandatory.', 'Favor tear-offs (`xs.map(normalize)`) over redundant wrapper lambdas.'],
          commonMistakes: ['Writing `(a, [b = 1], {c = 2})` mixing optional positional `[]` and named `{}` in the exact same function (Dart forbids mixing both!).', 'Typing parameters with raw dynamic `Function onTap` instead of `VoidCallback` / `void Function()`.'],
          terminology: [{ term: 'Method Tear-Off', definition: 'Passing a method or constructor (`User.fromJson`, `trim`) directly as a first-class typed function object.' }],
          code: 'String tag(int id, {required String role, String env = "dev"}) => "$role#$id@$env";\nvoid main() {\n  final clean = [" a ", " b "].map((s) => s.trim()).toList();\n  print("${tag(7, role: "api")} | ${clean.join(",")}");\n}',
          expectedOutput: 'api#7@dev | a,b',
          lineByLine: [{ line: '({required String role, String env = "dev"})', explanation: 'Compiler rejects calling `tag(7)` without `role:` while defaulting `env`.' }],
          exercise: {
            title: 'Required Named Formatter + Typed Closure Factory',
            question: 'Write `int Function(int) makeAdder(int base)` returning closure `(int x) => base + x`, and `String label({required int id, int ver = 1}) => "v$ver:$id"`. Print `"${makeAdder(10)(5)} ${label(id: 9)}"` -> `"15 v1:9"`.',
            requirements: ['Use explicit int Function(int) return type and {required int id}'],
            starterCode: 'int Function(int) makeAdder(int base) => (int x) => 0;\nString label({required int id, int ver = 1}) => "";\nvoid main() {\n  print("${makeAdder(10)(5)} ${label(id: 9)}");\n}',
            hint: 'int Function(int) makeAdder(int base) => (int x) => base + x;\nString label({required int id, int ver = 1}) => "v$ver:$id";',
            testCases: [{ input: '(none)', expectedOutput: '15 v1:9' }],
            solutionCode: 'int Function(int) makeAdder(int base) => (int x) => base + x;\nString label({required int id, int ver = 1}) => "v$ver:$id";\nvoid main() {\n  print("${makeAdder(10)(5)} ${label(id: 9)}");\n}',
            solutionExplanation: 'Explicit function signature prevents dynamic inference surprises cleanly.'
          },
          mcqs: [
            { q: 'Can one Dart function signature mix `[int opt]` AND `{bool named}` parameters together?', opts: ['Yes, opt first', 'No—a Dart parameter list supports optional positional `[...]` OR optional named `{...}`, never both!', 'Dart 3 allows it', 'Only constructors'], ans: 1, exp: 'Use `{...}` named params with `{required ...}` when mixing required and optional args.' },
            { q: 'Why write `void Function(int) onChanged` instead of bare `Function onChanged` in Flutter widgets?', opts: ['No difference', '`Function` skips argument/return type checks (`onChanged("bad")` compiles and crashes at runtime!), while `void Function(int)` verifies cleanly!', 'Faster layout', 'Required by const'], ans: 1, exp: 'Never accept untyped `Function` parameters.' },
            { q: 'How do you pass constructor `User.new` cleanly into `ids.map(...)` in modern Dart 2.15+?', opts: ['(id) => User(id) only', '`ids.map(User.new)` (constructor tear-off syntax!)', 'User::new', 'new User'], ans: 1, exp: 'Constructor tear-offs (`User.new` or `User.fromMap`) keep factories concise!' },
            { q: 'Unlike pre-ES6 JavaScript `var` loop closures, what prints in Dart for `final fns = [for (var i = 0; i < 3; i++) () => i]; print(fns[0]());`?', opts: ['3', '`0`! Each Dart `for` loop iteration binds a fresh closure variable cleanly!', '2', 'null'], ans: 1, exp: 'Closures capture per-iteration `i` safely.' },
            { q: 'Must named parameters (`{bool a = false, required int b}`) sit in a fixed order at call sites?', opts: ['Yes, always alphabetical', 'No—Dart allows callers to pass named arguments in ANY order (including before/between positional args cleanly)!', 'Required must go first', 'Only Dart 3'], ans: 1, exp: 'Since Dart 2.17, named arguments can appear anywhere cleanly relative to positional ones.' }
          ]
        },
        {
          id: 'dart-collections',
          title: 'Collections (`List`, `Set`, `Map`), Unmodifiable Views & `putIfAbsent`',
          chapterTitle: 'Chapter 2: Collections & Functional Modeling',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Typed List<T>, Set<T>, Map<K, V> literals', 'Empty literal {} = Map<dynamic, dynamic>, NOT Set!!', 'Map.putIfAbsent & .update(..., ifAbsent:)', 'List.unmodifiable vs immutable snapshot defensive copies'],
          shortSummary: 'Create strongly typed Dart collections cleanly, initialize Map keys safely with `putIfAbsent`/`update`, and expose read-only boundaries via `List.unmodifiable`.',
          whyImportant: 'CLASSIC DART BUG: writing **`final s = {};`** creates an empty **`Map`**, NOT a `Set`! Always write **`<String>{}`** or `Set<String>()` cleanly!',
          realWorldUse: 'State-management immutable snapshots (`UnmodifiableListView`), O(1) caches (`putIfAbsent`), and frequency counters.',
          explanation: [
            '**`{}`** without type/value context is ALWAYS a `Map` (`<String>{}` is an empty `Set<String>`)!',
            'Accumulate counts or group lists cleanly using **`map.update(k, (v) => v + 1, ifAbsent: () => 1)`** or **`map.putIfAbsent(k, () => <int>[])..add(val)`**!'
          ],
          howItWorks: '`Map<K, V>` and `Set<T>` preserve insertion order (`LinkedHashMap`/`LinkedHashSet` by default in Dart!).',
          syntax: 'final emptySet = <String>{};\nfreq.update(k, (v) => v + 1, ifAbsent: () => 1);',
          keyRules: ['Specify `<T>{}` cleanly when constructing empty `Set`s so `{}` never becomes a `Map`.', 'Use `putIfAbsent` / `update(..., ifAbsent:)` instead of verbose `containsKey` checks.', 'Expose `List.unmodifiable(items)` or `UnmodifiableMapView` from public state getters.'],
          commonMistakes: ['Writing `var seen = {}; seen.add("x");` (`NoSuchMethodError` / compile error because `{}` is a `Map`, not a `Set`!).', 'Writing `map[key]! + 1` assuming key exists (throws Null check error!).'],
          terminology: [{ term: 'Empty Literal {} Ambiguity', definition: 'Unadorned `{}` creates an empty `Map`, while `<T>{}` creates an empty `Set<T>`.' }],
          code: 'void main() {\n  final seen = <String>{};\n  final freq = <String, int>{};\n  for (final w in ["go", "dart", "go"]) {\n    seen.add(w);\n    freq.update(w, (c) => c + 1, ifAbsent: () => 1);\n  }\n  print("${seen.length} go=${freq["go"]}");\n}',
          expectedOutput: '2 go=2',
          lineByLine: [{ line: 'freq.update(w, (c) => c + 1, ifAbsent: () => 1);', explanation: 'Atomically updates existing count or initializes to `1` without null-assertions.' }],
          exercise: {
            title: 'Group-By Bucket Map with `putIfAbsent`',
            question: 'Group `[("api", "a"), ("db", "b"), ("api", "c")]` into `Map<String, List<String>>` via `putIfAbsent(k, () => []).add(v)`. Print `groups["api"]!.join(",")` -> `"a,c"`.',
            requirements: ['Use Map.putIfAbsent cleanly'],
            starterCode: 'void main() {\n  const pairs = [("api", "a"), ("db", "b"), ("api", "c")];\n  final groups = <String, List<String>>{};\n  // Populate groups using putIfAbsent\n  print(groups["api"]!.join(","));\n}',
            hint: 'for (final (k, v) in pairs) { groups.putIfAbsent(k, () => []).add(v); }',
            testCases: [{ input: '(none)', expectedOutput: 'a,c' }],
            solutionCode: 'void main() {\n  const pairs = [("api", "a"), ("db", "b"), ("api", "c")];\n  final groups = <String, List<String>>{};\n  for (final (k, v) in pairs) {\n    groups.putIfAbsent(k, () => []).add(v);\n  }\n  print(groups["api"]!.join(","));\n}',
            solutionExplanation: 'Records destructure cleanly in `for-in` while `putIfAbsent` allocates bucket lists once per key.'
          },
          mcqs: [
            { q: 'What runtime type gets inferred for `final empty = {};` in Dart?', opts: ['Set<dynamic>', '`Map<dynamic, dynamic>` (`Map` wins empty `{}`—write `<String>{}` for a `Set`!)', 'HashSet', 'Record'], ans: 1, exp: 'Map takes priority on bare `{}` syntax historically.' },
            { q: 'Wait—do default Dart `{ "b": 1, "a": 2 }` Maps and `{"b", "a"}` Sets preserve insertion order when iterated?', opts: ['Random hash order', 'Yes! Default literals construct `LinkedHashMap` and `LinkedHashSet`, keeping insertion order reliably!', 'Sorted alphabetically', 'Reversed'], ans: 1, exp: 'Only `HashMap`/`HashSet` (explicitly imported from `dart:collection`) are unordered.' },
            { q: 'How does `List.unmodifiable(src)` behave if a caller tries `.add(x)` at runtime?', opts: ['Copies and returns', 'Throws `UnsupportedError: Cannot add to an unmodifiable list` cleanly!', 'Ignores silently', 'Mutates src'], ans: 1, exp: 'Protects shared state objects cleanly against external mutation bugs.' },
            { q: 'Which helper cleanly avoids BOTH `containsKey` AND `!` when incrementing counters in a `Map<String, int>`?', opts: ['map[k]++', '`map.update(k, (v) => v + 1, ifAbsent: () => 1)`', 'map.set()', 'map.add()'], ans: 1, exp: '`Map.update` handles present and absent keys cleanly in one call.' },
            { q: 'What happens if `map["missing"]` reads an absent key?', opts: ['Throws KeyError', 'Returns `null` (so `Map<K, V>` index operator `[]` ALWAYS returns nullable `V?`!)!', 'Returns default', 'Crashes compile'], ans: 1, exp: 'Sound null safety enforces checking `V?` on map index lookups automatically.' }
          ]
        },
        {
          id: 'dart-recursion-algorithms',
          title: 'Recursion, Stack Limits, Memoized DP & Clean `Iterable` Pipelines',
          chapterTitle: 'Chapter 2: Collections & Functional Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Structural recursion with base cases', 'Memoized Map<int, int> DP solving exponential recursion', 'Dart VM stack overflow traps on deep recursion', 'fold / reduce / expand functional pipelines'],
          shortSummary: 'Turn exponential recursive functions into linear time using local `Map` memoization, fold empty-safe totals with `.fold`, and guard deep stack recursion.',
          whyImportant: 'Dart has NO automatic Tail-Call Optimization (TCO), and **`list.reduce(...)` throws `StateError: No element`** on empty lists—always use **`list.fold(0, ...)`** when collections may be empty!',
          realWorldUse: 'Widget tree traversal, dynamic programming interview prep, and empty-safe totals via `.fold(0, ...)`.',
          explanation: [
            'Always pass an initial identity seed via **`xs.fold(0, (acc, x) => acc + x)`** instead of `.reduce` whenever `xs` could be empty!',
            'Convert deep (>2,000 frame) recursive linear logic cleanly into iterative `while` loops since Dart AOT/VM does NOT perform TCO.'
          ],
          howItWorks: '`cache[n] ??= ...` caches subproblem results inside a local `Map<int, int>` cleanly.',
          syntax: 'final total = items.fold<int>(0, (sum, x) => sum + x);',
          keyRules: ['Use `.fold(seed, fn)` cleanly whenever input lists can be empty (avoid `.reduce` `StateError`!).', 'Keep recursion memo maps scoped locally inside helper functions, never static globals.', 'Switch linear >2,000-depth recursion to iterative `while` loops (`StackOverflowError`).'],
          commonMistakes: ['Writing `[].reduce((a, b) => a + b)` crashing with `Bad state: No element` in empty-cart edge cases!', 'Returning `dynamic` from `fold(0, ...)` without typing `fold<int>(0, ...)`.'],
          terminology: [{ term: 'fold vs reduce', definition: '`fold<R>(initial, fn)` works safely on empty collections and can emit a different accumulator type `R`, whereas `reduce` throws on empty.' }],
          code: 'int fib(int n, Map<int, int> memo) {\n  if (n <= 1) return n;\n  return memo[n] ??= fib(n - 1, memo) + fib(n - 2, memo);\n}\nvoid main() {\n  final emptySum = <int>[].fold<int>(0, (a, b) => a + b);\n  print("${fib(10, {})} $emptySum");\n}',
          expectedOutput: '55 0',
          lineByLine: [{ line: 'memo[n] ??= fib(n - 1, memo) + fib(n - 2, memo);', explanation: 'Computes and caches `memo[n]` cleanly only on cache miss.' }],
          exercise: {
            title: 'Empty-Safe `fold` & Recursive Binary Tree Depth',
            question: 'Write `int ways(int n, Map<int, int> m)` counting staircase ways (`n <= 1 ? 1 : m[n] ??= ways(n - 1, m) + ways(n - 2, m)`), plus `sumSafe(List<int> xs) => xs.fold<int>(0, (a, b) => a + b)`. Print `"${ways(5, {})} ${sumSafe([])}"` -> `"8 0"`.',
            requirements: ['Use Map ??= memoization and fold<int>'],
            starterCode: 'int ways(int n, Map<int, int> m) {\n  // Base n <= 1 -> 1; cache in m\n  return 0;\n}\nint sumSafe(List<int> xs) => 0;\nvoid main() {\n  print("${ways(5, {})} ${sumSafe([])}");\n}',
            hint: 'if (n <= 1) return 1; return m[n] ??= ways(n - 1, m) + ways(n - 2, m);\nint sumSafe(List<int> xs) => xs.fold<int>(0, (a, b) => a + b);',
            testCases: [{ input: '(none)', expectedOutput: '8 0' }],
            solutionCode: 'int ways(int n, Map<int, int> m) {\n  if (n <= 1) return 1;\n  return m[n] ??= ways(n - 1, m) + ways(n - 2, m);\n}\nint sumSafe(List<int> xs) => xs.fold<int>(0, (a, b) => a + b);\nvoid main() {\n  print("${ways(5, {})} ${sumSafe([])}");\n}',
            solutionExplanation: '`ways(5)` gives `8` via cached steps while `fold` handles `[]` safely returning `0`.'
          },
          mcqs: [
            { q: 'What exception crashes `<int>[].reduce((a, b) => a + b)` at runtime?', opts: ['Returns 0', 'Throws `StateError: Bad state: No element`! Always use `.fold<int>(0, ...)` on potentially empty collections!', 'Returns null', 'Compiler error'], ans: 1, exp: '`.fold` handles empty lists cleanly AND allows changing result type.' },
            { q: 'Notice `memo.containsKey(n)` vs `memo[n] ??= ...`: when MUST you use `containsKey` instead of `??=`?', opts: ['Always', 'Whenever the valid cached value itself can be `null` (otherwise `null` triggers re-computation every call)!', 'For integers', 'Never'], ans: 1, exp: '`??=` only treats `null` as missing (`0` and `false` cache safely!).' },
            { q: 'Which `Iterable` method flattens nested lists `[[1, 2], [3]]` cleanly in one pass (`[1, 2, 3]`)?', opts: ['.flatten()', '`.expand((xs) => xs)` (Dart’s flatMap!)', '.spread()', '.merge()'], ans: 1, exp: '`Iterable#expand` maps and flattens cleanly.' },
            { q: 'Wait—does Dart VM perform automatic Tail-Call Optimization on deep 100,000-step linear recursion?', opts: ['Yes, in AOT', 'No! Deep linear recursion overflows the call stack (`StackOverflowError`)—rewrite linearly as a `for`/`while` loop!', 'Only in debug', 'Yes on Web'], ans: 1, exp: 'Iterative loops use O(1) stack frames reliably across all Dart targets.' },
            { q: 'How do you preserve immutability cleanly when returning collections out of recursive builders?', opts: ['Always share same list', 'Spread/clone (`[...acc, item]`) rather than mutating a shared backtracking list without popping afterward!', 'Use Set only', 'Cast dynamic'], ans: 1, exp: 'Snapshot `[...path]` when recording valid backtracking answers!' }
          ]
        },
        {
          id: 'dart-classes-constructors',
          title: 'Classes, Named/Redirecting/`const`/`factory` Constructors & Library Privacy (`_`)',
          chapterTitle: 'Chapter 2: Collections & Functional Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Constructor field shorthands (this.id, super.key)', 'Named (User.guest()), const, & factory constructors', 'Library-level privacy (_secret visible in SAME file!)', 'Initializer lists (: assert(...), _created = ...)'],
          shortSummary: 'Build expressive, immutable Dart classes with `const` + `factory` constructors, `Initializer lists` validating invariants before bodies run, and library-scoped `_` privacy.',
          whyImportant: 'Surprise for Java/C# devs: Dart privacy `_name` is **per-library (per-file)**, NOT per-class! Putting two classes in one `.dart` file lets them see each other’s `_private` fields cleanly!',
          realWorldUse: 'Flutter `const EdgeInsets.all(8)`, `User.fromJson(map)` factory constructors, and cached singletons.',
          explanation: [
            '**Initializer lists** (`User(this.cents) : assert(cents >= 0), label = "...";`) initialize `final` fields cleanly BEFORE the constructor body executes!',
            '**`factory` constructors** don’t necessarily allocate a new object every call—they can return cached instances, parsed DTOs, or specific subclasses cleanly!'
          ],
          howItWorks: '`const Point(this.x, this.y)` requires ALL fields be `final` so compile-time instances share canonical pointers.',
          syntax: 'class Money {\n  final int cents;\n  const Money(this.cents);\n  factory Money.zero() => const Money(0);\n}',
          keyRules: ['Make immutable data classes `const`-constructible (`final` fields only) whenever possible for Flutter performance.', 'Remember `_name` privacy hides symbols outside the current Dart library (file), not from sibling classes inside the same file.', 'Use `factory Name.fromJson(...)` for validated deserialization cleanly.'],
          commonMistakes: ['Trying to assign a `final` field inside the `{ body }` of a constructor instead of `this.field` or `: field = ...` initializer list!', 'Assuming `const MyWidget(...)` checks equality by fields unless explicit `const` is used cleanly (`identical`).'],
          terminology: [
            { term: 'Initializer List (:)', definition: 'Clause before `{}` running assertions and assigning `final` fields cleanly before constructor execution.' },
            { term: 'factory Constructor', definition: 'Constructor free to return cached instances or different subtypes instead of unconditionally allocating a fresh instance.' }
          ],
          code: 'class Box {\n  final int size;\n  const Box(this.size);\n  factory Box.fromStr(String s) => Box(int.tryParse(s) ?? 0);\n}\nvoid main() {\n  const a = Box(5); const b = Box(5);\n  print("${identical(a, b)} ${Box.fromStr("12").size}");\n}',
          expectedOutput: 'true 12',
          lineByLine: [{ line: 'identical(a, b)', explanation: 'Proves compile-time `const Box(5)` instances reuse the exact same canonical pointer!' }],
          exercise: {
            title: 'Validated Initializer & `factory` Constructor',
            question: 'Write `class Item { final String id; final int qty; Item._(this.id, this.qty); factory Item.create(String id, int q) => Item._(id.trim(), q < 0 ? 0 : q); }`. Print `Item.create(" x1 ", -3)` formatted as `"${i.id}:${i.qty}"` -> `"x1:0"`.',
            requirements: ['Use private named constructor ._ and validating factory constructor'],
            starterCode: 'class Item {\n  final String id; final int qty;\n  Item._(this.id, this.qty);\n  factory Item.create(String id, int q) => Item._("", 0); // Normalize id & clamp q >= 0\n}\nvoid main() {\n  final i = Item.create(" x1 ", -3);\n  print("${i.id}:${i.qty}");\n}',
            hint: 'factory Item.create(String id, int q) => Item._(id.trim(), q < 0 ? 0 : q);',
            testCases: [{ input: '(none)', expectedOutput: 'x1:0' }],
            solutionCode: 'class Item {\n  final String id; final int qty;\n  Item._(this.id, this.qty);\n  factory Item.create(String id, int q) => Item._(id.trim(), q < 0 ? 0 : q);\n}\nvoid main() {\n  final i = Item.create(" x1 ", -3);\n  print("${i.id}:${i.qty}");\n}',
            solutionExplanation: 'Private constructor `Item._` forces every caller through validated `Item.create` factory construction.'
          },
          mcqs: [
            { q: 'In Dart, what scope does a leading underscore (`_secret`) restrict visibility to?', opts: ['Current class only', 'Current **library** (typically the `.dart` file + its `part` files)—sibling classes in the SAME file CAN access `_secret`!', 'Current package', 'Protected subclasses'], ans: 1, exp: 'Split distinct private domains across separate files (`.dart` libraries) cleanly.' },
            { q: 'Why MUST assigning computed `final` fields happen in `: _id = ...` BEFORE `{` rather than inside `{ ... }`?', opts: ['Syntax preference', 'Dart requires `final` fields to be initialized BEFORE constructor bodies run (since `this` is already exposed inside `{}`)!', 'Slower GC', 'Only const'], ans: 1, exp: 'Use `this.x` shorthands or initializer lists (`: x = ...`).' },
            { q: 'When should you write a `factory` constructor instead of a normal redirecting constructor?', opts: ['Always faster', 'When returning a cached instance, picking a subtype (`sealed` subclass), or running logic before creating the object!', 'To inherit super', 'When abstract'], ans: 1, exp: 'Factory constructors decouple API construction calls from raw allocation.' },
            { q: 'Wait—what happens with `const` constructors in Dart if ONE stored field is a non-const mutable `List`?', opts: ['Silently converts const', 'Compile error: all fields and values inside a `const` constructor call MUST themselves be `const`!', 'Copies list', 'Warns only'], ans: 1, exp: '`const` enforces deep compile-time immutability recursively.' },
            { q: 'What shorthand forwards constructor arguments straight up to parent `StatefulWidget({super.key})` cleanly in Dart 2.17+?', opts: ['base.key', '`super.key` super-initializing parameter syntax!', 'this.superKey', 'Key k : super(key: k)'], ans: 1, exp: '`super.param` eliminates boilerplate `: super(param: param)` everywhere in Flutter.' }
          ]
        },
        {
          id: 'dart-inheritance-modifiers',
          title: 'Inheritance, Abstract Interfaces & Dart 3 Class Modifiers (`base`/`interface`/`final`)',
          chapterTitle: 'Chapter 2: Collections & Functional Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Implicit interfaces (implements Foo) vs extends Foo', 'abstract interface class clean contracts', 'base class vs final class vs sealed class modifiers', '@override discipline & covariant caution'],
          shortSummary: 'Distinguish `extends` vs `implements` cleanly (in Dart EVERY class exposes an implicit interface!) and enforce safe package API boundaries with Dart 3 `interface`/`final`/`base` modifiers.',
          whyImportant: 'Dart 3 solved a decade-old library maintenance bug: declaring `abstract interface class Repo` prevents external users from accidentally `extends Repo` (inheritance coupling) while allowing clean `implements Repo` mocks!',
          realWorldUse: 'Clean Flutter repository interfaces (`abstract interface class AuthRepo`), `final class` domain services preventing brittle subclassing.',
          explanation: [
            '**`implements T`** forces overriding EVERY public field/method cleanly (great for mocking in unit tests!), whereas **`extends T`** reuses implementation code via `super`.',
            'Dart 3 **Class Modifiers**: **`interface class`** allows `implements` only (blocks `extends` outside package); **`base class`** allows `extends` only (blocks `implements` guaranteeing invariants!); **`final class`** locks BOTH!'
          ],
          howItWorks: '`abstract interface class` declares a pure multi-method behavioral contract cleanly replacing legacy Java-style `abstract class` ambiguities.',
          syntax: 'abstract interface class Store { int read(String k); }\nfinal class MemStore implements Store { @override int read(String k) => 1; }',
          keyRules: ['Use `abstract interface class` for pure contracts & mockable test boundaries.', 'Use `final class` on concrete services/DTOs not meant for inheritance.', 'Always annotate overrides with `@override` so renamed superclass methods trigger immediate analyzer errors!'],
          commonMistakes: ['Writing `implements MyService` on a normal concrete class forgetting every getter/field becomes abstract in `implements` mode—use `extends` if reusing parent methods!', 'Forgetting `@override` masking silent typos in overridden method signatures!'],
          terminology: [
            { term: 'abstract interface class', definition: 'Dart 3 idiomatic pure interface: cannot be instantiated directly or extended externally, only implemented.' },
            { term: 'final class (Dart 3)', definition: 'Locks inheritance hierarchy completely (`extends`, `implements`, `with` forbidden outside library).' }
          ],
          code: 'abstract interface class Tax { int calc(int cents); }\nfinal class FlatTax implements Tax {\n  @override int calc(int c) => (c * 10) ~/ 100;\n}\nvoid main() {\n  final Tax t = FlatTax();\n  print(t.calc(250));\n}',
          expectedOutput: '25',
          lineByLine: [{ line: 'abstract interface class Tax', explanation: 'Defines pure mockable contract preventing fragile inheritance coupling cleanly.' }],
          exercise: {
            title: 'Polymorphic Interface & Fake Test Implementation',
            question: 'Create `abstract interface class Clock { int nowMs(); }` and `final class FakeClock implements Clock` accepting `final int t;` returning `t`. Instantiate `FakeClock(900)` typed as `Clock` and print `c.nowMs()` -> `900`.',
            requirements: ['Use abstract interface class and final class implements with @override'],
            starterCode: 'abstract interface class Clock { int nowMs(); }\nfinal class FakeClock implements Clock {\n  final int t;\n  FakeClock(this.t);\n  // Implement nowMs()\n}\nvoid main() {\n  final Clock c = FakeClock(900);\n  print(c.nowMs());\n}',
            hint: '@override int nowMs() => t;',
            testCases: [{ input: '(none)', expectedOutput: '900' }],
            solutionCode: 'abstract interface class Clock { int nowMs(); }\nfinal class FakeClock implements Clock {\n  final int t;\n  FakeClock(this.t);\n  @override int nowMs() => t;\n}\nvoid main() {\n  final Clock c = FakeClock(900);\n  print(c.nowMs());\n}',
            solutionExplanation: 'Dart 3 `abstract interface class` + `final class` enforces crisp composition and clean fakes.'
          },
          mcqs: [
            { q: 'Why did Dart 3 introduce explicit `abstract interface class Repo` over plain `abstract class Repo`?', opts: ['No constructor overhead', '`abstract interface` prevents outside packages from using `extends Repo` (blocking fragile inheritance coupling) while allowing `implements Repo` fakes!', 'Supports multiple inheritance', 'Faster JSON'], ans: 1, exp: 'Locks down package library extension surfaces cleanly.' },
            { q: 'Wait—in Dart, can you write `class MockHttp implements ConcreteClient` even without defining an interface first?', opts: ['No, classes aren’t interfaces', 'Yes! Every non-sealed/non-final concrete Dart class generates an implicit interface exposing all public members!', 'Only subclasses', 'Only with mixins'], ans: 1, exp: 'Every class acts as an implicit interface unless restricted with `base`/`final`!' },
            { q: 'Which modifier guarantees NO external file can mock or break base invariants via `implements`, while STILL permitting `extends`?', opts: ['interface class', '`base class` (`base` requires subtypes to extend, preserving concrete base invariants cleanly!)', 'sealed class', 'mixin class'], ans: 1, exp: '`base` locks down `implements` outside its library.' },
            { q: 'Why annotate every overridden member with `@override`?', opts: ['Required for dispatch', 'Catches silent bugs immediately if the parent method gets renamed (`does not override any inherited method`)!', 'Needed by AOT', 'Enables super'], ans: 1, exp: 'Analyzer protection against silent misspelled overrides.' },
            { q: 'When a class is marked `final class Config`, what can code outside its library file do with `Config`?', opts: ['Extend it', 'Construct & use `Config` directly—NEVER `extends`, `implements`, or `with` it externally!', 'Mixin it', 'Implement it'], ans: 1, exp: 'Ideal for safe closed utility & service classes.' }
          ]
        },
        {
          id: 'dart-mixins-streams',
          title: 'Mixins (`mixin` / `on`), `extension` Methods & `extension type` (Dart 3.3 Zero-Cost Wrappers)',
          chapterTitle: 'Chapter 3: Dart 3 Architecture & Async',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['mixin with optional on SuperConstraint', 'extension Name on Type adding clean utilities', 'Dart 3.3 extension type Zero-Cost ID/Money wrappers!', 'Resolution order in class C with M1, M2'],
          shortSummary: 'Compose reusable traits cleanly with `mixin`, add clean helper methods to existing SDK types using `extension`s, and enforce zero-allocation wrapper safety via Dart 3.3 `extension type`s.',
          whyImportant: 'Dart 3.3 **Extension Types (`extension type UserId(int raw)`)** let you distinguish `UserId` from `OrderId` at **compile time** with **ZERO heap object wrapper allocation** at runtime!!',
          realWorldUse: 'Flutter `SingleTickerProviderStateMixin`, string/context theme extensions (`context.colors`), and zero-cost `Id` / `Radians` wrappers.',
          explanation: [
            '**`mixin M on Base`** restricts mixing strictly onto subclasses of `Base` (unlocking `super` calls to `Base` methods cleanly!).',
            '**`extension StringX on String`** adds non-intrusive helpers (`"hi".cap()`) resolved statically cleanly, while Dart 3.3 **`extension type Cents(int v)`** prevents passing `OrderId` where `UserId` is expected at zero runtime cost!'
          ],
          howItWorks: 'With `class A with M1, M2`, **`M2` wins** if both `M1` and `M2` define the same method name (last mixin in list overrides earlier ones!).',
          syntax: 'extension CapX on String { String cap() => isEmpty ? "" : "${this[0].toUpperCase()}${substring(1)}"; }\nextension type UserId(int val) {}',
          keyRules: ['Name extensions explicitly (`extension SafeMapX on Map`) if exporting them across libraries.', 'Use `mixin M on WidgetState` cleanly whenever mixins depend on host getters/methods.', 'Remember static extensions dispatch strictly on **static compile-time type** (`dynamic` ignores extension methods!).'],
          commonMistakes: ['Calling an `extension` method on a `dynamic` JSON variable (`NoSuchMethodError` because extensions resolve statically at compile time!).', 'Swapping mixin order `with M1, M2` unaware `M2` overrides `M1`!'],
          terminology: [
            { term: 'Dart 3.3 Extension Type', definition: 'Zero-runtime-overhead compile-time wrapper around a representation type (`extension type Email(String raw)`).' },
            { term: 'Static Extension Dispatch', definition: 'Extension methods resolve based strictly on the receiver variable’s static compile-time type, not runtime `dynamic`.' }
          ],
          code: 'extension type UserId(int v) {\n  String label() => "u#$v";\n}\nextension TrimCap on String {\n  String clean() => trim().toLowerCase();\n}\nvoid main() {\n  final u = UserId(42);\n  print("${u.label()} ${"  DART ".clean()}");\n}',
          expectedOutput: 'u#42 dart',
          lineByLine: [{ line: 'extension type UserId(int v)', explanation: 'Creates distinct compile-time ID type compiling down cleanly to raw `int` at runtime!' }],
          exercise: {
            title: 'Mixin Constraint (`on`) + Clean String Extension',
            question: 'Write `extension PadZero on int { String twoDigit() => toString().padLeft(2, "0"); }` and `mixin HasTag { String tag = "OK"; }`. Apply `class Task with HasTag {}`, print `"${Task().tag}:${5.twoDigit()}"` -> `"OK:05"`.',
            requirements: ['Define extension on int and mixin with cleanly'],
            starterCode: 'extension PadZero on int {\n  String twoDigit() => ""; // padLeft(2, "0")\n}\nmixin HasTag { String tag = "OK"; }\nclass Task with HasTag {}\nvoid main() {\n  print("${Task().tag}:${5.twoDigit()}");\n}',
            hint: 'String twoDigit() => toString().padLeft(2, "0");',
            testCases: [{ input: '(none)', expectedOutput: 'OK:05' }],
            solutionCode: 'extension PadZero on int {\n  String twoDigit() => toString().padLeft(2, "0");\n}\nmixin HasTag { String tag = "OK"; }\nclass Task with HasTag {}\nvoid main() {\n  print("${Task().tag}:${5.twoDigit()}");\n}',
            solutionExplanation: 'Extensions keep formatting local and expressive while mixins share clean behavior orthogonally.'
          },
          mcqs: [
            { q: 'Inside `class Service with CacheMixin, LogMixin {}`, if BOTH mixins define `run()`, which one wins?', opts: ['CacheMixin', '`LogMixin` (mixins apply left-to-right so the LAST listed mixin wins cleanly!)', 'Compile ambiguity error', 'Random'], ans: 1, exp: 'Think of `with A, B` as building `Service -> B -> A -> Object`.' },
            { q: 'What zero-cost safety feature landed in Dart 3.3 eliminating accidental mixing of `int userId` and `int orderId`?', opts: ['typedef alias', '`extension type UserId(int raw)` (compile-time distinct wrapper erased to `int` at runtime!)', 'sealed int', 'late wrapper'], ans: 1, exp: '`typedef` only aliases `int` interchangeably, whereas `extension type` isolates static types!' },
            { q: 'Why does `(x as dynamic).myExtensionMethod()` fail at runtime with `NoSuchMethodError`?', opts: ['Private extension', 'Dart extension methods resolve STATICALLY at compile time—`dynamic` bypasses static dispatch!', 'JIT bug', 'Missing @override'], ans: 1, exp: 'Never invoke extension helpers on untyped `dynamic` receivers.' },
            { q: 'When writing `mixin TickerMixin on StatefulElement`, what does `on StatefulElement` grant?', opts: ['Instantiable constructor', 'Allows `TickerMixin` to invoke `StatefulElement` methods/super safely AND restricts where it can mix in!', 'Makes const', 'Blocks overrides'], ans: 1, exp: '`on` enforces required host capabilities at compile time.' },
            { q: 'Can an `extension` add new stored instance fields onto `String`?', opts: ['Yes, via var', 'No! Extensions only define getters, methods, and operators—use `Expando` or wrapper classes for stored state!', 'Only static ints', 'Only Dart 2'], ans: 1, exp: 'Extensions attach zero runtime memory onto target classes cleanly.' }
          ]
        },
        {
          id: 'dart-generics-sealed',
          title: 'Generics (`<T extends Comparable>`), Algebraic `sealed class`es & Exhaustive Modeling',
          chapterTitle: 'Chapter 3: Dart 3 Architecture & Async',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Generic classes/functions & upper bounds (<T extends Object>)', 'Dart 3 sealed class closed ADTs (Result<T>)', 'Exhaustive UI/API switching over sealed subtypes', 'Notice List<Sub> covariance runtime check trap'],
          shortSummary: 'Eliminate nullable error flags with generic **`sealed class Result<T>`** hierarchies checked 100% exhaustively by Dart 3 `switch` expressions.',
          whyImportant: 'Replacing `class State { bool loading; String? err; Data? data; }` with **`sealed class UiState`** + Dart 3 exhaustive `switch` wipes out impossible half-loading UI bugs forever!',
          realWorldUse: 'Flutter BLoC/Cubit/Riverpod sealed `Result<T>` states, generic `Repository<T>`, and compiler-verified error handling.',
          explanation: [
            '**`sealed class Result<T>`** forbids subclasses outside its defining `.dart` file cleanly—giving the compiler complete knowledge of all cases (`Ok<T>`, `Err<T>`)!',
            'Bound generics with `<T extends Object>` (non-nullable constraint; bare `<T>` allows nullable `T = String?`!) or `<T extends Comparable<T>>` cleanly.'
          ],
          howItWorks: 'Notice Dart generics are **reified** (`xs is List<int>` checks true accurately at runtime cleanly, unlike Java type erasure!).',
          syntax: 'sealed class Res<T> {}\nfinal class Ok<T> extends Res<T> { final T val; Ok(this.val); }\nfinal class Err<T> extends Res<T> { final String msg; Err(this.msg); }',
          keyRules: ['Bind generic parameters `<T extends Object>` whenever `null` must NOT satisfy `T`.', 'Model closed domain states (Loading / Ready / Failed) with `sealed class` + exhaustive `switch`.', 'Remember Dart generics ARE reified (`<int>[] is List<int>` works accurately at runtime).'],
          commonMistakes: ['Writing `class Box<T>` forgetting bare `<T>` defaults to `<T extends Object?>` permitting nullable `Box<int?>` silently!', 'Treating `List<Dog>` as a `List<Animal>` and calling `.add(Cat())` (compiles cleanly via covariance yet crashes at runtime!).'],
          terminology: [{ term: 'Reified Generics', definition: 'Dart preserves exact runtime generic type arguments (`List<int>` knows `<int>` at runtime cleanly unlike erased JVM generics).' }],
          code: 'sealed class Res<T> {}\nfinal class Ok<T> extends Res<T> { final T v; Ok(this.v); }\nfinal class Err<T> extends Res<T> { final String m; Err(this.m); }\nString show(Res<int> r) => switch (r) {\n  Ok(:final v) => "OK:$v",\n  Err(:final m) => "ERR:$m",\n};\nvoid main() {\n  print("${show(Ok(42))} | ${show(Err("timeout"))}");\n}',
          expectedOutput: 'OK:42 | ERR:timeout',
          lineByLine: [{ line: 'switch (r) { Ok(:final v) => ..., Err(:final m) => ... }', explanation: 'Verified exhaustive without needing a wildcard `_` fallback!' }],
          exercise: {
            title: 'Generic Max Clamper `<T extends Comparable<T>>`',
            question: 'Write generic `T maxOf<T extends Comparable<T>>(T a, T b) => a.compareTo(b) >= 0 ? a : b;` and print `"${maxOf(3, 9)} ${maxOf("go", "dart")}"` -> `"9 go"`.',
            requirements: ['Use bounded generic <T extends Comparable<T>> cleanly'],
            starterCode: 'T maxOf<T extends Comparable<T>>(T a, T b) => a;\nvoid main() {\n  print("${maxOf(3, 9)} ${maxOf("go", "dart")}");\n}',
            hint: 'T maxOf<T extends Comparable<T>>(T a, T b) => a.compareTo(b) >= 0 ? a : b;',
            testCases: [{ input: '(none)', expectedOutput: '9 go' }],
            solutionCode: 'T maxOf<T extends Comparable<T>>(T a, T b) => a.compareTo(b) >= 0 ? a : b;\nvoid main() {\n  print("${maxOf(3, 9)} ${maxOf("go", "dart")}");\n}',
            solutionExplanation: 'Static generic upper bound verifies `.compareTo` at compile time for both `int` and `String`.'
          },
          mcqs: [
            { q: 'Why add `<T extends Object>` on `class Cache<T extends Object>` instead of bare `class Cache<T>`?', opts: ['No null difference', 'Bare `<T>` defaults to `Object?` allowing `Cache<String?>`! `extends Object` enforces strictly non-null `T`!', 'Required for AOT', 'Avoids Lists'], ans: 1, exp: 'Every nullable type check benefits from `<T extends Object>`.' },
            { q: 'What superpower does `sealed class AuthState` grant over plain `abstract class AuthState` in Dart 3?', opts: ['Private constructor only', 'Restricts subclasses to the same library file so `switch (state)` enforces compile-time exhaustiveness without `_` wildcards!', 'Allocates on stack', 'Auto-JSON'], ans: 1, exp: 'Adding a new `sealed` subtype highlights every missing `switch` site immediately!' },
            { q: 'Are Dart generic types erased at runtime like Java (`ArrayList<String>`)?', opts: ['Yes, erased completely', 'No! Dart generics are **reified** (`<int>[] is List<String>` evaluates `false` accurately at runtime)!', 'Only in JIT', 'Only Records'], ans: 1, exp: 'Exact type arguments live inside generic instances at runtime cleanly.' },
            { q: 'Why does `List<Animal> zoo = <Dog>[]; zoo.add(Cat());` compile cleanly yet throw `TypeError` at runtime?', opts: ['Memory full', 'Dart `List<T>` is **covariant** in `T`, so runtime inserts check element types dynamically against `Dog`!', 'Missing @override', 'Final list'], ans: 1, exp: 'Keep mutable generic collections invariant in intent when passing across writers!' },
            { q: 'Notice `final Ok(:v)` inside `switch (r) { Ok(:final v) => ... }`: why use `:final v`?', opts: ['Makes global', 'Concise object destructuring binding `r.v` as a local immutable `final v` directly!', 'Type casts dynamic', 'Required for sealed'], ans: 1, exp: 'Object pattern shorthand eliminates manual `r.val` field lookups cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'dart-m3-intermediate',
      title: 'Module 3: Errors, Futures, Streams, Isolates, File/JSON I/O & Testing',
      description: 'Typed exceptions (on Error vs catch), Futures & async/await (unawaited traps), Streams/StreamControllers, Isolates (`Isolate.run`), Packages/File I/O, Dates/Regex, JSON serialization, Testing & Clean Dart.',
      topics: [
        {
          id: 'dart-exceptions-on-catch',
          title: 'Exception Handling (`on Type catch (e, st)` vs `try`), `rethrow` & Error vs Exception',
          chapterTitle: 'Chapter 3: Dart 3 Architecture & Async',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Exception (recoverable) vs Error (programming bug!)', 'on FormatException catch (e, st) stackTrace capture', 'rethrow preserving original stack trace', 'Clean try/finally resource release'],
          shortSummary: 'Catch specific recoverable `Exception`s using `on Type catch (e, st)`, preserve stack traces with `rethrow`, and distinguish programmer `Error`s from runtime `Exception`s.',
          whyImportant: 'Dart cleanly splits recoverable **`Exception`** (`FormatException`, `TimeoutException`) from fatal **`Error`** (`RangeError`, `TypeError`)—NEVER blindly swallow `Error`s with bare `catch (e)`!',
          realWorldUse: 'Flutter Crashlytics/Sentry `(e, st)` reporting (`rethrow`), safe numeric parsing, and cleanup `finally` blocks.',
          explanation: [
            'Catch targeted exception types using **`on FormatException catch (e, st)`** instead of broad `catch (e)` which accidentally suppresses developer `RangeError`/`StateError` bugs!',
            'Inside a catch logger, always use bare **`rethrow;`** instead of `throw e;`—`throw e;` resets the original failure stack trace!'
          ],
          howItWorks: '`try { ... } on BadInput catch (e, stack) { log(e, stack); rethrow; } finally { cleanup(); }` keeps diagnostics complete.',
          syntax: 'try {\n  return int.parse(s);\n} on FormatException catch (e, st) {\n  return 0;\n}',
          keyRules: ['Use `on SpecificException catch (e, st)` rather than untyped bare `catch (e)`.', 'Always `rethrow;` (NOT `throw e;`) to keep the original error call stack intact.', 'Keep `Error` subclasses uncaught in domain functions so developer bugs surface immediately during testing.'],
          commonMistakes: ['Writing `catch (e) { ... }` catching `NullError`/`RangeError`/`NoSuchMethodError` programmer bugs as if they were network glitches!', 'Writing `throw e;` instead of `rethrow;` destroying the real failing line number in Sentry logs!'],
          terminology: [{ term: 'Error vs Exception', definition: 'In Dart, `Error` marks programming bugs (`RangeError`, `StateError`) that should be fixed; `Exception` marks expected recoverable I/O or format failures.' }],
          code: 'int parseSafe(String s) {\n  try {\n    return int.parse(s);\n  } on FormatException {\n    return -1;\n  }\n}\nvoid main() {\n  print("${parseSafe("77")} | ${parseSafe("7x")}");\n}',
          expectedOutput: '77 | -1',
          lineByLine: [{ line: 'on FormatException', explanation: 'Intercepts invalid number text cleanly without swallowing accidental bugs.' }],
          exercise: {
            title: 'Custom Typed Exception & Stack-Safe Rethrow',
            question: 'Create `final class AuthException implements Exception { final String msg; AuthException(this.msg); }`. Write `checkToken(String t)` throwing `AuthException("expired")` if `t.isEmpty`, catching `on AuthException catch (e)` returning `"ERR:${e.msg}"`. Test `""` and `"ok"`.',
            requirements: ['Implement Exception, catch via on AuthException'],
            starterCode: 'final class AuthException implements Exception {\n  final String msg;\n  AuthException(this.msg);\n}\nString checkToken(String t) {\n  try {\n    if (t.isEmpty) throw AuthException("expired");\n    return "OK:$t";\n  } on AuthException catch (e) {\n    // Return ERR:msg\n    return "";\n  }\n}\nvoid main() {\n  print("${checkToken("")} | ${checkToken("abc")}");\n}',
            hint: 'return "ERR:${e.msg}";',
            testCases: [{ input: '(none)', expectedOutput: 'ERR:expired | OK:abc' }],
            solutionCode: 'final class AuthException implements Exception {\n  final String msg;\n  AuthException(this.msg);\n}\nString checkToken(String t) {\n  try {\n    if (t.isEmpty) throw AuthException("expired");\n    return "OK:$t";\n  } on AuthException catch (e) {\n    return "ERR:${e.msg}";\n  }\n}\nvoid main() {\n  print("${checkToken("")} | ${checkToken("abc")}");\n}',
            solutionExplanation: '`implements Exception` cleanly signals recoverable callers via typed `on` matching.'
          },
          mcqs: [
            { q: 'Why does `rethrow;` beat `throw e;` when forwarding a caught exception after logging it?', opts: ['Shorter word', '`rethrow` preserves the original failure’s exact stack trace, whereas `throw e` overwrites the stack origin cleanly at the `catch` line!', 'Converts Error to Exception', 'Faster'], ans: 1, exp: 'Always use `rethrow;` inside catch loggers.' },
            { q: 'Why differentiate `Error` (`RangeError`, `ArgumentError`) from `Exception` (`FormatException`) in Dart?', opts: ['No difference', '`Error` signals broken code bugs that callers shouldn’t blindly retry/ignore, whereas `Exception` models recoverable runtime conditions!', 'Exceptions can’t carry messages', 'Errors aren’t throwable'], ans: 1, exp: 'Catch specific `Exception`s cleanly rather than hiding `Error`s.' },
            { q: 'How do you capture BOTH exception value AND stack trace inside a Dart `catch` block?', opts: ['e.stackTrace only', '`catch (e, st)` (2-parameter catch binding stackTrace into `st` cleanly!)', 'StackTrace.current', 'on Exception(st)'], ans: 1, exp: 'Every `catch (e, st)` accepts an optional second `StackTrace` variable.' },
            { q: 'If `try` succeeds AND throws inside `finally`, which exception escapes?', opts: ['Original', 'The new exception thrown inside `finally` replaces earlier state—keep `finally` focused safely on simple cleanup!', 'Both', 'Ignored'], ans: 1, exp: 'Avoid throwing inside cleanup `finally` blocks cleanly.' },
            { q: 'Which clause matches ONLY `TimeoutException` without needing an unused `e` variable binding?', opts: ['catch TimeoutException', '`on TimeoutException { ... }`', 'when TimeoutException', 'rescue TimeoutException'], ans: 1, exp: '`on Type { ... }` cleanly omits unused exception variable clutter.' }
          ]
        },
        {
          id: 'dart-futures-async-await',
          title: 'Futures (`Future<T>`), `async`/`await`, `Future.wait` & Microtask Event Loop',
          chapterTitle: 'Chapter 3: Dart 3 Architecture & Async',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Event Queue vs Microtask Queue inside single Dart Isolate', 'Sequential await vs Parallel Future.wait([a, b])', 'Unawaited Future unhandled error traps!', 'Completer bridge & Future.timeout'],
          shortSummary: 'Compose responsive non-blocking async flows cleanly using `async`/`await`, run independent futures concurrently with `Future.wait` (or Record `.wait`!), and prevent dropped unawaited errors.',
          whyImportant: 'Running 3 network fetches with 3 sequential `await` lines takes 3x as long—Dart 3 **`await (fetchA(), fetchB()).wait`** runs them concurrently AND returns a **strongly typed Record tuple** `(A, B)` cleanly!!',
          realWorldUse: 'Flutter screen parallel data loading, HTTP client `Future.timeout`, and avoiding UI jank on the main Isolate.',
          explanation: [
            '**Dart 3 Record `.wait`**: `final (user, posts) = await (loadUser(), loadPosts()).wait;` executes BOTH futures concurrently in parallel AND preserves exact heterogeneous types cleanly (unlike `Future.wait<dynamic>`)!',
            'ALWAYS `await` (or explicitly wrap with `unawaited(...)` + `.catchError`) every async call so unawaited failures never crash the root Zone!'
          ],
          howItWorks: 'An Isolate drains ALL scheduled microtasks (`scheduleMicrotask`) before advancing cleanly to the next OS I/O/timer event in the Event Queue.',
          syntax: 'final (a, b) = await (fetchA(), fetchB()).wait;',
          keyRules: ['Use Dart 3 Record `(f1(), f2()).wait` for heterogeneous parallel awaits cleanly!', 'Never forget `await` on async calls (`unawaited_futures` analyzer rule!).', 'Attach `.timeout(Duration(seconds: 5))` on unreliable async calls so UI spinners never hang forever.'],
          commonMistakes: ['Writing `await a(); await b();` sequentially when `b()` doesn’t depend on `a()` (doubling load latency!).', 'Passing a non-`async` `forEach((x) async => ...)` thinking Dart waits for `forEach`—ALWAYS use **`for (final x in list) { await ... }`**!!'],
          terminology: [{ term: 'Record .wait (Dart 3)', definition: 'Calls `await (futA, futB).wait` running heterogeneous futures in parallel and returning typed `(valA, valB)` cleanly!' }],
          code: 'Future<int> step(int v) async => v * 2;\nFuture<void> main() async {\n  final (a, b) = await (step(3), step(7)).wait;\n  print("$a $b");\n}',
          expectedOutput: '6 14',
          lineByLine: [{ line: 'await (step(3), step(7)).wait;', explanation: 'Launches both futures concurrently and unpacks strongly typed `(int, int)` tuple.' }],
          exercise: {
            title: 'Parallel Record `.wait` + Timeout Guard',
            question: 'Write `Future<String> tag(String s) async => s.toUpperCase();`, await `(tag("api"), tag("db")).wait` in `Future<void> main() async`, and print `"${a}-${b}"` -> `"API-DB"`.',
            requirements: ['Use Future<void> main() async and Dart 3 Record .wait cleanly'],
            starterCode: 'Future<String> tag(String s) async => s.toUpperCase();\nFuture<void> main() async {\n  // Parallel await via (tag("api"), tag("db")).wait\n  print("");\n}',
            hint: 'final (a, b) = await (tag("api"), tag("db")).wait;\nprint("$a-$b");',
            testCases: [{ input: '(none)', expectedOutput: 'API-DB' }],
            solutionCode: 'Future<String> tag(String s) async => s.toUpperCase();\nFuture<void> main() async {\n  final (a, b) = await (tag("api"), tag("db")).wait;\n  print("$a-$b");\n}',
            solutionExplanation: 'Dart 3 Record `.wait` replaces heterogeneous `Future.wait<Object>` casting boilerplate cleanly.'
          },
          mcqs: [
            { q: 'Why does `list.forEach((x) async { await save(x); }); print("DONE");` print `"DONE"` BEFORE `save` completes?!', opts: ['Bug in VM', '`Iterable.forEach` ignores returned `Future`s! Always write `for (final x in list) { await save(x); }` cleanly inside `async` functions!', 'Future drops in loops', 'Microtask order'], ans: 1, exp: 'Avoid `.forEach` with async callbacks completely—`for-in` handles `await` cleanly!' },
            { q: 'What superpower did Dart 3 add cleanly for awaiting BOTH `Future<User>` AND `Future<List<Post>>` in parallel WITHOUT `List<dynamic>` casts?', opts: ['Future.pair()', '`await (userFut, postsFut).wait` (Record `.wait` extension preserving full types `(User, List<Post>)`!)', 'async*', 'Completer.all'], ans: 1, exp: 'Type-safe parallel futures in one readable line!' },
            { q: 'Wait—what exception wraps failures if you use `(f1, f2).wait` and `f2` rejects?', opts: ['Direct error', '`ParallelWaitError` containing both succeeded values AND typed error diagnostics cleanly!', 'Ignored silently', 'FormatException'], ans: 1, exp: 'Lets you even inspect partial successes via `ParallelWaitError.values`!' },
            { q: 'In one single Dart Isolate, how do `scheduleMicrotask` items order relative to `Future.delayed(Duration.zero)`?', opts: ['Timers run first', 'ALL microtasks drain completely BEFORE the Isolate picks the next Event Queue timer/I/O item!', 'Random', 'Parallel threads'], ans: 1, exp: 'Avoid flooding the microtask queue recursively or UI frames starve cleanly.' },
            { q: 'Why enable the `unawaited_futures` lint in `analysis_options.yaml`?', opts: ['Faster code', 'Catches accidental missing `await` keywords inside `async` functions before subtle race/error drops ship!', 'Enforces const', 'Checks Flutter keys'], ans: 1, exp: 'Compiler lint flags missing awaits instantly at edit time.' }
          ]
        },
        {
          id: 'dart-streams-controllers',
          title: 'Streams (`async*`/`yield`), `await for`, Broadcast vs Single-Sub & Cleanup (`cancel()`)',
          chapterTitle: 'Chapter 3: Dart 3 Architecture & Async',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['async* / yield generators creating clean Stream<T>', 'Single-subscription vs broadcast Stream', 'Always cancel StreamSubscription in Flutter dispose()!', 'Stream transforms (.where, .map, .asyncMap, .take)'],
          shortSummary: 'Produce reactive event sequences cleanly using `async*` / `yield`, consume streams safely with `await for` or `.listen`, and prevent leaks by cancelling `StreamSubscription`s.',
          whyImportant: 'Classic Flutter memory leak: calling `stream.listen(...)` inside `initState()` WITHOUT storing and calling **`_sub?.cancel()`** inside **`dispose()`** leaks the entire State + context forever!',
          realWorldUse: 'Flutter `StreamBuilder`, BLoC event streams, Firebase Firestore snapshots, and WebSocket message listeners.',
          explanation: [
            '**Single-Subscription Streams** buffer events until 1 listener subscribes (`await for (final x in stream)`). **Broadcast Streams** (`StreamController.broadcast()`) fan out live events to multiple simultaneous listeners (dropping events if nobody listens right then!).',
            'Transform streams lazily with **`.where`**, **`.map`**, **`.asyncMap`** (preserves exact order!), and clean up subscriptions via `await sub.cancel()`.'
          ],
          howItWorks: 'An `async*` function suspends cleanly between `yield val;` steps based on downstream backpressure (`pause`/`resume`).',
          syntax: 'Stream<int> ticks(int n) async* {\n  for (var i = 1; i <= n; i++) { yield i; }\n}',
          keyRules: ['Always cancel manual `StreamSubscription`s AND `.close()` owned `StreamController`s in `dispose()`.', 'Use `async*` / `yield` instead of manual `StreamController` wiring for simple sequential async generators.', 'Remember broadcast streams do NOT replay past events cleanly to late subscribers unless wrapped in a cache/BehaviorSubject.'],
          commonMistakes: ['Calling `.listen()` twice on a single-subscription stream (`StateError: Stream has already been listened to`!).', 'Forgetting `_controller.close()` & `_sub.cancel()` leaking listeners in Flutter State widgets!'],
          terminology: [{ term: 'Single-Sub vs Broadcast Stream', definition: 'Single-subscription delivers coherent sequential data (HTTP/File) to 1 listener; Broadcast distributes live events to 0..N listeners.' }],
          code: 'Stream<int> nums() async* {\n  for (var i = 1; i <= 4; i++) { yield i; }\n}\nFuture<void> main() async {\n  final evens = await nums().where((n) => n.isEven).toList();\n  print(evens.join(","));\n}',
          expectedOutput: '2,4',
          lineByLine: [{ line: 'await nums().where((n) => n.isEven).toList()', explanation: 'Filters `async*` stream reactively and collects async results cleanly!' }],
          exercise: {
            title: '`async*` Event Stream Fold Sum',
            question: 'Write `Stream<int> range(int max) async*` yielding `1..max` cleanly, accumulate total via `await for (final n in range(5)) { sum += n; }`, and print `sum` -> `15`.',
            requirements: ['Use async* generator with yield and await for consumer'],
            starterCode: 'Stream<int> range(int max) async* {\n  // Yield 1 through max inclusive\n}\nFuture<void> main() async {\n  var sum = 0;\n  await for (final n in range(5)) {\n    sum += n;\n  }\n  print(sum);\n}',
            hint: 'for (var i = 1; i <= max; i++) { yield i; }',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: 'Stream<int> range(int max) async* {\n  for (var i = 1; i <= max; i++) {\n    yield i;\n  }\n}\nFuture<void> main() async {\n  var sum = 0;\n  await for (final n in range(5)) {\n    sum += n;\n  }\n  print(sum);\n}',
            solutionExplanation: '`await for` waits cleanly per event and cancels subscription automatically when exiting.'
          },
          mcqs: [
            { q: 'What happens if TWO different Flutter widgets call `.listen()` on a plain non-broadcast `Stream<int>`?', opts: ['Both get events', 'Throws `StateError: Bad state: Stream has already been listened to` cleanly!', 'Second resets to 0', 'Buffers for both'], ans: 1, exp: 'Use `.asBroadcastStream()` or `StreamController.broadcast()` when multiple listeners subscribe.' },
            { q: 'Why MUST every `StreamSubscription sub = stream.listen(...)` stored inside a Flutter `State` call `sub.cancel()` inside `dispose()`?', opts: ['Compiler warning', 'Prevents calling `setState()` on an unmounted widget AND leaking the widget subtree in heap memory!', 'Resets controller', 'Needed by AOT'], ans: 1, exp: 'Always pair `.listen` with `cancel()` cleanly (or let `StreamBuilder` manage subscriptions!).' },
            { q: 'Notice `stream.asyncMap(fetchDetail)` vs `stream.map(fetchDetail)`: what does `.asyncMap` do?', opts: ['Runs JS callbacks', 'Awaits each async `Future<R>` cleanly in sequence, emitting clean unwrapped `R` values rather than `Stream<Future<R>>`!', 'Skips errors', 'Broadcasts stream'], ans: 1, exp: '`asyncMap` preserves strict event order across async work cleanly.' },
            { q: 'Do late listeners subscribing to a plain `StreamController.broadcast()` receive events emitted BEFORE they subscribed?', opts: ['Yes, cached', 'No! Broadcast streams drop prior events unless a custom cache or `RxDart BehaviorSubject` replays latest state!', 'Last 10 events', 'Only first'], ans: 1, exp: 'If widgets need initial/latest state on mount, wrap via `ValueNotifier` / `BehaviorSubject` / Riverpod.' },
            { q: 'What stops a `StreamSubscription` cleanly inside `await for (final x in stream) { if (x == 3) break; }`?', opts: ['Stream leaks open', '`break` inside `await for` cancels the underlying stream subscription automatically cleanly!', 'Throws CancelError', 'Rewinds stream'], ans: 1, exp: '`await for` guarantees cancellation on both `break` and `return`.' }
          ]
        },
        {
          id: 'dart-isolates-json',
          title: 'Isolates (`Isolate.run`), JSON Serialization (`dart:convert`) & Avoiding UI Jank',
          chapterTitle: 'Chapter 3: Dart 3 Architecture & Async',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Dart memory-isolated Isolate actor model (no shared-memory race bugs!)', 'One-line Isolate.run(() => heavyWork()) / Flutter compute()', 'dart:convert jsonDecode / jsonEncode safe DTOs', 'Unawaited 16ms UI frame budget'],
          shortSummary: 'Parse large JSON safely via `dart:convert` (`fromJson`/`toJson` typed DTOs) and offload heavy CPU parsing off Flutter’s 60/120fps main thread in 1 line with **`Isolate.run`**!',
          whyImportant: 'Wait: **`async`/`await` STILL runs on the main UI Isolate!** Parsing a 10MB JSON payload inside `Future<List<Item>> parse() async { return jsonDecode(...); }` freezes Flutter animations completely unless offloaded via **`await Isolate.run(...)`**!!',
          realWorldUse: 'Large JSON decoding (`Isolate.run`), image/crypto hashing off main UI thread, and clean DTO `fromJson`/`toJson`.',
          explanation: [
            'Dart **Isolates** share ZERO mutable heap memory (zero locks/deadlocks!), communicating by fast message-passing (`Isolate.run` automatically transfers zero-copy immutable payloads cleanly!).',
            'Always convert dynamic `jsonDecode` maps right at the boundary into strongly typed **DTOs** (`factory User.fromJson(Map<String, dynamic> j)`) catching missing/wrong fields cleanly!'
          ],
          howItWorks: '`await Isolate.run(() => heavyJsonDecode(raw))` spawns/pools a worker isolate, computes off the UI thread, and resolves cleanly back into main `async`!',
          syntax: 'final items = await Isolate.run(() => jsonDecode(hugeStr) as List);',
          keyRules: ['Offload >5ms synchronous CPU loops (giant JSON decode, crypto, regex/sort) off the UI Isolate via `Isolate.run`.', 'Remember `async`/`await` alone yields ONLY on I/O, NOT synchronous CPU loops!', 'Validate incoming `jsonDecode` root types cleanly (`if (raw is Map<String, Object?>)`).'],
          commonMistakes: ['Thinking wrapping a synchronous loop inside `Future<void> work() async { ... }` prevents Flutter UI frame drops (still runs on the main Isolate thread until first `await`!).'],
          terminology: [{ term: 'Isolate.run', definition: 'Dart 2.19+ single-call helper spawning a background memory-isolated worker and cleanly returning its Future result.' }],
          code: 'import "dart:convert";\nimport "dart:isolate";\nFuture<void> main() async {\n  const raw = \'{"name":"Ada","score":98}\';\n  final summary = await Isolate.run(() {\n    final m = jsonDecode(raw) as Map<String, dynamic>;\n    return "${m["name"]}:${m["score"]}";\n  });\n  print(summary);\n}',
          expectedOutput: 'Ada:98',
          lineByLine: [{ line: 'await Isolate.run(() { ... })', explanation: 'Executes parsing inside an isolated worker heap leaving UI frames butter-smooth!' }],
          exercise: {
            title: 'Typed JSON DTO Decoder with `Isolate.run`',
            question: 'Import `dart:convert` and `dart:isolate`. Write `class User { final int id; final String name; User(this.id, this.name); factory User.fromJson(Map<String, dynamic> m) => User(m["id"] as int, m["name"] as String); }`, decode `' + "'" + '{"id":7,"name":"Lin"}' + "'" + '` cleanly inside `await Isolate.run(...)`, and print `"${u.id}:${u.name}"` -> `"7:Lin"`.',
            requirements: ['Use Isolate.run and User.fromJson cleanly'],
            starterCode: 'import "dart:convert";\nimport "dart:isolate";\nfinal class User {\n  final int id; final String name;\n  const User(this.id, this.name);\n  factory User.fromJson(Map<String, dynamic> m) => User(0, "");\n}\nFuture<void> main() async {\n  const raw = \'{"id":7,"name":"Lin"}\';\n  final u = await Isolate.run(() => User.fromJson(jsonDecode(raw) as Map<String, dynamic>));\n  print("${u.id}:${u.name}");\n}',
            hint: 'factory User.fromJson(Map<String, dynamic> m) => User(m["id"] as int, m["name"] as String);',
            testCases: [{ input: '(none)', expectedOutput: '7:Lin' }],
            solutionCode: 'import "dart:convert";\nimport "dart:isolate";\nfinal class User {\n  final int id; final String name;\n  const User(this.id, this.name);\n  factory User.fromJson(Map<String, dynamic> m) => User(m["id"] as int, m["name"] as String);\n}\nFuture<void> main() async {\n  const raw = \'{"id":7,"name":"Lin"}\';\n  final u = await Isolate.run(() => User.fromJson(jsonDecode(raw) as Map<String, dynamic>));\n  print("${u.id}:${u.name}");\n}',
            solutionExplanation: 'Even immutable `User` objects transfer zero-copy cleanly back from `Isolate.run` in Dart 2.19+!'
          },
          mcqs: [
            { q: 'Why does marking `Future<void> parseBigJson() async { jsonDecode(tenMb); }` WITHOUT `Isolate.run` STILL freeze Flutter animations?!', opts: ['JSON uses WebSockets', '`async` functions execute synchronously on the MAIN UI Isolate—they never run on background CPU cores unless launched in an Isolate!', 'await pauses GC', 'Dart limit'], ans: 1, exp: 'I/O `await` suspends without blocking; CPU work needs **`Isolate.run(...)`** (or Flutter `compute(...)`).' },
            { q: 'Why do Dart `Isolate`s avoid classic multi-threaded race conditions & mutex deadlocks cleanly?', opts: ['Global GVL lock', 'Each Isolate owns strictly private heap memory and communicates ONLY by passing isolated messages!', 'Single core only', 'Uses GC freeze'], ans: 1, exp: 'No shared mutable globals means zero data races!' },
            { q: 'Notice Flutter’s `compute(fn, arg)` vs core Dart `Isolate.run(() => fn(arg))`: what does `Isolate.run` improve?', opts: ['Requires closures globals', 'Works seamlessly with ANY closure capturing immutable/sendable locals (`dart:isolate`) cleanly with zero Flutter import dependency!', 'Web threads', 'Runs in JS'], ans: 1, exp: '`Isolate.run` works directly in pure Dart CLI, servers, AND Flutter apps cleanly.' },
            { q: 'Wait—can a closure passed into `Isolate.run(() { ... })` capture open Sockets, DB handles, or `BuildContext`?', opts: ['Yes, any object', 'No! Only sendable data/immutable objects cleanly—sockets, DB handles, and Flutter UI objects belong to their creating Isolate (`ArgumentError` if captured)!', 'Automatically cloned', 'Only Streams'], ans: 1, exp: 'Pass raw JSON strings/primitives into `Isolate.run` and construct DTOs cleanly inside.' },
            { q: 'What frame-budget threshold defines smooth 120Hz Flutter UI before background offloading kicks in?', opts: ['500ms', '~8ms per frame (`16ms` for 60Hz)—any sync loop > ~4ms risks visible dropped frames!', '100ms', '1s'], ans: 1, exp: 'Keep main UI Isolate compute strictly lightweight (< 4ms).' }
          ]
        },
        {
          id: 'dart-dates-regex-files',
          title: 'Dates (`DateTime.utc`, `Duration`), RegExp Raw Strings & Safe Path/File Handling',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['DateTime.utc() vs local DST traps', 'Duration arithmetic (NEVER DateTime.add(Duration(days: 1)) on local DST boundaries!)', 'Raw strings r"\\d+" for clean RegExp & match groups', 'Safe Path boundaries & dart:io streaming'],
          shortSummary: 'Avoid sneaky Daylight Saving Time bugs cleanly via `DateTime.utc`, match patterns crisply with `r"..."` raw `RegExp`, and validate paths cleanly without traversal bugs.',
          whyImportant: 'Classic Dart/Flutter bug: `localDate.add(Duration(days: 1))` adds exact **24 hours**, shifting `00:00` to `23:00` or `01:00` across DST clocks!! For calendar days, construct `DateTime.utc(y, m, d + 1)` cleanly!',
          realWorldUse: 'Booking calendar logic, ISO-8601 API timestamps, regex form validators (`r"^\\d+$"`), and local caching paths.',
          explanation: [
            'Prefix regex strings with **`r"..."`** (`RegExp(r"^v(\\d+)\\.(\\d+)$")`) so backslashes aren’t eaten by Dart string escapes (`\\d` instead of `\\\\d`)!',
            'Persist and compare server instants via **`DateTime.now().toUtc().toIso8601String()`** and parse safely via **`DateTime.tryParse(raw)`**!'
          ],
          howItWorks: '`Uri.parse` & `RegExp.firstMatch(s)?.group(1)` return nullable values checked safely under Sound Null Safety.',
          syntax: 'final re = RegExp(r"^v(\\d+)\\.(\\d+)$");\nfinal dt = DateTime.utc(2026, 5, 1);',
          keyRules: ['Store timestamps in `.toUtc()`, converting `.toLocal()` only right before display.', 'Always write regex literals cleanly as raw strings `r"..."`.', 'Normalize user filenames and verify directory root containment before reading/writing local caches.'],
          commonMistakes: ['Writing `RegExp("^\\d+$")` WITHOUT leading `r` (turns into invalid regex or literal `d` in some languages/escapes!).', 'Using `localTime.add(Duration(days: 7))` for recurring calendar days instead of UTC / constructor date math!'],
          terminology: [{ term: 'Raw String (r"...")', definition: 'Prevents backslash escape interpretation (`\\n`, `\\d`), keeping regex patterns clean and bug-free.' }],
          code: 'void main() {\n  final m = RegExp(r"^v(\\d+)\\.(\\d+)$").firstMatch("v3.4");\n  final dt = DateTime.utc(2026, 2, 3);\n  print("${m?.group(1)}:${m?.group(2)} ${dt.toIso8601String().substring(0, 10)}");\n}',
          expectedOutput: '3:4 2026-02-03',
          lineByLine: [{ line: 'RegExp(r"^v(\\d+)\\.(\\d+)$")', explanation: 'Raw string `r"..."` avoids double-escaping every regex `\\` cleanly.' }],
          exercise: {
            title: 'Raw RegExp Semver Capture & UTC Date Math',
            question: 'Write `String parseVer(String s)` extracting `major` and `minor` from `RegExp(r"^v(\\d+)\\.(\\d+)$").firstMatch(s)`, returning `"${m.group(1)}.${m.group(2)}"` or `"BAD"`. Test `"v2.9"` and `"bad"` -> `"2.9 | BAD"`.',
            requirements: ['Use raw string RegExp(r"...") and null-safe firstMatch check'],
            starterCode: 'String parseVer(String s) {\n  final m = RegExp(r"^v(\\d+)\\.(\\d+)$").firstMatch(s);\n  // Return "maj.min" or "BAD"\n  return "BAD";\n}\nvoid main() {\n  print("${parseVer("v2.9")} | ${parseVer("bad")}");\n}',
            hint: 'return m == null ? "BAD" : "${m.group(1)}.${m.group(2)}";',
            testCases: [{ input: '(none)', expectedOutput: '2.9 | BAD' }],
            solutionCode: 'String parseVer(String s) {\n  final m = RegExp(r"^v(\\d+)\\.(\\d+)$").firstMatch(s);\n  return m == null ? "BAD" : "${m.group(1)}.${m.group(2)}";\n}\nvoid main() {\n  print("${parseVer("v2.9")} | ${parseVer("bad")}");\n}',
            solutionExplanation: 'Null check safely promotes `m` while `.group(1)`/`group(2)` extracts captured version digits.'
          },
          mcqs: [
            { q: 'Why does `DateTime(2026, 3, 8).add(Duration(days: 1))` shift hour `00:00` to `01:00` in US Spring-Forward local timezones?!', opts: ['Month length bug', '`Duration(days: 1)` literally adds `24 hours`, whereas a DST transition day only has `23` local hours—construct `DateTime.utc(y, m, d + 1)`!', 'Unix epoch bug', 'AOT issue'], ans: 1, exp: 'Calendar-date arithmetic belongs in `DateTime.utc(...)` or `y, m, d + N`!' },
            { q: 'Why wrap Dart regular expressions cleanly in `r"..."` raw strings?', opts: ['Runs compiled faster', 'Disables backslash string escaping (`\\d`, `\\.`) so regex metacharacters arrive intact!', 'Multi-line mode', 'Case insensitive'], ans: 1, exp: 'Raw strings prevent accidental double-escaping errors cleanly.' },
            { q: 'Which safe parser validates user timestamp strings `"2026-06-01T12:00:00Z"` without throwing `FormatException`?', opts: ['DateTime.parse', '`DateTime.tryParse(raw)` returning `DateTime?`!', 'DateTime.fromString', 'as DateTime'], ans: 1, exp: 'Handle malformed API dates smoothly via `.tryParse`.' },
            { q: 'Does Dart `RegExp(r"^abc$")` behave differently from multiline mode on `"abc\\ndef"`?', opts: ['Yes, matches line by default', 'By default (`multiLine: false`), `^` and `$` match start/end of the string (`^abc$` matches ONLY if no extra lines, note `$` STILL allows single trailing `\\n` unless checked carefully)!', 'Ignores anchors', 'Only ASCII'], ans: 1, exp: 'Avoid `multiLine: true` unless intentionally scanning per-line logs.' },
            { q: 'Notice `Stream` reading huge files cleanly via `dart:io`: which method streams line-by-line in O(1) RAM?', opts: ['File.readAsStringSync()', '`file.openRead().transform(utf8.decoder).transform(const LineSplitter())`', 'File.readAsLines()', 'jsonDecode'], ans: 1, exp: 'Chunked stream decoding handles gigabyte log files smoothly.' }
          ]
        },
        {
          id: 'dart-packages-testing',
          title: 'Packages, HTTP Clients (`timeout`), Testing Fakes (`dart test`) & Clean Dart Idioms',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Clean Dart dependency boundaries (abstract interface fakes)', 'HttpClient/Package:http timeouts & statusCode checks', 'Clean pubspec dependency versioning (^1.2.0)', 'Effective Dart naming & const widget performance'],
          shortSummary: 'Test async code cleanly with fast In-Memory Fakes behind `abstract interface class` ports, guard HTTP calls with timeouts + `200..299` checks, and follow Effective Dart idioms.',
          whyImportant: 'Passing mock HTTP responses cleanly behind `abstract interface class ApiClient` lets 500 `dart test` assertions finish in `< 1 second` without touching flaky networks!',
          realWorldUse: 'Flutter BLoC/Riverpod unit test suites, retry-bounded HTTP repositories, and clean modular libraries.',
          explanation: [
            '**Clean Test Architecture**: never hardcode `http.get` inside Flutter widgets or BLoCs—depend on an `abstract interface class AuthGateway`, letting tests pass a deterministic `FakeAuthGateway`!',
            '**`Future.timeout(const Duration(seconds: 5))`** guarantees offline mobile connections never lock loading spinners permanently.'
          ],
          howItWorks: 'Check `statusCode >= 200 && statusCode < 300` explicitly AND verify both transport errors AND non-2xx error JSON bodies cleanly.',
          syntax: 'abstract interface class Store { Future<String> get(String k); }',
          keyRules: ['Isolate HTTP/SQLite/SharedPreferences behind `abstract interface class` boundaries for fast unit tests.', 'Add `const` to stateless UI constructors (`const Text`, `const SizedBox`) for zero rebuild allocations.', 'Avoid throwing away errors inside empty `catch (_) {}` blocks.'],
          commonMistakes: ['Testing widgets against live REST endpoints instead of in-memory interface fakes (slow, flaky CI!).', 'Omitting HTTP timeouts on mobile 3G/tunnel dropouts leaving users staring at infinite spinners!'],
          terminology: [{ term: 'In-Memory Fake', definition: 'Fast deterministic test implementation backed by a `Map` matching an `abstract interface class` contract.' }],
          code: 'abstract interface class Repo { int count(); }\nfinal class FakeRepo implements Repo {\n  final List<String> rows;\n  FakeRepo(this.rows);\n  @override int count() => rows.length;\n}\nvoid main() {\n  final Repo r = FakeRepo(["a", "b"]);\n  if (r.count() != 2) throw StateError("bad");\n  print("TEST_PASS:${r.count()}");\n}',
          expectedOutput: 'TEST_PASS:2',
          lineByLine: [{ line: 'final Repo r = FakeRepo(["a", "b"]);', explanation: 'Swaps real database/HTTP implementation with instant in-memory Fake cleanly!' }],
          exercise: {
            title: 'Retryable HTTP Status Classifier & Fake Repo Check',
            question: 'Write `bool shouldRetry(int code, int attempt, int max) => attempt < max && (code == 429 || code >= 500);` and verify `shouldRetry(503, 1, 3)` is `true` while `shouldRetry(400, 1, 3)` is `false`. Print `"true false"`.',
            requirements: ['Implement clean boolean arrow function and print space-separated outputs'],
            starterCode: 'bool shouldRetry(int code, int attempt, int max) => false;\nvoid main() {\n  print("${shouldRetry(503, 1, 3)} ${shouldRetry(400, 1, 3)}");\n}',
            hint: 'bool shouldRetry(int code, int attempt, int max) => attempt < max && (code == 429 || code >= 500);',
            testCases: [{ input: '(none)', expectedOutput: 'true false' }],
            solutionCode: 'bool shouldRetry(int code, int attempt, int max) => attempt < max && (code == 429 || code >= 500);\nvoid main() {\n  print("${shouldRetry(503, 1, 3)} ${shouldRetry(400, 1, 3)}");\n}',
            solutionExplanation: 'Only transient overload (429) and server errors (5xx) qualify for retries under budget.'
          },
          mcqs: [
            { q: 'Why mark immutable Flutter widgets & helper data classes cleanly as `const` constructors?', opts: ['Required for JSON', 'Compile-time canonical `const` subtrees short-circuit `Widget == oldWidget` (`identical` O(1)) skipping unnecessary rebuilds!', 'Disables hot reload', 'Runs in Isolates'], ans: 1, exp: '`const` widgets dramatically cut Flutter element tree diffing overhead.' },
            { q: 'Why pass an `abstract interface class ApiPort` into Flutter controllers/BLoCs instead of calling static `Dio()` inside methods?', opts: ['Smaller APK size', 'Lets unit tests inject instant deterministic `FakeApiPort` without network delays or mock boilerplate!', 'Required by Dart 3', 'Avoids async'], ans: 1, exp: 'Interface-injected Fakes make automated tests fast and rock solid.' },
            { q: 'What dependency syntax in `pubspec.yaml` (`http: ^1.2.0`) allows minor/patch updates cleanly (`>=1.2.0 <2.0.0`)?', opts: ['any', '`Caret syntax (^1.2.0)` following semantic versioning rules!', '~1.2.0', '1.2.x'], ans: 1, exp: 'Caret `^` automatically caps before the next breaking major version (`2.0.0`).' },
            { q: 'Notice in `dart:io` / `package:http`: should an API helper retry HTTP `404 Not Found` or `401 Unauthorized` 3 times?', opts: ['Yes', 'No! Deterministic 4xx client errors fail identically every call—wasting mobile battery & server load!', 'With backoff', 'Only on iOS'], ans: 1, exp: 'Limit retries cleanly to `429`, `5xx`, or transient socket timeouts.' },
            { q: 'How does Flutter’s `dispose()` cleanly avoid `"setState() called after dispose()"` async crashes?', opts: ['Ignore error', 'Check `if (!mounted) return;` after `await` calls inside `State` AND cancel active `StreamSubscription`s in `dispose()`!', 'Use late state', 'Freeze widget'], ans: 1, exp: 'Checking `mounted` right after `await` avoids post-navigation State exceptions cleanly.' }
          ]
        },
        {
          id: 'dart-strings-utf16-formatting',
          title: 'UTF-16 Strings, `String.split`, Formatting (`padLeft`) & Multi-Line Strings',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Multi-line triple quotes \'\'\'...\'\'\' and """..."""', 'padLeft / padRight / toStringAsFixed', 'split / replaceAll / trimLeft / trimRight', 'Adjacent literal string concatenation ("a" "b")'],
          shortSummary: 'Format aligned numbers with `padLeft` / `toStringAsFixed`, build clean multi-line strings with triple quotes, and split/clean user text cleanly.',
          whyImportant: 'Notice `toStringAsFixed(2)` converts `3.5` cleanly to `"3.50"`, while **`padLeft(2, "0")`** builds exact `HH:MM` and cent displays cleanly without manual conditionals!',
          realWorldUse: 'Timer formatting (`04:09`), clean SQL/CSV triple-quoted blocks, and user-input whitespace trimming.',
          explanation: [
            '**Triple Quotes (`\'\'\'...\'\'\'` / `"""..."""`)** preserve line breaks naturally and drop a leading newline immediately after opening quotes!',
            '**`n.toString().padLeft(2, "0")`** and **`d.toStringAsFixed(2)`** format consistent aligned UI text cleanly across tables and clocks.'
          ],
          howItWorks: 'Putting adjacent string literals on separate lines (`"hello "\n"world"`) concatenates cleanly at compile time with zero `+` runtime overhead!',
          syntax: 'final clock = "${m.toString().padLeft(2, \'0\')}:${s.toString().padLeft(2, \'0\')}";',
          keyRules: ['Use adjacent strings rather than `+` when wrapping long static literals across lines.', 'Format decimals cleanly with `toStringAsFixed(n)` strictly for presentation (store exact numbers separately!).', 'Normalize empty checks cleanly with `.trim().isEmpty` on form fields.'],
          commonMistakes: ['Checking `input.isEmpty` while missing spaces `"   "` cleanly accepted unless `.trim().isEmpty` is checked!'],
          terminology: [{ term: 'Adjacent String Literal', definition: 'Two adjacent string literals separated only by whitespace concatenate cleanly at compile time.' }],
          code: 'void main() {\n  final min = 4.toString().padLeft(2, "0");\n  final sec = 9.toString().padLeft(2, "0");\n  final pct = (1 / 3 * 100).toStringAsFixed(1);\n  print("$min:$sec $pct%");\n}',
          expectedOutput: '04:09 33.3%',
          lineByLine: [{ line: '4.toString().padLeft(2, "0")', explanation: 'Pads single digits reliably to fixed 2-character clock digits cleanly.' }],
          exercise: {
            title: 'Digital Clock & Percent Formatter',
            question: 'Write `String fmtTime(int totalSec)` returning `"MM:SS"` using `~/ 60` and `% 60` with `.toString().padLeft(2, "0")`, and print `fmtTime(65)` -> `"01:05"`.',
            requirements: ['Use ~/ integer division, %, and padLeft(2, "0") cleanly'],
            starterCode: 'String fmtTime(int totalSec) {\n  // Compute MM and SS with ~/ 60 and % 60\n  return "";\n}\nvoid main() {\n  print(fmtTime(65));\n}',
            hint: 'final m = (totalSec ~/ 60).toString().padLeft(2, "0"); final s = (totalSec % 60).toString().padLeft(2, "0"); return "$m:$s";',
            testCases: [{ input: '(none)', expectedOutput: '01:05' }],
            solutionCode: 'String fmtTime(int totalSec) {\n  final m = (totalSec ~/ 60).toString().padLeft(2, "0");\n  final s = (totalSec % 60).toString().padLeft(2, "0");\n  return "$m:$s";\n}\nvoid main() {\n  print(fmtTime(65));\n}',
            solutionExplanation: 'Integer division + zero-padding keeps clock and countdown labels aligned.'
          },
          mcqs: [
            { q: 'Why does `"   ".isEmpty` evaluate `false` in Flutter TextField validation unless `.trim()` runs first?', opts: ['Bug in Dart', 'Spaces are valid characters—always validate `controller.text.trim().isEmpty`!', 'UTF-16 quirk', 'Needs const'], ans: 1, exp: 'Trim leading/trailing spaces before empty checks and persistence.' },
            { q: 'What returns `42.5.toStringAsFixed(2)` cleanly in Dart?', opts: ['42.5', '`"42.50"` (trailing decimal zero preserved for UI consistency!)', '43', 'FormatException'], ans: 1, exp: '`toStringAsFixed` rounds cleanly and pads trailing decimal places.' },
            { q: 'How do you concatenate a long 2-line error message cleanly in Dart without runtime `+` allocations?', opts: ['"a" & "b"', 'Adjacent string literals (`"First half "\n"second half"`) join automatically at compile time!', 'Use StringBuffer for literals', 'concat()'], ans: 1, exp: 'Recommended directly by Effective Dart guidelines.' },
            { q: 'Wait—what does `"" .split(",")` return in Dart cleanly vs `"a,,b".split(",")`?', opts: ['Empty list `[]`', '`[""]` (a 1-element list containing `""`) and `["a", "", "b"]` cleanly!', 'Throws error', 'Skips empty'], ans: 1, exp: 'Guard empty CSV lines BEFORE `.split(",")` or `.where((s) => s.isNotEmpty)`!' },
            { q: 'Does Dart trim the single leading newline directly after opening triple quotes `"""\\nHello"""`?', opts: ['Keeps newline', 'Yes! Dart ignores a line break immediately after `"""` or `\'\'\'` cleanly!', 'Throws SyntaxError', 'Only double quotes'], ans: 1, exp: 'Makes multi-line formatted blocks clean without extra blank first lines.' }
          ]
        },
        {
          id: 'dart-enhanced-enums',
          title: 'Dart 3 Enhanced `enum`s with Fields, Methods, Interfaces & `values`',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Enhanced enum constructors (const) & final fields', 'Implementing interfaces on enums cleanly', 'Switch expressions over enums without default', 'Safe lookup via values.byName vs nullable extension'],
          shortSummary: 'Attach typed data (`code`, `label`), `const` constructors, methods, and interfaces straight onto Dart 3 Enhanced `enum`s with exhaustive switch safety.',
          whyImportant: 'Instead of maintaining disconnected helper `switch` maps for every HTTP code or Status badge, Dart Enhanced `enum`s bind `code`, `color`, and `isRetryable` directly inside one cohesive `const` type!',
          realWorldUse: 'Order statuses (`OrderStatus.paid`), HTTP roles/permissions, and Flutter theme/spacing tokens.',
          explanation: [
            '**Enhanced `enum`s** (Dart 2.17+) hold `final` fields, `const` constructors, methods, getters, and can even `implements` interfaces or `with` mixins!',
            'Note `MyEnum.values.byName(str)` throws `ArgumentError` on unknown values—add a safe `tryByName` helper when parsing untrusted JSON!'
          ],
          howItWorks: 'Enhanced enums compile cleanly as fixed closed finite sets so `switch (role)` stays 100% exhaustive!',
          syntax: 'enum Tier {\n  free(0), pro(10);\n  final int minPts;\n  const Tier(this.minPts);\n}',
          keyRules: ['Keep Enhanced Enum constructors `const` and all instance fields `final`.', 'Don’t index directly into `values[idx]` from external JSON unless bounds-checked cleanly.', 'Switch exhaustively over enums omitting wildcard `_` so new enum constants flag compile-time todos everywhere!'],
          commonMistakes: ['Calling `Status.values.byName(json["status"])` directly on untrusted API strings causing uncaught `ArgumentError` crashes!'],
          terminology: [{ term: 'Enhanced Enum', definition: 'Rich Dart enum supporting fields, const constructors, getters, methods, mixins, and interface conformance.' }],
          code: 'enum HttpCode {\n  ok(200, "OK"), notFound(404, "MISS"), err(500, "ERR");\n  final int code; final String label;\n  const HttpCode(this.code, this.label);\n  bool get isError => code >= 400;\n}\nvoid main() {\n  print("${HttpCode.ok.label}:${HttpCode.ok.isError} | ${HttpCode.err.code}:${HttpCode.err.isError}");\n}',
          expectedOutput: 'OK:false | 500:true',
          lineByLine: [{ line: 'const HttpCode(this.code, this.label);', explanation: 'Const enum constructor attaches immutable fields directly onto each enum variant.' }],
          exercise: {
            title: 'Enhanced Enum Tier Lookup & Safe Parse',
            question: 'Define `enum Role { guest(1), editor(5), admin(9); final int level; const Role(this.level); }`, write `bool canWrite(Role r) => r.level >= 5;`, and print `"${canWrite(Role.guest)} ${canWrite(Role.editor)}"` -> `"false true"`.',
            requirements: ['Use Enhanced enum with final int level and const constructor'],
            starterCode: 'enum Role {\n  guest(1), editor(5), admin(9);\n  final int level;\n  const Role(this.level);\n}\nbool canWrite(Role r) => false; // Check r.level >= 5\nvoid main() {\n  print("${canWrite(Role.guest)} ${canWrite(Role.editor)}");\n}',
            hint: 'bool canWrite(Role r) => r.level >= 5;',
            testCases: [{ input: '(none)', expectedOutput: 'false true' }],
            solutionCode: 'enum Role {\n  guest(1), editor(5), admin(9);\n  final int level;\n  const Role(this.level);\n}\nbool canWrite(Role r) => r.level >= 5;\nvoid main() {\n  print("${canWrite(Role.guest)} ${canWrite(Role.editor)}");\n}',
            solutionExplanation: 'Attaching domain capabilities (`level`) directly onto the enum eliminates scattered conditional tables.'
          },
          mcqs: [
            { q: 'Why MUST all constructors on a Dart Enhanced `enum` be declared `const`?', opts: ['Speeds JSON', 'Every enum constant instance is statically constructed once as a canonical compile-time constant!', 'Nullable syntax rule', 'Isolate transfer'], ans: 1, exp: 'Also prevents external callers from ever calling `Role(...)` dynamically.' },
            { q: 'What happens if `Role.values.byName("superadmin")` runs on an unexpected backend enum value?', opts: ['Returns null', 'Throws `ArgumentError: Invalid argument (name)`! Use `.asNameMap()[raw]` cleanly returning `Role?`!', 'Returns first enum', 'Silently ignores'], ans: 1, exp: 'Pro Dart trick: **`Role.values.asNameMap()[raw]`** returns nullable `Role?` in O(1) without try/catch!' },
            { q: 'Wait—can a Dart Enhanced `enum` implement an `interface class` or `Comparable<T>`?', opts: ['No, enums cannot have interfaces', 'Yes! Just write `enum Priority implements Comparable<Priority>` and implement `@override compareTo` cleanly!', 'Only mixins', 'Only sealed'], ans: 1, exp: 'Great for clean polymorphic adapters and ordering.' },
            { q: 'Why prefer `switch (status)` WITHOUT `_ => ...` when handling enums in UI code?', opts: ['Shorter code', 'Compiler emits a build error immediately if you add a new `Status` variant later without updating the UI switch!', 'Faster runtime', 'Dart 3 warns on _'], ans: 1, exp: 'Exhaustiveness checking prevents forgotten branches across large Flutter apps.' },
            { q: 'Can an enum variant hold mutable `var` non-final instance state directly?', opts: ['Yes, per instance', 'No! Since enum instances are canonical compile-time singletons, ALL instance fields on Dart enums MUST be `final`!', 'Static only fails', 'Only Strings'], ans: 1, exp: 'Enum values stay immutable everywhere cleanly.' }
          ]
        },
        {
          id: 'dart-operators-bitwise-flags',
          title: 'Bitwise Flags, Operators Overloading & Exact Custom `==` + `hashCode` (`Object.hash`)',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Bitwise &, |, ^, ~, <<, >>> unsigned right shift', 'Operator overloading (operator +, operator ==)', 'CRITICAL: Never override == without Object.hash(f1, f2)!', 'Custom class Set/Map key stability'],
          shortSummary: 'Implement clean vector math operators (`operator +`), encode compact permissions with bitwise masks (`|`, `&`, `>>>`), and pair custom `==` overrides cleanly with `Object.hash(...)`.',
          whyImportant: 'Top hidden Dart bug: overriding `operator ==` on a value class WITHOUT overriding `get hashCode => Object.hash(...)` causes `Set` and `Map` lookups (`map[Point(1, 2)]`) to **SILENTLY FAIL** even when `a == b` is `true`!!',
          realWorldUse: 'Clean domain equality (`Equatable`-free `Object.hash`), unsigned `>>>` CRC hashing, and `Vector2` math operators.',
          explanation: [
            'Always pair **`@override bool operator ==(Object other)`** with **`@override int get hashCode => Object.hash(a, b);`** (`Object.hashAll` for collections!)—Dart checks `identical(this, other) || other is Self && ...` safely.',
            'Dart includes triple right-shift **`>>>`** (`unsigned` logical right shift zero-filling from the left!).'
          ],
          howItWorks: '`Object.hash(x, y)` combines up to 20 fields in zero allocations cleanly using Jenkins hash mixing built into `dart:core`.',
          syntax: '@override bool operator ==(Object o) => o is Vec && x == o.x && y == o.y;\n@override int get hashCode => Object.hash(x, y);',
          keyRules: ['ALWAYS override `hashCode` alongside `operator ==` using `Object.hash(...)`.', 'Keep `hashCode` fields immutable (`final`) — mutating a key field after inserting into a `Set`/`Map` corrupts lookup!', 'Use `>>>` cleanly for unsigned bit-shifting on 64-bit hashes/masks.'],
          commonMistakes: ['Overriding `==` while forgetting `hashCode` so `Set.from([Point(1,2)]).contains(Point(1,2))` returns `false`!!', 'Using `>>` instead of `>>>` on negative binary masks causing arithmetic sign-bit extension!'],
          terminology: [{ term: 'Object.hash', definition: 'Built-in `dart:core` zero-boilerplate hash mixer pairing cleanly with custom `operator ==` overrides.' }],
          code: 'final class Vec {\n  final int x, y;\n  const Vec(this.x, this.y);\n  Vec operator +(Vec o) => Vec(x + o.x, y + o.y);\n  @override bool operator ==(Object o) => o is Vec && x == o.x && y == o.y;\n  @override int get hashCode => Object.hash(x, y);\n}\nvoid main() {\n  final s = {const Vec(1, 2) + const Vec(3, 4)};\n  print(s.contains(const Vec(4, 6)));\n}',
          expectedOutput: 'true',
          lineByLine: [{ line: 'Object.hash(x, y)', explanation: 'Ensures equal `Vec` values hash identically inside `Set` and `Map` buckets!' }],
          exercise: {
            title: 'Hash-Consistent `Tag` Value Class + Bitwise Check',
            question: 'Write `final class Tag` with `final String id; final int mask;`, `==` + `Object.hash(id, mask)`. Verify `{Tag("a", 1 | 4)}.contains(Tag("a", 5))` prints `"true"`.',
            requirements: ['Override BOTH operator == and hashCode using Object.hash cleanly'],
            starterCode: 'final class Tag {\n  final String id; final int mask;\n  const Tag(this.id, this.mask);\n  // Override == and hashCode with Object.hash\n}\nvoid main() {\n  final set = {Tag("a", 1 | 4)};\n  print(set.contains(Tag("a", 5)));\n}',
            hint: '@override bool operator ==(Object o) => o is Tag && id == o.id && mask == o.mask;\n@override int get hashCode => Object.hash(id, mask);',
            testCases: [{ input: '(none)', expectedOutput: 'true' }],
            solutionCode: 'final class Tag {\n  final String id; final int mask;\n  const Tag(this.id, this.mask);\n  @override bool operator ==(Object o) => o is Tag && id == o.id && mask == o.mask;\n  @override int get hashCode => Object.hash(id, mask);\n}\nvoid main() {\n  final set = {Tag("a", 1 | 4)};\n  print(set.contains(Tag("a", 5)));\n}',
            solutionExplanation: 'Consistent `==` and `Object.hash` guarantee O(1) Set/Map hits for custom domain keys.'
          },
          mcqs: [
            { q: 'Why MUST any class overriding `operator ==` ALSO override `get hashCode` (`Object.hash(...)`)?', opts: ['Compiler throws error', '`HashSet` / `HashMap` inspect `hashCode` first! Unequal default identity hashes miss the right bucket even if `==` is true!', 'Needs const', 'Saves 1 word'], ans: 1, exp: 'Equal objects (`a == b`) MUST ALWAYS emit identical `hashCode` values.' },
            { q: 'What helper replaces `Object.hash(a, b)` when hashing a variable-length `List<T>` field?', opts: ['Object.hash(list)', '`Object.hashAll(list)` (hashes every element cleanly instead of the list’s object identity!)', 'list.hashCode', 'int.hash'], ans: 1, exp: 'Beware: two different `[1, 2]` Lists have DIFFERENT `.hashCode` unless hashed via `Object.hashAll`!' },
            { q: 'Distinguish `>>` from `>>>` in Dart bitwise math:', opts: ['Identical', '`>>` preserves sign bit on negative numbers (arithmetic shift), whereas `>>>` fills left bits strictly with zeros (unsigned shift)!', '>>> shifts left', 'Only Web'], ans: 1, exp: '`>>>` matches Java/JS unsigned right shift cleanly.' },
            { q: 'Why write `@override bool operator ==(Object other)` (NOT `Vec other`) in Dart?', opts: ['Performance', 'Every object must be comparable safely against arbitrary `Object` references (using `other is Vec && ...`)!', 'Dart 2 rule only', 'Allows null'], ans: 1, exp: 'Note `identical(this, other) || ...` short-circuits self-comparisons cleanly.' },
            { q: 'Notice Flutter animations / Riverpod `StateNotifier`: why skip manual `==` + `hashCode` boilerplate for simple immutable tuples?', opts: ['Never use equality', 'Dart 3 **Records** `(int x, int y)` already implement structural `==` and `hashCode` natively out of the box!', 'Records have no hashCode', 'Use JSON'], ans: 1, exp: 'Records eliminate trivial equality wrapper classes completely cleanly!' }
          ]
        },
        {
          id: 'dart-callable-operators',
          title: 'Callable Objects (`call()`), Custom Operators (`[]` / `[]=`) & Defensive Copying',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Callable classes defining R call(...)', 'Clean Riverpod / UseCase callable service objects', 'Subscript operators (operator [] / []=)', 'Defensive UnmodifiableListView / copy encapsulation'],
          shortSummary: 'Turn domain UseCase/Service objects cleanly into directly invocable instances using `call()`, build safe typed subscripts (`[]`), and prevent external state leaks.',
          whyImportant: 'Notice in Dart ANY object defining a **`call(...)` method** can be invoked just like a function (`final res = chargeOrder(cents);`), keeping Flutter Clean Architecture UseCases ergonomic!',
          realWorldUse: 'Clean Architecture UseCases (`class LoginUseCase { Future<User> call(Creds c) ... }`), safe grid containers `grid[r]` returning nullable `T?`.',
          explanation: [
            'Adding **`Output call(Input arg)`** allows `final svc = ComputeTax(); svc(100);` AND even passing `svc` anywhere a matching `Output Function(Input)` callback is required (`svc.call` tear-off automatically works cleanly!).',
            'When implementing safe container `operator [](int i)`, guard negative/oversized indices cleanly rather than letting internal lists trap callers unpredictably!'
          ],
          howItWorks: 'Callable classes work seamlessly across Flutter BLoC/UseCase injections with crisp mockability (`implements`).',
          syntax: 'final class Multiplier {\n  final int k;\n  const Multiplier(this.k);\n  int call(int v) => v * k;\n}',
          keyRules: ['Keep `call()` focused on a single cohesive verb (`ApplyDiscount`, `SendAlert`).', 'Wrap internal mutable collections cleanly with `List.unmodifiable(...)` in public getters.', 'Check bounds explicitly inside custom `operator [](int idx)` returning nullable `T?` for safe reads.'],
          commonMistakes: ['Returning a private internal `_list` directly from a getter (`List<Item> get items => _items;`) allowing callers to mutate private state with `repo.items.clear()`!!'],
          terminology: [{ term: 'Callable Class (call)', definition: 'Dart class implementing a `call(...)` method invocable directly using function syntax `obj(args)`.' }],
          code: 'final class SafeRow {\n  final List<String> _cells;\n  SafeRow(List<String> src) : _cells = List.unmodifiable(src);\n  String? operator [](int i) => (i >= 0 && i < _cells.length) ? _cells[i] : null;\n}\nvoid main() {\n  final row = SafeRow(["a", "b"]);\n  print("${row[1]} | ${row[9]}");\n}',
          expectedOutput: 'b | null',
          lineByLine: [{ line: '(i >= 0 && i < _cells.length) ? _cells[i] : null', explanation: 'Prevents `RangeError` crashes cleanly via bounds-checked nullable subscript!' }],
          exercise: {
            title: 'Callable Clean Architecture UseCase',
            question: 'Create `final class ApplyFee { final int bps; const ApplyFee(this.bps); int call(int cents) => cents + (cents * bps) ~/ 10000; }`. Instantiate `const fee = ApplyFee(250);` (`2.5%`) and invoke directly as function `fee(1000)` printing `1025`.',
            requirements: ['Define callable call(int cents) cleanly inside const ApplyFee class'],
            starterCode: 'final class ApplyFee {\n  final int bps;\n  const ApplyFee(this.bps);\n  // Implement callable int call(int cents)\n}\nvoid main() {\n  const fee = ApplyFee(250);\n  print(fee(1000));\n}',
            hint: 'int call(int cents) => cents + (cents * bps) ~/ 10000;',
            testCases: [{ input: '(none)', expectedOutput: '1025' }],
            solutionCode: 'final class ApplyFee {\n  final int bps;\n  const ApplyFee(this.bps);\n  int call(int cents) => cents + (cents * bps) ~/ 10000;\n}\nvoid main() {\n  const fee = ApplyFee(250);\n  print(fee(1000));\n}',
            solutionExplanation: '250 basis points of 1000 (`(1000 * 250) ~/ 10000 == 25`) adds cleanly invoking `fee(1000)`.'
          },
          mcqs: [
            { q: 'Why does implementing `T call(Args)` inside `class LoginUseCase` let a Flutter caller invoke `loginUseCase(email, pw)` directly?', opts: ['Macro magic', 'Dart treats any class declaring a `.call(...)` method natively as callable like a function cleanly!', 'Mixin needed', 'Dynamic only'], ans: 1, exp: 'Supports clean dependency-injected function objects without losing test interface contracts.' },
            { q: 'What encapsulation hole opens with `final _items = <int>[]; List<int> get items => _items;`?', opts: ['None, getter read-only', 'Callers can execute `obj.items.add(999)` or `.clear()` mutating `_items` silently behind your class’s back—expose `List.unmodifiable(_items)`!', 'Throws compile error', 'Copies slow'], ans: 1, exp: 'Defensive read-only views protect invariants completely.' },
            { q: 'Notice passing `Multiplier(3)` (with `int call(int x)`) directly into `[1, 2, 3].map(...)` in Dart:', opts: ['Compile error', 'Works cleanly because callable objects tear off `.call` implicitly wherever matching `int Function(int)` is expected!', 'Needs static', 'Throws TypeError'], ans: 1, exp: 'Callable instances plug straight into higher-order stdlib functions cleanly!' },
            { q: 'Wait—in `SafeRow(List<String> src) : _cells = List.unmodifiable(src);`, what happens if the caller mutates `src` RIGHT AFTER passing it in?', opts: ['Corrupts SafeRow', 'Safe! `List.unmodifiable` copies elements into an immutable backing list (`UnmodifiableListView` wraps without copying—know the distinction!)!', 'Throws error', 'Freezes caller'], ans: 1, exp: '`List.unmodifiable` clones safely; `UnmodifiableListView` is a zero-copy view over mutable backing list.' },
            { q: 'Distinguish `List.unmodifiable(src)` vs `UnmodifiableListView(src)` carefully:', opts: ['Identical', '`List.unmodifiable` clones defensively (`O(n)`), isolating from caller edits; `UnmodifiableListView` shares live view of `_privateList` (`O(1)`) cleanly!', 'View mutates', 'Unmodifiable mutates'], ans: 1, exp: 'Use `List.unmodifiable(arg)` on constructor inputs; use `UnmodifiableListView(_internal)` on getters!' }
          ]
        },
        {
          id: 'dart-streams-transforms-rxdart',
          title: 'Advanced `Stream`: `StreamController`, `StreamTransformer`, `.asyncExpand` & Backpressure',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['StreamController lifecycle (.add, .addError, await .close())', 'Stream.periodic & Stream.fromIterable / .fromFuture', 'Flattening nested streams via asyncExpand vs switchMap cancellation', 'Preventing unhandled Future drops inside Stream listeners'],
          shortSummary: 'Build custom async event pipelines using `StreamController`, combine sub-streams seamlessly via `.asyncExpand`, and close controllers safely to prevent leaks.',
          whyImportant: 'Forgetting **`await controller.close()`** hangs Dart processes/tests open forever waiting on dangling streams, while calling `controller.add` AFTER `.close()` throws **`StateError: Cannot add event after closing`**!',
          realWorldUse: 'Real-time search debouncers, BLE/IoT packet parsers via `StreamTransformer`, and reactive repository bridges.',
          explanation: [
            'Always guard `if (!controller.isClosed) controller.add(val);` in async callbacks arriving after widget/service teardown, and `await controller.close()` in `dispose()`.',
            '**`stream.asyncExpand((item) => subStream(item))`** flattens an event into a sub-stream sequentially cleanly without nesting streams inside streams!'
          ],
          howItWorks: '`Stream.fromIterable([1, 2, 3]).asyncExpand((x) async* { yield x; yield x * 10; })` emits `[1, 10, 2, 20, 3, 30]` in strict deterministic order!',
          syntax: 'if (!ctrl.isClosed) ctrl.add(event);\nawait ctrl.close();',
          keyRules: ['Check `if (!ctrl.isClosed)` before calling `ctrl.add(...)` inside delayed timers/callbacks.', 'Await `ctrl.close()` cleanly during service/state disposal.', 'Never allocate an unclosed `StreamController` inside stateless `build()` UI methods!'],
          commonMistakes: ['Calling `controller.add(...)` after a user closed the page (`Bad state: Cannot add new events after calling close`).'],
          terminology: [{ term: 'asyncExpand', definition: 'Stream flatMap sequentially exhausting each generated inner `Stream<R>` before consuming the next upstream event.' }],
          code: 'Future<void> main() async {\n  final out = await Stream.fromIterable([1, 2])\n      .asyncExpand((x) async* { yield x; yield x * 10; })\n      .toList();\n  print(out.join(","));\n}',
          expectedOutput: '1,10,2,20',
          lineByLine: [{ line: '.asyncExpand((x) async* { yield x; yield x * 10; })', explanation: 'Flattens per-item generated `Stream<int>` cleanly into one unified ordered stream.' }],
          exercise: {
            title: 'Guarded `StreamController` Pipeline & Safe Close',
            question: 'Create `final ctrl = StreamController<int>();`, emit `ctrl.add(10); ctrl.add(20);`, await `ctrl.close()`, sum items from `ctrl.stream.fold<int>(0, (a, b) => a + b)`, and print `30`. (Wait: initiate `fold` BEFORE `close()` or read broadcast/single sub cleanly: await `(ctrl.stream.fold(0, (a, b) => a + b))` while adding and closing!).',
            requirements: ['Import dart:async, safely add events, close controller, and await fold total'],
            starterCode: 'import "dart:async";\nFuture<void> main() async {\n  final ctrl = StreamController<int>();\n  final totalFut = ctrl.stream.fold<int>(0, (a, b) => a + b);\n  // Add 10 and 20, close ctrl cleanly, await totalFut & print\n}',
            hint: 'ctrl.add(10); ctrl.add(20); await ctrl.close(); print(await totalFut);',
            testCases: [{ input: '(none)', expectedOutput: '30' }],
            solutionCode: 'import "dart:async";\nFuture<void> main() async {\n  final ctrl = StreamController<int>();\n  final totalFut = ctrl.stream.fold<int>(0, (a, b) => a + b);\n  ctrl.add(10);\n  ctrl.add(20);\n  await ctrl.close();\n  print(await totalFut);\n}',
            solutionExplanation: 'Closing `ctrl` emits stream-done cleanly allowing `totalFut` to resolve immediately to `30`.'
          },
          mcqs: [
            { q: 'What runtime crash occurs when an async HTTP response arrives late and calls `ctrl.add(data)` right AFTER `dispose()` called `ctrl.close()`?', opts: ['No-op', 'Throws `StateError: Cannot add new events after calling close`—always guard `if (!ctrl.isClosed)` first!', 'Reopens stream', 'Drops silently'], ans: 1, exp: 'Check `!ctrl.isClosed` before pushing delayed async results.' },
            { q: 'What causes a `dart test` suite or CLI script to hang indefinitely at exit after finishing work?', opts: ['Final variable', 'An unclosed active `StreamController` or active `Timer` still keeping the Event Loop alive!', 'Const constructor', 'Empty list'], ans: 1, exp: 'Tear down timers and close `StreamController`s cleanly in cleanup/dispose hooks.' },
            { q: 'Which `Stream` helper pairs cleanly with search-box typing: wait for `await` of inner `Stream`, ignoring nothing—sequentially?', opts: ['map', '`asyncExpand` (`asyncMap` for 1 Future per item; `asyncExpand` for 0..N streamed values per item!)', 'where', 'take'], ans: 1, exp: 'Remember for cancelling outdated previous searches on fast typing (`switchMap`), use `stream_transform` / `RxDart`!' },
            { q: 'Compare `StreamController(sync: false)` (default) vs `sync: true`: why does Effective Dart strongly warn against `sync: true`?', opts: ['Slow RAM', 'Synchronous dispatch fires listener callbacks immediately mid-call stack breaking async event invariants and causing re-entrancy bugs!', 'Only Web', 'No error method'], ans: 1, exp: 'Always keep default asynchronous delivery (`sync: false`) unless implementing thin low-level wrapper streams.' },
            { q: 'How does `Stream.fromFuture(fut)` help cleanly wrap one async call inside Flutter `StreamBuilder`?', opts: ['Re-runs endlessly', 'Emits that single Future’s value/error cleanly as a 1-event Stream and closes automatically!', 'Broadcasts forever', 'Isolate spawn'], ans: 1, exp: 'Handy adapter for unifying Future and Stream pipelines cleanly.' }
          ]
        },
        {
          id: 'dart-isolates-ports-bidirectional',
          title: 'Multi-Message Isolates (`SendPort` / `ReceivePort`), Worker Pools & `Isolate.exit`',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['ReceivePort & SendPort actor channel basics', 'Long-lived worker Isolate (stream/batch jobs cleanly without respawn overhead)', 'Isolate.exit O(1) ownership handoff inside workers', 'Close ReceivePort cleanly to avoid hanging Isolate!'],
          shortSummary: 'Build persistent background worker Isolates using `ReceivePort`/`SendPort` channels for repeated batch processing, and exit cleanly freeing ports with `port.close()`.',
          whyImportant: 'Notice `Isolate.run` spawns fresh setup per call—when streaming 1,000 image thumbnails or audio chunks continuously, a **long-lived Isolate + `SendPort`** amortizes startup cost cleanly to zero!',
          realWorldUse: 'Real-time local DB encryption workers (SQLite FFI background worker), video/audio frame decoders, and Dart CLI server workers.',
          explanation: [
            '**`ReceivePort`** opens a message mailbox (`ReceivePort` implements `Stream`); pass its **`receivePort.sendPort`** safely to `Isolate.spawn(worker, sendPort)`!',
            'Inside the spawned worker, transfer large final results zero-copy via **`Isolate.exit(replyPort, bigResult)`** (note: closes/exits worker instantly transferring ownership in O(1) without cloning megabytes of bytes!).'
          ],
          howItWorks: 'ALWAYS call `receivePort.close()` once done receiving expected worker replies so the main Isolate shuts down cleanly rather than lingering open!',
          syntax: 'final rp = ReceivePort();\nawait Isolate.spawn((SendPort sp) => Isolate.exit(sp, "done"), rp.sendPort);\nprint(await rp.first);',
          keyRules: ['ALWAYS close `ReceivePort` cleanly (`rp.close()`, or `await rp.first` closes automatically!).', 'Only send simple primitives, typed `Uint8List`, immutable Records, or plain DTOs across `SendPort` cleanly.', 'Use `Isolate.run` for single-shot tasks; use persistent `Isolate.spawn` + ports ONLY when amortizing heavy startup across many jobs.'],
          commonMistakes: ['Leaving an unused `ReceivePort` open preventing Dart CLI/unit tests from ever exiting cleanly!', 'Trying to pass a live HTTP `Socket`, `File` handle, or Flutter `BuildContext` over a `SendPort` (`Invalid argument` crash!).'],
          terminology: [{ term: 'Isolate.exit(port, result)', definition: 'Sends the final result in O(1) pointer handoff without copying while shutting down the worker isolate simultaneously.' }],
          code: 'import "dart:isolate";\nvoid worker(SendPort reply) {\n  var sum = 0; for (var i = 1; i <= 5; i++) sum += i;\n  Isolate.exit(reply, sum);\n}\nFuture<void> main() async {\n  final rp = ReceivePort();\n  await Isolate.spawn(worker, rp.sendPort);\n  print("ISO:${await rp.first}");\n}',
          expectedOutput: 'ISO:15',
          lineByLine: [{ line: 'await rp.first', explanation: 'Reads the single message and automatically closes `ReceivePort` cleanly!' }],
          exercise: {
            title: 'Zero-Copy Worker Isolate `Isolate.exit` Sum',
            question: 'Spawn worker `Isolate.spawn` computing sum of `[10, 20, 30]` cleanly, exiting with `Isolate.exit(sp, sum)`. Await `rp.first` inside `main` and print `"SUM:$ans"` -> `"SUM:60"`.',
            requirements: ['Use Isolate.spawn, ReceivePort, SendPort, and Isolate.exit'],
            starterCode: 'import "dart:isolate";\nvoid calc(SendPort sp) {\n  // Compute sum of [10, 20, 30] and Isolate.exit(sp, sum)\n}\nFuture<void> main() async {\n  final rp = ReceivePort();\n  await Isolate.spawn(calc, rp.sendPort);\n  print("SUM:${await rp.first}");\n}',
            hint: 'final sum = [10, 20, 30].fold<int>(0, (a, b) => a + b);\nIsolate.exit(sp, sum);',
            testCases: [{ input: '(none)', expectedOutput: 'SUM:60' }],
            solutionCode: 'import "dart:isolate";\nvoid calc(SendPort sp) {\n  final sum = [10, 20, 30].fold<int>(0, (a, b) => a + b);\n  Isolate.exit(sp, sum);\n}\nFuture<void> main() async {\n  final rp = ReceivePort();\n  await Isolate.spawn(calc, rp.sendPort);\n  print("SUM:${await rp.first}");\n}',
            solutionExplanation: '`rp.first` pulls the result and terminates the `ReceivePort` listener so main exits cleanly.'
          },
          mcqs: [
            { q: 'Why does `Isolate.exit(replyPort, hugeBytes)` run near-instantaneously in `O(1)` vs `replyPort.send(hugeBytes)` in long-lived workers?', opts: ['Compresses RAM', 'Terminates the worker isolate and transfers direct ownership of `hugeBytes` heap without copying bytes!', 'Writes to disk', 'Skips serialization'], ans: 1, exp: '`Isolate.exit` powers `Isolate.run` under the hood cleanly!' },
            { q: 'Notice calling `await receivePort.first`: what important cleanup does `.first` handle automatically vs `.listen(...)`?', opts: ['Restarts isolate', 'Cancels the `ReceivePort` subscription cleanly after reading the first item so the process can exit cleanly!', 'Buffers forever', 'Kills OS process'], ans: 1, exp: 'For multi-message streams, manually call `rp.close()` in teardown cleanly.' },
            { q: 'When should you build a persistent `Isolate.spawn` worker loop instead of repeated `Isolate.run` calls?', opts: ['Always', 'When initializing an expensive DB/Wasm/model state OR running thousands of tiny micro-jobs cleanly without repeated spawn overhead!', 'Single JSON parse', 'UI animation'], ans: 1, exp: 'Persistent workers keep warm caches across repeated requests.' },
            { q: 'Wait—can `TransferableTypedData.fromList([uint8Bytes])` move raw binary frames between live running Isolates cleanly without copying?', opts: ['No, always clones', 'Yes! Transfers materialized `ByteBuffer` ownership cleanly in `O(1)` across active long-lived Isolates!', 'Web only', 'Requires FFI'], ans: 1, exp: 'Great for live camera/audio frame streaming workers cleanly!' },
            { q: 'What happens if a spawned `Isolate` throws an uncaught error WITHOUT passing `onError: errPort.sendPort`?', opts: ['Reaches parent `try/catch` around `Isolate.spawn`', 'Logs unhandled isolate error inside the worker without triggering caller `try/catch`—ALWAYS pass `onError` or catch cleanly inside the worker (or use `Isolate.run` which forwards errors automatically!)', 'Stops main isolate', 'Ignored'], ans: 1, exp: '`Isolate.run` automatically forwards worker errors cleanly right into your `await` `try/catch`!' }
          ]
        },
        {
          id: 'dart-collections-queue-splaytree',
          title: 'Ordered Maps (`SplayTreeMap`), `Queue`, `MapEquality` & Sorting Comparators',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['SplayTreeMap / SplayTreeSet auto-sorted O(log n) collections', 'Queue double-ended O(1) push/pop (BFS!)', 'Dart List equality trap: [1, 2] == [1, 2] is FALSE!!', 'Safe compareTo comparators & Iterable.indexed (Dart 3)'],
          shortSummary: 'Choose `SplayTreeMap` for auto-sorted keys, `Queue` for O(1) deques, iterate `(index, val)` cleanly via Dart 3 `.indexed`, and avoid the `[1, 2] == [1, 2]` false List equality trap!',
          whyImportant: 'TOP DART GOTCHA: **`[1, 2] == [1, 2]` evaluates `FALSE`!!** Standard `List`, `Set`, and `Map` use **reference identity `==`**, unlike Python/Records! Always use element-wise checks (`Iterable.every` / `collection` `ListEquality`) or **Dart 3 Records**!',
          realWorldUse: 'Riverpod/BLoC state change detection (`shouldRebuild`), sorted priority/range trees (`SplayTreeSet`), and `.indexed` Flutter list rendering.',
          explanation: [
            '**`SplayTreeMap` / `SplayTreeSet`** (`dart:collection`) keep entries automatically sorted at **`O(log n)`** (supporting `.firstKeyAfter(k)` / `.lastKeyBefore(k)` cleanly!).',
            'Dart 3 **`.indexed`** (`for (final (i, item) in items.indexed)`) unpacks index + value cleanly with zero `asMap().entries` hacks!'
          ],
          howItWorks: 'Notice two separate `List`s `[1, 2] == [1, 2]` compare **object references (`false`)**, breaking Flutter `didUpdateWidget`/`Bloc` equality checks unless values compare element-by-element or use `const`!',
          syntax: 'for (final (idx, name) in names.indexed) { ... }\nfinal tree = SplayTreeSet<int>();',
          keyRules: ['Use `SplayTreeMap`/`SplayTreeSet` whenever keys must stay dynamically sorted with fast insertion.', 'NEVER write `listA == listB` expecting deep element equality (`[1] == [1]` is `false`!).', 'Use Dart 3 `.indexed` cleanly over legacy `.asMap().entries`!'],
          commonMistakes: ['Writing `if (oldItems == newItems) return;` inside a Flutter Store/Cubit emitting new `[...items]` lists (ALWAYS returns `false` triggering needless full UI redraws!).'],
          terminology: [{ term: 'Iterable.indexed (Dart 3)', definition: 'Yields `(int index, T element)` Record pairs cleanly inside `for-in` loops without extra allocations.' }],
          code: 'import "dart:collection";\nvoid main() {\n  final sorted = SplayTreeSet<int>()..addAll([30, 10, 20, 10]);\n  final tagged = [for (final (i, v) in sorted.indexed) "$i:$v"];\n  print("${tagged.join(" ")} listEq=${[1] == [1]}");\n}',
          expectedOutput: '0:10 1:20 2:30 listEq=false',
          lineByLine: [{ line: 'SplayTreeSet<int>()..addAll([30, 10, 20, 10])', explanation: 'Deduplicates AND maintains ascending sorted order automatically in O(log n)!' }],
          exercise: {
            title: 'Auto-Sorted `SplayTreeMap` & Dart 3 `.indexed` Reporter',
            question: 'Insert `{"z": 3, "a": 1, "m": 2}` into `SplayTreeMap<String, int>()`, loop `(i, k)` over `.keys.indexed` building `"$i:${k}=${map[k]}"`, join with `" "`, and print `"0:a=1 1:m=2 2:z=3"`.',
            requirements: ['Use SplayTreeMap and Dart 3 .indexed cleanly'],
            starterCode: 'import "dart:collection";\nvoid main() {\n  final m = SplayTreeMap<String, int>()..addAll({"z": 3, "a": 1, "m": 2});\n  // Format "$i:$k=${m[k]}" via m.keys.indexed\n  print("");\n}',
            hint: 'print([for (final (i, k) in m.keys.indexed) "$i:$k=${m[k]}"].join(" "));',
            testCases: [{ input: '(none)', expectedOutput: '0:a=1 1:m=2 2:z=3' }],
            solutionCode: 'import "dart:collection";\nvoid main() {\n  final m = SplayTreeMap<String, int>()..addAll({"z": 3, "a": 1, "m": 2});\n  print([for (final (i, k) in m.keys.indexed) "$i:$k=${m[k]}"].join(" "));\n}',
            solutionExplanation: '`SplayTreeMap` guarantees alphabetical key iteration cleanly with zero manual `.sort()` calls.'
          },
          mcqs: [
            { q: 'What evaluates `[1, 2, 3] == [1, 2, 3]` in plain Dart (when NOT `const`)?!', opts: ['true', '`false`! Non-const Dart `List` / `Map` / `Set` use reference identity `identical(a, b)` for `==`!', 'TypeError', 'Only ints'], ans: 1, exp: 'Compare items via `ListEquality().equals(a, b)` (package:collection), custom loops, or immutable Records!' },
            { q: 'What replaces ugly `items.asMap().entries.map((e) => ...)` cleanly in Dart 3?', opts: ['items.enumerate()', '`items.indexed` (`for (final (i, v) in items.indexed)`)!', 'items.withIndex()', 'items.pairs()'], ans: 1, exp: '`.indexed` yields `(index, value)` Records cleanly.' },
            { q: 'When should you pick `SplayTreeSet<T>` over `Set<T>` (`LinkedHashSet`)?', opts: ['Smaller object', 'When you need BOTH uniqueness AND continuous sorted order / range boundary lookup (`.firstKeyAfter`)!', 'Faster O(1) lookup', 'Thread safety'], ans: 1, exp: '`LinkedHashSet` preserves insertion order in `O(1)`; `SplayTreeSet` keeps sorted order in `O(log n)`.' },
            { q: 'Wait—in `list.sort((a, b) => a.score - b.score)`, what subtle danger hits large integers or floats vs `a.score.compareTo(b.score)`?', opts: ['No danger', 'Float `0.4 - 0.1 == 0.3` truncates to `0` if `.toInt()` is added, AND integer subtraction can overflow—ALWAYS write `a.score.compareTo(b.score)`!', 'Slow GC', 'Only Dart 2'], ans: 1, exp: '`.compareTo(...)` handles `int`, `double`, `String`, and `DateTime` safely!' },
            { q: 'Note `Iterable` vs `List`: does `myList.reversed` modify `myList` in place or clone a List immediately?', opts: ['Modifies in place', 'Returns a lazy `O(1)` reverse `Iterable` view! Call `.toList()` ONLY if an indexed `List` copy is needed!', 'Allocates List', 'Throws error'], ans: 1, exp: 'Great zero-copy backwards loop trick: `for (final x in list.reversed)`!' }
          ]
        },
        {
          id: 'dart-generics-covariance-patterns',
          title: 'Defensive Typing, Dynamic Eliminations (`Object?`), Pattern Exhaustiveness & Casts',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Object? vs dynamic (static type safety vs unchecked calls!)', 'Safe Map<String, Object?> JSON boundaries', 'List.cast<T>() lazy pitfall vs from/whereType<T>()', 'Exhaustive bool/enum/sealed switches'],
          shortSummary: 'Eliminate hidden runtime explosions by typing uncertain values as **`Object?`** instead of `dynamic`, filtering safely with **`.whereType<T>()`**, and replacing `.cast<T>()` traps with validated parsing.',
          whyImportant: 'Notice `dynamic x` disables compiler spellchecking (`x.fooBarBaz()` compiles silently and **crashes at runtime**!)—typing uncertain JSON values as **`Object?`** forces explicit type checks (`if (x is int)`) cleanly at compile time!!',
          realWorldUse: 'Strict `language: { strict-raw-types: true, strict-casts: true }` configs in production Flutter apps.',
          explanation: [
            '**`Object?`** instead of `dynamic`: every `Map<String, Object?>` requires `if (m["age"] is int age)` or `{"age": int age}` before reading methods—eliminating whole classes of hidden JSON crash bugs!',
            '**`.whereType<String>()`** safely filters and narrows heterogeneous dynamic lists (`[1, "a", null, "b"].whereType<String>()`) into `Iterable<String>` cleanly without throwing!'
          ],
          howItWorks: 'Unlike `list.cast<int>()` (a lazy wrapper that fails LATER when read!), `items.whereType<int>()` filters safely in 1 type-safe pass.',
          syntax: 'int readAge(Map<String, Object?> j) => switch (j["age"]) { int n => n, _ => 0 };',
          keyRules: ['Always write `Map<String, Object?>` (not `Map<String, dynamic>`) for untyped JSON maps in strict codebases.', 'Use `.whereType<T>()` cleanly instead of `.where((x) => x is T).cast<T>()`.', 'Enable `strict-casts`, `strict-inference`, and `strict-raw-types` inside `analysis_options.yaml`!'],
          commonMistakes: ['Calling `jsonList.cast<String>()` thinking it validates elements immediately (`cast` does ZERO checking until an element is later accessed inside UI rendering!!).', 'Allowing implicit `dynamic` inference on empty `var x;` variables uninitialized across lines!'],
          terminology: [{ term: 'Object? vs dynamic', definition: '`Object?` allows any value safely by forcing type tests (`is T`) before calling methods, while `dynamic` silently bypasses compile-time method checking.' }],
          code: 'int sumInts(List<Object?> mixed) => mixed.whereType<int>().fold<int>(0, (a, b) => a + b);\nvoid main() {\n  print(sumInts([10, "skip", null, 25, 3.5]));\n}',
          expectedOutput: '35',
          lineByLine: [{ line: 'mixed.whereType<int>()', explanation: 'Safely extracts strictly `int` items cleanly omitting strings, nulls, and doubles without casting crashes!' }],
          exercise: {
            title: 'Safe `Object?` JSON Extractor & `whereType` Filter',
            question: 'Write `String parseTitle(Map<String, Object?> raw) => switch (raw["title"]) { String s when s.trim().isNotEmpty => s.trim(), _ => "Untitled" };` and filter `["a", 1, "b", null].whereType<String>()`. Print `"${parseTitle({"title": "  Pro "})} ${["a", 1, "b", null].whereType<String>().join(",")}"` -> `"Pro a,b"`.',
            requirements: ['Use Map<String, Object?>, switch pattern, and .whereType<String>()'],
            starterCode: 'String parseTitle(Map<String, Object?> raw) => "Untitled";\nvoid main() {\n  final tags = ["a", 1, "b", null].whereType<String>().join(",");\n  print("${parseTitle({"title": "  Pro "})} $tags");\n}',
            hint: 'String parseTitle(Map<String, Object?> raw) => switch (raw["title"]) {\n  String s when s.trim().isNotEmpty => s.trim(),\n  _ => "Untitled",\n};',
            testCases: [{ input: '(none)', expectedOutput: 'Pro a,b' }],
            solutionCode: 'String parseTitle(Map<String, Object?> raw) => switch (raw["title"]) {\n  String s when s.trim().isNotEmpty => s.trim(),\n  _ => "Untitled",\n};\nvoid main() {\n  final tags = ["a", 1, "b", null].whereType<String>().join(",");\n  print("${parseTitle({"title": "  Pro "})} $tags");\n}',
            solutionExplanation: 'Pattern matching over `Object?` enforces safe explicit boundary narrowing without `dynamic` leaks.'
          },
          mcqs: [
            { q: 'Why do production Flutter `analysis_options.yaml` teams replace `Map<String, dynamic>` with `Map<String, Object?>`?', opts: ['Smaller JSON', '`Object?` forbids calling unchecked typos like `raw["user"].emailz` without explicit pattern/`is` type verification first!', 'AOT faster', 'Supports null'], ans: 1, exp: '`Object?` keeps static compiler safety intact at dirty external boundaries.' },
            { q: 'Compare `[1, "oops"].cast<int>()` vs `[1, "oops"].whereType<int>()`:', opts: ['Both filter out "oops"', '`.cast<int>()` succeeds lazily on creation then CRASHES later on reading `"oops"`, whereas `.whereType<int>()` filters strictly safely!', 'Both crash', 'whereType throws'], ans: 1, exp: 'Never confuse `.cast<T>()` (lazy type wrapper) with filtering `.whereType<T>()`!' },
            { q: 'What happens if you declare `var x; x = "hi"; x.nonExistent();` in Dart without initialization?', opts: ['Compile error', '`var x;` uninitialized defaults to `dynamic`—allowing `x.nonExistent()` to compile cleanly and crash at runtime!!', 'NullError', 'Static String'], ans: 1, exp: 'Always type `String? x;` or enable `strict-inference` so uninitialized `var` flags a warning!' },
            { q: 'Which `analysis_options.yaml` language flags eliminate silent implicit downcasts across large Flutter repos?', opts: ['strict-null', '`strict-casts: true`, `strict-raw-types: true`, `strict-inference: true`', 'no-dynamic', 'const-everywhere'], ans: 1, exp: 'All three tighten Dart’s analyzer to TypeScript-strict quality cleanly.' },
            { q: 'Inside `switch (rawJson) { case {"id": int id, "tags": List<Object?> ts}: ... }`, what happens cleanly if `"id"` is missing or `"123"` string?', opts: ['Crashes TypeError', 'Pattern simply does NOT match and evaluates fallback arm safely!', 'Converts to int', 'Throws KeyError'], ans: 1, exp: 'Map patterns check both key presence AND runtime field types cleanly.' }
          ]
        },
        {
          id: 'dart-zones-error-boundaries',
          title: 'Zones (`runZonedGuarded`), Top-Level Crash Reporting & Async Context',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Advanced',
          estimatedMinutes: 6,
          subtopics: ['runZonedGuarded vs FlutterError.onError / PlatformDispatcher.onError', 'Catching escaped unawaited async exceptions globally', 'Scoped Zone values (Zone.current[#reqId]) cleanly', 'Preventing infinite crash-reporter recursion loops!'],
          shortSummary: 'Capture escaped asynchronous crashes globally with `runZonedGuarded` / `PlatformDispatcher.onError`, attach trace IDs via `Zone` values, and wire Crashlytics cleanly.',
          whyImportant: 'A plain `try { runApp(...); } catch (e)` NEVER catches uncaught async errors inside button taps or timers—wrapping telemetry via **`PlatformDispatcher.instance.onError`** or **`runZonedGuarded`** catches EVERY crash cleanly!',
          realWorldUse: 'Flutter Sentry/Firebase Crashlytics initialization (`main.dart`), HTTP trace/request-ID propagation cleanly in Dart backends.',
          explanation: [
            'In modern Flutter (3.3+), hook **`FlutterError.onError`** (widget/build errors) AND **`PlatformDispatcher.instance.onError`** (async Isolate exceptions!)—for pure Dart CLIs/Servers, wrap with **`runZonedGuarded(..., onError)`**!',
            'Pass trace/request metadata invisibly down nested async calls via **`runZoned(() => handle(), zoneValues: {#reqId: "r-9"})`** read via `Zone.current[#reqId]` cleanly without changing 20 helper signatures!'
          ],
          howItWorks: 'Ensure `runApp` initializes inside the exact same `Zone` as `WidgetsFlutterBinding.ensureInitialized()` (avoid Zone mismatch warnings cleanly!).',
          syntax: 'runZoned(() => print(Zone.current[#reqId]), zoneValues: {#reqId: "r-9"});',
          keyRules: ['Return `true` from `PlatformDispatcher.instance.onError` cleanly once logged so errors mark handled.', 'Remember never to throw inside the global error handler itself (infinite loop!).', 'Read `Zone.current[#key]` using a private `#Symbol` or object token so unrelated packages never overwrite your zone key!'],
          commonMistakes: ['Calling `WidgetsFlutterBinding.ensureInitialized()` OUTSIDE `runZonedGuarded` before calling `runApp(...)` INSIDE `runZonedGuarded` (`Zone mismatch` runtime warning!).'],
          terminology: [{ term: 'runZonedGuarded', definition: 'Creates an execution sandbox intercepting all escaped asynchronous errors thrown anywhere inside its async subtree.' }],
          code: 'import "dart:async";\nFuture<String> traceId() async => "${Zone.current[#reqId] ?? "none"}";\nFuture<void> main() async {\n  final id = await runZoned(traceId, zoneValues: {#reqId: "req_42"});\n  print("TRACE:$id");\n}',
          expectedOutput: 'TRACE:req_42',
          lineByLine: [{ line: 'runZoned(traceId, zoneValues: {#reqId: "req_42"})', explanation: 'Propagates Zone-local trace context cleanly across `async`/`await` hops automatically!' }],
          exercise: {
            title: 'Zone Trace ID Propagation Across Async Gap',
            question: 'Write `Future<String> leaf() async => "id=${Zone.current[#trace]}";` and invoke `await runZoned(leaf, zoneValues: {#trace: "t99"})`, printing `"id=t99"`.',
            requirements: ['Import dart:async and use runZoned zoneValues with #Symbol key cleanly'],
            starterCode: 'import "dart:async";\nFuture<String> leaf() async => "id=${Zone.current[#trace]}";\nFuture<void> main() async {\n  // Run leaf inside runZoned setting #trace: "t99"\n  print("");\n}',
            hint: 'final out = await runZoned(leaf, zoneValues: {#trace: "t99"});\nprint(out);',
            testCases: [{ input: '(none)', expectedOutput: 'id=t99' }],
            solutionCode: 'import "dart:async";\nFuture<String> leaf() async => "id=${Zone.current[#trace]}";\nFuture<void> main() async {\n  final out = await runZoned(leaf, zoneValues: {#trace: "t99"});\n  print(out);\n}',
            solutionExplanation: 'Zones preserve contextual values cleanly across asynchronous callbacks and awaits without prop-drilling.'
          },
          mcqs: [
            { q: 'Why does `try { runApp(App()); } catch (e) { report(e); }` MISS unhandled `Future` crashes inside button callbacks?', opts: ['Flutter blocks try', 'Async callbacks execute later in new Event Loop turns AFTER `main()`’s `try/catch` block already exited!', 'Const widgets', 'Needs async main'], ans: 1, exp: 'Use `PlatformDispatcher.instance.onError` / `runZonedGuarded` for escaped async failures!' },
            { q: 'What Flutter warning triggers if `WidgetsFlutterBinding.ensureInitialized()` executes in the root Zone while `runApp()` runs inside `runZonedGuarded`?', opts: ['Memory warning', '`Zone mismatch`! Initialize binding INSIDE the same Zone as `runApp()` (or prefer `PlatformDispatcher.instance.onError` without extra zone wrapper!)', 'Isolate crash', 'AOT fail'], ans: 1, exp: 'Modern Flutter recommends `FlutterError.onError` + `PlatformDispatcher.instance.onError` directly in root Zone.' },
            { q: 'How do you prevent another pub package’s `zoneValues` from accidentally colliding with your logger’s `#reqId` Zone key?', opts: ['Strings only', 'Use a library-private static `final _key = Object();` identity token instead of public strings/symbols!', 'Const int 1', 'Enum'], ans: 1, exp: 'Private `Object()` tokens are unforgeable outside their defining file!' },
            { q: 'Does `Zone.current` trace value survive cleanly across an `Isolate.run(...)` boundary into another Isolate?', opts: ['Yes, automatic', 'No! Each `Isolate` owns its own root Zone—pass request trace IDs explicitly inside `Isolate.run` messages!', 'Only strings', 'Only errors'], ans: 1, exp: 'Zones are scoped per Isolate Event Loop.' },
            { q: 'Wait—inside `runZonedGuarded(() => body(), (err, st) => log(err, st))`, what happens if `log(err, st)` itself throws?', opts: ['Handled recursively', 'Escapes directly to the parent Zone (never loop cleanly; wrap crash reporters defensively)!', 'Ignored', 'Exits 0'], ans: 1, exp: 'Keep error loggers defensive with fallbacks so telemetry failures don’t cascade.' }
          ]
        },
        {
          id: 'dart-json-validation-dtos',
          title: 'Strict JSON Deserialization, Validation Rules & Clean DTO Conversions',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Validating required/nullable JSON fields cleanly via Dart 3 case maps', 'Avoiding FormatException / TypeError surprises from backend nulls', 'Round-trip toJson / fromJson invariants', 'Handling num -> double safely in Dart JSON!'],
          shortSummary: 'Decode untrusted JSON cleanly using Dart 3 map patterns + `num` safe conversions (`(j["price"] as num).toDouble()`), preventing int-vs-double JSON crashes.',
          whyImportant: 'FAMOUS DART JSON BUG: backend sends **`{"price": 10}`** (whole number `int`) for a field declared **`double price;`**—writing **`j["price"] as double` CRASHES WITH `TypeError`!!** ALWAYS cast **`(j["price"] as num).toDouble()`**!!',
          realWorldUse: 'Mobile REST JSON models, `json_serializable` / `freezed` DTO boundaries, and defensive schema validation.',
          explanation: [
            '**`num` rule for JSON floats**: Dart parses `"10"` strictly as `int` and `"10.5"` as `double` (`int` is NOT a subtype of `double`—both share `num`!). Always write `(v as num).toDouble()`!',
            'Validate JSON structures in one crisp Dart 3 `if (map case {"id": int id, "price": num p})` check rejecting missing or corrupt payloads cleanly.'
          ],
          howItWorks: '`Map` patterns match nested JSON shapes cleanly with `is` checks while throwing zero partial nulls downstream.',
          syntax: 'if (j case {"id": int id, "price": num p}) => Item(id, p.toDouble());',
          keyRules: ['ALWAYS use `num` -> `.toDouble()` when decoding JSON decimal/money prices cleanly (`10` arrives as `int`!).', 'Never cast raw `j["field"] as String` without checking `if (j case {"field": String s})` or safe fallback!', 'Test `fromJson` with BOTH `int` (`10`) and `double` (`10.5`) values for decimal fields.'],
          commonMistakes: ['Writing `j["rating"] as double` crashing immediately whenever an API returns integer `rating: 5` instead of `5.0`!!'],
          terminology: [{ term: 'int vs double JSON Trap', definition: 'In Dart `int` and `double` are sibling subtypes of `num`, so `(json["amt"] as double)` fails on whole JSON numbers like `10`.' }],
          code: 'import "dart:convert";\nString readPrice(String raw) {\n  final d = jsonDecode(raw);\n  if (d case {"sku": String s, "amt": num n}) return "$s:${n.toDouble().toStringAsFixed(2)}";\n  return "INVALID";\n}\nvoid main() {\n  print("${readPrice(\'{"sku":"A","amt":10}\')} | ${readPrice(\'{"sku":"B","amt":4.5}\')}");\n}',
          expectedOutput: 'A:10.00 | B:4.50',
          lineByLine: [{ line: 'if (d case {"sku": String s, "amt": num n})', explanation: 'Matches whole integer `10` AND decimal `4.5` seamlessly cleanly via `num`!' }],
          exercise: {
            title: 'Schema-Safe `num` JSON DTO Parser',
            question: 'Write `String parseItem(String raw)` decoding `jsonDecode(raw)`: if `case {"id": int id, "qty": int q, "cost": num c}` return `"$id:$q:${c.toDouble().toStringAsFixed(1)}"`, else `"BAD"`. Catch `FormatException` too -> `"BAD"`. Test `\'{"id":1,"qty":2,"cost":5}\'` and `\'bad\'`. Print `"1:2:5.0 | BAD"`.',
            requirements: ['Handle FormatException and match num cost cleanly via Dart 3 case map pattern'],
            starterCode: 'import "dart:convert";\nString parseItem(String raw) {\n  try {\n    final d = jsonDecode(raw);\n    // Match {"id": int id, "qty": int q, "cost": num c}\n  } on FormatException {}\n  return "BAD";\n}\nvoid main() {\n  print("${parseItem(\'{"id":1,"qty":2,"cost":5}\')} | ${parseItem("bad")}");\n}',
            hint: 'if (d case {"id": int id, "qty": int q, "cost": num c}) {\n  return "$id:$q:${c.toDouble().toStringAsFixed(1)}";\n}',
            testCases: [{ input: '(none)', expectedOutput: '1:2:5.0 | BAD' }],
            solutionCode: 'import "dart:convert";\nString parseItem(String raw) {\n  try {\n    final d = jsonDecode(raw);\n    if (d case {"id": int id, "qty": int q, "cost": num c}) {\n      return "$id:$q:${c.toDouble().toStringAsFixed(1)}";\n    }\n  } on FormatException {}\n  return "BAD";\n}\nvoid main() {\n  print("${parseItem(\'{"id":1,"qty":2,"cost":5}\')} | ${parseItem("bad")}");\n}',
            solutionExplanation: 'Protects against malformed syntax, missing keys, AND whole-integer `num` payloads smoothly.'
          },
          mcqs: [
            { q: 'Why does `(jsonDecode(\'{"score": 5}\')["score"] as double)` throw `TypeError: type \'int\' is not a subtype of type \'double\'` in Dart?', opts: ['JSON bug', 'Whole numbers parse as `int`; `int` and `double` are sibling subclasses of `num`—always cast `(v as num).toDouble()`!', 'Use parse', 'Missing toString'], ans: 1, exp: 'Every JSON floating-point parser in Dart MUST go through `num`!' },
            { q: 'What happens cleanly if `"items": null` arrives inside `if (d case {"items": List<Object?> xs})`?', opts: ['Crashes NullError', 'Pattern cleanly rejects `null` (`false`) because `null` is not `List<Object?>`!', 'Converts to []', 'Throws FormatException'], ans: 1, exp: 'Map patterns validate non-nullability and types atomically.' },
            { q: 'Why isolate JSON parsing strictly inside `factory DTO.fromJson(...)` rather than passing raw `Map<String, Object?>` across widgets?', opts: ['Shorter UI', 'Catches corrupt server keys in 1 place so downstream widgets & tests enjoy strong checked fields!', 'Required by HTTP', 'Faster JIT'], ans: 1, exp: 'Anti-corruption boundary DTOs keep UI code clean and crash-free.' },
            { q: 'Wait—when encoding custom objects with `jsonEncode(obj)` directly, what method does `dart:convert` look for automatically?', opts: ['toString()', '`Map<String, Object?> toJson()` (if omitted, `jsonEncode` throws `JsonUnsupportedObjectError`!)', 'serialize()', 'encode()'], ans: 1, exp: 'Defining `toJson()` lets `jsonEncode(myList)` serialize lists of custom classes automatically.' },
            { q: 'Notice parsing `{"id": "42"}` (String from odd legacy API) vs `{"id": 42}`: what Dart pattern safely handles string-or-int?', opts: ['int|String', 'Separate `case int n => n` and `case String s => int.tryParse(s)` arms in a switch expression!', 'as int', 'Dynamic cast'], ans: 1, exp: 'Exhaustive switch arms handle legacy schema quirks explicitly and safely.' }
          ]
        },
        {
          id: 'dart-clean-architecture-patterns',
          title: 'Clean Dart Patterns: Result ADTs, Value Objects & Effective Dart Hygiene',
          chapterTitle: 'Chapter 4: Ecosystem, Testing & Best Practices',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Self-validating Value Objects / Extension Types', 'Result<T, E> error-as-value pipelines', 'Effective Dart: avoid positional booleans, avoid late abuse', 'Separating pure Domain logic cleanly from Flutter UI'],
          shortSummary: 'Apply Effective Dart idioms cleanly across mobile and server apps: `sealed` Result error pipelines, self-validating value types, and zero UI/Framework leaks in domain code.',
          whyImportant: 'Pure Dart domain models & use-cases compile directly in **`dart test`** in milliseconds with ZERO Flutter widget test simulator startup overhead!',
          realWorldUse: 'Clean Flutter Feature-First architectures (`domain/`, `data/`, `presentation/`), `fpdart`/custom `sealed class Result`.',
          explanation: [
            '**Keep Domain Pure Dart**: put billing, validation, and state reducers inside pure `.dart` files free of `package:flutter/material.dart` imports so `dart test` runs entire suites in `< 0.5s`!',
            'Avoid cryptic boolean positional calls like `fetchUser(true, false)`—use clear named parameters `fetchUser(forceRefresh: true, includeDeleted: false)`!'
          ],
          howItWorks: '`Result<T>` keeps failure handling explicit in type signatures rather than undocumented runtime exceptions.',
          syntax: 'void load({required bool forceRefresh}) { ... }',
          keyRules: ['Keep business/domain layers pure Dart (zero Flutter UI/BuildContext imports).', 'Replace obscure positional booleans with explicit named arguments (`{bool animated = true}`).', 'Validate domain invariants upfront at Value Object construction (`factory Email.parse`).'],
          commonMistakes: ['Passing `BuildContext` directly into asynchronous repository/API helpers instead of returning clean `Result<T>` values to widgets!'],
          terminology: [{ term: 'Pure-Dart Domain Layer', definition: 'Framework-agnostic business rules testable in milliseconds using pure `dart test` without Flutter engines.' }],
          code: 'final class Email {\n  final String val;\n  Email._(this.val);\n  static Email? tryParse(String raw) {\n    final s = raw.trim().toLowerCase();\n    return s.contains("@") ? Email._(s) : null;\n  }\n}\nvoid main() {\n  print("${Email.tryParse(" Ada@Dev.IO ")?.val} | ${Email.tryParse("bad")}");\n}',
          expectedOutput: 'ada@dev.io | null',
          lineByLine: [{ line: 'static Email? tryParse(String raw)', explanation: 'Normalizes and validates Email cleanly at boundary so invalid emails cannot exist downstream!' }],
          exercise: {
            title: 'Self-Validating Value Object & Pure Result Fold',
            question: 'Write `final class Cents { final int v; const Cents._(this.v); static Cents? tryMake(int n) => n > 0 ? Cents._(n) : null; }`. Format `showCents(Cents? c) => c == null ? "ERR" : "${c.v}c";`. Print `"${showCents(Cents.tryMake(50))} ${showCents(Cents.tryMake(-5))}"` -> `"50c ERR"`.',
            requirements: ['Use private const constructor and static tryMake validator cleanly'],
            starterCode: 'final class Cents {\n  final int v;\n  const Cents._(this.v);\n  static Cents? tryMake(int n) => null;\n}\nString showCents(Cents? c) => c == null ? "ERR" : "${c.v}c";\nvoid main() {\n  print("${showCents(Cents.tryMake(50))} ${showCents(Cents.tryMake(-5))}");\n}',
            hint: 'static Cents? tryMake(int n) => n > 0 ? Cents._(n) : null;',
            testCases: [{ input: '(none)', expectedOutput: '50c ERR' }],
            solutionCode: 'final class Cents {\n  final int v;\n  const Cents._(this.v);\n  static Cents? tryMake(int n) => n > 0 ? Cents._(n) : null;\n}\nString showCents(Cents? c) => c == null ? "ERR" : "${c.v}c";\nvoid main() {\n  print("${showCents(Cents.tryMake(50))} ${showCents(Cents.tryMake(-5))}");\n}',
            solutionExplanation: 'Guarantees no downstream function holding a `Cents` instance ever needs to re-check `> 0`.'
          },
          mcqs: [
            { q: 'Why does Effective Dart forbid positional boolean flags like `draw(ctx, true, false)` cleanly?', opts: ['Slower JIT', 'Call sites become unreadable mysteries—named `{required bool filled, bool cached = false}` is self-documenting!', 'Breaks const', 'Null safety'], ans: 1, exp: 'Named booleans prevent accidental argument order swaps.' },
            { q: 'What huge testing win arrives when domain repositories & BLoCs import ZERO `package:flutter` UI libraries?', opts: ['No pub get needed', 'Tests run via native Dart VM (`dart test`) cleanly in milliseconds without widget tree pumping!', 'Works on iOS 12', 'Auto-serializes JSON'], ans: 1, exp: 'Keep Flutter strictly inside the presentation layer!' },
            { q: 'Why NEVER pass a Flutter `BuildContext` deep into async service/usecase functions?', opts: ['Compiler warning', 'If the user pops the route mid-request, holding stale `BuildContext` causes disposed-context errors and leaks UI trees!', 'Large RAM', 'Blocks Isolates'], ans: 1, exp: 'Return typed results back to the widget and inspect `if (!context.mounted) return;` locally.' },
            { q: 'What does Effective Dart prefer for optional nullable getters vs `Result<T>` on recoverable user failures?', opts: ['Always throw Exception', 'Return nullable `T?` / `sealed Result<T>` for expected validation/not-found failures so normal flow stays fast and explicit!', 'Global flag', 'Use dynamic'], ans: 1, exp: 'Reserve `throw` cleanly for exceptional errors, keeping normal domain rejections typed.' },
            { q: 'What `final` guarantee ensures `Email._(s)` stays valid across the entire app lifecycle?', opts: ['Static check', 'All fields are `final` AND constructor `_` is private, forcing every caller cleanly through `Email.tryParse`!', 'const keyword only', 'sealed class'], ans: 1, exp: 'Parse-don’t-validate turns runtime bugs into compile-time guarantees.' }
          ]
        }
      ]
    },
    {
      id: 'dart-m4-projects',
      title: 'Module 4: Projects, Algorithms & Dart/Flutter Engineering Interview Prep',
      description: 'Senior Dart/Flutter interview prep (Isolates vs Futures, const canonicalization, Sound Null Safety, Sealed ADTs) plus Beginner, Intermediate, and Capstone Dart projects.',
      topics: [
        {
          id: 'dart-interview-prep',
          title: 'Top Dart Interview Questions (Isolates vs Futures, `const`/`final`, Sound Null Safety, `sealed`)',
          chapterTitle: 'Chapter 4: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Event loop async vs Isolate parallel memory', 'final vs const canonicalization', 'List<T> covariance vs Sound Null Safety', 'Dart 3 Records, Extension Types & Sealed ADTs'],
          shortSummary: 'Ace senior Dart & Flutter architecture interviews covering Isolate vs Future execution, `const` widget identity, Reified Generics, and Dart 3 `sealed` / `extension type` safety.',
          whyImportant: 'Senior Flutter/Dart roles evaluate concurrency internals (`async` = UI thread I/O vs `Isolate.run` = parallel worker!) and immutable Dart 3 modeling.',
          realWorldUse: 'Senior Flutter engineer interviews, architecture design reviews, and SDK profiling.',
          explanation: [
            '**Concurrency**: `Future` multiplexes I/O on 1 single-threaded Event Loop; **`Isolate.run`** runs true parallel compute cleanly without shared-memory locks!',
            '**Optimization**: `const` constructors canonicalize compile-time instances so Flutter element reconciliation skips unchanged subtrees in `identical(a, b)` O(1)!'
          ],
          howItWorks: 'Combines Dart 3 Records, Pattern Matching, Extension Types, and `sealed` ADTs for expressive crash-resistant apps.',
          syntax: 'final (res, err) = await (fetchUser(), loadConfig()).wait;',
          keyRules: ['Distinguish `async` I/O concurrency (single Isolate) from CPU parallelism (`Isolate.run`).', 'Explain why `final` protects rebinding while `const` creates canonical deep immutability.', 'Model finite UI/network states cleanly with `sealed class` + exhaustive `switch`.'],
          commonMistakes: ['Claiming `Future` spawns background threads in Dart (`Future` callbacks execute inside the creating Isolate’s Event Loop!).'],
          terminology: [{ term: 'Canonical Constant', definition: 'Single shared read-only compile-time instance reused identically across all matching `const` expressions.' }],
          code: 'String dartFact(String k) => switch (k) {\n  "cpu" => "Isolate.run",\n  "adt" => "sealed class",\n  _ => "const"\n};\nvoid main() {\n  print("${dartFact("cpu")} | ${dartFact("adt")} | ${dartFact("x")}");\n}',
          expectedOutput: 'Isolate.run | sealed class | const',
          lineByLine: [{ line: 'switch (k) { ... }', explanation: 'Uses Dart 3 exhaustive switch expression cleanly with zero `break` clutter.' }],
          exercise: {
            title: 'Dart 3 Feature Selector',
            question: 'Write `String pickFeature(String need)` switching on `need`: `"multi_return" => "Record"`, `"closed_hierarchy" => "sealed"`, `"zero_cost_id" => "extension type"`, `_ => "final"`. Print outputs for `"multi_return"`, `"closed_hierarchy"`, `"zero_cost_id"` space-separated.',
            requirements: ['Use Dart 3 switch expression cleanly'],
            starterCode: 'String pickFeature(String need) => "final";\nvoid main() {\n  print("${pickFeature("multi_return")} ${pickFeature("closed_hierarchy")} ${pickFeature("zero_cost_id")}");\n}',
            hint: 'String pickFeature(String need) => switch (need) {\n  "multi_return" => "Record",\n  "closed_hierarchy" => "sealed",\n  "zero_cost_id" => "extension type",\n  _ => "final",\n};',
            testCases: [{ input: '(none)', expectedOutput: 'Record sealed extension type' }],
            solutionCode: 'String pickFeature(String need) => switch (need) {\n  "multi_return" => "Record",\n  "closed_hierarchy" => "sealed",\n  "zero_cost_id" => "extension type",\n  _ => "final",\n};\nvoid main() {\n  print("${pickFeature("multi_return")} ${pickFeature("closed_hierarchy")} ${pickFeature("zero_cost_id")}");\n}',
            solutionExplanation: 'Maps each architectural design requirement straight to its purpose-built Dart 3 construct.'
          },
          mcqs: [
            { q: 'In Flutter, does calling `async` on a slow Fibonacci `fib(44)` prevent UI frame drops?', opts: ['Yes, moves off main thread', 'No! Synchronous code inside `async` still executes on the UI Isolate—use `Isolate.run` (`compute`) for CPU work!', 'Only in release', 'Web skips it'], ans: 1, exp: 'Use `Isolate.run` for heavy compute; use `async`/`await` for network/disk I/O.' },
            { q: 'Why do identical `const SizedBox(height: 8)` calls return `true` for `identical(a, b)`?', opts: ['Small integer cache', 'Compile-time `const` expressions are canonicalized once cleanly into static memory!', 'Dart VM GC pass', 'Flutter BuildContext'], ans: 1, exp: 'Canonical constants reduce both heap allocation AND rebuild diff work.' },
            { q: 'Which Dart 3.3 feature distinguishes `Meter` from `Second` purely at compile time with ZERO wrapper object allocation?', opts: ['typedef', '`extension type Meter(double v)`', 'sealed class', 'mixin'], ans: 1, exp: 'Extension types vanish at runtime cleanly keeping strong static guarantees.' },
            { q: 'If `List<String> ls = ["a"];`, does `ls.isEmpty` work cleanly in O(1)?', opts: ['O(n)', 'Yes, `.isEmpty` runs O(1) safely cleanly for lists and iterables without computing full `.length`!', 'O(log n)', 'Nullable'], ans: 1, exp: 'Prefer `.isEmpty` / `.isNotEmpty` especially on lazy Iterables.' },
            { q: 'Wait—why can’t `String` fields inside a class be flow-promoted cleanly after `if (obj.s != null)` unless private & final?', opts: ['Bug in analyzer', 'Subclasses or mocked getters could return a non-null once and `null` on the second read—Dart 3.2 promotes `private final` fields safely!', 'Always dynamic', 'Const restriction'], ans: 1, exp: 'Copy public nullable fields into `final local = obj.s;` (or upgrade to `private final`!).' }
          ]
        },
        {
          id: 'dart-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Expense Aggregator (`Record` + `Map.update`)',
          chapterTitle: 'Chapter 4: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['Record tuples (cat, cents)', 'Safe Map.update aggregation without null !', 'Sorted key determinism', 'Zero-padded padLeft(2, "0") formatting'],
          shortSummary: 'Build a floating-point-free Expense Reporter using typed Dart 3 Records `(String cat, int cents)`, `Map.update`, sorted keys, and `.padLeft(2, "0")` formatting.',
          whyImportant: 'Eliminates rounding bugs (`0.1 + 0.2`) and verbose `containsKey` checks using clean Dart 3 Records & Map helpers.',
          realWorldUse: 'Flutter budgeting trackers, receipt summaries, and backend billing calculators.',
          explanation: [
            'Destructure tuple lists cleanly (`for (final (cat, cents) in rows)`), sum into `Map<String, int>` via `totals.update(cat, (v) => v + cents, ifAbsent: () => cents)`.',
            'Sort keys via `(totals.keys.toList()..sort())` and format integer dollars + `%02d` cents using `(c % 100).toString().padLeft(2, "0")`!'
          ],
          howItWorks: 'Cascade `(totals.keys.toList()..sort())` clones keys into a sortable `List<String>` and returns that sorted list directly cleanly.',
          syntax: 'totals.update(k, (v) => v + c, ifAbsent: () => c);',
          keyRules: ['Store financial amounts cleanly as integer cents `int`, never `double`.', 'Sort output keys before printing so reports remain deterministic.', 'Cascade `..sort()` only on owned copied lists, never unmodifiable views.'],
          commonMistakes: ['Using `map[k]! += c` throwing Null check errors on first occurrence instead of `update(..., ifAbsent:)`!'],
          terminology: [{ term: 'Sorted Key Cascade', definition: 'Copying keys into a mutable list (`keys.toList()..sort()`) cleanly in one inline Dart expression.' }],
          code: 'void main() {\n  const rows = [("api", 405), ("dev", 1505), ("dev", 495)];\n  final totals = <String, int>{};\n  for (final (k, c) in rows) {\n    totals.update(k, (v) => v + c, ifAbsent: () => c);\n  }\n  for (final k in totals.keys.toList()..sort()) {\n    final v = totals[k]!;\n    print("$k=\\$${v ~/ 100}.${(v % 100).toString().padLeft(2, "0")}");\n  }\n}',
          expectedOutput: 'api=$4.05\ndev=$20.00',
          lineByLine: [{ line: 'for (final k in totals.keys.toList()..sort())', explanation: 'Cascade sorts copied keys cleanly without extra temporary statements.' }],
          exercise: {
            title: 'Zero-Padded Budget Summary Builder',
            question: 'Aggregate `const rows = [("b", 50), ("a", 125), ("b", 75)];` into `Map<String, int>`, sort keys, format each as `"$k:\\$${v ~/ 100}.${(v % 100).toString().padLeft(2, "0")}"`, join with `,`, and print `"a:$1.25,b:$1.25"`.',
            requirements: ['Use Map.update, integer ~/ division, and padLeft(2, "0")'],
            starterCode: 'void main() {\n  const rows = [("b", 50), ("a", 125), ("b", 75)];\n  final m = <String, int>{};\n  // Aggregate, sort keys, format & join with comma\n  print("");\n}',
            hint: 'for (final (k, c) in rows) { m.update(k, (v) => v + c, ifAbsent: () => c); }\nfinal keys = m.keys.toList()..sort();\nprint(keys.map((k) { final v = m[k]!; return "$k:\\$${v ~/ 100}.${(v % 100).toString().padLeft(2, "0")}"; }).join(","));',
            testCases: [{ input: '(none)', expectedOutput: 'a:$1.25,b:$1.25' }],
            solutionCode: 'void main() {\n  const rows = [("b", 50), ("a", 125), ("b", 75)];\n  final m = <String, int>{};\n  for (final (k, c) in rows) {\n    m.update(k, (v) => v + c, ifAbsent: () => c);\n  }\n  final keys = m.keys.toList()..sort();\n  print(keys.map((k) {\n    final v = m[k]!;\n    return "$k:\\$${v ~/ 100}.${(v % 100).toString().padLeft(2, "0")}";\n  }).join(","));\n}',
            solutionExplanation: 'Combines Dart 3 Records, safe `update`, truncating `~/`, and zero-padding cleanly.'
          },
          mcqs: [
            { q: 'Why does `(totals.keys.toList()..sort())` work as an expression returning the sorted list, whereas `(totals.keys.toList().sort())` fails to compile?!', opts: ['Keys aren’t String', '`List.sort()` returns `void`! Cascade `..sort()` returns original receiver `List<String>` instead!', 'Immutable list', 'Needs dynamic'], ans: 1, exp: 'Classic cascade superpower cleanly fixing `void` mutators!' },
            { q: 'How do you write literal dollar sign `$` followed by interpolated `$v` inside a Dart string `"$4.05"`?', opts: ['$$v', 'Escape literal `\\$` (`"\\$${v ~/ 100}"`) so Dart prints `$` before evaluating `${...}`!', '$$', 'r"$v"'], ans: 1, exp: '`\\$` prints literal currency symbol cleanly.' },
            { q: 'Why compute `v ~/ 100` instead of `(v / 100).toInt()`?', opts: ['No difference', '`~/` performs direct integer division cleanly avoiding floating-point conversion completely!', 'Avoids 0 division', 'Slower'], ans: 1, exp: '`~/` guarantees pure integer quotient math.' },
            { q: 'What happens to cents `5` if `.padLeft(2, "0")` is omitted when formatting `$4.05`?', opts: ['Prints $4.05', 'Prints `$4.5` losing the tens-place zero!', 'Crash', 'Prints $4.50'], ans: 1, exp: '`.padLeft(2, "0")` ensures exact two-digit decimal pennies.' },
            { q: 'Why choose integer cents (`int`) over `double` (`0.1 + 0.2`) for ledger balances?', opts: ['Faster disk', 'IEEE-754 binary floats cannot represent `0.1` cleanly (`0.1 + 0.2 == 0.30000000000000004`), whereas `int` cents are exact!', 'Smaller JSON', 'AOT requirement'], ans: 1, exp: 'Financial systems track smallest currency units cleanly as integers.' }
          ]
        },
        {
          id: 'dart-project-intermediate',
          title: 'Project 2 (Intermediate): Sealed-Class Order State Machine & Exhaustive Reducer',
          chapterTitle: 'Chapter 4: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['sealed class State & sealed class Event ADTs', 'Exhaustive tuple switch ((state, event))', 'When guards validating positive invariants', 'Pure Flutter BLoC / Riverpod reducer readiness'],
          shortSummary: 'Build a compiler-checked Order State Machine using Dart 3 `sealed` state + event classes and exhaustive tuple `(state, event)` switching with `when` guards.',
          whyImportant: 'Directly mirrors how production Flutter BLoC / MVI / Riverpod state transitions stay 100% deterministic and impossible-state-free.',
          realWorldUse: 'Checkout workflows, multi-step onboarding wizards, and offline sync queues in Flutter apps.',
          explanation: [
            'Model states cleanly via `sealed class OrdState`: `Draft`, `Paid(int amt)`, and `Shipped(String code)` so no invalid mixed boolean flags exist!',
            'Write pure **`OrdState reduce(OrdState s, OrdEv e)`** switching cleanly on `(s, e)` with `(Draft(), Pay(:final amt)) when amt > 0 => Paid(amt)`!'
          ],
          howItWorks: 'Adding any new state subtype later immediately flags every switch needing an arm at compile time!',
          syntax: 'OrdState reduce(OrdState s, OrdEv e) => switch ((s, e)) { ... };',
          keyRules: ['Keep reducers pure (`(state, event) => nextState`) with zero async I/O inside.', 'Guard monetary amounts (`when amt > 0`) inside transition patterns.', 'Test invalid transitions (`Draft + Ship`) verifying state remains unchanged cleanly.'],
          commonMistakes: ['Putting `http.post(...)` inside a pure state reducer instead of dispatching side-effects afterward.'],
          terminology: [{ term: 'Exhaustive Sealed Tuple Match', definition: 'Switching on `(SealedA, SealedB)` proving at compile time every valid transition and rejection case is accounted for.' }],
          code: 'sealed class S {}\nfinal class Draft extends S {}\nfinal class Paid extends S { final int a; Paid(this.a); }\nfinal class Ship extends S { final String c; Ship(this.c); }\nsealed class E {}\nfinal class EvPay extends E { final int a; EvPay(this.a); }\nfinal class EvShip extends E { final String c; EvShip(this.c); }\nS step(S s, E e) => switch ((s, e)) {\n  (Draft(), EvPay(:final a)) when a > 0 => Paid(a),\n  (Paid(), EvShip(:final c)) => Ship(c),\n  _ => s,\n};\nString show(S s) => switch (s) { Draft() => "draft", Paid(:final a) => "paid:$a", Ship(:final c) => "ship:$c" };\nvoid main() {\n  print("${show(step(step(Draft(), EvPay(500)), EvShip("T9")))} | ${show(step(Draft(), EvShip("X")))}");\n}',
          expectedOutput: 'ship:T9 | draft',
          lineByLine: [{ line: '(Draft(), EvPay(:final a)) when a > 0 => Paid(a)', explanation: 'Exhaustively guards BOTH current state AND event payload cleanly in one arm!' }],
          exercise: {
            title: 'Sealed Tuple Reducer with Positive-Amount Guard',
            question: 'Extend `step(S s, E e)`: also reject `EvPay(0)` from `Draft` leaving it `Draft` cleanly (via `when a > 0`). Print `show(step(Draft(), EvPay(0)))` + `" "` + `show(step(Draft(), EvPay(250)))` -> `"draft paid:250"`.',
            requirements: ['Use sealed classes and tuple switch with when a > 0'],
            starterCode: 'sealed class S {}\nfinal class Draft extends S {}\nfinal class Paid extends S { final int a; Paid(this.a); }\nsealed class E {}\nfinal class EvPay extends E { final int a; EvPay(this.a); }\nS step(S s, E e) => switch ((s, e)) {\n  // Require EvPay a > 0 from Draft\n  _ => s,\n};\nString show(S s) => switch (s) { Draft() => "draft", Paid(:final a) => "paid:$a" };\nvoid main() {\n  print("${show(step(Draft(), EvPay(0)))} ${show(step(Draft(), EvPay(250)))}");\n}',
            hint: '(Draft(), EvPay(:final a)) when a > 0 => Paid(a),',
            testCases: [{ input: '(none)', expectedOutput: 'draft paid:250' }],
            solutionCode: 'sealed class S {}\nfinal class Draft extends S {}\nfinal class Paid extends S { final int a; Paid(this.a); }\nsealed class E {}\nfinal class EvPay extends E { final int a; EvPay(this.a); }\nS step(S s, E e) => switch ((s, e)) {\n  (Draft(), EvPay(:final a)) when a > 0 => Paid(a),\n  _ => s,\n};\nString show(S s) => switch (s) { Draft() => "draft", Paid(:final a) => "paid:$a" };\nvoid main() {\n  print("${show(step(Draft(), EvPay(0)))} ${show(step(Draft(), EvPay(250)))}");\n}',
            solutionExplanation: '`EvPay(0)` fails `when a > 0` cleanly falling back to immutable `Draft()`.'
          },
          mcqs: [
            { q: 'Why does `switch (s)` in `show(S s)` compile WITHOUT needing a `_ => ...` default arm?', opts: ['Dynamic dispatch', '`S` is a `sealed class`, so Dart 3 statically verifies all 3 subtypes (`Draft`, `Paid`, `Ship`) are covered!', 'Strings auto-match', 'Only 2 subtypes'], ans: 1, exp: 'Adding a `Cancelled` subclass immediately produces a compiler reminder across every switch.' },
            { q: 'Notice `(Paid(), EvShip(:final c))` in `step(s, e)`: why leave `final class Paid` fields immutable (`final`)?', opts: ['Shorter word', 'Makes state snapshots safe to reuse across Flutter Riverpod/BLoC rebuild comparisons without accidental aliasing!', 'Required by Dart', 'Saves int'], ans: 1, exp: 'Immutable states guarantee predictable UI redraws.' },
            { q: 'Why place business transition validation (`when a > 0`, block `Draft -> Ship`) inside `step` rather than UI buttons alone?', opts: ['Smaller widgets', 'Deeplinks, double-taps, or queued retries can still fire events bypassing UI button states!', 'Faster AOT', 'No BLoC needed'], ans: 1, exp: 'Enforce domain rules inside the pure state reducer unconditionally.' },
            { q: 'What Dart feature lets `(s, e)` pair BOTH `s` AND `e` directly inside `switch ((s, e))` without defining a wrapper Pair class?', opts: ['List literal', 'Dart 3 Records `(s, e)` cleanly allocating lightweight zero-boilerplate structural tuples!', 'Map entry', 'Iterable'], ans: 1, exp: 'Records pair seamlessly with exhaustive `switch` patterns.' },
            { q: 'If `EvPay(:final a)` carries a `const` value or immutable `User`, what testing benefit does a pure `step` reducer give?', opts: ['Needs SQLite', 'Microsecond zero-mock `expect(step(...), isA<Paid>())` tests!', 'Slow timer', 'Only integration test'], ans: 1, exp: 'Pure reducers are the fastest, highest-ROI unit tests in Flutter.' }
          ]
        },
        {
          id: 'dart-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window API Rate Limiter (`Queue` O(1) + Inject Clock)',
          chapterTitle: 'Chapter 4: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['O(1) Queue<int> eviction vs O(n) List.removeAt(0)', 'Single-Isolate & Async mutex readiness', 'Injectable clock nowMs testing', 'HTTP 200 / 429 + stale client pruning'],
          shortSummary: 'Build a sliding-window `RateLimiter` backed by `dart:collection` `Queue<int>` (`removeFirst` in O(1)!) and injectable millisecond timestamps.',
          whyImportant: 'Demonstrates clean `dart:collection` data-structure choice (`Queue` vs `List` shifts), injectable time tests, and clean API throttling design.',
          realWorldUse: 'Dart/Serverpod API gateway middleware, Flutter client search/button-tap throttling, and Isolate-safe quota stores.',
          explanation: [
            'Per client key, maintain a FIFO **`Queue<int>`** (`dart:collection`): evict stale head timestamps `while (q.isNotEmpty && nowMs - q.first >= winMs) { q.removeFirst(); }` in **`O(1)` amortized**!',
            'Check `q.length >= maxReq` BEFORE calling `q.addLast(nowMs)` so blocked 429 requests never inflate the active quota count!'
          ],
          howItWorks: 'Injecting `int nowMs` cleanly tests window boundaries deterministically without slow `Future.delayed` sleeps.',
          syntax: 'while (q.isNotEmpty && nowMs - q.first >= winMs) { q.removeFirst(); }',
          keyRules: ['Use `Queue<int>` (`removeFirst()` O(1)) rather than `List.removeAt(0)` (`O(n)`).', 'Record timestamp ONLY when admitted (`q.length < maxReq`).', 'Clean up empty queues (`hits.remove(key)`) when `q.isEmpty` or prune idle keys periodically.'],
          commonMistakes: ['Calling `list.removeAt(0)` inside high-traffic loop (`O(n)` shifts every request!).', 'Recording blocked requests into `q` locking legitimate callers out unfairly!'],
          terminology: [{ term: 'O(1) Queue Eviction', definition: 'Using `Queue.removeFirst()` to discard expired oldest sliding-window timestamps in constant time.' }],
          code: 'import "dart:collection";\nfinal class RateLimiter {\n  final int maxReq; final int winMs;\n  final _hits = <String, Queue<int>>{};\n  RateLimiter(this.maxReq, this.winMs);\n  bool allow(String key, int nowMs) {\n    final q = _hits.putIfAbsent(key, () => Queue<int>());\n    while (q.isNotEmpty && nowMs - q.first >= winMs) { q.removeFirst(); }\n    if (q.length >= maxReq) return false;\n    q.addLast(nowMs);\n    return true;\n  }\n}\nvoid main() {\n  final lim = RateLimiter(2, 1000);\n  print([100, 200, 300, 1200].map((t) => lim.allow("u1", t)).join(" "));\n}',
          expectedOutput: 'true true false true',
          lineByLine: [{ line: 'while (q.isNotEmpty && nowMs - q.first >= winMs) { q.removeFirst(); }', explanation: 'Evicts expired timestamps strictly from head in O(1) per entry!' }],
          exercise: {
            title: 'O(1) Queue Rate Limiter Status Code (`200`/`429`)',
            question: 'Import `dart:collection`. Implement `Quota(maxReq: 2, winMs: 500)` method `int check(String key, int now)` returning `200` if allowed and `429` if rejected. Evaluate `"a"` at `[0, 100, 200, 600]` printing `"200 200 429 200"`.',
            requirements: ['Use Queue<int> with removeFirst() cleanly returning 200 or 429'],
            starterCode: 'import "dart:collection";\nfinal class Quota {\n  final int maxReq; final int winMs;\n  final _hits = <String, Queue<int>>{};\n  Quota({required this.maxReq, required this.winMs});\n  int check(String k, int now) {\n    // Evict expired from Queue; return 429 if full else addLast and return 200\n    return 200;\n  }\n}\nvoid main() {\n  final q = Quota(maxReq: 2, winMs: 500);\n  print([0, 100, 200, 600].map((t) => q.check("a", t)).join(" "));\n}',
            hint: 'final q = _hits.putIfAbsent(k, () => Queue<int>());\nwhile (q.isNotEmpty && now - q.first >= winMs) { q.removeFirst(); }\nif (q.length >= maxReq) return 429;\nq.addLast(now);\nreturn 200;',
            testCases: [{ input: '(none)', expectedOutput: '200 200 429 200' }],
            solutionCode: 'import "dart:collection";\nfinal class Quota {\n  final int maxReq; final int winMs;\n  final _hits = <String, Queue<int>>{};\n  Quota({required this.maxReq, required this.winMs});\n  int check(String k, int now) {\n    final q = _hits.putIfAbsent(k, () => Queue<int>());\n    while (q.isNotEmpty && now - q.first >= winMs) { q.removeFirst(); }\n    if (q.length >= maxReq) return 429;\n    q.addLast(now);\n    return 200;\n  }\n}\nvoid main() {\n  final q = Quota(maxReq: 2, winMs: 500);\n  print([0, 100, 200, 600].map((t) => q.check("a", t)).join(" "));\n}',
            solutionExplanation: 'Monotonic timestamps pop cleanly from the front of `Queue<int>` in O(1) amortized time!'
          },
          mcqs: [
            { q: 'Why pick `Queue<int>` (`dart:collection`) over a plain `List<int>` when popping expired oldest hits?', opts: ['Smaller integers', '`Queue.removeFirst()` runs `O(1)`, whereas `List.removeAt(0)` shifts every remaining element cleanly in `O(n)`!', 'Thread lock', 'AOT requirement'], ans: 1, exp: 'Amortized `O(1)` eviction scales seamlessly under high limits.' },
            { q: 'Within ONE Dart Serverpod/Shelf Isolate serving 1,000 concurrent async requests, why is `allow(...)` free from data races if synchronous (no `await` inside `allow`)?', opts: ['VM mutex', 'Dart Isolates never preempt synchronous functions mid-execution! No `await` inside `allow` means atomic execution within that Isolate!', 'Frozen queue', 'Final class'], ans: 1, exp: 'Run-to-completion event-loop semantics keep non-async synchronous sections race-free within one Isolate.' },
            { q: 'Why accept `{required int maxReq, required int winMs}` cleanly as named arguments?', opts: ['Required for Queue', 'Prevents accidental positional swaps `(1000, 2)` vs `(2, 1000)` cleanly at call sites!', 'Shorter code', 'VM speed'], ans: 1, exp: 'Named constructor args make numeric limits unmistakable cleanly.' },
            { q: 'Wait—when `nowMs` jumps forward after a gap so all prior timestamps expire, why check `if (q.isEmpty) _hits.remove(key)` cleanly in sweeps?', opts: ['Speeds loop', 'Reclaims unused map slots so millions of transient caller keys don’t leak heap RAM indefinitely!', 'Queue crashes empty', 'Required by GC'], ans: 1, exp: 'Bounded cache/idle sweeps keep long-running Dart backends leak-free.' },
            { q: 'Notice `maxReq = 2, winMs = 500` at `t = 0, 100, 600`: why does `t = 500` (if `now - q.first >= winMs`) expire `t = 0`?', opts: ['Inclusive off-by-one bug', '`[0, 500)` represents an exact 500ms sliding window so `t = 500` cleanly starts the next window without overlap!', 'Inclusive 501', 'Microtask delay'], ans: 1, exp: 'Half-open `[t - winMs, t]` cleanly defines exact non-overlapping window durations.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'dart-proj-budget',
      title: 'Cents-Exact Dart Expense Ledger',
      difficulty: 'Beginner',
      overview: 'Aggregate financial line items using Dart 3 Records, `Map.update`, sorted key cascades, and exact integer `~/` arithmetic.',
      objectives: ['Destructure Records cleanly in loops', 'Format zero-padded dollars without IEEE-754 drift'],
      requiredConcepts: ['Dart 3 Records', 'Map.update', 'Sorted cascade (..sort())', 'Truncating ~/ & padLeft'],
      steps: [
        'Model inputs cleanly as typed `(String, int)` Record tuples.',
        'Aggregate totals using `totals.update(k, ..., ifAbsent:)` with zero `!` crashes.',
        'Sort copied keys via `toList()..sort()` and format exact `$X.YY` outputs.'
      ],
      sourceCode: 'void main() {\n  const rows = [("api", 405), ("dev", 1505), ("dev", 495)];\n  final m = <String, int>{};\n  for (final (k, c) in rows) { m.update(k, (v) => v + c, ifAbsent: () => c); }\n  for (final k in m.keys.toList()..sort()) { final v = m[k]!; print("$k=\\$${v ~/ 100}.${(v % 100).toString().padLeft(2, "0")}"); }\n}',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Eliminates rounding bugs and null assertions in clean idiomatic Dart 3.',
      extensions: ['Encode report JSON via `dart:convert` inside `Isolate.run`.', 'Build a Flutter summary chart widget.'],
      languageLabel: 'Dart'
    },
    {
      id: 'dart-proj-fsm',
      title: 'Sealed-Class Order State Machine',
      difficulty: 'Intermediate',
      overview: 'Engineer an exhaustive pure order workflow reducer using Dart 3 `sealed` state/event ADTs and guarded tuple switches.',
      objectives: ['Guarantee exhaustive state handling at compile time', 'Enforce positive transition guards purely'],
      requiredConcepts: ['sealed class', 'final class', 'Tuple switch', 'when pattern guards'],
      steps: [
        'Declare closed `sealed class OrdState` (`Draft`, `Paid`, `Shipped`) and `OrdEv` hierarchies.',
        'Implement pure `reduce(s, e)` validating positive payments and valid order steps.',
        'Verify valid progressions and illegal transition rejections in `dart test`.'
      ],
      sourceCode: 'sealed class S {}\nfinal class D extends S {}\nfinal class P extends S { final int a; P(this.a); }\nfinal class Sh extends S { final String c; Sh(this.c); }\nsealed class E {}\nfinal class EP extends E { final int a; EP(this.a); }\nfinal class ES extends E { final String c; ES(this.c); }\nS step(S s, E e) => switch ((s, e)) { (D(), EP(:final a)) when a > 0 => P(a), (P(), ES(:final c)) => Sh(c), _ => s };\nvoid main() {\n  final a = step(step(D(), EP(500)), ES("T9")) as Sh;\n  print("ship:${a.c} ${step(D(), ES("X")) is D}");\n}',
      expectedResult: 'ship:T9 true',
      explanation: 'Pure state modeling ready directly for Flutter BLoC and Riverpod architectures.',
      extensions: ['Wire inside a Flutter `StateNotifier` / `Cubit`.', 'Log audit diffs cleanly via structured logger.'],
      languageLabel: 'Dart'
    },
    {
      id: 'dart-proj-limiter',
      title: 'O(1) Queue Sliding-Window Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Build a clean `Queue<int>` sliding-window quota limiter evicting expired hits in `O(1)` amortized time with injectable clocks.',
      objectives: ['Use Queue.removeFirst() O(1) head eviction', 'Test window expiry deterministically without delays'],
      requiredConcepts: ['dart:collection Queue', 'putIfAbsent', 'Time injection', 'HTTP 200 vs 429'],
      steps: [
        'Track active hit timestamps per client key in `Queue<int>`.',
        'Prune expired timestamps older than `winMs` from queue head in `O(1)`.',
        'Return `true`/`200` on allow and `false`/`429` cleanly when throttled.'
      ],
      sourceCode: 'import "dart:collection";\nfinal class L {\n  final int m, w; final _h = <String, Queue<int>>{};\n  L(this.m, this.w);\n  bool ok(String k, int n) {\n    final q = _h.putIfAbsent(k, () => Queue<int>());\n    while (q.isNotEmpty && n - q.first >= w) { q.removeFirst(); }\n    if (q.length >= m) return false; q.addLast(n); return true;\n  }\n}\nvoid main() {\n  final l = L(2, 1000);\n  print([100, 200, 300, 1200].map((t) => l.ok("u", t)).join(" "));\n}',
      expectedResult: 'true true false true',
      explanation: 'Scalable sliding-window core ideal for Dart HTTP backends and UI action throttling.',
      extensions: ['Expose Shelf/Serverpod middleware wrapper returning HTTP 429 + `Retry-After`.', 'Sweep idle empty key entries on a periodic Timer.'],
      languageLabel: 'Dart'
    }
  ]
};
