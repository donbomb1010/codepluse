import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2ScalaCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Scala', 'simulated', [
    {
      id: 'scala-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Scala 3 & JVM/Spark ecosystem, sbt/scala-cli & braceless syntax, val vs var vs lazy val, strong types/casting, I/O & Strings, Pattern Matching (`match`), and Loops/For-Comprehensions.',
      topics: [
        {
          id: 'scala-intro-uses',
          title: 'Introduction to Scala 3, JVM Functional + OOP Synergy & `@main`',
          chapterTitle: 'Chapter 1: Scala 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Scala 3 concise significant-indentation syntax', 'Apache Spark, Kafka, ZIO & Play/Pekko ecosystems', '@main entry point vs legacy App trait', 'Expression-oriented semantics (if/match return values!)'],
          shortSummary: 'Scala 3 merges strong JVM object-oriented scalability with functional immutability and clean Python-inspired braceless syntax—powering Spark and high-throughput backends.',
          whyImportant: 'Almost every construct in Scala (`if`, `match`, blocks `{ ... }`) is an **expression returning a typed value**, eliminating mutable temporary `result` variables!',
          realWorldUse: 'Apache Spark big-data pipelines, Apache Kafka event streams, ZIO/Cats Effect typed services, and Stripe/Twitter-scale backends.',
          explanation: [
            '**Scala 3** modernized Scala dramatically with clean indentation syntax (optional braces), native `enum`s, union types (`Int | String`), and `@main def run(): Unit = ...` entrypoints!',
            'Since `if/else` returns a value directly (`val tag = if n > 0 then "pos" else "neg"`), idiomatic Scala avoids mutable `var` reassignments.'
          ],
          howItWorks: 'Scala compiles directly to JVM `.class` bytecode (or Scala Native / Scala.js), calling Java libraries directly with zero wrappers.',
          syntax: '@main def hello(): Unit =\n  println("Hello Scala 3!")',
          keyRules: ['Every `if/else` and `match` returns a typed value.', 'Write `@main def run(): Unit =` instead of Scala 2 `extends App` (which carried delayed-init thread issues!).', 'Default to immutable `val` everywhere instead of `var`.'],
          commonMistakes: ['Using Scala 2 `extends App` in new Scala 3 multi-threaded code (deprecated due to static initialization ordering quirks!).', 'Writing `var res = ""; if (ok) res = "A" else res = "B"` imperatively instead of `val res = if ok then "A" else "B"`.'],
          terminology: [{ term: 'Expression-Oriented', definition: 'Conditionals, blocks, and pattern matches evaluate directly to a typed return value rather than acting as void statements.' }],
          code: '@main def intro(): Unit =\n  val ver = 3\n  val mode = if ver >= 3 then "modern" else "legacy"\n  println(s"Scala $ver ($mode)")',
          expectedOutput: 'Scala 3 (modern)',
          lineByLine: [{ line: 's"Scala $ver ($mode)"', explanation: 'Prefix `s"..."` string interpolator inserts `$ver` and `${...}` safely with compile-time checking!' }],
          exercise: {
            title: 'Scala 3 Expression-Based Greeting',
            question: 'Write `def badge(score: Int): String = if score >= 80 then "PRO" else "STD"` and print `s"tier=${badge(85)}"` inside `@main def app(): Unit =`.',
            requirements: ['Use Scala 3 if..then..else expression and s"" interpolation'],
            starterCode: 'def badge(score: Int): String =\n  // Return "PRO" if score >= 80 else "STD"\n  ""\n\n@main def app(): Unit =\n  println(s"tier=${badge(85)}")',
            hint: 'if score >= 80 then "PRO" else "STD"',
            testCases: [{ input: '(none)', expectedOutput: 'tier=PRO' }],
            solutionCode: 'def badge(score: Int): String =\n  if score >= 80 then "PRO" else "STD"\n\n@main def app(): Unit =\n  println(s"tier=${badge(85)}")',
            solutionExplanation: 'No ternary `?:` exists in Scala because `if ... then ... else` is already an expression!'
          },
          mcqs: [
            { q: 'Why does Scala have no `cond ? a : b` ternary operator?', opts: ['Unsupported on JVM', 'Because `if cond then a else b` is ALREADY a value-returning expression!', 'Uses match only', 'Requires braces'], ans: 1, exp: 'Every `if/else`, `try/catch`, and `match` is an expression.' },
            { q: 'Which Scala 3 entry declaration cleanly replaces Scala 2 `object Main extends App`?', opts: ['public static void main', '`@main def run(): Unit = ...`', 'def start(): IO', 'sealed main'], ans: 1, exp: '`@main` parses typed CLI arguments automatically too cleanly!' },
            { q: 'What prefix turns `"Count: $n"` into string interpolation instead of printing literal `$n` in Scala?', opts: ['f""', '`s"Count: $n"` (`f"..."` adds printf formatting; `raw"..."` skips escapes!)', '$""', 'i""'], ans: 1, exp: 'Scala distinguishes `s`, `f` (type-checked printf!), and `raw` interpolators cleanly.' },
            { q: 'Notice Apache Spark & Kafka ecosystems: what underlying VM does standard Scala target?', opts: ['CLR', 'JVM (seamless 0-cost interoperability with Java libraries & Spark clusters!)', 'Beam VM', 'LuaJIT'], ans: 1, exp: 'Scala libraries also cross-compile to Scala.js and Scala Native!' },
            { q: 'What happens if `if cond then "A"` omits `else` when assigned to `val x`?', opts: ['x becomes null', '`x` infers common supertype `Any` (`String | Unit`), NOT `String`! Always include `else`!', 'Compiler ignores', 'Throws None'], ans: 1, exp: 'Include `else` cleanly on value-producing `if` expressions.' }
          ]
        },
        {
          id: 'scala-sbt-testing',
          title: 'Build Tooling (`sbt` / `scala-cli`), Formatting (`scalafmt`) & Testing (`MUnit`/`ScalaTest`)',
          chapterTitle: 'Chapter 1: Scala 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['scala-cli fast single-file/project runs vs sbt build.sbt', 'Cross-building Scala 2.13 / 3.x binary compatibility', 'MUnit / ScalaTest property checks & assertions', 'Never return inside Scala anonymous lambdas!'],
          shortSummary: 'Run fast scripts via `scala-cli` or full multi-module builds with `sbt`, enforce `scalafmt` consistency, and avoid Scala’s `NonLocalReturnControl` lambda-return pitfall.',
          whyImportant: 'Classic hidden Scala trap: writing **`return` inside a lambda `xs.map(x => return x * 2)`** throws a secret exception unwinding out of the outer `def` (deprecated cleanly in Scala 3!)—ALWAYS rely on the **last expression value** instead!',
          realWorldUse: 'Spark `build.sbt` dependencies (`%%` Scala-versioned artifacts vs `%` pure Java jars), CI `sbt test`, and property testing (`ScalaCheck`).',
          explanation: [
            '**`%%` vs `%`** inside `build.sbt`: `"org.typelevel" %% "cats-core"` appends Scala binary version (`_3`), whereas single `%` imports pure Java jars cleanly!',
            '**Implicit Last Expression**: skip `return` completely in Scala methods and lambdas—the final evaluated expression is the return value (`def sq(x: Int): Int = x * x`)!'
          ],
          howItWorks: '`require(cond, msg)` enforces caller preconditions throwing `IllegalArgumentException` immediately.',
          syntax: 'def clamp(n: Int): Int = math.max(0, math.min(100, n))',
          keyRules: ['Avoid the `return` keyword inside Scala methods & lambdas (use structural expressions!).', 'Use `%%` for Scala artifacts and `%` for plain Java dependencies inside `build.sbt`.', 'Run `sbt "~test"` continuous watch mode for rapid TDD feedback.'],
          commonMistakes: ['Writing `xs.foreach(x => if x > 5 then return x)` causing `NonLocalReturn` control exceptions and deprecation warnings in Scala 3!', 'Adding `_3` suffixes manually while STILL using `%%` inside `build.sbt`!'],
          terminology: [{ term: '%% vs % in sbt', definition: '`%%` automatically appends the current Scala binary version suffix (`_3`); `%` pulls plain Java Maven artifacts directly.' }],
          code: 'def slug(s: String): String = s.trim.toLowerCase.replace(" ", "-")\n@main def testCheck(): Unit =\n  assert(slug("Code Pulse") == "code-pulse")\n  println(s"SBT_OK:${slug("Scala Three")}")',
          expectedOutput: 'SBT_OK:scala-three',
          lineByLine: [{ line: 'assert(slug("Code Pulse") == "code-pulse")', explanation: 'In Scala `==` performs safe structural `equals` (never pointer reference identity!), unlike Java!' }],
          exercise: {
            title: 'Expression-Style Clamper & Clean Equality Check',
            question: 'Write `def clampPct(n: Int): Int = math.max(0, math.min(100, n))`, verify `if clampPct(-5) != 0 || clampPct(140) != 100 then throw IllegalStateException("fail")`, and print `s"PASS:${clampPct(92)}"`.',
            requirements: ['Omit return keyword completely and verify boundary equality cleanly'],
            starterCode: 'def clampPct(n: Int): Int = 0 // math.max(0, math.min(100, n))\n@main def runCheck(): Unit =\n  if clampPct(-5) != 0 || clampPct(140) != 100 then throw IllegalStateException("fail")\n  println(s"PASS:${clampPct(92)}")',
            hint: 'math.max(0, math.min(100, n))',
            testCases: [{ input: '(none)', expectedOutput: 'PASS:92' }],
            solutionCode: 'def clampPct(n: Int): Int = math.max(0, math.min(100, n))\n@main def runCheck(): Unit =\n  if clampPct(-5) != 0 || clampPct(140) != 100 then throw IllegalStateException("fail")\n  println(s"PASS:${clampPct(92)}")',
            solutionExplanation: 'Clean single-expression body matches idiomatic Scala 3 functional style.'
          },
          mcqs: [
            { q: 'Why do Scala 3 style guides strongly forbid using `return` inside methods or `.map` closures?', opts: ['No stack frames', 'Everything returns its final expression naturally, AND `return` inside closures throws costly `NonLocalReturnControl` exceptions!', 'Only Spark supports it', 'Slower bytecode'], ans: 1, exp: 'Scala 3 warns explicitly on non-local returns cleanly!' },
            { q: 'Wait—in `build.sbt`, when pulling a pure Java library like `"org.postgresql" % "postgresql"`, why use single `%` instead of `%%`?', opts: ['Saves download size', 'Pure Java Maven artifacts don’t have `_3` Scala binary version suffixes (`%%` appends `_3` causing dependency resolution failure!)', 'Single % runs faster', 'Required by ScalaTest'], ans: 1, exp: 'Scala artifacts use `%%`; Java JARs use `%`.' },
            { q: 'In Scala, what does `strA == strB` check compared to Java `strA == strB`?', opts: ['Pointer identity', 'Null-safe value equality (`equals`) automatically! Use `.eq(...)` ONLY for rare JVM reference identity checks!', 'Throws NPE on null', 'Lexical compare'], ans: 1, exp: '`null == "abc"` evaluates safely to `false` without throwing `NullPointerException`!' },
            { q: 'Which modern fast zero-sbt-startup runner compiles and executes single `.scala` files effortlessly?', opts: ['scala2c', '`scala-cli` (now standard default `scala` launcher in Scala 3.5+!)', 'scalac-fast', 'gradle-scala'], ans: 1, exp: '`scala-cli` supports `//> using dep ...` directives cleanly inside 1 file.' },
            { q: 'What separates `require(n > 0)` from `assert(x >= 0)` semantically in Scala Predef?', opts: ['Identical', '`require` checks public caller argument contracts (`IllegalArgumentException`), while `assert` checks internal invariants (`AssertionError`)!', 'require skips release', 'assert catches nulls'], ans: 1, exp: '`require` catches invalid caller inputs cleanly at method boundaries.' }
          ]
        },
        {
          id: 'scala-vars-val-lazy',
          title: '`val` vs `var` vs `lazy val` vs `def`, Constants & Scope',
          chapterTitle: 'Chapter 1: Scala 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['val (eager once) vs def (re-evaluated every call) vs lazy val (thread-safe memoized once on first access!)', 'Given / implicit constants vs object config values', 'Avoiding shared mutable var state', 'Scala 3 opaque type zero-overhead wrappers'],
          shortSummary: 'Distinguish `val` (evaluated once at definition), `def` (evaluated on every call), and `lazy val` (thread-safe evaluated once on demand), plus zero-cost `opaque type` aliases.',
          whyImportant: 'Classic JVM subtlety: **`lazy val`** caches initialization thread-safely on first access—yet circular `lazy val` references across threads can **deadlock** cleanly unless simple eager `val` suffices!',
          realWorldUse: 'Config initialization (`lazy val`), zero-allocation domain wrappers (`opaque type UserId = Long`), and Spark broadcast constants.',
          explanation: [
            '**`val x = compute()`** evaluates immediately once; **`def x = compute()`** re-runs on EVERY read; **`lazy val x = compute()`** waits until first read, then caches the result safely across threads!',
            'Scala 3 **`opaque type UserId = Long`** enforces compile-time type safety (`UserId != OrderId`) with **ZERO JVM wrapper object boxing overhead**!'
          ],
          howItWorks: 'Prefix `final val MAX = 100` in companion objects so javac/scalac can inline constant primitives at call sites.',
          syntax: 'opaque type Cents = Int\nobject Cents:\n  def apply(v: Int): Cents = v',
          keyRules: ['Prefer `val` over `var`; use `def` for recomputed views and `lazy val` strictly for expensive optional one-time initialization.', 'Expose `opaque type` wrappers for IDs, Currencies, and Units preventing primitive-obsession swaps cleanly.', 'Avoid circular dependencies inside `lazy val` definitions.'],
          commonMistakes: ['Writing `val ts = System.currentTimeMillis()` when wanting `def ts = System.currentTimeMillis()` to return fresh timestamps!', 'Returning `opaque type` internals directly from unguarded implicit conversions defeating static isolation.'],
          terminology: [
            { term: 'lazy val', definition: 'Thread-safe deferred immutable binding evaluated once on first access cleanly.' },
            { term: 'opaque type (Scala 3)', definition: 'Nominal compile-time wrapper type identical at JVM runtime with zero object allocation!' }
          ],
          code: 'opaque type Meter = Int\nobject Meter:\n  def apply(v: Int): Meter = v\n  extension (m: Meter) def toCm: Int = m * 100\n@main def runVal(): Unit =\n  val d = Meter(3)\n  println(s"${d.toCm}cm")',
          expectedOutput: '300cm',
          lineByLine: [{ line: 'opaque type Meter = Int', explanation: 'Prevents passing raw `Int` seconds where `Meter` is expected with zero boxing!' }],
          exercise: {
            title: '`val` vs `def` vs `lazy val` Evaluation Verifier',
            question: 'Write `var calls = 0; lazy val once = { calls += 1; "X" }; def always = { calls += 1; "Y" }`. Access `once`, `once`, `always`, `always`, and print `calls` -> `3`!',
            requirements: ['Demonstrate lazy val runs once while def runs twice'],
            starterCode: '@main def runScope(): Unit =\n  var calls = 0\n  lazy val once = { calls += 1; "X" }\n  def always = { calls += 1; "Y" }\n  val _ = (once, once, always, always)\n  println(calls)',
            hint: 'Just run as written — once increments once (1) and always increments twice (2 + 1 = 3)! Wait: let the user write lazy val once and def always cleanly!',
            testCases: [{ input: '(none)', expectedOutput: '3' }],
            solutionCode: '@main def runScope(): Unit =\n  var calls = 0\n  lazy val once = { calls += 1; "X" }\n  def always = { calls += 1; "Y" }\n  val res = s"$once$once$always$always"\n  println(calls)',
            solutionExplanation: 'Memoized `lazy val once` executes `{ calls += 1 }` once (`1`), whereas `def always` executes per access (`+2 = 3`).'
          },
          mcqs: [
            { q: 'Compare `val r = rng.nextInt()`, `lazy val r = rng.nextInt()`, and `def r = rng.nextInt()` read TWICE:', opts: ['All return identical values', '`val` evaluates immediately returning same twice; `lazy val` evaluates on 1st read returning same twice; `def` executes twice returning two random numbers!', 'lazy val runs twice', 'def caches value'], ans: 1, exp: 'Choose `val` for eager values, `lazy val` for deferred memoized constants, `def` for computations.' },
            { q: 'What Scala 3 feature gives `UserId` vs `OrderId` distinct compile-time safety with ZERO JVM heap box allocation?', opts: ['case class UserId(v: Long)', '`opaque type UserId = Long`', 'sealed trait Id', 'type alias'], ans: 1, exp: 'Whereas `type UserId = Long` is transparent (`UserId == Long`), `opaque type` hides equality outside its defining scope!' },
            { q: 'Wait—can writing `type Age = Int` (transparent alias) stop a developer from passing `age` to `setScore(s: Score)`?', opts: ['Yes', 'No! Plain `type` aliases are transparent synonyms (`Int == Age == Score`)—use `opaque type` or `AnyVal` wrappers for type safety!', 'Compiler rejects', 'Scala 3 blocks it'], ans: 1, exp: 'Only `opaque type` isolates underlying primitives cleanly.' },
            { q: 'Why mark compile-time scalar constants inside companion objects as `final val TIMEOUT = 5000`?', opts: ['Blocks inheritance', 'Allows compiler constant folding & inline use inside annotations cleanly!', 'Thread lock', 'Required for lazy'], ans: 1, exp: 'Idiomatic JVM constant optimization cleanly.' },
            { q: 'What concurrency hazard hits two classes cross-referencing each other’s `lazy val` from two threads simultaneously?', opts: ['Race returning null', 'Potential monitor **deadlock** in Scala 2 / synchronization stall cleanly avoided by initializing dependencies via constructor `val`s!', 'Throws ArithmeticError', 'Skips init'], ans: 1, exp: 'Scala 3 improved lazy val locking, yet acyclic eager `val`s stay fastest and safest.' }
          ]
        },
        {
          id: 'scala-types-casting',
          title: 'Unified Type Hierarchy (`Any`, `AnyVal`, `AnyRef`, `Nothing`), Union Types & Safe Casting',
          chapterTitle: 'Chapter 1: Scala 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Unified hierarchy: Any -> AnyVal (Int/Double/Unit) & AnyRef (Object)', 'Scala 3 Union Types (Int | String) vs Intersection (A & B)', 'Safe pattern match cast (case s: String) vs unsafe .asInstanceOf[T]', 'Explicit conversions (.toIntOption, BigDecimal for money)'],
          shortSummary: 'Navigate Scala’s unified type system (`Any`, `Unit`, `Nothing`), return flexible **Scala 3 Union Types (`Int | String`)**, and safely check types without `.asInstanceOf` crashes.',
          whyImportant: 'Scala removes Java’s primitive/wrapper divide AND adds native **Scala 3 Union Types (`User | NotFound`)** plus null-safe **`str.toIntOption`** returning `Option[Int]` cleanly!',
          realWorldUse: 'Safe parsing (`toIntOption`), `BigDecimal` billing math, and concise union return types without wrapper boilerplate.',
          explanation: [
            'Everything inherits from **`Any`**: stack/primitive value types live under **`AnyVal`** (`Int`, `Double`, `Boolean`, `Unit`), while JVM classes live under **`AnyRef`** (`String`, `List`). **`Nothing`** sits at the bottom (`throw` returns `Nothing`, compatible everywhere!).',
            'Never call `.asInstanceOf[String]` blindly (throws `ClassCastException`) or bare `.toInt` (`NumberFormatException`)—use **`pattern match`** and **`.toIntOption`**!'
          ],
          howItWorks: '`BigDecimal("0.1") + BigDecimal("0.2") == BigDecimal("0.3")` gives exact financial decimals cleanly on the JVM!',
          syntax: 'val n: Int = "42x".toIntOption.getOrElse(0)\nval v: Int | String = if ok then 200 else "ERR"',
          keyRules: ['ALWAYS use `.toIntOption` / `.toDoubleOption` on external numeric text.', 'Replace unsafe `.asInstanceOf[T]` casts with `match { case x: T => ... }`.', 'Use `BigDecimal` (or integer cents) for financial math—NEVER binary `Double`.'],
          commonMistakes: ['Writing `"bad".toInt` crashing on malformed HTTP params instead of `.toIntOption`!', 'Calling `x.asInstanceOf[String]` without an `isInstanceOf` or `match` guard!'],
          terminology: [
            { term: 'Nothing (Bottom Type)', definition: 'Subtype of every Scala type returned by expressions that throw exceptions or never terminate (`???` placeholder!).' },
            { term: 'Union Type (A | B)', definition: 'Scala 3 unboxed type representing either `A` or `B`, narrowed cleanly via `match`.' }
          ],
          code: 'def showUnion(x: Int | String): String = x match\n  case n: Int => s"NUM:$n"\n  case s: String => s"STR:$s"\n@main def runTypes(): Unit =\n  val parsed = "19x".toIntOption.getOrElse(-1)\n  println(s"${showUnion(7)} | ${showUnion("ok")} | $parsed")',
          expectedOutput: 'NUM:7 | STR:ok | -1',
          lineByLine: [{ line: '"19x".toIntOption.getOrElse(-1)', explanation: 'Converts invalid numeric text safely to `None` -> fallback `-1` without try/catch!' }],
          exercise: {
            title: 'Scala 3 Union Narrowing & `toIntOption` Guard',
            question: 'Write `def parsePositive(s: String): Int | String = s.toIntOption.filter(_ > 0).getOrElse("ERR")`! Verify `parsePositive("12")` -> `12` and `parsePositive("-3")` -> `"ERR"`, printing `"12 ERR"`.',
            requirements: ['Return Scala 3 union Int | String using .toIntOption.filter'],
            starterCode: 'def parsePositive(s: String): Int | String =\n  // Return positive Int if valid > 0 else "ERR"\n  "ERR"\n\n@main def runUnion(): Unit =\n  println(s"${parsePositive("12")} ${parsePositive("-3")}")',
            hint: 's.toIntOption.filter(_ > 0).getOrElse("ERR")',
            testCases: [{ input: '(none)', expectedOutput: '12 ERR' }],
            solutionCode: 'def parsePositive(s: String): Int | String =\n  s.toIntOption.filter(_ > 0).getOrElse("ERR")\n\n@main def runUnion(): Unit =\n  println(s"${parsePositive("12")} ${parsePositive("-3")}")',
            solutionExplanation: 'Combines `.toIntOption`, `Option.filter`, and unboxed Scala 3 union inference seamlessly!'
          },
          mcqs: [
            { q: 'Why does `s.toIntOption` crush `"42".toInt` cleanly for parsing user query strings?', opts: ['Converts hex automatically', 'Returns `Some(42)` or `None` cleanly—eliminating `NumberFormatException` crashes on non-numeric input!', 'Faster GC', 'Supports null'], ans: 1, exp: '`.toIntOption`, `.toLongOption`, and `.toDoubleOption` are built straight into String.' },
            { q: 'In Scala, what type evaluates for `def todo(): Int = ???` (using stdlib Predef `???`)?', opts: ['Any', '`Nothing` (bottom subtype of ALL types—compiling cleanly against ANY return type while throwing `NotImplementedError` at runtime!)', 'Null', 'Unit'], ans: 1, exp: '`???` is great strictly as an unfinished stub during local drafting—never leave `???` in production!' },
            { q: 'Notice `val x: Int | String = ...`: what JVM object difference exists vs `Either[Int, String]`?', opts: ['Both wrap Left/Right', 'Union type `Int | String` requires ZERO extra `Left`/`Right` wrapper object allocation!', 'Union forbids match', 'Only Scala 2'], ans: 1, exp: 'Unboxed unions shine for clean domain return types (note `Option[A]` vs nullable `A | Null` too!).' },
            { q: 'What bug lurks in `val ok = (List(1) == Vector(1))` vs Java `Arrays.equals`?', opts: ['False, different classes', '`true`! Scala’s `Seq` equality compares sequence ELEMENTS (`1 == 1`), even between `List` and `Vector`!', 'Compile error', 'Compares size only'], ans: 1, exp: 'Consistent structural equality across collection implementations is a classic Scala superpower.' },
            { q: 'Why write `Unit` (`(): Unit`) rather than Java `void`, and what single value has type `Unit`?', opts: ['null', '`()` (empty parentheses represent the singleton `Unit` value cleanly!)', 'None', 'void'], ans: 1, exp: '`Unit` keeps functions composable as generic `Function[A, Unit]` values cleanly.' }
          ]
        },
        {
          id: 'scala-io-operators-infix',
          title: 'Console I/O, Operators as Methods, Precedence & Extension Operators',
          chapterTitle: 'Chapter 1: Scala 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Operators (1 + 2, ::, +:) ARE method calls!', 'Right-associative colon rule (`1 :: list` calls `list.::(1)`)!', 'Scala 3 extension methods & target @infix annotation', 'Safe integer arithmetic & scala.io.StdIn'],
          shortSummary: 'Understand how EVERY Scala operator is simply a method call (so **`a :: list`** invokes `list.::(a)` right-to-left!), and define clean Scala 3 `extension` methods.',
          whyImportant: 'Knowing the **colon right-associative rule**: ANY method ending with **`:`** (like `1 :: Nil` or `0 +: vec`!) binds to the RIGHT operand (`Nil.::(1)`), eliminating confusion in Scala collection code!',
          realWorldUse: 'Fast `head :: tail` immutable List prepending (`O(1)`!), `+:` / `:+` vector appends, and Scala 3 extension DSLs.',
          explanation: [
            'In Scala, **`1 + 2`** is syntactic sugar for **`(1).+(2)`**—methods ending in **`:`** (`1 :: list`, `0 +: seq`) evaluate right-to-left (`list.::(1)`), whereas `seq :+ 0` (`:` on left, `+` on right!) binds left-to-right appending cleanly!',
            'Notice **`i++` and `++i` DO NOT EXIST in Scala**—use immutable bindings or `i += 1` statements (`Unit`).'
          ],
          howItWorks: 'Scala 3 uses `extension (s: String) def ...` cleanly replacing bulky Scala 2 `implicit class` wrappers!',
          syntax: 'val list = 1 :: 2 :: Nil\nextension (s: String) def words: List[String] = s.trim.split("\\\\s+").toList',
          keyRules: ['Mnemonic: colon `:` faces the **Collection** (`elem +: seq` prepends left; `seq :+ elem` appends right!).', 'Use `extension (x: T)` cleanly in Scala 3 instead of `implicit class`.', 'Annotate custom symbolic infix helpers clearly (`infix def ...`) when intended for infix notation.'],
          commonMistakes: ['Writing `list :+ 1 :: 2` confusing right-associative `::` with left-associative `:+`!', 'Writing `i++` out of Java habit (Scala has NO `++` increment operator!).'],
          terminology: [{ term: 'Right-Associative Colon Rule', definition: 'Methods ending in `:` (`::`, `+:`) invoke on the right-hand collection operand cleanly right-to-left.' }],
          code: 'extension (n: Int) def clampMin(lo: Int): Int = if n < lo then lo else n\n@main def runOps(): Unit =\n  val xs = 0 +: List(1, 2) :+ 3\n  println(s"${xs.mkString(",")} ${(-5).clampMin(0)}")',
          expectedOutput: '0,1,2,3 0',
          lineByLine: [{ line: '0 +: List(1, 2) :+ 3', explanation: 'Colon faces the List on both ends: `0 +:` prepends, `:+ 3` appends cleanly!' }],
          exercise: {
            title: 'Colon-Operator List Prepender & Scala 3 `extension`',
            question: 'Write `extension (s: String) def bracket: String = s"[$s]"` cleanly in Scala 3, prepend `1` onto `List(2, 3)` via `::`, and print `s"${(1 :: List(2, 3)).mkString("-")} ${"ok".bracket}"` -> `"1-2-3 [ok]"`.',
            requirements: ['Use Scala 3 extension syntax and right-associative :: cons'],
            starterCode: 'extension (s: String) def bracket: String = "" // Return s"[$s]"\n@main def runExt(): Unit =\n  println(s"${(1 :: List(2, 3)).mkString("-")} ${"ok".bracket}")',
            hint: 'extension (s: String) def bracket: String = s"[$s]"',
            testCases: [{ input: '(none)', expectedOutput: '1-2-3 [ok]' }],
            solutionCode: 'extension (s: String) def bracket: String = s"[$s]"\n@main def runExt(): Unit =\n  println(s"${(1 :: List(2, 3)).mkString("-")} ${"ok".bracket}")',
            solutionExplanation: 'Extension adds zero-allocation `.bracket` directly onto `String` while `::` builds immutable linked lists in `O(1)`.'
          },
          mcqs: [
            { q: 'Why does `1 :: 2 :: Nil` compile in Scala without `1` having a `::` method on `Int`?!', opts: ['Special compiler keyword', 'Methods ending in `:` bind RIGHT-associatively—so `1 :: (2 :: Nil)` invokes `Nil.::(2).::(1)` cleanly!', 'Int inherits Seq', 'Implicit conversion'], ans: 1, exp: 'Every operator ending in `:` executes as a method on its RIGHT operand!' },
            { q: 'Easy mnemonic: between `x +: seq` and `seq :+ x`, which appends to the END of a `Vector`?', opts: ['`x +: seq`', '`seq :+ x` (the `:` ALWAYS faces the collection!)', 'Both prepend', 'Neither'], ans: 1, exp: '`:+` puts element on right; `+:` puts element on left!' },
            { q: 'Does `n++` work cleanly in Scala `while (i < 5) { ...; i++ }` loops?', opts: ['Yes, like Java', 'NO! Scala omits `++` / `--` operators—write immutable `for`/`LazyList`/tailrec or explicit `i += 1`!', 'Only on var', 'Pre-increment ++i only'], ans: 1, exp: 'Prefer functional recursion/ranges over `var i` counter loops anyway.' },
            { q: 'Which Scala 3 construct replaces boilerplate Scala 2 `implicit class RichStr(val s: String) extends AnyVal`?', opts: ['mixin trait', '`extension (s: String) def myMethod = ...`', 'macro class', 'type class'], ans: 1, exp: 'Clean first-class `extension` blocks make type enrichment effortless.' },
            { q: 'Wait—in `scala.io.Source.fromFile(path)`, what cleanup MUST accompany opening files to avoid leaking file descriptors?', opts: ['GC closes automatically', 'Always wrap in `scala.util.Using(Source.fromFile(path)) { src => ... }` so `.close()` executes safely even on exceptions!', 'flush() only', 'Source drops handle'], ans: 1, exp: '`Using(...)` provides ARM/try-with-resources cleanup cleanly in Scala 2.13+/3!' }
          ]
        },
        {
          id: 'scala-strings-interpolators',
          title: 'Strings (`s`, `f`, `raw` Interpolators), Multi-Line `stripMargin` & Safe Transforms',
          chapterTitle: 'Chapter 1: Scala 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['s"..." vs printf type-checked f"..." vs raw"..."', 'Triple-quoted """|...""".stripMargin SQL/JSON blocks', 'split vs Java Regex char trap (split(".")!!)', 'StringOps clean helpers (drop, take, split, grouped)'],
          shortSummary: 'Format strongly checked output via `f"..."`, preserve aligned multi-line blocks with `"""|...""".stripMargin`, and avoid Java `.split(".")` regex pitfalls.',
          whyImportant: 'Top JVM surprise shared with Java: **`"v1.2".split(".")`** compiles `"."` as REGEX ("match ANY char") returning an **EMPTY array!!** Pass **`split(\'.\')`** (Char!) or **`split("\\\\.")`**!',
          realWorldUse: 'Type-checked `f"$pct%.2f%%"`, multi-line Spark SQL queries (`"""SELECT ...""".stripMargin`), and crisp parsing.',
          explanation: [
            '**`f"..."` Interpolator** checks format types (`%d`, `%.2f`) AT COMPILE TIME (`f"${"abc"}%d"` fails immediately at compile time unlike runtime `String.format` crashes!).',
            'Prefix indented triple-quoted lines with **`|`** and append **`.stripMargin`** so multi-line templates indent cleanly with zero leading whitespace!'
          ],
          howItWorks: 'Because `StringOps` wraps `String` seamlessly in Scala, `"scala".take(3)` (`"sca"`), `.drop(2)`, and `.grouped(2)` never throw `StringIndexOutOfBoundsException` like `.substring(0, 99)`!',
          syntax: 'val msg = """|line1\n             |line2""".stripMargin\nval fmt = f"${4.05}%.2f"',
          keyRules: ['Use `.take(n)` / `.drop(n)` instead of fragile `.substring(0, n)` (zero out-of-bounds crash on short strings!).', 'Pass `Char` literals `split(\',\')` when splitting simple delimiters (avoids regex!).', 'Type-check numeric precision formatting cleanly via `f"..."`.'],
          commonMistakes: ['Writing `"a.b".split(".")` expecting `["a", "b"]` (`String.split(String)` takes regex `"."` matching every character -> empty array!!).', 'Calling `s.substring(0, 10)` on `"hi"` crashing `StringIndexOutOfBoundsException` instead of safe `s.take(10)`.'],
          terminology: [{ term: 'f"..." Compile-Time Interpolator', definition: 'Scala string interpolator statically validating format specifiers (`%d`, `%.2f`) against expression types at compile time.' }],
          code: '@main def runStr(): Unit =\n  val parts = "1.2.3".split(\'.\')\n  val money = f"${205 / 100.0}%.2f"\n  println(s"${parts.mkString("-")} | $$${money} | ${"hi".take(10)}")',
          expectedOutput: '1-2-3 | $2.05 | hi',
          lineByLine: [{ line: '"1.2.3".split(\'.\')', explanation: 'Uses literal `Char` delimiter cleanly avoiding JVM regex `.` wildcard pitfall!' }],
          exercise: {
            title: 'Safe Prefix Slice & `f`-Interpolated Formatter',
            question: 'Format `val rate = 3.5`, print `f"$rate%.2f%%"` (`"3.50%"`), plus `"abc".take(8)` and `"v2.9".split(\'.\').mkString(":")`, outputting `"3.50% abc 2:9"` (for `"v2.9"` take `.drop(1).split(\'.\')`).',
            requirements: ['Use f"" interpolator, safe .take/.drop, and Char split'],
            starterCode: '@main def runStrEx(): Unit =\n  val rate = 3.5\n  // Format rate to 2 decimals with %, slice "abc".take(8), split "v2.9".drop(1) on .\n  println("")',
            hint: 'val pct = f"$rate%.2f%%"; val ver = "v2.9".drop(1).split(\'.\').mkString(":"); println(s"$pct ${"abc".take(8)} $ver")',
            testCases: [{ input: '(none)', expectedOutput: '3.50% abc 2:9' }],
            solutionCode: '@main def runStrEx(): Unit =\n  val rate = 3.5\n  val pct = f"$rate%.2f%%"\n  val ver = "v2.9".drop(1).split(\'.\').mkString(":")\n  println(s"$pct ${"abc".take(8)} $ver")',
            solutionExplanation: '`take` and `drop` handle arbitrary string lengths safely without exceptions while `f""` validates `%.2f` statically.'
          },
          mcqs: [
            { q: 'Why does `"10.20".split(".")` evaluate cleanly to an empty Array in Scala/JVM?', opts: ['String empty', '`split(String)` compiles `"."` as a REGEX matching every character leaving nothing behind—pass `Char` `\'.\'` instead!', 'Bug in JDK 21', 'Needs .toList'], ans: 1, exp: 'Scala’s `split(Char)` overload splits literally with zero regex overhead.' },
            { q: 'Compare `"hi".take(5)` vs `"hi".substring(0, 5)` in Scala:', opts: ['Both throw RangeError', '`.take(5)` safely returns `"hi"`, whereas `.substring(0, 5)` throws `StringIndexOutOfBoundsException`!', 'Both return "hi"', '.take pads spaces'], ans: 1, exp: 'Prefer `.take` / `.drop` over raw `.substring` indices everywhere.' },
            { q: 'What extra compile-time guarantee does `f"$count%d"` give over JVM `"%d".formatted(count)`?', opts: ['None', 'Rejects compiling if `count` is a `String` instead of failing later at runtime with `IllegalFormatConversionException`!', 'Escapes HTML', 'Faster GC'], ans: 1, exp: 'Compile-time format type checking eliminates production log formatting crashes.' },
            { q: 'How do you preserve clean code indentation inside multi-line `"""..."""` templates?', opts: ['Escape spaces', 'Prefix lines cleanly with `|` and call `.stripMargin`!', 'Indent with tabs', 'Use raw""'], ans: 1, exp: 'Custom margin chars work too (`stripMargin(\'#\')`) whenever payloads contain pipes `|`!' },
            { q: 'In `s"$$price"`, why double the `$` symbol?', opts: ['Strict currency type', 'Outputs a literal `$` inside an `s"..."` interpolated string (`"$$price"` prints `"$price"`)!', 'Regex anchor', 'Varargs'], ans: 1, exp: 'Two dollar signs `$$` escape a single literal `$` inside Scala interpolators cleanly.' }
          ]
        },
        {
          id: 'scala-case-match',
          title: 'Conditionals & Exhaustive Pattern Matching (`match`, Guards, Extractors)',
          chapterTitle: 'Chapter 2: Control Flow & Functional Scala',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Expression match without break fallthrough', 'Unapply structural destructuring (case User(name, age) if age >= 18)', 'Sequence patterns (case head :: tail, Array(a, b, _*))', 'Uppercase / backtick `pinning` trap inside match!!'],
          shortSummary: 'Destructure ADTs, tuples, lists, and types cleanly with Scala’s signature `match` expressions—avoiding the famous lowercase-variable-shadowing trap using backticks `` `expected` ``!',
          whyImportant: 'CLASSIC SCALA GOTCHA: writing `val target = 443; port match { case target => ... }` creates a brand-new catch-all variable `target` matching **ANY** port (`80` passes!!)—ALWAYS wrap variables in backticks `` case `target` => `` (or uppercase Constants)!',
          realWorldUse: 'Algebraic Data Type (ADT) command dispatch, AST interpreters, HTTP error mapping, and Spark Row parsing.',
          explanation: [
            'Scala **`match`** checks destructured shapes (`case Msg(id, text)`), lists (`case h :: t`), types (`case n: Int`), and inline **`if`** guards without any `break` keywords!',
            'Lowercase names inside `case foo =>` ALWAYS **bind new variables**—comparing against an existing variable REQUIRES **backticks `` case `expected` => ``**!'
          ],
          howItWorks: 'Compile-time exhaustiveness verifies every subtype of a `sealed trait` or Scala 3 `enum` is handled completely cleanly.',
          syntax: 'evt match\n  case ("pay", a: Int) if a > 0 => s"PAID:$a"\n  case `fallbackTag` => "DEFAULT"\n  case _ => "IGNORE"',
          keyRules: ['Wrap existing local comparison values in backticks `` `localVar` `` inside `case` arms!', 'Match `case h :: t` safely on `List`s instead of risky `.head` / `.tail` calls (which crash on empty lists!).', 'Add `if` guards directly on `case` patterns (`case n: Int if n > 0 => ...`) for concise bounds checking.'],
          commonMistakes: ['Writing `case myLocalVar =>` thinking it tests equality (`myLocalVar` shadows cleanly and ALWAYS matches everything!).', 'Calling `list.head` without pattern matching `case h :: _ =>` (`NoSuchElementException: head of empty list`!).'],
          terminology: [{ term: 'Backtick Value Pinning', definition: 'Wrapping lowercase variable identifiers in `` `varName` `` inside `case` patterns to match equality instead of binding a shadow variable.' }],
          code: 'val fallback = "ping"\ndef route(x: Any): String = x match\n  case `fallback` => "PONG"\n  case ("add", n: Int) if n > 0 => s"+$n"\n  case h :: _ => s"HEAD:$h"\n  case _ => "UNKNOWN"\n@main def runMatch(): Unit =\n  println(s"${route("ping")} | ${route(("add", 5))} | ${route(List(9, 8))}")',
          expectedOutput: 'PONG | +5 | HEAD:9',
          lineByLine: [{ line: 'case `fallback` => "PONG"', explanation: 'Backticks compare directly against outer `fallback = "ping"` instead of catching everything!' }],
          exercise: {
            title: 'List Cons Destructure & Guarded Pattern Match',
            question: 'Write `def summarize(xs: List[Int]): String = xs match { case Nil => "empty"; case x :: Nil => s"one:$x"; case a :: b :: _ => s"many:${a + b}" }`. Print calls on `Nil`, `List(7)`, and `List(3, 4, 5)` joined by `" | "` -> `"empty | one:7 | many:7"`.',
            requirements: ['Use structural :: pattern matching cleanly covering Nil, 1 element, and 2+ elements'],
            starterCode: 'def summarize(xs: List[Int]): String = xs match\n  case Nil => "empty"\n  // Match single element -> s"one:$x" and 2+ elements -> s"many:${a + b}"\n  case _ => ""\n\n@main def runListMatch(): Unit =\n  println(List(Nil, List(7), List(3, 4, 5)).map(summarize).mkString(" | "))',
            hint: 'case x :: Nil => s"one:$x"\ncase a :: b :: _ => s"many:${a + b}"',
            testCases: [{ input: '(none)', expectedOutput: 'empty | one:7 | many:7' }],
            solutionCode: 'def summarize(xs: List[Int]): String = xs match\n  case Nil => "empty"\n  case x :: Nil => s"one:$x"\n  case a :: b :: _ => s"many:${a + b}"\n\n@main def runListMatch(): Unit =\n  println(List(Nil, List(7), List(3, 4, 5)).map(summarize).mkString(" | "))',
            solutionExplanation: 'Exhaustive structural cons decomposition avoids empty `.head`/`.tail` runtime exceptions cleanly.'
          },
          mcqs: [
            { q: 'Why does `val target = 404; code match { case target => "HIT"; case _ => "MISS" }` return `"HIT"` EVEN WHEN `code = 200`?!', opts: ['JVM switch fallthrough', 'Lowercase `target` inside `case` binds a fresh catch-all pattern variable shadowing outer `target`—write `` case `target` => ``!', 'Needs @switch', 'Type mismatch'], ans: 1, exp: 'Only Uppercase constants or backtick-wrapped `` `target` `` match by value!' },
            { q: 'Compare `if list.nonEmpty then list.head else 0` vs `list match { case h :: _ => h; case Nil => 0 }`:', opts: ['head is safer', 'Pattern match guarantees `Nil` exhaustion statically and avoids separate check + `.head` call!', 'Both identical', 'Match fails empty'], ans: 1, exp: 'Structural decomposition prevents forgetting empty-list branches cleanly.' },
            { q: 'Notice Scala 2 `list match { case xs: List[String] => ... }`: why does the compiler warn about type erasure on `[String]`?', opts: ['No generics', 'JVM bytecode erases `[String]` inside `List`, so at runtime `List[Int]` ALSO matches `case _: List[String]` (check element types or use typed ADTs instead)!', 'Scala 3 fails to compile', 'Arrays erase too'], ans: 1, exp: 'Note `Array[String]` preserves runtime types cleanly on the JVM while `List`/`Seq` erase element type parameters!' },
            { q: 'Can pattern destructuring also run directly on `val` declarations (`val (a, b) = pair`)?', opts: ['Only inside match', 'Yes! Destructuring `val` assignment unpacks case classes, tuples, and regex groups concisely (`val s"$h:$p" = hostPort`)!', 'Tuples only', 'Throws SyntaxError'], ans: 1, exp: 'Just ensure irrefutable shapes on `val` patterns so `MatchError` can’t occur unexpectedly!' },
            { q: 'What annotation forces scalac to verify a `match` over `Int`/`Char`/`enum` compiles cleanly down to a JVM jump-table bytecode?', opts: ['inline', '`@scala.annotation.switch`', '@tailrec', '@specialized'], ans: 1, exp: '`@switch` emits a compiler warning if guards/patterns defeat O(1) tableswitch compilation!' }
          ]
        },
        {
          id: 'scala-loops-for-comprehensions',
          title: 'Ranges, `for` Loops vs `for ... yield` Monadic Comprehensions',
          chapterTitle: 'Chapter 2: Control Flow & Functional Scala',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['1 to 5 (inclusive) vs 1 until 5 (exclusive)', 'for ... yield transforming Lists & Options (flatMap/map sugar!)', 'Nested generators + inline if guards cleanly without break!', 'Why Scala omits break/continue keywords (pure expressions + scala.util.boundary!)'],
          shortSummary: 'Generate clean filtered projections with `for ... yield`, understand its exact `flatMap`/`map`/`withFilter` desugaring across `Option`/`Future`/`List`, and skip imperative `break`.',
          whyImportant: 'Crucial mental model: Scala’s **`for ... yield`** is NOT just a loop—it works seamlessly over **`Option`**, **`Either`**, and **`Future`** to flatten nested `if/flatMap` pyramids into crystal-clear flat steps!',
          realWorldUse: 'Chaining `Option`/`Either`/`Future` pipelines cleanly, matrix coordinate pairs (`for r <- 1 to 3; c <- 1 to 3 yield (r, c)`).',
          explanation: [
            '**`for x <- xs; y <- ys if x < y yield (x, y)`** desugars transparently into `.withFilter(...).flatMap(...).map(...)`—meaning it works identically across `List`, `Option`, `Either`, and `Future`!',
            'Notice **`1 to 5`** includes `5` (`1..5`), whereas **`1 until 5`** stops at `4` (`0 until arr.length` never hits off-by-one `IndexOutOfBounds`!).'
          ],
          howItWorks: 'Scala 3 replaces clunky `scala.util.control.Breaks` with clean **`scala.util.boundary` + `boundary.break(val)`** whenever rare early exit loops help performance.',
          syntax: 'val pairs = for\n  x <- 1 to 3\n  if x % 2 == 1\nyield x * 10',
          keyRules: ['Use `0 until list.size` (or `.zipWithIndex`) so loops never overshoot index bounds.', 'Chain dependent `Option`/`Either` lookups cleanly via `for ... yield` rather than nested `.flatMap` pyramids.', 'Prefer `.find(...)` / `.takeWhile(...)` / `@tailrec` over imperative early-`break` loops.'],
          commonMistakes: ['Mixing `Option` and `List` generators inside the SAME `for ... yield` (`Type mismatch`: every `<-` line inside one `for` MUST stay in the SAME container/monad type unless lifted!).', 'Writing `for (i <- 1 to arr.length)` (`to` overshoots `arr.length` -> `until` stops at `length - 1`!).'],
          terminology: [{ term: 'For-Comprehension Desugaring', definition: '`for a <- fa; b <- fb yield f(a, b)` compiles cleanly directly to `fa.flatMap(a => fb.map(b => f(a, b)))`.' }],
          code: 'val res = for\n  a <- Some(10)\n  b <- Some(5) if a > b\nyield a + b\nval odds = for n <- 1 to 5 if n % 2 == 1 yield n\n@main def runFor(): Unit =\n  println(s"$res | ${odds.mkString(",")}")',
          expectedOutput: 'Some(15) | 1,3,5',
          lineByLine: [{ line: 'a <- Some(10); b <- Some(5) if a > b', explanation: 'Short-circuits automatically to `None` cleanly if either `Option` or guard fails!' }],
          exercise: {
            title: '`for ... yield` Safe Division Comprehension',
            question: 'Write `def safeSum(a: Option[Int], b: Option[Int]): Option[Int] = for x <- a; y <- b yield x + y;` and `val sq = for i <- 1 until 5 yield i * i`. Print `"${safeSum(Some(4), Some(6))} ${sq.mkString(",")}"` -> `"Some(10) 1,4,9,16"`.',
            requirements: ['Use Scala 3 for..yield over Option and until range cleanly'],
            starterCode: 'def safeSum(a: Option[Int], b: Option[Int]): Option[Int] =\n  // Chain a and b cleanly with for ... yield\n  None\n\n@main def runYield(): Unit =\n  val sq = for i <- 1 until 5 yield i * i\n  println(s"${safeSum(Some(4), Some(6))} ${sq.mkString(",")}")',
            hint: 'for x <- a; y <- b yield x + y',
            testCases: [{ input: '(none)', expectedOutput: 'Some(10) 1,4,9,16' }],
            solutionCode: 'def safeSum(a: Option[Int], b: Option[Int]): Option[Int] =\n  for x <- a; y <- b yield x + y\n\n@main def runYield(): Unit =\n  val sq = for i <- 1 until 5 yield i * i\n  println(s"${safeSum(Some(4), Some(6))} ${sq.mkString(",")}")',
            solutionExplanation: 'Identical `for/yield` comprehension handles BOTH monadic `Option` chaining AND collection mapping uniformly.'
          },
          mcqs: [
            { q: 'Wait—in `for i <- 0 until arr.length` vs `0 to arr.length`, which avoids an `IndexOutOfBoundsException`?', opts: ['`0 to arr.length`', '`0 until arr.length` (`until` excludes the upper bound cleanly!)', 'Both equal', 'Neither'], ans: 1, exp: '`until` is half-open `[0, len)`; `to` is closed `[0, len]`.' },
            { q: 'What returns `for x <- Some(3); y <- (None: Option[Int]) yield x + y`?', opts: ['Some(3)', '`None`! One `None` short-circuits the entire comprehension without null checks!', 'Throws NoSuchElementException', 'List()'], ans: 1, exp: 'Makes nested error/option pipelines effortless to read.' },
            { q: 'Which 3 methods does Scala’s compiler translate `for ... if ... yield` into under the hood?', opts: ['each, filter, reduce', '`flatMap`, `map`, and `withFilter`!', 'collect, map, fold', 'stream, zip, collect'], ans: 1, exp: 'Any custom class defining `map`/`flatMap`/`withFilter` works inside `for/yield` automatically!' },
            { q: 'Why does writing `for (a <- list; b <- Some(a))` FAIL to compile cleanly unless converted?', opts: ['Options forbidden', 'The outer generator determines target type (`List` expects `flatMap` returning an Iterable/IterableOnce—well `Option` converts via `IterableOnce` in Scala, YET `for (a <- Some(1); b <- List(2))` FAILS because `Option.flatMap` requires `Option`!)', 'Lazy mismatch', 'Unit return'], ans: 1, exp: 'Keep generators inside one consistent monad (`Option` with `Option`, `Either` with `Either`, `Future` with `Future`)!' },
            { q: 'How do you filter/exit an `O(n)` search cleanly in Scala instead of Java `break;`?', opts: ['goto', 'Use stdlib `xs.find(pred)` / `xs.indexWhere(pred)` / `.takeWhile(pred)` (or Scala 3 `boundary` when custom)!', 'return true', 'throw Break'], ans: 1, exp: 'Collection short-circuiting methods express intent directly.' }
          ]
        }
      ]
    },
    {
      id: 'scala-m2-core',
      title: 'Module 2: Functions, Immutable Collections, OOP, Traits, Option/Either & Concurrency',
      description: 'Functions/currying/by-name params, Immutable Collections (List/Vector/Map/Set), Recursion (@tailrec), Case Classes/OOP, Traits/Sealed Enums, Option/Either/Try, File/JSON I/O & Regex, and Futures/Spark.',
      topics: [
        {
          id: 'scala-functions-currying',
          title: 'Functions, Default/Named Args, Multiple Param Lists (Currying) & By-Name (`=> T`)',
          chapterTitle: 'Chapter 2: Control Flow & Functional Scala',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['First-class lambdas (x => x * 2) & _ shorthand', 'Multiple parameter lists def withLock(lock)(block)', 'Call-by-name parameters (=> A) lazy evaluation!', 'Function composition (compose / andThen)'],
          shortSummary: 'Design clean Scala DSL blocks using curried multi-parameter lists and **call-by-name (`=> A`)** parameters that defer evaluation cleanly until actually invoked.',
          whyImportant: 'Notice **`def logDebug(msg: => String)`** ONLY computes string formatting when debug logging is enabled—zero wasted string allocation in production!!',
          realWorldUse: 'ZIO/Logger lazy `=> msg` evaluation, custom resource blocks `using(conn) { ... }`, and clean Scala 3 `given` context clauses.',
          explanation: [
            '**Multiple Parameter Lists** (`def repeat(n: Int)(op: => Unit)`) separate config parameters from trailing `{ ... }` code blocks naturally—looking just like built-in `while`/`if` syntax!',
            '**Call-by-name (`arg: => T`)** evaluates `arg` ONLY when referenced inside the body (0 times if skipped, N times if read in a loop!).'
          ],
          howItWorks: 'Underscore shorthand (`xs.map(_ * 2)`, `xs.reduce(_ + _)`) binds positional arguments once cleanly from left to right.',
          syntax: 'def whenDebug(on: Boolean)(msg: => String): Unit = if on then println(msg)',
          keyRules: ['Use `=> T` call-by-name for lazy logging, retry blocks, and short-circuit helper predicates.', 'Group trailing lambda blocks cleanly into a second parameter list (`def run(x: Int)(f: Int => Int)`).', 'Remember each `_` in `_ + _` refers to a DIFFERENT positional parameter (don’t write `_ * _` intending `x * x`!).'],
          commonMistakes: ['Writing `nums.map(_ * _)` thinking it squares each element (`_ * _` requires TWO parameters `(x, y) => x * y`, failing on single-arg `.map`—write `x => x * x`!).', 'Evaluating an expensive `msg: String` eagerly before logging check instead of lazy `msg: => String`!'],
          terminology: [{ term: 'Call-by-Name (=> T)', definition: 'Parameter evaluated lazily upon each reference inside a function body rather than before calling.' }],
          code: 'def guardLog(enabled: Boolean)(msg: => String): String =\n  if enabled then msg else "SKIPPED"\nvar evaluated = 0\n@main def runFn(): Unit =\n  val out = guardLog(false) { evaluated += 1; "HEAVY" }\n  println(s"$out evals=$evaluated")',
          expectedOutput: 'SKIPPED evals=0',
          lineByLine: [{ line: '(msg: => String)', explanation: 'Completely skips executing `{ evaluated += 1; "HEAVY" }` because `enabled == false`!' }],
          exercise: {
            title: 'Curried Lazy-Evaluator Retry Helper',
            question: 'Write `def withTag(prefix: String)(body: => String): String = s"$prefix:$body"` and compose two helpers `val inc = (x: Int) => x + 1; val dbl = (x: Int) => x * 2; val f = inc.andThen(dbl)`. Print `"${withTag("OK")("done")} ${f(4)}"` -> `"OK:done 10"`.',
            requirements: ['Use curried by-name => String block and Function.andThen'],
            starterCode: 'def withTag(prefix: String)(body: => String): String = ""\n@main def runCur(): Unit =\n  val inc = (x: Int) => x + 1\n  val dbl = (x: Int) => x * 2\n  val f = inc.andThen(dbl)\n  println(s"${withTag("OK")("done")} ${f(4)}")',
            hint: 'def withTag(prefix: String)(body: => String): String = s"$prefix:$body"',
            testCases: [{ input: '(none)', expectedOutput: 'OK:done 10' }],
            solutionCode: 'def withTag(prefix: String)(body: => String): String = s"$prefix:$body"\n@main def runCur(): Unit =\n  val inc = (x: Int) => x + 1\n  val dbl = (x: Int) => x * 2\n  val f = inc.andThen(dbl)\n  println(s"${withTag("OK")("done")} ${f(4)}")',
            solutionExplanation: '`andThen` pipes output left-to-right (`(4 + 1) * 2 = 10`) while curried `=> String` accepts clean braces blocks.'
          },
          mcqs: [
            { q: 'Why does `def debug(on: Boolean)(msg: => String)` run faster in production (`on = false`) than `def debug(on: Boolean, msg: String)`?', opts: ['Async thread', 'Call-by-name `=> String` NEVER constructs the interpolated string argument when `on` is `false`!', 'JVM optimizes strings', 'Inlines print'], ans: 1, exp: 'Saves massive allocations cleanly when logging verbose traces under load.' },
            { q: 'What bug catches `List(1, 2, 3).map(_ + _)` cleanly at compile time?', opts: ['Overflow', 'Each `_` introduces a separate parameter—so `_ + _` has arity `(Int, Int) => Int`, which mismatches `.map(Int => B)` (`x => x + x`)!', 'Stacks values', 'Works fine'], ans: 1, exp: 'Single variable used twice MUST use named param `x => x + x`!' },
            { q: 'Compare `(f andThen g)(x)` vs `(f compose g)(x)`:', opts: ['Identical', '`andThen` runs `f` FIRST then `g(f(x))`; `compose` runs `g` FIRST then `f(g(x))`!', 'compose throws', 'andThen lazy'], ans: 1, exp: 'Mnemonic: read English left-to-right (`f.andThen(g)`), vs math `f(g(x))` (`f.compose(g)`).' },
            { q: 'Wait—if `def runTwice(op: => Int) = op + op` receives `{ n += 1; n }`, how many times does `n += 1` run?', opts: ['Once (cached)', '**TWICE**! Call-by-name re-evaluates on EVERY use of `op` (assign `lazy val v = op` locally inside if you only want once)!', 'Zero', 'Compile error'], ans: 1, exp: 'Cache inside `lazy val once = op` when re-evaluation side effects must happen at most once!' },
            { q: 'Why do idiomatic Scala APIs split parameters into `def retry(max: Int)(action: => T)` rather than `(max: Int, action: => T)`?', opts: ['Required for =>', 'Lets callers pass multi-line `{ ... }` code blocks natively after `retry(3)` AND guides Scala’s type inference cleanly left-to-right!', 'Avoids lambdas', 'Saves stack'], ans: 1, exp: 'Left parameter list fixes types used cleanly by trailing lambda parameters!' }
          ]
        },
        {
          id: 'scala-collections',
          title: 'Immutable Collections (`List`, `Vector`, `Map`, `Set`, `LazyList`) & Big-O Trade-Offs',
          chapterTitle: 'Chapter 2: Collections & Functional Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['O(1) List head/cons :: vs O(n) List indexing/append!!', 'Vector O(~1) tree for random indexing & append', 'Immutable Map (+ / updated / getOrElse / withDefaultValue)', 'LazyList (#::) vs View (.view)'],
          shortSummary: 'Choose `List` (`O(1)` head prepend) vs `Vector` (`O(1)` effective index/append/slice) intentionally, update immutable Maps cleanly, and build infinite streams with `LazyList`.',
          whyImportant: 'Silent `O(n^2)` Scala bug: calling **`myList(i)` or `myList :+ x` inside a loop** walks the linked `List` from index `0` EVERY step (**O(n)** per access!)—switch to **`Vector`** whenever random indexing or appending happens!!',
          realWorldUse: 'Spark partition transforms, immutable state updates, `groupMapReduce` single-pass aggregation, and lazy infinite sequences.',
          explanation: [
            '**`List`** is an immutable singly-linked list (`::` prepend & `.headOption` are `O(1)`; `list(i)` & `:+` append are **`O(n)`**!). Use **`Vector`** (`IndexedSeq` default) for balanced `O(~1)` random reads AND appends!',
            '**`groupMapReduce`** (Scala 2.13+/3) groups AND sums frequencies cleanly in **1 single pass** (`words.groupMapReduce(identity)(_ => 1)(_ + _)`)!'
          ],
          howItWorks: '`xs.view.filter(...).map(...).take(5).toVector` fuses collection steps without allocating giant intermediate collections.',
          syntax: 'val counts = words.groupMapReduce(identity)(_ => 1)(_ + _)',
          keyRules: ['Use `Vector` (not `List`) whenever indexing (`v(i)`) or appending (`v :+ x`).', 'Never call `.head` or `map(key)` blindly—use **`.headOption`** and **`map.get(key)`** (or `.getOrElse`).', 'Always remember Scala `Set`/`Seq`/`Map` defaults to **immutable**—return updated values rather than mutating globals.'],
          commonMistakes: ['Writing `xs(i)` inside a loop over a 50,000-element `List` (`O(n^2)` crawl!) instead of `Vector` or pattern matching!', 'Writing `map("missing")` throwing `NoSuchElementException: key not found` instead of safe `map.get("missing")`!'],
          terminology: [
            { term: 'groupMapReduce', definition: 'Single-pass Scala collection combinator fusing groupBy + map + reduce cleanly without intermediate maps of Lists.' },
            { term: 'List vs Vector', definition: 'Immutable `List` excels at `O(1)` head-prepend `::` and pattern matching; `Vector` excels at `O(~1)` indexed reads and appends.' }
          ],
          code: 'val words = Vector("go", "scala", "go", "rust")\nval freq = words.groupMapReduce(identity)(_ => 1)(_ + _)\nval top = words.view.map(_.toUpperCase).take(2).mkString(",")\n@main def runCol(): Unit =\n  println(s"go=${freq.getOrElse("go", 0)} | $top")',
          expectedOutput: 'go=2 | GO,SCALA',
          lineByLine: [{ line: 'words.groupMapReduce(identity)(_ => 1)(_ + _)', explanation: 'Counts frequencies cleanly in one linear pass with zero intermediate List allocations!' }],
          exercise: {
            title: 'Single-Pass `groupMapReduce` + Safe Map `getOrElse`',
            question: 'Given `val txs = Vector(("api", 10), ("db", 25), ("api", 15))`, compute totals via `txs.groupMapReduce(_._1)(_._2)(_ + _)`, sort keys, format `"k=v"`, and print `"api=25 db=25"`.',
            requirements: ['Use groupMapReduce cleanly without mutable HashMap'],
            starterCode: '@main def runColEx(): Unit =\n  val txs = Vector(("api", 10), ("db", 25), ("api", 15))\n  // Aggregate per category via groupMapReduce, sort keys, join " "\n  println("")',
            hint: 'val m = txs.groupMapReduce(_._1)(_._2)(_ + _)\nprintln(m.keys.toVector.sorted.map(k => s"$k=${m(k)}").mkString(" "))',
            testCases: [{ input: '(none)', expectedOutput: 'api=25 db=25' }],
            solutionCode: '@main def runColEx(): Unit =\n  val txs = Vector(("api", 10), ("db", 25), ("api", 15))\n  val m = txs.groupMapReduce(_._1)(_._2)(_ + _)\n  println(m.keys.toVector.sorted.map(k => s"$k=${m(k)}").mkString(" "))',
            solutionExplanation: '`groupMapReduce` collapses what used to take `groupBy` + `.view.mapValues(_.map(_._2).sum)` cleanly into one pass!'
          },
          mcqs: [
            { q: 'Why does `for i <- 0 until xs.length do use(xs(i))` crawl at `O(n^2)` if `xs` is `List` vs `Vector`?', opts: ['JVM GC', '`List(i)` traverses linked nodes linearly `O(i)` on EVERY lookup, whereas `Vector(i)` uses a 32-way trie running in `O(1)` effective time!', 'List isn’t indexed', 'Boxing ints'], ans: 1, exp: 'Use `Vector` (default `IndexedSeq`) for indexed access or `foreach`/`map` for `List`!' },
            { q: 'What throws if `Map("a" -> 1)("b")` runs vs `Map("a" -> 1).get("b")`?', opts: ['Returns null', '`m("b")` throws `NoSuchElementException`, whereas `m.get("b")` cleanly returns `Option[Int]` (`None`)!', 'Both return None', 'Returns 0'], ans: 1, exp: 'NEVER index Scala Maps blindly with `m(k)` on untrusted keys—use `.get(k)` or `.getOrElse(k, d)`!' },
            { q: 'Why pick `xs.view.filter(...).map(...).headOption` over `xs.filter(...).map(...).headOption`?', opts: ['Thread parallel', '`.view` creates lazy fusion—stopping after the 1st matching element without allocating two intermediate Vectors!', 'Sorts list', 'Mutable view'], ans: 1, exp: '`.view` eliminates redundant intermediate passes cleanly.' },
            { q: 'What replaced the confusing `xs.flatMap(f)` pattern when splitting lists of lists or filtering Options inside Collections?', opts: ['`.collect` (`xs.collect { case x if x > 0 => x * 2 }` filters AND maps in 1 readable partial function!)', '.flatten only', '.zip', '.scan'], ans: 0, exp: '`collect` fuses type-matching / guard-filtering + mapping cleanly in one step!' },
            { q: 'What distinguishes `LazyList.from(1)` (Scala 2.13+/3) from old deprecated `Stream`?', opts: ['Requires Spark', '`LazyList` makes BOTH head AND tail lazy (old `Stream` eagerly evaluated its head causing subtle memory/init traps)!', 'Infinite disallowed', 'Mutable list'], ans: 1, exp: 'Just avoid holding references to the head `val all = ...` if infinite lists should garbage-collect cleanly.' }
          ]
        },
        {
          id: 'scala-recursion-tailrec',
          title: 'Recursion, Compiler-Verified `@tailrec` Loops & Memoized DP',
          chapterTitle: 'Chapter 2: Collections & Functional Modeling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Why put @scala.annotation.tailrec on every recursive loop!', 'Accumulator helper pattern def loop(xs, acc)', 'Scala compiles @tailrec cleanly into a fast JVM while loop (zero StackOverflowError!)', 'Avoiding naive O(2^n) exponential tree calls'],
          shortSummary: 'Eliminate `StackOverflowError` AND gain `while`-loop JVM speed cleanly using **`@tailrec`** accumulator helpers verified strictly by the Scala compiler.',
          whyImportant: 'Unlike Java/Python/Ruby, Scala compiles tail-recursive functions directly down into a **constant-stack JVM `while` jump**—AND annotating **`@tailrec`** forces the compiler to REJECT any accidental non-tail call immediately!',
          realWorldUse: 'Immutable functional state loops, stream parsers, and safe millions-deep reductions without `var` loops.',
          explanation: [
            'Adding **`@tailrec`** verifies the recursive step is the absolute LAST operation (not `n * fact(n - 1)` which multiplies AFTER returning!). Rewrite using an accumulator helper (`loop(n - 1, acc * n)`)!',
            'Note the helper must be `private` or local `def loop(...)` (or inside a `final` class) so subclasses can’t override it and break tail-call elimination.'
          ],
          howItWorks: 'The bytecode emitted for `@tailrec def sum(xs: List[Int], acc: Int)` uses zero extra JVM stack frames even on a 1,000,000-element `List`!',
          syntax: '@scala.annotation.tailrec\ndef go(n: Int, acc: Long): Long =\n  if n <= 1 then acc else go(n - 1, acc * n)',
          keyRules: ['ALWAYS attach `@scala.annotation.tailrec` to intended tail-recursive functions so typos fail at compile time!', 'Use an inner `def loop(...)` accumulator keeping public API signatures clean (`def sum(xs: List[Int]): Int`).', 'Keep non-tail tree recursion (2 recursive branches like `fib`) bounded cleanly via DP arrays/Maps (`memo`).'],
          commonMistakes: ['Writing `1 + count(t)` expecting `@tailrec` (`1 + ...` executes AFTER `count(t)` returns—fails compile with `@tailrec`!).', 'Putting `@tailrec` directly on an overridable non-final class method (`could not optimize @tailrec: method is neither private nor final`).'],
          terminology: [{ term: '@tailrec Annotation', definition: 'Compile-time proof ensuring scalac rewrites self-recursion into an O(1)-stack JVM loop.' }],
          code: 'import scala.annotation.tailrec\ndef sumList(xs: List[Int]): Int =\n  @tailrec def loop(rem: List[Int], acc: Int): Int = rem match\n    case Nil => acc\n    case h :: t => loop(t, acc + h)\n  loop(xs, 0)\n@main def runRec(): Unit =\n  println(sumList(List(10, 20, 30)))',
          expectedOutput: '60',
          lineByLine: [{ line: 'case h :: t => loop(t, acc + h)', explanation: 'Pure tail call verified cleanly by `@tailrec` compiling into an O(1)-stack loop!' }],
          exercise: {
            title: '`@tailrec` Factorial Accumulator',
            question: 'Write `def fact(n: Int): Long` with inner `@tailrec def loop(k: Int, acc: Long): Long = if k <= 1 then acc else loop(k - 1, acc * k)`. Print `"${fact(5)} ${fact(0)}"` -> `"120 1"`.',
            requirements: ['Annotate inner helper with @tailrec and compile cleanly'],
            starterCode: 'import scala.annotation.tailrec\ndef fact(n: Int): Long =\n  // Implement @tailrec helper loop(k, acc)\n  1L\n@main def runFact(): Unit =\n  println(s"${fact(5)} ${fact(0)}")',
            hint: '@tailrec def loop(k: Int, acc: Long): Long = if k <= 1 then acc else loop(k - 1, acc * k)\nloop(n, 1L)',
            testCases: [{ input: '(none)', expectedOutput: '120 1' }],
            solutionCode: 'import scala.annotation.tailrec\ndef fact(n: Int): Long =\n  @tailrec def loop(k: Int, acc: Long): Long =\n    if k <= 1 then acc else loop(k - 1, acc * k)\n  loop(n, 1L)\n@main def runFact(): Unit =\n  println(s"${fact(5)} ${fact(0)}")',
            solutionExplanation: 'Accumulator `acc * k` eliminates pending stack multiplications enabling `O(1)` stack space.'
          },
          mcqs: [
            { q: 'Why does `@tailrec def len(xs: List[Int]): Int = xs match { case Nil => 0; case _ :: t => 1 + len(t) }` FAIL to compile?', opts: ['Syntax error', 'Addition `1 + len(t)` waits on the stack AFTER `len(t)` returns—so it is NOT tail-recursive!', 'Match forbids @tailrec', 'Needs Long'], ans: 1, exp: 'Pass `acc + 1` forward cleanly into `loop(t, acc + 1)`!' },
            { q: 'Why annotate intended tail-recursive loops explicitly with `@scala.annotation.tailrec`?', opts: ['Required for recursion', 'Forces the compiler to catch accidental non-tail edits immediately rather than crashing later with `StackOverflowError` in production!', 'Unlocks multi-threading', 'Zero effect'], ans: 1, exp: 'Compile-time proof replaces silent stack growth bugs.' },
            { q: 'Wait—what error occurs if you mark a public non-final class method `@tailrec` directly?', opts: ['No error', 'Compiler rejects it unless `private` or `final` because subclasses could override it and defeat static self-jump optimization!', 'Runs slower', 'JVM throws'], ans: 1, exp: 'Put `@tailrec` cleanly on a `private` or nested local `def loop(...)`!' },
            { q: 'Does Scala’s `@tailrec` automatically eliminate stack frames for MUTUAL recursion (`isEven(n)` calling `isOdd(n-1)`)?', opts: ['Yes, always', 'No! `@tailrec` optimizes DIRECT self-calls only—use `scala.util.control.TailCalls.TailRec` trampolines for mutual recursion!', 'Only Scala 2', 'Automatically inlined'], ans: 1, exp: '`TailRec` (`done`/`tailcall`) handles arbitrary mutual tail jumps safely in heap thunks!' },
            { q: 'When solving overlapping recursion like `fib(50)` (`fib(n-1) + fib(n-2)`), which fixes `O(2^n)` slowness?', opts: ['Adding @tailrec directly', 'Dynamic programming (`var a = 0L; var b = 1L` loop or `memo` map) collapsing to `O(n)`!', 'LazyList without seed', 'Increasing Xss'], ans: 1, exp: 'Two-variable iterative `@tailrec def fib(n, a, b)` computes Fibonacci cleanly in `O(n)` time and `O(1)` stack!' }
          ]
        },
        {
          id: 'scala-classes-case-objects',
          title: 'Classes, Immutable `case class`es, Companion `object`s & `.copy(...)`',
          chapterTitle: 'Chapter 3: Algebraic Modeling & Error Handling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['case class auto equals, hashCode, toString, unapply, .copy()', 'Never mutate vars inside case classes!!', 'Companion object Smart Constructors & private val constructor', 'Singleton objects replacing Java static methods'],
          shortSummary: 'Model domain data concisely with immutable `case class`es (free `.copy`, structural `==`, pattern matching), singletons (`object`), and validated companion factory `apply` methods.',
          whyImportant: 'Scala separates static members cleanly into **`object` Companions** while **`case class User(id: Int, name: String)`** replaces 60 lines of Java boilerplate (`equals`/`hashCode`/`toString`/`getters`/pattern matching) in 1 line!',
          realWorldUse: 'Spark Dataset typed schemas, immutable DTO/Event records, and private constructor Smart Factories (`Money.create`).',
          explanation: [
            'Every **`case class`** generates structural `equals`/`hashCode`, readable `toString`, `.copy(field = newVal)`, and `unapply` extraction automatically—just NEVER declare `var` fields inside a `case class` (mutating fields after `Set`/`Map` insertion breaks hashes!).',
            'Use a **`private` primary constructor** paired with companion `object T { def from(x): Either[String, T] = ... }` (**Smart Constructor**) to guarantee impossible invalid domain values never exist!'
          ],
          howItWorks: 'Since Scala 3, `new` keyword is completely optional on normal classes too (`User(1, "Ada")`), via Universal Apply Methods!',
          syntax: 'case class Item(sku: String, cents: Int)\nval updated = item.copy(cents = 900)',
          keyRules: ['Keep ALL `case class` parameters immutable (`val`, default)—no `var` fields inside case classes.', 'Put factory/validation constructors inside companion `object` (`def parse(...)`).', 'Make `case class` inheritance closed (`final case class`)—NEVER extend one `case class` from another `case class`!'],
          commonMistakes: ['Putting `var count: Int` inside a `case class` used as a `Map` key or Spark key causing vanishing keys!', 'Writing `case class Sub(...) extends SuperCase(...)` breaking symmetric `equals()` (forbidden cleanly!).'],
          terminology: [{ term: 'Smart Constructor', definition: 'Making a `case class` constructor private and forcing construction through companion validation (`def make(...): Either[Err, T]`).' }],
          code: 'case class User(id: Int, role: String)\n@main def runCC(): Unit =\n  val u1 = User(1, "free")\n  val u2 = u1.copy(role = "pro")\n  println(s"${u1 == User(1, "free")} | $u2")',
          expectedOutput: 'true | User(1,pro)',
          lineByLine: [{ line: 'u1.copy(role = "pro")', explanation: 'Clones immutable `u1` changing ONLY `role` cleanly with zero shared mutation!' }],
          exercise: {
            title: 'Case Class `.copy` & Companion Factory',
            question: 'Define `case class CartItem(sku: String, cents: Int)` and companion `object CartItem { def safe(sku: String, cents: Int): CartItem = CartItem(sku.trim.toUpperCase, math.max(0, cents)) }`. Print `CartItem.safe("  a1 ", -5)` -> `"CartItem(A1,0)"`.',
            requirements: ['Use case class and companion object factory method cleanly'],
            starterCode: 'case class CartItem(sku: String, cents: Int)\nobject CartItem:\n  def safe(sku: String, cents: Int): CartItem =\n    CartItem("", 0) // Normalize sku & clamp cents >= 0\n\n@main def runCart(): Unit =\n  println(CartItem.safe("  a1 ", -5))',
            hint: 'CartItem(sku.trim.toUpperCase, math.max(0, cents))',
            testCases: [{ input: '(none)', expectedOutput: 'CartItem(A1,0)' }],
            solutionCode: 'case class CartItem(sku: String, cents: Int)\nobject CartItem:\n  def safe(sku: String, cents: Int): CartItem =\n    CartItem(sku.trim.toUpperCase, math.max(0, cents))\n\n@main def runCart(): Unit =\n  println(CartItem.safe("  a1 ", -5))',
            solutionExplanation: 'Companion factories keep domain normalization centralized cleanly next to data definitions.'
          },
          mcqs: [
            { q: 'Why NEVER store mutable `var` fields inside a Scala `case class`?', opts: ['Doesn’t compile', '`case class` generates `hashCode`/`equals` from fields—mutating a `var` breaks `Set`/`HashMap` membership silently AND breaks thread safety!', 'Blocks .copy', 'Slows Spark'], ans: 1, exp: 'Keep `case class` fields immutable cleanly always; evolve state via `.copy(...)`!' },
            { q: 'Where does a Scala developer place factory constructors and constants corresponding to Java `static` members?', opts: ['inside class static {}', 'Inside a companion `object Foo` in the exact same `.scala` file cleanly!', 'global package only', 'abstract trait'], ans: 1, exp: 'Companion objects also share access to `private` constructors cleanly.' },
            { q: 'Notice Scala 3 Universal Apply: can you instantiate regular class `class Person(name: String)` cleanly as `Person("Ada")` WITHOUT `new`?', opts: ['Syntax error', 'Yes! Scala 3 automatically accepts constructor calls without `new` consistently!', 'Only case classes', 'Only Java classes'], ans: 1, exp: 'Cleaner construction matches `case class` ergonomics everywhere.' },
            { q: 'Notice `case class Email private (value: String)`—what trap catches callers trying `email.copy(value = "INVALID")` EVEN when the constructor is `private`?!', opts: ['No trap, copy blocked', 'In Scala 2, auto-generated `.copy` bypassed validation invariants (fixed cleanly in Scala 3 via `private` constructors hiding `.copy`/`apply` too or `sealed abstract case class`)!', 'Creates null', 'Crash at runtime'], ans: 1, exp: 'Scala 3 fixed the old Scala 2 `.copy()` invariant bypass cleanly (`apply` and `copy` mirror constructor visibility!).' },
            { q: 'What guarantees `User(1, "Ada") == User(1, "Ada")` returns `true` automatically?', opts: ['String interning', '`case class` auto-synthesizes field-by-field `equals` and `hashCode` cleanly!', 'Reference address', 'JVM intrinsics'], ans: 1, exp: 'Normal `class` without `case` compares object identity unless overridden.' }
          ]
        },
        {
          id: 'scala-traits-enums',
          title: 'Scala 3 `enum` ADTs, `trait` Composition, Type Classes (`given`/`using`)',
          chapterTitle: 'Chapter 3: Algebraic Modeling & Error Handling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Scala 3 concise enum (simple & parameterized ADT cases!)', 'Traits with parameters (Scala 3) & mixin linearization', 'given / using contextual Type Classes (Cats/ZIO foundation!)', 'Exhaustive sealed / enum switching'],
          shortSummary: 'Model closed algebraic data types in 3 crisp lines via Scala 3 **`enum`**, compose traits cleanly, and write modular polymorphic abstractions with **`given`/`using`** type classes.',
          whyImportant: 'Scala 3 replaces verbose 15-line `sealed trait ... extends` hierarchies cleanly with **parameterized `enum` ADTs** (`enum PayState: case Draft; case Paid(amt: Int)`)—AND introduces clean **`given`/`using`** replacing noisy Scala 2 `implicit`s!',
          realWorldUse: 'JSON codecs (`given Encoder[User]`), ZIO/Cats Effect service dependencies (`using ExecutionContext`), and exhaustive domain state enums.',
          explanation: [
            '**Scala 3 `enum`** supports BOTH simple constants (`case Red, Green`) AND parameterized ADT variants (`case Paid(cents: Int)`) in one super-readable block with automatic exhaustive `match` checking!',
            '**`given` + `using`** implements ad-hoc **Type Classes** cleanly (`trait Show[A]` + `given Show[Int]`)—adding behavior to third-party types retroactively without inheritance!'
          ],
          howItWorks: '`trait Logger { def log(s: String): Unit }` mixes cleanly cleanly with `extends` / `with` using C3-like linearization (`rightmost wins`).',
          syntax: 'enum Res[+T]:\n  case Ok(v: T)\n  case Err(msg: String)',
          keyRules: ['Use Scala 3 `enum` cleanly for new Algebraic Data Types (ADTs).', 'Mark type-class instances explicitly with `given` and context params with `using` (`implicit` is legacy Scala 2).', 'Write exhaustive `match` checks on `enum`/`sealed` ADTs cleanly avoiding catch-all `_` so missing new cases warn immediately!'],
          commonMistakes: ['Writing catch-all `case _ => ...` inside switches over closed `enum`s—masking compiler warnings when new enum cases are added later!'],
          terminology: [
            { term: 'Type Class (given/using)', definition: 'Parametric polymorphism pattern defining capabilities (`trait Encoder[T]`) cleanly separated from concrete data types.' },
            { term: 'Scala 3 Parameterized enum', definition: 'Succinct declaration unifying simple enums and sealed Algebraic Data Type variants.' }
          ],
          code: 'enum Order:\n  case Draft\n  case Paid(cents: Int)\ndef desc(o: Order): String = o match\n  case Order.Draft => "draft"\n  case Order.Paid(c) => s"paid:$c"\n@main def runEnum(): Unit =\n  println(s"${desc(Order.Draft)} | ${desc(Order.Paid(500))}")',
          expectedOutput: 'draft | paid:500',
          lineByLine: [{ line: 'case Order.Paid(c) => s"paid:$c"', explanation: 'Extracts typed payload cleanly with full compile-time exhaustiveness verified!' }],
          exercise: {
            title: 'Scala 3 Type Class (`given`/`using`) + `enum` ADT',
            question: 'Write `trait Formatter[A]: extension (a: A) def fmt: String` and `given Formatter[Int] with { extension (n: Int) def fmt = s"#$n" }`. Add `def show[A](v: A)(using Formatter[A]): String = v.fmt`, printing `show(42)` -> `"#42"`.',
            requirements: ['Use trait extension, given instance, and using context bound cleanly'],
            starterCode: 'trait Formatter[A]:\n  extension (a: A) def fmt: String\n\n// Define given Formatter[Int] returning s"#$n"\ndef show[A](v: A)(using Formatter[A]): String = v.fmt\n\n@main def runTC(): Unit =\n  println(show(42))',
            hint: 'given Formatter[Int] with\n  extension (n: Int) def fmt: String = s"#$n"',
            testCases: [{ input: '(none)', expectedOutput: '#42' }],
            solutionCode: 'trait Formatter[A]:\n  extension (a: A) def fmt: String\n\ngiven Formatter[Int] with\n  extension (n: Int) def fmt: String = s"#$n"\n\ndef show[A](v: A)(using Formatter[A]): String = v.fmt\n\n@main def runTC(): Unit =\n  println(show(42))',
            solutionExplanation: '`given`/`using` resolves compile-time polymorphic behavior cleanly with zero wrapper subclasses.'
          },
          mcqs: [
            { q: 'What Scala 3 pair cleanly replaced overloaded Scala 2 `implicit val` / `implicit def` / `implicit param` keywords?', opts: ['static / inject', '`given` (defines canonical instances) and `using` (consumes context parameters!)', 'provide / need', 'context / impl'], ans: 1, exp: '`given`/`using` separates implicit *definitions* cleanly from *conversions* and parameters.' },
            { q: 'Notice `enum State: case Loading; case Ready(n: Int)`: why OMIT `case _ =>` when writing `state match`?', opts: ['Faster bytecode', 'Leaving off `_` makes the compiler alert you immediately if anyone later adds `case Failed`!', 'Syntax rule in Scala 3', 'Avoids stack frames'], ans: 1, exp: 'Let the compiler enforce ADT completeness across your entire app!' },
            { q: 'When mixing `class App extends Base with M1 with M2`, if BOTH `M1` and `M2` override `greet` with `super.greet`, which runs first?', opts: ['M1', '`M2` runs FIRST (right-to-left stackable trait linearization!), calling `super.greet` down into `M1`!', 'Alphabetical', 'Compile clash'], ans: 1, exp: 'Scala trait linearization executes mixins cleanly from right to left.' },
            { q: 'What Scala 3 enhancement lets `trait Greeting(val prefix: String)` accept constructor parameters cleanly (previously forbidden in Scala 2)?', opts: ['No change', '**Trait parameters** directly on `trait Name(...)` cleanly replacing early-initializer hacks!', 'Requires abstract val', 'Companion class'], ans: 1, exp: 'Only concrete classes pass trait constructor arguments cleanly once in inheritance chains.' },
            { q: 'How do you summon an in-scope `given Ordering[Int]` inside a Scala 3 generic function?', opts: ['implicitly[T]', '`summon[Ordering[Int]]` cleanly replaces verbose Scala 2 `implicitly`!', 'findGiven[T]', 'getImplicit'], ans: 1, exp: '`summon[T]` is clear and concise.' }
          ]
        },
        {
          id: 'scala-option-either',
          title: 'Typed Failures Without Nulls: `Option`, `Either[Err, Val]`, `Try` & Non-Null Safety',
          chapterTitle: 'Chapter 3: Algebraic Modeling & Error Handling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['NEVER Option.get!! Always getOrElse / fold / match / map', 'Option(nullableJavaVal) wraps Java nulls safely into None!', 'Either[String, A] right-biased typed domain errors', 'Try { ... } wrapping throwing Java/JVM APIs'],
          shortSummary: 'Eliminate null-pointer crashes and unexpected exceptions using `Option`, `Either` (typed domain errors), and `Try` (for throwing Java libraries) — NEVER calling `.get`!',
          whyImportant: 'Top Scala cardinal sin: calling **`opt.get`**! Calling `.get` on `None` crashes with **`NoSuchElementException`**, defeating the entire reason `Option` exists!! ALWAYS use `.getOrElse`, `.fold`, `.map`, or `match`!',
          realWorldUse: 'Safe Java library wrapping (`Option(javaVal)`, `Try(...)`), typed API error chains (`Either[ApiErr, Dto]`), and Scala 3 `-Yexplicit-nulls`.',
          explanation: [
            '**`Option(javaNullable)`** converts `null` safely to `None` cleanly (`Option(null) == None`, NEVER `Some(null)`!).',
            '**`Either[E, A]`** is **right-biased** since Scala 2.12+: `.map`, `.flatMap`, and `for/yield` automatically transform `Right(val)` while short-circuiting `Left(err)`!'
          ],
          howItWorks: '`Try { throwingJavaCall() }.toEither` captures non-fatal `Throwable`s (`NonFatal`—never swallowing `OutOfMemoryError` or `InterruptedException`!) cleanly.',
          syntax: 'def parse(s: String): Either[String, Int] =\n  s.toIntOption.toRight(s"Bad int: $s")',
          keyRules: ['FORBID calling `.get` on `Option` or `Try`—enable WartRemover/linter errors on `.get`!', 'Use `Option(nullableFromJava)` rather than `Some(nullableFromJava)` (`Some(null)` puts null back inside!).', 'Wrap throwing JVM/File code cleanly with `scala.util.Try { ... }` (never catch `Throwable` blindly catching JVM fatal `Error`s!).'],
          commonMistakes: ['Writing `Some(javaMap.get("k"))` producing broken `Some(null)` when `k` is absent—ALWAYS write `Option(javaMap.get("k"))`!', 'Writing `opt.get` inside production code instead of `opt.getOrElse(...)` or `opt.fold(...)`!'],
          terminology: [{ term: 'NonFatal Filter', definition: '`scala.util.control.NonFatal` / `Try` catches recoverable errors while letting JVM fatal `OutOfMemoryError` and thread interrupts propagate safely.' }],
          code: 'import scala.util.Try\ndef divide(a: String, b: String): Either[String, Int] =\n  for\n    x <- a.toIntOption.toRight("bad_a")\n    y <- b.toIntOption.toRight("bad_b").filterOrElse(_ != 0, "div0")\n  yield x / y\n@main def runEither(): Unit =\n  println(s"${divide("20", "4")} | ${divide("20", "0")} | ${Option(null)}")',
          expectedOutput: 'Right(5) | Left(div0) | None',
          lineByLine: [{ line: '.toRight("bad_b").filterOrElse(_ != 0, "div0")', explanation: 'Converts `Option` cleanly into typed domain `Either[String, Int]` failing fast with crisp error messages!' }],
          exercise: {
            title: 'Zero-`.get` `Either` Validation Pipeline',
            question: 'Write `def parsePort(s: String): Either[String, Int] = s.toIntOption.toRight("NaN").filterOrElse(p => p >= 1 && p <= 65535, "range")` and fold result to string (`_.fold(e => s"ERR:$e", v => s"PORT:$v")`). Print calls for `"8080"`, `"abc"`, `"0"` -> `"PORT:8080 | ERR:NaN | ERR:range"`.',
            requirements: ['Use Option.toRight, filterOrElse, and fold cleanly without .get'],
            starterCode: 'def parsePort(s: String): String =\n  // Parse to Int Option -> toRight("NaN") -> filterOrElse range -> fold\n  ""\n\n@main def runPort(): Unit =\n  println(List("8080", "abc", "0").map(parsePort).mkString(" | "))',
            hint: 's.toIntOption.toRight("NaN").filterOrElse(p => p >= 1 && p <= 65535, "range").fold(e => s"ERR:$e", v => s"PORT:$v")',
            testCases: [{ input: '(none)', expectedOutput: 'PORT:8080 | ERR:NaN | ERR:range' }],
            solutionCode: 'def parsePort(s: String): String =\n  s.toIntOption.toRight("NaN").filterOrElse(p => p >= 1 && p <= 65535, "range").fold(e => s"ERR:$e", v => s"PORT:$v")\n\n@main def runPort(): Unit =\n  println(List("8080", "abc", "0").map(parsePort).mkString(" | "))',
            solutionExplanation: 'Chainable Option/Either combinators validate bounds clearly with zero exceptions or nulls.'
          },
          mcqs: [
            { q: 'Why does `Some(System.getenv("MISSING_VAR"))` defeat Scala null safety compared to `Option(System.getenv("MISSING_VAR"))`?', opts: ['Syntax error', '`Some(null)` literally wraps a `null` inside `Some`, crashing downstream `.map(_.trim)` with NPE—whereas `Option(null)` safely creates `None`!', 'getenv never returns null', 'Throws SecurityError'], ans: 1, exp: 'Always wrap nullable Java return values with `Option(...)`, NEVER `Some(...)`!' },
            { q: 'What happens if an `OutOfMemoryError` fires inside `Try { ... }`?', opts: ['Swallowed into Failure', '`Try` ONLY catches `NonFatal` exceptions—fatal JVM `Error`s propagate properly cleanly!', 'Converted to None', 'Ignored'], ans: 1, exp: 'Whereas Java `catch (Throwable)` swallows `OutOfMemoryError`, Scala `Try` keeps JVM healthy.' },
            { q: 'Which single `Option` method combines BOTH `None` default AND `Some` transform cleanly (`_.fold(emptyVal)(fn)`)?', opts: ['mapOr', '`fold(defaultVal)(x => ...)` (curried `(ifEmpty)(f)` cleanly handles both cases without `.get`!)', 'getOrNull', 'flatten'], ans: 1, exp: '`opt.fold("empty")(n => s"n=$n")` is completely null-safe and `.get`-free.' },
            { q: 'Compare `opt.orElse(backupOpt)` vs `opt.getOrElse(defaultVal)`:', opts: ['Identical', '`orElse` accepts a fallback `Option[A]` keeping `Option` context intact; `getOrElse` unwraps to plain value `A` cleanly!', 'Both unwrap', 'Both return Option'], ans: 1, exp: 'Chain fallback sources via `primaryOpt.orElse(envOpt).getOrElse(default)`!' },
            { q: 'Since Scala 2.12+, how does `Either[E, A]` behave inside `for ... yield`?', opts: ['Requires .right projection', 'Right-biased directly: `Right` continues cleanly while the first `Left(e)` short-circuits immediately!', 'Left-biased', 'Throws on Left'], ans: 1, exp: 'Modern `Either` supports `.map`/`.flatMap` directly cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'scala-m3-intermediate',
      title: 'Module 3: File/Path I/O, Dates/Regex, JSON, Concurrency (`Future`/Spark) & Memory',
      description: 'Safe File I/O (`Using`), Java `java.time` & Regex extractors, Packages/Modules, HTTP/JSON codecs, JDBC/Doobie/Slick safety, Asynchronous `Future` & Spark/Concurrency optimization, and JVM/GC performance.',
      topics: [
        {
          id: 'scala-files-using-paths',
          title: 'Safe Resource Management (`scala.util.Using`), NIO `Path`s & Streaming Files',
          chapterTitle: 'Chapter 3: Algebraic Modeling & Error Handling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['scala.util.Using automatic close (ARM / try-with-resources)', 'os-lib / java.nio.file.Path safe resolution', 'Lazy Source.getLines streaming without OOM', 'Path traversal containment validation'],
          shortSummary: 'Close file/DB handles automatically on both normal exit and exceptions using `scala.util.Using`, stream large files line-by-line via `Source.getLines`, and prevent directory traversal.',
          whyImportant: 'Calling **`Source.fromFile(path).mkString`** directly WITHOUT `Using(...)` leaks open OS file descriptors whenever loops exit or throw, exhausting `ulimit` handles under load!!',
          realWorldUse: 'CSV ETL pipelines, log processors, and NIO safe asset upload handling.',
          explanation: [
            '**`Using(Source.fromFile(path)) { src => ... }`** guarantees `.close()` executes cleanly even if parsing throws midway, returning a safe `Try[T]`!',
            'Prevent directory traversal (`../../etc/passwd`) by resolving `.normalize()` on `java.nio.file.Path` and checking `resolved.startsWith(baseDir.normalize())`!'
          ],
          howItWorks: '`Using.Manager { use => val a = use(openA()); val b = use(openB()); ... }` closes multiple coupled streams cleanly in reverse order!',
          syntax: 'Using(Source.fromFile(path)) { s => s.getLines().take(10).toVector }',
          keyRules: ['Always manage `AutoCloseable` handles (`Source`, `Connection`, `InputStream`) via `scala.util.Using`.', 'Remember `.getLines()` returns a LAZY `Iterator[String]`—consume or fold it INSIDE the `Using` block BEFORE `Source` closes!', 'Validate `.normalize().startsWith(root.normalize())` on user-provided relative file paths.'],
          commonMistakes: ['Returning `Using(Source.fromFile(p))(_.getLines())` returning an `Iterator` AFTER `Using` ALREADY closed the underlying file handle (`Stream closed` crash!)!'],
          terminology: [{ term: 'Consumed-Before-Close Rule', definition: 'Lazy file line `Iterator`s must be collected or folded INSIDE the `Using` scope before automatic handle closing.' }],
          code: 'import java.nio.file.Paths\ndef safeSub(base: String, rel: String): String =\n  val b = Paths.get(base).toAbsolutePath.normalize\n  val t = b.resolve(rel).normalize\n  if t.startsWith(b) then t.toString else "REJECT"\n@main def runPath(): Unit =\n  println(s"${safeSub("/srv/app", "ok.txt").endsWith("ok.txt")} | ${safeSub("/srv/app", "../secret")}")',
          expectedOutput: 'true | REJECT',
          lineByLine: [{ line: 't.startsWith(b)', explanation: 'Verifies normalized canonical path cannot escape parent base directory cleanly!' }],
          exercise: {
            title: 'Path Traversal Check & Safe `Using` Reader',
            question: 'Write `safeReadCheck(base: String, rel: String): Boolean` using `java.nio.file.Paths`: resolve `rel` against `base.normalize()` and return `target.startsWith(baseNorm)`. Print `"${safeReadCheck("/var/data", "logs/a.log")} ${safeReadCheck("/var/data", "../../etc")}"` -> `"true false"`.',
            requirements: ['Use java.nio.file.Paths normalize and Path#startsWith cleanly (not String#startsWith!)'],
            starterCode: 'import java.nio.file.Paths\ndef safeReadCheck(base: String, rel: String): Boolean =\n  // Compare Path normalize + Path#startsWith\n  false\n\n@main def runNIO(): Unit =\n  println(s"${safeReadCheck("/var/data", "logs/a.log")} ${safeReadCheck("/var/data", "../../etc")}")',
            hint: 'val b = Paths.get(base).toAbsolutePath.normalize; val t = b.resolve(rel).normalize; t.startsWith(b)',
            testCases: [{ input: '(none)', expectedOutput: 'true false' }],
            solutionCode: 'import java.nio.file.Paths\ndef safeReadCheck(base: String, rel: String): Boolean =\n  val b = Paths.get(base).toAbsolutePath.normalize\n  val t = b.resolve(rel).normalize\n  t.startsWith(b)\n\n@main def runNIO(): Unit =\n  println(s"${safeReadCheck("/var/data", "logs/a.log")} ${safeReadCheck("/var/data", "../../etc")}")',
            solutionExplanation: '`Path#startsWith(Path)` checks path segments properly so `/var/data_evil` NEVER falsely matches `/var/data`!'
          },
          mcqs: [
            { q: 'What bug crashes `val lines = Using(Source.fromFile("a.txt"))(_.getLines()).get; lines.toVector`?', opts: ['OOM', '`getLines()` is lazy, and `Using` closed the file BEFORE `lines.toVector` ran—fold or `.toVector` INSIDE the `Using` block!', 'Syntax error', 'UTF-8 mismatch'], ans: 1, exp: 'Never return lazy resource-backed iterators out of `Using(...)`!' },
            { q: 'Why does Java NIO `Path.startsWith(Path)` beat raw `pathStr.startsWith(baseStr)` cleanly?', opts: ['Faster CPU', '`"/srv/app_secret".startsWith("/srv/app")` is TRUE for Strings yet FALSE cleanly for `Path#startsWith` segment checks!', 'Follows symlinks', 'Auto creates dir'], ans: 1, exp: 'Segment-aware `Path#startsWith` prevents sibling directory bypasses.' },
            { q: 'How do you manage 3 `AutoCloseable` database/file streams together safely in stdlib Scala 2.13+/3?', opts: ['Nested 3 try-finally blocks', '`Using.Manager { use => val a = use(openA()); val b = use(openB()); ... }`!', 'finalize()', 'Source.closeAll'], ans: 1, exp: 'Closes registered handles in reverse allocation order even if secondary steps fail.' },
            { q: 'Notice `Source.fromFile("big.csv")`: what must you always pass if the file charset could differ from host OS defaults?', opts: ['"UTF-8" explicitly (`Source.fromFile(path, "UTF-8")`)!', 'Nothing', 'binary flag', 'JVM flag'], ans: 0, exp: 'OS defaults vary (Windows vs Linux); pass `"UTF-8"` explicitly.' },
            { q: 'Wait—why pass `"big.csv"` lines lazily via `.getLines().foldLeft(...)` inside `Using` instead of `.mkString`?', opts: ['No UTF-8 in mkString', 'Processes gigabyte files cleanly in `O(1)` memory instead of loading the entire file into JVM heap!', 'Faster disk', 'Drops blanks'], ans: 1, exp: 'Streaming avoids `OutOfMemoryError` on production logs.' }
          ]
        },
        {
          id: 'scala-dates-regex',
          title: 'Dates (`java.time.Instant`/`Duration`) & Regex Extractors (`case re(...)`)',
          chapterTitle: 'Chapter 4: Scala Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['java.time.Instant / ZonedDateTime UTC discipline', 'scala.concurrent.duration._ (5.seconds)', 'Regex unapply extractors right inside match!', 'Escaping anchors & .r raw strings'],
          shortSummary: 'Handle UTC instants cleanly with `java.time.Instant`, parse inputs with Scala’s first-class **Regex Extractor patterns** (`case Ver(maj, min) =>`), and time tasks cleanly with `scala.concurrent.duration`.',
          whyImportant: 'Scala Regex objects double directly as **`match` extractors**: write `val Ver = raw"v(\\d+)\\.(\\d+)".r` and pattern-match **`case Ver(maj, min) => ...`** cleanly without verbose Java `Matcher.find()`/`group()` loops!',
          realWorldUse: 'Log line parsing, API timestamp handling (`Instant.now()`), and concise pattern validation.',
          explanation: [
            '**`raw"pattern".r`** compiles regex strings without escaping backslashes twice—and Scala’s `.r` generates an `unapplySeq` matching the WHOLE string (or `.unanchored` for substring find!).',
            'Use **`java.time.Instant`** (or `LocalDate` / `OffsetDateTime`) cleanly instead of broken legacy `java.util.Date`.'
          ],
          howItWorks: 'Notice by default `val Re = "(\\d+)".r` anchors full-string match inside `case Re(num) =>` (`"abc123"` does NOT match `Re` unless `.unanchored` is added!).',
          syntax: 'val Semver = raw"v(\\d+)\\.(\\d+)".r\ninput match { case Semver(m, n) => s"$m.$n"; case _ => "BAD" }',
          keyRules: ['Prefix regex literals with `raw"..."` (`raw"\\d+".r`).', 'Remember default `.r` extractor requires whole-string match inside `case Re(...) =>`; call `.r.unanchored` only when scanning substrings.', 'Store timestamps in `java.time.Instant` / UTC; parse safely inside `Try(...)`.'],
          commonMistakes: ['Writing `case Digits(d) =>` expecting substring extraction without `.r.unanchored` (full-string match fails silently!).', 'Using mutable 0-indexed-month `java.util.Date` / `Calendar` instead of `java.time`.'],
          terminology: [{ term: 'Regex unapply Extractor', definition: 'Built-in `.r` matcher allowing strings to be matched and capture groups extracted cleanly inside `match` cases.' }],
          code: 'import java.time.Instant\nval Semver = raw"v(\\d+)\\.(\\d+)".r\ndef parseVer(s: String): String = s match\n  case Semver(maj, min) => s"$maj:$min"\n  case _ => "BAD"\n@main def runRe(): Unit =\n  val ts = Instant.parse("2026-03-01T00:00:00Z").getEpochSecond\n  println(s"${parseVer("v3.4")} | ${parseVer("bad")} | ${ts > 0}")',
          expectedOutput: '3:4 | BAD | true',
          lineByLine: [{ line: 'case Semver(maj, min) => s"$maj:$min"', explanation: 'Binds regex capture groups `(\\d+)` cleanly straight into typed pattern variables!' }],
          exercise: {
            title: 'Regex Extractor Routing + Instant Compare',
            question: 'Define `val Route = raw"/users/(\\d+)".r` cleanly extracting integer ID (`id.toIntOption`), returning `s"UID:$id"` on match else `"404"`. Test `"/users/42"` and `"/users/abc"`, printing `"UID:42 | 404"`.',
            requirements: ['Use raw"".r Regex extractor directly inside match case'],
            starterCode: 'val Route = raw"/users/(\\d+)".r\ndef handle(p: String): String = p match\n  // Match Route(id) cleanly else "404"\n  case _ => "404"\n\n@main def runRouteRe(): Unit =\n  println(s"${handle("/users/42")} | ${handle("/users/abc")}")',
            hint: 'case Route(id) => s"UID:$id"',
            testCases: [{ input: '(none)', expectedOutput: 'UID:42 | 404' }],
            solutionCode: 'val Route = raw"/users/(\\d+)".r\ndef handle(p: String): String = p match\n  case Route(id) => s"UID:$id"\n  case _ => "404"\n\n@main def runRouteRe(): Unit =\n  println(s"${handle("/users/42")} | ${handle("/users/abc")}")',
            solutionExplanation: 'Anchored regex pattern verifies digits AND extracts the ID group atomically cleanly.'
          },
          mcqs: [
            { q: 'Why does `val Num = raw"(\\d+)".r; "id=42" match { case Num(n) => n; case _ => "MISS" }` evaluate `"MISS"`?!', opts: ['Needs .find', 'Scala `.r` extractors anchor full-string match by default—use `.r.unanchored` only when matching substrings inside `case`!', 'Raw string bug', 'Escape \\d'], ans: 1, exp: 'Anchored full-string default actually makes route & form validation safer!' },
            { q: 'Which modern `java.time` class represents a clean UTC machine epoch timestamp without local timezone or DST bugs?', opts: ['java.util.Date', '`java.time.Instant`', 'LocalDateTime', 'Calendar'], ans: 1, exp: '`LocalDateTime` has no zone offset; always store `Instant` (UTC) cleanly.' },
            { q: 'Wait—compile-time efficiency tip: should you write `raw"...".r` INSIDE a hot `map` loop running 1M rows?', opts: ['Yes, fast', 'No! Lift `private val Re = raw"...".r` ONCE outside the loop so the NFA regex compiles only once!', 'Scalac hoists always', 'JVM GC caches'], ans: 1, exp: 'Hoisting `.r` patterns to `val`s prevents compiling regexes repeatedly.' },
            { q: 'How do you destructure a `Date` string directly into variables `val s"$y-$m-$d" = "2026-05-01"` cleanly in Scala 3?', opts: ['Impossible', 'Scala 3 supports `case s"$y-$m-$d" =>` string-interpolator pattern matching built directly into `s`!', 'Only Java Matcher', 'Needs macro'], ans: 1, exp: 'Built-in `s"..."` pattern extraction handles simple structured splits without even compiling Regex!' },
            { q: 'Notice `scala.concurrent.duration._`: what crisp syntax writes a 5-second timeout cleanly?', opts: ['Duration(5000)', '`5.seconds` (strongly typed `FiniteDuration`, avoiding ambiguous millisecond vs second int units!)', 'Time.sec(5)', '5000L'], ans: 1, exp: 'Unit-safe `FiniteDuration` eliminates unit confusion (`timeoutMs` vs `timeoutSec`).' }
          ]
        },
        {
          id: 'scala-packages-modules',
          title: 'Packages, Wildcard Imports (`given` vs `*`), Top-Level Defs & Modular Code',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Scala 3 wildcard import _ replaced cleanly by *', 'Explicit given import rule (import Mod.given!)', 'Scala 3 top-level defs vs Scala 2 package objects', 'export clause cleanly composing delegation without inheritance!'],
          shortSummary: 'Organize clean Scala 3 modules with explicit imports (`*` and `given`), top-level definitions, and Scala 3 **`export`** delegation replacing boilerplate wrappers.',
          whyImportant: 'In Scala 3, **`import Pkg.*`** does NOT accidentally pull hidden `given` type classes into scope unless you explicitly write **`import Pkg.given`**—stopping mysterious invisible implicit conflicts!!',
          realWorldUse: 'Clean domain modules (`export repo.{find, save}` composition!), explicit type-class imports, and Scala 3 top-level helpers.',
          explanation: [
            '**`import Foo.*`** imports normal members cleanly (replaces Scala 2’s `_`); **`import Foo.given`** imports `given` instances separately so contextual scope stays predictable!',
            'Scala 3 **`export delegate.method`** delegates composition cleanly in 1 line without manual forwarding methods or fragile `extends`!'
          ],
          howItWorks: 'Notice `_` in imports is reserved solely for Scala 3 wildcards soon replaced by `*` (`import scala.collection.mutable.{Map as MMap}`).',
          syntax: 'import scala.util.Try\nexport store.{get, put}',
          keyRules: ['Use `import Pkg.*` and `import Pkg.{A as B}` in Scala 3 (instead of `_`/`=>`).', 'Remember `given` instances require explicit `import Pkg.given` when outside companion scope.', 'Favor `export field.*` delegation composition over inheriting implementation classes.'],
          commonMistakes: ['Writing `import Cats.implicits.*` forgetting `given` instances aren’t imported by `*` without `.given` in Scala 3!', 'Overusing `import` wildcards masking colliding `Map` / `Future` names across files.'],
          terminology: [{ term: 'Scala 3 export Clause', definition: 'Creates forwarding aliases (`export repo.findById`) delegating composition cleanly without inheritance.' }],
          code: 'class Store { def get(k: String): String = s"V:$k" }\nclass Service:\n  private val s = Store()\n  export s.get\n@main def runMod(): Unit =\n  println(Service().get("id"))',
          expectedOutput: 'V:id',
          lineByLine: [{ line: 'export s.get', explanation: 'Exposes `Service().get` automatically delegating cleanly to private `Store`!' }],
          exercise: {
            title: 'Composition Delegation via Scala 3 `export`',
            question: 'Create `class Clock { def tick(t: Int): String = s"T=$t" }` and `class Worker { private val c = Clock(); export c.tick }`, then call `Worker().tick(42)` printing `"T=42"`.',
            requirements: ['Use Scala 3 export composition cleanly without extends'],
            starterCode: 'class Clock:\n  def tick(t: Int): String = s"T=$t"\n\nclass Worker:\n  private val c = Clock()\n  // Export c.tick cleanly onto Worker\n\n@main def runExp(): Unit =\n  println(Worker().tick(42))',
            hint: 'export c.tick',
            testCases: [{ input: '(none)', expectedOutput: 'T=42' }],
            solutionCode: 'class Clock:\n  def tick(t: Int): String = s"T=$t"\n\nclass Worker:\n  private val c = Clock()\n  export c.tick\n\n@main def runExp(): Unit =\n  println(Worker().tick(42))',
            solutionExplanation: '`export` delivers clean composition over inheritance with zero forwarding boilerplate.'
          },
          mcqs: [
            { q: 'Why did Scala 3 make `import Pkg.*` skip `given` instances unless `import Pkg.given` is also written?', opts: ['Syntax limit', 'Prevents accidental invisible `given` instance ambiguity leaking silently into files when importing normal functions/types!', 'Deprecated given', 'Slower compile'], ans: 1, exp: 'Explicit `.given` imports make contextual dependencies transparent.' },
            { q: 'How does Scala 3 `export repo.find` improve composition over inheritance?', opts: ['Subclasses automatically', 'Forwards selected methods from a `private` helper directly as public methods cleanly with zero manual wrapper code!', 'Copies bytecode', 'Makes static'], ans: 1, exp: 'Encapsulates internal collaborators cleanly while keeping external ergonomics identical.' },
            { q: 'In Scala 3, how do you rename `java.util.Map` cleanly on import to avoid shadowing Scala’s immutable `Map`?', opts: ['import java.util.{Map => JMap} only', '`import java.util.Map as JMap` (`as` replaces `=>` cleanly in Scala 3!)', 'alias java.util.Map', 'typedef'], ans: 1, exp: '`as` makes import renaming consistent and readable (`import Pkg.{Foo as _, *}` hides `Foo`!).' },
            { q: 'How can you hide ONE colliding class `Date` while importing everything else from `java.util.*` in Scala 3?', opts: ['exclude Date', '`import java.util.{Date as _, *}`', 'import java.util.* - Date', 'Not possible'], ans: 1, exp: '`as _` cleanly excludes shadowed Java names cleanly!' },
            { q: 'Where can package-wide utility functions live cleanly in Scala 3 compared to Scala 2 `package object`s?', opts: ['Must use package object', 'Direct top-level `def` / `val` / `type` declarations anywhere inside files of that `package`!', 'Only traits', 'Abstract objects'], ans: 1, exp: 'Top-level definitions eliminate noisy `package object` wrappers completely.' }
          ]
        },
        {
          id: 'scala-json-http-apis',
          title: 'HTTP/REST APIs, Type-Safe JSON Codecs (`derives` / Circe) & DTO Validation',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Type-class JSON derivation (case class User(...) derives Codec)', 'Explicit Either[DecodeError, Dto] boundary vs runtime reflection', 'Timeout & 4xx/5xx validation on HTTP clients (sttp / http4s)', 'Avoiding unvalidated raw dynamic JSON bags'],
          shortSummary: 'Derive zero-boilerplate compile-time JSON codecs with Scala 3 `derives`, validate DTOs into `Either` right at boundaries, and guard outbound HTTP clients with explicit timeouts.',
          whyImportant: 'Runtime-reflection Java JSON libraries (Jackson without care) miss Scala `Option`/ADT encodings silently—compile-time Scala 3 **`derives`** catches missing nested codecs AT COMPILE TIME!!',
          realWorldUse: 'http4s/Tapir typed endpoints, `circe`/`zio-json`/`upickle` codecs, and sttp REST microservices.',
          explanation: [
            '**Compile-Time Derivation**: adding `derives JsonCodec` on Scala 3 `case class` & `enum` generates specialized encode/decode logic with zero runtime reflection overhead!',
            'Always convert HTTP response error codes (`status >= 400`) AND transport failures cleanly into typed domain `Either[ApiError, Res]` rather than silent retries on `400 Bad Request`!'
          ],
          howItWorks: 'Strict decoders reject unknown/null fields cleanly matching exact DTO field invariants.',
          syntax: 'case class ApiRes(id: Int, ok: Boolean)\n// Typed boundary returns Either[String, ApiRes]',
          keyRules: ['Derive JSON codecs statically (`derives`) instead of slow reflection parsers where possible.', 'Separate domain DTO validation (`Either[Err, Dto]`) cleanly from transport logic.', 'Enforce explicit connect + request timeouts on every outbound HTTP request cleanly.'],
          commonMistakes: ['Ignoring `4xx` vs `5xx` HTTP response codes and blindly retrying invalid client requests!', 'Serializing raw database entities directly out to public APIs leaking internal fields (`passwordHash`)!'],
          terminology: [{ term: 'Compile-Time Codec Derivation', definition: 'Scala 3 `derives` generates zero-reflection JSON serializers automatically at compile time.' }],
          code: 'def classifyHttp(code: Int, attempt: Int, max: Int): String =\n  if code >= 200 && code < 300 then "OK"\n  else if attempt < max && (code == 429 || code >= 500) then "RETRY"\n  else "FAIL"\n@main def runHttp(): Unit =\n  println(s"${classifyHttp(503, 1, 3)} | ${classifyHttp(400, 1, 3)} | ${classifyHttp(201, 1, 3)}")',
          expectedOutput: 'RETRY | FAIL | OK',
          lineByLine: [{ line: 'attempt < max && (code == 429 || code >= 500)', explanation: 'Retries only transient server/throttle failures cleanly within budget!' }],
          exercise: {
            title: 'JSON Boundary DTO Validator & Exponential Backoff',
            question: 'Write `def backoffMs(attempt: Int): Int = math.min(1600, 100 * (1 << attempt))` (`0->100, 2->400, 5->1600`) cleanly using bitwise shift `1 << attempt`, and print outputs for `0, 2, 5` joined by commas -> `"100,400,1600"`.',
            requirements: ['Use math.min and bitwise shift 1 << attempt'],
            starterCode: 'def backoffMs(attempt: Int): Int = 0 // math.min(1600, 100 * (1 << attempt))\n@main def runBackoff(): Unit =\n  println(Vector(0, 2, 5).map(backoffMs).mkString(","))',
            hint: 'math.min(1600, 100 * (1 << math.min(attempt, 10)))',
            testCases: [{ input: '(none)', expectedOutput: '100,400,1600' }],
            solutionCode: 'def backoffMs(attempt: Int): Int = math.min(1600, 100 * (1 << math.min(attempt, 10)))\n@main def runBackoff(): Unit =\n  println(Vector(0, 2, 5).map(backoffMs).mkString(","))',
            solutionExplanation: 'Clamping exponent cleanly guards against 32-bit shift overflow too!'
          },
          mcqs: [
            { q: 'Why do Scala JSON libraries (`circe`, `zio-json`, `upickle`) favor Scala 3 `derives` compile-time derivation over Java runtime reflection?', opts: ['Produces smaller JSON text', 'Zero reflection cost, GraalVM Native Image friendly, AND missing nested field codecs fail at compile time instead of runtime!', 'Supports XML', 'Skips UTF-8'], ans: 1, exp: 'Static type-safe codecs catch schema mismatches early cleanly.' },
            { q: 'Why NEVER return database ORM model objects directly as JSON HTTP payloads without explicit response DTOs?', opts: ['Circular ref crash only', 'Risks leaking sensitive DB columns (`passwordHash`, `adminNotes`) AND couples external API schemas tightly to DB migrations!', 'JVM slow', 'Breaks Option'], ans: 1, exp: 'Map cleanly into explicit outward API DTOs!' },
            { q: 'Notice `attempt = 35` inside `1 << attempt` on 32-bit JVM `Int`: what subtle JVM bug happens if exponent isn’t clamped first?!', opts: ['Zero', 'JVM shifts `Int` modulo `32` (`1 << 35 == 1 << 3 == 8`!), shrinking backoff unexpectedly—ALWAYS cap exponent (`math.min(attempt, 10)`)!', 'Throws OverflowError', 'Long conversion'], ans: 1, exp: 'Classic JVM bitwise shift modulo-32 pitfall cleanly avoided with `math.min`!' },
            { q: 'What header makes retrying a timed-out payment `POST /charge` request safe against double billing?', opts: ['Retry-After', '`Idempotency-Key` uniquely identifying the logical checkout intent cleanly!', 'Cache-Control', 'ETag'], ans: 1, exp: 'Always attach `Idempotency-Key` on retryable state-mutating POSTs.' },
            { q: 'When decoding JSON `{"id": 7}` cleanly into a typed Scala value wrapper `opaque type UserId = Long`, what benefit holds?', opts: ['JSON string turns to int', 'Zero extra runtime heap box while ensuring `UserId` cannot be swapped accidentally with `OrderId` cleanly!', 'Uses Option', 'Thread lock'], ans: 1, exp: '`opaque type` brings strong type tags straight into JSON layers cleanly.' }
          ]
        },
        {
          id: 'scala-db-sql-safety',
          title: 'Databases in Scala (Doobie / Slick / JDBC): Parameterized SQL, Interpolators & Transactions',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['sql"SELECT ... WHERE id = $id" Doobie type-checked interpolator!!', 'Never raw string concatenation s"SELECT ... $id"!!', 'HikariCP pooling & strict transaction boundaries', 'Order-By dynamic column allowlists'],
          shortSummary: 'Eliminate SQL injection completely using functional parameterized interpolators (`sql"WHERE id = $id"` binding `$id` as `?`), clean `HikariCP` connection pools, and allowlisted sorting.',
          whyImportant: 'Don’t confuse Scala **`s"SELECT ... WHERE id = $id"`** (DANGEROUS string concatenation!) with **Doobie/Anorm `sql"SELECT ... WHERE id = $id"`** (safe PreparedStatement `?` binding!!)—one letter `s` vs `sql` is the difference between safe code and full SQL injection!!',
          realWorldUse: 'Doobie/Skunk PostgreSQL functional IO queries, Slick lifted type-safe queries, and HikariCP pools.',
          explanation: [
            '**`sql"... $id ..."` (Doobie/Skunk)**: parses arguments via Scala custom string interpolator into **`PreparedStatement` bind parameters `?`**, NEVER raw concatenated SQL strings! Double-check you NEVER wrote plain `s"SELECT ..."` by mistake!',
            'Like all SQL backends, sort columns (`ORDER BY ...`) cannot be `?`-bound parameters—map keys strictly through a static `Map[String, String]` allowlist!'
          ],
          howItWorks: 'Keep transactional IO effects (`Transactor.transact`) short—never perform slow external REST requests inside an active SQL DB connection!',
          syntax: 'val ALLOWED_SORTS = Map("new" -> "created_at DESC", "top" -> "score DESC")',
          keyRules: ['NEVER write `s"SELECT ... $var"`—use parameterized `PreparedStatement` `?` or typed `sql"..."` / Slick DSLs.', 'Map user `sortBy` params strictly via static `Map` allowlists.', 'Keep DB transactions tight around SQL reads/writes (execute external API calls outside transactions!).'],
          commonMistakes: ['Writing `s"SELECT * FROM users WHERE name = \'$input\'"` (one missing `sql` prefix turns safe code into full SQLi!!).', 'Allowing `pool.size = 100` across 20 app pods saturating PostgreSQL max_connections (`20 * 100 = 2000` connections)!'],
          terminology: [{ term: 'sql"" vs s"" Trap', definition: 'Custom `sql"..."` produces safe parameterized JDBC statements, whereas standard `s"..."` performs raw unsafe SQL string concatenation!' }],
          code: 'val SORTS = Map("pts" -> "score DESC", "az" -> "name ASC")\ndef buildOrder(k: String): String = SORTS.getOrElse(k, "id ASC")\n@main def runSql(): Unit =\n  println(s"${buildOrder("pts")} | ${buildOrder("name; DROP TABLE u")}")',
          expectedOutput: 'score DESC | id ASC',
          lineByLine: [{ line: 'SORTS.getOrElse(k, "id ASC")', explanation: 'Static allowlist neutralizes injected SQL tokens inside `ORDER BY` safely!' }],
          exercise: {
            title: 'Allowlisted Query Builder + Safe Connection Budget',
            question: 'Write `def poolPerPod(maxDbConns: Int, pods: Int): Int = math.max(1, (maxDbConns - 10) / pods)` leaving 10 admin connections free. Print `poolPerPod(110, 5)` -> `20`.',
            requirements: ['Compute per-pod Hikari pool ceiling safely leaving headroom'],
            starterCode: 'def poolPerPod(maxDbConns: Int, pods: Int): Int = 1\n@main def runPool(): Unit =\n  println(poolPerPod(110, 5))',
            hint: 'math.max(1, (maxDbConns - 10) / pods)',
            testCases: [{ input: '(none)', expectedOutput: '20' }],
            solutionCode: 'def poolPerPod(maxDbConns: Int, pods: Int): Int = math.max(1, (maxDbConns - 10) / pods)\n@main def runPool(): Unit =\n  println(poolPerPod(110, 5))',
            solutionExplanation: 'Sizing `HikariCP` per pod ensures auto-scaling replicas never exhaust PostgreSQL connection slots.'
          },
          mcqs: [
            { q: 'Notice the ONE-character danger between `sql"WHERE email = $email"` and `s"WHERE email = \'$email\'"` in Doobie/Scala:', opts: ['Identical SQL', '`sql""` generates a safe parameterized `PreparedStatement ?` bind, whereas `s""` performs unsafe raw string concatenation vulnerable to SQLi!', 's"" validates types', 'sql"" caches strings'], ans: 1, exp: 'Never convert dynamic queries to plain `s"..."` strings!' },
            { q: 'Why do production Scala/Doobie apps avoid running blocking Stripe HTTP calls INSIDE `xa.transact(...)`?', opts: ['No HTTP in IO', 'Holds HikariCP DB connections + Postgres row locks across slow seconds-long HTTP waits, stalling the whole service!', 'Breaks Option', 'Serialization bug'], ans: 1, exp: 'Acquire DB connection strictly for fast local SQL statements.' },
            { q: 'How do you handle dynamic user-chosen `ORDER BY` sort columns cleanly in parameterized SQL?', opts: ['Bind ? in ORDER BY', 'Look up fixed safe column clauses via a static `Map[String, Fragment]` allowlist!', 'Escape quotes', 'Base64 encode'], ans: 1, exp: 'SQL parameters represent literal values only, never table/column identifiers.' },
            { q: 'What happens if 15 Kubernetes pods each run default `HikariCP maximumPoolSize = 10` against a `max_connections = 100` DB?', opts: ['Balances cleanly', '`15 * 10 = 150` overwhelms PostgreSQL rejecting new checkouts (`connection slots reserved` error)!', 'Auto scales DB', 'Uses 1 thread'], ans: 1, exp: 'Use PgBouncer or budget `poolSize = floor((dbMax - buffer) / maxPods)` cleanly!' },
            { q: 'What extra safeguard does **Skunk** or Doobie `check(query)` give in unit tests?', opts: ['Skips PostgreSQL', 'Verifies SQL syntax AND column/parameter Scala types directly against your test Postgres schema cleanly in CI!', 'No IO needed', 'Generates JSON'], ans: 1, exp: 'Schema-verified SQL tests catch `Int` vs `Long`/`UUID` column drift before deploy!' }
          ]
        },
        {
          id: 'scala-futures-spark',
          title: 'Concurrency (`Future`, ExecutionContext), Functional Effects & Apache Spark Patterns',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Future[T] eager dispatch vs IO/ZIO lazy description!', 'Why for x <- f1; y <- f2 WITHOUT pre-creating val f1/f2 runs SEQUENTIALLY!!', 'ExecutionContext blocking {} pool vs CPU ForkJoinPool', 'Spark serialization trap (NotSerializableException inside lambdas!)'],
          shortSummary: 'Launch `Future`s truly concurrently BEFORE `for/yield`, isolate blocking JDBC/I/O onto dedicated pools (`blocking { ... }`), and avoid Spark closure `NotSerializableException` traps.',
          whyImportant: 'TOP SCALA ASYNC TRAP: **`for a <- fetchA(); b <- fetchB() yield ...`** runs **`fetchA()` to completion BEFORE even starting `fetchB()`** (desugars to `.flatMap`)! Assign `val fa = fetchA(); val fb = fetchB()` BEFORE the `for` block to run them concurrently!!',
          realWorldUse: 'Parallel microservices aggregation (`fa zip fb`), ZIO/Cats Effect structured concurrency, and Apache Spark RDD/Dataset transforms.',
          explanation: [
            '**Eager `Future` Trap**: because `for` compiles into `fetchA().flatMap(_ => fetchB())`, writing `fetchB()` inside `<-` blocks parallel launch! Start both upfront via `val fa = fetchA(); val fb = fetchB()` (or use `Future.traverse` / Cats `parTupled`)!',
            'Wait: inside **Apache Spark**, closures passed to `df.map(r => ...)` are **Java-serialized** over the network to worker executors—capturing non-serializable services/DB connections causes instant `Task not serializable` failures!'
          ],
          howItWorks: 'Always wrap legacy blocking Java calls (JDBC, file sleep) in `scala.concurrent.blocking { ... }` or a dedicated blocking `ExecutionContext` so CPU worker threads never starve!',
          syntax: 'val fa = fetchA(); val fb = fetchB()\nval res = for a <- fa; b <- fb yield (a, b)',
          keyRules: ['Bind independent `Future`s (`val fa = ...; val fb = ...`) BEFORE `for ... yield` to execute in parallel!', 'Never run `Await.result` inside asynchronous HTTP servers (blocks finite `ExecutionContext` threads—prefer non-blocking composition!).', 'In Spark, keep UDF/map lambdas pure functions over Serializable primitives/case classes without outer non-serializable service captures.'],
          commonMistakes: ['Writing `for a <- api1(); b <- api2()` expecting parallel calls (actually sequential 2x latency!).', 'Capturing a non-serializable `HttpClient` or `Connection` inside a Spark `.map` transformation (`NotSerializableException`!).'],
          terminology: [{ term: 'Sequential Future for-yield Trap', definition: 'Creating `Future`s inline inside `for <-` chains them via `flatMap` sequentially unless started eagerly beforehand.' }],
          code: 'import scala.concurrent.{ExecutionContext, Future}\nimport scala.util.Success\n@main def runConc(): Unit =\n  given ExecutionContext = ExecutionContext.global\n  val f1 = Future.successful(10)\n  val f2 = Future.successful(20)\n  val sum = f1.zip(f2).map((a, b) => a + b)\n  println(sum.value == Some(Success(30)))',
          expectedOutput: 'true',
          lineByLine: [{ line: 'f1.zip(f2).map((a, b) => a + b)', explanation: 'Pairs independent pre-started Futures cleanly with zero sequential blocking!' }],
          exercise: {
            title: 'Parallel `Future` Tuple Combine & Spark Pure Mapper',
            question: 'Write `def combine(f1: Future[Int], f2: Future[Int])(using ExecutionContext): Future[Int] = for a <- f1; b <- f2 yield a + b`. Pass two already-created `Future.successful(15)` and `Future.successful(25)` and verify `combine(a, b).value.contains(scala.util.Success(40))` prints `"true"`.',
            requirements: ['Use using ExecutionContext context parameter and Future.successful'],
            starterCode: 'import scala.concurrent.{ExecutionContext, Future}\nimport scala.util.Success\ndef combine(f1: Future[Int], f2: Future[Int])(using ExecutionContext): Future[Int] =\n  // Combine f1 and f2 cleanly via for ... yield\n  Future.successful(0)\n@main def runParFut(): Unit =\n  given ExecutionContext = ExecutionContext.global\n  val a = Future.successful(15); val b = Future.successful(25)\n  println(combine(a, b).value.contains(Success(40)))',
            hint: 'for x <- f1; y <- f2 yield x + y',
            testCases: [{ input: '(none)', expectedOutput: 'true' }],
            solutionCode: 'import scala.concurrent.{ExecutionContext, Future}\nimport scala.util.Success\ndef combine(f1: Future[Int], f2: Future[Int])(using ExecutionContext): Future[Int] =\n  for x <- f1; y <- f2 yield x + y\n@main def runParFut(): Unit =\n  given ExecutionContext = ExecutionContext.global\n  val a = Future.successful(15); val b = Future.successful(25)\n  println(combine(a, b).value.contains(Success(40)))',
            solutionExplanation: 'Starting `a` and `b` eagerly before passing into `combine` guarantees concurrent execution!'
          },
          mcqs: [
            { q: 'Why does `for a <- httpGet(1); b <- httpGet(2) yield (a, b)` take 2x as long sequentially?!', opts: ['ExecutionContext is 1-threaded', '`for` compiles into `httpGet(1).flatMap(_ => httpGet(2))`, so `httpGet(2)` doesn’t even start until `httpGet(1)` finishes! Create `val f1 = ...; val f2 = ...` first!', 'JVM locks Future', 'Needs .par'], ans: 1, exp: 'Pre-launch independent Futures (or use ZIO/Cats Effect `parZip` which is lazy and composable!).' },
            { q: 'Why does `IO` / `ZIO` in functional Scala beat raw `scala.concurrent.Future` for complex retries & cancellation?', opts: ['Faster math', '`Future` starts eagerly on creation and cannot be safely cancelled or cheaply retried, whereas `IO`/`ZIO` are lazy descriptions supporting automatic structured cancellation & timeouts!', 'No JVM threads', 'Skips serialization'], ans: 1, exp: 'Lazy effects make timeouts, racing (`race`), and retry combinators trivial and leak-free.' },
            { q: 'Why do production Play/http4s services forbid calling `Await.result(fut, 5.seconds)` inside request handlers?', opts: ['Syntax error', 'Pins a precious pooled worker thread idle—eventually deadlocking or starving the server under high concurrency!', 'Drops exceptions', 'Only works in tests'], ans: 1, exp: 'Return `Future` / `IO` up to the framework cleanly instead of blocking.' },
            { q: 'What causes `org.apache.spark.SparkException: Task not serializable` inside `rdd.map(x => svc.transform(x))`?', opts: ['Bad RDD type', 'Capturing a non-`Serializable` enclosing class/service object inside the lambda shipped to Spark worker JVMs!', 'Too many partitions', 'Missing implicit'], ans: 1, exp: 'Put pure transform functions inside stateless singleton `object`s or pass serializable values!' },
            { q: 'Why avoid `ExecutionContext.Implicits.global` directly inside blocking JDBC/File code without `blocking { ... }`?', opts: ['No global pool', 'Global pool uses a fixed small CPU-core thread count—blocking all threads stalls the entire CPU pool (`blocking {}` or dedicated pool prevents starvation)!', 'Throws NPE', 'Only Scala 2'], ans: 1, exp: 'Separate I/O blocking pools cleanly from non-blocking CPU executors.' }
          ]
        },
        {
          id: 'scala-jvm-performance',
          title: 'JVM Memory, Boxing Avoidance (`@specialized` / Unboxed Primitives) & Tail/View Speed',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Generic Primitive Boxing overhead on JVM (List[Int] vs Array[Int])', 'Scala 3 inline & opaque types zero-overhead abstractions', 'Avoiding O(n^2) concatenation in String/List builders', 'IArray immutable JVM arrays (Scala 3!)'],
          shortSummary: 'Eliminate hidden JVM boxing allocation in hot loops using `Array[Int]` / Scala 3 `IArray` / `opaque type`, leverage Scala 3 **`inline`**, and minimize GC churn.',
          whyImportant: 'Notice `List[Int]` boxes EVERY single integer into a `java.lang.Integer` heap wrapper (`~16–32 bytes` per number!), whereas **`Array[Int]`** & Scala 3 immutable **`IArray[Int]`** store unboxed primitive 32-bit `int`s contiguously!',
          realWorldUse: 'High-frequency financial telemetry, Spark custom serializers, and tight numerical kernels.',
          explanation: [
            '**Scala 3 `IArray[T]`** gives raw JVM primitive `Array` speed with **compile-time immutability** (`iarr(0) = 5` is a compile error!) — O(1) indexed, zero boxing on primitives (`IArray[Int]`)!',
            '**`inline def`** expands abstractions cleanly at compile time eliminating closure & generic boxing overhead completely.'
          ],
          howItWorks: 'Always build large sequences with `List.newBuilder` / `Vector.newBuilder` / `StringBuilder` inside tight loops instead of `acc :+ x` repeated cloning.',
          syntax: 'val immArr: IArray[Int] = IArray(10, 20, 30)\ninline def clamp0(n: Int): Int = if n < 0 then 0 else n',
          keyRules: ['Use `Array` / Scala 3 `IArray` when processing large numeric primitives without JVM `Integer` boxing.', 'Prefer `.view` or `while` + `IArray` in extreme hot loops (benchmark with JMH before micro-optimizing!).', 'Use Scala 3 `inline` cleanly for tiny zero-cost math/logging macros.'],
          commonMistakes: ['Micro-optimizing cold endpoints before JMH profiling, OR writing `xs = xs :+ item` inside a 100k `List` loop (`O(n^2)` allocations!).'],
          terminology: [
            { term: 'IArray (Scala 3)', definition: 'Immutable opaque array wrapper giving unboxed contiguous JVM primitive speed with compile-time read-only safety.' },
            { term: 'JVM Primitive Boxing', definition: 'Wrapping `Int`/`Double` inside heap `java.lang.Integer` objects when stored in erased generic collections like `List[Int]`.' }
          ],
          code: 'inline def dbl(n: Int): Int = n * 2\n@main def runPerf(): Unit =\n  val arr = IArray(3, 7, 9)\n  var sum = 0\n  var i = 0\n  while i < arr.length do { sum += dbl(arr(i)); i += 1 }\n  println(sum)',
          expectedOutput: '38',
          lineByLine: [{ line: 'val arr = IArray(3, 7, 9)', explanation: 'Unboxed primitive array immutable at compile time via Scala 3 `IArray`!' }],
          exercise: {
            title: 'Immutable Primitive `IArray` Accumulator & `inline` Helper',
            question: 'Write `inline def sq(n: Int): Int = n * n` and compute sum of squares of `IArray(2, 3, 4)` (`4 + 9 + 16 = 29`) cleanly in a `while` loop printing `29`.',
            requirements: ['Use Scala 3 inline def and IArray cleanly'],
            starterCode: 'inline def sq(n: Int): Int = n * n\n@main def runIarr(): Unit =\n  val a = IArray(2, 3, 4)\n  var s = 0; var i = 0\n  // Loop over a accumulating sq(a(i))\n  println(s)',
            hint: 'while i < a.length do { s += sq(a(i)); i += 1 }',
            testCases: [{ input: '(none)', expectedOutput: '29' }],
            solutionCode: 'inline def sq(n: Int): Int = n * n\n@main def runIarr(): Unit =\n  val a = IArray(2, 3, 4)\n  var s = 0; var i = 0\n  while i < a.length do\n    s += sq(a(i))\n    i += 1\n  println(s)',
            solutionExplanation: 'Zero heap allocations, zero generic boxing, and compile-time immutability!'
          },
          mcqs: [
            { q: 'Why does `IArray[Int]` consume ~4–8x less RAM per number in huge numerical slices than `List[Int]` on the JVM?', opts: ['Compresses ints', '`IArray[Int]` compiles down to raw contiguous unboxed `int[]` on the JVM while enforcing compile-time immutability!', 'Off-heap C malloc', 'Uses Byte'], ans: 1, exp: '`List[Int]` creates a `::` cons node PLUS boxed `Integer` object per element!' },
            { q: 'Can callers modify an element `ia(0) = 99` on a Scala 3 `IArray[Int]`?', opts: ['Yes', 'No! Scala 3 forbids calling `.update` on `IArray` completely at compile time!', 'Throws UnsupportedError at runtime', 'Only private'], ans: 1, exp: '`IArray` marries primitive array performance cleanly with functional immutability.' },
            { q: 'What guarantees `inline def clamp(x: Int)` adds zero call-frame overhead?', opts: ['HotSpot always inlines anyway', 'Scalac itself expands the body directly at the call site at compile time!', 'Runs on GPU', 'Async thread'], ans: 1, exp: 'Combine `inline if` to even strip unreachable branches completely at compile time!' },
            { q: 'Notice iterating `val b = Vector.newBuilder[Int]; for ... b += x; b.result()`: why does `newBuilder` beat `vec :+ x` inside 1M loops?', opts: ['No difference', 'Mutable builder accumulates efficiently before freezing into an immutable `Vector` once at `.result()` cleanly!', 'Threads safe', 'Avoids stack'], ans: 1, exp: 'Local encapsulated mutability producing an immutable return value is a great Scala optimization pattern.' },
            { q: 'Before tuning generics or writing `while` loops everywhere in a web service, what tool prevents guessing on JVM performance?', opts: ['System.nanoTime once', 'JMH (`sbt-jmh`) microbenchmarking + async-profiler flamegraphs cleanly isolating JIT warmup!', 'println timings', 'GC.collect'], ans: 1, exp: 'Naive micro-timings before JVM JIT warmup give wildly misleading numbers!' }
          ]
        }
      ]
    },
    {
      id: 'scala-m4-engineering',
      title: 'Module 4: Testing, Metaprogramming (`inline`), Clean Scala & Production Craft',
      description: 'Property-based & fake testing, Scala 3 inline/compiletime metaprogramming, Clean Functional Scala & WartRemover rules, CLI/Scripting, Security & Validation, Type-Class Patterns, and Functional Error Architecture.',
      topics: [
        {
          id: 'scala-testing-munit',
          title: 'Testing in Scala: In-Memory Fakes, Property-Based Checks & Deterministic IO',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Trait interfaces + crisp In-Memory Fakes over heavyweight mocks', 'Property-based invariant testing (roundtrip decode(encode(x)) == x!)', 'Clock / RNG dependency injection in pure functions', 'Avoiding shared mutable var state across tests'],
          shortSummary: 'Test Scala services rapidly with pure In-Memory trait Fakes, invariant properties (round-trip & commutativity checks), and injected deterministic clocks.',
          whyImportant: 'Property-based testing (`forAll { (s: String) => decode(encode(s)) == Right(s) }`) uncovers weird empty-string, Unicode, and overflow edge cases human unit tests routinely miss!',
          realWorldUse: 'MUnit / ScalaTest + ScalaCheck suites, Tapir API specs, and zero-flake pure domain suites.',
          explanation: [
            '**Trait Fakes**: pass `trait Clock { def nowMs: Long }` so production passes `System.currentTimeMillis` and tests pass a pure `() => 500L` stub cleanly!',
            '**Invariant Round-Trip Checks**: verify properties that ALWAYS hold (`sort(xs).length == xs.length`, `parse(fmt(x)) == Right(x)`), finding corner cases automatically.'
          ],
          howItWorks: 'Pure functions + immutable `case class` equality (`assert(actual == expected)`) remove mocking frameworks completely.',
          syntax: 'trait Store { def put(k: String, v: Int): Unit; def get(k: String): Option[Int] }',
          keyRules: ['Verify properties & round-trip invariants rather than duplicating trivial tautologies.', 'Use working In-Memory trait Fakes instead of brittle Mockito setups on Scala objects.', 'Inject clock & randomness explicitly into timed domain code.'],
          commonMistakes: ['Using `Thread.sleep(200)` inside async TTL tests causing slow builds and flaky CI failures!'],
          terminology: [{ term: 'Property-Based Invariant', definition: 'Verifying general laws cleanly across arbitrary generated inputs (`roundTrip(x) == x`) via ScalaCheck.' }],
          code: 'trait Clock { def nowMs: Long }\nclass FakeClock(var t: Long) extends Clock { def nowMs: Long = t }\ndef isExpired(exp: Long)(using c: Clock): Boolean = c.nowMs >= exp\n@main def runTest(): Unit =\n  given c: FakeClock = FakeClock(499)\n  val before = isExpired(500)\n  c.t = 500\n  println(s"$before ${isExpired(500)}")',
          expectedOutput: 'false true',
          lineByLine: [{ line: 'isExpired(500)(using c)', explanation: 'Clock-injected domain predicate tests boundary `499 -> 500` instantly with zero sleeps!' }],
          exercise: {
            title: 'Round-Trip Encoder Property & In-Memory Repo Fake',
            question: 'Write `class MemRepo { private var m = Map.empty[String, Int]; def save(k: String, v: Int): Unit = m = m + (k -> v); def get(k: String): Option[Int] = m.get(k) }`, save `"a" -> 7`, verify `get("a").contains(7)` and `get("b").isEmpty`, printing `"true true"`.',
            requirements: ['Build clean immutable-map backed Fake repo cleanly'],
            starterCode: 'class MemRepo:\n  private var m = Map.empty[String, Int]\n  // Implement save(k, v) and get(k): Option[Int]\n  def get(k: String): Option[Int] = None\n\n@main def runFake(): Unit =\n  val r = MemRepo()\n  // r.save("a", 7)\n  println(s"${r.get("a").contains(7)} ${r.get("b").isEmpty}")',
            hint: 'def save(k: String, v: Int): Unit = m = m + (k -> v)\ndef get(k: String): Option[Int] = m.get(k)',
            testCases: [{ input: '(none)', expectedOutput: 'true true' }],
            solutionCode: 'class MemRepo:\n  private var m = Map.empty[String, Int]\n  def save(k: String, v: Int): Unit = m = m + (k -> v)\n  def get(k: String): Option[Int] = m.get(k)\n\n@main def runFake(): Unit =\n  val r = MemRepo()\n  r.save("a", 7)\n  println(s"${r.get("a").contains(7)} ${r.get("b").isEmpty}")',
            solutionExplanation: 'Isolated `MemRepo` runs in microseconds cleanly with exact repository semantics.'
          },
          mcqs: [
            { q: 'Why do idiomatic Scala teams prefer hand-written `class FakeRepo extends Repo` over Java reflection Mockito libraries?', opts: ['Mockito can’t run on JVM', 'Scala `given`s, default args, value types, and `Either` returns break reflection mocks easily—clean trait Fakes are type-checked and refactor-proof!', 'Slower compile', 'Forbidden in Scala 3'], ans: 1, exp: 'Tiny Fakes backed by immutable `Map` are rock solid cleanly.' },
            { q: 'What edge case does property-based testing (`ScalaCheck`) catch far better than manual unit test values like `[1, 2, 3]`?', opts: ['HTTP ports', 'Empty lists `Nil`, negative `Int.MinValue` (where `math.abs(Int.MinValue)` stays NEGATIVE!!), Unicode surrogates, and duplicates!', 'Disk full', 'JVM crash'], ans: 1, exp: 'Famous test catch: `math.abs(Int.MinValue) == Int.MinValue` (`< 0`!) caught instantly by ScalaCheck!' },
            { q: 'Wait—check that assertion carefully: why is `math.abs(Int.MinValue)` STILL negative on the JVM?!', opts: ['No, returns positive', 'Two’s complement `Int.MaxValue == 2147483647` cannot hold `+2147483648` so `Int.MinValue` negates back to itself!', 'Throws ArithmeticError', 'Converts Long'], ans: 1, exp: 'Use `Long` or unsigned arithmetic when indexing hashes (`(h & 0x7fffffff) % n`) instead of `math.abs(hash) % n`!' },
            { q: 'Notice in MUnit / ScalaTest: why inject `using Clock` into rate limiters and token validators?', opts: ['No Date in Scala', 'Reproduces millisecond expiry transitions deterministically in `< 1ms` instead of flaky `Thread.sleep` waits!', 'Avoids UTC', 'Spark requirement'], ans: 1, exp: 'Pure time injection eliminates CI timing flakiness.' },
            { q: 'What happens if `assert(a == b)` runs cleanly on two equal `case class` instances vs two Java POJOs?', opts: ['Same reference error', 'Scala `case class` structural `equals` matches fields automatically (`true`)!', 'Only Lists', 'Throws'], ans: 1, exp: 'Clear structural diffs make assertion failures readable instantly.' }
          ]
        },
        {
          id: 'scala-inline-metaprogramming',
          title: 'Scala 3 Metaprogramming (`inline`, `transparent inline`, `scala.compiletime`) Without Boilerplate',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Compile-time inline if elimination', 'scala.compiletime.error custom compile errors', 'Mirror generic tuple / product serialization basics', 'Why avoid legacy Scala 2 experimental macros'],
          shortSummary: 'Eliminate dead code at compile time with Scala 3 **`inline if`** and emit crystal-clear **`scala.compiletime.error`** diagnostics instead of fragile Scala 2 whitebox macros.',
          whyImportant: 'Scala 3 replaced scary compiler-internal Scala 2 macros with clean **`inline`**, `scala.compiletime.constValue`, and **`Mirror`** — unlocking compile-time checks right inside normal typed functions!',
          realWorldUse: 'Library error messages (`error("Missing JsonCodec")`), Scala 3 JSON `derives`, and zero-overhead dev-only assertions.',
          explanation: [
            '**`inline if`** checks compile-time booleans (or `inline match`) eliminating unchosen branches completely before bytecode generation!',
            '**`compiletime.error("msg")`** aborts compilation cleanly inside an unchosen/invalid compile-time branch giving library users readable compiler hints.'
          ],
          howItWorks: 'Pair `inline def` with `scala.compiletime.constValue[N]` to extract literal singleton types (`42`, `"v1"`) safely at compile time.',
          syntax: 'inline def assertDev(inline cond: Boolean): Unit =\n  inline if DEV_MODE then if !cond then throw AssertionError()',
          keyRules: ['Keep `inline` helpers small and focused on compile-time checks or tiny zero-overhead abstractions.', 'Always test BOTH true and false branches of `inline if` conditionals.', 'Never migrate old Scala 2 reflect macros—rewrite cleanly with Scala 3 `inline` + `Mirror` + `quoted`.'],
          commonMistakes: ['Writing non-constant runtime conditions inside **`inline if`** (`Cannot reduce inline if` compile error!).'],
          terminology: [{ term: 'inline if (Scala 3)', definition: 'Compile-time conditional reduced statically during compilation—unreachable branches are never emitted into bytecode.' }],
          code: 'inline val TRACE = false\ninline def traceLog(inline msg: => String): Unit =\n  inline if TRACE then println(msg)\n@main def runInline(): Unit =\n  traceLog("never emitted")\n  println("INLINE_OK")',
          expectedOutput: 'INLINE_OK',
          lineByLine: [{ line: 'inline if TRACE then println(msg)', explanation: 'Because `TRACE = false`, the entire `println(msg)` call vanishes completely at compile time!' }],
          exercise: {
            title: 'Compile-Time Constant Switch (`inline def`)',
            question: 'Define `inline val PROD = true` and `inline def envTag(): String = inline if PROD then "PROD" else "DEV"`. Call `envTag()` inside `@main` printing `"ENV=PROD"`.',
            requirements: ['Use inline val and inline if inside inline def cleanly'],
            starterCode: 'inline val PROD = true\ninline def envTag(): String =\n  // Use inline if PROD\n  "DEV"\n@main def runEnvInline(): Unit =\n  println(s"ENV=${envTag()}")',
            hint: 'inline if PROD then "PROD" else "DEV"',
            testCases: [{ input: '(none)', expectedOutput: 'ENV=PROD' }],
            solutionCode: 'inline val PROD = true\ninline def envTag(): String =\n  inline if PROD then "PROD" else "DEV"\n@main def runEnvInline(): Unit =\n  println(s"ENV=${envTag()}")',
            solutionExplanation: '`inline val PROD = true` statically folds `envTag()` straight down to constant `"PROD"` cleanly!'
          },
          mcqs: [
            { q: 'What compile error appears if you write `inline if runtimeFlag then ...` where `runtimeFlag` is a non-inline `val`?', opts: ['Compiles as regular if', '`Cannot reduce inline if` — condition must be a compile-time constant (`inline val` / `constValue`)!', 'Throws RuntimeError', 'Ignored'], ans: 1, exp: '`inline if` enforces guaranteed static elimination!' },
            { q: 'Which Scala 3 facility powers `case class Foo(...) derives JsonEncoder` cleanly at compile time?', opts: ['Java Reflection', '`scala.deriving.Mirror.Of[Foo]` exposing field names and product elements strictly as types at compile time!', 'Dynamic proxies', 'Bytecode patching'], ans: 1, exp: '`Mirror.ProductOf` + `Mirror.SumOf` make library derivation super clean and GraalVM compatible.' },
            { q: 'When does `compiletime.error("invalid unit")` abort cleanly?', opts: ['Always at runtime', 'Whenever compiler branch reduction reaches that line at **compile time**!', 'Only in sbt test', 'Only on null'], ans: 1, exp: 'Turns bad library wiring directly into crisp red IDE compiler errors!' },
            { q: 'What distinguishes Scala 3 `inline` parameters (`inline cond: Boolean`) from normal call-by-name `=> Boolean`?', opts: ['Identical', 'Normal `=>` creates a runtime Function0 wrapper; `inline` pastes the expression directly cleanly at compile time!', 'Requires given', 'Only Int'], ans: 1, exp: 'Zero closure allocation cleanly in zero-cost inline helpers.' },
            { q: 'Why did Scala 3 replace old Scala 2 `scala.reflect.macros` cleanly with TASTy `Quotes` + `inline`?', opts: ['Longer syntax', 'Typed hygienic AST quoting works safely across compiler internals without breaking binary compatibility every minor release!', 'JVM removed annotations', 'For Spark only'], ans: 1, exp: 'TASTy makes macro libraries vastly more stable cleanly across Scala 3 versions.' }
          ]
        },
        {
          id: 'scala-clean-functional-idioms',
          title: 'Clean Scala 3 Best Practices: Totality, Immutability & Compiler Strict Flags',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Total functions vs partial .head/.get/.tail crashes!', 'Compiler flags (-Wunused, -Xfatal-warnings, -Yexplicit-nulls)', 'Avoiding implicit conversions (use extension instead!)', 'Explicit return types on public API methods'],
          shortSummary: 'Enforce strict compiler warnings (`-Xfatal-warnings`, `-Wunused`), ban partial crashes (`.head`/`.get`), annotate public method return types, and replace tricky implicit conversions with clean `extension`s.',
          whyImportant: 'Writing **total functions** (every valid input yields a clean `Option`/`Either`/result instead of crashing with `MatchError`/`NoSuchElementException`) eliminates 90% of runtime JVM backend pages!',
          realWorldUse: 'Production `scalacOptions` templates (Typelevel / ZIO repos), clean library public signatures, and strict static reviews.',
          explanation: [
            '**Annotate Public Methods Explicitly**: while Scala infers local `val`s nicely, ALWAYS write explicit return types on public `def` APIs (`def parse(...): Either[Err, Dto]`) so unintentional edits don’t silently change type inference (`Any`/`Serializable`) across callers!',
            'Ban unsafe partial calls: replace `.head` -> `.headOption`, `.last` -> `.lastOption`, `.get` -> `.getOrElse`/`.fold`, `map(k)` -> `map.get(k)`!'
          ],
          howItWorks: 'Using `-Wunused:all` + `-Werror` removes dead imports, unused `given`s, and accidental shadowed parameters cleanly automatically.',
          syntax: 'def safeHead[A](xs: Seq[A]): Option[A] = xs.headOption',
          keyRules: ['Always write explicit return types on public `def` and `given` declarations.', 'Ban partial `.head`, `.tail`, `.get`, `.reduce`, and `.asInstanceOf` in shared code.', 'Never define sneaky silent `Conversion[A, B]` / implicit conversions between unrelated types!'],
          commonMistakes: ['Omitting return types on `def pick(b: Boolean) = if b then 1 else "err"` inferring messy `Int | String` or `Matchable` inadvertently across callers!', 'Using `xs.reduce(_ + _)` crashing on empty lists instead of `xs.sum` / `xs.foldLeft(0)(_ + _)`!'],
          terminology: [{ term: 'Total Function', definition: 'Function returning a valid output for EVERY well-typed input rather than throwing exceptions on edge inputs like `Nil` or `0`.' }],
          code: 'def avgOrZero(xs: Seq[Int]): Double =\n  if xs.isEmpty then 0.0 else xs.sum.toDouble / xs.size\n@main def runClean(): Unit =\n  println(s"${avgOrZero(Nil)} | ${avgOrZero(Vector(10, 20))}")',
          expectedOutput: '0.0 | 15.0',
          lineByLine: [{ line: 'if xs.isEmpty then 0.0 else ...', explanation: 'Prevents empty-sequence division by zero cleanly making `avgOrZero` 100% total!' }],
          exercise: {
            title: 'Total Empty-Safe Head & Fold Converter',
            question: 'Write total function `def safeMin(xs: Seq[Int]): Option[Int] = xs.minOption` and print `s"${safeMin(Nil)} | ${safeMin(Vector(9, 2, 7))}"` -> `"None | Some(2)"`.',
            requirements: ['Use empty-safe minOption cleanly instead of crashing .min'],
            starterCode: 'def safeMin(xs: Seq[Int]): Option[Int] = None // xs.minOption\n@main def runTotal(): Unit =\n  println(s"${safeMin(Nil)} | ${safeMin(Vector(9, 2, 7))}")',
            hint: 'xs.minOption',
            testCases: [{ input: '(none)', expectedOutput: 'None | Some(2)' }],
            solutionCode: 'def safeMin(xs: Seq[Int]): Option[Int] = xs.minOption\n@main def runTotal(): Unit =\n  println(s"${safeMin(Nil)} | ${safeMin(Vector(9, 2, 7))}")',
            solutionExplanation: 'Scala 2.13+/3 added `.minOption`, `.maxOption`, and `.reduceOption` eliminating classic empty-collection crashes!'
          },
          mcqs: [
            { q: 'Why does `Vector.empty[Int].minOption` crush `.min` cleanly in production?', opts: ['Runs faster', 'Returns `None` safely on empty sequences whereas `.min` throws `UnsupportedOperationException: empty.min`!', 'Sorts list', 'Returns 0'], ans: 1, exp: 'Prefer `.minOption`, `.maxOption`, `.headOption`, `.lastOption` everywhere!' },
            { q: 'What subtle disaster hits omitting return types on public methods `def f(b: Boolean) = if b then Some(1) else Left("e")`?', opts: ['Does not compile', 'Scala widens the inferred return type cleanly to useless `Product & Serializable` (`Matchable`!), breaking callers unexpectedly!', 'Throws RuntimeException', 'Forces Unit'], ans: 1, exp: 'Explicit public return types make accidental branch mismatches immediate compile errors.' },
            { q: 'Which Scala compiler flag prevents dead local variables and stale imports from piling up cleanly?', opts: ['-Wdead', '`-Wunused:all` (often paired with `-Werror` in CI!)', '-Xstrict', '-no-unused'], ans: 1, exp: 'Keep codebases spotless automatically at compile time.' },
            { q: 'Wait—what did Scala 3 `-Yexplicit-nulls` do for Java interop?', opts: ['Added null back', 'Separates `String` cleanly from `String | Null` at compile time so raw Java `null` returns CANNOT sneak silently into non-null Scala values!', 'Removed Option', 'Slower bytecode'], ans: 1, exp: 'Enforces Kotlin/Dart-grade non-null guarantees across Java libraries.' },
            { q: 'Why do Scala 3 style guides forbid automatic implicit `Conversion[String, Int]` conversions?', opts: ['No Conversion class', 'Silent coercions mask real type bugs AND break IDE navigation—use explicit `.toIntOption` or extension methods instead!', 'Slower GC', 'Only Scala 2'], ans: 1, exp: 'Explicit conversions make data transformations visible and debuggable.' }
          ]
        },
        {
          id: 'scala-cli-scripting-args',
          title: 'CLI Scripting (`@main` Auto-Parsed Flags), STDERR Logs & Deterministic Exit Codes',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['@main typed parameters auto-parsed from CLI args', 'Console.err vs println (STDOUT pipes)', 'sys.exit(1) vs clean error returns', 'Zero-dependency scala-cli shebang scripts'],
          shortSummary: 'Build concise typed CLI automation tools using Scala 3 `@main` parameter parsing, write logs strictly to `Console.err`, and validate arguments cleanly.',
          whyImportant: 'Scala 3’s `@main def job(env: String, workers: Int = 2)` parses and converts CLI strings automatically into typed `Int`/`Boolean`/`String` flags with helpful usage errors—zero parser boilerplate!',
          realWorldUse: 'Fast DevOps Scala-CLI scripts (`#!/usr/bin/env -S scala-cli shebang`), Spark job submit wrappers, and internal build utilities.',
          explanation: [
            '**`@main def sync(host: String, port: Int = 8080)`** uses `CommandLineParser.FromString[T]` automatically supporting custom enums or validated types cleanly!',
            'Keep standard output (`println`) reserved for clean data pipes (`| jq`) while routing diagnostic logs cleanly to **`Console.err.println(...)`** (`System.err`).'
          ],
          howItWorks: 'Keep argument parsing separate from pure `runJob(cfg): Either[String, Summary]` domain code so tests run directly without spawning subprocesses!',
          syntax: 'Console.err.println("[warn] fallback")\nprintln(jsonOut)',
          keyRules: ['Send logs/diagnostics cleanly via `Console.err.println` keeping STDOUT machine-readable.', 'Separate CLI flag parsing cleanly from pure business logic (`def execute(cfg): Either[Err, Out]`).', 'Return non-zero exit codes cleanly on unrecoverable CLI errors (`sys.exit(1)` only at edge `main`).'],
          commonMistakes: ['Calling `sys.exit(1)` deep inside library helpers (kills unit test JVM runners cleanly instead of returning `Either`!).'],
          terminology: [{ term: 'Edge-Only Exit Discipline', definition: 'Returning `Either`/`ExitCode` through pure logic and reserving `sys.exit` strictly for the outermost entrypoint.' }],
          code: 'case class CliCfg(env: String, workers: Int)\ndef parseCli(args: Array[String]): Either[String, CliCfg] = args match\n  case Array(e, w) => w.toIntOption.filter(_ > 0).toRight("bad_workers").map(n => CliCfg(e, n))\n  case _ => Left("usage: <env> <workers>")\n@main def runCli(): Unit =\n  println(s"${parseCli(Array("prod", "4"))} | ${parseCli(Array("prod", "x"))}")',
          expectedOutput: 'Right(CliCfg(prod,4)) | Left(bad_workers)',
          lineByLine: [{ line: 'case Array(e, w) => w.toIntOption.filter(_ > 0)', explanation: 'Declarative CLI parsing with structural `Array` matching cleanly returning typed `Either`!' }],
          exercise: {
            title: 'Typed CLI Flag Matcher & Safe Usage Error',
            question: 'Write `def parseMode(args: Array[String]): Either[String, String]` matching `Array("--mode", m)` where `m` is `"fast"` or `"safe"` -> `Right(m)`, else `Left("INVALID")`. Print results on `Array("--mode", "fast")` and `Array("--mode", "x")` joined by `" | "` -> `"Right(fast) | Left(INVALID)"`.',
            requirements: ['Use Array pattern matching returning Either cleanly without sys.exit'],
            starterCode: 'def parseMode(args: Array[String]): Either[String, String] = args match\n  // Match Array("--mode", m) checking m == "fast" || m == "safe"\n  case _ => Left("INVALID")\n\n@main def runCliEx(): Unit =\n  println(s"${parseMode(Array("--mode", "fast"))} | ${parseMode(Array("--mode", "x"))}")',
            hint: 'case Array("--mode", m) if m == "fast" || m == "safe" => Right(m)',
            testCases: [{ input: '(none)', expectedOutput: 'Right(fast) | Left(INVALID)' }],
            solutionCode: 'def parseMode(args: Array[String]): Either[String, String] = args match\n  case Array("--mode", m) if m == "fast" || m == "safe" => Right(m)\n  case _ => Left("INVALID")\n\n@main def runCliEx(): Unit =\n  println(s"${parseMode(Array("--mode", "fast"))} | ${parseMode(Array("--mode", "x"))}")',
            solutionExplanation: 'Guarded array pattern matching verifies flags concisely with zero exceptions.'
          },
          mcqs: [
            { q: 'Why NEVER invoke `System.exit(1)` / `sys.exit(1)` inside reusable helper functions in Scala?', opts: ['Slow cleanup', 'Abruptly terminates the entire `sbt test` / Spark executor JVM process—return `Either` / `ExitCode` up to `@main` cleanly!', 'Syntax error', 'Skips GC'], ans: 1, exp: 'Only the outermost application shell should terminate the process.' },
            { q: 'How does Scala 3 `@main def upload(dryRun: Boolean = false, batch: Int)` behave automatically?', opts: ['Requires scopt gem', 'Scala 3 automatically converts CLI string arguments cleanly into `Boolean`, `Int`, and optional defaults!', 'Takes String only', 'Ignores args'], ans: 1, exp: 'Built-in `CommandLineParser.FromString` works cleanly out of the box!' },
            { q: 'Why direct diagnostic logs to `Console.err.println` instead of `println` inside CLI utilities?', opts: ['Faster disk flush', 'Keeps STDOUT cleanly formatted for downstream JSON/CSV pipes (`tool | jq`)!', 'Adds colors', 'Avoids buffering'], ans: 1, exp: 'Standard UNIX separation prevents corrupted pipe streams.' },
            { q: 'Notice `Cats Effect IOApp` vs plain `@main`: what superpower does `IOApp` give CLI servers?', opts: ['Colors output', 'Clean SIGINT/SIGTERM cancellation cleanup (`Resource` finalizers run gracefully) + typed `ExitCode`!', 'Runs JS', 'No JVM needed'], ans: 1, exp: 'Ensures DB pools and sockets shut down safely on container stop.' },
            { q: 'What header line lets a single `.scala` file run directly as a standalone `./script.scala` tool on Linux/macOS via `scala-cli`?', opts: ['#!/bin/scalac', '`#!/usr/bin/env -S scala-cli shebang`', '# scala3', '// @run'], ans: 1, exp: 'Compiles and caches fast natively making Scala great for typed scripts too!' }
          ]
        },
        {
          id: 'scala-security-validation',
          title: 'Security & Validation: Constant-Time Compare (`MessageDigest.isEqual`), Sanitizing & Parse-Don’t-Validate',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['java.security.MessageDigest.isEqual constant-time byte verify', 'Parse, don’t validate (Email / PositiveInt opaque types)', 'URL scheme validation (http/https only) preventing XSS uris', 'Secret masking inside Scala case class toString!'],
          shortSummary: 'Guard tokens cleanly with constant-time `MessageDigest.isEqual`, prevent leaks by overriding `toString` on credential `case class`es, and adopt **"Parse, Don’t Validate"** domain wrappers.',
          whyImportant: 'HIDDEN `case class` LEAK: **`case class ApiCreds(key: String, secret: String)`** auto-generates a `.toString` printing **THE RAW SECRET IN PLAIN TEXT** whenever logged cleanly (`logger.info(s"boot $creds")`)!! Override `toString` on any secret-bearing type!!',
          realWorldUse: 'Webhook HMAC check (`MessageDigest.isEqual`), log-safe API credential wrappers, and type-checked URL/Email parsers.',
          explanation: [
            '**"Parse, Don’t Validate"**: convert raw untrusted strings ONCE at HTTP entry into an **`opaque type Email`** / **`PositiveCents`** returning `Either[Err, Validated]` so downstream services enjoy compile-time proof of validity!',
            'Override `override def toString: String = "Secret(***)"` on ANY `case class` holding tokens, passwords, or PII!'
          ],
          howItWorks: '`java.security.MessageDigest.isEqual(a.getBytes("UTF-8"), b.getBytes("UTF-8"))` compares tokens cleanly in constant time.',
          syntax: 'final case class ApiKey(val raw: String):\n  override def toString: String = "ApiKey(***)"',
          keyRules: ['Override `toString` masking sensitive tokens/passwords in EVERY `case class` storing secrets.', 'Check HMAC/CSRF signatures ONLY using constant-time `MessageDigest.isEqual`, NEVER string `==`!', 'Parse untrusted strings into validated domain `opaque` / smart-constructed types at boundaries.'],
          commonMistakes: ['Logging `s"Loaded $config"` cleanly using default `case class` `toString` dumping `dbPassword` straight into CloudWatch/Splunk!', 'Comparing JWT/HMAC hex strings with `sig == expected`!'],
          terminology: [{ term: 'Secret Masking toString', definition: 'Overriding auto-generated `case class.toString` so sensitive credentials print `***` if accidentally logged.' }],
          code: 'import java.security.MessageDigest\ncase class Token(raw: String):\n  override def toString: String = "Token(***)"\ndef ctEq(a: String, b: String): Boolean =\n  MessageDigest.isEqual(a.getBytes("UTF-8"), b.getBytes("UTF-8"))\n@main def runSec(): Unit =\n  println(s"${Token("sec_123")} ${ctEq("abc", "abc")} ${ctEq("abc", "abd")}")',
          expectedOutput: 'Token(***) true false',
          lineByLine: [{ line: 'override def toString: String = "Token(***)"', explanation: 'Guarantees `Token` secrets never leak inside exception dumps or debug logs!' }],
          exercise: {
            title: 'Redacted Secret Wrapper & Constant-Time Verifier',
            question: 'Create `case class Secret(val value: String) { override def toString: String = "Secret(***)" }` and verify `MessageDigest.isEqual("k1".getBytes("UTF-8"), "k1".getBytes("UTF-8"))`. Print `s"${Secret("my-pw")} $ok"` -> `"Secret(***) true"`.',
            requirements: ['Override case class toString masking value cleanly and verify via MessageDigest.isEqual'],
            starterCode: 'import java.security.MessageDigest\ncase class Secret(value: String):\n  // Override toString returning "Secret(***)"\n  def check(other: String): Boolean = false\n\n@main def runSecEx(): Unit =\n  val s = Secret("k1")\n  println(s"$s ${s.check("k1")}")',
            hint: 'override def toString: String = "Secret(***)"\ndef check(other: String): Boolean = MessageDigest.isEqual(value.getBytes("UTF-8"), other.getBytes("UTF-8"))',
            testCases: [{ input: '(none)', expectedOutput: 'Secret(***) true' }],
            solutionCode: 'import java.security.MessageDigest\ncase class Secret(value: String):\n  override def toString: String = "Secret(***)"\n  def check(other: String): Boolean =\n    MessageDigest.isEqual(value.getBytes("UTF-8"), other.getBytes("UTF-8"))\n\n@main def runSecEx(): Unit =\n  val s = Secret("k1")\n  println(s"$s ${s.check("k1")}")',
            solutionExplanation: 'Combines leak-proof redacted printing with timing-attack-safe comparison.'
          },
          mcqs: [
            { q: 'Why should ANY Scala `case class` storing a password, API key, or JWT explicitly define `override def toString = "***"`?', opts: ['JVM security flag', 'Default auto-generated `case class` `toString()` prints ALL field values in plaintext wherever logged or thrown in assertions!', 'Smaller heap', 'Serialization rule'], ans: 1, exp: 'Standard defense in Typelevel/ZIO config classes cleanly.' },
            { q: 'Which standard JVM method replaces Scala `==` when checking HMAC webhook signatures securely?', opts: ['Arrays.equals', '`MessageDigest.isEqual(expectedBytes, actualBytes)` (constant-time comparison!)', 'String.equalsIgnoreCase', 'hashCode =='], ans: 1, exp: 'Defends cleanly against statistical timing side-channel attacks.' },
            { q: 'What core benefit distinguishes "Parse, Don’t Validate" (`parseEmail(s): Either[Err, Email]`) over boolean checks (`if !isValid(s) throw`)?', opts: ['Runs faster', 'Encodes proof directly inside the return type (`Email`) so downstream code never risks forgetting checks or double-validating!', 'Works with nulls', 'No Option needed'], ans: 1, exp: 'Compiler enforces validation cleanly once at boundaries.' },
            { q: 'Wait—when comparing `"1" == 1` across `Any` in Scala 3 with `-language:strictEquality`, what happens cleanly?', opts: ['Returns false', 'Compile error! Scala 3 Multiversal Equality (`CanEqual`) catches silly accidental type mismatches like `UserId == OrderId` or `"1" == 1` at compile time!', 'Returns true', 'Throws NPE'], ans: 1, exp: 'Multiversal `CanEqual` fixes JVM’s classic `"abc" == 123` silent-false trap!' },
            { q: 'How does validating `URI.create(raw).getScheme` strictly against `Set("http", "https")` defend users cleanly?', opts: ['Faster DNS', 'Blocks `javascript:alert(1)` and `file://` SSRF/XSS URL injection bugs cleanly!', 'Formats SSL', 'Parses JSON'], ans: 1, exp: 'Always allowlist URL schemes explicitly on user-supplied links.' }
          ]
        },
        {
          id: 'scala-typeclass-patterns',
          title: 'Functional Design Patterns: Monoids, Functors (`map`) & Error Accumulation (`Validated`)',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Monoid (empty + combine) parallel Spark/analytics power!', 'Why Either stops on FIRST error vs accumulating ALL form errors cleanly', 'Pure Dependency Injection via Traits / Kleisli / ZIO Layers', 'Tagless Final brief intuition'],
          shortSummary: 'Understand how **Monoid** (`empty` + associative `combine`) powers parallel Spark aggregations cleanly, and contrast fail-fast `Either` vs multi-error form validation accumulation.',
          whyImportant: 'Notice **`Either`** stops immediately at the **1st** error in `for/yield`—yet user signup forms want **ALL** validation errors (`["bad email", "weak password"]`) collected at once via parallel accumulation (`zipPar` / `ValidatedNec`)!',
          realWorldUse: 'Distributed Spark `aggregate` Monoids, multi-field API request validation returning all 422 field errors cleanly.',
          explanation: [
            'A **Monoid[A]** has an identity `empty` (`0` / `""` / `Map.empty`) and associative `combine(a, b)` — allowing Apache Spark workers to fold chunks independently on 100 servers in ANY split tree order then merge cleanly!',
            'Use fail-fast **`Either`** for dependent steps (parse -> load user -> bill card) and **error-list accumulation** when checking independent fields (`name`, `email`, `age`) simultaneously!'
          ],
          howItWorks: 'Combining two `Map[String, Int]` counters element-wise (`combine`) forms a clean Monoid for distributed log word-counts.',
          syntax: 'trait Monoid[A]:\n  def empty: A\n  extension (a: A) def combine(b: A): A',
          keyRules: ['Use associative Monoid combiners (`empty` + `combine`) in parallel/Spark map-reduce aggregations.', 'Accumulate independent validation errors into `List[String]` instead of making users resubmit a form 5 times!', 'Keep domain logic polymorphic over clean effect traits/interfaces without leaking framework plumbing everywhere.'],
          commonMistakes: ['Passing non-associative operations (like float subtraction `(a - b) - c != a - (b - c)`) into Spark distributed reductions producing random race outputs per partition split!'],
          terminology: [
            { term: 'Monoid', definition: 'Type equipped with an identity element (`empty`) and an associative binary merge (`combine`), unlocking safe parallel aggregation.' }
          ],
          code: 'trait Monoid[A]:\n  def empty: A\n  def combine(x: A, y: A): A\ngiven Monoid[Map[String, Int]] with\n  val empty = Map.empty[String, Int]\n  def combine(a: Map[String, Int], b: Map[String, Int]): Map[String, Int] =\n    b.foldLeft(a) { case (acc, (k, v)) => acc.updated(k, acc.getOrElse(k, 0) + v) }\ndef foldM[A](xs: Seq[A])(using m: Monoid[A]): A = xs.foldLeft(m.empty)(m.combine)\n@main def runMonoid(): Unit =\n  val res = foldM(Vector(Map("a" -> 1), Map("a" -> 2, "b" -> 4)))\n  println(s"${res("a")}:${res("b")}")',
          expectedOutput: '3:4',
          lineByLine: [{ line: 'foldM(Vector(Map("a" -> 1), Map("a" -> 2, "b" -> 4)))', explanation: 'Merges frequency maps cleanly across partitions via type-class Monoid!' }],
          exercise: {
            title: 'Multi-Error Accumulating Validator',
            question: 'Write `def validateForm(name: String, age: Int): Either[List[String], String]` accumulating errors independently: add `"empty_name"` if `name.trim.isEmpty` and `"bad_age"` if `age < 18`. Return `Left(errs)` if non-empty else `Right(name.trim)`. Test `validateForm("", 15)` -> `"Left(List(empty_name, bad_age))"`.',
            requirements: ['Accumulate all validation failures independently rather than stopping on 1st'],
            starterCode: 'def validateForm(name: String, age: Int): Either[List[String], String] =\n  // Collect ALL failing rules into List[String]; return Right(name.trim) if empty errs\n  Right("")\n@main def runValForm(): Unit =\n  println(validateForm("", 15))',
            hint: 'val e1 = if name.trim.isEmpty then List("empty_name") else Nil\nval e2 = if age < 18 then List("bad_age") else Nil\nval errs = e1 ++ e2\nif errs.nonEmpty then Left(errs) else Right(name.trim)',
            testCases: [{ input: '(none)', expectedOutput: 'Left(List(empty_name, bad_age))' }],
            solutionCode: 'def validateForm(name: String, age: Int): Either[List[String], String] =\n  val e1 = if name.trim.isEmpty then List("empty_name") else Nil\n  val e2 = if age < 18 then List("bad_age") else Nil\n  val errs = e1 ++ e2\n  if errs.nonEmpty then Left(errs) else Right(name.trim)\n@main def runValForm(): Unit =\n  println(validateForm("", 15))',
            solutionExplanation: 'Evaluating rules independently lets API clients show every invalid input field cleanly at once.'
          },
          mcqs: [
            { q: 'Why MUST any combiner function passed into Spark parallel aggregations obey **associativity** `(a + b) + c == a + (b + c)`?', opts: ['Syntax check', 'Spark merges worker partitions cleanly in arbitrary binary tree orders (`Monoid`); non-associative math yields wrong results across splits!', 'Avoids nulls', 'Faster bytecode'], ans: 1, exp: 'Monoids guarantee identical sums regardless of partition grouping.' },
            { q: 'Why does validating `{ name: "", email: "bad", age: -1 }` via `for ... yield` over `Either` frustrate REST API callers?', opts: ['Crashes JSON', '`Either` flatMap stops on the VERY FIRST `Left("name")`—returning only 1 error per submit instead of all 3 (`Validated` / error list)!', 'Slower CPU', 'Drops errors'], ans: 1, exp: 'Use parallel applicative accumulation (`Validated` / list collect) for independent form checks!' },
            { q: 'What guarantees `foldLeft(m.empty)(m.combine)` returns safely on an empty list `Nil`?', opts: ['None', 'The Monoid `empty` identity element provides an exact base answer (`0`, `""`, `Map.empty`) cleanly!', 'Throws Error', 'Needs @tailrec'], ans: 1, exp: 'Avoids `.reduce` empty-list crashes completely.' },
            { q: 'In ZIO / Typelevel architecture, how do small functional services test cleanly without Spring annotations?', opts: ['Global singletons', 'Depend cleanly on tiny parameterized interfaces/classes wired once in `Main` (or `ZLayer`)!', 'Dynamic proxies', 'XML beans'], ans: 1, exp: 'Constructor/value DI works directly with Scala types cleanly.' },
            { q: 'Wait—when `foldM` merges `Seq[Map[String, Int]]` via `given Monoid[Map[String, Int]]`, what happens if you ALSO need it for `Map[String, Double]`?', opts: ['Copy paste', 'Write ONE generic `given [K, V](using m: Monoid[V]): Monoid[Map[K, V]]` deriving nested Map Monoids automatically!!', 'Forbidden', 'Use Any'], ans: 1, exp: 'Recursive Type-Class derivation (`using` on `given`) is one of Scala’s signature powers!' }
          ]
        },
        {
          id: 'scala-async-error-architecture',
          title: 'Functional Error Architecture: Domain `sealed`/`enum` Errors vs Exceptions & Logging',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Typed Domain Error ADTs (enum BillingError: case InsufficientFunds, Declined)', 'Mapping domain errors cleanly to HTTP 4xx/5xx ONLY at outer router edge!', 'Recovering from transient errors vs propagating defects cleanly', 'Structured telemetry fields cleanly avoiding plain strings'],
          shortSummary: 'Design resilient Scala APIs modeling expected business rejections as closed **`enum` error ADTs** inside `Either[AppError, T]`, mapping cleanly to HTTP status codes solely at boundaries.',
          whyImportant: 'Throwing untyped exceptions (`throw new Exception("decline")`) hides failure contracts from function callers—returning **`Either[BillingErr, Receipt]`** lets the compiler verify callers handle every expected domain failure!',
          realWorldUse: 'Tapir error endpoints, ZIO typed error channel (`ZIO[Env, DomainErr, Res]`), and clean backend architectures.',
          explanation: [
            '**Two Failure Channels**: handle predictable domain/business rejections cleanly via typed `enum` values inside **`Either[AppErr, Out]`** (`InsufficientFunds`), while reserving JVM exceptions purely for true unexpected IO bugs/crashes at outer request handlers!',
            'Keep HTTP status codes (`402`, `404`, `503`) OUT of business domain code—translate domain `AppErr` into HTTP responses strictly inside the Controller/Endpoint adapter.'
          ],
          howItWorks: 'Single exhaustive `match` inside HTTP adapter ensures every new `AppErr` case gets a deliberate HTTP status & JSON message!',
          syntax: 'enum AuthErr: case Expired, Forbidden\ndef toHttp(e: AuthErr): Int = e match\n  case AuthErr.Expired => 401\n  case AuthErr.Forbidden => 403',
          keyRules: ['Model expected business rejections as closed `enum` / `sealed` ADTs inside `Either`.', 'Decouple domain services from HTTP codes—translate `AppErr -> Status` once at the HTTP edge.', 'Never map unhandled exceptions silently to 200 OK; log unexpected `NonFatal` defects safely with context IDs.'],
          commonMistakes: ['Returning raw `Either[String, A]` everywhere (`"not found"` strings drift!) instead of structured `enum DomainError` cases.', 'Leaking HTTP `Status.BadRequest` enums directly inside core billing/repository signatures!'],
          terminology: [{ term: 'Typed Error Channel', definition: 'Encoding failure cases cleanly in `Either[ErrADT, Out]` so the compiler enforces handling all expected errors.' }],
          code: 'enum PayErr { case BadAmount, Declined }\ndef httpCode(e: PayErr): Int = e match\n  case PayErr.BadAmount => 400\n  case PayErr.Declined  => 402\n@main def runErrArch(): Unit =\n  println(s"${httpCode(PayErr.BadAmount)} ${httpCode(PayErr.Declined)}")',
          expectedOutput: '400 402',
          lineByLine: [{ line: 'case PayErr.BadAmount => 400', explanation: 'HTTP transport adapter maps domain error cleanly with compile-time completeness check!' }],
          exercise: {
            title: 'Domain Error Enum to HTTP Status Adapter',
            question: 'Define `enum DocErr { case NotFound, Denied }` and pure `def chargeStatus(ok: Boolean, err: DocErr): Int = if ok then 200 else err match { case DocErr.NotFound => 404; case DocErr.Denied => 403 }`. Print `"${chargeStatus(true, DocErr.NotFound)} ${chargeStatus(false, DocErr.NotFound)} ${chargeStatus(false, DocErr.Denied)}"` -> `"200 404 403"`.',
            requirements: ['Use closed Scala 3 enum error ADT mapped exhaustively at edge'],
            starterCode: 'enum DocErr { case NotFound, Denied }\ndef chargeStatus(ok: Boolean, err: DocErr): Int = 0\n@main def runHttpErr(): Unit =\n  println(s"${chargeStatus(true, DocErr.NotFound)} ${chargeStatus(false, DocErr.NotFound)} ${chargeStatus(false, DocErr.Denied)}")',
            hint: 'if ok then 200 else err match { case DocErr.NotFound => 404; case DocErr.Denied => 403 }',
            testCases: [{ input: '(none)', expectedOutput: '200 404 403' }],
            solutionCode: 'enum DocErr { case NotFound, Denied }\ndef chargeStatus(ok: Boolean, err: DocErr): Int =\n  if ok then 200 else err match\n    case DocErr.NotFound => 404\n    case DocErr.Denied   => 403\n@main def runHttpErr(): Unit =\n  println(s"${chargeStatus(true, DocErr.NotFound)} ${chargeStatus(false, DocErr.NotFound)} ${chargeStatus(false, DocErr.Denied)}")',
            solutionExplanation: 'Keeping HTTP details strictly at the edge makes business services testable without any HTTP server.'
          },
          mcqs: [
            { q: 'Why pick `Either[BillingErr, Receipt]` over `Either[String, Receipt]` cleanly in medium-to-large Scala codebases?', opts: ['Uses less RAM', 'Closed `enum BillingErr` gives exhaustive `match` compiler checks when mapping failures to UI/HTTP codes cleanly!', 'Strings forbid JSON', 'Threads safe'], ans: 1, exp: 'Raw strings cannot guarantee callers handled every failure mode.' },
            { q: 'Where should `InsufficientFunds -> HTTP 402 Payment Required` translation live?', opts: ['Inside SQL repo', 'Strictly at the outer HTTP/gRPC endpoint adapter cleanly, keeping domain models protocol-agnostic!', 'Inside enum companion only', 'Inside logger'], ans: 1, exp: 'Same domain service runs cleanly from CLI, Kafka workers, AND REST endpoints.' },
            { q: 'What happens if someone throws `OutOfMemoryError` or `StackOverflowError` inside `Try` vs expected `Either` failures?', opts: ['Captured inside Left', 'JVM `Error`s are non-`NonFatal` defects—they escape `Try` rather than turning into harmless domain values!', 'Ignored', 'Converted to None'], ans: 1, exp: 'Separates expected business failures cleanly from unrecoverable runtime defects.' },
            { q: 'Wait—in ZIO (`ZIO[R, E, A]`) or Cats Effect (`EitherT`), what convenience merges multiple heterogeneous errors into one union in Scala 3?', opts: ['AnyRef', '`E1 | E2` Scala 3 Union Types cleanly without wrapping subclasses in boilerplate adapters!', 'Either[Object, A]', 'Dynamic'], ans: 1, exp: 'Union types (`AuthErr | DbErr`) make error composition ergonomic with zero boilerplate.' },
            { q: 'Why NEVER catch `Exception` and return `"OK"` silently without structured logging + metrics?', opts: ['Verbose syntax', 'Silent error swallowing hides failing databases/payments until customers complain days later!', 'Breaks JIT', 'GC pause'], ans: 1, exp: 'Either propagate typed error states cleanly OR log with alertable telemetry.' }
          ]
        },
        {
          id: 'scala-collections-mutable-builders',
          title: 'Mutable Collections (`ListBuffer`, `ArrayDeque`), `.to(Vector)` Conversions & Partitioning',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Encapsulated mutable Builders (ListBuffer / ArrayDeque) returning immutable Seq!', 'partition, span, splitAt, grouped & sliding windows', 'Avoiding accidental mutable leaks out of pure methods', 'scala.collection.mutable.HashMap performance vs immutable Map'],
          shortSummary: 'Harness fast O(1) internal builders (`ArrayDeque`, `ListBuffer`, `.newBuilder`) safely encapsulated inside methods that return 100% **immutable** snapshots.',
          whyImportant: 'Calling `arr :+ elem` inside a hot 100k loop on `List` allocates O(n^2) nodes—encapsulating a local `mutable.ArrayDeque` or `ListBuffer` then freezing `.toVector` keeps BOTH O(n) speed AND functional immutability outside!!',
          realWorldUse: 'Fast parser tokenizers, graph BFS (`mutable.ArrayDeque`), and sliding-window analytics (`xs.sliding(2)`).',
          explanation: [
            '**Local Mutability, External Immutability**: allocate `val buf = Vector.newBuilder[Int]`, loop `buf += item`, and return `buf.result()` (immutable `Vector`) cleanly!',
            '**`xs.sliding(2)`** yields moving windows without manual index loops; **`xs.partition(pred)`** splits `(matching, rest)` in ONE clean traversal.'
          ],
          howItWorks: '`mutable.ArrayDeque` replaces older `mutable.Queue`/`Stack` cleanly since Scala 2.13 with O(1) ring-buffer resizing.',
          syntax: 'val (pass, fail) = scores.partition(_ >= 60)\nval deltas = pts.sliding(2).map { case Seq(a, b) => b - a }.toVector',
          keyRules: ['Keep `scala.collection.mutable.*` strictly local inside methods—return immutable `Vector`/`List`/`Map` at API boundaries.', 'Use `mutable.ArrayDeque` (not `ListBuffer` + `remove(0)`) for FIFO queues / BFS.', 'Use `.partition`, `.span`, and `.sliding(k)` over manual counter loops.'],
          commonMistakes: ['Returning a `mutable.ListBuffer` typed as `Seq[T]` cleanly (`Seq` in Scala 2.13+/3 is `scala.collection.immutable.Seq` by default—good, avoiding silent mutation aliasing!).'],
          terminology: [{ term: 'ArrayDeque', definition: 'Fast contiguous ring-buffer queue/stack in `scala.collection.mutable` supporting O(1) head & tail ops.' }],
          code: 'val (evens, odds) = Vector(1, 2, 3, 4).partition(_ % 2 == 0)\nval diffs = Vector(1, 3, 6).sliding(2).map(w => w(1) - w(0)).toVector\n@main def runMut(): Unit =\n  println(s"${evens.sum}:${odds.sum} | ${diffs.mkString(",")}")',
          expectedOutput: '6:4 | 2,3',
          lineByLine: [{ line: 'Vector(1, 3, 6).sliding(2)', explanation: 'Produces moving 2-element windows concisely without manual `i + 1` bounds errors!' }],
          exercise: {
            title: 'Local `ArrayDeque` Queue Drain & Partition',
            question: 'Import `scala.collection.mutable.ArrayDeque`. Enqueue `10, 20, 30` with `.appendAll(Seq(10, 20, 30))`, pop front via `q.removeHead()`, append `40`, freeze to `q.toVector`, and print `.mkString(",")` -> `"20,30,40"`.',
            requirements: ['Use mutable.ArrayDeque cleanly encapsulated returning Vector'],
            starterCode: 'import scala.collection.mutable.ArrayDeque\n@main def runDq(): Unit =\n  val q = ArrayDeque(10, 20, 30)\n  // Remove head, append 40, freeze with .toVector and print mkString(",")\n  println("")',
            hint: 'q.removeHead(); q.append(40); println(q.toVector.mkString(","))',
            testCases: [{ input: '(none)', expectedOutput: '20,30,40' }],
            solutionCode: 'import scala.collection.mutable.ArrayDeque\n@main def runDq(): Unit =\n  val q = ArrayDeque(10, 20, 30)\n  q.removeHead()\n  q.append(40)\n  println(q.toVector.mkString(","))',
            solutionExplanation: '`ArrayDeque` runs head removal and tail append in amortized `O(1)` cleanly before freezing to immutable `Vector`.'
          },
          mcqs: [
            { q: 'Why does returning `mutable.ListBuffer` out of a library method typed as `Seq[Int]` fail in Scala 2.13+/3?', opts: ['Syntax bug', 'In Scala 2.13+/3, unqualified `Seq` means `collection.immutable.Seq`—forcing callers/authors to convert `.toVector`/`.toList` cleanly!', 'Crashes at runtime', 'Empty only'], ans: 1, exp: 'Scala 2.13 made unqualified `Seq` strictly immutable preventing sneaky aliasing bugs cleanly!' },
            { q: 'Which single call splits `xs` into `(evens, odds)` in ONE pass instead of calling `.filter` AND `.filterNot` (two passes!)?', opts: ['splitAt', '`xs.partition(_ % 2 == 0)`', 'groupBy only', 'span'], ans: 1, exp: '`partition` walks the input once returning a clean `(matched, unmatched)` pair.' },
            { q: 'Compare `xs.span(p)` vs `xs.partition(p)`:', opts: ['Identical', '`span` splits cleanly at the FIRST element where `p` turns `false` (`(takeWhile(p), dropWhile(p))`), whereas `partition` tests ALL elements!', 'partition stops early', 'span sorts'], ans: 1, exp: '`span` breaks prefix runs cleanly in `O(prefix)` steps.' },
            { q: 'Which mutable stdlib queue operates fastest for sliding-window timestamps & BFS graph traversal?', opts: ['mutable.ListBuffer', '`scala.collection.mutable.ArrayDeque` (cache-friendly contiguous ring buffer with O(1) prepend/append/removeHead!)', 'mutable.HashSet', 'List :+'], ans: 1, exp: 'Replaces legacy slow linked `mutable.Queue` completely.' },
            { q: 'How do you convert arbitrary `Seq[String]` into an immutable `Vector[String]` cleanly in Scala 2.13+/3?', opts: ['xs.asInstanceOf[Vector]', '`xs.to(Vector)` (or `.toVector`)!', 'Vector(xs*) only', 'xs.cast'], ans: 1, exp: 'Universal `.to(CollectionCompanion)` factory works cleanly across stdlib types!' }
          ]
        },
        {
          id: 'scala-context-functions-dsl',
          title: 'Scala 3 Context Functions (`Env ?=> A`), Builder DSLs & Clean Architecture',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Context function types (Config ?=> A)', 'Clean scoped capability blocks without global thread-locals!', 'Safe DSL builders without runtime reflection', 'Dependency passing via given/using layers'],
          shortSummary: 'Eliminate explicit `(using ctx)` clutter across deeply nested DSL calls using Scala 3 **Context Functions (`?=>`)** while keeping dependencies strictly lexical and thread-safe.',
          whyImportant: 'Instead of passing `ctx` manually into 15 helper calls OR risking broken `ThreadLocal` variables across async Futures, Scala 3 **Context Functions (`ExecutionContext ?=> T`)** propagate lexical capabilities invisibly AND compile-check every scope!',
          realWorldUse: 'Clean HTML/HTML/SQL/Test builders (`table { row { cell("hi") } }`), ZIO/Direct-style capability passing (`Raise[Err] ?=> A`).',
          explanation: [
            '**`type WithCfg[A] = Cfg ?=> A`**: writing `def runWith(env: String)(body: String ?=> String): String = { given String = env; body }` automatically supplies `given String` inside caller’s `{ ... }` block cleanly!',
            'Unlike Java `ThreadLocal`s (which break horribly when threads switch inside `Future`/`async`!), Context Functions pass dependencies as pure lexically scoped function arguments at zero risk!'
          ],
          howItWorks: 'The compiler desugars `String ?=> R` directly into `using` lambdas transparently at zero extra abstraction cost.',
          syntax: 'def withEnv(e: String)(body: String ?=> String): String =\n  given String = e; body',
          keyRules: ['Prefer distinct opaque/case wrapper types over bare `String ?=> ...` context types in real code.', 'Use Context Functions instead of `ThreadLocal`s whenever async concurrency (`Future`/`IO`) spans scopes.', 'Keep DSLs readable—prefer ordinary functions whenever explicit params suffice cleanly.'],
          commonMistakes: ['Using raw primitive types like `given Int = 42` in broad scope creating accidental ambiguity with other `Int`s (`case class Port(v: Int)` prevents collisions!).'],
          terminology: [{ term: 'Context Function (?=>)', definition: 'Scala 3 lambda type whose `using` parameters resolve automatically inside caller blocks without writing `(using x) =>` boilerplate.' }],
          code: 'case class Env(name: String)\ndef inEnv(e: Env)(body: Env ?=> String): String = { given Env = e; body }\ndef who(using e: Env): String = e.name\n@main def runCtxFn(): Unit =\n  println(inEnv(Env("prod")) { s"ENV:$who" })',
          expectedOutput: 'ENV:prod',
          lineByLine: [{ line: 'inEnv(Env("prod")) { s"ENV:$who" }', explanation: 'Caller block reads `who` transparently without explicitly declaring `env =>` parameter!' }],
          exercise: {
            title: 'Scoped Trace-ID Context Function (`?=>`)',
            question: 'Define `case class TraceId(v: String)`, `def withTrace(id: String)(fn: TraceId ?=> String): String = { given TraceId = TraceId(id); fn }`, and `def currentTrace(using t: TraceId): String = t.v`. Print `withTrace("req_9") { s"LOG:$currentTrace" }` -> `"LOG:req_9"`.',
            requirements: ['Use Scala 3 Context Function TraceId ?=> String cleanly'],
            starterCode: 'case class TraceId(v: String)\ndef currentTrace(using t: TraceId): String = t.v\n// Implement withTrace(id: String)(fn: TraceId ?=> String)\n@main def runTrace(): Unit =\n  println(withTrace("req_9") { s"LOG:$currentTrace" })',
            hint: 'def withTrace(id: String)(fn: TraceId ?=> String): String = { given TraceId = TraceId(id); fn }',
            testCases: [{ input: '(none)', expectedOutput: 'LOG:req_9' }],
            solutionCode: 'case class TraceId(v: String)\ndef currentTrace(using t: TraceId): String = t.v\ndef withTrace(id: String)(fn: TraceId ?=> String): String = { given TraceId = TraceId(id); fn }\n@main def runTrace(): Unit =\n  println(withTrace("req_9") { s"LOG:$currentTrace" })',
            solutionExplanation: 'Passes contextual trace ID safely across inner calls with compile-time checking and zero ThreadLocal leaks.'
          },
          mcqs: [
            { q: 'Why do Scala 3 Context Functions (`Ctx ?=> A`) crush Java `ThreadLocal` context propagation cleanly?', opts: ['Uses fewer registers', '`ThreadLocal` breaks when execution hops across async `Future` worker threads, whereas `?=>` passes `Ctx` cleanly lexically at compile time!', 'Faster hash', 'Zero generics'], ans: 1, exp: 'Never trust `ThreadLocal` inside asynchronous/reactive pipelines!' },
            { q: 'Why wrap contextual values inside distinct domain types (`case class TraceId(v: String)`) rather than `given String = "req_9"`?', opts: ['JVM requirement', 'Bare `given String` collides wildly with any other contextual `String` in scope—specific wrapper types prevent ambiguous implicit resolution!', 'Opaque slower', 'JSON fails'], ans: 1, exp: 'Wrap primitives tightly when passing via `given`/`using`!' },
            { q: 'In `def run(block: Builder ?=> Unit)`, why do callers inside `{ add("A"); add("B") }` NOT have to write `b => b.add("A")`?', opts: ['Reflection magic', 'Because `?=>` injects `given Builder` automatically into lexical scope inside `{ ... }`!', 'Global mutable var', 'Dynamic mixin'], ans: 1, exp: 'Powers ultra-clean strongly typed Scala 3 HTML/routing/config builders!' },
            { q: 'Does `A ?=> B` add heavy runtime overhead over normal `Function1` lambdas?', opts: ['Slow reflection', 'No! Compiles straight to normal JVM `Function1[A, B]` bytecode with zero extra wrapper!', 'Thread spawn', 'Macro expand'], ans: 1, exp: 'Zero-cost syntactic superpower cleanly built into Scala 3.' },
            { q: 'What Scala 3 check happens if someone calls `currentTrace` OUTSIDE any `withTrace(...)` block?', opts: ['Returns null', 'Immediate compile error: `No given instance of type TraceId was found`!', 'Throws NoSuchElementException', 'Prints empty'], ans: 1, exp: 'Compiler statically enforces missing capability requirements before running tests!' }
          ]
        },
        {
          id: 'scala-concurrency-queues-patterns',
          title: 'Concurrent Data & Streaming: Atomic `AtomicReference`, Blocking Queues & Backpressure',
          chapterTitle: 'Chapter 4: Ecosystem & Production Engineering',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['AtomicReference.updateAndGet lock-free immutable state!', 'Avoiding coarse synchronized locks over slow I/O', 'Backpressure intuition in FS2 / Pekko Streams (pull-based demand!)', 'Thread-safe ConcurrentHashMap Java interop caution (atomic compute)'],
          shortSummary: 'Update immutable domain snapshots cleanly across concurrent threads with **`AtomicReference.updateAndGet`**, handle `ConcurrentHashMap.compute` atomically, and prevent OOM via pull-based stream **backpressure**.',
          whyImportant: 'Notice **`map.get(k)` + `map.put(k, v + 1)`** STILL races across threads EVEN on a thread-safe `ConcurrentHashMap`!! Combining read-and-write atomically requires **`compute`** or **`AtomicReference.updateAndGet`** over immutable Scala `Map`s!!',
          realWorldUse: 'FS2/Pekko Streams backpressured pipelines, lock-free thread-safe metrics caches, and JVM actor alternatives.',
          explanation: [
            '**`AtomicReference(immutableState)`**: calling `ref.updateAndGet(cur => cur.updated(k, v))` retries purely lock-free via CPU Compare-And-Swap (`CAS`) cleanly whenever your state value is immutable!',
            '**Pull-Based Backpressure**: fast Kafka producers flood slow database sinks with OOM crashes unless bounded queues or reactive streams (`FS2`/`Pekko Streams`) signal downstream demand upstream.'
          ],
          howItWorks: 'Because pure functional updates in `updateAndGet(fn)` may re-run if another thread wins CAS concurrently, keep `fn` 100% pure (zero I/O or counters inside `fn`!).',
          syntax: 'val ref = new java.util.concurrent.atomic.AtomicReference(0)\nref.updateAndGet(_ + 10)',
          keyRules: ['Keep `AtomicReference.updateAndGet(fn)` lambdas 100% pure (CAS loops can retry `fn`!).', 'Remember `ConcurrentHashMap` individual methods are thread-safe, yet check-then-act (`if !contains put`) races without `compute` / `putIfAbsent`!', 'Bound queue capacities (`ArrayBlockingQueue`) cleanly so slow consumers trigger backpressure rather than OOM crashes.'],
          commonMistakes: ['Performing side effects (`println`, DB writes, random increments) inside an `AtomicReference.updateAndGet` lambda (runs multiple times on CAS contention!).'],
          terminology: [{ term: 'CAS Purity Rule', definition: '`AtomicReference.updateAndGet` lambdas must be pure side-effect-free state transitions because optimistic retries re-execute on thread collision.' }],
          code: 'import java.util.concurrent.atomic.AtomicReference\n@main def runAtomic(): Unit =\n  val ref = AtomicReference(Map("a" -> 1))\n  val nxt = ref.updateAndGet(m => m.updated("a", m.getOrElse("a", 0) + 4))\n  println(s"a=${nxt("a")}")',
          expectedOutput: 'a=5',
          lineByLine: [{ line: 'ref.updateAndGet(m => m.updated("a", ...))', explanation: 'Atomically evolves immutable Scala `Map` across threads using lock-free CAS!' }],
          exercise: {
            title: 'Lock-Free Immutable Counter CAS Update',
            question: 'Create `val bal = AtomicReference(100)`, apply `bal.updateAndGet(b => if b >= 40 then b - 40 else b)` followed by `bal.updateAndGet(b => if b >= 80 then b - 80 else b)` cleanly, and print `bal.get` -> `60`.',
            requirements: ['Use java.util.concurrent.atomic.AtomicReference updateAndGet purely'],
            starterCode: 'import java.util.concurrent.atomic.AtomicReference\n@main def runBal(): Unit =\n  val bal = AtomicReference(100)\n  // Purely debit 40 (ok) then try debit 80 (insufficient -> unchanged) via updateAndGet\n  println(bal.get)',
            hint: 'bal.updateAndGet(b => if b >= 40 then b - 40 else b)\nbal.updateAndGet(b => if b >= 80 then b - 80 else b)',
            testCases: [{ input: '(none)', expectedOutput: '60' }],
            solutionCode: 'import java.util.concurrent.atomic.AtomicReference\n@main def runBal(): Unit =\n  val bal = AtomicReference(100)\n  bal.updateAndGet(b => if b >= 40 then b - 40 else b)\n  bal.updateAndGet(b => if b >= 80 then b - 80 else b)\n  println(bal.get)',
            solutionExplanation: 'Lock-free CAS preserves balance invariants cleanly even across contending threads!'
          },
          mcqs: [
            { q: 'Why MUST the updater lambda passed to `ref.updateAndGet(s => ...)` contain ZERO logging, HTTP calls, or external mutations?', opts: ['Compile error', 'Under high thread contention, optimistic Compare-And-Swap retries the lambda repeatedly until no other thread raced the update!', 'JVM GC crash', 'Frozen lambda'], ans: 1, exp: 'Return any decision/events out of `ref.getAndUpdate` / custom CAS helper (`ZIO Ref.modify`) BEFORE emitting side effects!' },
            { q: 'What bug still hits `if !cmap.containsKey(k) then cmap.put(k, init())` on a `ConcurrentHashMap` across two threads?', opts: ['No bug, map is Concurrent', 'Check-then-act **TOCTOU race**: both threads see `!containsKey` simultaneously and overwrite each other—use atomic `computeIfAbsent`!', 'Deadlocks always', 'Throws NullError'], ans: 1, exp: 'Compound read-then-write operations require atomic `compute`/`putIfAbsent` calls.' },
            { q: 'How do reactive streams (**FS2** / **Pekko Streams**) prevent a fast 100k msg/s source from OOM-crashing a slower SQL writer?', opts: ['Drops messages blindly', '**Pull-based Backpressure**: downstream signals demand (`N` elements) upstream rather than buffering unbounded arrays!', 'Uses Future.global', 'Thread sleep'], ans: 1, exp: 'Bounded demand cleanly paces fast producers automatically.' },
            { q: 'When sharing mutable state in Scala, why does wrapping an immutable `Map` inside `AtomicReference` often beat coarse `synchronized` locks?', opts: ['Saves GC', 'Reads (`ref.get`) are wait-free O(1) snapshots that never block readers cleanly!', 'Avoids generics', 'Runs on Spark'], ans: 1, exp: 'Read-heavy caches enjoy completely uncontended immutable snapshots.' },
            { q: 'Notice `Future` vs `FS2 Stream` when streaming a 10GB S3 export to HTTP clients: why does `Future[Vector[Byte]]` crash while `Stream[IO, Byte]` holds < 5MB RAM?', opts: ['JSON slow', '`Future` buffers the entire payload eagerly in heap before completing; `Stream` emits bounded chunks lazily one buffer at a time!', 'JVM 2GB array cap', 'Both B and C!'], ans: 3, exp: 'Use chunked reactive streams (`FS2`/`Pekko`) for large payloads cleanly!' }
          ]
        }
      ]
    },
    {
      id: 'scala-m5-projects',
      title: 'Module 5: Projects & Engineering Interview Prep',
      description: 'Senior Scala/Spark/Functional engineering interview prep plus Beginner, Intermediate, and Capstone Scala 3 projects.',
      topics: [
        {
          id: 'scala-interview-prep',
          title: 'Top Scala Interview Questions (Variance `+/-`, `val`/`def`/`lazy`, Future Trap, `tailrec`, Type Classes)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Covariant +T vs Contravariant -T (Function1[-A, +B]!)', 'val vs lazy val vs def semantics', 'Future eager vs IO lazy + for-yield parallel trap', '@tailrec O(1) stack compilation & List :: O(1) vs Vector'],
          shortSummary: 'Explain declaration-site variance (`+A`, `-A`), `Future` vs `IO` + sequential `for/yield` traps, `@tailrec` compilation, and Scala 3 `given`/`enum`/`opaque type` upgrades clearly.',
          whyImportant: 'Senior Scala interviews immediately check variance (`Function1[-In, +Out]`), `Option(null)` vs `Some(null)`, and why `List` vs `Vector` scaling differs.',
          realWorldUse: 'Senior backend Scala, Spark data engineering, and Typelevel/ZIO interviews.',
          explanation: [
            '**Variance**: Producers are covariant **`+A`** (`List[Dog]` is a `List[Animal]`), consumers are contravariant **`-A`** (`Logger[Animal]` can log `Dog`!), and invariant mutable collections (`mutable.ArrayBuffer[A]`) remain invariant!',
            '**Asynchrony**: eager `Future` runs immediately upon allocation (start before `for/yield` for parallelism!), whereas lazy effects (`ZIO`/`IO`) suspend execution cleanly.'
          ],
          howItWorks: '`Function1[-Arg, +Ret]` flips variance naturally: you can supply a function taking general `Animal` returning `Dog` anywhere `(Dog) => Animal` is required!',
          syntax: 'trait Producer[+A]; trait Consumer[-A]',
          keyRules: ['Know `Option(null) == None` vs dangerous `Some(null)`.', 'Remember `List` prepends `::` O(1) while indexing `list(i)` is `O(n)`—use `Vector` for indexing!', 'Explain clearly why `Future`s created inside `for <-` run sequentially unless bound beforehand.'],
          commonMistakes: ['Claiming mutable arrays are covariant in Scala (Scala blocks `Array[Dog]` -> `Array[Animal]` at compile time, avoiding Java’s runtime `ArrayStoreException`!).'],
          terminology: [{ term: 'Covariance (+A) vs Contravariance (-A)', definition: 'Subtyping direction preserved (`+A`: List[Dog] <: List[Animal]) vs reversed (`-A`: Sink[Animal] <: Sink[Dog]).' }],
          code: 'def scalaFact(k: String): String = k match\n  case "variance" => "Function1[-In, +Out]"\n  case "null"     => "Option(null) == None"\n  case _          => "@tailrec -> while loop"\n@main def runIv(): Unit =\n  println(s"${scalaFact("variance")} | ${scalaFact("null")}")',
          expectedOutput: 'Function1[-In, +Out] | Option(null) == None',
          lineByLine: [{ line: 'case "variance" => "Function1[-In, +Out]"', explanation: 'Inputs are contravariant (`-In`) while outputs are covariant (`+Out`).' }],
          exercise: {
            title: 'Scala 3 Concepts Classifier',
            question: 'Write `def pickConcept(need: String): String = need match { case "zero_cost_id" => "opaque type"; case "adt" => "enum"; case "stack_safe" => "@tailrec"; case _ => "Vector" }` and print calls for `"zero_cost_id"`, `"adt"`, `"stack_safe"` separated by spaces.',
            requirements: ['Use exhaustive or matched case expression cleanly'],
            starterCode: 'def pickConcept(need: String): String = ""\n@main def runIvEx(): Unit =\n  println(Vector("zero_cost_id", "adt", "stack_safe").map(pickConcept).mkString(" "))',
            hint: 'need match { case "zero_cost_id" => "opaque type"; case "adt" => "enum"; case "stack_safe" => "@tailrec"; case _ => "Vector" }',
            testCases: [{ input: '(none)', expectedOutput: 'opaque type enum @tailrec' }],
            solutionCode: 'def pickConcept(need: String): String = need match\n  case "zero_cost_id" => "opaque type"\n  case "adt"          => "enum"\n  case "stack_safe"   => "@tailrec"\n  case _              => "Vector"\n@main def runIvEx(): Unit =\n  println(Vector("zero_cost_id", "adt", "stack_safe").map(pickConcept).mkString(" "))',
            solutionExplanation: 'Distinguishes zero-allocation opaque wrappers, concise ADTs, and compiler-proven loop tail calls cleanly.'
          },
          mcqs: [
            { q: 'Why does `val xs: Array[Any] = Array[String]("a")` FAIL to compile in Scala unlike Java `Object[] arr = new String[1]`?', opts: ['Syntax bug', 'In Scala, mutable `Array[T]` is **invariant** to prevent Java’s runtime `ArrayStoreException` when assigning an `Int` into a `String[]`!', 'Only Int arrays', 'JVM limit'], ans: 1, exp: 'Immutability makes `List[+A]` & `Vector[+A]` safely covariant!' },
            { q: 'Why is `Function1[-T, +R]` contravariant in `-T` (`Animal => Unit` satisfies `Dog => Unit`)?', opts: ['Backwards design', 'A handler accepting ANY `Animal` safely handles every `Dog` passed to it!', 'Only Scala 3', 'Avoids generics'], ans: 1, exp: 'Contravariant inputs + covariant outputs follow Liskov Substitution cleanly.' },
            { q: 'Notice `list(50000)` vs `vec(50000)`: which data structure runs in `O(1)` effective time?', opts: ['List', '`Vector` (32-branch immutable trie!)', 'Range only', 'Queue'], ans: 1, exp: 'Reserve `List` for `::` head cons and recursive match decomposition.' },
            { q: 'What guarantees `opaque type Token = String` imposes ZERO extra JVM garbage-collector pressure over raw `String`?', opts: ['JVM special flag', 'Erased to raw `String` cleanly at JVM bytecode runtime—zero wrapper allocation!', 'Inlined Strings', 'Uses Array'], ans: 1, exp: 'Best of both worlds: static isolation + primitive speed!' },
            { q: 'Inside `for x <- optA; y <- List(1, 2) yield ...` vs `for x <- List(1, 2); y <- optA yield ...`, why does one fail?', opts: ['Both fail', 'First starts with `Option.flatMap` expecting an `Option` back (`List` is NOT `Option`), whereas `List` accepts `Option` via `IterableOnce`!', 'Both work', 'List fails'], ans: 1, exp: 'Match consistent monads cleanly via `.toList` / `.toOption`.' }
          ]
        },
        {
          id: 'scala-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Expense Reporter (`groupMapReduce` + `f""`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['groupMapReduce single-pass tally', 'Integer cents currency safety', 'Sorted key determinism', 'Compile-checked f"$d.$c%02d" zero padding'],
          shortSummary: 'Build a floating-point-free Expense Aggregator using `Vector`, `groupMapReduce`, alphabetical key sorting, and compile-time `f""` `%02d` cent formatting.',
          whyImportant: 'Combines Scala’s cleanest one-pass aggregation combinator (`groupMapReduce`) with integer cents avoiding `Double` drift.',
          realWorldUse: 'CLI invoice totals, Spark billing reports, and deterministic telemetry rollups.',
          explanation: [
            'Compute category sums cleanly via `rows.groupMapReduce(_._1)(_._2)(_ + _)` in one readable expression.',
            'Sort keys via `.keys.toVector.sorted` and format dollars & padded cents safely using `f"$k=$$${v / 100}.${v % 100}%02d"`!'
          ],
          howItWorks: 'Integer `/` and `%` keep amounts exact while `f"..."` checks `%02d` padding statically at compile time.',
          syntax: 'val tot = rows.groupMapReduce(_._1)(_._2)(_ + _)',
          keyRules: ['Keep financial amounts in integer cents `Int` / `Long`, never `Double`.', 'Sort map keys explicitly before outputting reports (`Map` iteration order isn’t guaranteed sorted!).', 'Format cents via `%02d` so `.05` never drops leading zero.'],
          commonMistakes: ['Iterating plain unordered HashMap keys without `.sorted` producing flaky test order!', 'Computing `(cents / 100.0)` with `Double` in large aggregations losing exact cent sums!'],
          terminology: [{ term: 'Sorted Deterministic Report', definition: 'Sorting output keys explicitly (`toVector.sorted`) so HashMap order never causes random diff noise.' }],
          code: '@main def projBudget(): Unit =\n  val rows = Vector(("api", 405), ("dev", 1505), ("dev", 495))\n  val tot = rows.groupMapReduce(_._1)(_._2)(_ + _)\n  for k <- tot.keys.toVector.sorted do\n    val v = tot(k)\n    println(f"$k=$$${v / 100}.${v % 100}%02d")',
          expectedOutput: 'api=$4.05\ndev=$20.00',
          lineByLine: [{ line: 'println(f"$k=$$${v / 100}.${v % 100}%02d")', explanation: 'Outputs literal `$` via `$$` and compile-checked `%02d` two-digit pennies cleanly!' }],
          exercise: {
            title: 'Single-Line Sorted Expense Formatter',
            question: 'Given `val rows = Vector(("b", 50), ("a", 125), ("b", 75))`, sum cleanly with `groupMapReduce`, sort keys, format each as `f"$k:$$${v / 100}.${v % 100}%02d"`, join with `,`, and print `"a:$1.25,b:$1.25"`.',
            requirements: ['Use groupMapReduce, sorted Vector, and f"" interpolator %02d'],
            starterCode: '@main def runBudgetEx(): Unit =\n  val rows = Vector(("b", 50), ("a", 125), ("b", 75))\n  // Aggregate via groupMapReduce, sort keys, format & join(",")\n  println("")',
            hint: 'val m = rows.groupMapReduce(_._1)(_._2)(_ + _)\nprintln(m.keys.toVector.sorted.map(k => { val v = m(k); f"$k:$$${v / 100}.${v % 100}%02d" }).mkString(","))',
            testCases: [{ input: '(none)', expectedOutput: 'a:$1.25,b:$1.25' }],
            solutionCode: '@main def runBudgetEx(): Unit =\n  val rows = Vector(("b", 50), ("a", 125), ("b", 75))\n  val m = rows.groupMapReduce(_._1)(_._2)(_ + _)\n  println(m.keys.toVector.sorted.map { k =>\n    val v = m(k)\n    f"$k:$$${v / 100}.${v % 100}%02d"\n  }.mkString(","))',
            solutionExplanation: '`groupMapReduce` + compile-checked `f""` delivers safe readable financial summaries cleanly.'
          },
          mcqs: [
            { q: 'Why convert `tot.keys` to `toVector.sorted` before printing financial category reports?', opts: ['Keys aren’t Iterable', 'Standard Scala HashMaps (>4 entries) don’t preserve insertion order—explicit sorting keeps reports 100% deterministic!', 'Saves heap RAM', 'Required by f""'], ans: 1, exp: 'Tiny Scala maps `Map1..Map4` appear ordered until entry 5 switches to `HashMap`—always sort explicitly!' },
            { q: 'Notice `f"$$${405 / 100}.${405 % 100}%02d"`: why write `$$` before `${...}`?', opts: ['Multiply cents', 'Escapes literal currency symbol `$` cleanly inside Scala interpolators!', 'Strict BigDecimal', 'Error format'], ans: 1, exp: '`$$` emits one `$` safely.' },
            { q: 'What single 2.13+/3 method replaced `rows.groupBy(_._1).view.mapValues(_.map(_._2).sum).toMap` cleanly?', opts: ['groupFold', '`groupMapReduce` (one linear pass!)', 'partitionSum', 'tallyMap'], ans: 1, exp: '`groupMapReduce` avoids building intermediate Vectors of pairs completely.' },
            { q: 'If `cents = 405`, what prints WITHOUT `%02d` (`s"${v/100}.${v%100}"`)?', opts: ['$4.05', '`$4.5` missing the tens-place zero!', '$4.50', 'Error'], ans: 1, exp: '`%02d` guarantees two decimal digits cleanly.' },
            { q: 'For multi-million dollar institutional ledgers exceeding `Int.MaxValue` (~$21M in cents!), what type scales cleanly?', opts: ['Float', '`Long` (up to $90 quadrillion in cents!) or `BigDecimal`!', 'Double', 'Short'], ans: 1, exp: 'Use `Long` cents (or `BigDecimal` when fractional sub-cent taxes exist).' }
          ]
        },
        {
          id: 'scala-project-intermediate',
          title: 'Project 2 (Intermediate): Enum-ADT Order State Machine & Exhaustive Reducer',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Scala 3 enum State & Event ADTs', 'Exhaustive tuple match ((state, event) match)', 'Guarded positive amount transition (if a > 0)', 'Zero-side-effect pure reducer verification'],
          shortSummary: 'Architect an unbreakable Order Workflow engine using Scala 3 parameterized **`enum`s** and exhaustive `(state, event)` pattern-matched guards.',
          whyImportant: 'Pure ADT state reducers eliminate invalid states at compile time AND mirror Event-Sourced Akka/Pekko Persistence (`EventSourcedBehavior`) directly!',
          realWorldUse: 'Pekko/Akka Typed actors, Kafka event reducers, and checkout workflow engines.',
          explanation: [
            'Declare closed **`enum Ord`** (`Draft`, `Paid(cents: Int)`, `Shipped(code: String)`) and **`enum Ev`** (`Pay(cents: Int)`, `Ship(code: String)`).',
            'Implement pure **`def reduce(s: Ord, e: Ev): Ord`** matching valid guarded `(Ord.Draft, Ev.Pay(a)) if a > 0 => Ord.Paid(a)` cleanly blocking direct `Draft -> Ship` skips!'
          ],
          howItWorks: 'Notice adding `case _ => s` as final transition catch-all intentionally leaves unpermitted events as no-ops while `show(s: Ord)` stays 100% exhaustive!',
          syntax: 'enum Ord { case Draft; case Paid(a: Int); case Shipped(c: String) }',
          keyRules: ['Model closed workflows with `enum` ADTs rather than mutable status strings.', 'Enforce business guards (`if a > 0`) inside the reducer itself.', 'Keep reducer functions 100% pure without side-effecting HTTP/DB calls inside transitions.'],
          commonMistakes: ['Allowing `Draft` orders to skip straight to `Shipped` when an API replay sends an out-of-order event!'],
          terminology: [{ term: 'Event-Sourced Reducer', definition: 'Pure `(State, Event) => State` fold cleanly rebuilding entity state from event logs.' }],
          code: 'enum Ord { case Draft; case Paid(a: Int); case Shipped(c: String) }\nenum Ev { case Pay(a: Int); case Ship(c: String) }\ndef step(s: Ord, e: Ev): Ord = (s, e) match\n  case (Ord.Draft, Ev.Pay(a)) if a > 0 => Ord.Paid(a)\n  case (Ord.Paid(_), Ev.Ship(c)) => Ord.Shipped(c)\n  case _ => s\n@main def projFsm(): Unit =\n  val a = step(step(Ord.Draft, Ev.Pay(500)), Ev.Ship("T9"))\n  val b = step(Ord.Draft, Ev.Ship("X"))\n  println(s"$a | $b")',
          expectedOutput: 'Shipped(T9) | Draft',
          lineByLine: [{ line: 'case (Ord.Draft, Ev.Pay(a)) if a > 0 => Ord.Paid(a)', explanation: 'Atomically verifies current state, event payload, AND positive amount invariant!' }],
          exercise: {
            title: 'Tuple State Reducer with Cancel Guard',
            question: 'Extend `enum Ord { case Draft; case Paid(a: Int); case Shipped(c: String); case Cancelled }` and `enum Ev { case Pay(a: Int); case Cancel }`. Permit `Draft + Cancel -> Cancelled` while keeping `Paid + Cancel -> Paid(a)`. Print `step(Ord.Draft, Ev.Cancel)` and `step(Ord.Paid(90), Ev.Cancel)` -> `"Cancelled | Paid(90)"`.',
            requirements: ['Use Scala 3 enum ADTs and guarded tuple match'],
            starterCode: 'enum Ord { case Draft; case Paid(a: Int); case Cancelled }\nenum Ev { case Pay(a: Int); case Cancel }\ndef step(s: Ord, e: Ev): Ord = (s, e) match\n  case (Ord.Draft, Ev.Pay(a)) if a > 0 => Ord.Paid(a)\n  // Allow ONLY Draft + Cancel -> Cancelled\n  case _ => s\n@main def runFsmEx(): Unit =\n  println(s"${step(Ord.Draft, Ev.Cancel)} | ${step(Ord.Paid(90), Ev.Cancel)}")',
            hint: 'case (Ord.Draft, Ev.Cancel) => Ord.Cancelled',
            testCases: [{ input: '(none)', expectedOutput: 'Cancelled | Paid(90)' }],
            solutionCode: 'enum Ord { case Draft; case Paid(a: Int); case Cancelled }\nenum Ev { case Pay(a: Int); case Cancel }\ndef step(s: Ord, e: Ev): Ord = (s, e) match\n  case (Ord.Draft, Ev.Pay(a)) if a > 0 => Ord.Paid(a)\n  case (Ord.Draft, Ev.Cancel) => Ord.Cancelled\n  case _ => s\n@main def runFsmEx(): Unit =\n  println(s"${step(Ord.Draft, Ev.Cancel)} | ${step(Ord.Paid(90), Ev.Cancel)}")',
            solutionExplanation: 'Tuple pattern guards reject paid cancellations concisely without nesting.'
          },
          mcqs: [
            { q: 'Why does `enum Ord` outperform an `Order` class carrying 3 nullable booleans (`isPaid`, `isShipped`, `trackingCode: Option[String]`)?', opts: ['Less typing only', 'Eliminates impossible states (`isShipped = true, trackingCode = None`) completely at compile time!', 'Faster JSON', 'Spark requires enums'], ans: 1, exp: 'Make invalid states unrepresentable!' },
            { q: 'Why test `(Ord.Draft, Ev.Ship("X")) -> Ord.Draft` AND `(Ord.Draft, Ev.Pay(-5)) -> Ord.Draft` explicitly?', opts: ['Padding test count', 'Proves business invariants hold against out-of-order replays or invalid client payloads cleanly!', 'For JVM warmup', 'Syntax check'], ans: 1, exp: 'Negative transition invariants prevent critical billing exploits.' },
            { q: 'In Akka / Pekko Event Sourcing, if an order received `Vector(Pay(500), Ship("T9"))`, how cleanly does Scala rebuild state?', opts: ['Mutable setter loop', '`events.foldLeft(Ord.Draft)(step)` cleanly replays any history log in 1 expression!', 'Needs SQL join', 'Reflection'], ans: 1, exp: 'Pure reducers turn `foldLeft` directly into Event Sourcing!' },
            { q: 'Notice `step` returns unchanged `s` for illegal commands vs returning `Either[TransitionErr, Ord]`: when is returning `Either` even better in REST APIs?', opts: ['Never', 'Whenever HTTP clients need HTTP `409 Conflict` feedback explaining *why* canceling a shipped order was rejected!', 'Only CLI', 'Takes more stack'], ans: 1, exp: 'Use `Either[InvalidTransition, Ord]` when callers act on rejection reasons.' },
            { q: 'Does matching `(s, e)` allocate a large heap Tuple every call?', opts: ['No, JVM HotSpot scalar-replaces short-lived tuples completely (`escape analysis`) or switch nested matches in hot paths!', 'Always leaks RAM', 'Blocks threads', 'Requires @tailrec'], ans: 0, exp: 'JVM escape analysis keeps tuple pattern matching both crisp and zero-cost!' }
          ]
        },
        {
          id: 'scala-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window API Rate Limiter (Immutable Vector/Queue Core)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Immutable Queue[Long] window eviction (.dropWhile)', 'Injectable clock nowMs determinism', 'Pure (allowed, nextState) state-machine design', 'Concurrency readiness (AtomicReference / ZIO Ref)'],
          shortSummary: 'Build a clean sliding-window Rate Limiter tracking client timestamps with immutable **`Queue.dropWhile`**, returning `(Boolean, RateLimiter)` cleanly ready for ZIO `Ref` / `AtomicReference`!',
          whyImportant: 'Notice returning `(allowed: Boolean, updated: RateLimiter)` keeps core rate limiting 100% immutable & thread-safe—dropping seamlessly into `AtomicReference.getAndUpdate` or ZIO `Ref.modify`!',
          realWorldUse: 'http4s/Pekko throttling middleware, ZIO `Ref.modify` concurrent limiters, and testable API gateways.',
          explanation: [
            'Per tenant key, drop expired timestamps at head via `q.dropWhile(t => nowMs - t >= winMs)`. If `kept.size >= maxReq`, return `(false, copyWith(kept))` without appending `nowMs`!',
            'Notice wrapping an immutable **`RateLimiter`** inside `AtomicReference` (`CAS` loop) or `ZIO Ref.modify` makes multi-threaded concurrent throttling lock-free and race-free!'
          ],
          howItWorks: 'Injecting `nowMs: Long` tests boundary milliseconds in zero-delay pure assertions.',
          syntax: 'val kept = q.dropWhile(t => nowMs - t >= winMs)',
          keyRules: ['Keep core window state transitions pure `(allowed, nextState)`.', 'Drop expired head entries with `.dropWhile` rather than scanning everything manually.', 'Never append blocked rejected timestamps into admitted quotas.'],
          commonMistakes: ['Recording rejected `false` attempts into `kept` causing permanent retry lockouts!', 'Sharing mutable `HashMap` across Scala `Future` threads without `Ref`/`AtomicReference`/`Mutex`!'],
          terminology: [{ term: 'Pure Ref.modify Limiter', definition: 'Returning `(decision, nextImmutableState)` cleanly so atomic CAS / `ZIO Ref` updates stay thread-safe with zero locks.' }],
          code: 'import scala.collection.immutable.Queue\ncase class Limiter(maxReq: Int, winMs: Long, hits: Map[String, Queue[Long]] = Map.empty):\n  def allow(k: String, nowMs: Long): (Boolean, Limiter) =\n    val kept = hits.getOrElse(k, Queue.empty).dropWhile(t => nowMs - t >= winMs)\n    if kept.size >= maxReq then (false, copy(hits = hits.updated(k, kept)))\n    else (true, copy(hits = hits.updated(k, kept.enqueue(nowMs))))\n@main def projLim(): Unit =\n  var l = Limiter(2, 1000L)\n  val res = Vector(100L, 200L, 300L, 1200L).map { t => val (ok, nxt) = l.allow("u", t); l = nxt; ok }\n  println(res.mkString(" "))',
          expectedOutput: 'true true false true',
          lineByLine: [{ line: '.dropWhile(t => nowMs - t >= winMs)', explanation: 'Evicts expired front entries from immutable `Queue` cleanly without mutating shared state!' }],
          exercise: {
            title: 'HTTP Status `200`/`429` Immutable Quota Checker',
            question: 'Write `Quota(maxReq: Int, winMs: Long, hits: Map[String, Queue[Long]] = Map.empty)` method `def check(k: String, now: Long): (Int, Quota)` returning `200` if allowed and `429` if throttled. Test `"a"` across `Vector(0L, 100L, 200L, 600L)` with `(maxReq = 2, winMs = 500L)` printing `"200 200 429 200"`.',
            requirements: ['Return pure (Int, Quota) tuple cleanly with immutable Queue.dropWhile'],
            starterCode: 'import scala.collection.immutable.Queue\ncase class Quota(maxReq: Int, winMs: Long, hits: Map[String, Queue[Long]] = Map.empty):\n  def check(k: String, now: Long): (Int, Quota) =\n    // Drop expired hits; return (429, updated) or enqueue & return (200, updated)\n    (200, this)\n@main def runLimEx(): Unit =\n  var q = Quota(2, 500L)\n  val out = Vector(0L, 100L, 200L, 600L).map { t => val (code, nxt) = q.check("a", t); q = nxt; code }\n  println(out.mkString(" "))',
            hint: 'val kept = hits.getOrElse(k, Queue.empty).dropWhile(t => now - t >= winMs)\nif kept.size >= maxReq then (429, copy(hits = hits.updated(k, kept)))\nelse (200, copy(hits = hits.updated(k, kept.enqueue(now))))',
            testCases: [{ input: '(none)', expectedOutput: '200 200 429 200' }],
            solutionCode: 'import scala.collection.immutable.Queue\ncase class Quota(maxReq: Int, winMs: Long, hits: Map[String, Queue[Long]] = Map.empty):\n  def check(k: String, now: Long): (Int, Quota) =\n    val kept = hits.getOrElse(k, Queue.empty).dropWhile(t => now - t >= winMs)\n    if kept.size >= maxReq then (429, copy(hits = hits.updated(k, kept)))\n    else (200, copy(hits = hits.updated(k, kept.enqueue(now))))\n@main def runLimEx(): Unit =\n  var q = Quota(2, 500L)\n  val out = Vector(0L, 100L, 200L, 600L).map { t => val (code, nxt) = q.check("a", t); q = nxt; code }\n  println(out.mkString(" "))',
            solutionExplanation: 'Pure `(Int, Quota)` returns integrate directly into ZIO `Ref.modify` or lock-free `AtomicReference` updates.'
          },
          mcqs: [
            { q: 'Why does returning `(Boolean, Limiter)` cleanly from `allow(...)` shine in concurrent Cats Effect / ZIO HTTP servers?', opts: ['No GC needed', 'Plugs straight into atomic `ref.modify(l => l.allow(k, now).swap)` lock-free state transitions cleanly!', 'Faster Hash', 'Required by sbt'], ans: 1, exp: 'Pure state-transition signatures decouple throttling math completely from concurrency primitives!' },
            { q: 'Notice in `Quota.check`, why prune `if kept.isEmpty then hits.removed(k)` cleanly in server deployments?', opts: ['Queue error', 'Frees idle one-off client keys so `hits` map never retains millions of stale empty Queues in heap RAM!', 'Faster drops', 'Avoids StackOverflow'], ans: 1, exp: 'Reclaiming empty client buckets bounds long-term memory cleanly.' },
            { q: 'What happens if `AtomicReference[Limiter]` retries an optimistic CAS update under heavy thread contention?', opts: ['Deadlocks', 'Because `Limiter` and `Queue` are 100% immutable, pure CAS retries remain safe without lock contention or data corruption!', 'Duplicates timestamps', 'Throws ConcurrentError'], ans: 1, exp: 'Immutable functional data structures make optimistic retry-loops trivial to reason about.' },
            { q: 'Why compare `now - t >= winMs` cleanly instead of `now - t > winMs` on a 500ms window?', opts: ['JVM quirk', 'A hit at `t = 0` expires right when `now = 500` (`[0, 500)` half-open interval has exact duration 500ms)!', 'Float round', 'Overflow'], ans: 1, exp: 'Half-open `[t0, t0 + winMs)` avoids 1ms off-by-one bursts across window edges.' },
            { q: 'Why swap in-memory `Limiter` for Redis when deploying 6 parallel `http4s` Kubernetes containers?', opts: ['Scala Map limit', 'Each container owns isolated JVM RAM—Redis enforces global per-API-key quotas across all pods cleanly!', 'Strings unsupported', 'Queue overflow'], ans: 1, exp: 'Same `QuotaPort` trait switches transparently between local Fakes and Redis in prod.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'scala-proj-budget',
      title: 'Cents-Exact Scala 3 Expense Reporter',
      difficulty: 'Beginner',
      overview: 'Aggregate financial records in integer cents cleanly using Scala `groupMapReduce`, sorted keys, and compile-time `f""` formatting.',
      objectives: ['Use immutable Vector + single-pass groupMapReduce', 'Format zero-padded dollars safely without Double drift'],
      requiredConcepts: ['groupMapReduce', 'Sorted Vector keys', 'Integer cents', 'f"" interpolator %02d'],
      steps: [
        'Model inputs as immutable `(String, Int)` tuples in a `Vector`.',
        'Aggregate category totals in one pass via `groupMapReduce(_._1)(_._2)(_ + _)`.',
        'Sort keys explicitly and output exact `$X.YY` summaries.'
      ],
      sourceCode: '@main def b(): Unit =\n  val m = Vector(("api", 405), ("dev", 1505), ("dev", 495)).groupMapReduce(_._1)(_._2)(_ + _)\n  for k <- m.keys.toVector.sorted do { val v = m(k); println(f"$k=$$${v / 100}.${v % 100}%02d") }',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Eliminates rounding drift and mutable accumulators in clean idiomatic Scala 3.',
      extensions: ['Stream CSV reports lazily using `scala.util.Using(Source.fromFile(...))`.', 'Derive JSON export via `derives JsonEncoder`.'],
      languageLabel: 'Scala'
    },
    {
      id: 'scala-proj-fsm',
      title: 'Enum-ADT Order Workflow State Machine',
      difficulty: 'Intermediate',
      overview: 'Build a pure, exhaustively modeled order state machine using Scala 3 parameterized `enum` ADTs and guarded tuple matches.',
      objectives: ['Represent states via closed Scala 3 enum cases', 'Verify guarded legal and rejected transitions cleanly'],
      requiredConcepts: ['Scala 3 enum ADT', 'Tuple match', 'Pattern guards (if)', 'Pure reducer'],
      steps: [
        'Declare closed `enum Ord` and `enum Ev` hierarchies.',
        'Implement pure `step(s, e)` verifying positive payment invariants.',
        'Test valid chains and invalid state jumps deterministically.'
      ],
      sourceCode: 'enum S { case Draft; case Paid(a: Int); case Shipped(c: String) }\nenum E { case Pay(a: Int); case Ship(c: String) }\ndef step(s: S, e: E): S = (s, e) match\n  case (S.Draft, E.Pay(a)) if a > 0 => S.Paid(a)\n  case (S.Paid(_), E.Ship(c)) => S.Shipped(c)\n  case _ => s\n@main def f(): Unit = println(s"${step(step(S.Draft, E.Pay(500)), E.Ship("T9"))} | ${step(S.Draft, E.Ship("X"))}")',
      expectedResult: 'Shipped(T9) | Draft',
      explanation: 'Pure Event-Sourcing foundation cleanly compatible with Pekko Persistence and Tapir.',
      extensions: ['Return `Either[Err, S]` reporting exact rejection reasons.', 'Replay event lists with `events.foldLeft(S.Draft)(step)`.'],
      languageLabel: 'Scala'
    },
    {
      id: 'scala-proj-limiter',
      title: 'Immutable Sliding-Window API Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Engineer a lock-free-ready immutable sliding-window Rate Limiter backed by `Queue.dropWhile` and injectable clocks.',
      objectives: ['Prune expired hits immutably via Queue.dropWhile', 'Keep transitions pure (decision, nextState) for ZIO Ref'],
      requiredConcepts: ['immutable.Queue', 'dropWhile eviction', 'Pure tuple state', 'Time injection'],
      steps: [
        'Track per-key timestamps cleanly inside `immutable.Queue[Long]`.',
        'Evict stale hits via `dropWhile(t => now - t >= winMs)` cleanly.',
        'Return `(200, updated)` or `(429, pruned)` ready for `Ref.modify`.'
      ],
      sourceCode: 'import scala.collection.immutable.Queue\ncase class L(m: Int, w: Long, h: Map[String, Queue[Long]] = Map.empty):\n  def ok(k: String, n: Long): (Boolean, L) =\n    val ks = h.getOrElse(k, Queue.empty).dropWhile(t => n - t >= w)\n    if ks.size >= m then (false, copy(h = h.updated(k, ks))) else (true, copy(h = h.updated(k, ks.enqueue(n))))\n@main def run(): Unit =\n  var l = L(2, 1000L)\n  println(Vector(100L, 200L, 300L, 1200L).map { t => val (b, x) = l.ok("u", t); l = x; b }.mkString(" "))',
      expectedResult: 'true true false true',
      explanation: 'Clean functional backend foundation ready directly for http4s and ZIO HTTP.',
      extensions: ['Wrap inside `AtomicReference` or Cats Effect `Ref[IO, L]`.', 'Prune idle empty keys cleanly during eviction.'],
      languageLabel: 'Scala'
    }
  ]
};
