import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch1CsharpCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('C#', 'simulated', [
    {
      id: 'cs-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: '.NET 8/9 SDK, top-level statements, variables/types, casting, console I/O, operators, and string interpolation.',
      topics: [
        {
          id: 'cs-intro-uses',
          title: 'Introduction to C# & the .NET Platform',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['.NET CLR & JIT', 'Cross-platform .NET 8/9', 'ASP.NET Core & Unity', 'Managed memory'],
          shortSummary: 'C# is a modern, strongly-typed language running on .NET for web APIs, cloud microservices, Unity games, and desktop apps.',
          whyImportant: 'Knowing the .NET SDK CLI (`dotnet new`, `dotnet run`, `dotnet test`) lets you ship fast cross-platform services immediately.',
          realWorldUse: 'ASP.NET Core REST APIs, Unity 3D/2D games, Azure/AWS microservices, and enterprise fintech systems.',
          explanation: [
            'Modern .NET (6/8/9+) is open-source and runs identically across Windows, Linux containers, and macOS via the CoreCLR JIT (or NativeAOT ahead-of-time compilation).',
            'C# pairs strong compile-time type safety and automatic garbage collection with value structs, Span<T>, LINQ, and first-class async/await.'
          ],
          howItWorks: 'Roslyn compiles C# to Intermediate Language (IL); CoreCLR JIT compiles hot paths straight into native CPU machine code.',
          syntax: 'dotnet new console -n HelloApp\ndotnet run',
          keyRules: ['Modern .NET 8/9 targets Linux Docker containers cleanly as well as Windows.', 'Enable <Nullable>enable</Nullable> in .csproj so null errors surface at compile time.', 'Use top-level statements cleanly in Program.cs entry files.'],
          commonMistakes: ['Confusing legacy Windows-only .NET Framework 4.x with cross-platform .NET 8/9.', 'Ignoring nullable compiler warnings CS8600/CS8602.'],
          terminology: [
            { term: 'Roslyn', definition: 'Open-source C# compiler platform generating IL bytecode and IDE diagnostics.' },
            { term: 'CLR / CoreCLR', definition: 'Common Language Runtime managing JIT compilation, threads, and garbage collection.' }
          ],
          code: 'using System;\nConsole.WriteLine($"NET SDK Runtime Ready: {Environment.Version.Major}");',
          expectedOutput: 'NET SDK Runtime Ready: 8',
          lineByLine: [
            { line: 'using System;', explanation: 'Imports core System types such as Console and Environment.' },
            { line: 'Console.WriteLine(...);', explanation: 'Writes formatted string plus OS newline to stdout.' }
          ],
          exercise: {
            title: 'C# Platform Greeting',
            question: 'Write a top-level C# statement printing "CodePulse .NET Ready".',
            requirements: ['Use Console.WriteLine'],
            starterCode: '// Print CodePulse .NET Ready',
            hint: 'Console.WriteLine("CodePulse .NET Ready");',
            testCases: [{ input: '(none)', expectedOutput: 'CodePulse .NET Ready' }],
            solutionCode: 'Console.WriteLine("CodePulse .NET Ready");',
            solutionExplanation: 'Top-level statements automatically synthesize the Program Main method.'
          },
          mcqs: [
            { q: 'What intermediate bytecode does Roslyn compile C# source into before CLR JIT execution?', opts: ['JVM bytecode', 'CIL / IL (Intermediate Language)', 'Python AST', 'Raw x86 only'], ans: 1, exp: 'C# compiles to Common Intermediate Language (IL) inside .dll assemblies.' },
            { q: 'Which CLI command compiles and runs a .NET project in one step?', opts: ['dotnet start', 'dotnet run', 'csc go', 'dotnet exec'], ans: 1, exp: 'dotnet run builds and executes the project cleanly.' },
            { q: 'Is modern .NET 8 cross-platform on Linux and macOS?', opts: ['Windows only', 'Yes—runs natively on Linux, macOS, and Windows', 'Requires Wine', 'WebAssembly only'], ans: 1, exp: '.NET Core / .NET 8+ is fully cross-platform.' },
            { q: 'Why enable <Nullable>enable</Nullable> in .csproj?', opts: ['Compresses DLLs', 'Turns potential null dereferences into compile-time static warnings', 'Disables GC', 'Adds dynamic types'], ans: 1, exp: 'Nullable reference types make null contracts explicit.' },
            { q: 'Which major game engine uses C# as its primary scripting language?', opts: ['Unreal Engine', 'Unity', 'Godot C++ only', 'Source'], ans: 1, exp: 'Unity scripts run on C# across mobile, PC, and consoles.' }
          ]
        },
        {
          id: 'cs-hello',
          title: 'Top-Level C#, Syntax, Comments & Namespaces',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Top-level Program.cs', 'File-scoped namespaces', 'XML doc comments ///', 'Statement rules'],
          shortSummary: 'Write clean modern C# with file-scoped namespaces, top-level entry points, and XML /// documentation comments.',
          whyImportant: 'File-scoped namespaces (`namespace App.Core;`) remove an unnecessary level of indentation across every source file.',
          realWorldUse: 'Clean ASP.NET controllers, domain classes, and IntelliSense XML docs.',
          explanation: [
            'Since C# 9/10, entry points no longer need `class Program { static void Main(string[] args) { ... } }` boilerplate—top-level statements compile straight into Main, and `args` stays implicitly available.',
            'Inside library files, C# 10 file-scoped namespaces (`namespace Shop.Billing;`) avoid wrapping the whole file in extra braces.'
          ],
          howItWorks: 'Roslyn synthesizes an implicit Program class and entry point only for the single file containing top-level statements.',
          syntax: 'namespace App.Billing;\n/// <summary>Computes tax</summary>\npublic class TaxCalc { }',
          keyRules: ['Only ONE file in a project can contain top-level statements.', 'Prefer file-scoped namespace Foo; over block braces.', 'Document public APIs using /// <summary> XML comments.'],
          commonMistakes: ['Putting top-level executable statements in two separate .cs files (compile error CS8802).', 'Forgetting semicolons after statements or file-scoped namespace lines.'],
          terminology: [
            { term: 'File-Scoped Namespace', definition: 'C# 10 declaration `namespace My.App;` applying to the entire file without extra braces.' },
            { term: 'XML Doc Comment', definition: 'Triple-slash `///` comment feeding IDE tooltips and API docs.' }
          ],
          code: 'string lang = "C# 12";\nint year = 2026;\nConsole.WriteLine($"{lang} initialized ({year})");',
          expectedOutput: 'C# 12 initialized (2026)',
          lineByLine: [
            { line: 'string lang = "C# 12";', explanation: 'Declares UTF-16 string variable.' },
            { line: '$"{lang} initialized ({year})"', explanation: 'String interpolation embeds expressions cleanly.' }
          ],
          exercise: {
            title: 'Top-Level Interpolated Status',
            question: 'Declare string service = "Auth"; int port = 5000; and print "Auth listening on 5000".',
            requirements: ['Use C# $"..." string interpolation'],
            starterCode: '// Declare service and port and print',
            hint: 'Console.WriteLine($"{service} listening on {port}");',
            testCases: [{ input: '(none)', expectedOutput: 'Auth listening on 5000' }],
            solutionCode: 'string service = "Auth";\nint port = 5000;\nConsole.WriteLine($"{service} listening on {port}");',
            solutionExplanation: 'Top-level code executes sequentially and formats via $"" interpolation.'
          },
          mcqs: [
            { q: 'How many files in a single C# project may contain top-level statements?', opts: ['Unlimited', 'Only one entry file', 'One per namespace', 'None in libraries'], ans: 1, exp: 'Only one compilation unit can synthesize the single entry Main method.' },
            { q: 'What syntax defines a C# 10 file-scoped namespace?', opts: ['namespace App.Api {}', 'namespace App.Api;', 'using namespace App.Api;', 'module App.Api;'], ans: 1, exp: 'Semicolon-terminated namespace applies to the entire file cleanly.' },
            { q: 'Which comment prefix powers Visual Studio / VS Code IntelliSense parameter tooltips?', opts: ['//', '/* */', '///', '##'], ans: 2, exp: 'XML doc comments use ///.' },
            { q: 'When using top-level statements, what built-in variable gives CLI arguments automatically?', opts: ['argv', 'args (string[])', 'process.argv', 'params'], ans: 1, exp: 'The compiler exposes `string[] args` inside top-level scope.' },
            { q: 'Can top-level Program.cs files still declare helper local functions or classes below the statements?', opts: ['No', 'Yes—type declarations go after top-level executable statements', 'Only static classes', 'Only interfaces'], ans: 1, exp: 'Types/classes simply follow top-level statements cleanly at the bottom of the file.' }
          ]
        },
        {
          id: 'cs-vars-types-decimal',
          title: 'Variables, Value Types, var & decimal Money Precision',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['int, long, double, decimal, bool', 'var inference', 'const vs readonly', 'Stack struct vs heap class'],
          shortSummary: 'Select exact value types (`decimal` for money, `double` for science, `int`/`long` for counts) and clear `var` inference.',
          whyImportant: '0.1 + 0.2 evaluates to 0.30000000000000004 in binary double—ALWAYS use 128-bit `decimal` for financial math in C#!',
          realWorldUse: 'Invoices, e-commerce checkouts, banking balances, and coordinates.',
          explanation: [
            'C# separates stack/inline **Value Types** (`int`, `double`, `decimal`, `bool`, `struct`, `enum`) from garbage-collected **Reference Types** (`class`, `string`, `array`).',
            'Prefer `decimal` (`19.99m`) for currency where base-10 exactness matters, and `var` when the right-hand type is obvious (`var list = new List<string>();`).'
          ],
          howItWorks: 'const is evaluated at compile time; `readonly` can initialize dynamically inside constructors.',
          syntax: 'decimal price = 19.99m;\nconst double TaxRate = 0.08;\nvar items = new List<int>();',
          keyRules: ['Use `decimal` (with `m` suffix) for all financial/money calculations, never `float`/`double`.', 'Assign `var` ONLY when the type is clear on the right-hand side.', 'Remember `const` is compile-time fixed while `readonly` can be computed in constructors.'],
          commonMistakes: ['Writing decimal p = 19.99; (missing `m` suffix makes 19.99 a double -> compile error!).', 'Assuming var is dynamically typed like JS `let` (C# `var` is 100% static!).'],
          terminology: [
            { term: 'decimal (128-bit)', definition: 'Base-10 high-precision floating-point type avoiding binary 0.1 rounding errors.' },
            { term: 'Value vs Reference Type', definition: 'Value types copy data on assignment; reference types copy object references pointing to managed heap.' }
          ],
          code: 'decimal a = 0.1m, b = 0.2m;\ndecimal sum = a + b;\nConsole.WriteLine($"Exact={sum}");',
          expectedOutput: 'Exact=0.3',
          lineByLine: [
            { line: 'decimal a = 0.1m, b = 0.2m;', explanation: 'Suffix m creates exact base-10 128-bit decimals.' },
            { line: 'decimal sum = a + b;', explanation: 'Yields exact 0.3 without binary float drift.' }
          ],
          exercise: {
            title: 'Invoice Subtotal with decimal',
            question: 'Compute total = qty (3) * unitPrice (14.95m) using decimal and print "44.85".',
            requirements: ['Use decimal with m literal suffix'],
            starterCode: 'int qty = 3;\n// Multiply by 14.95m using decimal and print total',
            hint: 'decimal total = qty * 14.95m; Console.WriteLine(total);',
            testCases: [{ input: '(none)', expectedOutput: '44.85' }],
            solutionCode: 'int qty = 3;\ndecimal total = qty * 14.95m;\nConsole.WriteLine(total);',
            solutionExplanation: 'decimal preserves exact cents without floating-point rounding noise.'
          },
          mcqs: [
            { q: 'Which C# numeric type guarantees exact base-10 arithmetic for currency/prices?', opts: ['float', 'double', 'decimal', 'long'], ans: 2, exp: '128-bit decimal prevents 0.1 + 0.2 != 0.3 surprises.' },
            { q: 'Which literal suffix is required for decimal literals in C#?', opts: ['f', 'd', 'm', 'L'], ans: 2, exp: 'Use `m` or `M` (for money/decimal).' },
            { q: 'How does `readonly` differ from `const` on a C# class field?', opts: ['Identical', 'const must be compile-time constant; readonly can be assigned inside constructor at runtime', 'readonly is mutable everywhere', 'const is heap only'], ans: 1, exp: 'readonly holds runtime-initialized immutable fields.' },
            { q: 'Does `var x = 10;` allow reassigning `x = "hello";` later in C#?', opts: ['Yes dynamically', 'No—var is strictly statically typed to int at compile time', 'Only inside loops', 'Only with nullable'], ans: 1, exp: 'C# var infers a fixed static type.' },
            { q: 'Where do local C# struct value types normally live when not boxed or captured in closures?', opts: ['GC Heap', 'Stack / inline inside owning object', 'Disk swap', 'Static segment'], ans: 1, exp: 'Value types store payload directly inline without GC allocations.' }
          ]
        },
        {
          id: 'cs-casting-parsing',
          title: 'Type Conversion, TryParse, Convert & as/is Casting',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Implicit vs explicit casts', 'int.TryParse safe parsing', 'is / as safe casts', 'checked overflow blocks'],
          shortSummary: 'Convert numbers and parse user strings safely with TryParse without throwing expensive exceptions on bad input.',
          whyImportant: 'Calling int.Parse("abc") throws a FormatException on user typos; int.TryParse returns false cleanly with zero exception cost.',
          realWorldUse: 'Parsing form fields, environment variables, and query parameters in ASP.NET Core.',
          explanation: [
            'Use `(double)a / b` for floating division and `int.TryParse(input, out int num)` whenever strings come from users or files.',
            'Use `obj is string s` pattern checks instead of unsafe `(string)obj` blind casts which throw InvalidCastException.'
          ],
          howItWorks: 'TryParse writes the parsed number into an `out` variable and returns bool success cleanly.',
          syntax: 'if (int.TryParse(raw, out int val)) {\n  // use val safely\n}',
          keyRules: ['Prefer int.TryParse / decimal.TryParse over int.Parse on external inputs.', 'Use `as` or `is Type v` instead of raw `(Type)` downcasts.', 'Use checked { ... } if arithmetic overflow should throw OverflowException rather than wrap silently.'],
          commonMistakes: ['Calling Convert.ToInt32 or int.Parse on null/empty inputs expecting 0/false cleanly.', 'Performing (int) / (int) before casting to double.'],
          terminology: [
            { term: 'TryParse Pattern', definition: 'C# idiom returning bool while outputting parsed result via an out parameter.' },
            { term: 'checked Context', definition: 'Block catching integer arithmetic overflow as OverflowException instead of silent wraparound.' }
          ],
          code: 'string raw = "42";\nbool ok = int.TryParse(raw, out int parsed);\nConsole.WriteLine($"ok={ok} val={parsed}");',
          expectedOutput: 'ok=True val=42',
          lineByLine: [
            { line: 'int.TryParse(raw, out int parsed)', explanation: 'Parses inline declaring scoped variable `parsed` cleanly.' }
          ],
          exercise: {
            title: 'Fallback Safe Input Parser',
            question: 'Write int ParseOrDefault(string s, int fallback) using int.TryParse; test "99" and "bad" with fallback -1 -> print "99 -1".',
            requirements: ['Use int.TryParse'],
            starterCode: 'int ParseOrDefault(string s, int fallback) {\n  // Use int.TryParse\n  return fallback;\n}\nConsole.WriteLine($"{ParseOrDefault("99", -1)} {ParseOrDefault("bad", -1)}");',
            hint: 'return int.TryParse(s, out int val) ? val : fallback;',
            testCases: [{ input: '(none)', expectedOutput: '99 -1' }],
            solutionCode: 'int ParseOrDefault(string s, int fallback) {\n  return int.TryParse(s, out int val) ? val : fallback;\n}\nConsole.WriteLine($"{ParseOrDefault("99", -1)} {ParseOrDefault("bad", -1)}");',
            solutionExplanation: 'TryParse handles invalid strings gracefully without exception overhead.'
          },
          mcqs: [
            { q: 'Why prefer `int.TryParse(s, out int n)` over `int.Parse(s)` for user input?', opts: ['No exception overhead on bad input—returns false cleanly', 'Parses floats too', 'Works without out param', 'Slower'], ans: 0, exp: 'Avoid exceptions for expected invalid user input.' },
            { q: 'What does `obj as User` evaluate to if `obj` is NOT a User?', opts: ['Throws InvalidCastException', 'Returns null safely', 'Creates empty User', 'Crash'], ans: 1, exp: '`as` yields null on reference/nullable mismatches instead of throwing.' },
            { q: 'What value does `Convert.ToInt32(9.6)` return vs `(int)9.6`?', opts: ['Both return 9', 'Convert rounds (banker rounding -> 10); (int) truncates to 9', 'Both return 10', 'Error'], ans: 1, exp: 'Explicit cast truncates; Convert rounds to nearest even integer.' },
            { q: 'What does `checked { int x = int.MaxValue; x += 1; }` do?', opts: ['Wraps silently to MinValue', 'Throws OverflowException immediately', 'Clamps to MaxValue', 'Returns 0'], ans: 1, exp: 'checked prevents silent integer wraparound bugs.' },
            { q: 'Which variable scope does inline `out int val` inside `if (int.TryParse(s, out int val))` have?', opts: ['Only inside if branch', 'Enclosing method block scope (accessible after the if too!)', 'Global only', 'Inside TryParse'], ans: 1, exp: 'Inline out variables live in the enclosing block scope.' }
          ]
        },
        {
          id: 'cs-io-formatting',
          title: 'Console I/O, Format Specifiers & Null Input Guards',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Console.WriteLine / ReadLine', 'Nullable stdin string?', 'Currency & alignment specifiers', 'UTF-8 console output'],
          shortSummary: 'Read console input safely handling nullable EOF and format numbers, tables, and dates using C# interpolation specifiers.',
          whyImportant: 'Unhandled null returns from Console.ReadLine() crash automated piped scripts; format specifiers replace clunky manual padding.',
          realWorldUse: 'CLI dashboards, tabular terminal reports, and interactive setup wizards.',
          explanation: [
            '`Console.ReadLine()` returns `string?` (null when input stream ends). Guard with `?? ""` before calling `.Trim()`.',
            'String interpolation supports alignment (`{name,-10}`) and format codes (`{amount:C2}`, `{ratio:P1}`, `{id:D4}`).'
          ],
          howItWorks: 'Composite formatting evaluates format strings safely at compile/runtime without type mismatch crashes.',
          syntax: 'string? line = Console.ReadLine();\nConsole.WriteLine($"{id:D4} | {val:F2}");',
          keyRules: ['Always guard `Console.ReadLine()` nullability with `??` or `is null`.', 'Use `:D4`, `:F2`, `:P0` inline interpolation formatters for clean tabular columns.', 'Avoid manual string concatenation in output logging; prefer interpolation.'],
          commonMistakes: ['Calling `Console.ReadLine().Trim()` assuming stdin can never return null.', 'Using `:C` currency formatting in cross-region servers without invariant culture checks.'],
          terminology: [
            { term: 'Interpolation Alignment', definition: 'Syntax `{expr,-10}` left-aligning output within a fixed 10-character column.' },
            { term: 'Standard Numeric Formats', definition: 'Single-letter specifiers like D (decimal pad), F (fixed), N (thousands), P (percent).' }
          ],
          code: 'int id = 7;\ndouble pct = 0.85;\nConsole.WriteLine($"#{id:D3} Ready={(pct * 100):F0}%");',
          expectedOutput: '#007 Ready=85%',
          lineByLine: [
            { line: '#{id:D3}', explanation: 'Zero-pads 7 cleanly to 3 digits -> #007.' },
            { line: '{(pct * 100):F0}%', explanation: 'Formats 85.0 cleanly with zero fractional places.' }
          ],
          exercise: {
            title: 'Zero-Padded CLI Receipt Row',
            question: 'Format itemNum = 19 with D4 and total = 12.5m with F2 to print "ITEM-0019=$12.50".',
            requirements: ['Use interpolation specifiers :D4 and :F2'],
            starterCode: 'int itemNum = 19;\ndecimal total = 12.5m;\n// Print ITEM-0019=$12.50\n',
            hint: 'Console.WriteLine($"ITEM-{itemNum:D4}=${total:F2}");',
            testCases: [{ input: '(none)', expectedOutput: 'ITEM-0019=$12.50' }],
            solutionCode: 'int itemNum = 19;\ndecimal total = 12.5m;\nConsole.WriteLine($"ITEM-{itemNum:D4}=${total:F2}");',
            solutionExplanation: 'Format specifiers pad itemNum to 4 digits and total to 2 decimals.'
          },
          mcqs: [
            { q: 'Why does C# mark `Console.ReadLine()` with return type `string?`?', opts: ['Always throws on EOF', 'Returns null cleanly if standard input reaches EOF (e.g. piped file)', 'Async Task return', 'Returns integer ASCII'], ans: 1, exp: 'Nullability prevents uncaught NullReferenceException on empty pipes.' },
            { q: 'What does `$"{14:D5}"` output?', opts: ['14.00000', '00014', '14   ', '14%'], ans: 1, exp: 'D5 zero-pads integers to width 5.' },
            { q: 'What does `$"{name,-8}"` do inside interpolated strings?', opts: ['Truncates to 8', 'Left-aligns `name` in an 8-character padded field', 'Right-aligns', 'Negates value'], ans: 1, exp: 'Negative width aligns left; positive aligns right.' },
            { q: 'Why pass `CultureInfo.InvariantCulture` when parsing/formatting API numbers with `decimal.Parse`?', opts: ['Prevents `"12.5"` failing on European locales expecting `"12,5"` comma!', 'Faster CPU', 'Required on Linux', 'Converts to int'], ans: 0, exp: 'Locale decimal separators differ globally; always parse wire formats with InvariantCulture.' },
            { q: 'Which Console method reads a single keypress without pressing Enter?', opts: ['Console.ReadLine()', 'Console.ReadKey(intercept: true)', 'Console.Get()', 'Console.Scan()'], ans: 1, exp: 'ReadKey captures single keystrokes cleanly.' }
          ]
        },
        {
          id: 'cs-io-operators',
          title: 'Operators, Precedence & Null-Coalescing (?. / ?? / ??=)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Console.ReadLine & nullable string?', 'Null-conditional ?. and ??', 'Null-coalescing assign ??=', 'Interpolation format specifiers'],
          shortSummary: 'Eliminate NullReferenceExceptions effortlessly with C# null operators (`?.`, `??`, `??=`) and format strings.',
          whyImportant: 'Modern C# makes concise null-safe pipelines (`user?.Name?.Trim() ?? "Guest"`) idiomatic everywhere.',
          realWorldUse: 'Safe DTO extraction, fallback environment config, and clean console prompts.',
          explanation: [
            '`Console.ReadLine()` returns `string?` (nullable if stdin EOF occurs). Combine `?.` (short-circuits to null instead of throwing if left is null) with `??` (provides fallback if null).',
            '`x ??= defaultVal;` assigns ONLY when `x` is currently null!'
          ],
          howItWorks: 'Format interpolation supports inline alignment and numeric formatters like `$"{price:F2}"` or `$"{pct:P0}"`.',
          syntax: 'string name = raw?.Trim() ?? "Anonymous";\ncache ??= LoadDefault();\nConsole.WriteLine($"{price:F2}");',
          keyRules: ['Use `?.` paired with `??` for concise null-safe property chains.', 'Use `??=` for lazy default initialization.', 'Guard Console.ReadLine() nullability before calling .Trim().'],
          commonMistakes: ['Writing raw.Trim() without null-checking Console.ReadLine().', 'Using `?.` alone inside numeric math without a `?? fallback` (yields int?).'],
          terminology: [
            { term: 'Null-Conditional (?.)', definition: 'Evaluates member access if non-null, otherwise short-circuits to null.' },
            { term: 'Null-Coalescing (??)', definition: 'Returns left operand if non-null, otherwise evaluates right fallback.' }
          ],
          code: 'string? input = null;\nstring display = input?.Trim() ?? "Guest";\ninput ??= "Member";\nConsole.WriteLine($"{display} -> {input}");',
          expectedOutput: 'Guest -> Member',
          lineByLine: [
            { line: 'input?.Trim() ?? "Guest"', explanation: '?. prevents NullReferenceException; ?? defaults to "Guest".' },
            { line: 'input ??= "Member";', explanation: 'Assigns "Member" because input was null.' }
          ],
          exercise: {
            title: 'Safe Nickname Resolver',
            question: 'Write string Label(string? nick) returning nick?.Trim() ?? "Guest"; test null and " Ada " printing "Guest | Ada".',
            requirements: ['Use ?. and ?? operators'],
            starterCode: 'string Label(string? nick) {\n  // Null-safe trim + fallback\n  return "";\n}\nConsole.WriteLine($"{Label(null)} | {Label(" Ada ")}");',
            hint: 'return nick?.Trim() ?? "Guest";',
            testCases: [{ input: '(none)', expectedOutput: 'Guest | Ada' }],
            solutionCode: 'string Label(string? nick) {\n  return nick?.Trim() ?? "Guest";\n}\nConsole.WriteLine($"{Label(null)} | {Label(" Ada ")}");',
            solutionExplanation: 'Combines null-safe method invocation with concise fallback.'
          },
          mcqs: [
            { q: 'What does `list ??= new List<int>();` do if `list` already holds [1, 2]?', opts: ['Replaces it with an empty list', 'Leaves `list` unchanged without evaluating right side', 'Throws error', 'Appends null'], ans: 1, exp: '??= only assigns when the left side is null.' },
            { q: 'What type does `int? len = name?.Length;` have when `name` is `string?`?', opts: ['int', 'int? (Nullable<int>)', 'string', 'bool'], ans: 1, exp: 'Null-conditional turns value-type member access into Nullable<T>.' },
            { q: 'What does `$"{42:D4}"` format in C# string interpolation?', opts: ['42.0000', '0042', '42%', '0x42'], ans: 1, exp: 'D4 zero-pads integers to 4 digits.' },
            { q: 'Which operator short-circuits boolean AND evaluation in C#?', opts: ['&', '&&', '|', '^'], ans: 1, exp: '&& stops immediately if left-hand operand is false.' },
            { q: 'Why does `Console.ReadLine()` have return type `string?` in nullable-enabled .NET?', opts: ['EOF or closed stdin returns null', 'Always returns empty', 'Throws if empty', 'Async return'], ans: 0, exp: 'Redirected empty pipes yield null at EOF.' }
          ]
        },
        {
          id: 'cs-strings',
          title: 'Strings, StringBuilder, Raw Literals & String Methods',
          chapterTitle: 'Chapter 2: Strings & Control Flow',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['String immutability', 'StringBuilder loops', 'StringComparison.OrdinalIgnoreCase', 'C# 11 raw """ literals'],
          shortSummary: 'Handle immutable C# strings safely, build large strings efficiently with StringBuilder, and use OrdinalIgnoreCase.',
          whyImportant: 'Calling `+=` on strings inside 50k-iteration loops creates O(n^2) GC allocations; StringBuilder makes it O(n).',
          realWorldUse: 'Generating HTML/CSV reports, case-insensitive API auth checks, and multi-line JSON/SQL strings.',
          explanation: [
            'Strings in C# are immutable UTF-16 objects. Repeated concatenation inside loops allocates fresh copies every step—always use `System.Text.StringBuilder` inside loops.',
            'Always compare identifiers/emails with `StringComparison.OrdinalIgnoreCase` rather than `.ToLower() ==` which allocates temporary strings and obeys Turkish-I locale traps!'
          ],
          howItWorks: 'C# 11 raw string literals `"""..."""` embed quotes cleanly without escaping.',
          syntax: 'bool same = string.Equals(a, b, StringComparison.OrdinalIgnoreCase);\nvar sb = new System.Text.StringBuilder();',
          keyRules: ['Use StringBuilder instead of += when building strings in loops.', 'Use StringComparison.Ordinal / OrdinalIgnoreCase for case-insensitive technical checks.', 'Remember string.Trim(), Split(), Replace(), and Contains() return new strings rather than mutating in place.'],
          commonMistakes: ['Writing s.Trim(); ignoring its return value (s stays untouched because strings are immutable!).', 'Using ToLower() == in loops instead of StringComparison.OrdinalIgnoreCase.'],
          terminology: [
            { term: 'Turkish-I Problem', definition: 'Locale-dependent ToLower()/ToUpper() mismatches on \'I\' vs \'i\' cleanly avoided by OrdinalIgnoreCase.' },
            { term: 'Raw String Literal (""")', definition: 'C# 11 multi-line literal ignoring escape sequences cleanly.' }
          ],
          code: 'using System.Text;\nvar sb = new StringBuilder();\nfor (int i = 1; i <= 3; i++) sb.Append(i);\nbool match = "Admin".Equals("admin", StringComparison.OrdinalIgnoreCase);\nConsole.WriteLine($"{sb} match={match}");',
          expectedOutput: '123 match=True',
          lineByLine: [
            { line: 'var sb = new StringBuilder();', explanation: 'Mutable buffer avoiding O(n^2) string allocations.' },
            { line: 'StringComparison.OrdinalIgnoreCase', explanation: 'Zero-allocation locale-safe comparison.' }
          ],
          exercise: {
            title: 'Loop Builder & Trim Pipeline',
            question: 'Trim "  codepulse  ", join it 2 times with "-" using StringBuilder or string.Join -> "codepulse-codepulse".',
            requirements: ['Use Trim() assigning return value', 'Avoid leaving extra trailing dash'],
            starterCode: 'string raw = "  codepulse  ";\n// Clean and repeat with -\n',
            hint: 'string clean = raw.Trim(); Console.WriteLine($"{clean}-{clean}");',
            testCases: [{ input: '(none)', expectedOutput: 'codepulse-codepulse' }],
            solutionCode: 'string clean = "  codepulse  ".Trim();\nConsole.WriteLine($"{clean}-{clean}");',
            solutionExplanation: 'Captures new trimmed string cleanly and avoids trailing separator.'
          },
          mcqs: [
            { q: 'Why does `text.Replace("a", "b");` followed by printing `text` still show `"a"`?', opts: ['Bug in .NET', 'Strings are immutable; Replace returns a NEW string without modifying `text`', 'Case sensitive only', 'Only works in loops'], ans: 1, exp: 'Assign back `text = text.Replace(...);` cleanly.' },
            { q: 'Which class prevents O(n^2) heap allocations when concatenating inside a loop?', opts: ['StringJoiner', 'System.Text.StringBuilder', 'StringBuffer', 'StringWriter only'], ans: 1, exp: 'StringBuilder appends into an internal char buffer in amortized O(1).' },
            { q: 'Why prefer `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)` over `a.ToLower() == b.ToLower()`?', opts: ['Allocates zero temporary strings and avoids culture-specific casing bugs', 'Supports regex', 'Shorter code', 'Works for ints'], ans: 0, exp: 'Ordinal comparison compares code units directly with zero allocations.' },
            { q: 'Which delimiter wraps C# 11 raw string literals allowing unescaped quotes inside?', opts: ['Backticks ``', 'Triple quotes """..."""', 'Single quotes \'\'\'', '@"" only'], ans: 1, exp: 'Raw literals use at least 3 double quotes.' },
            { q: 'What does `"a,,b".Split(\',\', StringSplitOptions.RemoveEmptyEntries).Length` return?', opts: ['3', '2', '1', '0'], ans: 1, exp: 'RemoveEmptyEntries strips empty slices cleanly.' }
          ]
        },
        {
          id: 'cs-pattern-matching',
          title: 'Conditionals, Switch Expressions & Pattern Matching',
          chapterTitle: 'Chapter 2: Strings & Control Flow',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['if / else guards', 'Switch expression (=>)', 'Relational & logical patterns', 'Exhaustiveness checks'],
          shortSummary: 'Replace verbose switch blocks with concise exhaustive C# switch expressions, relational (`>= 90`), and type patterns.',
          whyImportant: 'Modern C# switch expressions eliminate missed `break;` bugs completely and warn at compile time if a case is omitted.',
          realWorldUse: 'Pricing rules, HTTP status mapping, AST evaluation, and state transitions.',
          explanation: [
            'Classic C# switch statements disallow implicit fall-through between non-empty cases (`break;` is mandatory).',
            'Even better: C# 8+ switch expressions (`var label = score switch { >= 90 => "A", >= 80 => "B", _ => "C" };`) evaluate directly to a value cleanly.'
          ],
          howItWorks: 'Relational patterns (`and`, `or`, `not`, `>=`) combine inside switch arms seamlessly.',
          syntax: 'string tier = age switch\n{\n  < 13 => "Child",\n  >= 13 and < 20 => "Teen",\n  _ => "Adult"\n};',
          keyRules: ['Switch expressions have no break statements—arms terminate with commas and `_` catch-all.', 'Handle every case or include `_` discard arm so compiler guarantees exhaustiveness.', 'Keep pattern matching expressions crisp and side-effect free.'],
          commonMistakes: ['Writing `default:` inside a switch expression instead of discard `_ =>`.', 'Putting switch arms in unreachable broad-before-specific order (compiler rejects unreachable patterns!).'],
          terminology: [
            { term: 'Switch Expression', definition: 'Expression returning a computed value using `val switch { pattern => result }`.' },
            { term: 'Discard (_)', definition: 'Wildcard catch-all arm matching any remaining cases in switch expressions.' }
          ],
          code: 'int score = 88;\nstring grade = score switch\n{\n  >= 90 => "A",\n  >= 80 => "B",\n  >= 70 => "C",\n  _ => "D"\n};\nConsole.WriteLine($"Grade={grade}");',
          expectedOutput: 'Grade=B',
          lineByLine: [
            { line: 'score switch { ... }', explanation: 'Tests patterns top-to-bottom cleanly returning matching grade.' },
            { line: '_ => "D"', explanation: 'Exhaustive discard fallback.' }
          ],
          exercise: {
            title: 'HTTP Status Switch Expression',
            question: 'Use a switch expression on int code = 404 mapping 200..299 => "Success", 404 => "Missing", _ => "Error" -> print "Missing".',
            requirements: ['Use C# switch expression with relational range 200..299 (or >= 200 and <= 299) and _'],
            starterCode: 'int code = 404;\n// Write switch expression\n',
            hint: 'string res = code switch { >= 200 and <= 299 => "Success", 404 => "Missing", _ => "Error" };',
            testCases: [{ input: '(none)', expectedOutput: 'Missing' }],
            solutionCode: 'int code = 404;\nstring res = code switch\n{\n  >= 200 and <= 299 => "Success",\n  404 => "Missing",\n  _ => "Error"\n};\nConsole.WriteLine(res);',
            solutionExplanation: 'Relational and logical patterns replace noisy nested if-else blocks cleanly.'
          },
          mcqs: [
            { q: 'Which wildcard symbol replaces `default:` inside a C# switch expression?', opts: ['*', 'else', '_', 'any'], ans: 2, exp: 'The underscore discard `_ => ...` acts as the catch-all arm.' },
            { q: 'Unlike C/C++, what happens in a classic C# switch statement if a non-empty case omits `break` or `return`?', opts: ['Falls through automatically', 'Compile error CS0163: Control cannot fall through from one case label', 'Runs default', 'Runtime error'], ans: 1, exp: 'C# forbids implicit non-empty fall-through even in classic switch blocks.' },
            { q: 'What logical combinators work directly inside C# 9+ relational patterns?', opts: ['&& and ||', 'and, or, not', '& and |', '&&&'], ans: 1, exp: 'Pattern combinators read cleanly as English: `>= 10 and <= 20`.' },
            { q: 'What happens if `_ =>` appears as the FIRST arm in a switch expression?', opts: ['Lowest priority', 'Compile error because all arms below it become unreachable', 'Runs last', 'Ignored'], ans: 1, exp: 'Arms are checked top-to-bottom and Roslyn rejects dead arms.' },
            { q: 'Can switch expressions match object runtime types + extract typed variables (`case Customer c:`)?', opts: ['No', 'Yes, type pattern matching `Customer c => ...`', 'Only primitives', 'Only strings'], ans: 1, exp: 'Type and property patterns (`{ Active: true }`) work seamlessly.' }
          ]
        },
        {
          id: 'cs-loops',
          title: 'Loops (for, foreach, while, do-while, break, continue)',
          chapterTitle: 'Chapter 2: Strings & Control Flow',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Indexed for', 'foreach enumerable safety', 'while & do-while', 'Collection modification guard'],
          shortSummary: 'Iterate indexed ranges and IEnumerable sequences cleanly while understanding foreach read-only enumeration guarantees.',
          whyImportant: 'Calling list.Remove() inside `foreach` immediately throws InvalidOperationException—understanding why avoids production crashes.',
          realWorldUse: 'Batch queue processing, grid scans, and safe list filtering.',
          explanation: [
            'Use `foreach (var item in items)` for clean iteration over any `IEnumerable<T>` (List, array, Dictionary, Queue).',
            'Never add or remove items in the underlying List while `foreach` iterates—use reverse `for (int i = list.Count - 1; i >= 0; i--)` or `list.RemoveAll(pred)`!'
          ],
          howItWorks: 'foreach compiles down to calling `GetEnumerator()`, `MoveNext()`, and `Current`.',
          syntax: 'foreach (var n in nums) { sum += n; }\nnums.RemoveAll(x => x < 0);',
          keyRules: ['Prefer foreach when you do not need indices.', 'Use RemoveAll() or backward indexed for-loop when removing elements from a List.', 'Remember `break` exits only the innermost loop.'],
          commonMistakes: ['Removing elements from a List<T> inside a `foreach` loop (throws InvalidOperationException: Collection was modified!).', 'Off-by-one loop bounds `<= list.Count`.'],
          terminology: [
            { term: 'IEnumerator<T>', definition: 'Cursor object managing MoveNext() and Current during foreach loops.' },
            { term: 'Collection Modification Guard', definition: 'Runtime version check throwing if a list changes mid-enumeration.' }
          ],
          code: 'var nums = new List<int> { 10, -2, 20, -5 };\nnums.RemoveAll(n => n < 0);\nint sum = 0;\nforeach (int n in nums) sum += n;\nConsole.WriteLine($"sum={sum}");',
          expectedOutput: 'sum=30',
          lineByLine: [
            { line: 'nums.RemoveAll(n => n < 0);', explanation: 'Removes matching negatives safely in O(n) without invalidating enumerators.' },
            { line: 'foreach (int n in nums)', explanation: 'Iterates remaining elements cleanly.' }
          ],
          exercise: {
            title: 'FizzSum Even Loop',
            question: 'Sum even integers from 1 to 10 inclusive using a for loop and print "30".',
            requirements: ['Use for loop summing evens'],
            starterCode: 'int total = 0;\n// Sum even numbers 1..10\nConsole.WriteLine(total);',
            hint: 'for (int i = 2; i <= 10; i += 2) total += i;',
            testCases: [{ input: '(none)', expectedOutput: '30' }],
            solutionCode: 'int total = 0;\nfor (int i = 2; i <= 10; i += 2) total += i;\nConsole.WriteLine(total);',
            solutionExplanation: '2 + 4 + 6 + 8 + 10 equals 30 cleanly.'
          },
          mcqs: [
            { q: 'What exception does `foreach (var x in list) { if (x < 0) list.Remove(x); }` throw?', opts: ['IndexOutOfRangeException', 'InvalidOperationException (Collection was modified)', 'NullReferenceException', 'No exception'], ans: 1, exp: 'List<T> tracks an internal version counter checked by foreach.' },
            { q: 'What is the cleanest built-in List<T> method to delete all matching elements safely?', opts: ['list.RemoveAll(pred)', 'foreach remove', 'list.Clear()', 'list.Skip()'], ans: 0, exp: 'RemoveAll shifts elements in-place in O(n).' },
            { q: 'How many times does `do { x++; } while (false);` run?', opts: ['0', '1', 'Infinite', 'Compile error'], ans: 1, exp: 'do-while evaluates its condition after the first pass.' },
            { q: 'Which loop construct lets you access the element index AND step backwards cleanly?', opts: ['foreach', 'for (int i = arr.Length - 1; i >= 0; i--)', 'while (true)', 'switch'], ans: 1, exp: 'Indexed for loops control direction and stride.' },
            { q: 'What does `continue;` do inside a foreach loop?', opts: ['Exits loop', 'Advances immediately to MoveNext() for the next element', 'Restarts from index 0', 'Throws error'], ans: 1, exp: 'Skips remaining statements in the current iteration cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'cs-m2-core',
      title: 'Module 2: Methods, Collections & Functional C#',
      description: 'Methods, ref/out/in params, arrays & Lists, tuples/HashSets, Dictionaries, recursion, and local functions.',
      topics: [
        {
          id: 'cs-methods-params',
          title: 'Methods, Optional/Named Args, ref/out/in & Local Functions',
          chapterTitle: 'Chapter 3: Methods & Collections',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Expression-bodied => methods', 'Named & optional params', 'ref / out / in modifiers', 'Local functions'],
          shortSummary: 'Write self-documenting C# calls with named/optional arguments, ref/out/in parameter modifiers, and local helpers.',
          whyImportant: 'Named arguments prevent mixing up boolean flags like CreateUser(true, false, true).',
          realWorldUse: 'Builder configs, TryParse out-parameters, and clean helper scoping.',
          explanation: [
            'Short single-expression methods use arrow syntax `int Sq(int x) => x * x;`.',
            'Parameters default to pass-by-value unless marked `ref` (bidirectional reference, must be assigned before call), `out` (callee MUST assign before return), or `in` (read-only struct reference).'
          ],
          howItWorks: 'Named calls (`Configure(retries: 3, timeoutMs: 500)`) pass args cleanly regardless of parameter order.',
          syntax: 'int Clamp(int v, int lo = 0, int hi = 100) => v < lo ? lo : (v > hi ? hi : v);',
          keyRules: ['Mark out parameters when returning secondary parse/status outputs cleanly.', 'Use named arguments at call sites with ambiguous bool/int flags.', 'Put optional parameters at the end of parameter lists.'],
          commonMistakes: ['Returning from a method without assigning every `out` parameter on all code paths (compile error).', 'Passing large readonly structs by value in hot loops without `in`.'],
          terminology: [
            { term: 'Expression-Bodied Member', definition: 'Single-line `=>` method/property implementation avoiding `{ return ...; }` noise.' },
            { term: 'out Parameter', definition: 'Argument guaranteed to be initialized by the callee before returning.' }
          ],
          code: 'int Compute(int a, int b = 2, int scale = 1) => (a + b) * scale;\nConsole.WriteLine(Compute(5, scale: 10));',
          expectedOutput: '70',
          lineByLine: [
            { line: 'int Compute(int a, int b = 2, int scale = 1)', explanation: 'Optional trailing params default cleanly.' },
            { line: 'Compute(5, scale: 10)', explanation: 'Overrides scale by name while keeping default b = 2 -> (5+2)*10 = 70.' }
          ],
          exercise: {
            title: 'TryDivide with out Parameter',
            question: 'Write bool TryDiv(int a, int b, out int q) setting q=0 & returning false if b==0, else setting q=a/b & returning true; test (15, 3) -> "True:5".',
            requirements: ['Assign q on BOTH false and true branches'],
            starterCode: 'bool TryDiv(int a, int b, out int q) {\n  // Guard b==0 and divide\n  q = 0;\n  return false;\n}\nConsole.WriteLine(TryDiv(15, 3, out int ans) + ":" + ans);',
            hint: 'if (b == 0) { q = 0; return false; } q = a / b; return true;',
            testCases: [{ input: '(none)', expectedOutput: 'True:5' }],
            solutionCode: 'bool TryDiv(int a, int b, out int q) {\n  if (b == 0) { q = 0; return false; }\n  q = a / b;\n  return true;\n}\nConsole.WriteLine(TryDiv(15, 3, out int ans) + ":" + ans);',
            solutionExplanation: 'Every code path assigns out variable q cleanly before return.'
          },
          mcqs: [
            { q: 'What MUST a method guarantee for an `out int result` parameter before returning?', opts: ['Nothing', 'Assign a value to `result` on every return path', 'Caller must assign it first', 'Make it static'], ans: 1, exp: 'C# enforces definite assignment of `out` parameters inside the callee.' },
            { q: 'How does `ref int x` differ from `out int x` at the call site?', opts: ['No difference', 'ref requires caller variable to be initialized BEFORE calling; out does not', 'out allows null only', 'ref is read-only'], ans: 1, exp: 'ref passes an already-initialized variable for reading/writing.' },
            { q: 'Which parameter modifier passes a large struct by read-only reference?', opts: ['ref', 'out', 'in', 'params'], ans: 2, exp: '`in` avoids copying structs while preventing callee mutation.' },
            { q: 'What does `params int[] nums` allow callers to pass?', opts: ['Single array only', 'Zero or more comma-separated int arguments (`Sum(1, 2, 3)`)', 'Only tuples', 'Lists only'], ans: 1, exp: 'params packs variadic arguments automatically into an array (or C# 13 Span!).' },
            { q: 'Where can a C# local function live?', opts: ['Namespace root only', 'Inside another method/constructor/property accessor', 'Inside interfaces only', 'Inside enums'], ans: 1, exp: 'Local functions keep single-method helpers tightly encapsulated.' }
          ]
        },
        {
          id: 'cs-arrays-lists',
          title: 'Arrays, List<T>, Slices (^1, ..) & Collection Expressions',
          chapterTitle: 'Chapter 3: Methods & Collections',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['T[] fixed arrays vs List<T>', 'Index from end ^1 & range 1..3', 'C# 12 [1, 2, 3] collection expr', 'Capacity preallocation'],
          shortSummary: 'Work with fixed arrays, dynamic List<T>, Python-like end indices (^1) / ranges (1..3), and C# 12 [1, 2, 3] syntax.',
          whyImportant: 'C# 8 range operators and C# 12 collection expressions make array/list code concise and expressive.',
          realWorldUse: 'Paginating results, sliding slices, and dynamic buffers.',
          explanation: [
            'Use fixed arrays `T[]` when size is fixed and `List<T>` when elements are dynamically added/removed. Pre-size `new List<int>(cap)` when count is known.',
            'Index from end with `arr[^1]` (last element!) and slice arrays with `arr[1..4]` (indices 1, 2, 3). C# 12 allows `[..a, ..b]` spread syntax!'
          ],
          howItWorks: '^1 equals `Length - 1`; range `start..end` is inclusive of start and exclusive of end.',
          syntax: 'List<int> items = [10, 20, 30, 40];\nint last = items[^1];\nint[] mid = items.ToArray()[1..3];',
          keyRules: ['Notice `.Length` is on arrays (`int[]`) while `.Count` is on `List<T>`.', 'Use `arr[^1]` instead of `arr[arr.Length - 1]`.', 'Remember range slicing `arr[a..b]` creates a sub-array copy on `T[]` (or zero-copy slice on `Span<T>`!).'],
          commonMistakes: ['Writing `list.Length` instead of `list.Count`.', 'Accessing `arr[^0]` (points one PAST end -> IndexOutOfRangeException!).'],
          terminology: [
            { term: 'Hat Operator (^)', definition: 'C# 8 index-from-end operator where ^1 is the last item.' },
            { term: 'Collection Expression', definition: 'C# 12 concise `[1, 2, 3]` / `[..first, ..second]` literal syntax.' }
          ],
          code: 'int[] nums = [5, 10, 15, 20];\nint last = nums[^1];\nint[] middle = nums[1..3];\nConsole.WriteLine($"last={last} mid={string.Join(",", middle)}");',
          expectedOutput: 'last=20 mid=10,15',
          lineByLine: [
            { line: 'nums[^1]', explanation: 'Reads last element (20) cleanly.' },
            { line: 'nums[1..3]', explanation: 'Slices indices 1 and 2 -> [10, 15].' }
          ],
          exercise: {
            title: 'Dynamic List Filter & Last Check',
            question: 'Create var list = new List<int> { 4, 8, 12 }; add 16, sort descending or reverse, and print first and last (`list[0]` and `list[^1]`) -> "16 4".',
            requirements: ['Use List<int> Add and Reverse', 'Use ^1 index operator'],
            starterCode: 'var list = new List<int> { 4, 8, 12 };\n// Add 16, reverse, print first and ^1\n',
            hint: 'list.Add(16); list.Reverse(); Console.WriteLine($"{list[0]} {list[^1]}");',
            testCases: [{ input: '(none)', expectedOutput: '16 4' }],
            solutionCode: 'var list = new List<int> { 4, 8, 12 };\nlist.Add(16);\nlist.Reverse();\nConsole.WriteLine($"{list[0]} {list[^1]}");',
            solutionExplanation: 'After reversing [4,8,12,16], index 0 is 16 and ^1 is 4.'
          },
          mcqs: [
            { q: 'What element does `arr[^1]` access on a non-empty array?', opts: ['Index 1', 'The last element (arr[arr.Length - 1])', 'Throws exception', 'One past the end'], ans: 1, exp: '^1 counts 1 back from the end.' },
            { q: 'Which property returns element count on `List<T>` vs `T[]`?', opts: ['Length / Count', 'Count / Length', 'Size / Length', 'Both Count'], ans: 1, exp: 'Lists expose .Count; arrays expose .Length.' },
            { q: 'Which elements does `arr[1..4]` include?', opts: ['Indices 1, 2, 3, 4', 'Indices 1, 2, 3 (start inclusive, end exclusive)', 'Indices 0..4', 'Only 1 and 4'], ans: 1, exp: 'End index in range operator .. is exclusive.' },
            { q: 'What happens if you access `arr[^0]` on an array?', opts: ['First element', 'Throws IndexOutOfRangeException (^0 == arr.Length)', 'Last element', 'Returns 0'], ans: 1, exp: '^0 equals arr.Length, which is past the last valid index.' },
            { q: 'Which C# 12 syntax spreads two lists into one concise literal?', opts: ['[...a, ...b]', '[..a, ..b]', 'concat(a, b)', 'List(a + b)'], ans: 1, exp: 'C# 12 collection expressions use two-dot `..` spread.' }
          ]
        },
        {
          id: 'cs-sets-tuples',
          title: 'HashSet<T>, Named ValueTuples & Deconstruction',
          chapterTitle: 'Chapter 3: Methods & Collections',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['HashSet<T> O(1) lookup', 'Set math Union/Intersect', 'Named ValueTuples (int Min, int Max)', 'Deconstruction'],
          shortSummary: 'Return lightweight multi-value named tuples cleanly and perform O(1) deduplication with HashSet<T>.',
          whyImportant: 'ValueTuples are stack value types (zero heap allocation!) letting functions return `(bool ok, int id)` cleanly without custom wrapper classes.',
          realWorldUse: 'Deduplicating user tags, computing set diffs, and returning min/max pairs.',
          explanation: [
            '`HashSet<T>` stores unique elements with O(1) `.Add()`, `.Contains()`, and mathematical set operations (`IntersectWith`, `UnionWith`). Pass `StringComparer.OrdinalIgnoreCase` to make string sets case-insensitive!',
            'Named `ValueTuple` returns (`(int min, int max) Bounds(...)`) unpack directly via `var (lo, hi) = Bounds(data);`.'
          ],
          howItWorks: 'ValueTuple is a mutable struct (`System.ValueTuple`), unlike legacy heap `System.Tuple`.',
          syntax: 'var tags = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "C#", "c#" };\nvar (min, max) = (1, 99);',
          keyRules: ['Pass StringComparer.OrdinalIgnoreCase to HashSet<string> when deduplicating case-insensitively.', 'Use named ValueTuple fields (Min: 1, Max: 9) instead of generic Item1/Item2.', 'Limit ValueTuples to <= 3 fields; graduate larger shapes to `record` types.'],
          commonMistakes: ['Using `HashSet<string>` with default case sensitivity when treating "API" and "api" as the same tag.', 'Relying on legacy Tuple.Create() heap objects instead of `(a, b)` ValueTuples.'],
          terminology: [
            { term: 'ValueTuple', definition: 'Lightweight stack-allocated named multi-value tuple `(int A, int B)`.' },
            { term: 'StringComparer', definition: 'Built-in comparer customizing equality/hashing inside HashSet and Dictionary.' }
          ],
          code: 'var seen = new HashSet<string>(StringComparer.OrdinalIgnoreCase) { "SQL", "sql", "Go" };\n(int Min, int Max) pair = (10, 50);\nConsole.WriteLine($"uniq={seen.Count} range={pair.Min}-{pair.Max}");',
          expectedOutput: 'uniq=2 range=10-50',
          lineByLine: [
            { line: 'new HashSet<string>(StringComparer.OrdinalIgnoreCase)', explanation: 'Treats "SQL" and "sql" as duplicates cleanly -> count 2.' },
            { line: '(int Min, int Max) pair = (10, 50);', explanation: 'Named tuple fields read clearly as pair.Min / pair.Max.' }
          ],
          exercise: {
            title: 'Case-Insensitive Unique Tag Counter',
            question: 'Insert {"dev", "DEV", "ops", "Dev"} into HashSet<string>(StringComparer.OrdinalIgnoreCase) and print unique count -> "2".',
            requirements: ['Use HashSet<string> with StringComparer.OrdinalIgnoreCase'],
            starterCode: 'string[] tags = ["dev", "DEV", "ops", "Dev"];\n// Count unique ignoring case\n',
            hint: 'var set = new HashSet<string>(tags, StringComparer.OrdinalIgnoreCase); Console.WriteLine(set.Count);',
            testCases: [{ input: '(none)', expectedOutput: '2' }],
            solutionCode: 'string[] tags = ["dev", "DEV", "ops", "Dev"];\nvar set = new HashSet<string>(tags, StringComparer.OrdinalIgnoreCase);\nConsole.WriteLine(set.Count);',
            solutionExplanation: 'Case-insensitive comparer collapses dev/DEV/Dev into one entry.'
          },
          mcqs: [
            { q: 'How do you configure a `HashSet<string>` to treat `"API"` and `"api"` as the same element?', opts: ['Call set.ToLower()', 'Pass StringComparer.OrdinalIgnoreCase to constructor', 'Sort set first', 'Impossible in C#'], ans: 1, exp: 'Custom IEqualityComparer controls both GetHashCode and Equals.' },
            { q: 'Does returning `(int Min, int Max)` ValueTuple from a method allocate heap memory?', opts: ['Yes, boxed object', 'No—ValueTuple is a struct passed cleanly on stack/registers', 'Only on Linux', 'Depends on GC'], ans: 1, exp: 'C# 7 ValueTuples avoid heap allocation.' },
            { q: 'What does `hashSet.Add("Go")` return if `"Go"` is ALREADY inside the HashSet?', opts: ['Throws ArgumentException', 'Returns false cleanly without modifying set', 'Overwrites old value', 'Returns null'], ans: 1, exp: 'Add returns true if newly inserted, false if already present.' },
            { q: 'What is the time complexity of `hashSet.Contains(item)` on average?', opts: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'], ans: 2, exp: 'Hash-bucket lookup runs in average constant time.' },
            { q: 'Can you deconstruct a ValueTuple discarding unwanted fields?', opts: ['No', 'Yes, e.g. `var (first, _) = GetPair();`', 'Only with ref', 'Only structs'], ans: 1, exp: 'The `_` discard skips unused tuple elements cleanly.' }
          ]
        },
        {
          id: 'cs-dictionaries',
          title: 'Dictionary<K, V>, TryGetValue & ConcurrentDictionary',
          chapterTitle: 'Chapter 3: Methods & Collections',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Dictionary<K, V> indexer exception', 'TryGetValue O(1) single lookup', 'GetValueOrDefault', 'SortedDictionary'],
          shortSummary: 'Perform O(1) key-value lookups safely via TryGetValue without KeyNotFoundException crashes.',
          whyImportant: 'Calling `dict[missing]` throws KeyNotFoundException in C# (unlike JS undefined!)—TryGetValue avoids exceptions and skips double hashing.',
          realWorldUse: 'In-memory caches, frequency counters, and HTTP header lookups.',
          explanation: [
            'Dictionary indexing (`dict["missing"]`) throws `KeyNotFoundException` if key is missing! And checking `if (dict.ContainsKey(k)) return dict[k];` hashes the key TWICE.',
            'Always use `if (dict.TryGetValue(key, out var val))` or `dict.GetValueOrDefault(key, 0)` for single-hash O(1) safety.'
          ],
          howItWorks: 'TryAdd(k, v) inserts only if key does not yet exist without throwing ArgumentException.',
          syntax: 'int count = freq.GetValueOrDefault(word, 0);\nfreq[word] = count + 1;',
          keyRules: ['Use TryGetValue or GetValueOrDefault rather than ContainsKey + dict[key].', 'Use TryAdd instead of .Add() if duplicate keys shouldn\'t crash.', 'Use ConcurrentDictionary<K,V> when threads read/write concurrently!'],
          commonMistakes: ['Accessing `dict[k]` before verifying key presence (throws KeyNotFoundException).', 'Mutating a regular Dictionary<K,V> from multiple threads simultaneously (corrupts internal buckets!).'],
          terminology: [
            { term: 'TryGetValue', definition: 'Single-lookup Dictionary method returning bool while outputting matched value cleanly.' },
            { term: 'Double Hashing Anti-Pattern', definition: 'Calling ContainsKey(k) immediately followed by dict[k], computing hash buckets twice.' }
          ],
          code: 'var counts = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);\nforeach (var k in new[] { "cs", "go", "CS" }) {\n  counts[k] = counts.GetValueOrDefault(k, 0) + 1;\n}\nConsole.WriteLine($"cs={counts["cs"]}");',
          expectedOutput: 'cs=2',
          lineByLine: [
            { line: 'counts.GetValueOrDefault(k, 0) + 1', explanation: 'Fetches existing count or 0 in one lookup and updates entry.' },
            { line: 'counts["cs"]', explanation: 'Prints 2 because OrdinalIgnoreCase unified "cs" and "CS".' }
          ],
          exercise: {
            title: 'Two-Sum Index Dictionary Lookup',
            question: 'Use Dictionary<int, int> seen to find indices in [2, 7, 11, 15] summing to 9 via TryGetValue and print "0,1".',
            requirements: ['Use TryGetValue in O(n) single pass'],
            starterCode: 'int[] nums = [2, 7, 11, 15];\nint target = 9;\n// Find indices using Dictionary<int,int> TryGetValue\n',
            hint: 'if (seen.TryGetValue(target - nums[i], out int j)) { Console.WriteLine($"{j},{i}"); break; }',
            testCases: [{ input: '(none)', expectedOutput: '0,1' }],
            solutionCode: 'int[] nums = [2, 7, 11, 15];\nint target = 9;\nvar seen = new Dictionary<int, int>();\nfor (int i = 0; i < nums.Length; i++) {\n  if (seen.TryGetValue(target - nums[i], out int j)) {\n    Console.WriteLine($"{j},{i}");\n    break;\n  }\n  seen[nums[i]] = i;\n}',
            solutionExplanation: 'TryGetValue performs single-hash lookup in O(1) without KeyNotFoundException.'
          },
          mcqs: [
            { q: 'What happens in C# when you access `dict["unknown"]` on a `Dictionary<string, int>`?', opts: ['Returns 0', 'Returns null', 'Throws KeyNotFoundException', 'Inserts 0'], ans: 2, exp: 'Dictionary throws KeyNotFoundException on missing indexer keys.' },
            { q: 'Why does `if (dict.TryGetValue(k, out var v))` beat `if (dict.ContainsKey(k)) v = dict[k];`?', opts: ['Shorter memory', 'Computes the key hash and bucket search ONCE instead of twice', 'Thread safe', 'Sorts keys'], ans: 1, exp: 'Single bucket lookup avoids redundant hashing.' },
            { q: 'Which method avoids throwing ArgumentException when a key might already exist during insertion?', opts: ['dict.Add(k, v)', 'dict.TryAdd(k, v)', 'dict.Insert(k, v)', 'dict.Put(k, v)'], ans: 1, exp: 'TryAdd returns bool cleanly without throwing on duplicate keys.' },
            { q: 'Which thread-safe dictionary handles multi-threaded web caching safely without global locks?', opts: ['Dictionary<K,V>', 'ConcurrentDictionary<K,V>', 'SortedDictionary<K,V>', 'Hashtable'], ans: 1, exp: 'System.Collections.Concurrent.ConcurrentDictionary uses striped locks/lock-free reads.' },
            { q: 'Since .NET 9/CollectionsMarshal, or standard .NET 8, what does `GetValueOrDefault(k, -1)` return if `k` is missing?', opts: ['0', '-1 without throwing or inserting into the Dictionary', 'Throws', 'Inserts -1'], ans: 1, exp: 'GetValueOrDefault reads safely with caller-provided fallback.' }
          ]
        },
        {
          id: 'cs-recursion',
          title: 'Recursion, Tail/Stack Bounds & Memoized Helpers',
          chapterTitle: 'Chapter 3: Methods & Collections',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Recursive local functions', 'Dictionary/array memoization', 'StackOverflowException is uncatchable!', 'Tree traversal'],
          shortSummary: 'Write clean recursive C# algorithms while keeping stack depth bounded—note StackOverflowException cannot be caught in C#!',
          whyImportant: 'In .NET, StackOverflowException crashes the entire CLR process cleanly without hitting catch blocks.',
          realWorldUse: 'Filesystem tree traversal, JSON/AST visitors, and dynamic programming.',
          explanation: [
            'C# allows inner recursive local functions inside methods so memo dictionaries stay private without extra class fields.',
            'Crucial .NET fact: C# runtime CANNOT catch StackOverflowException via try/catch—always bound depth or switch linear chains to explicit Queue/Stack loops!'
          ],
          howItWorks: 'Each nested frame occupies stack space inside the 1–4MB .NET thread stack.',
          syntax: 'int Fact(int n) => n <= 1 ? 1 : n * Fact(n - 1);',
          keyRules: ['Verify strict convergence toward an explicit base case.', 'Never rely on try/catch around deep recursion—CLR terminates StackOverflowException directly!', 'Use explicit Stack<Node> for unbounded trees/graphs.'],
          commonMistakes: ['Wrapping deep unguarded recursion in `catch (Exception)` expecting recovery (process still terminates!).', 'Mutating shared lists mid-recursion without backtracking pop/cleanup.'],
          terminology: [
            { term: 'Unrecoverable StackOverflowException', definition: '.NET runtime fatal error since .NET 2.0 that bypasses catch blocks.' },
            { term: 'Local Recursive Helper', definition: 'Inner function sharing outer method state/memo cleanly.' }
          ],
          code: 'int SumRange(int n) {\n  if (n <= 0) return 0;\n  return n + SumRange(n - 1);\n}\nConsole.WriteLine($"Sum={SumRange(5)}");',
          expectedOutput: 'Sum=15',
          lineByLine: [
            { line: 'if (n <= 0) return 0;', explanation: 'Base case prevents infinite stack descent.' },
            { line: 'return n + SumRange(n - 1);', explanation: 'Steps cleanly downward by 1.' }
          ],
          exercise: {
            title: 'Recursive Power Function',
            question: 'Write int Pow2(int b, int e) recursively (halving exponent cleanly) and print Pow2(3, 4) -> "81".',
            requirements: ['Use recursion without loops', 'Handle e == 0 returning 1'],
            starterCode: 'int Pow(int b, int e) {\n  // Recursive base and step\n  return 1;\n}\nConsole.WriteLine(Pow(3, 4));',
            hint: 'if (e == 0) return 1; int h = Pow(b, e / 2); return e % 2 == 0 ? h * h : b * h * h;',
            testCases: [{ input: '(none)', expectedOutput: '81' }],
            solutionCode: 'int Pow(int b, int e) {\n  if (e == 0) return 1;\n  int h = Pow(b, e / 2);\n  return e % 2 == 0 ? h * h : b * h * h;\n}\nConsole.WriteLine(Pow(3, 4));',
            solutionExplanation: 'Halving exponent achieves O(log e) stack depth cleanly.'
          },
          mcqs: [
            { q: 'Can user code recover from a `StackOverflowException` thrown by infinite recursion using `catch (Exception)` in .NET Core?', opts: ['Yes safely', 'No—since .NET Core / .NET 2+, the CLR terminates the process directly', 'Only in Debug mode', 'Only with finally'], ans: 1, exp: 'CLR forbids catching StackOverflowException from user code.' },
            { q: 'What advantage do local functions inside a C# method give over private class helper methods?', opts: ['Access outer method parameters/memo tables cleanly without polluting class API', 'Faster hardware thread', 'Ignore type safety', 'Stack-free'], ans: 0, exp: 'Local functions encapsulate algorithm state inside the outer method.' },
            { q: 'How can you guard against stack overflow on a singly linked list of 1,000,000 nodes?', opts: ['Increase catch blocks', 'Write an iterative while loop instead of recursion', 'Use var', 'Use records'], ans: 1, exp: 'O(1) stack-space iteration handles millions of nodes safely.' },
            { q: 'Does C# Roslyn / .NET JIT guarantee Tail Call Optimization (TCO) everywhere on x64/ARM?', opts: ['Guaranteed everywhere like Haskell', 'Not guaranteed universally across debug/release/calling conventions—use explicit loops for unbounded depth', 'Strictly forbidden', 'Only for static void'], ans: 1, exp: 'Do not depend on implicit TCO for unbounded input sizes in C#.' },
            { q: 'In recursive DFS over a tree, what should happen before accessing node.Left / node.Right?', opts: ['Check `if (node is null) return;` base guard', 'Convert to array', 'Lock mutex', 'Check Count'], ans: 0, exp: 'Null leaf base case halts branch traversal cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'cs-m3-oop',
      title: 'Module 3: OOP, Records, Interfaces, Exceptions & File I/O',
      description: 'Classes, properties, constructors/primary ctors, records, inheritance/polymorphism, interfaces/DI, exceptions, and File/Stream I/O.',
      topics: [
        {
          id: 'cs-enums-structs',
          title: 'Enums, Flags & Lightweight Value `struct` Types',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['[Flags] bitmask enums', 'Enum.TryParse safety', 'readonly struct value semantics', 'Stack layout vs GC class'],
          shortSummary: 'Model bit-flag options with [Flags] enums and allocate zero-GC stack value coordinates using readonly structs.',
          whyImportant: 'In Unity games and .NET parsers, switching tiny coordinate classes to `readonly struct` cuts GC pauses dramatically.',
          realWorldUse: '2D/3D points, RGB pixels, permission bitmasks, and currency quantities.',
          explanation: [
            'Mark tiny immutable coordinates/vectors as `readonly struct` so they pass inline without heap allocations or GC tracking—and `readonly` guarantees methods never perform hidden defensive copies!',
            'Annotate power-of-two enums with `[Flags]` so `.ToString()` prints `"Read, Write"` cleanly instead of raw integer `"3"`.'
          ],
          howItWorks: 'Enum.TryParse<Role>(str, ignoreCase: true, out var role) converts untrusted input safely without exceptions.',
          syntax: '[Flags]\nenum Access { None = 0, Read = 1, Write = 2 }\nreadonly struct Vec(double x, double y) { public double X { get; } = x; public double Y { get; } = y; }',
          keyRules: ['Mark performance structs `readonly struct` so `in` parameters avoid hidden defensive copies.', 'Always define `None = 0` on `[Flags]` enums.', 'Keep structs small (<= 16–24 bytes) and immutable.'],
          commonMistakes: ['Calling `Enum.IsDefined` / `ToString` assuming non-zero default on uninitialized struct fields.', 'Writing mutable structs inside `List<MyStruct>` (mutating `list[0].X = 5` fails or mutates a temporary copy!).'],
          terminology: [
            { term: 'Defensive Copy', definition: 'Hidden copy created by the compiler when calling non-readonly methods on a readonly struct field.' },
            { term: '[Flags] Attribute', definition: 'Marks bitfield enums for combined bitwise formatting and HasFlag checks.' }
          ],
          code: '[Flags] enum Perm { None = 0, Read = 1, Write = 2 }\nvar mode = Perm.Read | Perm.Write;\nConsole.WriteLine($"{mode} hasWrite={mode.HasFlag(Perm.Write)}");',
          expectedOutput: 'Read, Write hasWrite=True',
          lineByLine: [
            { line: '[Flags] enum Perm { None = 0, Read = 1, Write = 2 }', explanation: 'Allows bitwise flag combinations and multi-name formatting.' },
            { line: 'mode.HasFlag(Perm.Write)', explanation: 'Tests whether Write bit is set cleanly.' }
          ],
          exercise: {
            title: 'Immutable Readonly Coord Struct',
            question: 'Define `readonly struct Coord(int X, int Y)` returning `X + Y` from `int Sum() => X + Y;`; print new Coord(7, 8).Sum() -> "15".',
            requirements: ['Use readonly struct with Sum() method'],
            starterCode: 'Console.WriteLine(new Coord(7, 8).Sum());\n\n// Define readonly struct Coord(int X, int Y)\n',
            hint: 'readonly struct Coord(int X, int Y) { public int Sum() => X + Y; }',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: 'Console.WriteLine(new Coord(7, 8).Sum());\n\nreadonly struct Coord(int X, int Y)\n{\n  public int Sum() => X + Y;\n}',
            solutionExplanation: 'readonly struct stays stack/inline allocated with zero defensive copy overhead.'
          },
          mcqs: [
            { q: 'Why mark value structs `readonly struct` when possible in modern C#?', opts: ['Prevents mutation bugs and eliminates hidden compiler defensive copies on `in`/readonly refs', 'Forces heap allocation', 'Enables inheritance', 'Adds ToString'], ans: 1, exp: 'readonly guarantees immutability and speeds up `in` passing.' },
            { q: 'Why do mutable structs behave surprisingly inside `List<Point> pts` when accessing `pts[0].Move()`?', opts: ['Indexer returns a value COPY of pts[0], so mutations vanish instead of updating the list!', 'Compile optimization', 'Heap leak', 'Throws NullReference'], ans: 0, exp: 'Keep structs immutable (`readonly struct`) or `record struct`.' },
            { q: 'What does `[Flags]` change on an enum like `Access.Read | Access.Write`?', opts: ['Saves bits', 'Enables `.ToString()` to format comma-separated flag names (`"Read, Write"`)', 'Allows floats', 'Locks mutation'], ans: 1, exp: '[Flags] instructs formatting and parsing for bitmask enums.' },
            { q: 'Which safe method parses string `"Admin"` to an enum without crashing on typos?', opts: ['(Role)str', 'Enum.TryParse<Role>(str, ignoreCase: true, out var r)', 'Convert.ToRole', 'Enum.Get'], ans: 1, exp: 'Enum.TryParse returns false gracefully on unknown strings.' },
            { q: 'Can a C# `struct` inherit from another `struct` or `class`?', opts: ['Yes, multiple', 'No—structs cannot inherit from other structs/classes, though they CAN implement interfaces!', 'Only classes', 'Only records'], ans: 1, exp: 'All structs implicitly derive from ValueType and can implement interfaces cleanly.' }
          ]
        },
        {
          id: 'cs-classes-props',
          title: 'Classes, Properties (get/init), Constructors & Encapsulation',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Auto-properties { get; init; }', 'required properties (C# 11)', 'C# 12 primary constructors', 'Validation in setters'],
          shortSummary: 'Design clean domain objects with C# properties, init-only setters, `required` members, and constructor validation.',
          whyImportant: 'Properties (`{ get; init; }`) and `required` keywords eliminate verbose Java-style getters/setters while protecting invariants.',
          realWorldUse: 'Request DTOs, domain entities, and immutable configuration objects.',
          explanation: [
            'Instead of public fields or `getBalance()/setBalance()`, C# exposes properties with `{ get; private set; }` or immutable `{ get; init; }` set only during object construction.',
            'C# 11 `required` forces callers to supply mandatory fields (`new User { Email = "..." }`) at compile time!'
          ],
          howItWorks: 'Compiler generates backing fields and get_/set_ methods transparently.',
          syntax: 'class Order {\n  public required string Id { get; init; }\n  public decimal Total { get; private set; }\n}',
          keyRules: ['Never expose mutable public fields on classes—use properties.', 'Prefer `{ get; init; }` or `{ get; private set; }` over unrestricted public setters.', 'Use `required` (C# 11) so mandatory properties are never forgotten.'],
          commonMistakes: ['Exposing public `List<Item>` properties with `{ get; set; }` letting callers swap or corrupt internal lists unexpectedly (prefer `IReadOnlyList<Item>`).', 'Mutating an `init` property outside object initializer/constructor.'],
          terminology: [
            { term: 'init Accessor', definition: 'C# 9 property setter usable ONLY during construction/object initialization, immutable afterward.' },
            { term: 'required Modifier', definition: 'C# 11 modifier forcing initialization inside object initializer syntax at compile time.' }
          ],
          code: 'var item = new Product { Sku = "CP-1", Price = 29m };\nConsole.WriteLine($"{item.Sku}:${item.Price}");\n\nclass Product {\n  public required string Sku { get; init; }\n  public decimal Price { get; init; }\n}',
          expectedOutput: 'CP-1:$29',
          lineByLine: [
            { line: 'public required string Sku { get; init; }', explanation: 'Must be supplied on construction and cannot be reassigned later.' }
          ],
          exercise: {
            title: 'Encapsulated Wallet Balance Property',
            question: 'Create class Wallet with `public int Balance { get; private set; }` and `public void Add(int a)` ignoring a <= 0; add 40, try -5, print "40".',
            requirements: ['Use private set on Balance property'],
            starterCode: 'var w = new Wallet();\nw.Add(40);\nw.Add(-5);\nConsole.WriteLine(w.Balance);\n\nclass Wallet {\n  // Balance property + Add method\n}',
            hint: 'public int Balance { get; private set; } public void Add(int a) { if (a > 0) Balance += a; }',
            testCases: [{ input: '(none)', expectedOutput: '40' }],
            solutionCode: 'var w = new Wallet();\nw.Add(40);\nw.Add(-5);\nConsole.WriteLine(w.Balance);\n\nclass Wallet {\n  public int Balance { get; private set; }\n  public void Add(int a) { if (a > 0) Balance += a; }\n}',
            solutionExplanation: 'private set protects Balance from external negative writes while allowing read access.'
          },
          mcqs: [
            { q: 'When can an `{ get; init; }` property be assigned in C#?', opts: ['Anywhere at runtime', 'Only during constructor execution or object initializer `new X { Prop = v }`', 'Never', 'Only inside subclasses'], ans: 1, exp: 'init enforces post-construction immutability.' },
            { q: 'What does `public required string Email { get; init; }` prevent at compile time?', opts: ['Null values', 'Instantiating `new User()` without providing `Email = ...`', 'Runtime reflection', 'Long strings'], ans: 1, exp: 'C# 11 required makes missing property initialization a compile error.' },
            { q: 'Why expose `IReadOnlyList<Order>` instead of `List<Order>` from a domain entity property?', opts: ['Faster sorting', 'Callers cannot unexpectedly Clear() or Add() bypassing domain validation methods', 'Smaller assembly', 'No GC needed'], ans: 1, exp: 'Preserves entity encapsulation cleanly.' },
            { q: 'Where do custom validation checks belong when converting an auto-property later without breaking callers?', opts: ['Change property body `{ get => _x; set { ... _x = value; } }`—caller syntax stays identical!', 'Rewrite every caller', 'Use public fields', 'Make static'], ans: 0, exp: 'Properties preserve binary/source compatibility when validation logic is added.' },
            { q: 'What C# 12 feature lets class declarations put constructor parameters right on the class header (`class Repo(Db db)`)?', opts: ['Record tuples', 'Primary constructors for classes/structs', 'Dynamic classes', 'Static ctor'], ans: 1, exp: 'C# 12 extended primary constructors beyond records to classes and structs.' }
          ]
        },
        {
          id: 'cs-records',
          title: 'Records, Value Equality & Non-Destructive `with` Updates',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Positional record syntax', 'Value-based Equals & ==', 'with clone expressions', 'record struct'],
          shortSummary: 'Define immutable DTOs in one line with C# `record`, gaining structural equality and `with` copy-mutation automatically.',
          whyImportant: 'Normal classes compare references by default (`new User("A") != new User("A")`); records compare values cleanly!',
          realWorldUse: 'API request/response payloads, Redux-like state snapshots, and dictionary keys.',
          explanation: [
            'A positional `public record User(string Name, int Tier);` auto-generates read-only `init` properties, constructor, value-based `Equals`/`GetHashCode`/`==`, deconstructor, and clean `ToString()`.',
            'Use non-destructive mutation (`var u2 = u1 with { Tier = 2 };`) to copy cleanly with altered fields without mutating `u1`!'
          ],
          howItWorks: 'record defaults to reference type (`record class`); `record struct` gives stack value semantics.',
          syntax: 'public record Order(int Id, decimal Total);\nvar updated = ord with { Total = 99m };',
          keyRules: ['Use `record` for DTOs, events, and value-equality keys.', 'Use `with` expressions rather than manually mutating shared state.', 'Do NOT put mutable reference fields inside a record if you use it as a Dictionary key (alters GetHashCode!).'],
          commonMistakes: ['Putting mutable List<T> inside positional record expecting deep value equality (list uses reference equality unless custom!).', 'Comparing plain `class` DTOs with `==` expecting structural equality.'],
          terminology: [
            { term: 'Value-Based Equality', definition: 'Two objects test equal (`==`) whenever all their field values match, even at different addresses.' },
            { term: 'with Expression', definition: 'Non-destructive copy creating a shallow clone with specified properties updated.' }
          ],
          code: 'var a = new Point(3, 4);\nvar b = a with { X = 10 };\nConsole.WriteLine($"same={a == new Point(3, 4)} b=({b.X},{b.Y})");\n\npublic record Point(int X, int Y);',
          expectedOutput: 'same=True b=(10,4)',
          lineByLine: [
            { line: 'a == new Point(3, 4)', explanation: 'Evaluates True because records implement value equality.' },
            { line: 'var b = a with { X = 10 };', explanation: 'Clones a cleanly updating only X while leaving a unchanged.' }
          ],
          exercise: {
            title: 'Immutable Record with Update',
            question: 'Define public record Config(string Env, int Port); construct Config("dev", 3000), derive prod via `with { Env = "prod" }`, print "prod:3000 dev:3000".',
            requirements: ['Use positional record and with expression'],
            starterCode: 'var dev = new Config("dev", 3000);\n// Use with expression for prod and print\n\npublic record Config(string Env, int Port);',
            hint: 'var prod = dev with { Env = "prod" }; Console.WriteLine($"{prod.Env}:{prod.Port} {dev.Env}:{dev.Port}");',
            testCases: [{ input: '(none)', expectedOutput: 'prod:3000 dev:3000' }],
            solutionCode: 'var dev = new Config("dev", 3000);\nvar prod = dev with { Env = "prod" };\nConsole.WriteLine($"{prod.Env}:{prod.Port} {dev.Env}:{dev.Port}");\n\npublic record Config(string Env, int Port);',
            solutionExplanation: 'with expression creates a fresh record without mutating original dev.'
          },
          mcqs: [
            { q: 'What does `new User("Ada") == new User("Ada")` evaluate to when User is a `record` vs `class`?', opts: ['True for both', 'True for `record` (value equality); False for `class` (reference equality unless overloaded)', 'False for both', 'Compile error'], ans: 1, exp: 'Records auto-synthesize structural equality.' },
            { q: 'What does `var copy = orig with { Port = 8080 };` mutate on `orig`?', opts: ['orig.Port changes to 8080', 'Nothing—`orig` stays completely untouched', 'Clears orig', 'Throws error'], ans: 1, exp: '`with` creates a shallow modified copy.' },
            { q: 'What kind of properties does positional `record Item(string Name);` synthesize?', opts: ['Mutable { get; set; }', 'Immutable { get; init; }', 'Private fields only', 'Write-only'], ans: 1, exp: 'Positional parameters become read-only init properties.' },
            { q: 'What does `readonly record struct Vec(int X, int Y);` avoid compared to `record` (class)?', opts: ['Equality', 'Heap allocation and GC pressure for tiny value models', 'ToString()', 'with syntax'], ans: 1, exp: 'record struct stays inline on the stack cleanly.' },
            { q: 'Why can mutating a list property inside a record that was inserted as a Dictionary key break lookups?', opts: ['Value changes break dictionary bucket invariants / or reference list equality misses identical contents', 'Dictionaries reject records', 'Records cannot be keys', 'Stack overflow'], ans: 0, exp: 'Dictionary keys must stay hash-immutable.' }
          ]
        },
        {
          id: 'cs-inheritance-poly',
          title: 'Inheritance, abstract, virtual/override & sealed',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Explicit virtual / override required', 'abstract classes', 'sealed performance & safety', 'base(...) ctor'],
          shortSummary: 'Build safe polymorphic hierarchies requiring explicit `virtual`/`override` annotations and `sealed` leaf classes.',
          whyImportant: 'Unlike Java where methods are virtual by default, C# requires `virtual`/`override` explicitly—preventing accidental fragility and unlocking JIT devirtualization with `sealed`!',
          realWorldUse: 'Entity bases, Middleware pipelines, and closed payment processors.',
          explanation: [
            'Methods in C# are non-virtual unless explicitly marked `virtual` or `abstract`. Subclasses MUST write `override` (otherwise `new` hides the method cleanly or triggers a compiler warning CS0108!).',
            'Mark leaf classes `sealed` when not designed for inheritance—.NET 8 JIT devirtualizes sealed calls automatically for free speed!'
          ],
          howItWorks: 'Invoke parent constructor via `: base(args)` right on the derived constructor signature.',
          syntax: 'abstract class Shape { public abstract int Area(); }\nsealed class Square(int s) : Shape { public override int Area() => s * s; }',
          keyRules: ['Require explicit `virtual` in base and `override` in subclass.', 'Mark classes `sealed` by default unless explicitly designed for subclassing.', 'Avoid `new` method hiding—prefer explicit `override`.'],
          commonMistakes: ['Omitting `override` in subclass (silently hides base method instead of polymorphic dispatch!).', 'Trying to inherit from a `sealed` class (like `string`).'],
          terminology: [
            { term: 'Method Hiding (new)', definition: 'Non-polymorphic redeclaration shadowing a non-virtual base method.' },
            { term: 'sealed Class', definition: 'Class locked against subclassing, enabling faster JIT devirtualization.' }
          ],
          code: 'Shape s = new Square(6);\nConsole.WriteLine($"Area={s.Area()}");\n\nabstract class Shape { public abstract int Area(); }\nsealed class Square(int side) : Shape { public override int Area() => side * side; }',
          expectedOutput: 'Area=36',
          lineByLine: [
            { line: 'abstract class Shape', explanation: 'Declares common Area() contract without direct instantiation.' },
            { line: 'sealed class Square(int side) : Shape', explanation: 'Overrides Area() polymorphically and locks subclassing.' }
          ],
          exercise: {
            title: 'Polymorphic Discount Pricing',
            question: 'Create base class PriceRule with `public virtual int Apply(int p) => p;` and sealed HalfOff overriding Apply => p / 2; call through PriceRule ref for 100 -> print "50".',
            requirements: ['Use virtual in base and override in sealed subclass'],
            starterCode: 'PriceRule rule = new HalfOff();\nConsole.WriteLine(rule.Apply(100));\n\nclass PriceRule { public virtual int Apply(int p) => p; }\n// Define sealed HalfOff : PriceRule\n',
            hint: 'sealed class HalfOff : PriceRule { public override int Apply(int p) => p / 2; }',
            testCases: [{ input: '(none)', expectedOutput: '50' }],
            solutionCode: 'PriceRule rule = new HalfOff();\nConsole.WriteLine(rule.Apply(100));\n\nclass PriceRule { public virtual int Apply(int p) => p; }\nsealed class HalfOff : PriceRule { public override int Apply(int p) => p / 2; }',
            solutionExplanation: 'Virtual dispatch routes PriceRule.Apply to HalfOff.Apply returning 50.'
          },
          mcqs: [
            { q: 'Are C# class methods virtual by default (like Java)?', opts: ['Yes always', 'No—C# methods are non-virtual unless explicitly marked `virtual` or `abstract`', 'Only public methods', 'Only void methods'], ans: 1, exp: 'C# protects base classes from fragile accidental overrides.' },
            { q: 'What runtime optimization does marking leaf classes `sealed` unlock in .NET 8 JIT?', opts: ['Converts to struct', 'Devirtualization + inlining interface/virtual calls', 'Skips GC', 'Disables exceptions'], ans: 1, exp: 'Sealed classes prove there are no deeper subclasses.' },
            { q: 'Which keyword lets a derived constructor forward arguments to its parent constructor?', opts: ['super(...)', 'Parent(...)', ': base(...)', 'this(...)'], ans: 2, exp: 'C# uses `: base(args)` (not `super`).' },
            { q: 'What happens if a subclass defines a method matching a base method WITHOUT `override`?', opts: ['Polymorphic override automatically', 'Compiler warns CS0108 and hides (shadows) it non-polymorphically', 'Runtime error', 'Deletes base'], ans: 1, exp: 'Without override, Base var calling the method still runs Base implementation.' },
            { q: 'Can you instantiate `new Shape()` directly if `Shape` is an `abstract class`?', opts: ['Yes', 'No—only concrete subclasses can be instantiated', 'Only static', 'Only with default ctor'], ans: 1, exp: 'Abstract classes cannot be instantiated with new.' }
          ]
        },
        {
          id: 'cs-di-interfaces',
          title: 'Interfaces, Generics (<T> Constraints) & Constructor DI',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Interfaces & multiple impl', 'Generic constraints where T : class', 'Constructor Dependency Injection', 'I-prefix conventions'],
          shortSummary: 'Invert dependencies with C# interfaces, constrain generic types cleanly with `where T : ...`, and inject services via constructors.',
          whyImportant: 'ASP.NET Core relies natively on constructor Dependency Injection (`IService`) and constrained generics.',
          realWorldUse: 'ASP.NET Core services (`ILogger<T>`, `IRepository<T>`), unit-test mocking, and pluggable handlers.',
          explanation: [
            'A C# class can inherit from only ONE base class, yet implement ANY number of interfaces (`INotifier`, `IDisposable`).',
            'Generic classes/methods (`where T : class, IEntity`) guarantee compile-time constraints without boxing overhead.'
          ],
          howItWorks: 'Services accept interfaces (`IClock`) in constructors rather than calling `new SystemClock()` directly inside business methods.',
          syntax: 'interface IClock { DateTime NowUtc(); }\nclass Greeter(IClock clock) { /* testable via constructor DI */ }',
          keyRules: ['Prefix C# interfaces with uppercase `I` (e.g. IEmailSender).', 'Keep interfaces focused (Interface Segregation Principle).', 'Prefer constructor DI over static singletons for unit-testable services.'],
          commonMistakes: ['Instantiating concrete `new SqlRepo()` directly inside business services (impossible to unit test offline!).', 'Creating bloated 20-method interfaces.'],
          terminology: [
            { term: 'Constructor DI', definition: 'Passing interface dependencies into a class constructor instead of hardcoding new().' },
            { term: 'where T : Constraint', definition: 'Compile-time filter requiring generic type arguments to implement interfaces or be struct/class.' }
          ],
          code: 'IMessageSender sender = new ConsoleSender();\nvar svc = new AlertService(sender);\nsvc.Alert("Up");\n\ninterface IMessageSender { void Send(string msg); }\nsealed class ConsoleSender : IMessageSender {\n  public void Send(string msg) => Console.WriteLine($"Sent:{msg}");\n}\nsealed class AlertService(IMessageSender sender) {\n  public void Alert(string msg) => sender.Send(msg);\n}',
          expectedOutput: 'Sent:Up',
          lineByLine: [
            { line: 'sealed class AlertService(IMessageSender sender)', explanation: 'Receives abstraction via C# 12 primary constructor DI.' },
            { line: 'sender.Send(msg);', explanation: 'Dispatches cleanly without coupling to ConsoleSender.' }
          ],
          exercise: {
            title: 'Constrained Generic Repository Helper',
            question: 'Write int GetId<T>(T item) where T : IHasId returning item.Id; implement IHasId on class User(int Id) and print GetId(new User(77)) -> "77".',
            requirements: ['Use generic constraint `where T : IHasId`'],
            starterCode: 'Console.WriteLine(GetId(new User(77)));\n\nint GetId<T>(T item) where T : IHasId => item.Id;\ninterface IHasId { int Id { get; } }\n// Implement User : IHasId\n',
            hint: 'record User(int Id) : IHasId;',
            testCases: [{ input: '(none)', expectedOutput: '77' }],
            solutionCode: 'Console.WriteLine(GetId(new User(77)));\n\nint GetId<T>(T item) where T : IHasId => item.Id;\ninterface IHasId { int Id { get; } }\nrecord User(int Id) : IHasId;',
            solutionExplanation: 'record User(int Id) satisfies IHasId cleanly and GetId accesses Id statically without boxing.'
          },
          mcqs: [
            { q: 'How many interfaces vs base classes can a single C# class inherit/implement?', opts: ['1 interface, unlimited classes', 'At most 1 base class, unlimited interfaces', 'Unlimited both', '2 classes max'], ans: 1, exp: 'C# allows single class inheritance plus multiple interface implementations.' },
            { q: 'What advantage do C# generics `List<int>` have over Java generics?', opts: ['No type parameters allowed', 'Runtime reification with ZERO boxing for value types like int/struct', 'Strings only', 'Interpreted'], ans: 1, exp: '.NET specializes generic IL per value type, avoiding heap boxing!' },
            { q: 'Why inject `IPaymentGateway` via constructor instead of calling `new StripeGateway()` inside CheckoutService?', opts: ['Decouples business rules and allows fast in-memory fakes in unit tests', 'Required for loops', 'Avoids stack allocation', 'Faster reflection'], ans: 0, exp: 'Dependency Inversion makes services modular and testable.' },
            { q: 'Which generic constraint requires T to have a public parameterless constructor?', opts: ['where T : struct', 'where T : new()', 'where T : class', 'where T : notnull'], ans: 1, exp: '`new()` guarantees `new T()` compiles.' },
            { q: 'What naming convention applies to interfaces in .NET?', opts: ['Suffix _Impl', 'Prefix `I` (e.g. ILogger, IDisposable)', 'All lowercase', 'Prefix Base'], ans: 1, exp: 'Every standard .NET interface begins with uppercase `I`.' }
          ]
        },
        {
          id: 'cs-delegates-lambdas-events',
          title: 'Delegates (Func, Action), Lambdas & Events',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Action & Func<T, TResult>', 'Predicate<T>', 'event keyword safety', 'Closure variable capture'],
          shortSummary: 'Pass behavior cleanly using built-in Func/Action delegates, concise lambdas, and encapsulated C# events.',
          whyImportant: 'Func/Action power every LINQ query and callback; `event` prevents external subscribers from wiping each other out!',
          realWorldUse: 'Event handlers, retry policies, middleware pipelines, and LINQ predicates.',
          explanation: [
            'Rarely declare custom delegates when `Action<T>` (returns void) and `Func<TArg, TResult>` (last type argument is return type) cover 99% of callbacks cleanly.',
            'Always declare event fields with `event Action<T>? OnDone;`—without `event`, any external caller could do `obj.OnDone = null;` erasing all subscribers!'
          ],
          howItWorks: 'Invoke nullable events safely using `OnDone?.Invoke(payload);`.',
          syntax: 'Func<int, int, int> add = (a, b) => a + b;\npublic event Action<string>? Completed;\nCompleted?.Invoke("OK");',
          keyRules: ['Use Func<..., TResult> for returning callbacks and Action<...> for void callbacks.', 'Invoke events safely via `MyEvent?.Invoke(...)` to avoid null exceptions when 0 subscribers exist.', 'Beware capturing loop variable inside pre-C# 5 or async closures; copy locally if needed.'],
          commonMistakes: ['Exposing `public Action? OnDone;` without `event` keyword allowing callers to overwrite with `=`.', 'Calling `OnDone(msg)` directly when zero subscribers attached -> NullReferenceException!'],
          terminology: [
            { term: 'Func<T, R>', definition: 'Built-in generic delegate returning R from input T.' },
            { term: 'event Keyword', definition: 'Modifier restricting outside callers to += / -= subscription only (no = overwrite or external Invoke).' }
          ],
          code: 'Func<int, bool> isPositive = x => x > 0;\nAction<string> log = msg => Console.WriteLine(msg);\nif (isPositive(7)) log("Valid");',
          expectedOutput: 'Valid',
          lineByLine: [
            { line: 'Func<int, bool> isPositive = x => x > 0;', explanation: 'Delegate accepting int and returning bool.' },
            { line: 'Action<string> log = ...', explanation: 'Void-returning delegate accepting string.' }
          ],
          exercise: {
            title: 'Retry Multiplier Func Pipeline',
            question: 'Write int ApplyTwice(int x, Func<int, int> fn) returning fn(fn(x)); test with (3, n => n * 2) -> "12".',
            requirements: ['Accept Func<int, int> parameter'],
            starterCode: 'int ApplyTwice(int x, Func<int, int> fn) => 0;\nConsole.WriteLine(ApplyTwice(3, n => n * 2));',
            hint: '=> fn(fn(x));',
            testCases: [{ input: '(none)', expectedOutput: '12' }],
            solutionCode: 'int ApplyTwice(int x, Func<int, int> fn) => fn(fn(x));\nConsole.WriteLine(ApplyTwice(3, n => n * 2));',
            solutionExplanation: 'Applies lambda twice: 3 -> 6 -> 12.'
          },
          mcqs: [
            { q: 'In `Func<string, int, bool>`, what is the return type?', opts: ['string', 'int', 'bool (always the LAST type argument)', 'void'], ans: 2, exp: 'In Func<...>, the final generic parameter is always the return type.' },
            { q: 'Which built-in delegate represents a callback returning `void`?', opts: ['Func<void>', 'Action / Action<T>', 'Predicate<T>', 'EventHandler<void>'], ans: 1, exp: 'Action delegates have void return.' },
            { q: 'Why write `OnClick?.Invoke();` rather than `OnClick();`?', opts: ['Slower but safer', 'Prevents NullReferenceException when zero subscribers are attached', 'Required by C# 12', 'Runs async'], ans: 1, exp: 'Null events have zero subscribers until += attaches one.' },
            { q: 'What extra protection does adding `event` (`public event Action? Changed;`) enforce?', opts: ['Encrypts payload', 'Prevents external code from overwriting `Changed = null` or invoking it directly', 'Makes it thread-safe lock-free', 'Returns bool'], ans: 1, exp: 'External consumers can only attach (+=) or detach (-=) handlers.' },
            { q: 'What bug can happen if a lambda captures a loop variable that changes in a `while` loop across queued tasks?', opts: ['Throws compile error', 'All closures share the final variable value unless copied to a block-local variable per pass', 'Garbage collects early', 'No issue ever'], ans: 1, exp: '(Note `foreach` fixed this in C# 5, whereas `while`/external vars still require local copies!).' }
          ]
        },
        {
          id: 'cs-exceptions-disposable',
          title: 'Exceptions, `when` Filters, `using` Statements & IDisposable',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['try / catch / finally', 'catch when (...) filters', 'throw; vs throw ex;', 'C# 8 `using var` IDisposable'],
          shortSummary: 'Handle failures cleanly without corrupting stack traces (`throw;` not `throw ex;`) and guarantee disposal with `using var`.',
          whyImportant: 'Writing `throw ex;` inside a catch block DESTROYS the original failing line number in production logs!',
          realWorldUse: 'DB connections, HttpClient streams, FileStreams, and structured error filters.',
          explanation: [
            'When rethrowing after logging inside a catch block, ALWAYS write `throw;` (NOT `throw ex;`) to preserve the full original stack trace.',
            'Any object holding OS handles (`FileStream`, `DbConnection`, `MemoryStream`) implements `IDisposable`—declare `using var stream = ...;` so Dispose() runs deterministically at block end!'
          ],
          howItWorks: 'C# 8 `using var x = ...;` calls `x?.Dispose()` inside an invisible compiler `finally` block when enclosing scope exits.',
          syntax: 'using var reader = File.OpenText("data.txt");\ntry { /* work */ } catch (IOException ex) when (ex.HResult != 0) { /* log */ throw; }',
          keyRules: ['Always use bare `throw;` when rethrowing exceptions—NEVER `throw ex;`!', 'Always wrap IDisposable objects in `using` statements or `await using`.', 'Use `catch (Ex e) when (cond)` filters so non-matching states don\'t unwind the stack unnecessarily.'],
          commonMistakes: ['Writing `throw ex;` wiping out the real line number in stack traces.', 'Forgetting `using` on FileStream / SqlConnection causing handle exhaustion.'],
          terminology: [
            { term: 'IDisposable', definition: 'Interface exposing Dispose() for deterministic deterministic cleanup of unmanaged handles.' },
            { term: 'Exception Filter (when)', definition: 'C# 6 clause testing conditions BEFORE catching/unwinding stack state.' }
          ],
          code: 'using var res = new TempRes();\nConsole.WriteLine("Work");\n\nsealed class TempRes : IDisposable {\n  public void Dispose() => Console.WriteLine("Disposed");\n}',
          expectedOutput: 'Work\nDisposed',
          lineByLine: [
            { line: 'using var res = new TempRes();', explanation: 'Schedules automatic Dispose() when enclosing scope ends.' },
            { line: 'public void Dispose()', explanation: 'Fires deterministically right after Console.WriteLine("Work").' }
          ],
          exercise: {
            title: 'Caught Rethrow & Custom Guard',
            question: 'Write int ParsePort(int p) throwing ArgumentOutOfRangeException when p < 1 || p > 65535; catch it in top-level and print "BadPort".',
            requirements: ['Throw ArgumentOutOfRangeException', 'Catch cleanly without crashing'],
            starterCode: 'int CheckPort(int p) {\n  // Throw if out of 1..65535\n  return p;\n}\ntry {\n  Console.WriteLine(CheckPort(99999));\n} catch (ArgumentOutOfRangeException) {\n  Console.WriteLine("BadPort");\n}',
            hint: 'if (p < 1 || p > 65535) throw new ArgumentOutOfRangeException(nameof(p));',
            testCases: [{ input: '(none)', expectedOutput: 'BadPort' }],
            solutionCode: 'int CheckPort(int p) {\n  if (p < 1 || p > 65535) throw new ArgumentOutOfRangeException(nameof(p));\n  return p;\n}\ntry {\n  Console.WriteLine(CheckPort(99999));\n} catch (ArgumentOutOfRangeException) {\n  Console.WriteLine("BadPort");\n}',
            solutionExplanation: 'nameof(p) stays refactor-safe while validating port bounds cleanly.'
          },
          mcqs: [
            { q: 'Why MUST you write `throw;` instead of `throw ex;` when rethrowing inside `catch (Exception ex)`?', opts: ['Faster GC', '`throw ex;` resets the stack trace origin to the catch line, erasing where the crash really happened!', 'Compile error', 'Disables finally'], ans: 1, exp: 'Bare `throw;` preserves the original stack frame trace intact.' },
            { q: 'What guarantees `reader.Dispose()` runs even if an exception fires inside a method?', opts: ['GC finalizer timing only', 'Declaring `using var reader = ...;` (compiles into try/finally Dispose)', 'try without catch', 'readonly'], ans: 1, exp: 'C# `using` emits an automatic try/finally Dispose guard.' },
            { q: 'What does `catch (HttpRequestException ex) when (ex.StatusCode == HttpStatusCode.TooManyRequests)` do?', opts: ['Catches all HTTP errors anyway', 'Only enters catch block when predicate evaluates true (without catching & rethrowing others)', 'Retries forever', 'Skips Dispose'], ans: 1, exp: 'when filters prevent unnecessary catch-and-rethrow unwinding.' },
            { q: 'What should replace string parameter names in `throw new ArgumentNullException("user")`?', opts: ['typeof(user)', 'nameof(user)', 'user.ToString()', 'null'], ans: 1, exp: 'nameof stays automatically synchronized during IDE symbol renames.' },
            { q: 'Should async streams/DB connections implementing `IAsyncDisposable` use `using` or `await using`?', opts: ['Plain using only', 'await using (invokes DisposeAsync cleanly)', 'No disposal', 'while loop'], ans: 1, exp: 'await using invokes async cleanup cleanly without blocking threads.' }
          ]
        },
        {
          id: 'cs-file-io',
          title: 'File Handling (File, Path, StreamReader/Writer)',
          chapterTitle: 'Chapter 4: Object-Oriented C#',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['System.IO.Path.Combine', 'File.ReadAllLines / ReadLines', 'StreamWriter UTF-8', 'Async File.ReadAllTextAsync'],
          shortSummary: 'Build cross-platform file paths with Path.Combine and stream huge files lazily with File.ReadLines or async methods.',
          whyImportant: 'File.ReadAllLines loads the whole 2GB log file into RAM at once, whereas `File.ReadLines()` streams line-by-line lazily!',
          realWorldUse: 'Log processing, JSON config reads, and CSV report generation.',
          explanation: [
            'Use `Path.Combine(dir, "logs", "app.txt")` so code works seamlessly across Windows `\\` and Linux `/`.',
            'Use `File.ReadLines()` (lazy IEnumerable<string>) for big files, or `await File.ReadAllTextAsync()` inside async web handlers so threads never block.'
          ],
          howItWorks: 'StreamReader and StreamWriter default cleanly to UTF-8 (without BOM in modern .NET).',
          syntax: 'string fullPath = Path.Combine("data", "users.csv");\nforeach (var line in File.ReadLines(fullPath)) { /* lazy! */ }',
          keyRules: ['Use Path.Combine() instead of string "+" with "\\" or "/".', 'Prefer File.ReadLines() (lazy) over File.ReadAllLines() (eager) on large files.', 'Use Async File APIs inside ASP.NET / UI threads.'],
          commonMistakes: ['Hardcoding `"C:\\data\\file.txt"` breaking Linux Docker deployments.', 'Reading gigabyte logs via ReadAllText() causing OutOfMemoryException.'],
          terminology: [
            { term: 'File.ReadLines vs ReadAllLines', definition: 'ReadLines streams lazily one line at a time; ReadAllLines loads every line into a string[] upfront.' },
            { term: 'Path.Combine', definition: 'OS-aware path builder inserting platform directory separators.' }
          ],
          code: 'using System.IO;\nstring p = Path.Combine("logs", "2026", "app.log");\nConsole.WriteLine($"File={Path.GetFileName(p)} Ext={Path.GetExtension(p)}");',
          expectedOutput: 'File=app.log Ext=.log',
          lineByLine: [
            { line: 'Path.Combine("logs", "2026", "app.log")', explanation: 'Builds OS-safe relative path.' },
            { line: 'Path.GetFileName(p) / Path.GetExtension(p)', explanation: 'Extracts filename and extension safely without manual Split().' }
          ],
          exercise: {
            title: 'In-Memory StringReader Line Counter',
            question: 'Wrap "one\\ntwo\\nthree" in `using var r = new StringReader(...)`, count non-empty lines via `while (r.ReadLine() is { } line)`, print "3".',
            requirements: ['Use using var StringReader', 'Use while loop until ReadLine() is null'],
            starterCode: 'using System.IO;\nusing var r = new StringReader("one\\ntwo\\nthree");\n// Count lines cleanly\n',
            hint: 'int n = 0; while (r.ReadLine() is not null) n++; Console.WriteLine(n);',
            testCases: [{ input: '(none)', expectedOutput: '3' }],
            solutionCode: 'using System.IO;\nusing var r = new StringReader("one\\ntwo\\nthree");\nint n = 0;\nwhile (r.ReadLine() is not null) n++;\nConsole.WriteLine(n);',
            solutionExplanation: 'StringReader mirrors StreamReader line-by-line API cleanly in memory.'
          },
          mcqs: [
            { q: 'Why prefer `File.ReadLines(path)` over `File.ReadAllLines(path)` when scanning a 2 GB server log?', opts: ['ReadLines deletes old lines', 'ReadLines streams lazily via IEnumerable without loading all 2 GB into a RAM array upfront', 'ReadAllLines is deprecated', 'ReadLines skips blank lines'], ans: 1, exp: 'Streaming avoids OutOfMemory spikes on large files.' },
            { q: 'Which helper builds file paths across Windows and Linux without hardcoded slashes?', opts: ['string.Join', 'Path.Combine(...)', 'File.Join', 'Uri.Make'], ans: 1, exp: 'System.IO.Path handles platform separator rules automatically.' },
            { q: 'Which method parses just the filename `"report.csv"` from `"/var/data/report.csv"`?', opts: ['Path.GetFileName(p)', 'Path.SplitName(p)', 'File.Name(p)', 'p.SubName()'], ans: 0, exp: 'Path provides GetFileName, GetFileNameWithoutExtension, GetDirectoryName, and GetExtension.' },
            { q: 'Why call `await File.ReadAllTextAsync(path)` instead of `File.ReadAllText(path)` inside an ASP.NET Core controller?', opts: ['Frees the threadpool thread while disk I/O completes instead of blocking requests', 'Converts binary to XML', 'Bypasses permissions', 'No reason'], ans: 0, exp: 'Async I/O preserves high server throughput under load.' },
            { q: 'What happens if `Path.Combine("/a", "/b")` sees a rooted second path `"/b"`?', opts: ['Returns "/a/b"', 'Discards "/a" and returns "/b" cleanly—watch out on untrusted input!', 'Throws error', 'Joins with backslash'], ans: 1, exp: 'Path.Combine treats rooted subsequent arguments as overrides; use Path.Join if you want raw joining.' }
          ]
        }
      ]
    },
    {
      id: 'cs-m4-advanced',
      title: 'Module 4: LINQ, Async/Await, Packages, Data, APIs & Testing',
      description: 'Assemblies/NuGet, DateOnly/TimeOnly, Regex, LINQ, Span<T>/memory, async/Task/CancellationToken, SQL/EF Core, HttpClient/JSON, xUnit, and Clean C#.',
      topics: [
        {
          id: 'cs-modules-nuget',
          title: 'Namespaces, Assemblies, Access Modifiers & NuGet',
          chapterTitle: 'Chapter 5: .NET Ecosystem & Libraries',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Project .csproj & NuGet', 'internal vs public', 'Assembly boundaries', 'Global using'],
          shortSummary: 'Package modular .NET libraries with public/internal boundaries, NuGet packages, and C# 10 global usings.',
          whyImportant: 'Using `internal` keeps helper classes invisible outside your assembly while allowing tests via InternalsVisibleTo.',
          realWorldUse: 'Multi-project Clean Architecture solutions (Domain, Application, Infrastructure, Api).',
          explanation: [
            'Types default to `internal` (visible anywhere inside the same compiled `.dll` assembly) while `public` exposes them to referencing projects.',
            'C# 10 SDK templates auto-import `ImplicitUsings` and allow `global using System.Text.Json;` cleanly.'
          ],
          howItWorks: 'NuGet dependencies resolve deterministically in `.csproj` PackageReference elements.',
          syntax: '// .csproj: <PackageReference Include="Serilog" Version="4.0.0" />\ninternal sealed class Helper { }',
          keyRules: ['Keep implementation helpers `internal` so public assembly surface stays clean.', 'Manage dependencies with `dotnet add package <Name>`.', 'Use solution layers cleanly so Domain never depends on UI/Infrastructure.'],
          commonMistakes: ['Making every internal class `public` blindly.', 'Committing bin/ and obj/ build folders into Git.'],
          terminology: [
            { term: 'internal Modifier', definition: 'Visibility limited strictly to types within the same compiled assembly (.dll).' },
            { term: 'NuGet', definition: 'Official .NET package manager storing dependencies inside .csproj PackageReference.' }
          ],
          code: 'var info = new InternalStats(5);\nConsole.WriteLine($"Count={info.Count}");\n\ninternal sealed record InternalStats(int Count);',
          expectedOutput: 'Count=5',
          lineByLine: [
            { line: 'internal sealed record InternalStats(int Count);', explanation: 'Accessible inside current assembly cleanly, hidden externally.' }
          ],
          exercise: {
            title: 'Access Boundary Record Practice',
            question: 'Create an `internal sealed class Ledger { public int Entries { get; } = 3; }` and print "3".',
            requirements: ['Mark class internal sealed'],
            starterCode: '// Print Entries from internal sealed Ledger\n',
            hint: 'Console.WriteLine(new Ledger().Entries);',
            testCases: [{ input: '(none)', expectedOutput: '3' }],
            solutionCode: 'Console.WriteLine(new Ledger().Entries);\n\ninternal sealed class Ledger { public int Entries { get; } = 3; }',
            solutionExplanation: 'internal sealed hides internal infrastructure cleanly from outside consumers.'
          },
          mcqs: [
            { q: 'If you write `class Engine { }` in a namespace WITHOUT `public` or `internal`, what visibility does it default to?', opts: ['public', 'internal (assembly-private)', 'private', 'protected'], ans: 1, exp: 'Top-level types default to internal in C#.' },
            { q: 'Which file holds NuGet PackageReference entries and target framework (`net8.0`)?', opts: ['package.json', '*.csproj', 'Program.cs', 'appsettings.json'], ans: 1, exp: '.csproj MSBuild XML manages target framework and packages.' },
            { q: 'What does `internal` grant visibility to?', opts: ['Only subclasses', 'All code inside the same compiled assembly (plus InternalsVisibleTo friends)', 'All referencing projects', 'Only one file'], ans: 1, exp: 'Assembly-scoped visibility protects internal APIs.' },
            { q: 'What CLI command adds a NuGet package cleanly?', opts: ['npm install', 'dotnet add package <Pkg>', 'nuget pull', 'dotnet import'], ans: 1, exp: 'dotnet add package edits .csproj and restores cleanly.' },
            { q: 'Should `bin/` and `obj/` folders be committed to Git in a .NET repo?', opts: ['Yes always', 'No—ignore them in `.gitignore` (`dotnet new gitignore`)', 'Only bin/', 'Only Release'], ans: 1, exp: 'Build artifacts regenerate cleanly from `dotnet restore`/`build`.' }
          ]
        },
        {
          id: 'cs-datetime',
          title: 'Date & Time (DateTimeOffset, DateOnly, TimeOnly & TimeProvider)',
          chapterTitle: 'Chapter 5: .NET Ecosystem & Libraries',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['DateTime.UtcNow vs DateTimeOffset', 'DateOnly & TimeOnly (.NET 6+)', 'TimeSpan durations', '.NET 8 TimeProvider'],
          shortSummary: 'Avoid timezone bugs by storing DateTimeOffset / DateTime.UtcNow, DateOnly birthdays, and TimeProvider for tests.',
          whyImportant: 'Storing local `DateTime.Now` silently corrupts data whenever servers deploy to UTC cloud containers!',
          realWorldUse: 'Order timestamps, cron schedulers, subscription expiry checks, and unit-testable clocks.',
          explanation: [
            'Never use `DateTime.Now` on backend servers! Always prefer `DateTimeOffset.UtcNow` (carries unambiguous UTC offset) or `DateOnly` / `TimeOnly` (.NET 6+) when you only want a calendar date or wall clock time.',
            '.NET 8 introduced `TimeProvider.System` (injectable via DI + `FakeTimeProvider` in tests) for deterministic time testing!'
          ],
          howItWorks: 'Subtracting two `DateTimeOffset` values yields a clean `TimeSpan` (`span.TotalMinutes`).',
          syntax: 'var today = new DateOnly(2026, 12, 11);\nvar next = today.AddDays(7);',
          keyRules: ['Store timestamps in UTC (`DateTimeOffset.UtcNow`), NEVER server local time (`DateTime.Now`).', 'Use `DateOnly` for birthdates/holidays so timezone shifts never move dates off by 1 day!', 'Inject .NET 8 `TimeProvider` cleanly instead of static clock calls.'],
          commonMistakes: ['Saving `DateTime.Now` in databases across multi-region containers.', 'Using `span.Seconds` (component 0..59!) instead of `span.TotalSeconds`!'],
          terminology: [
            { term: 'DateOnly (.NET 6)', definition: 'Pure calendar date without hours or timezone offset.' },
            { term: 'TimeSpan.TotalSeconds vs Seconds', definition: 'TotalSeconds returns full fractional seconds across hours/minutes; Seconds is only the 0–59 remainder!' }
          ],
          code: 'var d = new DateOnly(2026, 12, 11);\nvar delta = TimeSpan.FromMinutes(90);\nConsole.WriteLine($"{d:yyyy-MM-dd} mins={delta.TotalMinutes} remMin={delta.Minutes}");',
          expectedOutput: '2026-12-11 mins=90 remMin=30',
          lineByLine: [
            { line: 'delta.TotalMinutes', explanation: 'Returns full 90 minutes total.' },
            { line: 'delta.Minutes', explanation: 'Returns only the 30-minute component remainder (1h 30m).' }
          ],
          exercise: {
            title: 'Expiry Check with DateOnly',
            question: 'Create start = new DateOnly(2026, 1, 10), add 30 days via AddDays(30), and print yyyy-MM-dd -> "2026-02-09".',
            requirements: ['Use DateOnly and AddDays'],
            starterCode: 'var start = new DateOnly(2026, 1, 10);\n// Add 30 days and format yyyy-MM-dd\n',
            hint: 'Console.WriteLine($"{start.AddDays(30):yyyy-MM-dd}");',
            testCases: [{ input: '(none)', expectedOutput: '2026-02-09' }],
            solutionCode: 'var start = new DateOnly(2026, 1, 10);\nConsole.WriteLine($"{start.AddDays(30):yyyy-MM-dd}");',
            solutionExplanation: 'DateOnly handles month boundary calendar arithmetic safely without timezone shifts.'
          },
          mcqs: [
            { q: 'What bug happens if `TimeSpan span = TimeSpan.FromMinutes(75);` reads `span.Minutes` instead of `span.TotalMinutes`?', opts: ['Throws error', 'Returns 15 instead of 75 (Minutes is only the 0..59 remainder after extracting hours!)', 'Returns 75', 'Returns hours'], ans: 1, exp: 'Use TotalMinutes / TotalSeconds whenever measuring full duration.' },
            { q: 'Why prefer `DateTimeOffset.UtcNow` over `DateTime.Now` in backend APIs?', opts: ['Eliminates daylight-saving/local-timezone bugs across cloud containers', 'Faster integer clock', 'Formats MM/DD/YYYY automatically', 'Required by Windows'], ans: 0, exp: 'UTC timestamps stay unambiguous globally.' },
            { q: 'Which .NET 6+ type models a birthday or invoice date without time-of-day or timezone offset?', opts: ['DateOnly', 'TimeSpan', 'DateTimeKind', 'Stopwatch'], ans: 0, exp: 'DateOnly eliminates midnight timezone rollbacks.' },
            { q: 'Which type measures high-resolution elapsed durations accurately (e.g. benchmarking)?', opts: ['DateTime.Now', 'System.Diagnostics.Stopwatch', 'DateOnly', 'TimeOnly'], ans: 1, exp: 'Stopwatch reads high-frequency monotonic hardware counters.' },
            { q: 'What did .NET 8 add to make mocking "current time" effortless in unit tests?', opts: ['TimeProvider abstract class', 'Global Clock override', 'Thread.Sleep', 'Calendar.Mock'], ans: 0, exp: 'TimeProvider lets production use System and tests use FakeTimeProvider.' }
          ]
        },
        {
          id: 'cs-regex',
          title: 'Regular Expressions, Timeout Guards & [GeneratedRegex]',
          chapterTitle: 'Chapter 5: .NET Ecosystem & Libraries',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Regex.IsMatch & timeouts', 'Named capture groups (?<tag>)', '[GeneratedRegex] (.NET 7+)', 'ReDoS protection'],
          shortSummary: 'Match and extract structured text cleanly with C# Regex, always specifying match timeouts or [GeneratedRegex] source gen.',
          whyImportant: 'Untrusted input passed into unguarded Regex can freeze servers (ReDoS)—.NET timeouts and NonBacktracking protect you.',
          realWorldUse: 'Validating slugs/emails, extracting log tokens, and sanitizing inputs.',
          explanation: [
            'Always pass `TimeSpan.FromMilliseconds(200)` (or `RegexOptions.NonBacktracking` in .NET 7+) when running Regex on user-supplied text!',
            '.NET 7 introduced `[GeneratedRegex(@"^v\\d+\\.\\d+$")]` on partial methods, compiling finite automata straight to C# at build time with ZERO startup reflection.'
          ],
          howItWorks: 'Named groups `(?<major>\\d+)` let you read `m.Groups["major"].Value` cleanly without fragile group numbers.',
          syntax: 'var m = Regex.Match(txt, @"^(?<env>[a-z]+)-(?<port>\\d+)$", RegexOptions.None, TimeSpan.FromMilliseconds(100));',
          keyRules: ['Cache static Regex instances OR use [GeneratedRegex] rather than calling Regex.IsMatch inside loops.', 'Pass a match Timeout (e.g. 100ms) or RegexOptions.NonBacktracking on user text.', 'Use verbatim `@"..."` strings to keep backslashes clean.'],
          commonMistakes: ['Calling `Regex.IsMatch(text, pattern)` repeatedly inside 100k loops without compiled/cached instance.', 'Using nested quantifiers `(a+)+$` without timeouts (ReDoS outage!).'],
          terminology: [
            { term: '[GeneratedRegex]', definition: '.NET 7 source generator emitting compile-time DFA matching code.' },
            { term: 'RegexOptions.NonBacktracking', definition: '.NET 7 engine guaranteeing linear O(n) worst-case match time free from ReDoS.' }
          ],
          code: 'using System.Text.RegularExpressions;\nvar re = new Regex(@"^(?<k>[a-z]+):(?<v>\\d+)$", RegexOptions.Compiled, TimeSpan.FromMilliseconds(100));\nvar m = re.Match("port:8080");\nConsole.WriteLine($"{m.Success} {m.Groups["k"].Value}={m.Groups["v"].Value}");',
          expectedOutput: 'True port=8080',
          lineByLine: [
            { line: 'TimeSpan.FromMilliseconds(100)', explanation: 'Protects runtime against catastrophic backtracking.' },
            { line: 'm.Groups["k"].Value', explanation: 'Extracts named capture group cleanly.' }
          ],
          exercise: {
            title: 'Semantic Version Regex Match',
            question: 'Use `Regex.Match("v2.14", @"^v(?<maj>\\d+)\\.(?<min>\\d+)$")` with 100ms timeout and print "2-14".',
            requirements: ['Use Regex with named groups and TimeSpan timeout'],
            starterCode: 'using System.Text.RegularExpressions;\n// Match "v2.14" and print maj-min\n',
            hint: 'var m = Regex.Match("v2.14", @"^v(?<maj>\\d+)\\.(?<min>\\d+)$", RegexOptions.None, TimeSpan.FromMilliseconds(100));',
            testCases: [{ input: '(none)', expectedOutput: '2-14' }],
            solutionCode: 'using System.Text.RegularExpressions;\nvar m = Regex.Match("v2.14", @"^v(?<maj>\\d+)\\.(?<min>\\d+)$", RegexOptions.None, TimeSpan.FromMilliseconds(100));\nConsole.WriteLine($"{m.Groups["maj"].Value}-{m.Groups["min"].Value}");',
            solutionExplanation: 'Named capture groups safely extract major and minor tokens cleanly.'
          },
          mcqs: [
            { q: 'Why pass `TimeSpan.FromMilliseconds(100)` or `RegexOptions.NonBacktracking` on user-submitted strings?', opts: ['Prevents ReDoS CPU freezes from pathological backtracking input', 'Makes strings ASCII', 'Allows multiline', 'Saves heap RAM'], ans: 0, exp: 'Timeouts throw RegexMatchTimeoutException cleanly before hanging threads.' },
            { q: 'What does `[GeneratedRegex(...)]` in .NET 7+ compile at build time?', opts: ['Interpreted tree', 'Static zero-startup C# matching code via Roslyn source generator', 'SQL query', 'JavaScript code'], ans: 1, exp: 'Source generation eliminates runtime regex compilation cost and supports NativeAOT.' },
            { q: 'Which syntax defines a named capture group in .NET Regex?', opts: ['(?P<name>...)', '(?<name>...)', '(:name:...)', '[name:...]'], ans: 1, exp: '.NET uses `(?<name>pattern)`.' },
            { q: 'Why prefix regex literals with `@` (`@"\\d+"`) in C#?', opts: ['Verbatim string skips double-escaping backslashes (`\\\\d+` -> `\\d+`)', 'Makes regex global', 'Enables multiline', 'Converts to UTF-8'], ans: 0, exp: '@"\\d+" keeps regex backslashes readable.' },
            { q: 'What value does `match.Groups["missing"].Success` return if an optional group did not match?', opts: ['Throws', 'false cleanly', 'null', 'true'], ans: 1, exp: 'Group objects remain non-null with Success = false.' }
          ]
        },
        {
          id: 'cs-linq',
          title: 'LINQ Queries, Deferred Execution & Projections',
          chapterTitle: 'Chapter 5: .NET Ecosystem & Libraries',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Where / Select / OrderBy / GroupBy', 'Deferred execution semantics', 'Materializing .ToList() once', 'Any() vs Count() > 0'],
          shortSummary: 'Transform, filter, group, and aggregate collections declaratively with LINQ while understanding deferred execution.',
          whyImportant: 'Re-iterating an unmaterialized LINQ query runs filters/DB calls repeatedly—calling `.Any()` instead of `.Count() > 0` avoids scanning full collections!',
          realWorldUse: 'EF Core SQL generation, API DTO mapping, and analytics reports.',
          explanation: [
            'LINQ chains (`Where`, `Select`, `OrderBy`, `GroupBy`) build a lazy pipeline evaluated ONLY when enumerated (`foreach`, `.ToList()`, `.FirstOrDefault()`, `.Sum()`).',
            'Use `.Any()` rather than `.Count() > 0` to check existence cleanly in O(1) first element! Materialize once with `.ToList()` if iterating multiple times.'
          ],
          howItWorks: 'Against in-memory lists LINQ uses delegates; against EF Core `IQueryable<T>` LINQ translates expression trees directly into SQL!',
          syntax: 'var top = scores.Where(s => s >= 80).OrderByDescending(s => s).ToList();',
          keyRules: ['Use `.Any()` instead of `.Count() > 0` to stop on the first match.', 'Materialize lazy LINQ queries with `.ToList()` or `.ToArray()` before multiple iterations.', 'Use `FirstOrDefault` / `SingleOrDefault` rather than throwing `First()` when emptiness is valid.'],
          commonMistakes: ['Iterating an unmaterialized query twice (runs entire filter pipeline or SQL twice!).', 'Using `First()` on empty sequence -> throws InvalidOperationException.'],
          terminology: [
            { term: 'Deferred Execution', definition: 'LINQ operators defer computation until results are enumerated.' },
            { term: 'IQueryable<T> vs IEnumerable<T>', definition: 'IQueryable captures Expression trees for SQL providers; IEnumerable runs delegates in RAM.' }
          ],
          code: 'using System.Linq;\nint[] nums = [4, 9, 2, 11, 7];\nvar evens = nums.Where(x => x > 5).OrderBy(x => x).ToList();\nConsole.WriteLine($"any={evens.Any()} list={string.Join(",", evens)}");',
          expectedOutput: 'any=True list=7,9,11',
          lineByLine: [
            { line: 'nums.Where(x => x > 5).OrderBy(x => x).ToList()', explanation: 'Filters >5, sorts ascending, and materializes once.' },
            { line: 'evens.Any()', explanation: 'O(1) existence check.' }
          ],
          exercise: {
            title: 'LINQ Group & Total Sales',
            question: 'Given `var sales = new[] { (Cat:"A", Amt:10), (Cat:"B", Amt:25), (Cat:"A", Amt:15) };`, sum Cat=="A" amounts using LINQ and print "25".',
            requirements: ['Use LINQ Where and Sum'],
            starterCode: 'using System.Linq;\nvar sales = new[] { (Cat: "A", Amt: 10), (Cat: "B", Amt: 25), (Cat: "A", Amt: 15) };\n// Sum Amt where Cat == "A"\n',
            hint: 'Console.WriteLine(sales.Where(s => s.Cat == "A").Sum(s => s.Amt));',
            testCases: [{ input: '(none)', expectedOutput: '25' }],
            solutionCode: 'using System.Linq;\nvar sales = new[] { (Cat: "A", Amt: 10), (Cat: "B", Amt: 25), (Cat: "A", Amt: 15) };\nConsole.WriteLine(sales.Where(s => s.Cat == "A").Sum(s => s.Amt));',
            solutionExplanation: 'Where selects matching category tuples and Sum aggregates Amt cleanly.'
          },
          mcqs: [
            { q: 'Why is `items.Any()` usually faster than `items.Count() > 0` on an `IEnumerable<T>`?', opts: ['Counts in binary', 'Any() stops immediately on element 1 while Count() may walk the entire enumerable', 'Uses parallel threads', 'Sorts list'], ans: 1, exp: 'Count() iterates full streams unless specialized ICollection exists.' },
            { q: 'When does `var q = list.Where(x => x > 0);` actually execute the filter predicate?', opts: ['Immediately on that line', 'Only when `q` is iterated or materialized (`.ToList()`, `.First()`, `foreach`)', 'At compile time', 'Inside GC'], ans: 1, exp: 'Deferred execution delays running until pulled.' },
            { q: 'What separates `FirstOrDefault()` from `SingleOrDefault()`?', opts: ['Identical', 'SingleOrDefault throws if > 1 match exists; FirstOrDefault returns the first match cleanly', 'FirstOrDefault throws on empty', 'SingleOrDefault skips nulls'], ans: 1, exp: 'Use SingleOrDefault when 2+ rows signal a data bug.' },
            { q: 'What `.NET 6+` operator replaces sorting + taking top item (`OrderByDescending(x => x.Score).First()`) in O(n)?', opts: ['MaxBy(x => x.Score)', 'FirstMax()', 'Top()', 'Best()'], ans: 0, exp: 'MaxBy / MinBy (.NET 6) finds the winner in a single O(n) pass instead of O(n log n) sort!' },
            { q: 'Why can holding `var query = source.Where(...)` while `source` later mutates surprise callers?', opts: ['Throws syntax error', 'Re-evaluating `query` picks up the NEW mutated contents of `source` unless `.ToList()` froze a snapshot', 'Duplicates source', 'Locks RAM'], ans: 1, exp: 'Materialize snapshots cleanly with `.ToList()` when needed.' }
          ]
        },
        {
          id: 'cs-memory-span',
          title: 'Memory, GC Generations, `struct` vs `class` & Span<T>',
          chapterTitle: 'Chapter 5: .NET Ecosystem & Libraries',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Gen 0 / Gen 1 / Gen 2 GC', 'Boxing & unboxing cost', 'Zero-alloc Span<T> / ReadOnlySpan<char>', 'stackalloc basics'],
          shortSummary: 'Eliminate GC allocation pressure in hot paths using structs, avoiding boxing, and slicing buffers with Span<T>.',
          whyImportant: 'Replacing `str.Substring()` with `str.AsSpan()` cuts allocations to ZERO in parsers across .NET!',
          realWorldUse: 'Kestrel HTTP/2 parser, System.Text.Json, and high-throughput telemetry.',
          explanation: [
            'The .NET Generational Garbage Collector keeps short-lived objects cheap in Gen 0, while long-lived objects promote to Gen 2 (more expensive full collections).',
            '`Span<T>` / `ReadOnlySpan<char>` represents a contiguous slice of array, stackalloc, or string memory with ZERO heap allocations!'
          ],
          howItWorks: 'Avoid storing value types in non-generic `object` / `ArrayList`—that wraps stack bytes inside heap boxes (boxing!).',
          syntax: 'ReadOnlySpan<char> slice = "id=42".AsSpan(3);\nint val = int.Parse(slice); // Zero substring allocation!',
          keyRules: ['Use `AsSpan()` instead of `Substring()` when slicing only for parsing/comparisons.', 'Avoid boxing value types into `object` inside hot loops (prefer typed generics!).', 'Span<T> is a `ref struct`—keep it on the stack (cannot be stored as a normal class field or across `await`).'],
          commonMistakes: ['Putting `Span<T>` as a field inside an async method across an `await` (rejected cleanly by compiler!).', 'Calling `Substring()` thousands of times per frame/request.'],
          terminology: [
            { term: 'Boxing', definition: 'Wrapping a stack value type inside a heap object box when cast to `object` or non-generic interface.' },
            { term: 'ReadOnlySpan<T>', definition: 'Stack-only type-safe memory view enabling zero-allocation string/array slicing.' }
          ],
          code: 'ReadOnlySpan<char> full = "ver:108".AsSpan();\nReadOnlySpan<char> numSlice = full.Slice(4);\nint ver = int.Parse(numSlice);\nConsole.WriteLine($"Parsed={ver}");',
          expectedOutput: 'Parsed=108',
          lineByLine: [
            { line: '"ver:108".AsSpan()', explanation: 'Creates zero-allocation view over existing UTF-16 string.' },
            { line: 'int.Parse(numSlice)', explanation: 'Parses slice directly without allocating "108" string object.' }
          ],
          exercise: {
            title: 'Zero-Alloc Span Integer Sum',
            question: 'Slice `"total=55"` at index 6 using `.AsSpan(6)`, parse int with `int.Parse(span)`, and print `55 + 5 = 60`.',
            requirements: ['Use AsSpan(6) instead of Substring'],
            starterCode: 'string msg = "total=55";\n// Slice with AsSpan(6) and add 5\n',
            hint: 'int v = int.Parse(msg.AsSpan(6)); Console.WriteLine(v + 5);',
            testCases: [{ input: '(none)', expectedOutput: '60' }],
            solutionCode: 'string msg = "total=55";\nint v = int.Parse(msg.AsSpan(6));\nConsole.WriteLine(v + 5);',
            solutionExplanation: 'msg.AsSpan(6) parses 55 cleanly with zero heap string allocations.'
          },
          mcqs: [
            { q: 'Why does `msg.AsSpan(5)` beat `msg.Substring(5)` when parsing thousands of lines per second?', opts: ['Shorter syntax only', 'AsSpan creates a stack pointer+length view with ZERO heap allocation or string copy', 'Runs on GPU', 'Ignores whitespace'], ans: 1, exp: 'Zero allocations eliminate Gen-0 garbage collection pauses.' },
            { q: 'What happens when an `int x = 5` is assigned to `object o = x;`?', opts: ['Nothing', 'Boxing allocates a heap object wrapper around the 5 on managed heap', 'Throws error', 'Compiles to Span'], ans: 1, exp: 'Boxing allocates heap memory; use generic `List<int>` rather than `ArrayList`.' },
            { q: 'Why cannot `Span<byte>` be stored as a field on a normal `class` or kept across an `await` boundary?', opts: ['No reason', '`Span<T>` is a `ref struct` restricted strictly to stack memory so managed GC never tracks invalid interior pointers', 'Too slow', 'Only works in C'], ans: 1, exp: 'ref struct stack-only discipline keeps Span safe without heap overhead.' },
            { q: 'Which GC generation sweeps brand-new short-lived objects most frequently and cheaply?', opts: ['Gen 0', 'Gen 1', 'Gen 2', 'LOH'], ans: 0, exp: 'Most temporary allocations die in fast Gen 0 sweeps.' },
            { q: 'Which type lets you hold an array/memory slice as a class field or across async `await` boundaries cleanly?', opts: ['Span<T>', 'Memory<T> / ReadOnlyMemory<T>', 'stackalloc', 'void*'], ans: 1, exp: 'Memory<T> safely crosses async/heap boundaries and calls `.Span` synchronously inside helpers.' }
          ]
        },
        {
          id: 'cs-async-task',
          title: 'Async/Await, Task<T>, Task.WhenAll & CancellationToken',
          chapterTitle: 'Chapter 5: .NET Ecosystem & Libraries',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['async Task<T>', 'Never async void (except events)', 'CancellationToken propagation', 'Task.WhenAll concurrency'],
          shortSummary: 'Write non-blocking scalable async I/O with Task<T>, concurrent Task.WhenAll, and CancellationToken deadlines.',
          whyImportant: 'Calling `.Result` or `.Wait()` on Tasks causes thread-pool starvation and UI deadlocks—`await` all the way down!',
          realWorldUse: 'ASP.NET Core web endpoints, concurrent microservice fan-outs, and graceful shutdown.',
          explanation: [
            'Follow the golden rule of C# async: **"Async all the way"**. Avoid `async void` (exceptions crash the process uncatchably!) except top-level UI events—always return `Task` or `Task<T>`.',
            'Pass `CancellationToken ct` to async methods so aborted client HTTP requests cancel slow DB queries immediately instead of wasting server CPU.'
          ],
          howItWorks: 'await yields the thread cleanly back to the thread pool until the OS I/O completion signals continuation.',
          syntax: 'async Task<int> FetchSumAsync(CancellationToken ct = default) {\n  var t1 = GetAsync(1, ct); var t2 = GetAsync(2, ct);\n  var res = await Task.WhenAll(t1, t2);\n  return res[0] + res[1];\n}',
          keyRules: ['Return Task or Task<T>—NEVER `async void` for normal methods.', 'NEVER block sync-over-async via `.Result` or `.Wait()` (deadlock risk!).', 'Start independent tasks first, then `await Task.WhenAll(...)` to run them concurrently rather than awaiting serially.'],
          commonMistakes: ['Writing `var a = await Fetch1(); var b = await Fetch2();` when 1 and 2 are independent (runs sequentially instead of parallel via WhenAll!).', 'Using `task.Result` in UI/ASP.NET contexts causing deadlocks.'],
          terminology: [
            { term: 'Task.WhenAll', definition: 'Creates a single Task completing concurrently when all supplied Tasks finish.' },
            { term: 'CancellationToken', definition: 'Cooperative cancellation signal propagated cleanly across async DB/HTTP calls.' }
          ],
          code: 'using System.Threading.Tasks;\nasync Task<int> ComputeAsync(int x) {\n  await Task.Delay(1);\n  return x * 10;\n}\nvar res = await Task.WhenAll(ComputeAsync(2), ComputeAsync(3));\nConsole.WriteLine($"Sum={res[0] + res[1]}");',
          expectedOutput: 'Sum=50',
          lineByLine: [
            { line: 'await Task.WhenAll(ComputeAsync(2), ComputeAsync(3));', explanation: 'Runs both tasks concurrently and collects int[] results cleanly.' }
          ],
          exercise: {
            title: 'Concurrent Task.WhenAll Fan-Out',
            question: 'Write async Task<int> MulAsync(int x) returning x * 3; await Task.WhenAll(MulAsync(4), MulAsync(5)) and print "12 15".',
            requirements: ['Use async Task<int> and await Task.WhenAll'],
            starterCode: 'using System.Threading.Tasks;\nasync Task<int> MulAsync(int x) {\n  await Task.Yield();\n  return x * 3;\n}\n// Run concurrently with WhenAll and print\n',
            hint: 'var r = await Task.WhenAll(MulAsync(4), MulAsync(5)); Console.WriteLine($"{r[0]} {r[1]}");',
            testCases: [{ input: '(none)', expectedOutput: '12 15' }],
            solutionCode: 'using System.Threading.Tasks;\nasync Task<int> MulAsync(int x) {\n  await Task.Yield();\n  return x * 3;\n}\nvar r = await Task.WhenAll(MulAsync(4), MulAsync(5));\nConsole.WriteLine($"{r[0]} {r[1]}");',
            solutionExplanation: 'Task.WhenAll gathers results in input argument order regardless of which finished first.'
          },
          mcqs: [
            { q: 'Why should `async void` be avoided everywhere except top-level UI event handlers?', opts: ['Slower CPU', 'Callers cannot await completion and uncaught exceptions crash the process directly', 'Not valid in C# 12', 'Allocates double RAM'], ans: 1, exp: 'Return `Task` so exceptions flow into awaiters cleanly.' },
            { q: 'What serious hazard happens when calling `myTask.Result` or `myTask.Wait()` inside a SynchronizationContext (e.g. UI)?', opts: ['Memory leak', 'Thread deadlock waiting on itself to resume the awaited continuation', 'Auto cancels token', 'Returns default'], ans: 1, exp: 'Always await async methods instead of blocking sync-over-async.' },
            { q: 'How do you run two independent HTTP calls `GetUserAsync()` and `GetOrdersAsync()` concurrently?', opts: ['await GetUserAsync(); await GetOrdersAsync();', 'Start both tasks, then `await Task.WhenAll(uTask, oTask);`', 'Use Task.Wait', 'Wrap in lock'], ans: 1, exp: 'Sequential awaits wait twice as long; WhenAll overlaps network I/O.' },
            { q: 'Why accept `CancellationToken ct = default` in async repository/HTTP methods?', opts: ['Stops disconnected client requests cleanly from wasting DB/CPU work', 'Required syntax', 'Forces serial execution', 'Caches JSON'], ans: 0, exp: 'ASP.NET triggers HttpContext.RequestAborted automatically when users close tabs.' },
            { q: 'In library code (non-UI packages), what does `.ConfigureAwait(false)` skip?', opts: ['Disposing handles', 'Marshalling continuations back onto the original SynchronizationContext', 'Exception handling', 'Task creation'], ans: 1, exp: 'ConfigureAwait(false) prevents deadlocks if callers ever mistakenly block.' }
          ]
        },
        {
          id: 'cs-db-efcore',
          title: 'Databases in .NET (ADO.NET Parameters, Dapper & EF Core)',
          chapterTitle: 'Chapter 6: Production .NET',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['DbContext & LINQ queries', 'AsNoTracking() read performance', 'Parameterized SQL vs N+1', 'Dapper micro-ORM'],
          shortSummary: 'Query relational databases safely in C# with EF Core LINQ, AsNoTracking() reads, and parameterized queries.',
          whyImportant: 'Using `FromSqlRaw($"... {user}")` causes SQL injection even inside EF Core, and skipping `.AsNoTracking()` slows read APIs!',
          realWorldUse: 'ASP.NET Core PostgreSQL/SQL Server backends with EF Core and Dapper.',
          explanation: [
            'Entity Framework Core translates C# LINQ queries (`db.Users.Where(u => u.Active).AsNoTracking().ToListAsync(ct)`) directly into parameterized SQL.',
            'Add `.AsNoTracking()` on read-only queries so EF skips change-tracker snapshot overhead, and use `FromSqlInterpolated($"SELECT * WHERE id = {id}")` if dropping to raw SQL so parameters stay safe!'
          ],
          howItWorks: 'Interpolated FromSql turns C# `$"{val}"` holes into SQL `@p0` parameters automatically, NOT string concatenation!',
          syntax: 'var users = await db.Users\n  .AsNoTracking()\n  .Where(u => u.Active)\n  .ToListAsync(ct);',
          keyRules: ['Use .AsNoTracking() on read-only EF Core queries.', 'Never pass concatenated strings into FromSqlRaw—use FromSql / FromSqlInterpolated.', 'Use eager `.Include()` or `.Select()` DTO projection to prevent N+1 query loops.'],
          commonMistakes: ['Calling `FromSqlRaw($"SELECT * FROM Users WHERE Id={id}")` (SQL Injection vulnerability!).', 'Loading entire entity columns when only returning 2 fields via `.Select(...)`.'],
          terminology: [
            { term: 'AsNoTracking()', definition: 'EF Core query option skipping change-tracker snapshots on read-only queries.' },
            { term: 'N+1 Query Problem', definition: 'Triggering 1 parent query + N lazy-loaded child queries inside a loop instead of 1 JOIN.' }
          ],
          code: 'using System.Linq;\nvar rows = new[] { new Row(1, "Ada", true), new Row(2, "Bob", false) };\nvar active = rows.Where(r => r.Active).Select(r => r.Name).ToList();\nConsole.WriteLine(string.Join(",", active));\n\nrecord Row(int Id, string Name, bool Active);',
          expectedOutput: 'Ada',
          lineByLine: [
            { line: 'rows.Where(r => r.Active).Select(r => r.Name)', explanation: 'Projects only needed columns cleanly like EF Core SQL SELECT Name WHERE Active=1.' }
          ],
          exercise: {
            title: 'DTO Projection Filter Simulation',
            question: 'Project Order(Id, Total, Paid) records filtering Paid==true and Total >= 50 into Id list, printing "101,103".',
            requirements: ['Use LINQ Where + Select'],
            starterCode: 'using System.Linq;\nvar orders = new[] { new Ord(101, 80m, true), new Ord(102, 20m, true), new Ord(103, 95m, true) };\n// Filter Paid && Total >= 50, project Id, join commas\nrecord Ord(int Id, decimal Total, bool Paid);',
            hint: 'var ids = orders.Where(o => o.Paid && o.Total >= 50m).Select(o => o.Id);',
            testCases: [{ input: '(none)', expectedOutput: '101,103' }],
            solutionCode: 'using System.Linq;\nvar orders = new[] { new Ord(101, 80m, true), new Ord(102, 20m, true), new Ord(103, 95m, true) };\nvar ids = orders.Where(o => o.Paid && o.Total >= 50m).Select(o => o.Id);\nConsole.WriteLine(string.Join(",", ids));\n\nrecord Ord(int Id, decimal Total, bool Paid);',
            solutionExplanation: 'Filtering before projecting maps straight into efficient SQL `SELECT Id FROM Orders WHERE ...`.'
          },
          mcqs: [
            { q: 'Why does adding `.AsNoTracking()` speed up read-only EF Core GET queries?', opts: ['Skips SQL indexes', 'Disables EF change-tracker snapshotting memory overhead for entities you will not update', 'Compresses JSON', 'Uses UDP'], ans: 1, exp: 'Read endpoints never call SaveChanges(), so tracking wastes RAM and CPU.' },
            { q: 'Which EF Core method turns `$"SELECT * FROM Users WHERE Name = {name}"` into safe parameterized `@p0` SQL automatically?', opts: ['FromSqlRaw', 'FromSql / FromSqlInterpolated', 'string.Format SQL', 'ExecuteUnsafe'], ans: 1, exp: 'FormattableString overloads extract arguments as DbParameters cleanly.' },
            { q: 'How do you fix an N+1 query inside a loop reading `order.Customer.Name` in EF Core?', opts: ['Disable async', 'Project needed columns via `.Select(...)` or `.Include(o => o.Customer)` in one query', 'Use GC.Collect()', 'Create 10 DbContexts'], ans: 1, exp: 'Projection selects only needed joined columns in one DB round-trip.' },
            { q: 'Why must `DbContext` be registered as `Scoped` (per HTTP request) rather than `Singleton` in ASP.NET Core?', opts: ['DbContext is NOT thread-safe across concurrent HTTP requests', 'Singleton uses SQLite only', 'Faster startup', 'Prevents LINQ'], ans: 0, exp: 'EF Core DbContext throws concurrency errors if shared across threads.' },
            { q: 'What micro-ORM gives direct SQL control mapping rows straight into C# records/classes cleanly?', opts: ['Dapper', 'Moq', 'xUnit', 'AutoMapper'], ans: 0, exp: 'Dapper maps parameterized SQL queries to C# POCOs cleanly at near-ADO.NET speed.' }
          ]
        },
        {
          id: 'cs-api-json',
          title: 'HTTP Clients (IHttpClientFactory) & System.Text.Json',
          chapterTitle: 'Chapter 6: Production .NET',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['System.Text.Json serialize/deserialize', 'PropertyNameCaseInsensitive', 'IHttpClientFactory vs new HttpClient', 'Web/Minimal API routes'],
          shortSummary: 'Serialize DTOs cleanly with System.Text.Json and prevent socket exhaustion using IHttpClientFactory.',
          whyImportant: 'Wrapping `new HttpClient()` inside a `using` block per request causes TIME_WAIT port exhaustion outages under load!',
          realWorldUse: 'ASP.NET Minimal APIs, microservice REST integrations, and typed API clients.',
          explanation: [
            '`System.Text.Json.JsonSerializer` is built directly into .NET with high-speed UTF-8 serialization (`JsonSerializer.Serialize(dto)` and `Deserialize<T>(json, opts)`).',
            'NEVER instantiate `new HttpClient()` inside loops or `using` blocks per HTTP call! Inject `IHttpClientFactory` or share a single `HttpClient` with `PooledConnectionLifetime` so sockets reuse cleanly.'
          ],
          howItWorks: 'Set `new JsonSerializerOptions { PropertyNameCaseInsensitive = true }` (or `JsonSerializerDefaults.Web`) for camelCase JSON <-> PascalCase C#.',
          syntax: 'var opts = new JsonSerializerOptions(JsonSerializerDefaults.Web);\nvar obj = JsonSerializer.Deserialize<UserDto>(json, opts);',
          keyRules: ['Use IHttpClientFactory (or static HttpClient with PooledConnectionLifetime), NEVER `using var c = new HttpClient();` per call!', 'Use JsonSerializerDefaults.Web for automatic camelCase JSON mapping.', 'Call response.EnsureSuccessStatusCode() before reading response body.'],
          commonMistakes: ['Creating `new HttpClient()` inside per-request `using` blocks exhausting ephemeral OS ports.', 'Allocating `new JsonSerializerOptions()` inside hot calls instead of reusing one static readonly instance (rebuilds metadata cache!).'],
          terminology: [
            { term: 'Socket Exhaustion', definition: 'Running out of OS TCP ports because disposed HttpClient sockets linger in TIME_WAIT.' },
            { term: 'JsonSerializerDefaults.Web', definition: 'Preset enabling camelCase naming and case-insensitive deserialization.' }
          ],
          code: 'using System.Text.Json;\nvar opts = new JsonSerializerOptions(JsonSerializerDefaults.Web);\nvar json = JsonSerializer.Serialize(new ApiRes("ok", 200), opts);\nConsole.WriteLine(json);\n\nrecord ApiRes(string Status, int Code);',
          expectedOutput: '{"status":"ok","code":200}',
          lineByLine: [
            { line: 'new JsonSerializerOptions(JsonSerializerDefaults.Web)', explanation: 'Configures standard camelCase web JSON naming cleanly.' },
            { line: 'JsonSerializer.Serialize(...)', explanation: 'Produces UTF-8 camelCase JSON cleanly.' }
          ],
          exercise: {
            title: 'Case-Insensitive JSON Deserializer',
            question: 'Deserialize `{"env":"prod","port":8080}` into `record Settings(string Env, int Port)` using `JsonSerializerOptions(JsonSerializerDefaults.Web)` and print "prod:8080".',
            requirements: ['Use System.Text.Json.JsonSerializer.Deserialize'],
            starterCode: 'using System.Text.Json;\nstring raw = "{\\"env\\":\\"prod\\",\\"port\\":8080}";\n// Deserialize into Settings and print Env:Port\n\nrecord Settings(string Env, int Port);',
            hint: 'var s = JsonSerializer.Deserialize<Settings>(raw, new JsonSerializerOptions(JsonSerializerDefaults.Web));',
            testCases: [{ input: '(none)', expectedOutput: 'prod:8080' }],
            solutionCode: 'using System.Text.Json;\nstring raw = "{\\"env\\":\\"prod\\",\\"port\\":8080}";\nvar opts = new JsonSerializerOptions(JsonSerializerDefaults.Web);\nvar s = JsonSerializer.Deserialize<Settings>(raw, opts);\nConsole.WriteLine($"{s?.Env}:{s?.Port}");\n\nrecord Settings(string Env, int Port);',
            solutionExplanation: 'JsonSerializerDefaults.Web matches camelCase JSON keys automatically to PascalCase record properties.'
          },
          mcqs: [
            { q: 'Why does wrapping `using var client = new HttpClient();` inside every request crash high-traffic servers?', opts: ['Memory leak only', 'OS TCP port / socket exhaustion from TIME_WAIT sockets', 'Deadlocks async', 'Blocks JSON'], ans: 1, exp: 'Reuse HttpClient via IHttpClientFactory so underlying connection pools stay alive.' },
            { q: 'Why reuse a static readonly `JsonSerializerOptions` instance instead of calling `new JsonSerializerOptions()` on every Deserialize?', opts: ['Required syntax', 'JsonSerializer caches reflection/metadata per options instance—creating new ones repeatedly degrades throughput', 'Prevents null', 'Fixes dates'], ans: 1, exp: 'Caching options keeps serialization fast and allocation-light.' },
            { q: 'What preset makes System.Text.Json map C# PascalCase (`UserName`) cleanly to JSON `"userName"`?', opts: ['JsonSerializerDefaults.Web', 'Regex', 'UTF8Only', 'Strict'], ans: 0, exp: 'JsonSerializerDefaults.Web configures camelCase + case-insensitive reading + number handling.' },
            { q: 'What does `app.MapGet("/health", () => Results.Ok(new { ok = true }));` define?', opts: ['ASP.NET Core Minimal API HTTP GET endpoint', 'SQL migration', 'gRPC client', 'Console app'], ans: 0, exp: 'Minimal APIs define terse high-performance HTTP routes cleanly.' },
            { q: 'Why check `res.EnsureSuccessStatusCode()` before parsing API JSON?', opts: ['Avoids parsing HTML 502 error pages as empty DTO objects', 'Compresses TCP', 'Frees socket', 'Sets headers'], ans: 0, exp: 'Non-2xx responses carry error payloads rather than target DTOs.' }
          ]
        },
        {
          id: 'cs-aspnet-minimal-apis',
          title: 'ASP.NET Core Minimal APIs, Middleware & Validation',
          chapterTitle: 'Chapter 6: Production .NET',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['WebApplication.CreateBuilder', 'MapGet / MapPost TypedResults', 'Middleware ordering', 'Endpoint filters'],
          shortSummary: 'Build fast ASP.NET Core Minimal API endpoints with TypedResults, DI service injection, and cleanly ordered middleware.',
          whyImportant: 'ASP.NET Core middleware order (`UseExceptionHandler` -> `UseAuthentication` -> `UseAuthorization` -> `MapControllers`) determines security and error handling!',
          realWorldUse: 'Cloud REST APIs, microservices, and OpenAPI/Swagger backends.',
          explanation: [
            'Minimal APIs map routes straight to handlers injecting services and route/body parameters cleanly (`app.MapGet("/users/{id}", (int id, IUserRepo repo) => ...)`).',
            'Return `TypedResults.Ok(dto)` / `TypedResults.NotFound()` for OpenAPI documentation accuracy and strongly typed unit tests!'
          ],
          howItWorks: 'Every HTTP request walks through registered middleware delegates sequentially and unwinds backwards cleanly.',
          syntax: 'app.MapGet("/items/{id:int}", (int id, IRepo r) =>\n  r.Find(id) is { } it ? TypedResults.Ok(it) : TypedResults.NotFound());',
          keyRules: ['Place ExceptionHandler FIRST in middleware pipeline, and Authentication BEFORE Authorization!', 'Return TypedResults in Minimal APIs for clean OpenAPI specs and testability.', 'Validate request DTO inputs at the boundary before hitting databases.'],
          commonMistakes: ['Calling `app.UseAuthorization()` BEFORE `app.UseAuthentication()` (everyone gets 401/403!).', 'Returning untyped anonymous objects making unit test assertions fragile.'],
          terminology: [
            { term: 'TypedResults', definition: 'ASP.NET Core 7+ strongly-typed IResult factory enabling compile-time status verification in tests.' },
            { term: 'Middleware Pipeline', definition: 'Ordered chain of request/response delegates (`app.Use...`) wrapping endpoints.' }
          ],
          code: '// Minimal API pattern simulation with TypedResult-style response selection\nstring RouteGet(int id) => id == 1 ? "200:{\\"id\\":1}" : "404:NotFound";\nConsole.WriteLine($"{RouteGet(1)} | {RouteGet(9)}");',
          expectedOutput: '200:{"id":1} | 404:NotFound',
          lineByLine: [
            { line: 'id == 1 ? "200:..." : "404:NotFound"', explanation: 'Models TypedResults.Ok vs TypedResults.NotFound HTTP status branching.' }
          ],
          exercise: {
            title: 'Minimal API Route Filter Guard',
            question: 'Write string HandlePost(string? name) returning "400:MissingName" if string.IsNullOrWhiteSpace(name), else $"201:{name.Trim()}"; print results for "" and " Ada " -> "400:MissingName | 201:Ada".',
            requirements: ['Check IsNullOrWhiteSpace', 'Trim non-empty input'],
            starterCode: 'string HandlePost(string? name) {\n  // Return 400 or 201 cleanly\n  return "";\n}\nConsole.WriteLine($"{HandlePost("")} | {HandlePost(" Ada ")}");',
            hint: 'return string.IsNullOrWhiteSpace(name) ? "400:MissingName" : $"201:{name.Trim()}";',
            testCases: [{ input: '(none)', expectedOutput: '400:MissingName | 201:Ada' }],
            solutionCode: 'string HandlePost(string? name) {\n  return string.IsNullOrWhiteSpace(name) ? "400:MissingName" : $"201:{name.Trim()}";\n}\nConsole.WriteLine($"{HandlePost("")} | {HandlePost(" Ada ")}");',
            solutionExplanation: 'Validates boundary DTO cleanly before returning 201 Created.'
          },
          mcqs: [
            { q: 'What critical order MUST `app.UseAuthentication()` and `app.UseAuthorization()` follow in ASP.NET Core?', opts: ['Authorization first', 'UseAuthentication() BEFORE UseAuthorization() so HttpContext.User is populated first', 'Random order', 'After app.Run()'], ans: 1, exp: 'Authorization checks roles/claims established by Authentication.' },
            { q: 'Why prefer `TypedResults.Ok(user)` over `Results.Ok(user)` in .NET 7+ Minimal APIs?', opts: ['Emits OpenAPI schema metadata automatically AND lets unit tests assert `Ok<User>` strongly', 'Skips JSON serialization', 'Disables HTTPS', 'Uses XML'], ans: 0, exp: 'TypedResults carries concrete generic return types cleanly.' },
            { q: 'How does ASP.NET Minimal API distinguish a route parameter vs an injected DI service in handler args?', opts: ['Special keywords only', 'Matches known DI service interfaces (`IRepo`) automatically from container and scalars/DTOs from route/query/JSON body', 'Order must be alphabetical', 'Everything comes from body'], ans: 1, exp: 'Parameter binding checks DI container and attributes like `[FromServices]`/`[FromBody]`.' },
            { q: 'Which middleware should be registered near the VERY TOP of Program.cs so unhandled errors return safe ProblemDetails JSON without stack leaks?', opts: ['UseStaticFiles', 'UseExceptionHandler / custom global error handler', 'MapGet', 'UseCors'], ans: 1, exp: 'Outer exception middleware catches exceptions thrown by every inner middleware and endpoint.' },
            { q: 'What problem does `app.MapGroup("/api/v1")` solve cleanly in Minimal APIs?', opts: ['Compiles CSS', 'Applies shared URL prefix, auth policies, and filters across a group of endpoints cleanly', 'Runs DB migrations', 'Caches RAM'], ans: 1, exp: 'Route groups eliminate repeated URL prefixes and auth metadata.' }
          ]
        },
        {
          id: 'cs-testing-clean',
          title: 'Unit Testing (xUnit) & Clean C# Best Practices',
          chapterTitle: 'Chapter 6: Production .NET',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['xUnit [Fact] & [Theory]/[InlineData]', 'Arrange-Act-Assert', 'Roslyn analyzers', 'Clean C# idioms'],
          shortSummary: 'Test parameterized business cases cleanly using xUnit [Theory]/[InlineData] and Roslyn compiler analyzers.',
          whyImportant: 'One [Theory] method with [InlineData] replaces 6 copy-pasted test methods while testing edge cases systematically.',
          realWorldUse: 'CI `dotnet test`, ASP.NET WebApplicationFactory integration tests, and FluentAssertions.',
          explanation: [
            'In xUnit, mark single tests `[Fact]` and parameterized data-driven tests `[Theory]` paired with `[InlineData(...)]`.',
            'Keep tests structured in clear **Arrange – Act – Assert** sections, enable `<AnalysisLevel>latest</AnalysisLevel>`, and treat nullable warnings cleanly.'
          ],
          howItWorks: 'xUnit creates a brand-new test class instance per test method, preventing cross-test shared-state bugs.',
          syntax: '[Theory]\n[InlineData(-5, 0)]\n[InlineData(150, 100)]\npublic void Clamp_HandlesBounds(int input, int expected) => Assert.Equal(expected, Clamp(input));',
          keyRules: ['Use [Theory] + [InlineData] for boundary value testing.', 'Follow Arrange -> Act -> Assert clarity.', 'Treat warnings and nullable safety strictly across CI builds.'],
          commonMistakes: ['Testing static global mutable state across tests (order-dependent flakes!).', 'Skipping negative/boundary edge inputs (0, null, int.MaxValue).'],
          terminology: [
            { term: '[Theory] + [InlineData]', definition: 'xUnit parameterized test running one method cleanly across multiple case tuples.' },
            { term: 'Arrange-Act-Assert', definition: 'Three-part test structure separating setup, execution, and verification.' }
          ],
          code: 'int Clamp(int x) => Math.Clamp(x, 0, 100);\nbool pass = Clamp(-5) == 0 && Clamp(42) == 42 && Clamp(200) == 100;\nConsole.WriteLine($"TestsPass={pass}");',
          expectedOutput: 'TestsPass=True',
          lineByLine: [
            { line: 'Math.Clamp(x, 0, 100)', explanation: 'Built-in .NET helper bounding numeric values cleanly.' },
            { line: 'Clamp(-5) == 0 ...', explanation: 'Verifies lower, interior, and upper boundary values.' }
          ],
          exercise: {
            title: 'Parameterized Test Helper Check',
            question: 'Write bool IsValidPin(string s) returning s.Length == 4 && s.All(char.IsDigit); verify ("1234"==true, "12a4"==false, "99"==false) and print "3/3".',
            requirements: ['Use LINQ All(char.IsDigit)', 'Verify all 3 boundary cases'],
            starterCode: 'using System.Linq;\nbool IsValidPin(string s) => false;\n// Verify "1234", "12a4", "99" and print "3/3"\n',
            hint: 's.Length == 4 && s.All(char.IsDigit)',
            testCases: [{ input: '(none)', expectedOutput: '3/3' }],
            solutionCode: 'using System.Linq;\nbool IsValidPin(string s) => s.Length == 4 && s.All(char.IsDigit);\nint ok = 0;\nif (IsValidPin("1234")) ok++;\nif (!IsValidPin("12a4")) ok++;\nif (!IsValidPin("99")) ok++;\nConsole.WriteLine($"{ok}/3");',
            solutionExplanation: 'LINQ All(char.IsDigit) keeps validation concise and boundary tests prove accuracy.'
          },
          mcqs: [
            { q: 'Which xUnit attribute pair runs one test method multiple times with different argument tuples?', opts: ['[TestCase]', '[Theory] with [InlineData(...)]', '[Fact] with [Repeat]', '[Suite]'], ans: 1, exp: 'xUnit separates single [Fact] from parameterized [Theory].' },
            { q: 'Why does xUnit construct a fresh test class instance before EACH test method?', opts: ['Faster JIT', 'Prevents accidental field state leakage between tests', 'Required for async', 'Saves RAM'], ans: 1, exp: 'Test isolation keeps suites order-independent.' },
            { q: 'Which built-in .NET static helper cleanly clamps numeric values into `[min, max]`?', opts: ['Math.Bound', 'Math.Clamp(v, min, max)', 'Math.Min(Max())', 'Clamp.Range'], ans: 1, exp: 'Math.Clamp handles int, long, double, and decimal.' },
            { q: 'When testing ASP.NET Core HTTP routes end-to-end in memory without live sockets, what utility ships in `Microsoft.AspNetCore.Mvc.Testing`?', opts: ['WebApplicationFactory<Program>', 'HttpClient.Mock', 'KestrelStub', 'TestHostOnly'], ans: 0, exp: 'WebApplicationFactory boots the full ASP.NET pipeline in memory.' },
            { q: 'Why avoid `Assert.True(actual == expected)` in favor of `Assert.Equal(expected, actual)`?', opts: ['Equal prints BOTH actual and expected values in failure diffs automatically', 'True is deprecated', 'Equal skips nulls', 'Faster'], ans: 0, exp: 'Assert.Equal yields crystal-clear diagnostic diffs on CI failures.' }
          ]
        }
      ]
    },
    {
      id: 'cs-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Senior C#/.NET interview preparation plus Beginner, Intermediate, and Capstone C# projects.',
      topics: [
        {
          id: 'cs-interview-prep',
          title: 'Top C# / .NET Interview Questions (IEnumerable vs IQueryable, struct vs class, async)',
          chapterTitle: 'Chapter 7: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['IEnumerable vs IQueryable', 'class vs struct vs record', 'DI Lifetimes (Transient/Scoped/Singleton)', 'GC & IDisposable'],
          shortSummary: 'Master high-frequency .NET interviews: DI service lifetimes, IQueryable vs IEnumerable, async traps, and value/reference types.',
          whyImportant: 'Registering a Scoped EF DbContext inside a Singleton service causes a classic ASP.NET "captive dependency" crash!',
          realWorldUse: 'ASP.NET Core backend interviews and architecture reviews.',
          explanation: [
            'Memorize the 3 ASP.NET Core DI lifetimes clearly: **Transient** (new per injection), **Scoped** (1 per HTTP request—where DbContext lives!), **Singleton** (1 per process lifetime—must NEVER capture a Scoped dependency!).',
            'Contrast **IEnumerable** (in-memory LINQ delegates pulling rows into RAM first if evaluated locally) with **IQueryable** (Expression trees translated to SQL BEFORE rows leave the database).'
          ],
          howItWorks: 'Always verify captive dependencies (`ValidateScopes = true` in development DI container catches Scoped-in-Singleton bugs immediately).',
          syntax: 'builder.Services.AddScoped<AppDbContext>();\nbuilder.Services.AddSingleton<ICache, MemoryCache>();',
          keyRules: ['Never inject a Scoped service into a Singleton (Captive Dependency bug!).', 'Filter via IQueryable BEFORE calling ToList()/AsEnumerable() on databases.', 'Compare class (heap reference), struct (stack value), and record (value equality DTO).'],
          commonMistakes: ['Explaining `async/await` as spawning new background threads for I/O (I/O async uses zero thread while waiting on OS completion!).', 'Calling `.ToList()` on a DB table before `.Where()`.'],
          terminology: [
            { term: 'Captive Dependency', definition: 'Holding a short-lived Scoped service (like DbContext) inside a long-lived Singleton service.' },
            { term: 'Expression Tree', definition: 'Data representation of lambda code inspected by EF Core to emit SQL.' }
          ],
          code: 'IQueryable<int> fakeDb = new[] { 10, 20, 30 }.AsQueryable();\nvar res = fakeDb.Where(x => x >= 20).ToList();\nConsole.WriteLine($"QueryCount={res.Count}");',
          expectedOutput: 'QueryCount=2',
          lineByLine: [
            { line: '.AsQueryable()', explanation: 'Wraps source with Expression tree query provider.' },
            { line: '.Where(x => x >= 20).ToList()', explanation: 'Translates predicate cleanly before materializing result list.' }
          ],
          exercise: {
            title: 'Compare Record vs Class Equality',
            question: 'Demonstrate `new RecDto(1) == new RecDto(1)` (True) vs `new ClsDto(1) == new ClsDto(1)` (False) -> print "True False".',
            requirements: ['Define record RecDto and class ClsDto'],
            starterCode: '// Print equality comparison of RecDto vs ClsDto\n',
            hint: 'record RecDto(int Id); class ClsDto(int Id) { public int Id { get; } = Id; }',
            testCases: [{ input: '(none)', expectedOutput: 'True False' }],
            solutionCode: 'bool recEq = new RecDto(1) == new RecDto(1);\nbool clsEq = new ClsDto(1) == new ClsDto(1);\nConsole.WriteLine($"{recEq} {clsEq}");\n\nrecord RecDto(int Id);\nclass ClsDto(int Id) { public int Id { get; } = Id; }',
            solutionExplanation: 'Records compare values; reference classes compare object identity by default.'
          },
          mcqs: [
            { q: 'What is a "Captive Dependency" bug in ASP.NET Core Dependency Injection?', opts: ['Injecting a Singleton into Scoped', 'Injecting a Scoped service (e.g. DbContext) into a Singleton service so it never disposes per request', 'Using interfaces', 'Missing NuGet'], ans: 1, exp: 'A Singleton lives forever and traps the Scoped dependency across requests.' },
            { q: 'Does `await httpClient.GetStringAsync(url)` allocate a dedicated background OS thread while waiting for network packets?', opts: ['Yes, 1 thread per HTTP call', 'No—async I/O frees the thread completely until network I/O finishes via OS IOCP/epoll', 'Blocks thread pool', 'Only on Windows'], ans: 1, exp: 'That is literally why async scales to tens of thousands of concurrent connections!' },
            { q: 'What crucial difference divides `IQueryable<User>.Where(...)` from `IEnumerable<User>.Where(...)` on EF Core?', opts: ['No difference', 'IQueryable translates to SQL `WHERE` on the database; IEnumerable downloads ALL rows into .NET RAM first then filters!', 'IEnumerable is faster', 'IQueryable forbids lambdas'], ans: 1, exp: 'Keep filters on IQueryable until materializing the minimal needed rows.' },
            { q: 'Which DI lifetime creates ONE shared thread-safe instance across the whole application lifetime?', opts: ['Transient', 'Scoped', 'Singleton', 'PerThread'], ans: 2, exp: 'Singleton constructs once and serves all scopes.' },
            { q: 'What interface should an object holding unmanaged handles implement so `using` cleans it deterministically?', opts: ['ICloneable', 'IDisposable', 'IComparable', 'IEquatable'], ans: 1, exp: 'IDisposable + `using` ensures deterministic cleanup.' }
          ]
        },
        {
          id: 'cs-project-beginner',
          title: 'Project 1 (Beginner): Currency-Safe CLI Budget Tracker',
          chapterTitle: 'Chapter 7: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['decimal calculations', 'Immutable record entries', 'Switch category totals', 'LINQ GroupBy summary'],
          shortSummary: 'Build a zero-rounding-error expense tracker using C# records, `decimal` amounts, and LINQ category totals.',
          whyImportant: 'Combines decimal safety, immutable records, and LINQ grouping in clean modern .NET.',
          realWorldUse: 'Expense calculators, invoice summaries, and billing totals.',
          explanation: [
            'Define an immutable `record Expense(string Category, decimal Amount)` and aggregate category sums with `GroupBy(e => e.Category)`.',
            'Format totals with `$"{total:F2}"` for crisp financial receipts.'
          ],
          howItWorks: 'LINQ GroupBy partitions stream items cleanly into category buckets.',
          syntax: 'var byCat = expenses.GroupBy(e => e.Category).Select(g => new { g.Key, Sum = g.Sum(x => x.Amount) });',
          keyRules: ['Always use `decimal` for Expense amounts.', 'Validate `Amount > 0` before appending.', 'Sort category output deterministically via `OrderBy(g => g.Key)`.'],
          commonMistakes: ['Using `double` for money.', 'Assuming Dictionary/GroupBy preserves sorted alphabetical key order without OrderBy.'],
          terminology: [
            { term: 'GroupBy Projection', definition: 'Partitioning sequences into keyed groups followed by Sum/Count aggregation.' },
            { term: 'Record DTO', definition: 'Immutable value-equality entry item.' }
          ],
          code: 'using System.Linq;\nvar expenses = new Expense[] { new("Food", 12.50m), new("Tech", 40.00m), new("Food", 7.50m) };\nvar summary = expenses.GroupBy(e => e.Category).OrderBy(g => g.Key).Select(g => $"{g.Key}:{g.Sum(x => x.Amount):F2}");\nConsole.WriteLine(string.Join(" | ", summary));\n\nrecord Expense(string Category, decimal Amount);',
          expectedOutput: 'Food:20.00 | Tech:40.00',
          lineByLine: [
            { line: 'expenses.GroupBy(e => e.Category).OrderBy(g => g.Key)', explanation: 'Groups and sorts categories alphabetically.' },
            { line: '$"{g.Key}:{g.Sum(x => x.Amount):F2}"', explanation: 'Formats exact decimal sum to 2 places.' }
          ],
          exercise: {
            title: 'Top Spending Category Resolver',
            question: 'Group `new Entry[] { new("Cloud", 90m), new("Food", 30m), new("Cloud", 25m) }` and print top category name + sum -> "Cloud:115".',
            requirements: ['Use LINQ GroupBy + MaxBy/OrderByDescending'],
            starterCode: 'using System.Linq;\nvar list = new Entry[] { new("Cloud", 90m), new("Food", 30m), new("Cloud", 25m) };\n// Find highest total category\n\nrecord Entry(string Cat, decimal Amt);',
            hint: 'var top = list.GroupBy(x => x.Cat).Select(g => (Cat: g.Key, Sum: g.Sum(i => i.Amt))).MaxBy(x => x.Sum);',
            testCases: [{ input: '(none)', expectedOutput: 'Cloud:115' }],
            solutionCode: 'using System.Linq;\nvar list = new Entry[] { new("Cloud", 90m), new("Food", 30m), new("Cloud", 25m) };\nvar top = list.GroupBy(x => x.Cat)\n  .Select(g => (Cat: g.Key, Sum: g.Sum(i => i.Amt)))\n  .MaxBy(x => x.Sum);\nConsole.WriteLine($"{top.Cat}:{top.Sum}");\n\nrecord Entry(string Cat, decimal Amt);',
            solutionExplanation: 'Groups cleanly and finds the highest spending bucket in O(n) via MaxBy.'
          },
          mcqs: [
            { q: 'Why does `decimal` guarantee `"12.50m + 7.50m"` sums without floating noise?', opts: ['Uses 64-bit integer cents internally', '128-bit base-10 floating decimal representation', 'Always rounds down', 'Static strings'], ans: 1, exp: 'Base-10 representation stores exact decimal fractions.' },
            { q: 'Which LINQ method finds the grouped bucket with maximum sum in a single linear pass?', opts: ['Sort().Last()', 'MaxBy(g => g.Sum)', 'OrderBy()', 'First()'], ans: 1, exp: 'MaxBy (.NET 6+) skips O(n log n) sorting.' },
            { q: 'What does format specifier `:F2` output for `20m`?', opts: ['20', '20.00', '$20', '20%'], ans: 1, exp: 'F2 forces fixed 2 fractional digits.' },
            { q: 'Why add `.OrderBy(g => g.Key)` before formatting GroupBy summaries?', opts: ['Required to sum', 'Makes displayed category ordering deterministic across platforms/runs', 'Avoids nulls', 'Saves RAM'], ans: 1, exp: 'Deterministic ordering simplifies UX and snapshot testing.' },
            { q: 'Should Expense records verify `Amount > 0` before adding to ledger?', opts: ['Yes, validate inputs early', 'No, let negative totals silently skew spending', 'Only for ints', 'Only in async'], ans: 0, exp: 'Guard domain preconditions cleanly.' }
          ]
        },
        {
          id: 'cs-project-intermediate',
          title: 'Project 2 (Intermediate): LINQ Order Analytics & Discount Pipeline',
          chapterTitle: 'Chapter 7: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 12,
          subtopics: ['Order DTOs & Strategy interface', 'Discount rules', 'LINQ analytics aggregation', 'JSON output summary'],
          shortSummary: 'Build a testable Order Analytics Engine pairing IPricingStrategy dependency injection, decimal math, and LINQ reporting.',
          whyImportant: 'Bridges clean OOP interface strategies with real LINQ analytics pipelines.',
          realWorldUse: 'E-commerce pricing engines and checkout API services.',
          explanation: [
            'Inject `IDiscountPolicy` into `OrderCalculator` rather than hardcoding `if (tier == ...)` branches across controllers.',
            'Aggregate fulfilled orders cleanly using LINQ without mutating original order records (`with` expression).'
          ],
          howItWorks: 'Strategy interfaces keep business pricing rules composable and easy to test.',
          syntax: 'interface IDiscountPolicy { decimal Apply(decimal subtotal); }',
          keyRules: ['Keep pricing rules behind clean strategy interfaces.', 'Use `decimal` with `Math.Round(val, 2, MidpointRounding.AwayFromZero)` when computing discounts.', 'Ignore cancelled/unpaid orders cleanly inside LINQ filters.'],
          commonMistakes: ['Mutating shared order objects in-place instead of projecting discounted DTO totals.', 'Hardcoding coupon rules inside controllers.'],
          terminology: [
            { term: 'Strategy Pattern', definition: 'Encapsulating interchangeable algorithms (like discount rules) behind a common interface.' },
            { term: 'MidpointRounding.AwayFromZero', definition: 'Standard commercial rounding (2.345 -> 2.35) vs default banker rounding.' }
          ],
          code: 'using System.Linq;\nIDiscount vip = new PctDiscount(0.10m);\nOrder[] orders = [new(1, 100m, true), new(2, 50m, false)];\ndecimal net = orders.Where(o => o.Paid).Sum(o => vip.Apply(o.Total));\nConsole.WriteLine($"Net={net:F2}");\n\nrecord Order(int Id, decimal Total, bool Paid);\ninterface IDiscount { decimal Apply(decimal amt); }\nsealed class PctDiscount(decimal rate) : IDiscount {\n  public decimal Apply(decimal amt) => decimal.Round(amt * (1m - rate), 2);\n}',
          expectedOutput: 'Net=90.00',
          lineByLine: [
            { line: 'orders.Where(o => o.Paid).Sum(o => vip.Apply(o.Total))', explanation: 'Filters paid orders and runs injected discount policy cleanly.' }
          ],
          exercise: {
            title: 'Tiered Threshold Discount Policy',
            question: 'Implement `ThresholdDiscount : IDiscount` giving 15m off when amt >= 100m else 0m off; run on orders [120m, 40m] and print total "145.00".',
            requirements: ['Implement IDiscount interface cleanly', 'Sum applied totals'],
            starterCode: 'using System.Linq;\nIDiscount rule = new ThresholdDiscount();\ndecimal[] amts = [120m, 40m];\nConsole.WriteLine($"{amts.Sum(a => rule.Apply(a)):F2}");\n\ninterface IDiscount { decimal Apply(decimal amt); }\n// Implement ThresholdDiscount\n',
            hint: 'sealed class ThresholdDiscount : IDiscount { public decimal Apply(decimal amt) => amt >= 100m ? amt - 15m : amt; }',
            testCases: [{ input: '(none)', expectedOutput: '145.00' }],
            solutionCode: 'using System.Linq;\nIDiscount rule = new ThresholdDiscount();\ndecimal[] amts = [120m, 40m];\nConsole.WriteLine($"{amts.Sum(a => rule.Apply(a)):F2}");\n\ninterface IDiscount { decimal Apply(decimal amt); }\nsealed class ThresholdDiscount : IDiscount {\n  public decimal Apply(decimal amt) => amt >= 100m ? amt - 15m : amt;\n}',
            solutionExplanation: '120 -> 105, 40 -> 40, totaling 145.00 cleanly behind IDiscount.'
          },
          mcqs: [
            { q: 'Why pass `IDiscount` into `CheckoutService` rather than writing a giant `switch (coupon)` inside CheckoutService?', opts: ['Eliminates interfaces', 'Open/Closed Principle: new coupon policies plug in without touching CheckoutService code', 'Skips decimals', 'Faster JSON'], ans: 1, exp: 'Strategy interfaces make pricing rules modular and independently testable.' },
            { q: 'What rounding mode does `decimal.Round(2.345m, 2)` use by default in .NET if omitted?', opts: ['AwayFromZero (2.35)', 'ToEven / Banker rounding (2.34!)', 'Truncate', 'Ceiling'], ans: 1, exp: 'Specify MidpointRounding.AwayFromZero explicitly for standard retail rounding.' },
            { q: 'Why compute discounted totals inside `.Sum(...)` or DTO projection rather than mutating source `Order` entities?', opts: ['Preserves audit trail of original order prices', 'Mutable properties cannot add', 'Faster disk', 'Required by GC'], ans: 0, exp: 'Immutable records protect raw ledger audit history.' },
            { q: 'What happens if `amts` is empty in `amts.Sum(a => rule.Apply(a))`?', opts: ['Throws InvalidOperationException', 'Returns 0m cleanly', 'Returns null', 'Returns -1m'], ans: 1, exp: 'LINQ Sum returns 0 on empty collections cleanly.' },
            { q: 'Which keyword marks `ThresholdDiscount` sealed against accidental inheritance?', opts: ['final', 'sealed', 'locked', 'static'], ans: 1, exp: 'C# uses `sealed` (Java uses `final`).' }
          ]
        },
        {
          id: 'cs-project-capstone',
          title: 'Project 3 (Capstone): Async Rate-Limited Worker Queue & Health JSON',
          chapterTitle: 'Chapter 7: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 14,
          subtopics: ['System.Threading.Channels', 'SemaphoreSlim concurrency cap', 'Async producer/consumer', 'JSON metrics report'],
          shortSummary: 'Architect a bounded async background job processor using `Channel<T>` and `System.Text.Json` observability.',
          whyImportant: 'Channels (`System.Threading.Channels`) are modern .NET’s gold-standard lock-free async producer/consumer queue.',
          realWorldUse: 'ASP.NET BackgroundService email/webhook queues and rate-limited API scrapers.',
          explanation: [
            '`Channel.CreateBounded<Job>(100)` applies backpressure cleanly with zero polling (`await foreach (var job in ch.Reader.ReadAllAsync(ct))`).',
            'Call `ch.Writer.Complete()` when producers finish so consumers exit their async loop cleanly.'
          ],
          howItWorks: 'Producers await `WriteAsync`; workers await `ReadAllAsync` concurrently; metrics serialize via System.Text.Json.',
          syntax: 'var ch = Channel.CreateBounded<int>(16);\nawait ch.Writer.WriteAsync(jobId, ct);',
          keyRules: ['Always use bounded channels (`CreateBounded`) in production to prevent unbounded RAM OOM spikes!', 'Call `Writer.Complete()` so consumer `ReadAllAsync` loops terminate cleanly.', 'Cap outbound concurrent I/O workers via `SemaphoreSlim` or worker count.'],
          commonMistakes: ['Using `CreateUnbounded` when producers outpace consumers (OOM crash!).', 'Forgetting `Writer.Complete()` leaving consumer tasks waiting forever.'],
          terminology: [
            { term: 'Channel<T>', definition: 'High-performance thread-safe async producer/consumer pipeline in System.Threading.Channels.' },
            { term: 'Backpressure', definition: 'Slowing producers cleanly via bounded capacity waits when consumers are saturated.' }
          ],
          code: 'using System.Text.Json;\nusing System.Threading.Channels;\n\nvar ch = Channel.CreateBounded<int>(4);\nawait ch.Writer.WriteAsync(10);\nawait ch.Writer.WriteAsync(20);\nch.Writer.Complete();\nint processed = 0, sum = 0;\nawait foreach (int id in ch.Reader.ReadAllAsync()) { processed++; sum += id; }\nConsole.WriteLine(JsonSerializer.Serialize(new { processed, sum }));',
          expectedOutput: '{"processed":2,"sum":30}',
          lineByLine: [
            { line: 'Channel.CreateBounded<int>(4)', explanation: 'Creates bounded async queue supporting backpressure.' },
            { line: 'ch.Writer.Complete();', explanation: 'Signals EOF so consumer async foreach finishes cleanly.' },
            { line: 'await foreach (int id in ch.Reader.ReadAllAsync())', explanation: 'Consumes queued work asynchronously without polling.' }
          ],
          exercise: {
            title: 'Bounded Channel Job Accumulator',
            question: 'Write items 5, 10, 15 into Channel.CreateBounded<int>(5), call Writer.Complete(), consume with `await foreach`, and print sum "30".',
            requirements: ['Use Channel.CreateBounded<int>', 'Call Writer.Complete()'],
            starterCode: 'using System.Threading.Channels;\nvar ch = Channel.CreateBounded<int>(5);\n// Write 5, 10, 15, complete writer, await foreach sum\n',
            hint: 'await ch.Writer.WriteAsync(5); ... ch.Writer.Complete(); await foreach (var n in ch.Reader.ReadAllAsync()) sum += n;',
            testCases: [{ input: '(none)', expectedOutput: '30' }],
            solutionCode: 'using System.Threading.Channels;\nvar ch = Channel.CreateBounded<int>(5);\nawait ch.Writer.WriteAsync(5);\nawait ch.Writer.WriteAsync(10);\nawait ch.Writer.WriteAsync(15);\nch.Writer.Complete();\nint sum = 0;\nawait foreach (int n in ch.Reader.ReadAllAsync()) sum += n;\nConsole.WriteLine(sum);',
            solutionExplanation: 'Bounded async channel processes all 3 queued messages and terminates cleanly on Complete().'
          },
          mcqs: [
            { q: 'Why prefer `Channel.CreateBounded<T>(cap)` over `CreateUnbounded<T>()` in ASP.NET BackgroundService queues?', opts: ['Faster GC', 'Applies backpressure so sudden request bursts cannot cause OutOfMemory crashes', 'Supports strings', 'Requires no await'], ans: 1, exp: 'Bounded queues protect server RAM.' },
            { q: 'What happens to `await foreach (var item in ch.Reader.ReadAllAsync(ct))` if `ch.Writer.Complete()` is never called?', opts: ['Exits automatically on empty', 'Waits forever (unless CancellationToken cancels)', 'Throws immediately', 'Drops messages'], ans: 1, exp: 'ReadAllAsync stops once the channel completes and drains.' },
            { q: 'Which synchronization primitive bounds max concurrent async operations (`await sem.WaitAsync()`) since `lock()` forbids `await` inside?', opts: ['Mutex', 'SemaphoreSlim', 'Monitor.Enter', 'SpinLock'], ans: 1, exp: 'SemaphoreSlim.WaitAsync() awaits cleanly without blocking threads.' },
            { q: 'Why is C# `lock (obj) { await Foo(); }` forbidden by the compiler?', opts: ['No reason', 'Monitor locks have thread-affinity and cannot unlock across thread switches after `await`', 'Only works in structs', 'Throws at runtime'], ans: 1, exp: 'Use SemaphoreSlim for async critical sections.' },
            { q: 'Which base class hosts long-running background channel workers inside ASP.NET Core?', opts: ['ControllerBase', 'BackgroundService', 'DbContext', 'Middleware'], ans: 1, exp: 'BackgroundService executes ExecuteAsync(stoppingToken) cleanly with graceful shutdown.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'cs-proj-budget',
      title: 'Decimal-Safe CLI Expense & Budget Tracker',
      difficulty: 'Beginner',
      overview: 'Build a rounding-safe expense tracker combining immutable C# records, `decimal` currency arithmetic, and LINQ category aggregations.',
      objectives: ['Apply `decimal` financial arithmetic cleanly', 'Group records with LINQ GroupBy/OrderBy'],
      requiredConcepts: ['decimal', 'records', 'LINQ GroupBy', 'String formatting'],
      steps: [
        'Define immutable `record Expense(string Category, decimal Amount)`.',
        'Validate amounts > 0 and categorize expenses cleanly.',
        'Format deterministic alphabetical totals using `$"{sum:F2}"`.'
      ],
      sourceCode: 'using System.Linq;\nvar list = new Expense[] { new("Food", 12.50m), new("Tech", 40.00m), new("Food", 7.50m) };\nforeach (var g in list.GroupBy(x => x.Category).OrderBy(x => x.Key))\n  Console.WriteLine($"{g.Key}:{g.Sum(i => i.Amount):F2}");\nrecord Expense(string Category, decimal Amount);',
      expectedResult: 'Food:20.00\nTech:40.00',
      explanation: 'Eliminates floating-point drift using .NET 128-bit decimal.',
      extensions: ['Export summary to JSON via System.Text.Json.', 'Add monthly budget threshold warnings.'],
      languageLabel: 'C#'
    },
    {
      id: 'cs-proj-orders',
      title: 'LINQ Order Analytics & Pricing Strategy Utility',
      difficulty: 'Intermediate',
      overview: 'Analyze paid customer orders using Dependency-Injected discount strategies, LINQ projections, and immutable record results.',
      objectives: ['Decouple pricing strategies behind interfaces', 'Aggregate collections via LINQ'],
      requiredConcepts: ['Interfaces', 'LINQ', 'decimal.Round', 'Records'],
      steps: [
        'Declare `IDiscount` pricing interface and implement `PctDiscount` / `ThresholdDiscount`.',
        'Filter valid paid orders with LINQ `.Where(o => o.Paid)`.',
        'Compute exact discounted revenue totals cleanly.'
      ],
      sourceCode: 'using System.Linq;\nIDiscount vip = new PctDiscount(0.1m);\nvar orders = new Order[] { new(1, 100m, true), new(2, 50m, false) };\nConsole.WriteLine($"{orders.Where(o => o.Paid).Sum(o => vip.Apply(o.Total)):F2}");\nrecord Order(int Id, decimal Total, bool Paid);\ninterface IDiscount { decimal Apply(decimal a); }\nsealed class PctDiscount(decimal r) : IDiscount { public decimal Apply(decimal a) => decimal.Round(a * (1m - r), 2); }',
      expectedResult: '90.00',
      explanation: 'Demonstrates clean testable C# architecture with LINQ aggregation.',
      extensions: ['Wrap inside an ASP.NET Minimal API route.', 'Add async order repository mocking in xUnit.'],
      languageLabel: 'C#'
    },
    {
      id: 'cs-proj-channel-worker',
      title: 'Bounded Async Channel Worker Pipeline & Metrics API',
      difficulty: 'Advanced',
      overview: 'Engineer a backpressure-safe async producer/consumer job pipeline using `System.Threading.Channels` and System.Text.Json telemetry.',
      objectives: ['Handle backpressure with CreateBounded<T>', 'Terminate async loops gracefully with Writer.Complete()'],
      requiredConcepts: ['Channels', 'async/await', 'CancellationToken', 'System.Text.Json'],
      steps: [
        'Initialize `Channel.CreateBounded<Job>(capacity)` for memory safety.',
        'Enqueue async work items and call `Writer.Complete()` on shutdown.',
        'Consume via `await foreach (var job in ch.Reader.ReadAllAsync(ct))` and emit JSON metrics.'
      ],
      sourceCode: 'using System.Text.Json;\nusing System.Threading.Channels;\nvar ch = Channel.CreateBounded<int>(4);\nawait ch.Writer.WriteAsync(10); await ch.Writer.WriteAsync(20); ch.Writer.Complete();\nint processed = 0, sum = 0;\nawait foreach (int v in ch.Reader.ReadAllAsync()) { processed++; sum += v; }\nConsole.WriteLine(JsonSerializer.Serialize(new { processed, sum }));',
      expectedResult: '{"processed":2,"sum":30}',
      explanation: 'Standard .NET 8 pattern powering resilient ASP.NET BackgroundServices.',
      extensions: ['Add `SemaphoreSlim` concurrency throttle across worker consumers.', 'Expose `/metrics` Minimal API endpoint.'],
      languageLabel: 'C#'
    }
  ]
};
