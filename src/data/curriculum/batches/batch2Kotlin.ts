import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2KotlinCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Kotlin', 'simulated', [
    {
      id: 'kt-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Kotlin multiplatform & JVM ecosystem, tooling/Gradle, syntax & main, val vs var, data types & smart casts, I/O, null-safety (?. / ?:), operators, and string templates.',
      topics: [
        {
          id: 'kt-intro-uses',
          title: 'Introduction to Kotlin, JVM Interop, Android & Multiplatform',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['100% bidirectional Java interop', 'Compile-time null safety', 'Android, Ktor backends & Compose Multiplatform', 'Concise expression style'],
          shortSummary: 'Kotlin is a concise, statically typed, null-safe language running natively on the JVM, Android, JS/Wasm, and native mobile platforms.',
          whyImportant: 'Kotlin preserves Java’s massive ecosystem while eliminating NullPointerExceptions, verbose boilerplate POJOs, and callback hell!',
          realWorldUse: 'Official Android/Jetpack Compose development, Ktor/Spring Boot Kotlin backends, and Kotlin Multiplatform (KMP) shared SDKs.',
          explanation: [
            'Designed by JetBrains to fix Java pain points cleanly without giving up 100% Java library interoperability: Kotlin compiles straight to JVM `.class` bytecode (as well as JS, Wasm, and LLVM native binaries!).',
            'Type-level nullability (`String` vs `String?`) moves billion-dollar `NullPointerException` bugs from runtime production straight into compiler errors.'
          ],
          howItWorks: '`kotlinc` compiles `.kt` sources cleanly on JVM while generating standard Java-callable getters/methods.',
          syntax: 'fun main() {\n    println("Kotlin Multiplatform Ready")\n}',
          keyRules: ['Prefer immutable `val` declarations by default.', 'Distinguish non-null `String` from nullable `String?` explicitly.', 'Keep `fun main()` clean—no wrapper class required in modern Kotlin 1.3+.'],
          commonMistakes: ['Writing unnecessary `;` semicolons and Java-style `public class Main` wrappers around standalone Kotlin entry files.', 'Calling `!!` forced non-null assertions everywhere defeating null safety.'],
          terminology: [
            { term: 'JVM Interoperability', definition: 'Seamless two-way calls between Java classes and Kotlin code inside the same Gradle project.' },
            { term: 'Kotlin Multiplatform (KMP)', definition: 'Sharing tested Kotlin business/networking logic across Android, iOS, Desktop, and Web.' }
          ],
          code: 'fun main() {\n    val target = "Kotlin 2.0"\n    println("Running $target cleanly")\n}',
          expectedOutput: 'Running Kotlin 2.0 cleanly',
          lineByLine: [{ line: 'println("Running $target cleanly")', explanation: 'String template interpolates `target` concisely with zero `+` concatenation noise.' }],
          exercise: {
            title: 'Zero-Boilerplate Kotlin Entry',
            question: 'Declare `val lang = "Kotlin"` and `val year = 2026` inside top-level `fun main()` and print `"CodePulse Kotlin@2026"`.',
            requirements: ['Use top-level fun main() and string templates $var'],
            starterCode: 'fun main() {\n    val lang = "Kotlin"\n    val year = 2026\n    // Print CodePulse Kotlin@2026\n}',
            hint: 'println("CodePulse $lang@$year")',
            testCases: [{ input: '(none)', expectedOutput: 'CodePulse Kotlin@2026' }],
            solutionCode: 'fun main() {\n    val lang = "Kotlin"\n    val year = 2026\n    println("CodePulse $lang@$year")\n}',
            solutionExplanation: 'Kotlin omits wrapper class boilerplate and supports `$variable` template interpolation natively.'
          },
          mcqs: [
            { q: 'Which Kotlin feature eliminates most `NullPointerException` crashes before code even compiles?', opts: ['Optional class everywhere', 'Compiler-enforced distinction between non-null (`String`) and nullable (`String?`) types', 'Runtime try/catch wrapper', 'Default null values'], ans: 1, exp: 'Calling `.length` on `String?` fails compilation unless safely unwrapped (`?.` or `?:`).' },
            { q: 'Does Kotlin `fun main()` require wrapping inside a `class Main` like Java 8?', opts: ['Yes, always', 'No—top-level functions run natively with zero class wrapper!', 'Only in Android', 'Gradle requirement'], ans: 1, exp: 'Kotlin supports package/top-level functions cleanly.' },
            { q: 'Can existing Java libraries (Spring Boot, Jackson, JDBC) be called directly from Kotlin?', opts: ['Only via JNI', 'Yes—100% seamless bidirectional JVM interoperability!', 'Only interfaces', 'Requires wrappers'], ans: 1, exp: 'Kotlin calls Java APIs cleanly and vice versa.' },
            { q: 'What build tool powers standard Kotlin JVM & Android projects?', opts: ['Maven only', 'Gradle Kotlin DSL (`build.gradle.kts`)', 'Cargo', 'npm'], ans: 1, exp: 'Gradle (`build.gradle.kts`) is the primary Kotlin toolchain.' },
            { q: 'Which Kotlin 2.0 compiler upgrade dramatically accelerates clean and incremental builds?', opts: ['JVM 8 only', 'K2 unified compiler frontend', 'C++ backend', 'Interpreted bytecode'], ans: 1, exp: 'K2 unifies IDE analysis and `kotlinc` frontend for 2x+ compile speed.' }
          ]
        },
        {
          id: 'kt-hello',
          title: 'Kotlin Syntax, Top-Level `fun main()`, `val` vs `var` & `const val`',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['`val` (read-only) vs `var` (mutable)', 'Compile-time `const val`', 'KDoc /** ... */ comments', 'Single-expression functions `=`'],
          shortSummary: 'Default every binding to `val`, write single-expression helpers (`fun sq(x: Int) = x * x`), and reserve `const val` for compile-time constants.',
          whyImportant: 'Defaulting to `val` everywhere avoids shared state mutation bugs in concurrent coroutines and Jetpack Compose UI state!',
          realWorldUse: 'Configuration constants, immutable UI view states, and concise one-line helper functions.',
          explanation: [
            'Remember **`val`** means the reference cannot be reassigned (like Java `final` / JS `const`), whereas **`var`** allows reassignment—note an immutable `val list = mutableListOf(1)` STILL allows mutating elements inside the list unless using `listOf(1)`!',
            'Use **`const val`** at top-level or inside `object` for compile-time primitive/string constants, and single-expression syntax `fun add(a: Int, b: Int) = a + b` for concise pure functions.'
          ],
          howItWorks: 'Statements need NO semicolons unless placing two statements on the same physical line.',
          syntax: 'const val MAX_RETRY = 3\nfun doubleIt(x: Int) = x * 2',
          keyRules: ['Prefer `val` over `var` whenever reassignment is unnecessary.', 'Use `listOf()` (read-only) rather than `val list = mutableListOf()` when public collections shouldn’t mutate.', 'Use `const val` strictly for compile-time primitives/Strings outside functions.'],
          commonMistakes: ['Thinking `val list = mutableListOf(1)` makes elements immutable (`val` locks ONLY the variable binding—use `listOf(1)` for read-only!).', 'Putting `const val x = calc()` (compile error: `const val` requires compile-time literals!).'],
          terminology: [{ term: 'Single-Expression Function', definition: 'Concise Kotlin function `fun f(x: Int) = x + 1` omitting braces and `return`.' }],
          code: 'const val BASE = 10\nfun addBase(n: Int) = n + BASE\nfun main() {\n    val x = 7\n    var count = 1\n    count += 2\n    println("${addBase(x)} $count")\n}',
          expectedOutput: '17 3',
          lineByLine: [{ line: 'fun addBase(n: Int) = n + BASE', explanation: 'Infers `Int` return cleanly on single-expression helper.' }],
          exercise: {
            title: 'Immutable Binding & Expression Helper',
            question: 'Define `const val TAX = 5` and single-expression `fun total(p: Int) = p + TAX`, compute `total(45)`, and print `"Total=50"`.',
            requirements: ['Use const val and single-expression = syntax'],
            starterCode: 'const val TAX = 5\n// Define single-expression fun total(p: Int)\nfun main() { /* println("Total=${total(45)}") */ }',
            hint: 'fun total(p: Int) = p + TAX',
            testCases: [{ input: '(none)', expectedOutput: 'Total=50' }],
            solutionCode: 'const val TAX = 5\nfun total(p: Int) = p + TAX\nfun main() { println("Total=${total(45)}") }',
            solutionExplanation: 'Single-expression `=` removes brace noise while `const val` inlines `TAX` at compile time.'
          },
          mcqs: [
            { q: 'What happens if `val items = mutableListOf(1, 2); items.add(3)` runs?', opts: ['Compile error because of `val`', 'Succeeds (`val` prevents reassigning `items = ...`, NOT mutating the underlying `MutableList`)!', 'Throws exception', 'Creates new list'], ans: 1, exp: 'Combine `val` with read-only `listOf()` when collections shouldn’t change.' },
            { q: 'Why does `fun calc() { const val K = 5 }` fail to compile?', opts: ['Wrong type', '`const val` is allowed ONLY at top-level or inside `object` / `companion object` with compile-time constants', 'Needs var', 'Semicolon missing'], ans: 1, exp: 'Use plain local `val` inside functions.' },
            { q: 'What does `fun inc(x: Int) = x + 1` infer as its return type?', opts: ['Unit', 'Int (inferred cleanly for single-expression functions, though annotate exported public APIs explicitly!)', 'Any', 'Compile error'], ans: 1, exp: 'Single-expression bodies allow return-type inference.' },
            { q: 'What return type replaces Java’s `void` when a Kotlin function returns nothing useful?', opts: ['Void', 'Unit (an actual singleton object!)', 'Nothing', 'Null'], ans: 1, exp: 'Returning `Unit` seamlessly integrates functions into generics!' },
            { q: 'What return type `Nothing` signifies (`fun fail(m: String): Nothing = throw Error(m)`)?', opts: ['Same as Unit', 'Function NEVER returns normally (always throws or loops forever), fitting inside Elvis `x ?: fail("missing")`!', 'Returns null', 'Deprecated'], ans: 1, exp: '`val name = user.name ?: fail("no name")` narrows `name` cleanly because `fail` returns `Nothing`!' }
          ]
        },
        {
          id: 'kt-types-casting',
          title: 'Data Types, No Implicit Widening, Smart Casts & Safe `as?` Casting',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Everything is an object (Int, Double, Boolean)', 'No silent Int -> Long promotion', 'Smart casts after `is` checks', 'Safe cast `as?` vs throwing `as`'],
          shortSummary: 'Convert numbers explicitly via `.toLong()` / `.toDouble()`, rely on Kotlin’s automatic smart casts after `is`, and always prefer safe `as?`.',
          whyImportant: 'Unlike Java (`long x = intVal;`), Kotlin rejects implicit `Int -> Long` promotion—AND safe cast `x as? User` returns `null` instead of throwing `ClassCastException`!',
          realWorldUse: 'Android `Bundle` extra safe casts (`as? String`), money math (`BigDecimal`), and polymorphic dispatch.',
          explanation: [
            'In Kotlin, `val l: Long = 5` only works for literals; passing an `Int` variable `n` into a `Long` parameter requires **`n.toLong()`** explicitly (prevents subtle precision surprises cleanly!).',
            'When checking `if (obj is String)`, Kotlin **smart-casts** `obj` automatically inside the block so you call `obj.length` immediately without repeating `(String) obj`!'
          ],
          howItWorks: 'Use `as? TargetType ?: fallback` for safe type casting with zero `ClassCastException` crashes.',
          syntax: 'val n: Int = "42".toIntOrNull() ?: 0\nval text = anyVal as? String ?: "none"',
          keyRules: ['Convert numbers explicitly via `.toInt()`, `.toLong()`, `.toDouble()`.', 'Use `.toIntOrNull()` rather than `.toInt()` on untrusted user strings.', 'Prefer `x as? Target` (safe cast) over unchecked `x as Target`.'],
          commonMistakes: ['Calling `"abc".toInt()` on user input (`NumberFormatException` crash—use `.toIntOrNull()`!).', 'Comparing `val a: Int? = 1000; val b: Int? = 1000` with `===` reference identity (`false` due to JVM Integer boxing!).'],
          terminology: [{ term: 'Smart Cast', definition: 'Automatic compiler cast after `is` / `!= null` checks eliminating redundant manual casts.' }],
          code: 'fun describe(x: Any): String {\n    if (x is String) return "len=${x.length}"\n    val num = (x as? Int) ?: -1\n    return "num=$num"\n}\nfun main() { println("${describe("kotlin")} ${describe(true)}") }',
          expectedOutput: 'len=6 num=-1',
          lineByLine: [{ line: 'if (x is String) return "len=${x.length}"', explanation: 'Smart-casts `x` directly into `String` inside the branch cleanly.' }],
          exercise: {
            title: 'Safe String-to-Int Parser & Cast',
            question: 'Convert `inputs = listOf("15", "bad", "5")` cleanly using `.toIntOrNull() ?: 0`, sum all integers, and print `"20"`.',
            requirements: ['Use safe .toIntOrNull() instead of throwing .toInt()'],
            starterCode: 'fun main() {\n    val raw = listOf("15", "bad", "5")\n    // Sum safely via toIntOrNull() ?: 0\n    _ = raw\n}',
            hint: 'println(raw.sumOf { it.toIntOrNull() ?: 0 })',
            testCases: [{ input: '(none)', expectedOutput: '20' }],
            solutionCode: 'fun main() {\n    val raw = listOf("15", "bad", "5")\n    println(raw.sumOf { it.toIntOrNull() ?: 0 })\n}',
            solutionExplanation: 'Combines safe `.toIntOrNull()` + Elvis fallback inside clean `sumOf` aggregation.'
          },
          mcqs: [
            { q: 'Why does `val n: Int = 5; val big: Long = n` fail to compile in Kotlin?', opts: ['Size bug', 'Kotlin forbids implicit numeric widening—write `n.toLong()` explicitly!', 'Needs var', 'JVM limit'], ans: 1, exp: 'Explicit `.toLong()` / `.toDouble()` keeps overload resolution crystal clear.' },
            { q: 'How does `x as? String` differ from `x as String` when `x = 123`?', opts: ['Both throw', '`as?` returns `null` safely (`String?`), whereas `as` throws `ClassCastException`!', 'Both return "123"', 'Compile error'], ans: 1, exp: 'Combine `x as? Type ?: default` to handle dynamic types safely.' },
            { q: 'Why can Kotlin smart-casting fail on a mutable `var prop: String?` property inside a class?', opts: ['Compiler lazy', 'Another thread (or getter) could alter `var prop` between the `is`/null check and the next line—copy into local `val` or use `?.let`!', 'Strings are huge', 'Android only'], ans: 1, exp: 'Capture mutable fields in local `val` or `?.let { ... }` for reliable smart-casting.' },
            { q: 'Which parsing method converts `"invalid"` cleanly into `null` instead of crashing?', opts: ['Integer.parseInt', '"invalid".toIntOrNull()', '"invalid".toInt()', 'as? Int'], ans: 1, exp: 'Notice `"invalid" as? Int` yields `null` even on `"42"` (`String` is NOT an `Int`!); always parse via `.toIntOrNull()`!' },
            { q: 'What does `val a = 1_000_000; val b: Long = 1_000_000L` allow in readability?', opts: ['Compile error', 'Underscores `_` cleanly separate digit groups in numeric literals with zero runtime cost', 'Creates String', 'Hex only'], ans: 1, exp: 'Digit underscores keep large counts/thresholds readable cleanly.' }
          ]
        },
        {
          id: 'kt-null-safety',
          title: 'Null Safety (`?`, Safe Calls `?.`, Elvis `?:`) & `!!` Anti-Pattern',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Nullable Type? vs non-null Type', 'Chained safe calls user?.addr?.city', 'Elvis ?: fallback & early return', 'Platform types T! from Java'],
          shortSummary: 'Eliminate NullPointerExceptions statically via nullable `?` types, chained `?.` calls, and Elvis `?:` early returns.',
          whyImportant: 'Combining **`val user = findUser(id) ?: return`** handles missing records flatly in one line with zero nested null checks!',
          realWorldUse: 'JSON optional fields, Android view bindings, REST query parameters, and Java interop boundaries.',
          explanation: [
            'In Kotlin, `String` NEVER holds `null`; `String?` explicitly permits `null` and locks down methods until checked cleanly with `?.` (safe call) or `?:` (Elvis fallback/return/throw).',
            'Watch out for **Java interop Platform Types (`String!`)**: Java methods lacking `@Nullable`/`@NotNull` annotations leave Kotlin trusting you—assign explicit nullable types `val s: String? = javaObj.getTag()` at Java boundaries!'
          ],
          howItWorks: 'Elvis `a ?: b` evaluates `b` ONLY when `a` is `null`, preserving `0`, `false`, and `""` cleanly!',
          syntax: 'val city = user?.address?.city ?: "Unknown"\nval item = cache[id] ?: return null',
          keyRules: ['Avoid `!!` (double-bang)—only throws generic NPEs when assumptions change.', 'Use `x ?: return` / `x ?: throw ...` cleanly for guard checks.', 'Annotate or safely handle Java platform types (`T!`) as nullable `T?` at boundaries.'],
          commonMistakes: ['Putting `!!` everywhere (`user!!.name!!`) recreating Java NPE crashes in Kotlin.', 'Writing `if (x != null) x.doA()` on a mutable class `var` instead of `x?.doA()`.'],
          terminology: [
            { term: 'Elvis Operator (?:)', definition: 'Returns left operand if non-null, otherwise evaluates right expression (`default` / `return` / `throw`).' },
            { term: 'Platform Type (T!)', definition: 'Java type with unknown nullability across the Kotlin-Java interop boundary.' }
          ],
          code: 'fun cityOf(city: String?): String = city?.trim()?.uppercase() ?: "UNKNOWN"\nfun main() {\n    println("${cityOf("  tokyo ")} | ${cityOf(null)}")\n}',
          expectedOutput: 'TOKYO | UNKNOWN',
          lineByLine: [{ line: 'city?.trim()?.uppercase() ?: "UNKNOWN"', explanation: 'Short-circuits safely on `null` and defaults cleanly via Elvis `?:`.' }],
          exercise: {
            title: 'Elvis Guarded Discount Resolver',
            question: 'Write `resolveName(raw: String?): String`: use `val clean = raw?.trim()?.takeIf { it.isNotEmpty() } ?: return "Guest"` and return `"User:$clean"`. Print calls on `" Ada "` and `"   "`.',
            requirements: ['Use ?. safe calls, takeIf, and Elvis ?: return cleanly'],
            starterCode: 'fun resolveName(raw: String?): String {\n    // Trim, filter non-empty via takeIf, Elvis ?: return "Guest"\n    return ""\n}\nfun main() { println("${resolveName(" Ada ")} | ${resolveName("   ")}") }',
            hint: 'val clean = raw?.trim()?.takeIf { it.isNotEmpty() } ?: return "Guest"; return "User:$clean"',
            testCases: [{ input: '(none)', expectedOutput: 'User:Ada | Guest' }],
            solutionCode: 'fun resolveName(raw: String?): String {\n    val clean = raw?.trim()?.takeIf { it.isNotEmpty() } ?: return "Guest"\n    return "User:$clean"\n}\nfun main() { println("${resolveName(" Ada ")} | ${resolveName("   ")}") }',
            solutionExplanation: 'Combines safe chaining, blank filtering (`takeIf`), and Elvis early return smoothly.'
          },
          mcqs: [
            { q: 'What value does `val n: Int? = 0; println(n ?: 10)` print in Kotlin (unlike JS `||`)?', opts: ['10', '0 (`?:` triggers ONLY on `null`, preserving valid `0`, `false`, and `""`!)', 'null', 'Compile error'], ans: 1, exp: 'Elvis matches strict `null` checks cleanly.' },
            { q: 'Why do Kotlin style guides ban `!!` in production code?', opts: ['Slower CPU', 'Throws NullPointerException immediately if runtime assumptions change—replace with `?:` or `requireNotNull(..., { msg })`!', 'Android rejects it', 'Blocks coroutines'], ans: 1, exp: 'Even `requireNotNull` / `checkNotNull` provide clear diagnostic context instead of blind `!!`.' },
            { q: 'When `user?.let { send(it) }` runs on a non-null `user`, how can an accidental empty `else` bug occur with `user?.let { A } ?: B`?', opts: ['Always fine', 'If block `A` returns `null`, BOTH `A` AND `B` execute!! Prefer clean `if (user != null) A else B` for side effects!', 'Never compiles', 'Slows GC'], ans: 1, exp: 'Avoid `x?.let { ... } ?: ...` when `let` can evaluate to `null`!' },
            { q: 'What does `"  ".ifBlank { "default" }` return in Kotlin stdlib?', opts: ['"  "', '"default"', 'null', 'Compile error'], ans: 1, exp: '`ifBlank` / `ifEmpty` replace noisy manual blank checks cleanly.' },
            { q: 'Why annotate Java interfaces with `@Nullable` / `@NotNull` when mixed with Kotlin?', opts: ['Required to compile', 'Eliminates ambiguous Platform Types (`T!`), giving Kotlin exact compiler nullability checks!', 'Faster Maven', 'Gson support'], ans: 1, exp: 'Java annotations turn `T!` directly into safe `T` or `T?`.' }
          ]
        },
        {
          id: 'kt-io-operators-strings',
          title: 'Console I/O (`readlnOrNull`), Equality (`==` vs `===`), Ranges & Raw Strings',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Structural == vs Referential ===', 'readlnOrNull() safe stdin (1.6+)', 'Ranges 1..5, until, downTo, step', 'Raw strings """...""".trimIndent()'],
          shortSummary: 'Compare values structurally with `==` (even Strings!), iterate ranges (`0 until n`, `downTo`), and format multi-line raw strings with `.trimIndent()`.',
          whyImportant: 'Kotlin `==` calls `.equals()` safely even on nulls (`a == b` NEVER crashes!), reserving `===` strictly for JVM object reference identity!',
          realWorldUse: 'Clean multi-line SQL/JSON raw strings (`trimIndent()`), loop ranges (`0 until size`), and safe string equality.',
          explanation: [
            'Huge Java relief: in Kotlin **`s1 == s2` compares String CONTENTS safely** (automatically handling `null == "x"` -> `false` without NPE!), while `===` checks JVM pointer identity.',
            'Build multi-line SQL or JSON neatly using triple-quoted raw strings `"""..."""` + **`.trimIndent()`**, and use modern Kotlin 1.9+ open-ended ranges **`0..<n`** (alongside `until`)!'
          ],
          howItWorks: '`in 1..10` tests closed range inclusion cleanly inside `if` and `when`.',
          syntax: 'if (score in 90..100 && s1 == "ok") {\n    println("""\n        Line 1\n    """.trimIndent())\n}',
          keyRules: ['Use `==` for ALL value equality comparisons in Kotlin (Strings, data classes, lists!).', 'Use `readlnOrNull()` (Kotlin 1.6+) rather than deprecated/panicky `readLine()!!`.', 'Prefer `0 until n` or Kotlin 1.9+ `0..<n` over `0..n - 1`.'],
          commonMistakes: ['Writing Java-habit `s1.equals(s2)` (fails on nullable `s1` while `s1 == s2` works everywhere cleanly!).', 'Writing `for (i in 0..list.size)` going 1 index out of bounds instead of `list.indices` or `0..<list.size`!'],
          terminology: [{ term: 'trimIndent()', definition: 'Removes common leading indentation cleanly across every line of a triple-quoted raw string.' }],
          code: 'fun main() {\n    val a: String? = String("hi".toCharArray())\n    val b = "hi"\n    val rangeOk = 5 in 1..10\n    println("${a == b} $rangeOk ${(0 until 3).toList()}")\n}',
          expectedOutput: 'true true [0, 1, 2]',
          lineByLine: [{ line: 'a == b', explanation: 'Safely compares structural contents across distinct String objects even when `a` is nullable.' }],
          exercise: {
            title: 'Structural Equality, Range & Raw TrimIndent',
            question: 'Format multi-line `"""a\nb""".trimIndent()` joining lines with `":"`, verify `"kt" == String("kt".toCharArray())`, check `7 in 1..10`, and print `"a:b true true"`.',
            requirements: ['Use trimIndent(), structural ==, and range in check'],
            starterCode: 'fun main() {\n    val raw = """\n        a\n        b\n    """.trimIndent().replace("\\n", ":")\n    // Check "kt" == new String and 7 in 1..10\n    _ = raw\n}',
            hint: 'println("$raw ${"kt" == String("kt".toCharArray())} ${7 in 1..10}")',
            testCases: [{ input: '(none)', expectedOutput: 'a:b true true' }],
            solutionCode: 'fun main() {\n    val raw = """\n        a\n        b\n    """.trimIndent().replace("\\n", ":")\n    val copy = String("kt".toCharArray())\n    println("$raw ${"kt" == copy} ${7 in 1..10}")\n}',
            solutionExplanation: 'Kotlin `==` checks structural value equality seamlessly across distinct String instances.'
          },
          mcqs: [
            { q: 'What happens if `val a: String? = null; println(a == "abc")` runs in Kotlin?', opts: ['Throws NullPointerException', 'Safely evaluates `false` (`==` generates a null-safe `.equals()` check!)', 'Compile error', 'Prints null'], ans: 1, exp: 'Null-safe `==` handles `null` operands automatically.' },
            { q: 'Which Kotlin range excludes upper bound `n` cleanly (`0, 1, ..., n-1`)?', opts: ['0..n', '0 until n (or `0..<n` in Kotlin 1.9+)', '0..n+1', '0 downTo n'], ans: 1, exp: '`until` / `..<` prevents off-by-one loop bounds.' },
            { q: 'Why append `.trimIndent()` onto triple-quoted `"""..."""` multi-line SQL or JSON strings?', opts: ['Escapes quotes', 'Strips leading code-block whitespace left by indentation cleanly', 'Trims all spaces', 'Lowercases keys'], ans: 1, exp: 'Removes uniform indentation while keeping relative inner indents intact.' },
            { q: 'What does `for (i in 5 downTo 1 step 2)` print?', opts: ['5, 3, 1', '1, 3, 5', '5, 4, 3, 2, 1', 'Compile error'], ans: 0, exp: '`downTo` counts descending (`step` stays strictly positive!).' },
            { q: 'Why does `5..1` produce an EMPTY range in Kotlin instead of counting downward?', opts: ['Compile error', '`a..b` always increments `+1`, so when `a > b` it is empty—always use `5 downTo 1`!', 'Infinite loop', 'Auto reverses'], ans: 1, exp: 'Counting backward explicitly uses `downTo`.' }
          ]
        },
        {
          id: 'kt-setup-gradle',
          title: 'Gradle Kotlin DSL (`build.gradle.kts`), K2 Compiler & Packages',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['build.gradle.kts dependency setup', 'Kotlin 2.0 K2 compiler', 'Package declarations vs file paths', 'Import aliases `import Foo as Bar`'],
          shortSummary: 'Configure modern Kotlin JVM/Android projects using type-safe Gradle Kotlin DSL (`build.gradle.kts`) and clean package/alias imports.',
          whyImportant: 'Gradle Kotlin DSL (`build.gradle.kts`) provides full IDE autocomplete and static checking inside build scripts compared to untyped Groovy `build.gradle`!',
          realWorldUse: 'Android Jetpack Compose apps, Ktor backends, and multi-module Gradle Version Catalogs (`libs.versions.toml`).',
          explanation: [
            'Modern Kotlin projects declare plugins (`kotlin("jvm")`, `kotlin("plugin.serialization")`) and Version Catalogs (`libs.versions.toml`) cleanly inside `build.gradle.kts`.',
            'Kotlin files do NOT have to match directory depth strictly on disk (multiple small domain classes can share one clean `.kt` file!), and name clashes resolve effortlessly with **`import pkg.Date as SqlDate`**!'
          ],
          howItWorks: 'Kotlin 2.0 enables the fast unified K2 frontend automatically via `org.jetbrains.kotlin.jvm` 2.0+.',
          syntax: '// In build.gradle.kts: dependencies { implementation(libs.ktor.core) }\n// Alias import: import java.sql.Date as SqlDate',
          keyRules: ['Group related tiny sealed/data classes in one cohesive `.kt` file instead of Java’s 1-file-per-20-line-class rule.', 'Use `import ... as Alias` instead of noisy fully-qualified names.', 'Pin shared library versions centrally in `gradle/libs.versions.toml`.'],
          commonMistakes: ['Putting unrelated massive 2,000-line modules into one monolithic `.kt` file.', 'Duplicating hardcoded library strings across subprojects instead of Version Catalogs.'],
          terminology: [{ term: 'Import Alias (as)', definition: 'Renames a colliding imported class locally (`import a.User as ApiUser`) cleanly.' }],
          code: 'import kotlin.math.max as pickMax\nfun main() {\n    println(pickMax(12, 27))\n}',
          expectedOutput: '27',
          lineByLine: [{ line: 'import kotlin.math.max as pickMax', explanation: 'Aliases imported symbol locally to eliminate collisions cleanly.' }],
          exercise: {
            title: 'Kotlin Package Alias & Main Runner',
            question: 'Import `kotlin.math.min as low` and `kotlin.math.max as high`, print `"low=4 high=19"` for `(4, 19)`.',
            requirements: ['Use Kotlin import ... as alias syntax'],
            starterCode: 'import kotlin.math.min as low\nimport kotlin.math.max as high\nfun main() {\n    // Print low=4 high=19 using aliases\n}',
            hint: 'println("low=${low(4, 19)} high=${high(4, 19)}")',
            testCases: [{ input: '(none)', expectedOutput: 'low=4 high=19' }],
            solutionCode: 'import kotlin.math.min as low\nimport kotlin.math.max as high\nfun main() {\n    println("low=${low(4, 19)} high=${high(4, 19)}")\n}',
            solutionExplanation: 'Import aliases solve symbol name conflicts cleanly without package qualifiers everywhere.'
          },
          mcqs: [
            { q: 'How do you resolve using BOTH `java.util.Date` AND `java.sql.Date` inside the same `.kt` file cleanly?', opts: ['Must split files', 'Alias one via `import java.sql.Date as SqlDate`', 'Rename class', 'Not possible'], ans: 1, exp: '`import ... as` gives crisp local names.' },
            { q: 'Must a file `Models.kt` declare package matching its folder path identically to compile in Kotlin?', opts: ['Yes, strict javac rule', 'No—Kotlin allows multiple classes and flexible file placement (though matching folder layout stays good convention!)', 'Only interfaces', 'Android only'], ans: 1, exp: 'Keeping small cohesive domain files cuts folder sprawl drastically.' },
            { q: 'Which file holds centralized library/plugin versions cleanly in modern Gradle Kotlin projects?', opts: ['package.json', 'gradle/libs.versions.toml', 'pom.lock', 'settings.ini'], ans: 1, exp: 'Gradle Version Catalogs share typed `libs.*` coordinates across all modules.' },
            { q: 'What major advantage does `build.gradle.kts` hold over legacy Groovy `build.gradle`?', opts: ['Faster JVM', 'Static type checking, refactoring, and full IDE autocomplete in build scripts!', 'No dependencies', 'Skips compilation'], ans: 1, exp: 'Typed Kotlin DSL catches build config typos right in the IDE.' },
            { q: 'What does `jvmToolchain(21)` inside `kotlin { ... }` configure cleanly?', opts: ['Android SDK 21', 'Pins JDK 21 consistently for both `kotlinc` and `javac` builds across team machines!', 'Coroutines max', 'GC threads'], ans: 1, exp: '`jvmToolchain` ensures reproducible JDK compilation everywhere.' }
          ]
        },
        {
          id: 'kt-variables-props',
          title: 'Properties, Backing Fields (`field`), `by lazy` & `lateinit var` Traps',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Property getters & setters (field)', '`by lazy` thread-safe init', '`lateinit var` pitfalls', 'isInitialized check'],
          shortSummary: 'Customize property access safely using backing `field`, defer heavy read-only setup via `by lazy`, and avoid `lateinit var` uninitialized crashes.',
          whyImportant: 'Writing `set(value) { prop = value }` inside a Kotlin setter calls itself recursively until **`StackOverflowError`**—always assign to the backing identifier **`field = value`**!',
          realWorldUse: 'Lazy DB/ViewModel caches (`by lazy`), DI injection, and validated setters (`field`).',
          explanation: [
            'Inside custom `get()`/`set(value)`, Kotlin provides special identifier **`field`** referencing the backing memory slot cleanly—writing `set(v) { name = v }` triggers infinite setter recursion!',
            'Prefer **`val x by lazy { ... }`** over `var x: Type? = null` or `lateinit var` whenever read-only initialization is deferred!'
          ],
          howItWorks: '`lateinit var` cannot wrap primitive types (`Int`, `Boolean`), `val`, or nullable `String?`—and accessing it early throws `UninitializedPropertyAccessException`.',
          syntax: 'var count: Int = 0\n    set(v) { field = if (v < 0) 0 else v }',
          keyRules: ['Always read/write **`field`** (never property name!) inside custom getters/setters.', 'Prefer `by lazy` over mutable `lateinit var` whenever read-only deferred computation fits.', 'Check `this::prop.isInitialized` before touching uncertain `lateinit var` fields.'],
          commonMistakes: ['Writing `var x = 0; set(v) { x = v }` triggering immediate `StackOverflowError`!', 'Trying `lateinit var count: Int` (forbidden on non-null JVM primitives like `Int`/`Double`—use `Delegates.notNull<Int>()` or `Int?`).'],
          terminology: [{ term: 'Backing field Identifier', definition: 'Auto-generated storage slot referenced strictly via `field` inside Kotlin custom getters/setters.' }],
          code: 'class Meter {\n    var pct: Int = 0\n        set(v) { field = v.coerceIn(0, 100) }\n}\nfun main() {\n    val m = Meter()\n    m.pct = 180\n    println(m.pct)\n}',
          expectedOutput: '100',
          lineByLine: [{ line: 'field = v.coerceIn(0, 100)', explanation: 'Writes directly to backing `field` avoiding recursive `set(v)` calls.' }],
          exercise: {
            title: 'Guarded Backing-Field Property & Lazy Init',
            question: 'Create `class Account { var balance: Int = 0; set(v) { field = if (v < 0) 0 else v } }` and lazy `val tag by lazy { "OK:$balance" }`, set `balance = -20` then `balance = 75`, and print `"$balance $tag"` -> `"75 OK:75"`.',
            requirements: ['Use custom setter updating field and val by lazy'],
            starterCode: 'class Account {\n    var balance: Int = 0\n        set(v) { field = if (v < 0) 0 else v }\n    val tag: String by lazy { "OK:$balance" }\n}\nfun main() {\n    val a = Account()\n    // Test negative clamp then 75 before reading a.tag\n    _ = a\n}',
            hint: 'a.balance = -20; a.balance = 75; println("${a.balance} ${a.tag}")',
            testCases: [{ input: '(none)', expectedOutput: '75 OK:75' }],
            solutionCode: 'class Account {\n    var balance: Int = 0\n        set(v) { field = if (v < 0) 0 else v }\n    val tag: String by lazy { "OK:$balance" }\n}\nfun main() {\n    val a = Account()\n    a.balance = -20\n    a.balance = 75\n    println("${a.balance} ${a.tag}")\n}',
            solutionExplanation: 'Lazy property evaluates only upon first access (`a.tag`), picking up `75` cleanly.'
          },
          mcqs: [
            { q: 'What happens if you write `var age = 0; set(v) { age = v.coerceAtLeast(0) }` instead of `field = ...`?', opts: ['No issue', 'Assigning `age = ...` calls `set(v)` recursively until `StackOverflowError`!', 'Compile error', 'Ignores clamp'], ans: 1, exp: 'Use `field` inside custom getters and setters.' },
            { q: 'Why does `lateinit var retries: Int` fail to compile in Kotlin?', opts: ['Missing default', '`lateinit` cannot apply to primitive JVM types (`Int`, `Double`, `Boolean`) or nullable types (`String?`)!', 'Needs val', 'Private only'], ans: 1, exp: 'Primitives lack `null` markers for uninitialized traps.' },
            { q: 'What advantage does `val cfg by lazy { loadCfg() }` hold over `lateinit var cfg`?', opts: ['Mutable', 'Can stay immutable `val`, evaluates lazily ONCE on first read, and is thread-safe by default!', 'Works on Int? null', 'No backing field'], ans: 1, exp: '`by lazy` prevents premature initialization errors cleanly.' },
            { q: 'Can you omit the backing field completely (`val isAdult: Boolean get() = age >= 18`)?', opts: ['No, always allocates memory', 'Yes—pure computed properties without `field` generate a zero-memory getter method only!', 'Needs var', 'Compile error'], ans: 1, exp: 'Backing field is omitted unless referenced via `field` or using default accessors.' },
            { q: 'How do you expose a read-only `var` externally while keeping writes internal to your class?', opts: ['val only', '`var count: Int = 0; private set` cleanly generates public getter + private setter!', 'protected get', 'field private'], ans: 1, exp: '`private set` locks external mutations in one clean line.' }
          ]
        },
        {
          id: 'kt-io-operators-math',
          title: 'Console I/O (`readlnOrNull`), Bitwise (`shl`/`and`) & `infix` Operators',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Named bitwise functions (`and`, `or`, `shl`, `inv`)', 'No ternary ?: (use if/else)', 'Prefix/postfix ++/-- rules', 'Custom `infix` readability'],
          shortSummary: 'Use Kotlin’s clean named bitwise functions (`and`, `or`, `xor`, `shl`, `ushr`), safe stdin `readlnOrNull()`, and expressive `infix` functions.',
          whyImportant: 'Kotlin intentionally removes `&`, `|`, `~`, `<<`, `>>` bitwise symbols in favor of readable infix calls (`flags and MASK`, `x shl 2`, `mask.inv()`)!',
          realWorldUse: 'Android View flags, network byte masks (`0xFF and byte`), and readable pair syntax (`"a" to 1`).',
          explanation: [
            'Instead of cryptic C operators `& | ^ ~ << >> >>>`, Kotlin provides clean infix functions strictly on `Int`/`Long`: **`and`**, **`or`**, **`xor`**, **`shl`**, **`shr`**, **`ushr`**, and **`inv()`**.',
            'Remember: Kotlin has **`to`** (`"port" to 8080` creating `Pair`) implemented as a plain `infix` function—you can write your own `infix` helpers cleanly for readable DSLs and tests!'
          ],
          howItWorks: 'Always verify parentheses cleanly because named bitwise infix functions bind differently from `==` / `+`!',
          syntax: 'val masked = (flags and (1 shl 2)) != 0\nval shifted = 16 ushr 2',
          keyRules: ['Use `and`/`or`/`shl`/`ushr`/`inv()` on `Int`/`Long` bitwise logic.', 'Parenthesize bitwise `and`/`or` explicitly against arithmetic/comparisons for clarity.', 'Reserve custom `infix` calls for natural binary operators like `to` or test assertions.'],
          commonMistakes: ['Writing `x & 1` or `1 << 3` in Kotlin (compile errors—use `x and 1`, `1 shl 3`!).', 'Chaining `val a = b = 5` (assignments in Kotlin are statements returning Unit, NOT expressions!).'],
          terminology: [{ term: 'infix Function', definition: 'Single-parameter member/extension function callable without dots or parens (`a to b`, `x shl 2`).' }],
          code: 'fun main() {\n    val flags = (1 shl 0) or (1 shl 2)\n    val cleared = flags and (1 shl 2).inv()\n    println("$flags $cleared ${-8 ushr 30}")\n}',
          expectedOutput: '5 1 3',
          lineByLine: [{ line: 'flags and (1 shl 2).inv()', explanation: 'Clears bit 2 cleanly using Kotlin named bitwise helpers.' }],
          exercise: {
            title: 'Named Bitwise Mask Toggle & Infix Pair',
            question: 'Set bits 1 and 3 (`(1 shl 1) or (1 shl 3)` -> `10`), clear bit 1 (`and (1 shl 1).inv()` -> `8`), pair `"val" to result`, and print `"val=8"` cleanly.',
            requirements: ['Use shl, or, and, inv(), and to infix Pair'],
            starterCode: 'fun main() {\n    // Compute flags = (1 shl 1) or (1 shl 3), clear bit 1, pair with "val" to res\n}',
            hint: 'val f = ((1 shl 1) or (1 shl 3)) and (1 shl 1).inv(); val p = "val" to f; println("${p.first}=${p.second}")',
            testCases: [{ input: '(none)', expectedOutput: 'val=8' }],
            solutionCode: 'fun main() {\n    val f = ((1 shl 1) or (1 shl 3)) and (1 shl 1).inv()\n    val p = "val" to f\n    println("${p.first}=${p.second}")\n}',
            solutionExplanation: 'Kotlin’s named bitwise operations stay explicit and unambiguous without symbol overloading.'
          },
          mcqs: [
            { q: 'Which Kotlin expression computes Java/C `x | (1 << 4)` cleanly?', opts: ['x | (1 << 4)', 'x or (1 shl 4)', 'x or (1 <<< 4)', 'x || (1 shl 4)'], ans: 1, exp: 'Kotlin uses `or` and `shl` for bitwise operations.' },
            { q: 'Why does `a = b = 10` fail to compile in Kotlin?', opts: ['Variables immutable', 'Assignment `=` in Kotlin evaluates to `Unit` (NOT the assigned value!), preventing accidental `if (x = 5)` typos!', 'Only val', 'Syntax typo'], ans: 1, exp: 'Assignments cannot sit inside expressions cleanly.' },
            { q: 'What does `x.inv()` replace from Java/C bitwise syntax?', opts: ['1/x', '~x (bitwise complement NOT)', '-x', '!x boolean'], ans: 1, exp: '`.inv()` flips every bit cleanly.' },
            { q: 'What constraint applies when marking a function with the `infix` keyword?', opts: ['Must be top-level no args', 'Must be a member or extension function taking EXACTLY ONE non-vararg, non-default parameter!', 'Takes 2 params', 'Only Int'], ans: 1, exp: '`infix` bridges receiver and single argument cleanly.' },
            { q: 'How does Kotlin `ushr` differ from `shr` on negative integers?', opts: ['Identical', '`ushr` performs unsigned zero-fill right shift (like Java `>>>`), while `shr` preserves the sign bit!', 'Left shift', 'Throws negative'], ans: 1, exp: 'Use `ushr` for unsigned protocol bit unpacking.' }
          ]
        },
        {
          id: 'kt-strings-methods',
          title: 'String Processing (`substringBefore`/`After`, `buildString`, `Regex`/`Split`)',
          chapterTitle: 'Chapter 1: Kotlin Foundations',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['substringBefore / substringAfter cleanly', 'buildString { append(...) } DSL', 'removePrefix / trimMargin', 'Char digits & unicode'],
          shortSummary: 'Slice and build Kotlin strings cleanly without fragile `indexOf` checks using `substringAfter`, `removePrefix`, and `buildString { }`.',
          whyImportant: '`url.removePrefix("https://")` and `kv.substringBefore("=")` eliminate off-by-one `indexOf` slicing bugs cleanly in 1 call!',
          realWorldUse: 'Parsing headers/URLs cleanly, building CSV/JSON buffers (`buildString`), and cleaning slugs.',
          explanation: [
            'Forget verbose `val idx = s.indexOf("="); s.substring(0, idx)` boilerplate: Kotlin stdlib gives **`s.substringBefore("=")`** and **`s.substringAfter("=")`** (defaulting safely when missing)!',
            'When assembling text inside loops, use **`buildString { append(...) }`** wrapping a fast `StringBuilder` cleanly.'
          ],
          howItWorks: '`removePrefix("v2_")` leaves the original string intact when the prefix isn’t present.',
          syntax: 'val key = "role=admin=1".substringBefore("=")\nval built = buildString { append("a"); append(":b") }',
          keyRules: ['Use `buildString { ... }` instead of manual `StringBuilder().apply { ... }.toString()` boilerplate.', 'Use `removePrefix`/`removeSuffix` rather than `trimStart` for multi-character prefixes.', 'Pass optional fallback `missingDelimiterValue` when calling `substringBefore`/`After` cleanly.'],
          commonMistakes: ['Calling `str.split("a.b")` expecting literal `.` vs remembering in Kotlin `split(".")` takes `vararg delimiters: String` (literal `.`!) UNLIKE Java `String.split` which takes a Regex!!', 'Using `+=` string concatenation inside tight 10k-step loops instead of `buildString`.'],
          terminology: [{ term: 'buildString { }', definition: 'Stdlib inline builder yielding a compiled String cleanly via `StringBuilder` lambda.' }],
          code: 'fun main() {\n    val raw = "token=abc=xyz"\n    val k = raw.substringBefore("=")\n    val v = raw.substringAfter("=")\n    val slug = buildString { append(k); append("->"); append(v) }\n    println(slug)\n}',
          expectedOutput: 'token->abc=xyz',
          lineByLine: [{ line: 'raw.substringAfter("=")', explanation: 'Cleanly retains `"abc=xyz"` even when multiple `=` signs exist!' }],
          exercise: {
            title: 'buildString Slug & Header Extractor',
            question: 'Given `hdr = "Bearer tok_123_abc"`, extract token via `.removePrefix("Bearer ")`, append `"|ok"` inside `buildString { }`, and print `"tok_123_abc|ok"`.',
            requirements: ['Use removePrefix and buildString cleanly'],
            starterCode: 'fun main() {\n    val hdr = "Bearer tok_123_abc"\n    // Use removePrefix and buildString\n    _ = hdr\n}',
            hint: 'println(buildString { append(hdr.removePrefix("Bearer ")); append("|ok") })',
            testCases: [{ input: '(none)', expectedOutput: 'tok_123_abc|ok' }],
            solutionCode: 'fun main() {\n    val hdr = "Bearer tok_123_abc"\n    val out = buildString {\n        append(hdr.removePrefix("Bearer "))\n        append("|ok")\n    }\n    println(out)\n}',
            solutionExplanation: '`removePrefix` strips exact prefix safely and `buildString` produces the final string cleanly.'
          },
          mcqs: [
            { q: 'How does Kotlin’s `"a.b.c".split(".")` surprise migrating Java developers?!', opts: ['Throws error', 'In Kotlin, `.split(".")` splits on LITERAL `"."`, whereas Java `String.split(".")` treats `"."` as a Regex matching EVERY char!', 'Returns empty list', 'Drops c'], ans: 1, exp: 'In Kotlin you pass explicit `Regex(...)` when regex splitting is desired.' },
            { q: 'What returns from `"hello".substringAfter("=", "NONE")` when `"="` is missing?', opts: ['"hello"', '"NONE" (safe explicit fallback!)', 'Throws IndexOutOfBounds', 'null'], ans: 1, exp: 'By default if missing it returns `"hello"`, or pass explicit second fallback argument!' },
            { q: 'Which stdlib helper replaces `"v2_api".trimStart(\'v\', \'2\', \'_\')` safely without stripping unintended letters?', opts: ['cutPrefix', '"v2_api".removePrefix("v2_")', 'drop(3)', 'trimPrefix'], ans: 1, exp: '`removePrefix` removes exact substring match cleanly.' },
            { q: 'Why wrap multi-part string loops inside `buildString { ... }`?', opts: ['Unicode rule', 'Allocates one underlying `StringBuilder` avoiding quadratic intermediate String allocations', 'Null safe', 'Async safe'], ans: 1, exp: '`buildString` compiles cleanly to `StringBuilder`.' },
            { q: 'What distinguishes `trimIndent()` vs `trimMargin("|")` on multi-line raw strings?', opts: ['Identical', '`trimIndent` strips minimal common spaces; `trimMargin` strips up through explicit prefix char `|` keeping intentional leading spaces afterward!', 'Escapes HTML', 'Sorts lines'], ans: 1, exp: '`trimMargin` preserves exact custom left padding cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'kt-m2-control',
      title: 'Module 2: Control Flow, Functions, Collections & Null-Safe Lambdas',
      description: 'if/when expressions, loops, functions/extension functions/infix, read-only vs mutable List/Set/Map, collection transforms, recursion/tailrec, and scope functions.',
      topics: [
        {
          id: 'kt-conditionals-when',
          title: 'Control Flow (`if` Expression, Exhaustive `when` & Smart Branching)',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['if / else expression returning values', 'when with values, ranges, `is` checks & no-arg', 'Exhaustive enum/sealed `when`', 'Early guard returns'],
          shortSummary: 'Replace cluttered Java `switch`/`if-else` chains cleanly using Kotlin’s expressive `when` matching values, ranges, types, and booleans.',
          whyImportant: 'When `when` assigns to a variable or returns (`return when (state)`), Kotlin enforces exhaustiveness statically—catching missing enum/sealed cases immediately!',
          realWorldUse: 'UI state rendering, HTTP error code mapping, and smart-cast type dispatching.',
          explanation: [
            'Kotlin replaces Java `switch` completely with **`when`**: test comma lists (`200, 201 -> "ok"`), ranges (`in 400..499 -> "client"`), types (`is String -> x.length`), or subjectless `when { a > b -> ... }`!',
            'Like `if`, `when` never falls through between branches and directly returns its matched branch value cleanly.'
          ],
          howItWorks: 'Scoped subject `when (val code = fetchStatus())` captures temporary results cleanly without leaking variables.',
          syntax: 'val label = when (code) {\n    in 200..299 -> "ok"\n    404 -> "missing"\n    else -> "err"\n}',
          keyRules: ['Use `when` as a returned expression (`return when (...)`) so the compiler checks exhaustiveness.', 'Never add `break` inside `when` branches.', 'Keep subject variables tight using `when (val x = getVal())`.'],
          commonMistakes: ['Omitting `else` on a non-enum `when` used as an expression (compile error!).', 'Nesting 4-level `if/else` ladders where subjectless `when { ... }` reads flatly.'],
          terminology: [{ term: 'Subjectless when', definition: '`when { cond1 -> a; else -> b }` replacing long `if / else if / else` chains cleanly.' }],
          code: 'fun classify(score: Int): String = when (score) {\n    in 90..100 -> "A"\n    in 75..89 -> "B"\n    else -> "C"\n}\nfun main() { println("${classify(92)} ${classify(80)}") }',
          expectedOutput: 'A B',
          lineByLine: [{ line: 'in 90..100 -> "A"', explanation: 'Matches closed range cleanly without repetitive `>= && <=`.' }],
          exercise: {
            title: 'Type & Range Dispatcher with when',
            question: 'Write `inspect(x: Any): String` using `when (x)`: `is String` -> `"str:${x.length}"`, `in 1..10` (check `is Int`!) -> `"small"`, `else` -> `"other"`. Print `inspect("hi"), inspect(7), inspect(99)` -> `"str:2 small other"`.',
            requirements: ['Use when matching smart-cast type and Int range'],
            starterCode: 'fun inspect(x: Any): String = when (x) {\n    // Handle is String, Int in 1..10, else\n    else -> "other"\n}\nfun main() { println("${inspect("hi")} ${inspect(7)} ${inspect(99)}") }',
            hint: 'is String -> "str:${x.length}"\nis Int if x in 1..10 -> "small" (or `is Int -> if (x in 1..10) "small" else "other"`)',
            testCases: [{ input: '(none)', expectedOutput: 'str:2 small other' }],
            solutionCode: 'fun inspect(x: Any): String = when (x) {\n    is String -> "str:${x.length}"\n    is Int -> if (x in 1..10) "small" else "other"\n    else -> "other"\n}\nfun main() { println("${inspect("hi")} ${inspect(7)} ${inspect(99)}") }',
            solutionExplanation: '`when (x)` smart-casts `x` inside each arm automatically.'
          },
          mcqs: [
            { q: 'When does Kotlin require ALL enum/sealed branches (or `else`) inside a `when` block?', opts: ['Always', 'Whenever `when` is used as an expression (assigned to `val`, returned, or inside single-expression `=`)', 'Never', 'Only Android'], ans: 1, exp: 'Expression `when` checks exhaustiveness at compile time.' },
            { q: 'How do you scope `val res = call()` strictly inside a `when` block cleanly?', opts: ['Not possible', 'when (val res = call()) { ... }', 'with (call())', 'try when'], ans: 1, exp: 'Kotlin 1.3+ allows inline subject declaration `when (val x = ...)`.' },
            { q: 'Can two `when` branches share one body cleanly without fallthrough?', opts: ['Stack empty cases', 'Yes—separate conditions by comma (`401, 403 -> "Auth error"`)', 'Use fallthrough keyword', 'Duplicate body'], ans: 1, exp: 'Comma-separated labels execute cleanly with zero fallthrough risk.' },
            { q: 'Does `when` allow `is Type` checks alongside value checks?', opts: ['Values only', 'Yes—`is Int`, `!is String`, ranges `in 1..5`, and boolean predicates all work natively!', 'Strings only', 'Requires reflection'], ans: 1, exp: '`when` unifies switch, instanceof, and range dispatching.' },
            { q: 'How do you write Kotlin’s ternary `a > b ? a : b` cleanly?', opts: ['a > b ? a : b', 'if (a > b) a else b', 'a > b ?: a', 'ternary(a, b)'], ans: 1, exp: '`if/else` is an expression directly in Kotlin.' }
          ]
        },
        {
          id: 'kt-loops',
          title: 'Loops (`for`, `repeat`, `while`, `do-while`) & Labelled Jumps',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['for item in items & withIndex()', 'repeat(n) { ... } clean count loop', 'while / do-while convergence', 'outer@ break@outer labels'],
          shortSummary: 'Iterate indices/items cleanly via `withIndex()`, repeat fixed counts with `repeat(n)`, and break out of nested loops using `label@`.',
          whyImportant: '`repeat(5) { idx -> ... }` eliminates noisy `for (i in 0..4)` boilerplate, and `loop@` cleanly breaks nested searches without boolean flags!',
          realWorldUse: 'Fixed retry attempts (`repeat(3)`), indexed table printing (`withIndex()`), and grid search.',
          explanation: [
            'Kotlin omits C-style `for (i=0; i<n; i++)` in favor of clean range loops (`for (i in 0 until n)`), `repeat(n) { i -> ... }`, and `for ((idx, item) in list.withIndex())`.',
            'Use `outer@ for (...) { ... break@outer }` for nested early exits, remembering `return` inside inline higher-order lambdas like `forEach` can use `return@forEach` or better yet, plain `for` loops!'
          ],
          howItWorks: '`repeat` is an inline zero-overhead standard library function.',
          syntax: 'repeat(3) { i -> print("$i ") }\nouter@ for (r in rows) { if (bad) break@outer }',
          keyRules: ['Prefer plain `for (x in list)` when using `break`, `continue`, or early `return` from enclosing functions (cleaner than `forEach`!).', 'Use `repeat(n)` for simple zero-based fixed iterations.', 'Use `list.indices` or `withIndex()` instead of `0..list.size - 1`.'],
          commonMistakes: ['Writing `list.forEach { if (it < 0) return }` expecting it ONLY exits `forEach`—a bare `return` inside an inline lambda returns from the ENTIRE ENCLOSING FUNCTION!!', 'Using `0..list.size` going out of bounds (`until` / `indices` prevents it!).'],
          terminology: [{ term: 'Non-Local Return Trap', definition: 'Bare `return` inside an inline lambda (`forEach`) exits the whole outer function unless qualified `return@forEach`.' }],
          code: 'fun main() {\n    val items = listOf("a", "b", "c")\n    for ((i, v) in items.withIndex()) {\n        if (i == 1) continue\n        print("$i:$v ")\n    }\n    println()\n}',
          expectedOutput: '0:a 2:c',
          lineByLine: [{ line: 'for ((i, v) in items.withIndex())', explanation: 'Destructures `(index, value)` cleanly with zero manual bounds arithmetic.' }],
          exercise: {
            title: 'Nested Grid Search with Labelled Break',
            question: 'Iterate `grid = listOf(listOf(2, 4), listOf(5, -7), listOf(8, 9))` using `outer@` label to exit immediately on the first negative (`-7`) and print `"-7"`.',
            requirements: ['Use Kotlin outer@ loop label and break@outer'],
            starterCode: 'fun main() {\n    val grid = listOf(listOf(2, 4), listOf(5, -7), listOf(8, 9))\n    var found = 0\n    // Search with outer@ and break@outer\n    println(found)\n}',
            hint: 'outer@ for (row in grid) { for (v in row) { if (v < 0) { found = v; break@outer } } }',
            testCases: [{ input: '(none)', expectedOutput: '-7' }],
            solutionCode: 'fun main() {\n    val grid = listOf(listOf(2, 4), listOf(5, -7), listOf(8, 9))\n    var found = 0\n    outer@ for (row in grid) {\n        for (v in row) {\n            if (v < 0) {\n                found = v\n                break@outer\n            }\n        }\n    }\n    println(found)\n}',
            solutionExplanation: 'Kotlin labels place `@` at the end (`outer@`) and jump via `break@outer` cleanly.'
          },
          mcqs: [
            { q: 'What bug catches developers calling `list.forEach { if (it == target) return }` inside `fun search(): Boolean`?', opts: ['No issue', 'Because `forEach` is `inline`, bare `return` exits `search()` completely instead of acting like `continue`!', 'Compile error', 'Breaks loop only'], ans: 1, exp: 'Use a plain `for (item in list)` whenever early `continue`/`break`/`return` is needed!' },
            { q: 'Which Kotlin stdlib function cleanly replaces `for (i in 0 until 5)`?', opts: ['times(5)', 'repeat(5) { idx -> ... }', '5.each {}', 'loop(5)'], ans: 1, exp: '`repeat(n)` inlines cleanly with zero object allocations.' },
            { q: 'How do Kotlin loop labels declare and jump cleanly (`outer`)?', opts: ['outer: / break outer', '`outer@` at loop start and `break@outer` inside!', '@outer / break', '#outer'], ans: 1, exp: 'Kotlin places `@` after label names on declaration and before on jump.' },
            { q: 'What helper replaces `for (i in 0 until list.size)` safely?', opts: ['for (i in list.indices)', 'for (i in 0..list.size)', 'for (i in list.keys)', 'for (i in list.range)'], ans: 0, exp: '`list.indices` returns exact `0..(list.size - 1)` safely.' },
            { q: 'Does Kotlin support `do { ... } while (cond)` loops?', opts: ['No, only Python-style', 'Yes—and variables declared inside `do { val x = ... } while (x < 5)` stay visible right in the `while` condition!', 'Deprecated', 'Android only'], ans: 1, exp: 'Kotlin uniquely lets the `while` condition read variables declared inside the `do` body!' }
          ]
        },
        {
          id: 'kt-functions-extensions',
          title: 'Functions, Default/Named Args, Extension Functions & `tailrec`',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Default & named parameters (replaces overloads!)', 'Extension functions `fun String.clean()`', 'inline & reified type parameters', 'tailrec compiler loop optimization'],
          shortSummary: 'Eliminate telescoping method overloads via default/named args, extend existing types cleanly via Extension Functions, and optimize tail recursion with `tailrec`.',
          whyImportant: 'Extension functions compile to static JVM helpers adding rich domain methods (`String.toSlug()`) cleanly without inheritance or Wrapper classes!',
          realWorldUse: 'Kotlin stdlib (`sumOf`, `let`, `apply`), Jetpack Compose modifiers, and stack-safe `tailrec` algorithms.',
          explanation: [
            'Default parameters (`fun connect(host: String, port: Int = 8080, tls: Boolean = true)`) paired with named arguments (`connect(host = "api", tls = false)`) replace 6 redundant Java overloads!',
            'Extension functions (**`fun String.slugify(): String`**) dispatch statically without modifying original classes—AND **`tailrec fun`** compiles valid tail-recursive helpers straight into fast stack-safe loops!'
          ],
          howItWorks: 'Note extension functions follow static dispatch on declared variable types—never polymorphic overrides.',
          syntax: 'fun String.shout() = trim().uppercase()\ntailrec fun fact(n: Long, acc: Long = 1): Long = if (n <= 1) acc else fact(n - 1, acc * n)',
          keyRules: ['Use default parameters + named arguments instead of telescoping overloads (add `@JvmOverloads` only if Java callers need them).', 'Put private/domain helper extensions cleanly close to usage rather than polluting global namespace.', 'Mark stack-deep tail-recursive algorithms `tailrec` cleanly.'],
          commonMistakes: ['Expecting an extension function on base class `open class A` to polymorphically dispatch on subtype `B` (extensions are resolved statically!).', 'Marking a non-tail-recursive call (`n * fact(n - 1)`) with `tailrec` (compiler warning!).'],
          terminology: [
            { term: 'Extension Function', definition: 'Static helper written with a receiver type (`fun Receiver.name()`) callable cleanly with dot syntax.' },
            { term: 'tailrec Modifier', definition: 'Kotlin keyword compiling tail-recursive calls cleanly into a flat `while` loop preventing `StackOverflowError`.' }
          ],
          code: 'fun String.slug(): String = trim().lowercase().replace(" ", "-")\ntailrec fun sumDown(n: Int, acc: Int = 0): Int = if (n <= 0) acc else sumDown(n - 1, acc + n)\nfun main() { println("${"  Hello Kotlin ".slug()} ${sumDown(5)}") }',
          expectedOutput: 'hello-kotlin 15',
          lineByLine: [{ line: 'fun String.slug(): String', explanation: 'Extends `String` cleanly with receiver `this` (`trim()`).' }],
          exercise: {
            title: 'Extension Normalizer + Named Argument Call',
            question: 'Write `fun Int.clamp01(hi: Int = 100): Int = coerceIn(0, hi)` and `tailrec fun fact(n: Int, acc: Int = 1): Int`, print `150.clamp01(hi = 80)` and `fact(5)` -> `"80 120"`.',
            requirements: ['Use extension function on Int + default/named argument + tailrec factorial'],
            starterCode: 'fun Int.clamp01(hi: Int = 100): Int = coerceIn(0, hi)\ntailrec fun fact(n: Int, acc: Int = 1): Int = 1\nfun main() { println("${150.clamp01(hi = 80)} ${fact(5)}") }',
            hint: 'if (n <= 1) acc else fact(n - 1, acc * n)',
            testCases: [{ input: '(none)', expectedOutput: '80 120' }],
            solutionCode: 'fun Int.clamp01(hi: Int = 100): Int = coerceIn(0, hi)\ntailrec fun fact(n: Int, acc: Int = 1): Int = if (n <= 1) acc else fact(n - 1, acc * n)\nfun main() { println("${150.clamp01(hi = 80)} ${fact(5)}") }',
            solutionExplanation: '`tailrec` lowers factorial multiplication into a zero-stack accumulator loop.'
          },
          mcqs: [
            { q: 'If `open class Base; class Sub : Base(); fun Base.tag() = "B"; fun Sub.tag() = "S"`, what does `val x: Base = Sub(); println(x.tag())` print?', opts: ['"S" (dynamic override)', '"B" (extension functions dispatch STATICALLY based on variable compile type `Base`, NOT runtime `Sub`!)', 'Compile error', '"BS"'], ans: 1, exp: 'Member methods dispatch dynamically; extension functions compile to static JVM calls.' },
            { q: 'What benefit does `tailrec` provide on `tailrec fun gcd(a: Int, b: Int): Int`?', opts: ['Parallel execution', 'Rewrites recursion into a fast JVM `while` loop so `1_000_000` iterations NEVER overflow the stack!', 'Memoizes results', 'Inline lambda'], ans: 1, exp: '`tailrec` guarantees stack-safe iteration when the recursive call is the exact last operation.' },
            { q: 'What annotation generates overloaded Java-friendly signatures from Kotlin default parameter functions?', opts: ['@JvmStatic', '@JvmOverloads', '@JvmField', '@Default'], ans: 1, exp: '`@JvmOverloads` emits 1-arg, 2-arg, etc. wrappers automatically for Java callers.' },
            { q: 'What unique power do `inline fun <reified T>` generics have over erased JVM generics?', opts: ['Multiple return', 'Allows runtime `T::class` and `x is T` checks inside the function because the compiler inlines `T` at every call site!', 'Runs on GPU', 'Prevents null'], ans: 1, exp: 'Inline `reified` solves JVM type erasure elegantly (`fromJson<User>(str)`!).' },
            { q: 'When passing named arguments `connect(tls = false, host = "dev")`, what improves?', opts: ['Faster hash', 'Eliminates boolean-argument confusion (`true, false, true`) and lets you skip middle defaults cleanly!', 'Allocates less RAM', 'Required by Java'], ans: 1, exp: 'Named boolean/numeric args drastically improve readability and safety.' }
          ]
        },
        {
          id: 'kt-collections-ext',
          title: 'Collections (`List`/`Set`/`Map`), Operators, `Sequence` & Idiomatic Pipelines',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Read-only List<T> vs MutableList<T>', 'mapNotNull, associateBy, groupBy & fold', 'Lazy `asSequence()` vs eager Lists', 'Map safe reads `getOrDefault`'],
          shortSummary: 'Transform collections concisely with Kotlin stdlib (`filter`, `mapNotNull`, `groupBy`, `associateBy`), switching big chains to lazy `asSequence()`.',
          whyImportant: 'Notice `listOf` is read-only (NOT Java `List`), and chaining 4 eager `.filter().map()` calls over 1M items allocates 4 huge lists unless **`asSequence()`** makes it lazy!',
          realWorldUse: 'UI data mapping (`mapNotNull`), O(1) index maps (`associateBy`), and lazy batch processing (`asSequence`).',
          explanation: [
            'Kotlin separates read-only collection interfaces (**`List`**, **`Set`**, **`Map`**) from **`MutableList`**, **`MutableSet`**, **`MutableMap`**. Expose `List<T>` publicly rather than `MutableList<T>`!',
            'Reach for Kotlin’s power adapters: **`mapNotNull`** (map + filter nulls in 1 pass), **`associateBy { it.id }`** (build O(1) lookup Map), **`groupBy`**, and **`asSequence()`** for lazy evaluation on multi-step large streams!'
          ],
          howItWorks: 'Eager List transformations allocate intermediate lists per step; `.asSequence()` pulls one element at a time until terminal `.toList()` / `.first()`.',
          syntax: 'val idx = users.associateBy { it.id }\nval top = items.asSequence().filter { it > 0 }.map { it * 2 }.take(3).toList()',
          keyRules: ['Expose read-only `List<T>` / `Map<K, V>` at API boundaries.', 'Use `mapNotNull` instead of `.map(...).filterNotNull()`.', 'Switch multi-step big-collection pipelines (> ~1,000 items or early `.first()`/`.take()`) to `.asSequence()`.'],
          commonMistakes: ['Exposing `MutableList` fields publicly letting callers bypass domain rules.', 'Using `.asSequence()` on tiny 5-item lists (lambda/iterator setup outweighs eager array loop!).'],
          terminology: [{ term: 'Sequence<T>', definition: 'Kotlin lazy iterator pipeline running element-by-element until a terminal operation, avoiding intermediate list copies.' }],
          code: 'fun main() {\n    val raw = listOf("10", "bad", "25", "-4")\n    val posDouble = raw.mapNotNull { it.toIntOrNull() }.filter { it > 0 }.map { it * 2 }\n    println(posDouble)\n}',
          expectedOutput: '[20, 50]',
          lineByLine: [{ line: 'raw.mapNotNull { it.toIntOrNull() }', explanation: 'Parses and drops invalid `"bad"` (`null`) cleanly in a single pass.' }],
          exercise: {
            title: 'Lazy Sequence + mapNotNull Group Pipeline',
            question: 'Given `raw = listOf("go:2", "bad", "kt:5", "go:3")`, split pairs via `.mapNotNull`, group by key using `groupBy`, sum values for `"go"` (`5`) and `"kt"` (`5`), and print `"go=5 kt=5"`.',
            requirements: ['Use mapNotNull and groupBy / fold cleanly'],
            starterCode: 'fun main() {\n    val raw = listOf("go:2", "bad", "kt:5", "go:3")\n    // Parse k:v pairs with mapNotNull, groupBy key, sum values, print "go=5 kt=5"\n    _ = raw\n}',
            hint: 'val pairs = raw.mapNotNull { val p = it.split(":"); if (p.size == 2) p[0] to (p[1].toIntOrNull() ?: return@mapNotNull null) else null }; val grp = pairs.groupBy({ it.first }, { it.second }).mapValues { (_, v) -> v.sum() }',
            testCases: [{ input: '(none)', expectedOutput: 'go=5 kt=5' }],
            solutionCode: 'fun main() {\n    val raw = listOf("go:2", "bad", "kt:5", "go:3")\n    val totals = raw.mapNotNull { s ->\n        val idx = s.indexOf(\':\')\n        if (idx <= 0) null else s.substring(0, idx) to (s.substring(idx + 1).toIntOrNull() ?: return@mapNotNull null)\n    }.groupBy({ it.first }, { it.second }).mapValues { (_, v) -> v.sum() }\n    println("go=${totals["go"]} kt=${totals["kt"]}")\n}',
            solutionExplanation: 'Combines safe `mapNotNull` parsing with `groupBy` value projection cleanly.'
          },
          mcqs: [
            { q: 'When does `list.asSequence().filter(...).map(...).first()` dramatically beat plain `.filter(...).map(...).first()`?', opts: ['Never', 'On large lists (`100k+` items)—`Sequence` stops immediately at item #1 while eager `filter` scans ALL 100k items!', 'Only 2-item lists', 'Only strings'], ans: 1, exp: 'Lazy sequences short-circuit terminal lookups without wasting intermediate lists.' },
            { q: 'Which single stdlib call converts `List<User>` directly into `Map<UserId, User>` keyed by `it.id`?', opts: ['groupBy { it.id }', 'associateBy { it.id }', 'mapKeys', 'toMap'], ans: 1, exp: '`groupBy` produces `Map<K, List<V>>`; `associateBy` produces 1-to-1 `Map<K, V>` cleanly.' },
            { q: 'What replaces verbose `items.map { parse(it) }.filterNotNull()` cleanly in Kotlin?', opts: ['flatMap', 'items.mapNotNull { parse(it) }', 'filterIsInstance', 'reduce'], ans: 1, exp: '`mapNotNull` runs mapping and non-null filtering in one pass.' },
            { q: 'Wait—is `val list = listOf(1, 2)` guaranteed immutable against someone casting `(list as MutableList).add(3)` on JVM?', opts: ['No, backed by Java Arrays.asList which could fail or behave variably—use `buildList { ... }` or defensive `toList()` copies when strict!', 'Always throws compile error', 'Native Rust array', 'Always deep-clones'], ans: 0, exp: '`list.toList()` copies cleanly to protect callers from retaining mutable backing references.' },
            { q: 'What difference exists between `list.reduce { acc, x -> ... }` and `list.fold(0) { acc, x -> ... }`?', opts: ['Identical', '`reduce` throws UnsupportedOperationException on empty lists, while `fold(initial)` handles empty lists safely!', 'fold mutates list', 'reduce returns Double'], ans: 1, exp: 'Prefer `fold(0)` whenever input collections might be empty.' }
          ]
        },
        {
          id: 'kt-scope-functions',
          title: 'Scope Functions (`let`, `apply`, `run`, `also`, `with`) Best Practices',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['this vs it context reference', 'Return value (lambda result vs receiver object)', 'Clean use cases per scope fn', 'Avoiding nested let/also soup'],
          shortSummary: 'Pick the exact right Kotlin scope function (`apply` to configure, `let` to transform nullable/narrowed values, `also` for logging/side effects).',
          whyImportant: 'Nesting 3 `?.let { it?.also { it?.apply { ... } } }` blocks with overlapping implicit `it` ruins readability—clean rules keep scope calls crystal clear!',
          realWorldUse: 'Builder initialization (`apply`), null-safe transforms (`nullable?.let { ... }`), and Fluent debug logging (`also`).',
          explanation: [
            'Two simple axes distinguish all 5 scope functions: (1) **Reference (`this` vs `it`)**, and (2) **Return value (`receiver object` vs `lambda result`)**!',
            'Quick cheatsheet: **`apply`** (`this`, returns object) = configure object properties on creation; **`also`** (`it`, returns object) = debug/audit side effects in chains; **`let`** (`it`, returns result) = transform non-null value cleanly; **`with(obj)`** / **`run`** (`this`, returns result) = group calls + compute result.'
          ],
          howItWorks: 'Always name lambda parameter (`user?.let { safeUser -> ... }`) whenever nesting scope functions!',
          syntax: 'val cfg = Config().apply { host = "api"; port = 443 }\nval len = raw?.let { it.trim().length } ?: 0',
          keyRules: ['Use `apply` for initializing properties on new instances.', 'Use `also` for side-effects (`println` / metrics) without breaking call chains.', 'NEVER nest `let`/`run`/`apply` with unnamed `it`—name explicit params or write simple helper functions!'],
          commonMistakes: ['Confusing `apply` (returns configured object) with `run` (returns last expression!).', 'Chaining `user?.let { ... } ?: runFallback()` when `let` can return `null`!'],
          terminology: [{ term: 'Scope Function Axes', definition: 'Context receiver (`this` vs `it`) paired with return contract (receiver object vs lambda expression).' }],
          code: 'data class ServerCfg(var host: String = "localhost", var port: Int = 8080)\nfun main() {\n    val cfg = ServerCfg().apply {\n        host = "prod.api"\n        port = 8443\n    }.also { c -> println("Boot ${c.host}:${c.port}") }\n    println(cfg.port)\n}',
          expectedOutput: 'Boot prod.api:8443\n8443',
          lineByLine: [
            { line: 'ServerCfg().apply { host = ... }', explanation: 'Configures mutable fields using implicit `this` and returns `ServerCfg`.' },
            { line: '.also { c -> println(...) }', explanation: 'Logs side-effect cleanly while forwarding the `ServerCfg` object onward.' }
          ],
          exercise: {
            title: 'Scope Function Config & Transform Chain',
            question: 'Create `val sb = StringBuilder().apply { append("Kotlin"); append(":Pro") }`, chain `.let { it.toString().uppercase() }`, and print `"KOTLIN:PRO"`.',
            requirements: ['Use apply to initialize and let to transform to String'],
            starterCode: 'fun main() {\n    // Use apply on StringBuilder then transform with let\n}',
            hint: 'val out = StringBuilder().apply { append("Kotlin"); append(":Pro") }.let { it.toString().uppercase() }; println(out)',
            testCases: [{ input: '(none)', expectedOutput: 'KOTLIN:PRO' }],
            solutionCode: 'fun main() {\n    val out = StringBuilder().apply {\n        append("Kotlin")\n        append(":Pro")\n    }.let { it.toString().uppercase() }\n    println(out)\n}',
            solutionExplanation: '`apply` configures `StringBuilder` via `this`, returning the builder cleanly for `.let` projection.'
          },
          mcqs: [
            { q: 'Which TWO scope functions return the ORIGINAL RECEIVER OBJECT (`obj`) rather than the last line of the lambda?', opts: ['let and run', 'apply and also', 'with and let', 'run and with'], ans: 1, exp: '`apply` (`this`) and `also` (`it`) always return the context object for fluent builders.' },
            { q: 'Which scope function is ideal right in the middle of a pipeline `loadUser().also { log(it.id) }.toDto()`?', opts: ['let', 'also', 'with', 'run'], ans: 1, exp: '`also` runs a side-effect smoothly without consuming or altering the pipeline type.' },
            { q: 'What returns from `val x = "hello".apply { uppercase() }`?', opts: ['"HELLO"', '"hello" (because `apply` ignores the lambda return value and returns the original `"hello"`!)', 'Unit', 'null'], ans: 1, exp: 'Use `.let` or `.run` when you want the transformed result returned!' },
            { q: 'Why does `with(builder) { ... }` differ from `builder.run { ... }` when `builder` might be `null`?', opts: ['Identical', 'With `builder?.run { ... }` you get built-in safe-call `?.` support cleanly, whereas `with(nullable)` checks inside the body!', 'with allocates more', 'run uses `it`'], ans: 1, exp: 'Prefer `obj?.run` for nullable objects and `with(obj)` for non-null receivers.' },
            { q: 'Why avoid nesting two `.let { ... it ... }` blocks together?', opts: ['Compile error', 'Shadowed `it` makes code ambiguous—use explicit named params (`{ user -> ... }`) or simple `if (x != null)`!', 'Slows coroutines', 'JVM stack limit'], ans: 1, exp: 'Readability beats clever chaining every time.' }
          ]
        },
        {
          id: 'kt-while-control',
          title: 'While Loops, `takeIf`/`takeUnless` & Early Loop Exit Patterns',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['while & do-while loops', 'takeIf / takeUnless filters cleanly', 'forEach vs for loop early returns', 'Progress invariants'],
          shortSummary: 'Pair `while`/`do-while` sentinel loops cleanly with Kotlin’s `takeIf`/`takeUnless` filters while preserving clean early loop exit semantics.',
          whyImportant: '`val clean = raw.trim().takeIf { it.isNotEmpty() }` converts empty strings into `null` cleanly for Elvis `?:` chains in one expression!',
          realWorldUse: 'Parsing retry loops, sentinel queues, and nullable form input normalization.',
          explanation: [
            'Use `while (cond)` when iteration count is dynamic (digit math, binary search, queue draining).',
            'Kotlin’s **`x.takeIf { predicate }`** returns `x` if true else `null` (`takeUnless` reverses it)—pairing seamlessly with `?.` and `?:`!'
          ],
          howItWorks: 'Plain `for`/`while` blocks allow direct `break`/`continue`; lambdas require labels `@`.',
          syntax: 'val valid = input.trim().takeIf { it.length >= 3 } ?: "guest"',
          keyRules: ['Update `while` counters before `continue`.', 'Use `takeIf { ... } ?: default` instead of `if (cond(x)) x else default` boilerplate on chains.', 'Prefer `for`/`while` loops whenever `break` or `continue` controls termination.'],
          commonMistakes: ['Confusing `takeIf` (returns `this?`) with `apply`/`also` (always returns `this`).', 'Calling `break` inside `forEach` lambda (syntax error!).'],
          terminology: [{ term: 'takeIf / takeUnless', definition: 'Stdlib conditional filter returning receiver `T?` (`null` if predicate fails/succeeds).' }],
          code: 'fun main() {\n    var n = 472\n    var sum = 0\n    while (n > 0) { sum += n % 10; n /= 10 }\n    val tag = sum.takeIf { it > 10 } ?: -1\n    println("$sum $tag")\n}',
          expectedOutput: '13 13',
          lineByLine: [{ line: 'sum.takeIf { it > 10 } ?: -1', explanation: 'Passes `13` through cleanly since predicate holds (`13 > 10`).' }],
          exercise: {
            title: 'Sentinel Digit Reduction + takeIf Filter',
            question: 'Use `while (n > 0)` to count steps halving `n = 14` (`if even n /= 2 else n -= 1`) -> `6`, check `.takeIf { it >= 5 } ?: 0`, and print `"6 6"`.',
            requirements: ['Use while loop and takeIf filter cleanly'],
            starterCode: 'fun main() {\n    var n = 14\n    var steps = 0\n    // Reduce n to 0 counting steps, check takeIf >= 5\n    println("$steps ${steps.takeIf { it >= 5 } ?: 0}")\n}',
            hint: 'while (n > 0) { n = if (n % 2 == 0) n / 2 else n - 1; steps++ }',
            testCases: [{ input: '(none)', expectedOutput: '6 6' }],
            solutionCode: 'fun main() {\n    var n = 14\n    var steps = 0\n    while (n > 0) {\n        n = if (n % 2 == 0) n / 2 else n - 1\n        steps++\n    }\n    println("$steps ${steps.takeIf { it >= 5 } ?: 0}")\n}',
            solutionExplanation: 'Combines conditional expression inside `while` with `takeIf` post-filter.'
          },
          mcqs: [
            { q: 'What does `val out = "".takeUnless { it.isEmpty() } ?: "empty"` evaluate to?', opts: ['""', '"empty" (`takeUnless` returns `null` when predicate IS true!)', 'null', 'Compile error'], ans: 1, exp: 'Since `isEmpty()` is true, `takeUnless` returns `null` and Elvis returns `"empty"`.' },
            { q: 'Why can `break;` NOT appear directly inside `(1..10).forEach { ... }`?', opts: ['No break in Kotlin', '`forEach` is a function taking a lambda, NOT a native loop statement—use `for (i in 1..10)` cleanly!', 'Coroutine rule', 'Syntax warning only'], ans: 1, exp: 'Use native `for` / `while` loops for `break` and `continue`.' },
            { q: 'What bug happens if `continue` jumps past `i++` inside `while (i < 5)`?', opts: ['Prints 5', 'Infinite loop stuck at `i` forever!', 'Throws IndexOutOfBounds', 'Exits'], ans: 1, exp: 'Increment loop counters before `continue` or iterate via `for (i in 0 until 5)`.' },
            { q: 'Which helper returns `x` ONLY when `x > 0` else `null` cleanly inside chains?', opts: ['x.filter { it > 0 }', 'x.takeIf { it > 0 }', 'x.let { it > 0 }', 'x.also { it > 0 }'], ans: 1, exp: '`takeIf` works directly on single non-collection values cleanly.' },
            { q: 'In Kotlin, where does `do { val line = read() } while (line != null)` allow reading `line`?', opts: ['Only inside do', 'Directly inside the `while (...)` condition expression too!', 'Nowhere', 'Whole function'], ans: 1, exp: 'Kotlin extends scope cleanly from `do` body into the trailing `while` test.' }
          ]
        },
        {
          id: 'kt-arrays-sequences',
          title: 'Arrays (`IntArray` Primitive vs `Array<Int>`), Varargs (`*`) & Slicing',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Primitive IntArray vs boxed Array<Int>', 'Spread operator `*arr` into varargs', 'Arrays.equals vs contentEquals()', 'subList & slice helpers'],
          shortSummary: 'Eliminate JVM Integer boxing overhead with `IntArray`, pass arrays into `vararg` functions via `*spread`, and compare arrays with `contentEquals()`.',
          whyImportant: '`Array<Int>` boxes EVERY element into a 16-byte heap `java.lang.Integer`, whereas **`IntArray`** (`intArrayOf(1, 2)`) compiles directly into raw unboxed JVM `int[]`!',
          realWorldUse: 'DP arrays (`IntArray(n + 1)`), binary buffers (`ByteArray`), and variable argument forwarding (`*items`).',
          explanation: [
            'Critical JVM distinction: use **`IntArray` / `DoubleArray` / `ByteArray`** (unboxed Java `int[]`, 4x–8x leaner in hot DP/binary loops!), reserving `Array<T>` or `List<T>` for object references!',
            'Notice `intArrayOf(1, 2) == intArrayOf(1, 2)` compares Java object reference (`false`!!)—ALWAYS use **`a.contentEquals(b)`** or prefer **`List<Int>`** whenever value equality matters!'
          ],
          howItWorks: 'Prefix `*` spreads an array directly into a `vararg` parameter (`join(*arr)`).',
          syntax: 'val dp = IntArray(5) { it * 2 }\nprintln(dp.contentEquals(intArrayOf(0, 2, 4, 6, 8)))',
          keyRules: ['Prefer `List<T>` in domain models (`==` works by content!) and `IntArray`/`ByteArray` for numeric performance/buffers.', 'Compare arrays via `.contentEquals()` / `.contentToString()`, NEVER `==`.', 'Pass existing arrays into `vararg` functions using `*arr` spread syntax.'],
          commonMistakes: ['Comparing two `IntArray`s via `a == b` (`false` even with identical numbers!).', 'Writing `Array<Int>(1_000_000) { 0 }` allocating 1M unnecessary boxed `Integer` objects on JVM heap (`IntArray(1_000_000)` fixes it!).'],
          terminology: [{ term: 'IntArray vs Array<Int>', definition: 'Unboxed primitive `int[]` (`IntArray`) vs heap-boxed `Integer[]` (`Array<Int>`).' }],
          code: 'fun sumAll(vararg nums: Int): Int = nums.sum()\nfun main() {\n    val arr = IntArray(4) { i -> (i + 1) * 10 }\n    println("${sumAll(*arr)} ${arr.contentEquals(intArrayOf(10, 20, 30, 40))}")\n}',
          expectedOutput: '100 true',
          lineByLine: [{ line: 'sumAll(*arr)', explanation: 'Spreads `IntArray` cleanly into `vararg nums: Int` using `*`.' }],
          exercise: {
            title: 'Unboxed IntArray Constructor & Content Check',
            question: 'Construct `val a = IntArray(3) { it + 5 }` (`[5, 6, 7]`), verify `a.contentEquals(intArrayOf(5, 6, 7))`, compute `a.sliceArray(1..2).sum()`, and print `"true 13"`.',
            requirements: ['Use IntArray initializer lambda and contentEquals()'],
            starterCode: 'fun main() {\n    val a = IntArray(3) { it + 5 }\n    // Print contentEquals against intArrayOf(5, 6, 7) and sliceArray(1..2).sum()\n    _ = a\n}',
            hint: 'println("${a.contentEquals(intArrayOf(5, 6, 7))} ${a.sliceArray(1..2).sum()}")',
            testCases: [{ input: '(none)', expectedOutput: 'true 13' }],
            solutionCode: 'fun main() {\n    val a = IntArray(3) { it + 5 }\n    println("${a.contentEquals(intArrayOf(5, 6, 7))} ${a.sliceArray(1..2).sum()}")\n}',
            solutionExplanation: 'Lambda initialization populates unboxed `IntArray` cleanly without boilerplate loops.'
          },
          mcqs: [
            { q: 'Why does `intArrayOf(1, 2) == intArrayOf(1, 2)` return `false` in Kotlin?!', opts: ['Bug', 'JVM arrays keep inherited reference `equals`—always compare arrays with `.contentEquals()` (or use `listOf` where `==` compares elements!)', 'Mutated', 'Requires IntArray?'], ans: 1, exp: 'Only Kotlin collections (`List`, `Set`, `Map`) implement structural `==`.' },
            { q: 'Which array type compiles straight to native unboxed JVM `int[]` saving massive heap memory in DP tables?', opts: ['Array<Int>', 'IntArray', 'List<Int>', 'Vector<Int>'], ans: 1, exp: '`IntArray` avoids boxing `Integer` objects completely.' },
            { q: 'How do you pass `val args = arrayOf("a", "b")` into `fun log(vararg tags: String)`?', opts: ['log(args)', 'log(*args) (spread operator `*`)', 'log(...args)', 'log(args.toList())'], ans: 1, exp: 'Prefix `*` unpacks arrays into `vararg` parameters cleanly.' },
            { q: 'What happens if you print `println(intArrayOf(1, 2))` directly?', opts: ['[1, 2]', 'Memory address hash like `[I@6d06d69c`—use `.contentToString()` or `.joinToString()`!', 'Compile error', '1, 2'], ans: 1, exp: 'Use `.joinToString()` / `.contentToString()` for readable array output.' },
            { q: 'What trap hits `val sub = mutableList.subList(0, 2)` when callers think `sub` is an independent copy?', opts: ['Sorts list', '`subList` returns a backed VIEW—mutating `sub` or throwing structural mods into parent throws `ConcurrentModificationException`! Use `.toList()` or `.slice()` for copies!', 'Nulls items', 'Duplicates'], ans: 1, exp: '`.slice(0..1)` creates an independent copy cleanly.' }
          ]
        },
        {
          id: 'kt-sets-maps',
          title: 'Sets (`Set`/`HashSet`), Maps (`getOrPut`, `buildMap`) & Set Math',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Insertion order in linkedSetOf / mutableMapOf', 'Set union / intersect / subtract infix', 'map.getOrPut & getValue', 'buildMap { put(...) } builder'],
          shortSummary: 'Perform O(1) deduplication and set algebra (`union`/`intersect`) cleanly with `Set`, and build/populate maps concisely using `buildMap` and `getOrPut`.',
          whyImportant: 'Kotlin’s `mapOf(...)` / `mutableMapOf(...)` preserve exact insertion order (`LinkedHashMap`), and `buildMap { }` constructs read-only maps cleanly without exposed mutability!',
          realWorldUse: 'Tag deduplication (`intersect`), cache buckets (`getOrPut`), and static lookup registries (`buildMap`).',
          explanation: [
            'Default `setOf()` and `mapOf()` on JVM use LinkedHash variants preserving predictable insertion order cleanly (`HashSet` / `HashMap` skip order slightly leaner).',
            'Use **`buildMap { put("a", 1); ... }`** and **`buildSet { ... }`** (Kotlin 1.6+) to populate collections imperatively inside builders that freeze cleanly into read-only interfaces!'
          ],
          howItWorks: '`map.getOrPut(k) { mutableListOf() }.add(v)` groups values in 1 concise line.',
          syntax: 'val common = setOf(1, 2, 3) intersect setOf(2, 3, 4)\nval m = buildMap { put("ok", 200) }',
          keyRules: ['Use `buildMap` / `buildList` / `buildSet` instead of exposing mutable builders.', 'Use `getOrDefault(k, 0)` or `map[k] ?: 0` cleanly when missing keys have defaults.', 'Remember `MutableSet` elements must have stable `hashCode()`/`equals()` (never store mutable `var` objects!).'],
          commonMistakes: ['Calling `map.getValue(k)` expecting `null` on missing key (`map.getValue` throws `NoSuchElementException`; `map[k]` returns `T?` cleanly!).'],
          terminology: [{ term: 'buildMap / buildList (Kotlin 1.6+)', definition: 'Inline collection builders returning frozen read-only `Map`/`List`/`Set` results cleanly.' }],
          code: 'fun main() {\n    val a = setOf("go", "kt", "rs")\n    val b = setOf("kt", "ts")\n    val both = a intersect b\n    val reg = buildMap { put("count", both.size) }\n    println("$both ${reg["count"]}")\n}',
          expectedOutput: '[kt] 1',
          lineByLine: [{ line: 'a intersect b', explanation: 'Infix set intersection yielding `[kt]` in one readable step.' }],
          exercise: {
            title: 'Set Difference & buildMap Counter',
            question: 'Compute `val missing = setOf("a", "b", "c") subtract setOf("b")`, store each remaining key `"->1"` inside `buildMap`, and print `missing` and `reg.keys` -> `"[a, c] [a, c]"`.',
            requirements: ['Use infix subtract and buildMap builder'],
            starterCode: 'fun main() {\n    val missing = setOf("a", "b", "c") subtract setOf("b")\n    // Build read-only map via buildMap putting k to 1, print missing and reg.keys\n    _ = missing\n}',
            hint: 'val reg = buildMap { for (k in missing) put(k, 1) }; println("$missing ${reg.keys}")',
            testCases: [{ input: '(none)', expectedOutput: '[a, c] [a, c]' }],
            solutionCode: 'fun main() {\n    val missing = setOf("a", "b", "c") subtract setOf("b")\n    val reg = buildMap { for (k in missing) put(k, 1) }\n    println("$missing ${reg.keys}")\n}',
            solutionExplanation: '`subtract` preserves order cleanly while `buildMap` yields an immutable-interface `Map`.'
          },
          mcqs: [
            { q: 'What order does Kotlin’s `mapOf("z" to 1, "a" to 2)` preserve when iterated?', opts: ['Alphabetical', 'Exact insertion order (`"z"` then `"a"`) backed by `LinkedHashMap` cleanly!', 'Hash random', 'Reverse'], ans: 1, exp: 'Default `mapOf`/`setOf` preserve insertion order predictably.' },
            { q: 'How does `map[k]` behave vs `map.getValue(k)` when key `k` is missing?', opts: ['Both throw', '`map[k]` safely returns `null` (`V?`), whereas `map.getValue(k)` throws `NoSuchElementException`!', 'Both return null', 'Zero value'], ans: 1, exp: 'Use `map[k] ?: fallback` unless `withDefault` or missing throws are intentional.' },
            { q: 'Which Kotlin infix operators compute union and intersection cleanly between two Sets?', opts: ['a + b only', '`a union b`, `a intersect b`, `a subtract b`', 'a | b and a & b', 'a.merge(b)'], ans: 1, exp: 'Standard library provides clear English infix set operations.' },
            { q: 'Why return `buildList { ... }` instead of constructing `val m = mutableListOf(); ... return m`?', opts: ['Faster sort', 'Builds imperatively while exposing strictly read-only `List<T>` so callers can’t accidentally mutate internals!', 'Thread safe', 'JSON compatible'], ans: 1, exp: 'Cleanly seals builder internals.' },
            { q: 'What does `map.filterValues { it > 10 }` return?', opts: ['List<Int>', 'A brand-new read-only `Map<K, V>` keeping only matching entries cleanly', 'Mutates map', 'Sequence'], ans: 1, exp: '`filterKeys`, `filterValues`, `mapValues` return new cleanly typed maps.' }
          ]
        },
        {
          id: 'kt-recursion-memo',
          title: 'Recursion, `HashMap` Memoization & Stack-Safe `DeepRecursiveFunction`',
          chapterTitle: 'Chapter 2: Control Flow & Functional Kotlin',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Memoizing overlapping DP states', 'tailrec vs general non-tail trees', 'Kotlin DeepRecursiveFunction (heap stack!)', 'Avoiding StackOverflow on deep ASTs'],
          shortSummary: 'Eliminate exponential recursive work via `HashMap` caches and prevent JVM `StackOverflowError` on arbitrary trees using Kotlin’s `DeepRecursiveFunction`!',
          whyImportant: '`tailrec` only works on single tail calls—binary tree recursion (`dfs(left) + dfs(right)`) crashes JVM stacks at depth ~15k unless wrapped cleanly inside **`DeepRecursiveFunction`**!',
          realWorldUse: 'Deep JSON/AST evaluators, expression compilers, and non-tail tree DP.',
          explanation: [
            'When recursion branches twice (`fib(n-1) + fib(n-2)` or nested JSON evaluation), pass an explicit `HashMap<K, V>` (with `.getOrPut(n)`!)—NOT unsafe globals.',
            'For deeply nested graphs/ASTs (> 5,000 levels) where `tailrec` cannot apply, Kotlin 1.7+ ships **`DeepRecursiveFunction { x -> callRecursive(x - 1) }`** storing frames safely on the heap instead of the tiny JVM thread stack!'
          ],
          howItWorks: '`DeepRecursiveFunction` turns coroutine suspension intrinsics cleanly into heap-backed stackless trampolines.',
          syntax: 'val deepSum = DeepRecursiveFunction<Int, Int> { n -> if (n <= 0) 0 else n + callRecursive(n - 1) }',
          keyRules: ['Add explicit base cases before branching.', 'Never use `tailrec` when two recursive additions combine (`f(n-1) + f(n-2)`).', 'Use `DeepRecursiveFunction` cleanly for deep non-tail trees/ASTs (> 5,000 depth).'],
          commonMistakes: ['Calling `memo.getOrPut(n) { fib(n - 1) + fib(n - 2) }` cleanly? Wait—check Kotlin `HashMap.getOrPut`: safe when computed BEFORE mutating inside recursion (on `HashMap`, separate check `memo[n]?.let { return it }` keeps recursive inserts crisp!).'],
          terminology: [{ term: 'DeepRecursiveFunction', definition: 'Kotlin stdlib heap-stack trampoline letting non-tail recursive functions run 100,000+ levels deep safely.' }],
          code: 'fun fibMemo(n: Int, memo: HashMap<Int, Long> = HashMap()): Long {\n    if (n <= 1) return n.toLong()\n    memo[n]?.let { return it }\n    val ans = fibMemo(n - 1, memo) + fibMemo(n - 2, memo)\n    memo[n] = ans\n    return ans\n}\nfun main() { println(fibMemo(12)) }',
          expectedOutput: '144',
          lineByLine: [{ line: 'memo[n]?.let { return it }', explanation: 'Short-circuits cached subproblems immediately without extra hash lookups.' }],
          exercise: {
            title: 'Heap-Stack DeepRecursiveFunction Verifier',
            question: 'Use `DeepRecursiveFunction<Int, Int>` computing `1 + 2 + ... + n` cleanly on `n = 10000` (which overflows naive stacks at larger sizes) via `callRecursive(n - 1)` -> print `"50005000"`.',
            requirements: ['Use DeepRecursiveFunction and callRecursive'],
            starterCode: 'val deepSum = DeepRecursiveFunction<Int, Int> { n ->\n    // Base n <= 0 -> 0 else n + callRecursive(n - 1)\n    0\n}\nfun main() { println(deepSum(10000)) }',
            hint: 'if (n <= 0) 0 else n + callRecursive(n - 1)',
            testCases: [{ input: '(none)', expectedOutput: '50005000' }],
            solutionCode: 'val deepSum = DeepRecursiveFunction<Int, Int> { n ->\n    if (n <= 0) 0 else n + callRecursive(n - 1)\n}\nfun main() { println(deepSum(10000)) }',
            solutionExplanation: '`callRecursive` yields cleanly onto a heap-allocated continuation stack avoiding `StackOverflowError`.'
          },
          mcqs: [
            { q: 'Why does `DeepRecursiveFunction { callRecursive(...) }` survive `n = 100_000` recursive depth on JVM where ordinary `fun rec(n)` throws `StackOverflowError`?', opts: ['No stack needed', 'It stores continuation frames cleanly on the JVM heap rather than fixed ~1MB thread call stack!', 'Uses C++ JNI', 'Converts to tailrec'], ans: 1, exp: 'Heap continuation stacks handle arbitrary branching AST depth safely.' },
            { q: 'Can `tailrec` optimize `fun fib(n: Int): Int = fib(n - 1) + fib(n - 2)` into a loop?', opts: ['Yes', 'No—addition `+` executes AFTER the recursive calls return, so it is NOT tail-recursive!', 'Only Int64', 'Throws error'], ans: 1, exp: 'A tail call must have zero pending operations after returning.' },
            { q: 'Why check `memo[n]?.let { return it }` cleanly rather than keeping a single global `static memo` inside concurrent apps?', opts: ['Faster map', 'Global shared `HashMap` across concurrent requests corrupts buckets—pass `HashMap` locally per call or synchronize!', 'Needs Long', 'Compile error'], ans: 1, exp: 'Per-call local `memo` keeps recursion thread-safe.' },
            { q: 'What happens if `deepSum` invokes `deepSum(n - 1)` directly instead of `callRecursive(n - 1)` inside its lambda?', opts: ['Still uses heap', 'Calls JVM stack normally and loses deep-stack protection cleanly!', 'Compile error', 'Faster'], ans: 1, exp: 'Always invoke `callRecursive(...)` inside `DeepRecursiveFunction` blocks.' },
            { q: 'Why convert Fibonacci to `Long` beyond `n = 46` in Kotlin?', opts: ['Speed', '`fib(47)` exceeds signed 32-bit `Int.MAX_VALUE` (`2,147,483,647`), overflowing silently to negative!', 'Stack depth', 'Syntax rule'], ans: 1, exp: 'Always check integer width limits on exponential recurrences.' }
          ]
        }
      ]
    },
    {
      id: 'kt-m3-oop',
      title: 'Module 3: OOP, Data & Sealed Classes, Generics, Exceptions & File I/O',
      description: 'Classes/constructors/properties, data & value classes, inheritance/interfaces & delegation `by`, sealed hierarchies, generics & variance (in/out), exceptions/Result, and Files/Path.',
      topics: [
        {
          id: 'kt-classes-data',
          title: 'Classes, Primary Constructors, `data class` & `@JvmInline value class`',
          chapterTitle: 'Chapter 3: OOP, Sealed Types & Generics',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Primary constructor & init guards', 'data class copy / equals / hashCode / destructuring', '`@JvmInline value class` zero-overhead domain IDs', 'Enum classes with properties'],
          shortSummary: 'Eliminate Java boilerplate via `data class`, validate invariants inside `init { require(...) }`, and wrap primitive IDs at zero cost using `@JvmInline value class`.',
          whyImportant: 'Be careful: `data class` generates `equals`/`hashCode`/`copy` ONLY from primary constructor properties—AND `copy()` bypasses `init {}` invariants if `copy()` isn’t guarded cleanly!',
          realWorldUse: 'Immutable REST DTOs, Compose UI states (`copy()`), and type-safe zero-allocation `UserId` / `OrderId` wrappers.',
          explanation: [
            'A **`data class User(val id: Int, val name: String)`** generates structural `equals`, `hashCode`, `toString`, `copy`, and destructuring `val (id, name) = user` automatically!',
            'Want `UserId` and `OrderId` distinct at compile time with ZERO extra heap wrapper object at runtime? Use **`@JvmInline value class UserId(val raw: String)`**!'
          ],
          howItWorks: 'Validations inside `init { require(qty > 0) { "qty must be positive" } }` throw `IllegalArgumentException` immediately on invalid construction.',
          syntax: '@JvmInline value class UserId(val id: String)\ndata class Point(val x: Int, val y: Int)',
          keyRules: ['Keep `data class` properties `val` (immutable)—mutating a `HashMap`/`Set` key breaks hashing!', 'Validate preconditions cleanly with `require(...)` inside `init`.', 'Remember `data class` equals/hashCode/toString ignores fields declared inside the class body outside primary `(...)`.'],
          commonMistakes: ['Putting `var` properties inside a `data class` used as `Map` keys or Jetpack Compose immutable state (`var` breaks Compose recomposition skipping!).', 'Putting `Array<Int>` directly inside a `data class` (`equals` compares array reference identity instead of contents—use `List<Int>`!).'],
          terminology: [
            { term: '@JvmInline value class', definition: 'Zero-runtime-allocation wrapper compiling down to the underlying primitive/reference on JVM while keeping compile-time nominal type safety.' },
            { term: 'require() Precondition', definition: 'Stdlib assertion throwing `IllegalArgumentException` cleanly when caller arguments violate contracts.' }
          ],
          code: 'data class Task(val id: Int, val done: Boolean = false)\nfun main() {\n    val t1 = Task(1)\n    val t2 = t1.copy(done = true)\n    val (id, ok) = t2\n    println("$id:$ok ${t1 == Task(1)}")\n}',
          expectedOutput: '1:true true',
          lineByLine: [{ line: 'val t2 = t1.copy(done = true)', explanation: 'Clones immutable data class safely overriding only `done`.' }],
          exercise: {
            title: 'Validated Data Class & Destructuring Copy',
            question: 'Create `data class Item(val name: String, val qty: Int) { init { require(qty >= 0) } }`, make `Item("pen", 2)`, update `.copy(qty = 5)`, destructure `(n, q)`, and print `"pen=5"`.',
            requirements: ['Use data class with init require guard, copy(), and destructuring'],
            starterCode: 'data class Item(val name: String, val qty: Int) {\n    // Add init { require(qty >= 0) }\n}\nfun main() {\n    val a = Item("pen", 2)\n    // Copy with qty=5, destructure, print pen=5\n    _ = a\n}',
            hint: 'init { require(qty >= 0) }; val (n, q) = a.copy(qty = 5); println("$n=$q")',
            testCases: [{ input: '(none)', expectedOutput: 'pen=5' }],
            solutionCode: 'data class Item(val name: String, val qty: Int) {\n    init {\n        require(qty >= 0) { "qty >= 0 required" }\n    }\n}\nfun main() {\n    val a = Item("pen", 2)\n    val (n, q) = a.copy(qty = 5)\n    println("$n=$q")\n}',
            solutionExplanation: 'Even `.copy()` triggers the primary constructor and executes `init` validation automatically.'
          },
          mcqs: [
            { q: 'Why should `data class` properties inside Compose state or `HashSet` keys NEVER use mutable `var`?', opts: ['Compile error', 'Mutating a `HashSet` key corrupts its hash bucket AND mutating `var` breaks Jetpack Compose stability/equality diffing!', 'Slower GC', 'No copy()'], ans: 1, exp: 'Keep data models deeply immutable (`val` + `List`) and update via `.copy(...)`.' },
            { q: 'What problem arises when declaring `val tags: Array<String>` inside a `data class`?', opts: ['Won\'t compile', 'Auto-generated `equals()` uses reference identity (`==` on Java arrays) rather than comparing contents—use `List<String>`!', 'Too slow', 'No destructuring'], ans: 1, exp: 'Prefer `List<T>` inside data classes cleanly.' },
            { q: 'What runtime performance win comes from `@JvmInline value class OrderId(val raw: Long)`?', opts: ['No JIT', 'Enforces distinct compile-time types (`OrderId` vs `UserId`) while compiling down to a raw unboxed `long` on JVM!', 'Auto-serializes JSON', 'Thread safe'], ans: 1, exp: 'Nominal type safety with zero heap wrapper overhead.' },
            { q: 'Which properties are included inside `data class` auto-generated `equals`, `hashCode`, `copy`, and `toString`?', opts: ['All fields', 'ONLY properties declared inside the primary constructor `(...)`, ignoring body fields!', 'Only val', 'Only primitives'], ans: 1, exp: 'Class body fields stay excluded intentionally from `equals`/`copy`.' },
            { q: 'What exception does `require(qty > 0)` throw vs `check(isOpen)` in Kotlin stdlib?', opts: ['Same RuntimeException', '`require` throws `IllegalArgumentException` (bad caller arg); `check` throws `IllegalStateException` (invalid object state)!', 'Both Error', 'NullPointerException'], ans: 1, exp: 'Distinguishing `require` vs `check` yields accurate diagnostic exceptions automatically.' }
          ]
        },
        {
          id: 'kt-inheritance-delegation',
          title: 'Inheritance (`open` Final-by-Default), Interfaces & Class Delegation (`by`)',
          chapterTitle: 'Chapter 3: OOP, Sealed Types & Generics',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Closed classes by default (open required)', 'Interfaces with default implementations', 'Zero-boilerplate Class Delegation `by`', 'Companion objects vs static'],
          shortSummary: 'Favor composition effortlessly via Kotlin’s native `class Proxy(inner: Api) : Api by inner` interface delegation and explicit `open` inheritance.',
          whyImportant: 'Kotlin classes are `final` by default (preventing fragile base-class bugs!), and `by inner` generates decorator forwarding methods automatically in 1 line!',
          realWorldUse: 'Decorator wrappers (logging/caching repositories via `by`), `by lazy`, and Compose state delegates.',
          explanation: [
            'Unlike Java (open by default), Kotlin classes and methods are **final (`closed`) by default** unless marked **`open`** or **`abstract`**. Always mark overrides explicitly with `override`.',
            'Need a decorator adding logging to ONE method on a 12-method interface? Write **`class LoggedRepo(private val inner: Repo) : Repo by inner`**—the compiler forwards all 11 other methods cleanly!'
          ],
          howItWorks: '`companion object` hosts factory methods (`User.fromJson(...)`) rather than bare Java `static`.',
          syntax: 'interface Clock { fun now(): Long }\nclass Wrap(c: Clock) : Clock by c',
          keyRules: ['Keep classes final unless explicitly designed for inheritance with `open`.', 'Prefer interface delegation (`: Api by delegate`) over inheritance when decorating behaviors.', 'Use `companion object` + `const val` / factory methods for class-level utilities.'],
          commonMistakes: ['Calling an `open` method inside a base class constructor/init block before subclass fields initialize (subclass sees default `0`/`null`!).', 'Trying to subclass a plain class missing `open`.'],
          terminology: [{ term: 'Class Delegation (by)', definition: 'Language-level Forwarding/Decorator clause forwarding interface methods cleanly to an injected helper object.' }],
          code: 'interface Greeter { fun hi(n: String): String }\nclass SimpleGreeter : Greeter { override fun hi(n: String) = "Hi $n" }\nclass UpperGreeter(private val inner: Greeter) : Greeter by inner {\n    override fun hi(n: String) = inner.hi(n).uppercase()\n}\nfun main() { println(UpperGreeter(SimpleGreeter()).hi("Kotlin")) }',
          expectedOutput: 'HI KOTLIN',
          lineByLine: [{ line: ': Greeter by inner', explanation: 'Delegates any un-overridden `Greeter` methods straight to `inner` cleanly.' }],
          exercise: {
            title: 'Polymorphic Interface Delegation Decorator',
            question: 'Define `interface Pricer { fun cost(n: Int): Int; fun label(): String }`, `BasePricer` returning `n * 10` & `"base"`, and `TaxPricer(b: Pricer) : Pricer by b` overriding ONLY `cost` (`b.cost(n) + 5`), printing `"55 base"` for `n=5`.',
            requirements: ['Use interface delegation `: Pricer by b` overriding only cost'],
            starterCode: 'interface Pricer { fun cost(n: Int): Int; fun label(): String }\nclass BasePricer : Pricer {\n    override fun cost(n: Int) = n * 10\n    override fun label() = "base"\n}\n// Define TaxPricer(private val inner: Pricer) : Pricer by inner\nfun main() { /* println("${TaxPricer(BasePricer()).cost(5)} ${TaxPricer(BasePricer()).label()}") */ }',
            hint: 'class TaxPricer(private val inner: Pricer) : Pricer by inner { override fun cost(n: Int) = inner.cost(n) + 5 }',
            testCases: [{ input: '(none)', expectedOutput: '55 base' }],
            solutionCode: 'interface Pricer { fun cost(n: Int): Int; fun label(): String }\nclass BasePricer : Pricer {\n    override fun cost(n: Int) = n * 10\n    override fun label() = "base"\n}\nclass TaxPricer(private val inner: Pricer) : Pricer by inner {\n    override fun cost(n: Int) = inner.cost(n) + 5\n}\nfun main() {\n    val p = TaxPricer(BasePricer())\n    println("${p.cost(5)} ${p.label()}")\n}',
            solutionExplanation: 'Delegation forwards `label()` seamlessly while customizing `cost()` cleanly.'
          },
          mcqs: [
            { q: 'Why does `class Dog : Animal()` fail compilation if `class Animal` lacks modifiers?', opts: ['Missing super()', 'Kotlin classes and methods are `final` by default—add `open class Animal` cleanly to permit subclassing!', 'Needs interface', 'Requires companion'], ans: 1, exp: 'Final-by-default enforces intentional inheritance design.' },
            { q: 'What bug happens if an `open class Base { init { render() } open fun render() {} }` invokes `render()` inside `init`?', opts: ['No issue', 'Subclasses run `render()` BEFORE subclass constructors assign subclass fields—printing `0`/`null`!', 'Compile error', 'Runs twice'], ans: 1, exp: 'Never invoke overridable `open`/`abstract` methods inside constructors or `init` blocks!' },
            { q: 'What zero-boilerplate feature replaces 100 lines of forwarding methods in a Decorator wrapper class?', opts: ['data class', 'Interface delegation: `class Cached(r: Repo) : Repo by r`', 'sealed class', 'object'], ans: 1, exp: '`: Interface by delegate` auto-forwards every un-overridden method.' },
            { q: 'How does Kotlin declare a thread-safe Singleton instance cleanly in 1 line?', opts: ['private constructor + synchronized getInstance()', '`object AppRegistry { ... }` (JVM creates thread-safe lazy static singleton automatically!)', 'companion val', 'enum only'], ans: 1, exp: '`object` creates a thread-safe singleton cleanly.' },
            { q: 'Which annotation exposes a Kotlin `companion object` method directly as a true Java static method (`Foo.create()`)?', opts: ['@Static', '@JvmStatic', '@JvmField', '@Singleton'], ans: 1, exp: 'Without `@JvmStatic`, Java callers write `Foo.Companion.create()`.' }
          ]
        },
        {
          id: 'kt-sealed-prod',
          title: 'Sealed Classes & Sealed Interfaces (`when` Exhaustive Modeling)',
          chapterTitle: 'Chapter 3: OOP, Sealed Types & Generics',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['sealed interface vs sealed class', 'data object singletons (Kotlin 1.9)', 'Compiler-verified exhaustive when', 'Modeling UiState & Domain Errors'],
          shortSummary: 'Model closed sets of UI states and domain outcomes (`UiState`, `ApiResult`) with `sealed interface` and Kotlin 1.9 `data object` for compiler-checked `when` branching.',
          whyImportant: 'Sealed hierarchies combine enum exhaustiveness with rich per-case data classes (`Success(items)`, `Error(msg, code)`), stopping invalid boolean UI state combinations completely!',
          realWorldUse: 'Jetpack Compose `UiState`, MVI screen intents, and typed domain `Result` objects.',
          explanation: [
            'Use **`sealed interface UiState`** (`data object Loading`, `data class Ready(val items: List<String>)`, `data class Failed(val reason: String)`) so `when (state)` forces handling ALL subtypes cleanly at compile time—no fragile `else ->` catching future bugs silently!',
            'Kotlin 1.9 added **`data object Loading`** so singleton sealed cases print clean `"Loading"` instead of `"Loading@3f91b"`!'
          ],
          howItWorks: 'All direct subclasses of a `sealed` class/interface must reside inside the same package/module compilation unit.',
          syntax: 'sealed interface Outcome {\n    data class Ok(val v: Int) : Outcome\n    data class Err(val msg: String) : Outcome\n}',
          keyRules: ['Prefer `sealed interface` when variants need no shared constructor state (`data object` + `data class`).', 'Avoid writing catch-all `else ->` inside `when (sealedVal)` so newly added cases trigger helpful compiler checks everywhere.', 'Use `data object` (Kotlin 1.9+) instead of plain `object` for readable `.toString()` & equality.'],
          commonMistakes: ['Putting `else -> Unit` inside a `when (uiState)` handler and forgetting to render a newly added `Empty` state cleanly.', 'Using plain `object Loading` producing messy hashCode strings in logs.'],
          terminology: [{ term: 'data object (Kotlin 1.9+)', definition: 'Singleton object generating clean `toString()` (`Loading`) and structural `equals`/`hashCode`.' }],
          code: 'sealed interface LoadState {\n    data object Loading : LoadState\n    data class Ready(val n: Int) : LoadState\n}\nfun render(s: LoadState): String = when (s) {\n    LoadState.Loading -> "spinner"\n    is LoadState.Ready -> "items=${s.n}"\n}\nfun main() { println("${render(LoadState.Loading)} | ${render(LoadState.Ready(4))}") }',
          expectedOutput: 'spinner | items=4',
          lineByLine: [{ line: 'is LoadState.Ready -> "items=${s.n}"', explanation: 'Exhaustive `when` smart-casts `s` onto `Ready` cleanly without `else`.' }],
          exercise: {
            title: 'Exhaustive Domain ApiResult State Handler',
            question: 'Create `sealed interface ApiRes` with `data class Ok(val code: Int)` and `data class Err(val msg: String)`, write `summary(r: ApiRes)` returning `"200:OK"` / `"ERR:msg"`, and print both for `Ok(200)` and `Err("timeout")`.',
            requirements: ['Use sealed interface and exhaustive when without else branch'],
            starterCode: 'sealed interface ApiRes {\n    data class Ok(val code: Int) : ApiRes\n    data class Err(val msg: String) : ApiRes\n}\nfun summary(r: ApiRes): String = when (r) {\n    // Exhaustive when without else\n    is ApiRes.Ok -> ""\n    is ApiRes.Err -> ""\n}\nfun main() { println("${summary(ApiRes.Ok(200))} ${summary(ApiRes.Err("timeout"))}") }',
            hint: 'is ApiRes.Ok -> "${r.code}:OK"; is ApiRes.Err -> "ERR:${r.msg}"',
            testCases: [{ input: '(none)', expectedOutput: '200:OK ERR:timeout' }],
            solutionCode: 'sealed interface ApiRes {\n    data class Ok(val code: Int) : ApiRes\n    data class Err(val msg: String) : ApiRes\n}\nfun summary(r: ApiRes): String = when (r) {\n    is ApiRes.Ok -> "${r.code}:OK"\n    is ApiRes.Err -> "ERR:${r.msg}"\n}\nfun main() { println("${summary(ApiRes.Ok(200))} ${summary(ApiRes.Err("timeout"))}") }',
            solutionExplanation: 'Exhaustive `when` guarantees compile errors whenever any future subtype is missed.'
          },
          mcqs: [
            { q: 'Why does `sealed interface UiState` beat `enum class UiState { LOADING, SUCCESS, ERROR }` when Success needs `items: List<Item>`?', opts: ['Enums cannot switch', 'Enums hold fixed constants per entry, whereas `sealed` lets each variant hold distinct typed fields (`Success(items)`, `Error(msg)`)!', 'Sealed runs async', 'Enums forbid when'], ans: 1, exp: 'Sealed hierarchies express Algebraic Data Types cleanly.' },
            { q: 'What improvement arrived in Kotlin 1.9 for singleton objects like `object Empty : State`?', opts: ['Faster GC', '`data object Empty` generating clean `Empty` `.toString()` instead of `Empty@5e2de80c`', 'Mutable fields', 'Inline memory'], ans: 1, exp: '`data object` pairs cleanly with `data class` sealed variants.' },
            { q: 'Why omit `else -> ...` when matching a `sealed` class/interface inside `when`?', opts: ['Faster bytecode', 'If a teammate adds a new variant later, omitting `else` forces the compiler to pinpoint every unhandled `when`!', 'Only 2 arms allowed', 'JVM limitation'], ans: 1, exp: 'Keep `else` absent so exhaustiveness protects refactors!' },
            { q: 'Can direct implementations of a `sealed interface` live across completely separate external library jars?', opts: ['Yes', 'No—direct subclasses must live in the same package & compilation module/library so the closed set stays known statically!', 'Only Android', 'Only tests'], ans: 1, exp: 'Fixed known subtypes enable compiler exhaustiveness.' },
            { q: 'When is `sealed interface` cleaner than `sealed class`?', opts: ['Never', 'When a variant needs to extend another class (or belong to multiple sealed groups simultaneously) cleanly!', 'Only generics', 'Slows compile'], ans: 1, exp: 'A class can implement multiple `sealed interface`s cleanly.' }
          ]
        },
        {
          id: 'kt-generics-variance',
          title: 'Generics (`<T>`), Variance (`out`/`in`), Star Projections & `reified` Types',
          chapterTitle: 'Chapter 3: OOP, Sealed Types & Generics',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Invariant vs covariant (`out`) vs contravariant (`in`)', 'Why Kotlin List<out T> accepts List<Cat> where List<Animal> expected!', 'reified inline type checks', 'Bounded `<T : Comparable<T>>`'],
          shortSummary: 'Eliminate wildcards like Java’s `? extends T` using clean declaration-site **`out`** (producer) and **`in`** (consumer) variance plus inline **`reified`** types.',
          whyImportant: '`List<out T>` explains why `List<Dog>` safely passes to `printAnimals(List<Animal>)`, whereas `MutableList<T>` stays invariant so no `Cat` sneaks into a `MutableList<Dog>`!',
          realWorldUse: 'Kotlin stdlib collections (`List<out E>`), `Comparable<in T>`, and `inline fun <reified T> parseJson()`.',
          explanation: [
            'Remember **PECS in Kotlin**: **Producer `out`**, **Consumer `in`**! Reading-only containers mark `<out T>` (e.g. `interface Source<out T> { fun next(): T }`), write-only sinks mark `<in T>` (`interface Sink<in T> { fun send(v: T) }`).',
            'Because JVM erases generic parameters `<T>` at runtime, normal `x is T` fails compilation—mark functions **`inline fun <reified T>`** whenever inspecting `T::class` or `filterIsInstance<T>()` cleanly!'
          ],
          howItWorks: 'Inline `reified` substitutes concrete type arguments directly at call sites cleanly with zero reflection boilerplate.',
          syntax: 'inline fun <reified T> countType(list: List<Any>): Int = list.count { it is T }',
          keyRules: ['Use `<out T>` on read-only producers and `<in T>` on write-only consumers.', 'Keep `MutableList<T>` invariant to protect type soundness.', 'Use `inline fun <reified T>` whenever generic `is T` or `T::class` checks are needed at runtime.'],
          commonMistakes: ['Writing `val dogs: MutableList<Dog> = ...; val animals: MutableList<Animal> = dogs` expecting Java array covariance runtime traps (Kotlin blocks it at compile time!).', 'Trying `if (v is T)` in a non-reified generic function.'],
          terminology: [
            { term: 'Declaration-Site Variance (out/in)', definition: 'Marking producer (`out`) / consumer (`in`) variance directly on the class/interface declaration once.' },
            { term: 'Reified Type Parameter', definition: 'Inline generic keeping real runtime type information (`is T`, `T::class`) despite JVM erasure.' }
          ],
          code: 'inline fun <reified T> onlyType(items: List<Any>): List<T> = items.filterIsInstance<T>()\nfun main() {\n    val mixed: List<Any> = listOf(1, "go", 2, "kt")\n    println(onlyType<String>(mixed))\n}',
          expectedOutput: '[go, kt]',
          lineByLine: [{ line: 'inline fun <reified T> onlyType', explanation: 'Preserves concrete `String` check at call site enabling `filterIsInstance<String>()` cleanly.' }],
          exercise: {
            title: 'Covariant Producer Box + Reified Filter',
            question: 'Define `class Box<out T>(private val v: T) { fun get(): T = v }` (covariant producer!), assign `val strBox: Box<String> = Box("hi"); val anyBox: Box<Any> = strBox`, and print `anyBox.get()` -> `"hi"`.',
            requirements: ['Use declaration-site out variance cleanly assigning Box<String> to Box<Any>'],
            starterCode: 'class Box<out T>(private val v: T) { fun get(): T = v }\nfun main() {\n    val sBox: Box<String> = Box("hi")\n    // Assign to Box<Any> and print get()\n    _ = sBox\n}',
            hint: 'val anyBox: Box<Any> = sBox; println(anyBox.get())',
            testCases: [{ input: '(none)', expectedOutput: 'hi' }],
            solutionCode: 'class Box<out T>(private val v: T) { fun get(): T = v }\nfun main() {\n    val sBox: Box<String> = Box("hi")\n    val anyBox: Box<Any> = sBox\n    println(anyBox.get())\n}',
            solutionExplanation: 'Marking `<out T>` proves `Box` only outputs `T`, making `Box<String>` safely a subtype of `Box<Any>`.'
          },
          mcqs: [
            { q: 'Why does `val a: List<Any> = listOf("a", "b")` compile cleanly while `val b: MutableList<Any> = mutableListOf("a")` fails?', opts: ['MutableList slower', '`List<out E>` is covariant (read-only), whereas `MutableList<E>` is invariant so you cannot add an `Int` into a `MutableList<String>`!', 'Any disallowed', 'JVM bug'], ans: 1, exp: 'Invariant mutable containers guard against runtime `ArrayStoreException` traps.' },
            { q: 'What constraint enforces Producer (`out`) vs Consumer (`in`) cleanly?', opts: ['out = input param; in = return', 'out = Producer (returned only); in = Consumer (accepted as parameter only)', 'Identical', 'Nullable only'], ans: 1, exp: 'Mnemonic: **out**put = `out`, **in**put = `in`!' },
            { q: 'Why MUST a function using `item is T` inside its body be declared `inline fun <reified T>`?', opts: ['Faster loop', 'Normal JVM generics erase `T` at compile time—`inline + reified` embeds real `T` cleanly at each call site!', 'Null safety', 'Coroutine requirement'], ans: 1, exp: 'Java callers cannot call `reified` inline functions directly, while Kotlin uses them cleanly.' },
            { q: 'How do you restrict `<T>` so values can be sorted cleanly (`maxOf` / `<`)?', opts: ['<T : Sortable>', '<T : Comparable<T>>', '<T implements Order>', '<T : Any?>'], ans: 1, exp: 'Note `<T : Any>` restricts `T` to non-nullable types cleanly (by default `<T>` means `<T : Any?>`!).' },
            { q: 'Wait—what implicit upper bound applies to `class Holder<T>` if you omit `: Any`?', opts: ['T : Number', '`T : Any?` (meaning `T` MAY hold nullable types unless constrained `<T : Any>`!)', 'T : String', 'Nothing'], ans: 1, exp: 'Write `<T : Any>` explicitly whenever `null` type arguments should be forbidden.' }
          ]
        },
        {
          id: 'kt-exceptions-result-files',
          title: 'Exceptions (Unchecked Only!), `runCatching`, `use {}` & Path File I/O',
          chapterTitle: 'Chapter 3: OOP, Sealed Types & Generics',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['No checked exceptions in Kotlin', 'runCatching + CancellationException trap!', 'Auto-closing `.use { }` (AutoCloseable)', 'File / Path cross-platform helpers'],
          shortSummary: 'Manage errors cleanly with unchecked exceptions, auto-close resources via `.use { }`, and avoid the subtle `runCatching` coroutine cancellation trap!',
          whyImportant: 'Calling generic `runCatching { ... }` inside a `suspend` coroutine catches `CancellationException`—breaking structured coroutine cancellation unless rethrown explicitly!',
          realWorldUse: 'Reading files safely (`file.bufferedReader().use { ... }`), safe numeric parsing, and Ktor error mapping.',
          explanation: [
            'Kotlin has **NO Java checked exceptions**—`try/catch` is also an expression returning values cleanly (`val n = try { s.toInt() } catch (e: NumberFormatException) { 0 }`).',
            'Use **`.use { resource -> ... }`** on any `Closeable`/`AutoCloseable` stream (automatically guarantees `.close()` even on exceptions—like Java try-with-resources!), and NEVER swallow `CancellationException` inside generic `catch (e: Exception)` or `runCatching` in coroutines!'
          ],
          howItWorks: 'Always catch specific exception types (`IOException`, `NumberFormatException`) rather than blind `catch (e: Throwable)`.',
          syntax: 'val res = runCatching { "42".toInt() }.getOrDefault(0)',
          keyRules: ['Use `.use { ... }` cleanly on files/streams/DB connections so resources always close.', 'NEVER swallow `CancellationException` inside coroutine `catch` / `runCatching` blocks!', 'Avoid catching broad `Throwable` (can hide OutOfMemoryError).'],
          commonMistakes: ['Writing `runCatching { suspendNetworkCall() }` inside ViewModel coroutines (swallows job cancellation signals!).', 'Forgetting `.use {}` when opening raw Java `FileInputStream` / `BufferedReader`.'],
          terminology: [{ term: '.use { } Extension', definition: 'Kotlin stdlib try-with-resources helper closing any `Closeable` cleanly after block exit.' }],
          code: 'fun safeDivide(a: Int, b: Int): Result<Int> =\n    if (b == 0) Result.failure(ArithmeticException("div0")) else Result.success(a / b)\nfun main() {\n    println("${safeDivide(20, 4).getOrNull()} ${safeDivide(5, 0).getOrDefault(-1)}")\n}',
          expectedOutput: '5 -1',
          lineByLine: [{ line: 'Result.failure(...) / Result.success(...)', explanation: 'Encapsulates recoverable outcome without throwing stack-unwinding exceptions.' }],
          exercise: {
            title: 'Auto-Close Resource & Safe Parse Result',
            question: 'Write `parseOrZero(s: String): Int = runCatching { s.trim().toInt() }.getOrDefault(0)` and simulate `.use` on `java.io.StringReader("ok-stream")` calling `readText()`, printing `"42 ok-stream"`.',
            requirements: ['Use runCatching + getOrDefault and Closeable .use { }'],
            starterCode: 'import java.io.StringReader\nfun parseOrZero(s: String): Int = 0\nfun main() {\n    val txt = StringReader("ok-stream").use { it.readText() }\n    println("${parseOrZero(" 42 ")} $txt")\n}',
            hint: 'fun parseOrZero(s: String): Int = runCatching { s.trim().toInt() }.getOrDefault(0)',
            testCases: [{ input: '(none)', expectedOutput: '42 ok-stream' }],
            solutionCode: 'import java.io.StringReader\nfun parseOrZero(s: String): Int = runCatching { s.trim().toInt() }.getOrDefault(0)\nfun main() {\n    val txt = StringReader("ok-stream").use { it.readText() }\n    println("${parseOrZero(" 42 ")} $txt")\n}',
            solutionExplanation: '`.use` automatically closes `StringReader` cleanly while `runCatching` wraps parsing exceptions safely.'
          },
          mcqs: [
            { q: 'Why MUST coroutine code avoid generic `runCatching { apiCall() }` unless rethrowing `CancellationException`?', opts: ['Too slow', '`runCatching` catches ALL `Throwable`s including `CancellationException`, breaking structured coroutine cancellation silently!', 'Memory leak', 'Android lint crash'], ans: 1, exp: 'Always catch specific exceptions OR rethrow `if (e is CancellationException) throw e`!' },
            { q: 'Which Kotlin extension guarantees closing a `BufferedReader`, SQL Connection, or Socket even if an exception fires inside?', opts: ['.finally()', '.use { reader -> ... }', '.closeLater()', '.apply { close() }'], ans: 1, exp: '`.use` mirrors Java `try-with-resources` cleanly with `Closeable`.' },
            { q: 'Does Kotlin require declaring `throws IOException` on function signatures calling file APIs?', opts: ['Yes, always', 'No—all exceptions in Kotlin are unchecked cleanly (add `@Throws(IOException::class)` only when Java callers expect checked exceptions!)', 'Only Android', 'Only suspend'], ans: 1, exp: '`@Throws` bridges checked exceptions strictly for Java interop.' },
            { q: 'Which Kotlin `useLines` helper streams a huge 2GB file safely without keeping all lines in memory?', opts: ['file.readLines()', 'file.useLines { seq -> seq.filter(...).count() }', 'file.readText()', 'Files.readAllBytes()'], ans: 1, exp: '`readLines()` loads every line into a giant `List`; `useLines` streams lazily via `Sequence` and auto-closes!' },
            { q: 'Why catch `NumberFormatException` specifically rather than `Exception` around `input.toInt()`?', opts: ['Shorter word', 'Avoids accidentally hiding unrelated bugs (`NullPointerException`, `OutOfMemory`) inside generic handlers!', 'Compiler requirement', 'JVM optimization'], ans: 1, exp: 'Catch the tightest expected exception type cleanly.' }
          ]
        },
        {
          id: 'kt-enums-objects',
          title: 'Rich `enum class`, `object` Singletons & `companion object` Factories',
          chapterTitle: 'Chapter 3: OOP, Sealed Types & Generics',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Enum properties, methods & Kotlin 1.9 entries', '`object` thread-safe singletons', 'companion object factory constructors', 'Enum.entries vs deprecated values()'],
          shortSummary: 'Build rich Kotlin `enum class`es iterated via Kotlin 1.9 `.entries` (zero array copy!), clean `object` singletons, and private-constructor factories.',
          whyImportant: 'Calling `MyEnum.values()` allocates a brand-new array copy EVERY call—Kotlin 1.9 **`MyEnum.entries`** returns an unmodifiable reusable `EnumEntries` list cleanly!',
          realWorldUse: 'Error codes with HTTP mapping (`enum class Err(val http: Int)`), `companion object` JSON factories, and thread-safe singletons.',
          explanation: [
            'Use Kotlin 1.9+ **`Role.entries`** instead of `Role.values()` in loops and `.find { ... }` checks so zero temporary arrays allocate.',
            'Combine a private constructor (`class Token private constructor(val raw: String)`) with a `companion object { fun parse(...) }` factory to enforce validation cleanly at every construction site!'
          ],
          howItWorks: 'Kotlin `object` initializes lazily on first access with full JVM class-loader thread safety.',
          syntax: 'enum class Role(val level: Int) { GUEST(1), ADMIN(10) }\nval match = Role.entries.find { it.level > 5 }',
          keyRules: ['Use `MyEnum.entries` (Kotlin 1.9+) rather than `MyEnum.values()`.', 'Keep `companion object` methods cohesive (`create()`, `fromJson()`) instead of scattering static helpers.', 'Use `object` declarations for thread-safe stateless helpers and singletons.'],
          commonMistakes: ['Calling `MyEnum.valueOf(userInput)` directly without handling invalid names (throws `IllegalArgumentException`—match via `entries.firstOrNull { it.name == ... }`)!', 'Calling `.values()` inside hot Compose UI loops.'],
          terminology: [{ term: 'Enum.entries (Kotlin 1.9+)', definition: 'Zero-allocation cached immutable list of enum constants replacing `Enum.values()`.' }],
          code: 'enum class HttpCode(val num: Int) { OK(200), NOT_FOUND(404) }\nfun main() {\n    val hit = HttpCode.entries.firstOrNull { it.num == 404 }\n    println("${hit?.name}:${hit?.num}")\n}',
          expectedOutput: 'NOT_FOUND:404',
          lineByLine: [{ line: 'HttpCode.entries.firstOrNull', explanation: 'Scans cached enum entries cleanly without throwing on missing value.' }],
          exercise: {
            title: 'Validated Private-Constructor Companion Factory',
            question: 'Define `enum class Env(val port: Int) { DEV(8080), PROD(443) }`, lookup `Env.entries.firstOrNull { it.name == "PROD" }`, and print `"PROD=443"`.',
            requirements: ['Use Kotlin 1.9 Enum.entries and safe firstOrNull lookup'],
            starterCode: 'enum class Env(val port: Int) { DEV(8080), PROD(443) }\nfun main() {\n    // Lookup "PROD" cleanly via entries.firstOrNull and print PROD=443\n}',
            hint: 'val e = Env.entries.firstOrNull { it.name == "PROD" }; println("${e?.name}=${e?.port}")',
            testCases: [{ input: '(none)', expectedOutput: 'PROD=443' }],
            solutionCode: 'enum class Env(val port: Int) { DEV(8080), PROD(443) }\nfun main() {\n    val e = Env.entries.firstOrNull { it.name == "PROD" }\n    println("${e?.name}=${e?.port}")\n}',
            solutionExplanation: 'Safe `.entries.firstOrNull` lookup never crashes on unknown external string names.'
          },
          mcqs: [
            { q: 'Why did Kotlin 1.9+ introduce `MyEnum.entries` replacing `MyEnum.values()`?', opts: ['values() was unordered', '`.values()` allocates a fresh defensive `Array` copy on every call, whereas `.entries` returns one zero-alloc reusable `List`!', 'values() only JVM', 'entries is mutable'], ans: 1, exp: 'Prefer `.entries` everywhere in modern Kotlin.' },
            { q: 'What happens if `"UNKNOWN"` is passed directly into `Role.valueOf("UNKNOWN")`?', opts: ['Returns null', 'Throws `IllegalArgumentException` crashing unguarded callers!', 'Returns first enum', 'Returns empty'], ans: 1, exp: 'Use `Role.entries.firstOrNull { it.name.equals(s, ignoreCase = true) }` safely.' },
            { q: 'How can `class Email private constructor(val addr: String)` guarantee ALL instances contain `"@"`?', opts: ['Use val', 'Provide `companion object { fun parse(s: String): Email? = ... }` as the sole constructor path!', 'Make open class', 'Use var'], ans: 1, exp: 'Private constructors paired with companion factories guarantee valid domain objects.' },
            { q: 'When does a Kotlin `object Singleton { ... }` run its initialization?', opts: ['Program launch always', 'Lazily and thread-safely when first accessed (`Singleton.foo()`), enforced by JVM class initialization locks!', 'Per thread', 'Every call'], ans: 1, exp: 'JVM static initializer guarantees safe lazy singleton setup.' },
            { q: 'Can a `companion object` implement an interface (`companion object : Factory<User>`)?', opts: ['No, unlike static classes', 'Yes! Companion objects are real objects able to implement interfaces and extend classes cleanly!', 'Java forbids it', 'Only abstract'], ans: 1, exp: 'Companions combine factory namespacing with full object capabilities.' }
          ]
        },
        {
          id: 'kt-operator-dsl',
          title: 'Operator Overloading (`plus`, `get`, `invoke`) & Lambdas with Receivers (DSL)',
          chapterTitle: 'Chapter 3: OOP, Sealed Types & Generics',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['operator fun plus / times / get / contains', 'invoke() making objects callable', 'Lambdas with receiver `StringBuilder.() -> Unit`', 'Building clean declarative builders'],
          shortSummary: 'Build natural value math (`v1 + v2`, `grid[r, c]`) via `operator fun`, and author clean declarative DSLs using receiver lambdas (`Builder.() -> Unit`).',
          whyImportant: 'Lambdas with receivers (`Scope.() -> Unit`) literally power Jetpack Compose UI, Ktor routing (`routing { get("/...") }`), and Gradle Kotlin DSL!',
          realWorldUse: 'Compose `@Composable Column { Text(...) }`, Ktor routing DSLs, and custom `Vector2` / `Money` arithmetic.',
          explanation: [
            'Kotlin maps operators strictly to named **`operator fun`** methods: `+ -> plus`, `[] -> get`, `in -> contains`, `() -> invoke`, `== -> equals` (preventing arbitrary bizarre C++-style symbol invention!).',
            'A **lambda with receiver** (`fun makeText(block: StringBuilder.() -> Unit): String`) lets caller write clean imperative DSL blocks with `this` bound directly to `StringBuilder`!'
          ],
          howItWorks: 'Declaring `operator fun plus(o: Vec)` works cleanly alongside regular member functions with zero allocation overhead if `data class` or `value` styled.',
          syntax: 'operator fun Vec.plus(o: Vec) = Vec(x + o.x, y + o.y)\nfun render(fn: StringBuilder.() -> Unit) = StringBuilder().apply(fn).toString()',
          keyRules: ['Mark operator methods explicitly with `operator fun` matching standard math/container semantics.', 'Use receiver lambdas (`Config.() -> Unit`) cleanly for hierarchical DSL builders.', 'Never mutate operands inside `plus` (`+`)—return a fresh value instance (`plusAssign` handles `+=`).'],
          commonMistakes: ['Mutating `this` inside `operator fun plus` (`a + b` silently corrupting `a`!).', 'Overloading `+` for non-mathematical unrelated operations confusing code readers.'],
          terminology: [{ term: 'Lambda with Receiver (T.() -> R)', definition: 'Function type binding an implicit `this: T` receiver inside caller lambda blocks, enabling clean DSLs.' }],
          code: 'data class Vec(val x: Int, val y: Int) {\n    operator fun plus(o: Vec) = Vec(x + o.x, y + o.y)\n}\nfun textDsl(block: StringBuilder.() -> Unit): String = StringBuilder().apply(block).toString()\nfun main() {\n    val v = Vec(2, 3) + Vec(4, 1)\n    println(textDsl { append("V(${v.x},${v.y})") })\n}',
          expectedOutput: 'V(6,4)',
          lineByLine: [{ line: 'operator fun plus(o: Vec)', explanation: 'Enables intuitive `Vec + Vec` addition returning a new immutable `Vec`.' }],
          exercise: {
            title: 'Callable Invoke + DSL Receiver Builder',
            question: 'Create `data class Tag(val name: String) { operator fun plus(o: Tag) = Tag("$name+${o.name}") }` and `fun html(block: StringBuilder.() -> Unit) = buildString(block)`, print `html { append((Tag("UI") + Tag("DSL")).name) }` -> `"UI+DSL"`.',
            requirements: ['Define operator fun plus and receiver DSL helper'],
            starterCode: 'data class Tag(val name: String) {\n    // Define operator fun plus(o: Tag)\n}\nfun html(block: StringBuilder.() -> Unit): String = buildString(block)\nfun main() { /* println(html { append((Tag("UI") + Tag("DSL")).name) }) */ }',
            hint: 'operator fun plus(o: Tag) = Tag("$name+${o.name}")',
            testCases: [{ input: '(none)', expectedOutput: 'UI+DSL' }],
            solutionCode: 'data class Tag(val name: String) {\n    operator fun plus(o: Tag) = Tag("$name+${o.name}")\n}\nfun html(block: StringBuilder.() -> Unit): String = buildString(block)\nfun main() { println(html { append((Tag("UI") + Tag("DSL")).name) }) }',
            solutionExplanation: 'Combines immutable `operator fun plus` with Kotlin receiver-lambda builder pattern.'
          },
          mcqs: [
            { q: 'Which Kotlin operator method enables `if (item in basket)` syntax cleanly on custom containers?', opts: ['operator fun has', 'operator fun contains(item: T): Boolean', 'operator fun inSet', 'operator fun includes'], ans: 1, exp: '`x in c` desugars directly to `c.contains(x)`.' },
            { q: 'What bug happens if `operator fun plus(o: Money)` adds to `this.cents` in-place and returns `this`?', opts: ['Compile error', '`val total = a + b` silently mutates caller’s `a` variable! `plus` MUST stay pure returning a new object!', 'Throws Null', 'Faster GC'], ans: 1, exp: 'Reserve in-place mutation strictly for `plusAssign` (`+=`), never `plus` (`+`)!' },
            { q: 'What allows `useCase()` syntax on a class instance `val useCase = GetUsersUseCase()`?', opts: ['Callable interface', 'Defining `operator fun invoke(...)` inside `GetUsersUseCase`!', 'data class', 'extension val'], ans: 1, exp: 'Clean-Architecture UseCases idiomatically expose `operator fun invoke`.' },
            { q: 'Inside `fun route(setup: RouteConfig.() -> Unit)`, what is `this` inside `{ get("/health") }`?', opts: ['Enclosing outer class', 'The `RouteConfig` receiver instance passed cleanly into `setup`!', 'Unit', 'companion object'], ans: 1, exp: 'Receiver lambdas expose `RouteConfig` methods seamlessly without `it.` prefixes.' },
            { q: 'Does Kotlin allow inventing custom brand-new symbolic operators like `<=>` or `++**`?', opts: ['Yes, any Unicode symbols', 'No—Kotlin strictly restricts operator overloading to a fixed safe set (`plus`, `minus`, `get`, `invoke`, etc.)!', 'Only inside infix', 'Only numbers'], ans: 1, exp: 'Fixed operator table + `infix` text keywords keep Kotlin readable.' }
          ]
        }
      ]
    },
    {
      id: 'kt-m4-advanced',
      title: 'Module 4: Modules, Time/Regex, Coroutines & Flow, Networking/DB & Testing',
      description: 'Packages/Gradle visibility, java.time/kotlinx-datetime & Regex, Coroutines & StateFlow, Ktor/OkHttp/JSON/SQL, JUnit5/coroutines-test, and Clean Kotlin best practices.',
      topics: [
        {
          id: 'kt-packages-regex-time',
          title: 'Packages (`internal`), `kotlin.time.Duration` & Compiled `Regex`',
          chapterTitle: 'Chapter 4: Ecosystem, Coroutines & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['internal module visibility', 'kotlin.time 5.seconds & Duration', 'Regex literal matching & destructured', 'ReDoS safety hints'],
          shortSummary: 'Encapsulate Gradle module internals via `internal`, write readable `5.seconds` durations (`kotlin.time`), and extract captures concisely via Kotlin `Regex`.',
          whyImportant: '`internal` hides helpers cleanly across an entire Gradle module boundary, and `500.milliseconds` removes ambiguous millisecond `Long` bugs!',
          realWorldUse: 'Clean multi-module Android/KMP repos, timeout configs (`5.seconds`), and destructured regex log extraction.',
          explanation: [
            'Kotlin’s **`internal`** modifier limits visibility strictly to the SAME Gradle module (`main` source set)—keeping multi-module APIs clean without exposing implementation helpers!',
            'Use Kotlin 1.6+ **`kotlin.time.Duration`** (`5.seconds`, `250.milliseconds`) rather than raw untyped `timeoutMs: Long`, and compile **`Regex(...)`** once outside hot loops!'
          ],
          howItWorks: 'Calling `match.destructured` unpacks regex capture groups cleanly via `val (maj, min) = match.destructured`!',
          syntax: 'val pat = Regex("^v(\\\\d+)\\\\.(\\\\d+)$")\nval (a, b) = pat.matchEntire("v2.4")!!.destructured',
          keyRules: ['Use `internal` cleanly across Gradle library/feature modules.', 'Cache `Regex` instances in `private val` / `companion object`, never inside loops.', 'Prefer `kotlin.time.Duration` (`5.seconds`) over untyped integer milliseconds.'],
          commonMistakes: ['Calling `match.groupValues[1]` without checking nullability (`find()` returns `MatchResult?`!).', 'Writing `Thread.sleep(5000)` thinking milliseconds cleanly yet confusing callers on custom API parameters (`delay(5.seconds)` makes units obvious!).'],
          terminology: [{ term: 'Destructured MatchResult', definition: 'Unpacking regex capture groups directly (`val (k, v) = match.destructured`) cleanly.' }],
          code: 'val semverRe = Regex("^v(\\\\d+)\\\\.(\\\\d+)$")\nfun main() {\n    val m = semverRe.matchEntire("v3.14")\n    val out = m?.let { val (maj, min) = it.destructured; "$maj.$min" } ?: "bad"\n    println(out)\n}',
          expectedOutput: '3.14',
          lineByLine: [{ line: 'val (maj, min) = it.destructured', explanation: 'Unpacks regex groups 1 and 2 concisely in null-safe `?.let`.' }],
          exercise: {
            title: 'Compiled Regex Capture Destructuring',
            question: 'Compile `Regex("^([a-z]+):(\\\\d+)$")` and safely extract `"env:8080"` via `matchEntire(...)?.destructured` printing `"env=8080"`. Return `"BAD"` on invalid input.',
            requirements: ['Use Regex.matchEntire safely without !!'],
            starterCode: 'val kvRe = Regex("^([a-z]+):(\\\\d+)$")\nfun parseKv(s: String): String {\n    // Safely matchEntire and destructure -> k=v or BAD\n    return "BAD"\n}\nfun main() { println("${parseKv("env:8080")} ${parseKv("bad")}") }',
            hint: 'val m = kvRe.matchEntire(s) ?: return "BAD"; val (k, v) = m.destructured; return "$k=$v"',
            testCases: [{ input: '(none)', expectedOutput: 'env=8080 BAD' }],
            solutionCode: 'val kvRe = Regex("^([a-z]+):(\\\\d+)$")\nfun parseKv(s: String): String {\n    val m = kvRe.matchEntire(s) ?: return "BAD"\n    val (k, v) = m.destructured\n    return "$k=$v"\n}\nfun main() { println("${parseKv("env:8080")} ${parseKv("bad")}") }',
            solutionExplanation: 'Elvis `?: return` handles mismatch cleanly before destructuring.'
          },
          mcqs: [
            { q: 'What visibility scope does Kotlin’s `internal` keyword enforce compared to Java’s package-private?', opts: ['Same directory only', 'Visible anywhere inside the SAME Gradle compilation module, invisible outside to consumer modules!', 'Same file only', 'Same class'], ans: 1, exp: '`private` at top-level restricts to file; `internal` restricts to module.' },
            { q: 'How does `Regex.matchEntire(str)` differ from `Regex.containsMatchIn(str)`?', opts: ['Identical', '`matchEntire` requires the ENTIRE string to match (`^...$` implicitly), while `containsMatchIn` succeeds on substrings!', 'Case insensitive', 'Mutates input'], ans: 1, exp: 'Use `matches`/`matchEntire` for full-input validators so trailing junk cannot sneak past!' },
            { q: 'Which Kotlin API lets you write `val timeout = 3.seconds + 500.milliseconds` cleanly?', opts: ['java.util.Date', 'kotlin.time.Duration (`kotlin.time.Duration.Companion`)', 'System.currentTimeMillis', 'Thread.sleep'], ans: 1, exp: '`kotlin.time` makes durations type-safe and cross-platform cleanly.' },
            { q: 'In `Regex("a(b)c").matchEntire("abc")?.groupValues`, what is `groupValues[0]` vs `groupValues[1]`?', opts: ['Both "b"', '`groupValues[0]` is full match `"abc"`, `groupValues[1]` is capture `"b"` (whereas `.destructured` starts directly at group 1!)', '0-indexed at "b"', 'Compile error'], ans: 1, exp: 'Destructured `val (inner) = m.destructured` skips full match index 0 cleanly!' },
            { q: 'Where should `kotlinx.datetime` or `java.time.Instant` be chosen?', opts: ['Calendar dates & timezones (`LocalDate`, `Instant`, `TimeZone`) instead of raw `java.util.Date`!', 'Simple millisecond delays', 'String formatting only', 'Thread sleeping'], ans: 0, exp: '`kotlinx-datetime` (multiplatform) and `java.time` eliminate legacy `Date`/`Calendar` 0-based month bugs cleanly.' }
          ]
        },
        {
          id: 'kt-coroutines-flow',
          title: 'Structured Concurrency (`suspend`, Coroutines, `Dispatchers` & `Flow`)',
          chapterTitle: 'Chapter 4: Ecosystem, Coroutines & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['suspend functions & non-blocking delay', 'Structured scopes (viewModelScope / coroutineScope)', 'Dispatchers.IO vs Default vs Main', 'Cold Flow vs Hot StateFlow'],
          shortSummary: 'Write sequential-looking non-blocking code using `suspend` coroutines, respect structured scopes, switch `Dispatchers.IO`/`Default`, and stream updates with `Flow` / `StateFlow`.',
          whyImportant: 'Launching loose `GlobalScope.launch` leaks work outliving Android screens and swallows exceptions—`coroutineScope { async { ... } }` ties every child job cleanly to parent lifecycles!',
          realWorldUse: 'Android ViewModels (`viewModelScope` + `StateFlow`), Ktor async microservices, and parallel network calls (`async`/`await`).',
          explanation: [
            '**Structured Concurrency** guarantees a parent scope NEVER finishes before its child coroutines—and cancels children automatically if the parent cancels or fails!',
            'Pick dispatchers cleanly: **`Dispatchers.Main`** (UI updates), **`Dispatchers.IO`** (blocking disk/network sockets), **`Dispatchers.Default`** (CPU sorting/parsing). Use **`StateFlow`** for latest UI state snapshots!'
          ],
          howItWorks: 'Always inject dispatchers (`private val ioDispatcher: CoroutineDispatcher = Dispatchers.IO`) so tests can pass `StandardTestDispatcher`!',
          syntax: '// coroutineScope {\n//     val a = async { loadA() }; val b = async { loadB() }\n//     Pair(a.await(), b.await())\n// }',
          keyRules: ['NEVER use `GlobalScope.launch` in production apps—use lifecycle/structured scopes (`viewModelScope`, `coroutineScope`).', 'Always rethrow `CancellationException` cleanly if catching generic exceptions inside `suspend` blocks!', 'Switch blocking JDBC/file calls explicitly onto `withContext(Dispatchers.IO)` cleanly.'],
          commonMistakes: ['Calling sequential `val a = async { ... }.await(); val b = async { ... }.await()` defeating concurrency (`await()` BOTH AFTER creating both `Deferred`s!).', 'Swallowing `CancellationException` inside `catch (e: Exception)` breaking screen-exit cancellation!'],
          terminology: [
            { term: 'Cold Flow vs Hot StateFlow', definition: '`Flow` emits per-collector cleanly from scratch; `StateFlow` replays the single latest state to all UI collectors.' },
            { term: 'Structured Concurrency', definition: 'Scoping child coroutines strictly within parent `CoroutineScope` lifetimes for automatic cleanup and error propagation.' }
          ],
          code: 'fun pickDispatcher(workKind: String): String = when (workKind) {\n    "ui" -> "Dispatchers.Main"\n    "disk" -> "Dispatchers.IO"\n    "cpu" -> "Dispatchers.Default"\n    else -> "Unconfined"\n}\nfun main() { println("${pickDispatcher("disk")} | ${pickDispatcher("cpu")}") }',
          expectedOutput: 'Dispatchers.IO | Dispatchers.Default',
          lineByLine: [{ line: 'when (workKind)', explanation: 'Maps blocking vs CPU workloads accurately to Kotlin coroutine thread pools.' }],
          exercise: {
            title: 'Coroutine Parallel & StateFlow Classifier',
            question: 'Write `classifyFlow(useCase: String): String`: `"ui_state"` -> `"StateFlow"`, `"one_shot_event"` -> `"Channel"`, `"lazy_stream"` -> `"Flow"`. Print all 3 joined with `" | "`.',
            requirements: ['Classify Kotlin reactive streams cleanly using exhaustive/guarded when'],
            starterCode: 'fun classifyFlow(useCase: String): String = when (useCase) {\n    // Map ui_state, one_shot_event, lazy_stream\n    else -> "Flow"\n}\nfun main() {\n    println("${classifyFlow("ui_state")} | ${classifyFlow("one_shot_event")} | ${classifyFlow("lazy_stream")}")\n}',
            hint: '"ui_state" -> "StateFlow"; "one_shot_event" -> "Channel"; else -> "Flow"',
            testCases: [{ input: '(none)', expectedOutput: 'StateFlow | Channel | Flow' }],
            solutionCode: 'fun classifyFlow(useCase: String): String = when (useCase) {\n    "ui_state" -> "StateFlow"\n    "one_shot_event" -> "Channel"\n    else -> "Flow"\n}\nfun main() {\n    println("${classifyFlow("ui_state")} | ${classifyFlow("one_shot_event")} | ${classifyFlow("lazy_stream")}")\n}',
            solutionExplanation: '`StateFlow` models persistent UI state cleanly while cold `Flow` streams on demand.'
          },
          mcqs: [
            { q: 'Why does `val a = async { f1() }.await(); val b = async { f2() }.await()` execute SEQUENTIALLY rather than in parallel?!', opts: ['No parallel async', 'Calling `.await()` on `a` immediately blocks/suspends BEFORE `b` is even launched—create both `async` handles first, THEN `.await()` both!', 'Missing IO dispatcher', 'Needs flow'], ans: 1, exp: 'Start all concurrent `async { ... }` coroutines before awaiting any of them.' },
            { q: 'What bug hits `GlobalScope.launch { ... }` inside Android / Ktor request handlers?', opts: ['Compile error', 'Breaks structured concurrency cleanly: runs unbounded even after user closes screen/request, leaking memory & exceptions!', 'Runs on UI thread', 'Blocks main'], ans: 1, exp: 'Attach tasks strictly to scoped lifetimes (`viewModelScope`, `lifecycleScope`, `coroutineScope`).' },
            { q: 'Wait—in Android UI (`Dispatchers.Main`), is it safe to call `suspend fun fetchUsers()` from a `suspend` Retrofit/Ktor library directly without `withContext(Dispatchers.IO)`?', opts: ['No, always ANR', 'Well-behaved suspend libraries (`Ktor`, `Retrofit suspend`) switch to network threads internally ("main-safe") cleanly!', 'Always crashes', 'Needs GlobalScope'], ans: 1, exp: 'Convention: make every `suspend fun` main-safe via `withContext(Dispatchers.IO)` inside the data layer itself!' },
            { q: 'How does `Flow` differ cleanly from `List` / `Sequence`?', opts: ['Same as Sequence', 'Cold asynchronous stream supporting `suspend` operations (`emit`, `collect`) without blocking threads!', 'Shared mutable list', 'UI-only class'], ans: 1, exp: '`Flow` brings reactive backpressure + structured concurrency cleanly.' },
            { q: 'Why pass `CoroutineDispatcher` as a constructor default (`io: CoroutineDispatcher = Dispatchers.IO`) into ViewModels/Repositories?', opts: ['Saves RAM', 'Lets unit tests inject `StandardTestDispatcher` to advance virtual delays instantaneously!', 'Faster release APK', 'JVM bug'], ans: 1, exp: 'Never hardcode `Dispatchers.IO` inside testable business logic.' }
          ]
        },
        {
          id: 'kt-networking-json-db',
          title: 'HTTP (`Ktor`/`OkHttp`), `kotlinx.serialization` JSON & Database Access (`Exposed`/`Room`)',
          chapterTitle: 'Chapter 4: Ecosystem, Coroutines & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['@Serializable compile-time JSON (no reflection!)', 'Ktor Client / Retrofit + timeouts', 'Room / Exposed SQL prepared queries', 'DTO -> Domain separation'],
          shortSummary: 'Decode JSON safely with zero reflection using `kotlinx.serialization`, call APIs cleanly via Ktor/OkHttp, and prevent SQL injection with Room/Exposed bind parameters.',
          whyImportant: '`kotlinx.serialization` works natively across Android/JVM/iOS/JS WITHOUT Java reflection pitfalls (`ProGuard/R8` stripping)!',
          realWorldUse: 'Android Room/Retrofit apps, KMP Ktor clients, and Kotlin Postgres backends using JetBrains Exposed.',
          explanation: [
            '`@Serializable data class UserDto(val id: Long, val role: String = "member")` generates ultra-fast compile-time JSON adapters honoring Kotlin **default values** and **non-null** contracts (unlike Java’s Gson which can silently bypass Kotlin null-safety via unsafe reflection returning `null` inside a non-null `String`!!).',
            'Always keep `@Serializable` network DTOs separate from domain models and Room/Exposed DB tables.'
          ],
          howItWorks: 'Always verify HTTP status codes (`expectSuccess = true` or `if (!resp.status.isSuccess())`) and set request timeouts on Ktor/OkHttp clients.',
          syntax: '// @Serializable data class ApiItem(val id: Int, val tag: String = "default")',
          keyRules: ['Prefer `kotlinx.serialization` (or Moshi Kotlin codegen) over legacy Gson in Kotlin codebases so non-null `String` invariants hold!', 'Set explicit connect/request timeouts on Ktor/OkHttp clients.', 'Use Room `@Query` / Exposed DSL parameterized queries cleanly against SQL injection.'],
          commonMistakes: ['Using Java `Gson` with Kotlin non-null `val name: String`: Gson bypasses constructors via reflection leaving `name == null` causing runtime NPE on a "non-null" Kotlin `String`!!', 'Skipping `ignoreUnknownKeys = true` inside public API JSON parsers when upstream adds new fields.'],
          terminology: [{ term: 'Gson Null-Safety Bypass Trap', definition: 'Java reflection deserializers allocating objects without constructors can inject `null` into non-nullable Kotlin `String` fields.' }],
          code: 'fun jsonConfigNote(usesKotlinx: Boolean): String =\n    if (usesKotlinx) "Respects non-null + defaults compile-time" else "Reflection may inject null into String!"\nfun main() { println("${jsonConfigNote(true)} | ${jsonConfigNote(false)}") }',
          expectedOutput: 'Respects non-null + defaults compile-time | Reflection may inject null into String!',
          lineByLine: [{ line: 'if (usesKotlinx)', explanation: 'Explains why compile-time serializers safeguard Kotlin null safety.' }],
          exercise: {
            title: 'Validated API JSON Config & SQL Parameter Rule',
            question: 'Write `sqlQuery(safe: Boolean): String`: when `safe` return `"SELECT * FROM users WHERE id = ?"`, else `"UNSAFE_CONCAT"`. Print calls for `true` and `false`.',
            requirements: ['Contrast parameterized bind queries safely'],
            starterCode: 'fun sqlQuery(safe: Boolean): String {\n    // Return parameterized query or UNSAFE_CONCAT\n    return ""\n}\nfun main() { println("${sqlQuery(true)} | ${sqlQuery(false)}") }',
            hint: 'if (safe) "SELECT * FROM users WHERE id = ?" else "UNSAFE_CONCAT"',
            testCases: [{ input: '(none)', expectedOutput: 'SELECT * FROM users WHERE id = ? | UNSAFE_CONCAT' }],
            solutionCode: 'fun sqlQuery(safe: Boolean): String =\n    if (safe) "SELECT * FROM users WHERE id = ?" else "UNSAFE_CONCAT"\nfun main() { println("${sqlQuery(true)} | ${sqlQuery(false)}") }',
            solutionExplanation: 'Bound `?` parameters separate values cleanly from SQL AST structure.'
          },
          mcqs: [
            { q: 'Why can Java’s `Gson` cause surprising `NullPointerException`s on `data class User(val name: String)` when JSON sends `{}`?', opts: ['Kotlin compiler bug', '`Gson` uses reflection/Unsafe bypassing Kotlin constructors + null checks, injecting raw `null` into non-null `String`!', 'JSON requires var', 'Android bug'], ans: 1, exp: 'Use `kotlinx.serialization` (or Moshi Kotlin codegen) which respects non-null contracts cleanly!' },
            { q: 'Which `Json { ... }` flag prevents crashes when an upstream REST API adds a new extra field `"betaFlag": true`?', opts: ['prettyPrint = true', 'ignoreUnknownKeys = true', 'coerceInputValues = false', 'lenient = false'], ans: 1, exp: '`ignoreUnknownKeys = true` keeps API clients resilient to forward-compatible server additions.' },
            { q: 'Why does `@Serializable data class` work seamlessly across Android ProGuard/R8 & Kotlin Multiplatform?', opts: ['Uses XML', 'Generates serialization code purely at COMPILE TIME with zero runtime reflection obfuscation fragility!', 'Uses Gson internally', 'Disables R8'], ans: 1, exp: 'Zero reflection keeps minified Android APKs crash-free cleanly.' },
            { q: 'How does Room (`@Query("SELECT * FROM users WHERE name = :query")`) prevent SQL injection in Kotlin?', opts: ['Trims strings', 'Compiles SQL at build time and binds `:query` safely via SQLite prepared statements!', 'Escapes quotes via regex', 'Uses JSON'], ans: 1, exp: 'Compile-time SQL verification + bound parameters eliminate injection.' },
            { q: 'In Ktor `HttpClient`, what happens by default when `HttpTimeout` plugin is configured vs omitted?', opts: ['Always 5s', 'Without timeout config, stalled TCP sockets hang indefinitely—configure `install(HttpTimeout)` explicitly!', 'Crashes boot', 'Auto-retries forever'], ans: 1, exp: 'Set explicit connect and request timeouts cleanly on HTTP clients.' }
          ]
        },
        {
          id: 'kt-testing-best-practices',
          title: 'Testing (`kotlin.test`, `runTest`, MockK/Fakes) & Clean Kotlin Idioms',
          chapterTitle: 'Chapter 4: Ecosystem, Coroutines & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['assertEquals & JUnit/kotlin.test', 'Testing coroutines with runTest { }', 'Fakes vs over-mocking interfaces', 'Clean Kotlin style checklist'],
          shortSummary: 'Test coroutines deterministically via `kotlinx-coroutines-test` (`runTest`), favor simple interface Fakes over brittle mocks, and apply Clean Kotlin conventions.',
          whyImportant: '`runTest { advanceTimeBy(5_000) }` tests 5-second retry timers in **0 milliseconds** instead of freezing CI suites with real `Thread.sleep` waits!',
          realWorldUse: 'Fast ViewModel + Flow tests (`Turbine` + `runTest`), KMP shared tests (`kotlin.test`), and `ktlint`/`detekt` CI.',
          explanation: [
            'Use `kotlin.test` assertions (`assertEquals(expected, actual)`, `assertFailsWith<IllegalArgumentException> { ... }`) for portable KMP/JVM suites, and **`runTest { ... }`** cleanly for `suspend`/`Flow` tests so `delay(10_000)` skips forward in virtual time!',
            'Clean Kotlin favors: small Fakes implementing your repository interface over complex mocking setups, immutable `val` + `List` models, and explicit `require`/`check` invariants.'
          ],
          howItWorks: 'Injecting `FakeRepo : Repo` runs fast in-memory checks decoupling business logic from Android/DB frameworks.',
          syntax: 'require(amount >= 0) { "Negative amount: $amount" }',
          keyRules: ['Test coroutines cleanly with `runTest` + `TestDispatcher` (never `runBlocking { delay(5000) }`!).', 'Keep Fakes lightweight behind clean 1-method interfaces rather than heavy reflection mocks everywhere.', 'Run `ktlint` / `detekt` in CI to catch style & bug patterns consistently.'],
          commonMistakes: ['Writing `runBlocking` with real `delay()` slowing CI test runs dramatically.', 'Ignoring `assertFailsWith` when testing negative validation guards.'],
          terminology: [{ term: 'runTest (Virtual Time)', definition: '`kotlinx-coroutines-test` harness auto-advancing `delay()` calls instantaneously for deterministic coroutine tests.' }],
          code: 'fun assertEq(got: Int, want: Int) {\n    if (got != want) throw AssertionError("got $got != want $want")\n}\nfun clampScore(n: Int) = n.coerceIn(0, 100)\nfun main() {\n    assertEq(clampScore(-5), 0)\n    assertEq(clampScore(150), 100)\n    println("PASS:${clampScore(94)}")\n}',
          expectedOutput: 'PASS:94',
          lineByLine: [{ line: 'n.coerceIn(0, 100)', explanation: 'Kotlin stdlib `coerceIn` replaces nested min/max bounds cleanly.' }],
          exercise: {
            title: 'Assertion & coerceIn Precondition Test',
            question: 'Write `clampBudget(n: Int): Int = n.coerceIn(10, 500)`, check `-5 -> 10` and `900 -> 500` via helper `checkEq(a, b)`, and print `"VERIFIED:${clampBudget(250)}"`.',
            requirements: ['Use Kotlin coerceIn stdlib helper and verify bounds via assertion check'],
            starterCode: 'fun clampBudget(n: Int) = n.coerceIn(10, 500)\nfun checkEq(got: Int, want: Int) { if (got != want) throw AssertionError("$got!=$want") }\nfun main() {\n    // Verify bounds -5->10, 900->500 and print VERIFIED:250\n}',
            hint: 'checkEq(clampBudget(-5), 10); checkEq(clampBudget(900), 500); println("VERIFIED:${clampBudget(250)}")',
            testCases: [{ input: '(none)', expectedOutput: 'VERIFIED:250' }],
            solutionCode: 'fun clampBudget(n: Int) = n.coerceIn(10, 500)\nfun checkEq(got: Int, want: Int) {\n    if (got != want) throw AssertionError("$got!=$want")\n}\nfun main() {\n    checkEq(clampBudget(-5), 10)\n    checkEq(clampBudget(900), 500)\n    println("VERIFIED:${clampBudget(250)}")\n}',
            solutionExplanation: '`coerceIn` guarantees closed bounds cleanly while explicit `checkEq` catches regressions fast.'
          },
          mcqs: [
            { q: 'Why choose `runTest { ... }` over `runBlocking { ... }` when unit-testing a `suspend fun` with retry delays (`delay(5000)`)?', opts: ['Smaller imports', '`runTest` skips `delay()` using virtual time so tests complete in milliseconds cleanly!', 'Avoids exceptions', 'Android only'], ans: 1, exp: 'Virtual time avoids flaky sleep-based CI suites.' },
            { q: 'Which Kotlin stdlib check asserts expected thrown exceptions concisely inside tests?', opts: ['expectError', 'assertFailsWith<IllegalArgumentException> { ... }', 'tryCatch', 'shouldFail'], ans: 1, exp: '`assertFailsWith<T>` asserts both exception type and returns the caught exception for message checks!' },
            { q: 'What clean stdlib helper clamps numbers cleanly between `lo` and `hi` without writing `max(lo, min(hi, x))`?', opts: ['x.bound(lo, hi)', 'x.coerceIn(lo, hi)', 'x.clamp(lo, hi)', 'x.limit(lo, hi)'], ans: 1, exp: '`coerceIn` (alongside `coerceAtLeast`/`coerceAtMost`) makes range clamping crystal clear.' },
            { q: 'How does Kotlin test naming read cleanly using backticks?', opts: ['Only camelCase', 'Backticked test descriptions like ``@Test fun `rejects negative quantity`()`` work natively in JVM tests!', 'Underscores only', 'Javadoc only'], ans: 1, exp: 'Expressive backtick method names make JUnit test reports self-documenting.' },
            { q: 'Which Kotlin static analyzer flags complexity smells, unused coroutine scopes, and fragile patterns in CI?', opts: ['kotlinc only', 'Detekt / ktlint', 'ProGuard', 'Gradle sync'], ans: 1, exp: 'Detekt and ktlint enforce formatting and catch subtle Kotlin anti-patterns.' }
          ]
        },
        {
          id: 'kt-java-interop',
          title: 'Kotlin–Java Interop (`@JvmOverloads`, SAM Conversions & Platform Types)',
          chapterTitle: 'Chapter 4: Ecosystem, Coroutines & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['SAM interface lambda conversions', '@JvmOverloads & @JvmField annotations', 'Platform types String! safety', '@Throws for checked Java callers'],
          shortSummary: 'Integrate seamlessly with existing Java APIs using SAM lambdas, explicit nullable typing for `T!` platform types, and `@JvmOverloads` compatibility.',
          whyImportant: 'Calling un-annotated Java `map.get(...)` or `user.getEmail()` gives Kotlin a **`String!`** platform type—trusting nullability blindly causes surprise runtime NPEs unless typed `String?`!',
          realWorldUse: 'Mixed Java/Kotlin Spring Boot & Android codebases, Swing/Executor SAM listeners, and SDK publishing.',
          explanation: [
            'Single Abstract Method (SAM) Java interfaces (like `Runnable`, `Callable`, `Comparator`) convert automatically from Kotlin lambdas (`Thread { ... }`). For Kotlin’s own interfaces, mark `fun interface Predicate { fun test(n: Int): Boolean }` to enable SAM lambdas!',
            'Guard Java boundaries carefully: assign returned un-annotated Java platform values directly into explicit nullable Kotlin bindings (`val s: String? = javaObj.name`).'
          ],
          howItWorks: '`@file:JvmName("StringHelpers")` renames noisy `FileKt` static class names cleanly for Java consumers.',
          syntax: 'fun interface Filter { fun accept(x: Int): Boolean }\nval even = Filter { it % 2 == 0 }',
          keyRules: ['Treat Java return types lacking `@Nullable`/`@NotNull` as nullable `T?` until checked.', 'Mark single-method Kotlin interfaces with `fun interface` whenever clean lambda construction helps callers.', 'Add `@JvmOverloads` on public Kotlin SDK constructors/methods that have Java callers.'],
          commonMistakes: ['Writing `val s: String = javaSvc.findTag()` without null checking when Java can return `null` (Kotlin inserts an implicit null assertion throwing `NullPointerException` right at assignment!).'],
          terminology: [{ term: 'fun interface (SAM)', definition: 'Kotlin interface with one abstract method constructible directly from a `{ ... }` lambda.' }],
          code: 'fun interface Rule { fun ok(n: Int): Boolean }\nfun main() {\n    val gt5 = Rule { it > 5 }\n    val javaStr: String? = null\n    println("${gt5.ok(8)} ${javaStr ?: "safe"}")\n}',
          expectedOutput: 'true safe',
          lineByLine: [{ line: 'val gt5 = Rule { it > 5 }', explanation: 'Uses SAM `fun interface` lambda conversion concisely with zero anonymous object boilerplate.' }],
          exercise: {
            title: 'SAM Functional Interface Filter',
            question: 'Declare `fun interface Check { fun test(v: Int): Boolean }`, construct `val pos = Check { it > 0 }` cleanly via SAM syntax, filter `listOf(-2, 4, -1, 9)`, and print `"[4, 9]"`.',
            requirements: ['Use Kotlin fun interface SAM conversion'],
            starterCode: 'fun interface Check { fun test(v: Int): Boolean }\nfun main() {\n    val pos = Check { it > 0 }\n    val list = listOf(-2, 4, -1, 9)\n    // Filter with pos.test(it) and print\n    _ = (pos to list)\n}',
            hint: 'println(list.filter { pos.test(it) })',
            testCases: [{ input: '(none)', expectedOutput: '[4, 9]' }],
            solutionCode: 'fun interface Check { fun test(v: Int): Boolean }\nfun main() {\n    val pos = Check { it > 0 }\n    val list = listOf(-2, 4, -1, 9)\n    println(list.filter { pos.test(it) })\n}',
            solutionExplanation: 'SAM `fun interface` delivers clean readable functional interfaces across Kotlin and Java.'
          },
          mcqs: [
            { q: 'What happens if Java returns `null` from an un-annotated `public String getCode()` method into `val code: String = javaObj.code` in Kotlin?', opts: ['Compile error', 'Compiler inserts a hidden non-null check at the boundary throwing immediate `NullPointerException` (`getCode() must not be null`)!', 'Quietly allows null', 'Returns ""'], ans: 1, exp: 'Declare `val code: String? = javaObj.code` whenever Java nullability is unverified.' },
            { q: 'What modifier turns a regular 1-method Kotlin interface into a lambda-constructible SAM interface?', opts: ['sam interface', '`fun interface MyCallback { fun call(x: Int) }`', 'lambda interface', 'inline interface'], ans: 1, exp: 'Introduced in Kotlin 1.4, `fun interface` supports clean SAM conversions.' },
            { q: 'What JVM class name does a top-level file `Utils.kt` generate for Java callers unless annotated?', opts: ['Utils', 'UtilsKt (customize via `@file:JvmName("Utils")`)', 'MainKt', 'KotlinUtils'], ans: 1, exp: '`@file:JvmName(...)` gives clean Java-friendly static class names.' },
            { q: 'Why add `@JvmStatic` on a method inside a Kotlin `companion object` used by Java tests?', opts: ['Coroutine support', 'Allows Java callers to invoke `MyClass.create()` directly instead of `MyClass.Companion.create()`!', 'Saves heap', 'Serialization'], ans: 1, exp: '`@JvmStatic` generates a real static JVM bridge method cleanly.' },
            { q: 'What happens when a Kotlin function with default parameters lacks `@JvmOverloads` and Java tries calling it with omitted args?', opts: ['Works automatically', 'Java sees ONLY the full-parameter signature unless `@JvmOverloads` emits telescoping Java overloads!', 'Compile error in Kotlin', 'Runtime crash'], ans: 1, exp: 'Always pair `@JvmOverloads` on public library APIs targeting mixed Java/Kotlin callers.' }
          ]
        },
        {
          id: 'kt-clean-architecture',
          title: 'Clean Kotlin Best Practices, Immutability & Idiomatic Refactorings',
          chapterTitle: 'Chapter 4: Ecosystem, Coroutines & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Expression-oriented clean code', 'Expose immutable List/State interfaces', 'Precondition require / check', 'Clean naming & avoiding !! / GlobalScope'],
          shortSummary: 'Synthesize clean Kotlin idioms—immutable `val`/`List` boundaries, flat Elvis guards, sealed states, and explicit preconditions—into readable maintainable modules.',
          whyImportant: 'Clean Kotlin removes accidental mutations, nested null checks, and thread leaks simultaneously making codebases concise yet crystal clear.',
          realWorldUse: 'Code reviews, Jetpack Compose stability rules, and Ktor clean-architecture services.',
          explanation: [
            'Clean Kotlin checklist: (1) prefer `val` + read-only `List`/`Map` interfaces; (2) eliminate `!!` and unguarded `GlobalScope`; (3) model closed states with `sealed interface` + `data object`; (4) enforce invariants cleanly in `init { require(...) }` or factory methods.',
            'Flatten nested `if` blocks with Elvis early guards (`val item = repo.find(id) ?: return NotFound`) and use stdlib gems (`coerceIn`, `ifBlank`, `sumOf`, `associateBy`) instead of reimplementing manual loops.'
          ],
          howItWorks: 'Combining strict types with concise standard helpers shrinks bugs and line counts together cleanly.',
          syntax: 'val clean = raw.trim().ifBlank { "default" }',
          keyRules: ['Eliminate `!!` and silent exception catches across production diffs.', 'Prefer `val` + `.copy()` immutable state transitions.', 'Keep public library return types explicitly annotated.'],
          commonMistakes: ['Over-chaining 6 `.let/.also/.run` calls cleanly expressible as 3 simple `val` lines!', 'Using `var` inside Jetpack Compose UI state classes.'],
          terminology: [{ term: 'Functional Guard Chain', definition: 'Flat Kotlin pipeline using `?.takeIf`, `ifBlank`, and Elvis `?: return` to validate edge cases clearly.' }],
          code: 'fun normalizeSlug(raw: String?): String {\n    val cleaned = raw?.trim()?.ifBlank { null } ?: return "untitled"\n    return cleaned.lowercase().replace(" ", "-").take(20)\n}\nfun main() { println("${normalizeSlug("  Clean Kotlin ")} | ${normalizeSlug("   ")}") }',
          expectedOutput: 'clean-kotlin | untitled',
          lineByLine: [{ line: 'raw?.trim()?.ifBlank { null } ?: return "untitled"', explanation: 'Handles null, empty, and blank inputs flatly in one readable top guard.' }],
          exercise: {
            title: 'Clean Guard & Precondition Pipeline',
            question: 'Write `formatCoupon(code: String?, pct: Int): String`: trim/check non-blank (`?: return "NONE"`), verify `pct in 1..90` else return `"INVALID_PCT"`, and return `"${code.uppercase()}:$pct%"`. Print results for `(" save20 ", 20)` and `(" ", 10)`.',
            requirements: ['Flatten guards using Elvis and Kotlin range containment without !!'],
            starterCode: 'fun formatCoupon(code: String?, pct: Int): String {\n    // Flat guards for code blank/null and pct in 1..90\n    return "NONE"\n}\nfun main() { println("${formatCoupon(" save20 ", 20)} | ${formatCoupon(" ", 10)}") }',
            hint: 'val clean = code?.trim()?.takeIf { it.isNotEmpty() } ?: return "NONE"; if (pct !in 1..90) return "INVALID_PCT"; return "${clean.uppercase()}:$pct%"',
            testCases: [{ input: '(none)', expectedOutput: 'SAVE20:20 | NONE' }],
            solutionCode: 'fun formatCoupon(code: String?, pct: Int): String {\n    val clean = code?.trim()?.takeIf { it.isNotEmpty() } ?: return "NONE"\n    if (pct !in 1..90) return "INVALID_PCT"\n    return "${clean.uppercase()}:$pct%"\n}\nfun main() { println("${formatCoupon(" save20 ", 20)} | ${formatCoupon(" ", 10)}") }',
            solutionExplanation: 'Idiomatic Elvis early guard + `!in 1..90` keeps formatting readable and 100% null-safe.'
          },
          mcqs: [
            { q: 'When is 3 clean local `val` steps BETTER than chaining `.let { ... }.also { ... }.run { ... }`?', opts: ['Never', 'Whenever implicit `it`/`this` nesting forces readers to pause and mentally track receiver types!', 'Slower bytecode', 'Coroutines break'], ans: 1, exp: 'Clarity always beats clever one-liner chains.' },
            { q: 'What concise helper replaces `if (s.isBlank()) "fallback" else s` cleanly in Kotlin?', opts: ['s ?: "fallback"', 's.ifBlank { "fallback" }', 's.takeIf { false }', 's.orElse("fallback")'], ans: 1, exp: '`ifBlank` / `ifEmpty` handles non-null whitespace strings cleanly.' },
            { q: 'Why write `if (age !in 0..120)` cleanly instead of `if (age < 0 || age > 120)`?', opts: ['Faster CPU', 'Reads like plain English and avoids flipped `<`/`>` boundary sign mistakes!', 'Kotlin optimizes only ranges', 'Allows null'], ans: 1, exp: '`!in lo..hi` expresses inclusive out-of-range checks unmistakably.' },
            { q: 'What guarantees `MutableList` internals inside a Repository NEVER get mutated by UI callers?', opts: ['private val', 'Return read-only `.toList()` snapshot typed as `List<T>` cleanly!', 'val mutList', 'synchronized'], ans: 1, exp: 'Copying or wrapping as read-only `List<T>` isolates internal state safely.' },
            { q: 'Which Kotlin feature ensures exhaustive handling when a new API error variant is added later?', opts: ['Any class', '`sealed interface` paired with expression `when` lacking `else`!', 'Open class', 'HashMap'], ans: 1, exp: 'Compiler-verified `when` exhaustiveness prevents silent missed branches.' }
          ]
        }
      ]
    },
    {
      id: 'kt-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Senior Kotlin/Android/Backend interview mastery plus Beginner, Intermediate, and Capstone Kotlin engineering projects.',
      topics: [
        {
          id: 'kt-interview-prep',
          title: 'Top Kotlin Interview Questions (`val` vs `const val`, Inline/Reified, Sealed vs Enum, Coroutines)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['val immutability nuance (custom getters!)', 'inline/noinline/crossinline', 'StateFlow vs SharedFlow vs Channel', 'JVM interop & value class'],
          shortSummary: 'Ace Kotlin senior interviews by mastering `val` custom-getter traps, `inline`/`reified` bytecode mechanics, and `StateFlow` vs `SharedFlow` differences.',
          whyImportant: 'Fun interview trap: `val x: Int get() = Random.nextInt()` is read-only (`val`), NOT immutable (`x` changes on every read!!).',
          realWorldUse: 'Android Staff/Senior interviews, Ktor backend interviews, and architecture design.',
          explanation: [
            'Understand exact internals: **`val`** means "read-only" (no setter), NOT necessarily "constant" (`val random: Int get() = ...` evaluates dynamically on every read!), whereas `const val` is inlined compile-time!',
            'Contrast reactive primitives cleanly: **`StateFlow`** (always holds 1 latest conflated value, skips duplicates via `equals`) vs **`SharedFlow`** (event broadcast with configurable `replay`, emits duplicate events too!).'
          ],
          howItWorks: '`inline` eliminates lambda wrapper class allocations (`Function1`) in hot loops by pasting lambda bodies directly at call sites.',
          syntax: '// StateFlow = state (replay=1, distinctUntilChanged); SharedFlow = multi-subscriber events',
          keyRules: ['Distinguish "read-only `val`" from "deeply immutable `const val` / persistent structures".', 'Know `inline` eliminates `FunctionN` allocations while enabling `reified` generic types.', 'Compare `StateFlow` (UI state) vs `SharedFlow` (events) accurately.'],
          commonMistakes: ['Using `StateFlow` for one-shot navigation/toast events (repeating old event on screen rotation!) instead of UI state or Channel/event lists.', 'Using `inline` on giant 100-line non-lambda functions (bloats bytecode!).'],
          terminology: [{ term: 'Conflation (StateFlow)', definition: 'Dropping intermediate emissions if slow collectors lag behind, delivering the latest snapshot cleanly.' }],
          code: 'class ClockVal(var tick: Int) {\n    val doubled: Int get() = tick * 2\n}\nfun main() {\n    val c = ClockVal(3)\n    val first = c.doubled\n    c.tick = 10\n    println("$first ${c.doubled}")\n}',
          expectedOutput: '6 20',
          lineByLine: [{ line: 'val doubled: Int get() = tick * 2', explanation: 'Proves `val` means read-only (no setter), NOT immutable/constant!' }],
          exercise: {
            title: 'Kotlin Stream & Modifier Selector',
            question: 'Write `ktPick(need: String): String`: `"reified_type"` -> `"inline"`, `"state_holder"` -> `"StateFlow"`, `"compile_const"` -> `"const val"`. Print all 3 separated by `" | "`.',
            requirements: ['Match core Kotlin modifiers cleanly via when'],
            starterCode: 'fun ktPick(need: String): String = when (need) {\n    // Map reified_type, state_holder, compile_const\n    else -> ""\n}\nfun main() { println("${ktPick("reified_type")} | ${ktPick("state_holder")} | ${ktPick("compile_const")}") }',
            hint: '"reified_type" -> "inline"; "state_holder" -> "StateFlow"; else -> "const val"',
            testCases: [{ input: '(none)', expectedOutput: 'inline | StateFlow | const val' }],
            solutionCode: 'fun ktPick(need: String): String = when (need) {\n    "reified_type" -> "inline"\n    "state_holder" -> "StateFlow"\n    else -> "const val"\n}\nfun main() { println("${ktPick("reified_type")} | ${ktPick("state_holder")} | ${ktPick("compile_const")}") }',
            solutionExplanation: 'Maps each language tool directly to its core runtime capability.'
          },
          mcqs: [
            { q: 'Why can reading `val score: Int` return `5` first and `12` a millisecond later WITHOUT multithreading?', opts: ['JVM memory corruption', '`val` only forbids reassignment; a custom getter `val score get() = ...` can return fresh computed values!', 'Reflection', 'Lazy bug'], ans: 1, exp: '`val` = read-only reference/no setter; not guaranteed constant!' },
            { q: 'Why do `inline fun` parameters sometimes require `noinline` or `crossinline` modifiers?', opts: ['Faster GC', '`noinline` keeps a lambda as a real object to pass/store; `crossinline` prevents non-local `return` inside nested objects/threads!', 'Coroutine sync', 'Null checks'], ans: 1, exp: 'Inlined lambdas normally allow non-local `return`, which is illegal inside async callbacks unless marked `crossinline`.' },
            { q: 'How does `StateFlow` differ from `SharedFlow` when UI emits identical state `UiState.Ready(items)` twice in a row?', opts: ['Emits twice in both', '`StateFlow` is equality-conflated (`distinctUntilChanged`)—identical subsequent states are suppressed!', 'Drops first', 'Throws'], ans: 1, exp: '`StateFlow` skips redundant identical UI updates automatically.' },
            { q: 'Why does `by lazy { compute() }` in Kotlin work thread-safely out of the box?', opts: ['Requires synchronized manually', 'Default mode `LazyThreadSafetyMode.SYNCHRONIZED` computes once under internal double-checked locking cleanly!', 'Runs on UI thread', 'Unsafe'], ans: 1, exp: '`by lazy` is thread-safe by default (or pass `LazyThreadSafetyMode.NONE` on single-thread Android main UI for zero lock overhead!).' },
            { q: 'Can Kotlin’s `data class` extend another concrete `data class`?', opts: ['Yes', 'No—since Kotlin 1.1 `data class`es are closed and may extend `sealed`/abstract/regular classes or interfaces only!', 'Only open data', 'JVM 17+'], ans: 1, exp: 'Generating consistent `equals`/`copy` cleanly across two `data class` layers is disallowed; use composition or `sealed interface` instead.' }
          ]
        },
        {
          id: 'kt-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Expense Summary with `groupBy` & `data class`',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 12,
          subtopics: ['Immutable data class Tx', 'require() non-negative validation', 'groupBy + sumOf integer cents', 'Sorted deterministic CLI format'],
          shortSummary: 'Build a clean Kotlin expense tracker modeling transactions as validated `data class` records grouped alphabetically by category.',
          whyImportant: 'Brings together `data class`, `init { require() }`, `groupBy`, `sortedMap`, and zero-drift integer cents cleanly.',
          realWorldUse: 'Mobile expense trackers and billing CLI summaries.',
          explanation: [
            'Validate amounts in `init { require(cents > 0) }` and group categories cleanly using Kotlin’s `.groupBy { it.cat }` + `.toSortedMap()` for deterministic output.',
            'Format cents via `cents / 100` and `(cents % 100).toString().padStart(2, \'0\')` cleanly.'
          ],
          howItWorks: 'Functional pipelines eliminate all mutable accumulator loops.',
          syntax: 'val totals = list.groupBy { it.cat }.mapValues { (_, items) -> items.sumOf { it.cents } }.toSortedMap()',
          keyRules: ['Keep monetary values in integer cents (`Int` or `Long`) or `BigDecimal`.', 'Use `groupBy` + `sumOf` + `toSortedMap()` cleanly without imperative mutable maps.', 'Enforce preconditions inside `init { require(...) }`.'],
          commonMistakes: ['Formatting single-digit cents `5` as `$10.5` instead of `.padStart(2, \'0\')` (`$10.05`).'],
          terminology: [{ term: 'groupBy + sumOf Pipeline', definition: 'Idiomatic Kotlin 2-step grouping and summing over immutable `data class` records.' }],
          code: 'data class Tx(val cat: String, val cents: Int) { init { require(cents >= 0) } }\nfun main() {\n    val txs = listOf(Tx("food", 1205), Tx("books", 2000), Tx("food", 795))\n    val totals = txs.groupBy { it.cat }.mapValues { (_, v) -> v.sumOf { it.cents } }.toSortedMap()\n    totals.forEach { (k, c) -> println("$k=$${c / 100}.${(c % 100).toString().padStart(2, \'0\')}") }\n}',
          expectedOutput: 'books=$20.00\nfood=$20.00',
          lineByLine: [{ line: '.toSortedMap()', explanation: 'Ensures alphabetical output order consistently regardless of input sequence.' }],
          exercise: {
            title: 'Immutable Tx Grouping Formatter',
            question: 'Group `listOf(Tx("dev", 1505), Tx("api", 405), Tx("dev", 495))` via `groupBy`/`sumOf`/`toSortedMap()` and print `"api=$4.05 dev=$20.00"`.',
            requirements: ['Use data class, groupBy, sumOf, toSortedMap, and padStart(2, \'0\')'],
            starterCode: 'data class Tx(val cat: String, val cents: Int)\nfun main() {\n    val list = listOf(Tx("dev", 1505), Tx("api", 405), Tx("dev", 495))\n    // Aggregate and print single space-joined string "api=$4.05 dev=$20.00"\n    _ = list\n}',
            hint: 'list.groupBy { it.cat }.mapValues { (_, v) -> v.sumOf { it.cents } }.toSortedMap().entries.joinToString(" ") { ... }',
            testCases: [{ input: '(none)', expectedOutput: 'api=$4.05 dev=$20.00' }],
            solutionCode: 'data class Tx(val cat: String, val cents: Int)\nfun main() {\n    val list = listOf(Tx("dev", 1505), Tx("api", 405), Tx("dev", 495))\n    val out = list.groupBy { it.cat }\n        .mapValues { (_, v) -> v.sumOf { it.cents } }\n        .toSortedMap()\n        .entries\n        .joinToString(" ") { (k, c) -> "$k=$${c / 100}.${(c % 100).toString().padStart(2, \'0\')}" }\n    println(out)\n}',
            solutionExplanation: 'Clean declarative pipeline aggregates and formats ordered currency output in 5 lines.'
          },
          mcqs: [
            { q: 'Why does `sumOf { it.cents }` beat `map { it.cents }.sum()` on large Kotlin collections?', opts: ['No difference', '`sumOf` sums directly without allocating an intermediate `List<Int>`!', 'Sorts values', 'Returns Long only'], ans: 1, exp: '`sumOf` fuses mapping and summation cleanly with zero extra list.' },
            { q: 'What guarantees alphabetical output in `txs.groupBy { ... }.toSortedMap()`?', opts: ['HashMap', 'TreeMap (`SortedMap`) backing ordering keys naturally!', 'LinkedHashMap', 'Random order'], ans: 1, exp: 'Default `groupBy` uses insertion order; `.toSortedMap()` sorts by key.' },
            { q: 'Which helper zero-pads `5` cents safely to `"05"` in multiplatform Kotlin (without Java `String.format`)?', opts: ['%02d', 'cents.toString().padStart(2, \'0\')', 'format("%d")', 'trim()'], ans: 1, exp: '`padStart` works identically across JVM, Android, iOS Native, and JS!' },
            { q: 'Why guard `require(cents >= 0)` inside `Tx` `init` block?', opts: ['Compile rule', 'Prevents accidental negative expense objects ever existing anywhere in the pipeline!', 'Serialization', 'Speed'], ans: 1, exp: 'Validating invariants on construction simplifies every downstream function.' },
            { q: 'What helper formats a map/list cleanly into `"a=1, b=2"` in one Kotlin call?', opts: ['String.join', 'entries.joinToString(", ") { (k, v) -> "$k=$v" }', 'reduce()', 'toString()'], ans: 1, exp: '`joinToString(separator) { transform }` handles custom transformations cleanly.' }
          ]
        },
        {
          id: 'kt-project-intermediate',
          title: 'Project 2 (Intermediate): Sealed State Machine & Safe Config DSL Builder',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Sealed AuthState transitions', 'Event-driven pure reducer', 'Type-safe lambda builder (`apply`)', 'Exhaustive state assertions'],
          shortSummary: 'Implement a pure, testable authentication state machine (`LoggedOut` -> `Loading` -> `Authenticated` | `Error`) using `sealed interface` and type-safe builders.',
          whyImportant: 'Pure `(State, Event) -> State` reducers power Jetpack Compose MVI apps cleanly and test in microseconds with zero Android/UI mocks!',
          realWorldUse: 'Android MVI ViewModels, workflow engines, and checkout state machines.',
          explanation: [
            'Model state (`sealed interface AuthState`) and actions (`sealed interface AuthEvent`) so `reduce(state, event)` cleanly transitions valid steps and rejects invalid combinations explicitly.',
            'Pair with type-safe lambda builders (`fun config(block: Builder.() -> Unit)`) using `@DslMarker` when configuring multi-nested environments.'
          ],
          howItWorks: 'Deterministic pure reducers return new immutable states rather than mutating globals.',
          syntax: 'fun reduce(s: State, e: Event): State = when (e) { ... }',
          keyRules: ['Keep state transitions pure (`(State, Event) -> State`) so every edge case tests synchronously.', 'Model states and events as closed `sealed interface` hierarchies.', 'Use `data object` for parameterless state variants.'],
          commonMistakes: ['Mutating UI fields individually instead of atomic state transitions (`isLoading = true` left stuck when `error = "fail"` triggers!).'],
          terminology: [{ term: 'Pure MVI State Reducer', definition: 'Deterministic `(State, Event) -> NextState` function guaranteeing valid UI transitions.' }],
          code: 'sealed interface State { data object Idle : State; data object Busy : State; data class Done(val user: String) : State }\nsealed interface Ev { data object Start : Ev; data class Ok(val user: String) : Ev }\nfun step(s: State, e: Ev): State = when (e) {\n    Ev.Start -> if (s is State.Idle) State.Busy else s\n    is Ev.Ok -> if (s is State.Busy) State.Done(e.user) else s\n}\nfun main() {\n    val s1 = step(State.Idle, Ev.Start)\n    val s2 = step(s1, Ev.Ok("Ada"))\n    println("$s1 -> $s2")\n}',
          expectedOutput: 'Busy -> Done(user=Ada)',
          lineByLine: [{ line: 'is Ev.Ok -> if (s is State.Busy)', explanation: 'Guards transition so `Ok` cannot bypass `Start` cleanly!' }],
          exercise: {
            title: 'Guarded MVI Order State Machine',
            question: 'Write `reduce(s: String, ev: String): String` handling `"NEW" + "PAY" -> "PAID"`, `"PAID" + "SHIP" -> "SHIPPED"`, else ignoring invalid jumps (keeping `s`), and print `"PAID -> SHIPPED -> PAID"` for `("NEW","PAY")`, `("PAID","SHIP")`, `("NEW","SHIP")`.',
            requirements: ['Protect valid transition preconditions cleanly'],
            starterCode: 'fun reduce(s: String, ev: String): String {\n    // Only NEW->PAID on PAY, PAID->SHIPPED on SHIP\n    return s\n}\nfun main() {\n    println("${reduce("NEW", "PAY")} -> ${reduce("PAID", "SHIP")} -> ${reduce("NEW", "SHIP")}")\n}',
            hint: 'if (s == "NEW" && ev == "PAY") "PAID" else if (s == "PAID" && ev == "SHIP") "SHIPPED" else s',
            testCases: [{ input: '(none)', expectedOutput: 'PAID -> SHIPPED -> NEW' }],
            solutionCode: 'fun reduce(s: String, ev: String): String = when {\n    s == "NEW" && ev == "PAY" -> "PAID"\n    s == "PAID" && ev == "SHIP" -> "SHIPPED"\n    else -> s\n}\nfun main() {\n    println("${reduce("NEW", "PAY")} -> ${reduce("PAID", "SHIP")} -> ${reduce("NEW", "SHIP")}")\n}',
            solutionExplanation: 'Guarding transition source state prevents impossible direct `NEW -> SHIPPED` jumps.'
          },
          mcqs: [
            { q: 'Why does modeling MVI screens as a `sealed interface` eliminate impossible UI bugs?', opts: ['Faster GPU draw', 'Forces mutually exclusive states (`Busy` vs `Error`) instead of multiple booleans staying `true` simultaneously!', 'Skips Coroutines', 'Smaller APK'], ans: 1, exp: 'Single union state replaces contradictory multi-boolean flags cleanly.' },
            { q: 'What annotation stops outer DSL scope receivers (`this`) from leaking silently inside nested DSL blocks (`html { body { html { ... } } }`)?', opts: ['@JvmStatic', '@DslMarker', '@Restricts', '@Sealed'], ans: 1, exp: '`@DslMarker` keeps Kotlin type-safe DSLs scoped strictly per level.' },
            { q: 'Why test `(State, Event) -> State` reducers WITHOUT Android Robolectric or mocking frameworks?', opts: ['No Kotlin support', 'Pure Kotlin functions run identically on plain fast JVM in milliseconds!', 'Coroutines fail', 'Requires Compose'], ans: 1, exp: 'Separating pure transitions from framework layers makes tests instant.' },
            { q: 'What happens if `step(State.Idle, Ev.Ok("Ada"))` ignores invalid transitions (`else -> s`)?', opts: ['Crashes app', 'No-op returning unchanged `s` cleanly guaranteeing transition invariants', 'Logs panic', 'Resets to null'], ans: 1, exp: 'State machines reject out-of-order events safely.' },
            { q: 'Why pass `List<Item>` rather than `MutableList<Item>` inside `data class Ready(val items: List<Item>)`?', opts: ['Compose crash without it', 'Allows Jetpack Compose compiler to infer strong stability and skip unchanged screen recompositions cleanly!', 'Faster network', 'JSON rule'], ans: 1, exp: 'Immutable state classes supercharge Compose recomposition performance.' }
          ]
        },
        {
          id: 'kt-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window API Rate Limiter & Thread-Safe Store',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Injected clock lambda () -> Long', 'Synchronized / thread-safe sliding window', 'ArrayDeque expired-timestamp pruning', 'Clean Ktor middleware integration'],
          shortSummary: 'Build a deterministic, thread-safe sliding-window Rate Limiter using `ArrayDeque<Long>`, injectable clock testing, and synchronized tenant buckets.',
          whyImportant: 'Combines Kotlin collections (`ArrayDeque`), injectable time functions, synchronization safety, and clean API status design.',
          realWorldUse: 'Ktor API throttling plugins, multi-tenant quota enforcers, and OTP brute-force shields.',
          explanation: [
            'Per client key, maintain an **`ArrayDeque<Long>`** holding admitted timestamps. On `allow(key, nowMs)`: synchronize the bucket check, `.removeFirst()` timestamps older than `windowMs`, check `q.size < maxReq`, and push `nowMs`!',
            'Injecting `nowMs` directly (or `clock: () -> Long`) tests multi-minute window slide boundaries instantaneously!'
          ],
          howItWorks: '`ArrayDeque.removeFirst()` runs in amortized `O(1)` cleanly making timestamp eviction ultra-fast.',
          syntax: 'while (q.isNotEmpty() && nowMs - q.first() >= winMs) q.removeFirst()',
          keyRules: ['Use `kotlin.collections.ArrayDeque` (O(1) ends) rather than `MutableList.removeAt(0)` (`O(n)`).', 'Accept injectable clock functions so unit tests execute with zero `Thread.sleep` waits.', 'Guard concurrent updates explicitly (e.g. `synchronized` lock or coroutine `Mutex`).'],
          commonMistakes: ['Calling `list.removeAt(0)` inside high-throughput rate limits (`O(n)` array shifts!).', 'Recording denied HTTP 429 attempts into the queue (locking legitimate users out forever while retrying!).'],
          terminology: [{ term: 'kotlin.collections.ArrayDeque', definition: 'Cross-platform O(1) double-ended ring buffer queue built into Kotlin stdlib.' }],
          code: 'class RateLimiter(private val maxReq: Int, private val winMs: Long) {\n    private val map = HashMap<String, ArrayDeque<Long>>()\n    @Synchronized\n    fun allow(key: String, nowMs: Long): Boolean {\n        val q = map.getOrPut(key) { ArrayDeque() }\n        while (q.isNotEmpty() && nowMs - q.first() >= winMs) q.removeFirst()\n        if (q.size >= maxReq) return false\n        q.addLast(nowMs)\n        return true\n    }\n}\nfun main() {\n    val lim = RateLimiter(2, 500)\n    println("${lim.allow("u1", 0)} ${lim.allow("u1", 100)} ${lim.allow("u1", 200)} ${lim.allow("u1", 550)}")\n}',
          expectedOutput: 'true true false true',
          lineByLine: [{ line: 'val q = map.getOrPut(key) { ArrayDeque() }', explanation: 'Idiomatic single lookup-or-create allocating `ArrayDeque` only on new keys.' }],
          exercise: {
            title: 'O(1) ArrayDeque Rate Limiter & Remaining Quota',
            question: 'Implement `RateLimiter(maxReq = 2, winMs = 1000)` returning remaining quota after each request (`allow` admits `t=100, 200`, rejects `300`, admits `1200`), and print `"true true false true"`.',
            requirements: ['Use ArrayDeque removeFirst() eviction and map.getOrPut'],
            starterCode: 'class Limiter(private val max: Int, private val win: Long) {\n    private val map = HashMap<String, ArrayDeque<Long>>()\n    fun allow(key: String, now: Long): Boolean {\n        // Use getOrPut, evict while now - q.first() >= win, check size < max\n        return false\n    }\n}\nfun main() {\n    val l = Limiter(2, 1000)\n    println("${l.allow("a", 100)} ${l.allow("a", 200)} ${l.allow("a", 300)} ${l.allow("a", 1200)}")\n}',
            hint: 'val q = map.getOrPut(key) { ArrayDeque() }; while (q.isNotEmpty() && now - q.first() >= win) q.removeFirst(); if (q.size >= max) return false; q.addLast(now); return true',
            testCases: [{ input: '(none)', expectedOutput: 'true true false true' }],
            solutionCode: 'class Limiter(private val max: Int, private val win: Long) {\n    private val map = HashMap<String, ArrayDeque<Long>>()\n    @Synchronized\n    fun allow(key: String, now: Long): Boolean {\n        val q = map.getOrPut(key) { ArrayDeque() }\n        while (q.isNotEmpty() && now - q.first() >= win) q.removeFirst()\n        if (q.size >= max) return false\n        q.addLast(now)\n        return true\n    }\n}\nfun main() {\n    val l = Limiter(2, 1000)\n    println("${l.allow("a", 100)} ${l.allow("a", 200)} ${l.allow("a", 300)} ${l.allow("a", 1200)}")\n}',
            solutionExplanation: 'At `t=1200`, `t=100` expires (`1200 - 100 >= 1000`), freeing 1 slot cleanly in O(1).'
          },
          mcqs: [
            { q: 'Why does `kotlin.collections.ArrayDeque` beat `mutableListOf<Long>()` for sliding-window eviction?', opts: ['Thread safe', '`removeFirst()` runs in O(1) circular ring-buffer time instead of O(n) element shifts!', 'Lower syntax', 'JSON built-in'], ans: 1, exp: 'Kotlin stdlib includes O(1) `ArrayDeque` since 1.4.' },
            { q: 'What happens if you use Kotlin `@Synchronized` inside a `suspend fun` while calling `delay(...)`?', opts: ['Suspends lock cleanly', 'Compile error / dangerous thread pinning—use `kotlinx.coroutines.sync.Mutex` (`mutex.withLock { ... }`) in suspending functions!', 'Faster', 'Auto-retries'], ans: 1, exp: 'Hold synchronized JVM monitors strictly inside non-suspending fast blocks or use coroutine `Mutex`.' },
            { q: 'What does `map.getOrPut(key) { ArrayDeque() }` save compared to `if (!map.containsKey(key))`?', opts: ['Nothing', 'Concise stdlib lookup-or-create ensuring lazy lambda executes ONLY when missing!', 'Sorted keys', 'Concurrent locks'], ans: 1, exp: '`getOrPut` keeps dictionary initialization clean.' },
            { q: 'Why ONLY record admitted timestamps (`q.addLast(now)`) AFTER confirming `q.size < max`?', opts: ['Saves RAM', 'Storing rejected 429 retry attempts would penalize users into perpetual lockouts even after real waits!', 'Thread rule', 'Math error'], ans: 1, exp: 'Only count admitted quota hits.' },
            { q: 'How can `RateLimiter` accept `(clock: () -> Long = System::currentTimeMillis)` cleanly in Kotlin?', opts: ['No default functions', 'Default lambda parameter lets prod use real wall/monotonic clock while tests pass controllable lambdas `{ fakeClock }`!', 'Requires reflection', 'Java only'], ans: 1, exp: 'Function references + default params keep APIs ergonomic and 100% deterministic.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'kt-proj-ledger',
      title: 'Cents-Exact Ledger with `groupBy` & `data class`',
      difficulty: 'Beginner',
      overview: 'Build a null-safe immutable ledger validating non-negative transaction amounts and printing deterministically sorted category totals.',
      objectives: ['Apply data class init require guards', 'Use groupBy, sumOf, and toSortedMap'],
      requiredConcepts: ['data class', 'require()', 'groupBy / sumOf', 'padStart'],
      steps: [
        'Validate `cents >= 0` in `data class Tx` `init` block.',
        'Aggregate categories cleanly with `.groupBy { it.cat }.mapValues { ... }.toSortedMap()`.',
        'Format dollar/cents output with `.padStart(2, \'0\')` cleanly.'
      ],
      sourceCode: 'data class Tx(val cat: String, val cents: Int)\nfun main() {\n    val txs = listOf(Tx("dev", 1505), Tx("api", 405), Tx("dev", 495))\n    txs.groupBy { it.cat }.mapValues { (_, v) -> v.sumOf { it.cents } }.toSortedMap()\n        .forEach { (k, c) -> println("$k=$${c / 100}.${(c % 100).toString().padStart(2, \'0\')}") }\n}',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Eliminates null pointers and float precision drift cleanly.',
      extensions: ['Export summary via `kotlinx.serialization` JSON.', 'Support currency conversion ratios.'],
      languageLabel: 'Kotlin'
    },
    {
      id: 'kt-proj-state-machine',
      title: 'Sealed MVI Auth & Checkout State Machine',
      difficulty: 'Intermediate',
      overview: 'Design a pure `(State, Event) -> State` reducer using `sealed interface` and exhaustive `when` guards testable without Android dependencies.',
      objectives: ['Enforce impossible state elimination via sealed types', 'Guard state transitions explicitly'],
      requiredConcepts: ['sealed interface', 'data object', 'Exhaustive when', 'Pure reducer'],
      steps: [
        'Define closed `sealed interface` variants for UI states and intents.',
        'Implement pure `step(state, event)` validating valid source states.',
        'Assert happy and rejected transitions in fast unit tests.'
      ],
      sourceCode: 'fun step(s: String, e: String) = when { s == "NEW" && e == "PAY" -> "PAID"; s == "PAID" && e == "SHIP" -> "SHIPPED"; else -> s }\nfun main() { println("${step("NEW", "PAY")} -> ${step("PAID", "SHIP")} -> ${step("NEW", "SHIP")}") }',
      expectedResult: 'PAID -> SHIPPED -> NEW',
      explanation: 'Pure state reducers make MVI ViewModels clean and deterministic.',
      extensions: ['Wrap inside Android `MutableStateFlow.update { ... }`.', 'Log side effects cleanly with `.also`.'],
      languageLabel: 'Kotlin'
    },
    {
      id: 'kt-proj-rate-limiter',
      title: 'Thread-Safe `ArrayDeque` Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Create an O(1)-eviction sliding-window quota limiter synchronized across callers with injectable clock testing.',
      objectives: ['Use kotlin.collections.ArrayDeque cleanly', 'Evict expired hits accurately and enforce synchronization'],
      requiredConcepts: ['ArrayDeque', 'getOrPut', '@Synchronized', 'Time injection'],
      steps: [
        'Track per-tenant timestamp `ArrayDeque<Long>` inside `HashMap`.',
        'Evict timestamps `now - q.first() >= winMs` cleanly via `removeFirst()`.',
        'Verify burst rejection and post-window reset without sleeps.'
      ],
      sourceCode: 'class Lim(val max: Int, val win: Long) {\n    private val m = HashMap<String, ArrayDeque<Long>>()\n    @Synchronized fun allow(k: String, now: Long): Boolean {\n        val q = m.getOrPut(k) { ArrayDeque() }\n        while (q.isNotEmpty() && now - q.first() >= win) q.removeFirst()\n        if (q.size >= max) return false; q.addLast(now); return true\n    }\n}\nfun main() { val l = Lim(2, 1000); println("${l.allow("a", 100)} ${l.allow("a", 200)} ${l.allow("a", 300)} ${l.allow("a", 1200)}") }',
      expectedResult: 'true true false true',
      explanation: 'Production throttling pattern ready for Ktor plugins or backend microservices.',
      extensions: ['Prune empty deques periodically.', 'Expose coroutine-safe `kotlinx.coroutines.sync.Mutex` variant.'],
      languageLabel: 'Kotlin'
    }
  ]
};
