import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2GoCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Go', 'simulated', [
    {
      id: 'go-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Go design philosophy, Go modules & tooling, syntax & formatting (gofmt), variables (:=), types, type conversions, fmt I/O, operators, and UTF-8 strings.',
      topics: [
        {
          id: 'go-intro-uses',
          title: 'Introduction to Go, Static Binaries & Cloud Systems',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Fast native compilation', 'Goroutines & CSP concurrency', 'Docker, Kubernetes & Cloud CLI ecosystems', 'Explicit simplicity'],
          shortSummary: 'Go compiles rapidly into single zero-dependency static machine binaries built for cloud services, CLIs, and high-concurrency networking.',
          whyImportant: 'Go eliminates heavy runtime VMs and dependency conflicts while making concurrent backend servers fast and readable across large teams.',
          realWorldUse: 'Kubernetes, Docker, Terraform, Prometheus, Caddy, and cloud REST/gRPC microservices.',
          explanation: [
            'Created at Google for large-scale systems, Go combines C-like static native binary speed with fast compilation, garbage collection, and built-in concurrency (`go` + channels).',
            'Go deliberately avoids complex inheritance hierarchies and hidden exceptions—favoring explicit error values, composition, and `gofmt` uniform code style.'
          ],
          howItWorks: '`go build` compiles packages straight into a standalone native binary executable.',
          syntax: 'package main\nimport "fmt"\nfunc main() { fmt.Println("Go Ready") }',
          keyRules: ['Every runnable program starts in `package main` with `func main()`.', 'Use `gofmt` / editor format-on-save automatically so formatting never causes debates.', 'Keep dependencies isolated cleanly inside `go.mod` modules.'],
          commonMistakes: ['Declaring an unused variable or unused `import` (Go rejects unused locals and imports as compile errors!).', 'Placing opening `{` on a new line below `func main()` (`gofmt` semicolon insertion forbids it!).'],
          terminology: [
            { term: 'gofmt', definition: 'Official zero-config Go code formatter shipped inside every Go toolchain.' },
            { term: 'Static Binary', definition: 'Single self-contained OS executable bundling runtime and dependencies with zero VM install.' }
          ],
          code: 'package main\nimport "fmt"\nfunc main() {\n    fmt.Println("Go Static Binary Ready")\n}',
          expectedOutput: 'Go Static Binary Ready',
          lineByLine: [
            { line: 'package main', explanation: 'Marks executable entry package.' },
            { line: 'func main() {', explanation: 'Opening brace MUST stay on the same line due to automatic semicolon rules.' }
          ],
          exercise: {
            title: 'First Compilable Go Banner',
            question: 'Write a valid Go `package main` program printing `"CodePulse Go"` cleanly via `fmt.Println`.',
            requirements: ['Include package main, import "fmt", and func main()'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    // Print CodePulse Go\n}',
            hint: 'fmt.Println("CodePulse Go")',
            testCases: [{ input: '(none)', expectedOutput: 'CodePulse Go' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    fmt.Println("CodePulse Go")\n}',
            solutionExplanation: 'Standard minimal Go executable printing cleanly to stdout.'
          },
          mcqs: [
            { q: 'Why does Go fail to compile if `func main()` puts `{` on the next line below the signature?', opts: ['RAM limit', 'Go’s lexer inserts implicit semicolons automatically at line ends—breaking `func main(); {`!', 'OS restriction', 'gofmt crash'], ans: 1, exp: 'Keep opening `{` on the exact same line as `func`, `if`, and `for`.' },
            { q: 'What happens when a Go function leaves an imported package or local variable unused?', opts: ['Warning only', 'Strict compile-time error forcing clean dead-code removal', 'Auto-deleted silently', 'Slows GC'], ans: 1, exp: 'Go treats unused imports and locals as build errors.' },
            { q: 'How does Go export a function, struct, or field cleanly to OTHER packages?', opts: ['export keyword', 'Capitalize its first letter (`ExportedFunc`, `User.Name`)', 'public keyword', 'header files'], ans: 1, exp: 'Capitalized identifier = exported/public; lowercase = package-private.' },
            { q: 'Which single command builds AND runs a quick Go file directly during development?', opts: ['go exec main.go', 'go run main.go', 'gcc main.go', 'go compile'], ans: 1, exp: '`go run` compiles to temp and executes smoothly.' },
            { q: 'Why do Docker images shipping Go microservices frequently weigh < 20 MB?', opts: ['No compression', 'Go compiles into a static binary running cleanly inside `scratch` / `distroless` without Node/JVM runtime!', 'Strips strings', 'Browser runtime'], ans: 1, exp: 'Zero runtime dependencies make minimal multi-stage Docker containers effortless.' }
          ]
        },
        {
          id: 'go-setup-syntax',
          title: 'Go Toolchain (`go mod`, `go fmt`, `go vet`) & Program Syntax',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['go mod init & go.sum', 'go vet static checks', 'Exported PascalCase vs unexported camelCase', 'Comments & GoDoc'],
          shortSummary: 'Manage dependencies with `go.mod`, catch hidden bugs via `go vet`, and follow Go’s clean capitalization visibility rules.',
          whyImportant: 'Knowing Go’s built-in tooling (`go fmt`, `go vet`, `go test`, `go mod tidy`) makes third-party lint/build setup practically unnecessary.',
          realWorldUse: 'CI pipelines running `go vet ./...` and `go mod tidy`, plus GoDoc library documentation.',
          explanation: [
            'Initialize every project with `go mod init github.com/org/app` and clean dependencies using `go mod tidy`.',
            'Visibility uses ZERO keywords: an identifier starting with an **Uppercase** letter (`ServeHTTP`) is exported publicly across packages; lowercase (`parseHeader`) stays unexported inside the package.'
          ],
          howItWorks: '`go vet ./...` analyzes AST patterns like mismatched `fmt.Printf` format verbs (`%d` on a `string`) before runtime.',
          syntax: '// Exported constant vs package-private helper:\nconst MaxPort = 65535\nfunc clamp(n int) int { return n }',
          keyRules: ['Start every repo cleanly with `go mod init <module>`.', 'Commit both `go.mod` and `go.sum` to version control.', 'Run `go vet ./...` regularly in CI to catch `Printf` format bugs and copied locks.'],
          commonMistakes: ['Attempting to read lowercase fields (`user.email`) from a different package (or `encoding/json` failing to marshal unexported lowercase struct fields!).', 'Using `GOPATH` workflow instead of Go Modules (`go.mod`).'],
          terminology: [
            { term: 'go.mod / go.sum', definition: 'Module dependency manifest and cryptographic checksum lockfile.' },
            { term: 'go vet', definition: 'Built-in Go static analyzer catching subtle semantic bugs that still compile.' }
          ],
          code: 'package main\nimport "fmt"\nconst DefaultPort = 8080\nfunc formatAddr(port int) string { return fmt.Sprintf(":%d", port) }\nfunc main() { fmt.Println(formatAddr(DefaultPort)) }',
          expectedOutput: ':8080',
          lineByLine: [
            { line: 'const DefaultPort = 8080', explanation: 'Capitalized identifier exported publicly at package level.' },
            { line: 'fmt.Sprintf(":%d", port)', explanation: 'Formats integer cleanly matching `%d` verb.' }
          ],
          exercise: {
            title: 'Exported Config Address Builder',
            question: 'Declare exported `const AppHost = "localhost"` and helper `buildURL(port int) string` returning `"http://localhost:9000"` when passed `9000`.',
            requirements: ['Use PascalCase exported constant and fmt.Sprintf'],
            starterCode: 'package main\nimport "fmt"\nconst AppHost = "localhost"\nfunc buildURL(port int) string {\n    // Return http://AppHost:port\n    return ""\n}\nfunc main() { fmt.Println(buildURL(9000)) }',
            hint: 'return fmt.Sprintf("http://%s:%d", AppHost, port)',
            testCases: [{ input: '(none)', expectedOutput: 'http://localhost:9000' }],
            solutionCode: 'package main\nimport "fmt"\nconst AppHost = "localhost"\nfunc buildURL(port int) string {\n    return fmt.Sprintf("http://%s:%d", AppHost, port)\n}\nfunc main() { fmt.Println(buildURL(9000)) }',
            solutionExplanation: 'Combines exported package identifiers with type-checked `fmt.Sprintf` formatting.'
          },
          mcqs: [
            { q: 'Why does `json.Marshal(User{name: "Ada"})` silently output `{}` if `name` is lowercase?', opts: ['JSON disables ASCII', 'Unexported lowercase struct fields are invisible to external packages including `encoding/json`!', 'Strings require pointers', 'Missing tag only'], ans: 1, exp: 'Capitalize struct fields (`Name string`) so reflection/JSON packages see them.' },
            { q: 'What built-in command cleans up unused/missing entries inside `go.mod` and `go.sum`?', opts: ['go clean', 'go mod tidy', 'go vet', 'go sync'], ans: 1, exp: '`go mod tidy` reconciles imports with `go.mod`/`go.sum` cleanly.' },
            { q: 'Which built-in command detects mismatched `fmt.Printf("%d", "hello")` format specifiers statically?', opts: ['gofmt', 'go vet', 'go run', 'go get'], ans: 1, exp: '`go vet` catches format string, unreachable code, and mutex copy bugs.' },
            { q: 'How do GoDoc comments appear automatically in `pkg.go.dev`?', opts: ['Javadoc `@param` tags', 'Plain comment sentences right above a declaration starting with the symbol’s name (`// BuildURL constructs...`)', 'XML comments', 'Decorators'], ans: 1, exp: 'Idiomatic GoDoc comments require zero special syntax tags.' },
            { q: 'Where does Go look when resolving `import "github.com/gin-gonic/gin"` in modern Go 1.16+?', opts: ['Only global C:/Go', 'The nearest `go.mod` module cache', 'package.json', 'node_modules'], ans: 1, exp: 'Go Modules (`go.mod`) replaced legacy GOPATH setups completely.' }
          ]
        },
        {
          id: 'go-variables-constants',
          title: 'Variables (`:=` vs `var`), Constants & `iota` Enumerations',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Short declaration := vs var', 'Zero-value initialization guarantee', 'Shadowing := trap inside blocks!', 'Typed const & iota'],
          shortSummary: 'Declare variables cleanly using `:=` locally and `var` at package scope, leveraging Go’s zero-value safety and `iota` constants.',
          whyImportant: 'Re-declaring `x, err := foo()` inside an inner `if` block creates a brand-new shadowed `x` variable that disappears at `}`—one of Go’s top silent bugs!',
          realWorldUse: 'State enums (`iota`), error variable handling, and clean zero-value struct buffers.',
          explanation: [
            'Every uninitialized Go variable starts deterministically at its **zero value** (`0`, `0.0`, `false`, `""`, `nil`)—NEVER uninitialized garbage like C!',
            'Inside functions use `x := 10` for clean initialized bindings, `var count int` when zero-initializing before a conditional branch, and `iota` inside `const (...)` blocks for auto-incrementing enums.'
          ],
          howItWorks: '`:=` declares and initializes simultaneously ONLY inside functions and shadows outer names if placed inside nested `if`/`for` scopes!',
          syntax: 'const (\n    RoleViewer = iota // 0\n    RoleEditor        // 1\n)',
          keyRules: ['Avoid `:=` inside inner `if`/`for` blocks when trying to update an outer variable (use plain `=`).', 'Declare zero-initialized targets via `var buf bytes.Buffer` rather than `buf := bytes.Buffer{}`.', 'Keep `:=` strictly inside functions; package-level declarations require `var` or `const`.'],
          commonMistakes: ['Writing `if cond { val, err := load() }` when trying to assign outer `val` (shadows `val` inside the `if` scope!).', 'Trying `x := 5` at package top level (compile error: non-declaration statement!).'],
          terminology: [
            { term: 'Zero Value', definition: 'Predictable default (`0`, `""`, `false`, `nil`) assigned to every declared Go variable without an initializer.' },
            { term: 'iota', definition: 'Untyped integer constant generator resetting to `0` per `const (...)` block and incrementing per line.' }
          ],
          code: 'package main\nimport "fmt"\nconst (\n    StateInit = iota\n    StateActive\n)\nfunc main() {\n    var retries int\n    name := "worker"\n    fmt.Println(name, retries, StateInit, StateActive)\n}',
          expectedOutput: 'worker 0 0 1',
          lineByLine: [
            { line: 'var retries int', explanation: 'Deterministic zero value `0` with zero extra assignment.' },
            { line: 'StateInit = iota', explanation: 'Generates sequential enum values 0, 1 automatically.' }
          ],
          exercise: {
            title: 'Zero Value & iota Status Counter',
            question: 'Create `iota` constants `TierFree` (`0`) and `TierPro` (`1`), declare `var balance int` (zero-value), assign `label := "ok"`, and print `"ok 0 1"`.',
            requirements: ['Use iota and zero-initialized var'],
            starterCode: 'package main\nimport "fmt"\nconst (\n    TierFree = iota\n    TierPro\n)\nfunc main() {\n    // Declare var balance int and label := "ok", print label balance TierPro\n}',
            hint: 'var balance int; label := "ok"; fmt.Println(label, balance, TierPro)',
            testCases: [{ input: '(none)', expectedOutput: 'ok 0 1' }],
            solutionCode: 'package main\nimport "fmt"\nconst (\n    TierFree = iota\n    TierPro\n)\nfunc main() {\n    var balance int\n    label := "ok"\n    fmt.Println(label, balance, TierPro)\n}',
            solutionExplanation: 'Unassigned `int` defaults deterministically to 0 while `iota` generates consecutive enums.'
          },
          mcqs: [
            { q: 'What bug happens if `val := 0` sits at function top, and inside `if ok { val, err := parse() }` runs?', opts: ['Compile error', 'Creates an inner shadowed `val` leaving outer `val == 0` untouched after `}`!', 'Panics', 'Overwrites outer val'], ans: 1, exp: 'Pre-declare `var err error` and use plain `val, err = parse()` when updating outer variables.' },
            { q: 'What is the uninitialized value of `var s string; var n int; var ok bool` in Go?', opts: ['nil / garbage', '"" (empty string), 0, and false deterministically', 'SyntaxError', 'Runtime panic'], ans: 1, exp: 'Go guarantees clean deterministic zero values for every type.' },
            { q: 'Why does `x := 10` fail at package scope outside `func`?', opts: ['Wrong int type', 'Short declaration `:=` is valid ONLY inside functions—use `var x = 10` at package level', 'Missing semicolon', 'Unused warning'], ans: 1, exp: 'Package scope requires explicit `var` or `const` keywords.' },
            { q: 'Inside `const ( _ = iota; KB = 1 << (10 * iota); MB )`, what are `KB` and `MB`?', opts: ['0 and 1', '1024 and 1048576 (blank `_` skips 0 cleanly!)', '1 and 2', 'Compile error'], ans: 1, exp: 'Ignoring `iota = 0` with `_` makes clean bit-shift powers starting at 1024.' },
            { q: 'Why does Go encourage designing types so their zero value (`sync.Mutex`, `bytes.Buffer`) works immediately?', opts: ['Smaller binaries', 'Callers can declare `var mu sync.Mutex` cleanly with zero constructor boilerplate', 'Avoids GC', 'Required by fmt'], ans: 1, exp: 'Useful zero values eliminate unnecessary `NewX()` constructors cleanly.' }
          ]
        },
        {
          id: 'go-types-conversions',
          title: 'Data Types, Exact-Width Integers & Explicit Type Conversions',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['int, int64, uint64, float64, bool', 'byte (uint8) vs rune (int32 Unicode)', 'Zero implicit numeric conversion', 'strconv.Atoi & FormatInt'],
          shortSummary: 'Distinguish `byte` vs Unicode `rune`, understand sized integers, and perform Go’s strictly explicit numeric/string conversions (`T(v)`, `strconv`).',
          whyImportant: 'Go rejects mixing `int` and `int64` OR turning `string(65)` into `"65"` (`string(65)` actually yields `"A"` UTF-8 rune!)—requiring `strconv.Itoa(65)`!',
          realWorldUse: 'Protocol binary framing (`uint32`), Unicode text processing (`rune`), and config CLI parsing (`strconv`).',
          explanation: [
            'Go performs ZERO silent implicit conversions (`int + float64` fails to compile—convert explicitly via `float64(n)`!).',
            'Watch out for Go’s classic conversion trap: `string(65)` builds the single UTF-8 character `"A"` (Unicode U+0041), NOT `"65"`! Use **`strconv.Itoa(65)`** or **`fmt.Sprint(65)`** to convert integers into decimal strings.'
          ],
          howItWorks: '`string` is read-only UTF-8 bytes; converting `[]rune(s)` decodes multibyte Unicode code points safely.',
          syntax: 'n, err := strconv.Atoi("42")\ntxt := strconv.Itoa(65) // "65"',
          keyRules: ['ALWAYS convert numeric types explicitly (`float64(a) + b`)—Go forbids implicit promotions.', 'NEVER write `string(num)` to turn an integer into decimal text—use `strconv.Itoa(num)`!', 'Check `err != nil` on every `strconv.Atoi` / `strconv.ParseInt` call.'],
          commonMistakes: ['Writing `s := string(123)` expecting `"123"` (gets `"{"` ASCII 123, flagged by `go vet`!).', 'Adding `int32` to `int` directly without `int(x)`.'],
          terminology: [
            { term: 'rune (int32)', definition: 'Go alias representing a full Unicode code point cleanly across multi-byte UTF-8 text.' },
            { term: 'Explicit Conversion T(v)', definition: 'Type-checked value conversion requiring explicit target type around expression `float64(count)`.' }
          ],
          code: 'package main\nimport (\n    "fmt"\n    "strconv"\n)\nfunc main() {\n    n, _ := strconv.Atoi("42")\n    fmt.Println(strconv.Itoa(n+8), float64(n)/4.0)\n}',
          expectedOutput: '50 10.5',
          lineByLine: [
            { line: 'strconv.Itoa(n+8)', explanation: 'Formats integer 50 cleanly into decimal string "50".' },
            { line: 'float64(n)/4.0', explanation: 'Explicit cast converts int into float64 before fractional division.' }
          ],
          exercise: {
            title: 'Explicit Numeric & Rune Length Converter',
            question: 'Convert `"Go🚀"` to `[]rune`, print its rune count vs byte `len`, plus explicit `float64(7) / 2.0` -> `"3 6 3.5"`.',
            requirements: ['Use len([]rune(s)) and explicit float64() cast'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    s := "Go🚀"\n    // Print len([]rune(s)), len(s), and float64(7)/2.0\n}',
            hint: 'fmt.Println(len([]rune(s)), len(s), float64(7)/2.0)',
            testCases: [{ input: '(none)', expectedOutput: '3 6 3.5' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    s := "Go🚀"\n    fmt.Println(len([]rune(s)), len(s), float64(7)/2.0)\n}',
            solutionExplanation: '`len(s)` counts 6 UTF-8 bytes while `len([]rune(s))` counts 3 Unicode code points cleanly.'
          },
          mcqs: [
            { q: 'What does `string(65)` evaluate to in Go (NOT `"65"`)?', opts: ['"65"', '"A" (Unicode code point U+0041!)', 'Compile error', '"0"'], ans: 1, exp: 'Use `strconv.Itoa(65)` or `fmt.Sprint(65)` to get `"65"`!' },
            { q: 'What happens when evaluating `var a int = 5; var b int64 = 10; _ = a + b`?', opts: ['Promotes a to int64', 'Compile error: mismatched types `int` and `int64`', 'Truncates b', 'Works on 64-bit OS'], ans: 1, exp: 'Even when `int` is 64 bits wide on x64, `int` and `int64` are distinct named types requiring explicit `int64(a) + b`.' },
            { q: 'What do `byte` and `rune` alias underneath in Go?', opts: ['char and wchar', 'uint8 and int32', 'int8 and uint32', 'string and int'], ans: 1, exp: '`byte` = `uint8` (raw data); `rune` = `int32` (Unicode code point).' },
            { q: 'Why does `len("é")` return `2` instead of `1` in Go?', opts: ['Null terminator', '`len(str)` returns UTF-8 BYTE count (`é` encodes as 2 UTF-8 bytes); use `utf8.RuneCountInString(s)` for characters!', 'Bug in Go', 'UTF-16'], ans: 1, exp: 'String `len()` counts bytes in O(1); `utf8.RuneCountInString` counts runes cleanly.' },
            { q: 'What happens if `strconv.Atoi("abc")` fails?', opts: ['Returns -1', 'Returns `0` alongside a non-nil `error` value!', 'Panics cleanly', 'Returns NaN'], ans: 1, exp: 'Always inspect `err != nil` before consuming the returned zero `0`.' }
          ]
        },
        {
          id: 'go-io-operators-strings',
          title: 'Formatted I/O (`fmt`), Operators & `strings.Builder` Pipelines',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['fmt Printf verbs (%v, %+v, %T, %q)', 'bufio.Scanner fast line I/O', 'Inc/Dec as statements only (i++)', 'Immutable strings & strings.Builder'],
          shortSummary: 'Format structs with `%+v`, scan fast lines with `bufio.Scanner`, follow Go statement-only `i++`, and assemble text via `strings.Builder`.',
          whyImportant: 'Writing `arr[i++]` fails in Go (`i++` is a statement, not an expression!), and string concatenation `+` inside loops allocates repeatedly unlike `strings.Builder`.',
          realWorldUse: 'CLI parsers, structured JSON/log formatters, and streaming HTTP text assembly.',
          explanation: [
            'Go’s `fmt.Printf` format verbs shine cleanly: **`%v`** (default), **`%+v`** (struct field names!), **`%T`** (runtime type name), and **`%q`** (quoted escaped strings).',
            'Unlike C/Java, `i++` and `i--` are statements only (`++i` doesn’t exist—you cannot pass `i++` inside `arr[i++]` or assignments!). For multi-step concatenation, write into `strings.Builder` (`O(n)`).'
          ],
          howItWorks: 'Always check `scanner.Err()` after `bufio.NewScanner(os.Stdin)` loops finish to catch truncated I/O errors.',
          syntax: 'var sb strings.Builder\nsb.WriteString("go:")\nfmt.Printf("%T %q\\n", sb.String(), "ok")',
          keyRules: ['Use `i++` purely on its own statement line—never inside expressions or prefix `++i`.', 'Use `strings.Builder` inside loops assembling strings repeatedly.', 'Prefer `fmt.Errorf("load %s: %w", name, err)` to wrap errors cleanly with `%w`.'],
          commonMistakes: ['Writing `return i++` or `++i` (compile error!).', 'Ignoring `scanner.Err()` when reading large lines with `bufio.Scanner` (> 64KB default token limit!).'],
          terminology: [
            { term: 'Format Verb (%+v / %T)', definition: '`fmt` placeholder formatting struct field names (`%+v`) or dynamic Go types (`%T`).' },
            { term: 'strings.Builder', definition: 'Growable internal byte buffer minimizing allocations when concatenating multiple segments.' }
          ],
          code: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    var sb strings.Builder\n    for i := 1; i <= 3; i++ {\n        fmt.Fprintf(&sb, "%d-", i)\n    }\n    fmt.Println(strings.TrimSuffix(sb.String(), "-"))\n}',
          expectedOutput: '1-2-3',
          lineByLine: [
            { line: 'fmt.Fprintf(&sb, "%d-", i)', explanation: 'Writes formatted values directly into builder buffer with zero intermediate strings.' },
            { line: 'strings.TrimSuffix(..., "-")', explanation: 'Removes trailing separator cleanly without slicing bounds guesses.' }
          ],
          exercise: {
            title: 'Hyphenated Token Join with strings.Builder',
            question: 'Write a loop over `[]string{"api", "v2", "ready"}` joining elements into `strings.Builder` separated by `":"` without trailing colon -> print `"api:v2:ready"`.',
            requirements: ['Use strings.Builder without trailing separator'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    parts := []string{"api", "v2", "ready"}\n    // Build api:v2:ready cleanly\n    _ = parts\n}',
            hint: 'for i, p := range parts { if i > 0 { sb.WriteByte(\':\') }; sb.WriteString(p) }',
            testCases: [{ input: '(none)', expectedOutput: 'api:v2:ready' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    parts := []string{"api", "v2", "ready"}\n    var sb strings.Builder\n    for i, p := range parts {\n        if i > 0 {\n            sb.WriteByte(\':\')\n        }\n        sb.WriteString(p)\n    }\n    fmt.Println(sb.String())\n}',
            solutionExplanation: 'Using index guard before WriteByte avoids post-trimming and extra allocations.'
          },
          mcqs: [
            { q: 'Why does `sum += nums[i++]` fail to compile in Go?', opts: ['No arrays in Go', '`i++` is strictly a statement (never returns a value), and prefix `++i` does not exist', 'Missing brackets', 'Needs int64'], ans: 1, exp: 'Put `i++` on its own line after indexing.' },
            { q: 'Which `fmt` verb prints a struct’s field NAMES alongside its field values (`{Port:8080 Host:localhost}`)?', opts: ['%s', '%+v', '%d', '%f'], ans: 1, exp: '`%+v` annotates struct output with readable field names.' },
            { q: 'Which `fmt.Errorf` verb wraps an underlying error cleanly so `errors.Is` / `errors.As` inspect it later?', opts: ['%v', '%w', '%s', '%q'], ans: 1, exp: '`%w` wraps errors preserving error chains since Go 1.13.' },
            { q: 'Why use `strings.Builder` inside loops rather than `s += item`?', opts: ['Unicode safe', 'Avoids copying immutable strings on every iteration (`O(n^2)` -> `O(n)`)', 'Exports strings', 'Avoids nil'], ans: 1, exp: 'strings.Builder grows an amortized byte slice cleanly.' },
            { q: 'How do you iterate Unicode `rune` characters (NOT raw bytes) over `s := "Go🚀"` in Go?', opts: ['for i := 0; i < len(s); i++', 'for i, r := range s (ranges over decoded UTF-8 runes directly!)', 's.chars()', 'while loop'], ans: 1, exp: '`for range` over a string automatically decodes UTF-8 runes cleanly.' }
          ]
        },
        {
          id: 'go-syntax-comments',
          title: 'Go Syntax Rules, Automatic Semicolons & GoDoc Comments',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Implicit semicolon insertion rules', 'Brace placement requirements', 'Single-line // and block /* */ comments', 'Package & export naming'],
          shortSummary: 'Follow Go’s strict lexer syntax (`{` on same line), clean GoDoc comments, and blank `_` explicit discards.',
          whyImportant: 'Go inserts semicolons automatically before newlines after identifiers, literals, and closing parens—dictating brace and multi-line call placement!',
          realWorldUse: 'Clean multi-line slice literals (requiring trailing commas!), GoDoc comments, and zero-noise code reviews.',
          explanation: [
            'In multi-line slice/struct literals or parameter lists in Go, put a **trailing comma** before the closing `}` or `)` on the next line—otherwise Go inserts a semicolon automatically!',
            'Place `//` doc comments cleanly right above exported symbols starting with the symbol’s own identifier name.'
          ],
          howItWorks: 'The Go lexer appends `;` at line endings automatically after tokens that can end statements.',
          syntax: 'items := []string{\n    "alpha",\n    "beta", // trailing comma required!\n}',
          keyRules: ['Keep `{` on the exact same line as `func`, `if`, `for`, `switch`, and `struct`.', 'Include trailing commas on multi-line composite literals and argument lists.', 'Explicitly discard intentionally ignored values with `_ = expr`.'],
          commonMistakes: ['Omitting the trailing comma before the closing brace in multi-line Go literals.', 'Splitting `x\\n  + y` across lines without keeping `+` at the end of line 1 (`x +\\n  y`).'],
          terminology: [{ term: 'Automatic Semicolon Insertion (ASI)', definition: 'Go lexer rule injecting `;` at newlines after identifiers, literals, `)`, `]`, `}`, `return`, `break`, or `++`.' }],
          code: 'package main\nimport "fmt"\nfunc main() {\n    tags := []string{\n        "fast",\n        "typed",\n    }\n    fmt.Println(len(tags))\n}',
          expectedOutput: '2',
          lineByLine: [{ line: '"typed",', explanation: 'Trailing comma stops Go from inserting a breaking semicolon before `}`.' }],
          exercise: {
            title: 'Multi-Line Literal & Blank Discard',
            question: 'Declare multi-line slice `langs := []string{"Go", "C", "Rust"}` with trailing comma cleanly and print `"3 Go"`.',
            requirements: ['Use multi-line slice literal syntax cleanly'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    // Multi-line slice literal\n}',
            hint: 'langs := []string{\n "Go",\n "C",\n "Rust",\n}; fmt.Println(len(langs), langs[0])',
            testCases: [{ input: '(none)', expectedOutput: '3 Go' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    langs := []string{\n        "Go",\n        "C",\n        "Rust",\n    }\n    fmt.Println(len(langs), langs[0])\n}',
            solutionExplanation: 'Trailing comma keeps multi-line slice diffs clean and lexer-valid.'
          },
          mcqs: [
            { q: 'Why does `sum := a\\n + b` fail to compile unless formatted as `sum := a +\\n b`?', opts: ['Operator typo', 'Lexer injects `;` right after `a` at the newline!', 'Type mismatch', 'gofmt crash'], ans: 1, exp: 'End the line with `+` so ASI knows the expression continues cleanly.' },
            { q: 'Why MUST the last element in a multi-line Go slice `[]int{\\n 1,\\n 2,\\n}` have a trailing comma?', opts: ['Style only', 'Prevents ASI semicolon insertion right after `2` before `}`!', 'Faster array', 'Optional'], ans: 1, exp: 'Multi-line Go literals always terminate items with commas cleanly.' },
            { q: 'What does `_ = err` communicate clearly inside Go code?', opts: ['Stores inside stack', 'Intentionally discards a value (only safe where ignoring truly cannot hide failures)', 'Deletes variable', 'Global variable'], ans: 1, exp: 'Blank identifier `_` satisfies Go’s unused-variable rule explicitly.' },
            { q: 'Can you swap two variables cleanly without a temporary variable in Go?', opts: ['No', 'Yes—tuple assignment `a, b = b, a` works natively!', 'Only ints', 'Use pointers'], ans: 1, exp: 'Parallel tuple assignment evaluates the right side before assigning left.' },
            { q: 'Which comment style renders as header documentation in `go doc`?', opts: ['/// C# XML', 'Plain `// Foo does...` right before `func Foo`', '/** Javadoc */', '# Python hash'], ans: 1, exp: 'Standard contiguous `//` comments immediately above declarations power GoDoc.' }
          ]
        },
        {
          id: 'go-io-scanf',
          title: 'Console Input (`bufio.Scanner`, `fmt.Scan`) & Output Formatting',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['bufio.NewScanner(os.Stdin)', 'fmt.Scanln pitfalls vs Scanner', 'strconv whitespace trimming', 'Checking scanner.Err()'],
          shortSummary: 'Read line-oriented stdin reliably using `bufio.Scanner` (or `bufio.Reader`) instead of brittle `fmt.Scan` whitespace splitting.',
          whyImportant: '`fmt.Scan` stops silently at spaces and misaligns newlines on interactive prompts, whereas `bufio.Scanner` reads whole clean lines predictably!',
          realWorldUse: 'CLI stdin pipelines, log stream readers, and competitive programming fast I/O.',
          explanation: [
            'Use `bufio.NewScanner(os.Stdin)` cleanly to iterate line by line (`for scanner.Scan()`), trimming whitespace with `strings.TrimSpace(scanner.Text())` and checking `scanner.Err()` after the loop.',
            'For massive competitive-programming lines > 64KB, raise buffer via `scanner.Buffer(buf, 10*1024*1024)` or use `bufio.NewReader`!'
          ],
          howItWorks: '`scanner.Scan()` reads up to newline delimiters and strips `\\r?\\n` automatically.',
          syntax: 'sc := bufio.NewScanner(strings.NewReader("10\\n20"))\nfor sc.Scan() { fmt.Println(sc.Text()) }',
          keyRules: ['Prefer `bufio.Scanner` or `bufio.Reader` over `fmt.Scanf` for real CLI inputs.', 'Always inspect `if err := sc.Err(); err != nil` after `for sc.Scan()` ends.', 'Use `strings.Fields(line)` to split arbitrary whitespace tokens cleanly.'],
          commonMistakes: ['Reading lines longer than 64KB via default `bufio.Scanner` without bumping `scanner.Buffer` (silently stops with `bufio.ErrTooLong` unless `.Err()` checked!).'],
          terminology: [{ term: 'bufio.Scanner', definition: 'Buffered line/token scanner returning stripped lines cleanly until EOF or error.' }],
          code: 'package main\nimport (\n    "bufio"\n    "fmt"\n    "strings"\n)\nfunc main() {\n    sc := bufio.NewScanner(strings.NewReader("go\\nlang"))\n    count := 0\n    for sc.Scan() { count++ }\n    fmt.Println(count, sc.Err())\n}',
          expectedOutput: '2 <nil>',
          lineByLine: [{ line: 'for sc.Scan() { count++ }', explanation: 'Reads both clean lines from reader stream smoothly.' }],
          exercise: {
            title: 'Trimmed Field Token Counter',
            question: 'Scan string `"  go   fast  2026 "` with `strings.Fields(...)`, join tokens with `"|"`, and print `"go|fast|2026"`.',
            requirements: ['Split whitespace safely using strings.Fields'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    line := "  go   fast  2026 "\n    // Split via strings.Fields and join with |\n    _ = line\n}',
            hint: 'fmt.Println(strings.Join(strings.Fields(line), "|"))',
            testCases: [{ input: '(none)', expectedOutput: 'go|fast|2026' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    line := "  go   fast  2026 "\n    fmt.Println(strings.Join(strings.Fields(line), "|"))\n}',
            solutionExplanation: 'strings.Fields collapses repeated tabs and spaces automatically cleanly.'
          },
          mcqs: [
            { q: 'Why does `bufio.Scanner` silently fail on a single 200KB JSON line unless configured cleanly?', opts: ['Out of RAM', 'Default max token buffer is 64KB (`bufio.MaxScanTokenSize`)—call `sc.Buffer(...)` or check `sc.Err()`!', 'JSON forbids newlines', 'UTF-8 bug'], ans: 1, exp: 'Checking `sc.Err()` catches `ErrTooLong` immediately.' },
            { q: 'How does `strings.Fields("  a   b\\tc ")` beat `strings.Split(..., " ")`?', opts: ['Mutates string', 'Collapses ALL Unicode whitespace (tabs, spaces, newlines) cleanly with zero empty `""` entries!', 'Sorts tokens', 'Faster C call'], ans: 1, exp: '`Split(s, " ")` emits empty `""` entries around repeated spaces.' },
            { q: 'What does `fmt.Fprintln(os.Stderr, msg)` write to cleanly?', opts: ['Stdout', 'Standard error (`stderr`) stream separating logs/errors from stdout data pipes!', 'Temp file', 'Network'], ans: 1, exp: 'UNIX CLIs write logs/errors to `os.Stderr` so piped `stdout` stays clean.' },
            { q: 'Which format verb quotes control characters and quotes safely inside log lines (`"hello\\n"`)?', opts: ['%s', '%q', '%v', '%d'], ans: 1, exp: '`%q` renders safe Go-escaped quotes preventing log injection!' },
            { q: 'Why benchmark fast reading in Go competitive programming with `bufio.NewReader(os.Stdin)`?', opts: ['Bypasses syscall buffering', 'Buffered reading batches 4KB+ reads minimizing expensive OS read syscalls cleanly', 'Avoids UTF-8', 'Zero allocations'], ans: 1, exp: 'Unbuffered `fmt.Scan` executes excessive tiny reads.' }
          ]
        },
        {
          id: 'go-operators-precedence',
          title: 'Arithmetic, Bitwise (`&^`), Logical Operators & Precedence',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Integer / float division rules', 'Bit-clear operator `&^` (AND NOT)', 'Logical short-circuit && ||', 'No ternary ?: or implicit bool coercion'],
          shortSummary: 'Compute accurately using Go’s bitwise bit-clear (`&^`), explicit boolean conditions (no truthy ints), and 5-tier operator precedence.',
          whyImportant: 'Go’s cleaner 5-level operator precedence makes bitmasks intuitive (`x & 1 == 0` binds `&` tighter than `==`!), plus `&^` clears flag bits cleanly in one operator!',
          realWorldUse: 'POSIX file permissions, protocol bit flags, and integer midpoint math.',
          explanation: [
            'Notice two pleasant Go differences from C: (1) Go uses **`&^`** for bitwise bit-clear (`flags &^ Mask` clears bits set in `Mask`), AND (2) bitwise `&`, `|`, `<<`, `>>` have HIGHER precedence than `==` (unlike C’s infamous `(flags & 1) == 0` bug)!',
            'Remember Go forbids truthiness shortcuts (`if count` fails compilation—write `if count > 0`) and omits ternary `?:`.'
          ],
          howItWorks: 'Integer division `7 / 2` yields exact integer `3` truncating toward zero; use floats (`7.0 / 2.0`) for `3.5`.',
          syntax: 'cleared := perms &^ WriteBit\nmid := l + (r - l)/2',
          keyRules: ['Use explicit boolean tests (`if len(s) > 0`), never integers/strings directly inside `if`.', 'Use `&^` (AND NOT) to clear flag bits cleanly without `^` inversion sign surprises.', 'Remember unary bitwise NOT in Go is `^x` (caret), NOT `~x`!'],
          commonMistakes: ['Writing `~mask` (Go uses unary `^mask` or binary `x &^ mask`!).', 'Writing `cond ? a : b` ternary (use clean `if cond { ... } else { ... }`).'],
          terminology: [{ term: 'Bit-Clear Operator (&^)', definition: 'Go operator clearing every bit in left operand that is `1` in right operand (`a & (^b)`).' }],
          code: 'package main\nimport "fmt"\nfunc main() {\n    const Read, Write = 1 << 0, 1 << 1\n    perms := Read | Write\n    perms = perms &^ Write\n    fmt.Println(perms, perms&Read != 0)\n}',
          expectedOutput: '1 true',
          lineByLine: [{ line: 'perms = perms &^ Write', explanation: 'Clears Write bit cleanly leaving Read bit (`1`) intact.' }],
          exercise: {
            title: 'Bitwise Flag Toggle & DivMod',
            question: 'Given `flags := 7` (`0b111`), clear bit `2` (`0b010`) using `&^`, compute integer `17 / 5` and `17 % 5`, and print `"5 3 2"`.',
            requirements: ['Use Go bit-clear operator &^ cleanly'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    flags := 7\n    // Clear bit 2 with &^ and compute 17/5, 17%5\n    _ = flags\n}',
            hint: 'flags = flags &^ 2; fmt.Println(flags, 17/5, 17%5)',
            testCases: [{ input: '(none)', expectedOutput: '5 3 2' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    flags := 7\n    flags = flags &^ 2\n    fmt.Println(flags, 17/5, 17%5)\n}',
            solutionExplanation: '`7 &^ 2` drops bit 2 leaving `5` while integer division yields quotient `3` and remainder `2`.'
          },
          mcqs: [
            { q: 'Which operator clears specific bits cleanly in Go without typing `flags & (^mask)`?', opts: ['flags ~ mask', 'flags &^ mask (bit-clear AND NOT)', 'flags ^ mask', 'flags &&! mask'], ans: 1, exp: '`a &^ b` clears bits cleanly regardless of signed integer width.' },
            { q: 'Which Go syntax replaces C unary bitwise complement `~x`?', opts: ['!x', '^x', '&^x', '~x still works'], ans: 1, exp: 'Go overloads `^` for both unary NOT (`^x`) and binary XOR (`a ^ b`).' },
            { q: 'Does `if n {}` compile when `n` is an `int` in Go?', opts: ['Yes, nonzero true', 'Compile error: non-bool `n` used as `if` condition—write `if n != 0`', 'Warning only', 'Evaluates false'], ans: 1, exp: 'Go strictly separates booleans from numbers.' },
            { q: 'What does `7 / 2` vs `-7 / 2` compute for signed integers in Go?', opts: ['3 and -4', '3 and -3 (truncates toward zero like C)', '3.5 and -3.5', 'Compile error'], ans: 1, exp: 'Go integer division truncates toward zero cleanly.' },
            { q: 'In Go precedence, does `if flags & 1 == 1` evaluate `(flags & 1) == 1` cleanly without parentheses?', opts: ['No, C precedence bug', 'Yes—Go places bitwise `&` and shifts higher than `==` comparison!', 'Throws', 'Right-to-left'], ans: 1, exp: 'Go cleaned up C’s classic precedence trap.' }
          ]
        },
        {
          id: 'go-strings-runes',
          title: 'Immutable UTF-8 Strings, `[]rune`, `bytes` & `strings` Package',
          chapterTitle: 'Chapter 1: Go Foundations',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['UTF-8 literal encoding', '`s[i]` byte vs `for range s` rune', '`strings` helpers (`Cut`, `Contains`, `ReplaceAll`)', 'Converting string <-> []byte'],
          shortSummary: 'Slice and inspect UTF-8 text accurately using `strings.Cut` (`Go 1.18+`), `for range` runes, and byte-slice conversions.',
          whyImportant: 'Indexing `s[0:3]` slices BYTES cleanly in ASCII, yet splits multi-byte emojis in half unless converted cleanly to `[]rune`—and `strings.Cut(s, "=")` replaces clunky `Index` + slicing!',
          realWorldUse: 'HTTP header splitting (`strings.Cut(line, ":")`), CSV tokenizing, and safe UTF-8 validation.',
          explanation: [
            'Use Go 1.18+ **`strings.Cut(s, sep)`** (`before, after, found := strings.Cut("k=v", "=")`) instead of brittle `Index` + `SplitN` calls!',
            'Remember converting `string <-> []byte` copies bytes cleanly (Go strings are immutable; modifying bytes requires `b := []byte(s)` first).'
          ],
          howItWorks: '`utf8.RuneCountInString(s)` scans UTF-8 headers in O(n) to return true character count.',
          syntax: 'k, v, ok := strings.Cut("port=8080", "=")',
          keyRules: ['Prefer `strings.Cut(s, sep)` over `strings.Index` + manual slicing or `strings.SplitN`.', 'Iterate runes cleanly with `for _, r := range str` rather than `for i := 0; i < len(str); i++` on non-ASCII text.', 'Use `strings.EqualFold(a, b)` for Unicode-aware case-insensitive matching cleanly.'],
          commonMistakes: ['Writing `strings.Split("a=b=c", "=")[1]` on key-value config lines (`strings.Cut` keeps `"b=c"` cleanly in `after`!).', 'Attempting `str[0] = \'A\'` (immutable string compile error!).'],
          terminology: [{ term: 'strings.Cut (Go 1.18+)', definition: 'Splits `s` around the first instance of `sep` cleanly returning `(before, after, found)`.' }],
          code: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    k, v, ok := strings.Cut("token=abc=123", "=")\n    fmt.Println(ok, k, v)\n}',
          expectedOutput: 'true token abc=123',
          lineByLine: [{ line: 'strings.Cut("token=abc=123", "=")', explanation: 'Cleanly isolates key and full value containing extra `=` characters.' }],
          exercise: {
            title: 'Key-Value Pair Splitter with strings.Cut',
            question: 'Use `strings.Cut` on `"role=admin=super"` with `"="`, verify `ok` is true, and print `"role -> admin=super"`.',
            requirements: ['Use Go 1.18 strings.Cut instead of Split'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    raw := "role=admin=super"\n    // Split via strings.Cut and print key -> val\n    _ = raw\n}',
            hint: 'if k, v, ok := strings.Cut(raw, "="); ok { fmt.Printf("%s -> %s\\n", k, v) }',
            testCases: [{ input: '(none)', expectedOutput: 'role -> admin=super' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc main() {\n    raw := "role=admin=super"\n    if k, v, ok := strings.Cut(raw, "="); ok {\n        fmt.Printf("%s -> %s\\n", k, v)\n    }\n}',
            solutionExplanation: 'strings.Cut handles remaining `=` inside base64 tokens/values cleanly in 1 pass with 0 allocations.'
          },
          mcqs: [
            { q: 'Why does `strings.Cut("auth=tok==", "=")` beat `strings.Split("auth=tok==", "=")`?', opts: ['Sorts keys', 'Splits on the FIRST `=` with zero slice allocations returning `(k="auth", v="tok==", ok=true)`!', 'Lowercases key', 'Trims whitespace'], ans: 1, exp: '`strings.Cut` keeps trailing separators inside `after` cleanly.' },
            { q: 'What is safer for case-insensitive comparison than `strings.ToLower(a) == strings.ToLower(b)`?', opts: ['a == b', 'strings.EqualFold(a, b) (zero allocations + Unicode case folding!)', 'strings.Compare', 'bytes.Equal'], ans: 1, exp: '`EqualFold` avoids allocating two lowercase strings.' },
            { q: 'Why does `s[0]` return a `uint8` (`byte`) rather than a `rune`?', opts: ['Legacy bug', 'Go strings are UTF-8 byte sequences so direct indexing reads individual bytes in O(1)', 'ASCII only', 'Immutable lock'], ans: 1, exp: 'Use `for range s` or `[]rune(s)` for multi-byte Unicode runes.' },
            { q: 'How do you mutate characters inside a Go ASCII string safely?', opts: ['s[0] = \'Z\'', 'Convert `b := []byte(s)`, mutate `b[0] = \'Z\'`, convert `string(b)`', 'Pointer cast', 'strings.Mutate'], ans: 1, exp: 'Go strings are read-only; mutate a byte/rune slice copy instead.' },
            { q: 'What does `strings.TrimPrefix("v2_app", "v2_")` do compared to `strings.TrimLeft("v2_app", "v2_")`?', opts: ['Identical', 'TrimPrefix strips the exact `"v2_"` substring; TrimLeft strips ANY char in `{v, 2, _}` cleanly causing subtle bugs!', 'Throws on missing', 'Removes end'], ans: 1, exp: 'Always prefer `TrimPrefix`/`TrimSuffix` when stripping exact words/prefixes.' }
          ]
        }
      ]
    },
    {
      id: 'go-m2-core',
      title: 'Module 2: Control Flow, Functions, Slices & Maps',
      description: 'if-init & switch without fallthrough, unified `for` loops, functions/multiple returns & defer, slices/capacity traps, and maps.',
      topics: [
        {
          id: 'go-hello',
          title: 'Package `main`, Conditionals (`if err := ...`), `switch` & Value Control Flow',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['if initializer scope', 'switch with automatic break', 'Tagless switch replacing if/else-if', 'Guard clauses'],
          shortSummary: 'Branch cleanly using Go’s scoped `if init; cond`, tagless `switch`, and automatic non-fallthrough case blocks.',
          whyImportant: 'Go `switch` breaks automatically at each `case` end—eliminating C fallthrough bugs—and scoped `if err := ...; err != nil` keeps temporary variables cleanly contained!',
          realWorldUse: 'HTTP status routers, scoped error checks, and flat guard-clause validators.',
          explanation: [
            'Go supports an initializer right inside `if v, ok := cache[k]; ok { ... }` scoping `v` strictly inside the `if`/`else` block cleanly.',
            'Go `switch` needs NO `break` statements (fallthrough never happens unless explicitly requested via `fallthrough`) and even allows tagless `switch { case x > 10: ... }` replacing long `if/else if` ladders!'
          ],
          howItWorks: 'Case expressions evaluate top-to-bottom without requiring constant-only labels.',
          syntax: 'switch {\ncase n < 0:\n    return "neg"\ndefault:\n    return "ok"\n}',
          keyRules: ['Use scoped `if x, err := fn(); err != nil` to keep variables tightly bounded.', 'Remember Go `switch` breaks automatically—never add noisy `break`s unless exiting a `select` or loop.', 'Flatten error paths with guard clauses (`if err != nil { return err }`) keeping happy-path code unindented.'],
          commonMistakes: ['Writing an explicit `break` inside a `switch` when trying to break an enclosing `for` loop (`break` exits the `switch`, NOT the outer `for` loop—use a labelled `loop: ... break loop`!).', 'Expecting C fallthrough between non-empty cases (`case 1: case 2:` should be comma-separated `case 1, 2:`).'],
          terminology: [
            { term: 'Tagless switch', definition: 'Switch with no expression comparing arbitrary boolean case conditions top-to-bottom.' },
            { term: 'Comma Case List', definition: 'Grouping multiple match labels on one Go case (`case "GET", "HEAD":`).' }
          ],
          code: 'package main\nimport "fmt"\nfunc classify(code int) string {\n    switch code {\n    case 200, 201:\n        return "ok"\n    case 404:\n        return "missing"\n    default:\n        return "err"\n    }\n}\nfunc main() { fmt.Println(classify(201), classify(404)) }',
          expectedOutput: 'ok missing',
          lineByLine: [
            { line: 'case 200, 201:', explanation: 'Comma list handles multiple HTTP success statuses without empty fallthrough.' }
          ],
          exercise: {
            title: 'Tagless Switch Score Tier Classifier',
            question: 'Write `tier(score int) string` using tagless `switch`: `score >= 90` -> `"A"`, `score >= 75` -> `"B"`, else `"C"`. Print `tier(82), tier(95)`.',
            requirements: ['Use tagless switch without break keywords'],
            starterCode: 'package main\nimport "fmt"\nfunc tier(score int) string {\n    // Tagless switch\n    return ""\n}\nfunc main() { fmt.Println(tier(82), tier(95)) }',
            hint: 'switch { case score >= 90: return "A"; case score >= 75: return "B"; default: return "C" }',
            testCases: [{ input: '(none)', expectedOutput: 'B A' }],
            solutionCode: 'package main\nimport "fmt"\nfunc tier(score int) string {\n    switch {\n    case score >= 90:\n        return "A"\n    case score >= 75:\n        return "B"\n    default:\n        return "C"\n    }\n}\nfunc main() { fmt.Println(tier(82), tier(95)) }',
            solutionExplanation: 'Tagless switch cleanly expresses threshold ladders with automatic case isolation.'
          },
          mcqs: [
            { q: 'How do you match BOTH HTTP status `401` and `403` cleanly in a Go `switch`?', opts: ['Stack case 401: case 403:', 'case 401, 403:', 'case 401 || 403:', 'Only 1 allowed'], ans: 1, exp: 'Empty stacked cases break immediately in Go; comma-separated labels match all listed values cleanly.' },
            { q: 'What bug catches devs putting a bare `break` inside a `select` or `switch` nested inside `for { ... }`?', opts: ['Syntax error', '`break` exits ONLY the innermost `switch`/`select`, leaving the `for` loop still spinning!', 'Exits program', 'Skips case'], ans: 1, exp: 'Label the outer loop (`outer: for { ... break outer }`) cleanly when breaking out from a nested switch/select.' },
            { q: 'When does Go’s `if item, err := load(); err != nil` keep `item` in scope?', opts: ['Whole function', 'Inside the `if` AND paired `else` blocks only—invisible afterward', 'Package-wide', 'Nowhere'], ans: 1, exp: 'Initializer scope ends cleanly after the `if/else` chain.' },
            { q: 'What replaces `else if ... else if ...` chains idiomatically in Go?', opts: ['ternary ?: operator', 'Tagless `switch { case cond1: ... }`', 'match/case', 'goto'], ans: 1, exp: 'Go omits ternary `?:` in favor of clear `if` or tagless `switch`.' },
            { q: 'Does Go allow runtime non-constant expressions like `case getTarget():` inside `switch`?', opts: ['No, C constants only', 'Yes—Go switches evaluate expressions dynamically in source order!', 'Integers only', 'Strings only'], ans: 1, exp: 'Go switches are general structured control flow, not jump-table integer constants only.' }
          ]
        },
        {
          id: 'go-loops',
          title: 'The Unified `for` Loop, `for range` & Copy-by-Value Trap',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['C-style for, while-style for & infinite for {}', 'Go 1.22 range over int (`for i := range 5`)', 'Go 1.22 loop-var per-iteration scoping fix', '`for _, v := range slice` value copy trap'],
          shortSummary: 'Use Go’s single versatile `for` keyword for counted, while, and `range` loops, avoiding the `v` value-copy mutation trap.',
          whyImportant: 'In `for _, u := range users { u.Active = true }`, `u` is a COPY—caller’s `users[i].Active` stays `false` unless mutated via `users[i]` or pointer slice!',
          realWorldUse: 'Iterating slices, Go 1.22 `range N` loops, map entries, and concurrent worker loops.',
          explanation: [
            'Go has ONE loop keyword (`for`): `for i := 0; i < n; i++`, `for cond` (while!), `for {}` (infinite!), and `for i, v := range seq`. Go 1.22 even added clean integer ranging (`for i := range 3`) AND fixed the historic loop-variable closure capture bug!',
            'Wait: **`v` in `for _, v := range slice` is ALWAYS a value copy**! To mutate slice elements in place, index `slice[i].Field = ...` directly!'
          ],
          howItWorks: 'Channel ranges (`for msg := range ch`) consume until sender calls `close(ch)`.',
          syntax: 'for i := range items {\n    items[i] *= 2\n}',
          keyRules: ['Index `items[i]` directly when modifying structs inside a slice (never mutate copy `v`!).', 'Note Go 1.22+ gives every `for` iteration its own fresh loop variable cleanly for closures/goroutines.', 'Map iteration order (`for k, v := range m`) is deliberately RANDOMIZED in Go—sort keys first if deterministic order is needed.'],
          commonMistakes: ['Writing `for _, item := range items { item.Done = true }` expecting `items` elements to change!', 'Assuming `for k := range myMap` visits keys in insertion or sorted order (Go intentionally randomizes map iteration!).'],
          terminology: [
            { term: 'Value-Copy Range Variable', definition: 'Second variable in `for i, v := range slice` holds a local copy rather than a reference to `slice[i]`.' },
            { term: 'Go 1.22 Per-Iteration Scoping', definition: 'Modern Go semantic giving each loop iteration a distinct variable instance cleanly.' }
          ],
          code: 'package main\nimport "fmt"\nfunc main() {\n    nums := []int{1, 2, 3}\n    for i := range nums {\n        nums[i] *= 10\n    }\n    fmt.Println(nums)\n}',
          expectedOutput: '[10 20 30]',
          lineByLine: [
            { line: 'for i := range nums', explanation: 'Iterates indices cleanly to update underlying slice elements directly.' }
          ],
          exercise: {
            title: 'In-Place Slice Mutation via Index Range',
            question: 'Double every element above 5 in `nums := []int{3, 6, 2, 8}` IN PLACE using `for i, v := range nums` -> print `[3 12 2 16]`.',
            requirements: ['Mutate slice via index rather than modifying local value copy `v`'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    nums := []int{3, 6, 2, 8}\n    // Double elements > 5 in place\n    fmt.Println(nums)\n}',
            hint: 'for i, v := range nums { if v > 5 { nums[i] = v * 2 } }',
            testCases: [{ input: '(none)', expectedOutput: '[3 12 2 16]' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    nums := []int{3, 6, 2, 8}\n    for i, v := range nums {\n        if v > 5 {\n            nums[i] = v * 2\n        }\n    }\n    fmt.Println(nums)\n}',
            solutionExplanation: 'Indexing `nums[i]` modifies the backing array slot directly instead of the temporary `v` copy.'
          },
          mcqs: [
            { q: 'Why does `for _, u := range users { u.Score = 100 }` leave `users[0].Score` unchanged when `users` is `[]User`?', opts: ['Slice immutable', '`u` is a local value copy of each struct; modify `users[i].Score = 100` directly!', 'Map order bug', 'Must use chan'], ans: 1, exp: '`range` copies each element cleanly into loop variable `u`.' },
            { q: 'In what order does `for k, v := range myMap` yield keys in Go?', opts: ['Insertion order', 'Alphabetical', 'Deliberately randomized across runs so callers never rely on fragile hash order', 'Reverse'], ans: 2, exp: 'Collect keys into a slice and `slices.Sort(keys)` for deterministic order.' },
            { q: 'What historic bug did Go 1.22 eliminate for `for _, id := range ids { go func() { use(id) }() }`?', opts: ['Deadlock', 'Each loop iteration now allocates a separate `id` binding instead of all goroutines seeing the final `id`!', 'Panic on nil', 'Leak'], ans: 1, exp: 'Go 1.22 fixed loopvar closure capture language-wide cleanly.' },
            { q: 'How do you write an infinite loop cleanly in Go without `while (true)`?', opts: ['while true {}', 'for {}', 'loop {}', 'for (;;) {} only'], ans: 1, exp: 'Bare `for {}` is Go’s infinite loop.' },
            { q: 'Which feature introduced in Go 1.22 simplifies `for i := 0; i < 5; i++`?', opts: ['for i in 0..5', 'for i := range 5 {}', 'while i < 5', '5.times()'], ans: 1, exp: 'Go 1.22 supports ranging directly over integer counts (`range n`).' }
          ]
        },
        {
          id: 'go-functions-defer',
          title: 'Functions, Multiple Error Returns, Variadic Args & `defer` LIFO Cleanup',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Multiple return `(T, error)` idiom', 'Closures & first-class functions', 'Variadic `nums ...int`', '`defer` LIFO execution & arg timing'],
          shortSummary: 'Return `(value, error)` pairs idiomatically, accept variadic parameters (`...T`), and schedule deterministic resource cleanup using `defer`.',
          whyImportant: 'Go `defer` evaluates its ARGUMENTS immediately when `defer` runs (not at return!), and calling `defer file.Close()` inside a loop waits until the entire function exits!',
          realWorldUse: 'Closing HTTP bodies (`defer resp.Body.Close()`), releasing `mu.Unlock()`, and SQL `tx.Rollback()`.',
          explanation: [
            'Go functions idiomatically return `(result, err)`—check `if err != nil` before accessing `result` or `defer`ing resource cleanup!',
            'Important `defer` facts: (1) deferred calls run in **LIFO** (last-in, first-out) stack order when the enclosing **function** returns, and (2) `defer f(x)` snapshots `x`’s value at the moment `defer` executes!'
          ],
          howItWorks: 'Always check `err != nil` BEFORE `defer resp.Body.Close()` so nil bodies don’t panic.',
          syntax: 'func div(a, b int) (int, error) {\n    if b == 0 { return 0, errors.New("div by zero") }\n    return a / b, nil\n}',
          keyRules: ['Put `defer resource.Close()` immediately AFTER verifying `err == nil`.', 'Extract loop-body cleanup into a helper function so `defer` runs per iteration rather than leaking until function end!', 'Remember `defer fmt.Println(x)` evaluates `x` immediately when deferred.'],
          commonMistakes: ['Putting `defer f.Close()` inside a `for` loop opening 10,000 files (exhausts OS file descriptors before the function exits!).', 'Calling `defer resp.Body.Close()` BEFORE checking `if err != nil` (`resp` can be `nil` -> nil-pointer panic!).'],
          terminology: [
            { term: 'defer Statement', definition: 'Schedules a cleanup call cleanly in LIFO order when the enclosing function returns (or panics).' },
            { term: 'Variadic Parameter (...T)', definition: 'Trailing parameter collecting zero or more arguments as a `[]T` slice.' }
          ],
          code: 'package main\nimport "fmt"\nfunc trace() {\n    x := 1\n    defer fmt.Println("first-defer x=", x)\n    defer fmt.Println("second-defer")\n    x = 99\n    _ = x\n}\nfunc main() { trace() }',
          expectedOutput: 'second-defer\nfirst-defer x= 1',
          lineByLine: [
            { line: 'defer fmt.Println("first-defer x=", x)', explanation: 'Evaluates `x` as `1` immediately and runs last (LIFO) at exit.' },
            { line: 'defer fmt.Println("second-defer")', explanation: 'Pushed later so runs first when `trace()` returns.' }
          ],
          exercise: {
            title: 'Error-Guarded Variadic Sum Helper',
            question: 'Write `sumPositive(nums ...int) (int, error)`: return `0, errors.New("neg")` if any number `< 0`, else return total, `nil`. Test `(10, 20, 5)` -> print `"35 <nil>"`.',
            requirements: ['Use variadic ...int and Go (int, error) return convention'],
            starterCode: 'package main\nimport (\n    "errors"\n    "fmt"\n)\nfunc sumPositive(nums ...int) (int, error) {\n    // Validate >= 0 and sum\n    return 0, nil\n}\nfunc main() {\n    total, err := sumPositive(10, 20, 5)\n    fmt.Println(total, err)\n}',
            hint: 'total := 0; for _, n := range nums { if n < 0 { return 0, errors.New("neg") }; total += n }; return total, nil',
            testCases: [{ input: '(none)', expectedOutput: '35 <nil>' }],
            solutionCode: 'package main\nimport (\n    "errors"\n    "fmt"\n)\nfunc sumPositive(nums ...int) (int, error) {\n    total := 0\n    for _, n := range nums {\n        if n < 0 {\n            return 0, errors.New("neg")\n        }\n        total += n\n    }\n    return total, nil\n}\nfunc main() {\n    total, err := sumPositive(10, 20, 5)\n    fmt.Println(total, err)\n}',
            solutionExplanation: 'Idiomatic `(val, error)` early exit rejects invalid items cleanly.'
          },
          mcqs: [
            { q: 'When does `defer file.Close()` inside a `for _, p := range paths { f, _ := os.Open(p); defer f.Close() }` loop execute?', opts: ['At end of each loop iteration', 'Only when the ENTIRE surrounding function returns—exhausting open file handles!', 'Before Open finishes', 'Never'], ans: 1, exp: '`defer` is strictly function-scoped; wrap each file step in a helper function.' },
            { q: 'What does `x := 10; defer fmt.Print(x); x = 20` print when the function exits?', opts: ['20', '10 (arguments to deferred calls evaluate immediately at `defer` time!)', '0', 'Compile error'], ans: 1, exp: 'Arguments evaluate upfront; wrap inside `defer func() { fmt.Print(x) }()` if reading final value.' },
            { q: 'In what order do two stacked `defer A(); defer B()` calls execute?', opts: ['A then B (FIFO)', 'B then A (LIFO stack)', 'Parallel goroutines', 'Random'], ans: 1, exp: 'Last-deferred call runs first on exit.' },
            { q: 'Why write `resp, err := http.Get(url); if err != nil { return err }; defer resp.Body.Close()`?', opts: ['Cleaner style only', 'Checking `err != nil` first prevents panicking on `resp.Body` when `resp` is `nil`!', 'Required by net/http', 'Closes faster'], ans: 1, exp: 'Nil-response panics occur if you defer on an unchecked error.' },
            { q: 'How do you pass an existing slice `vals := []int{1, 2}` into `sum(nums ...int)`?', opts: ['sum(vals)', 'sum(vals...)', 'sum(*vals)', 'sum(&vals)'], ans: 1, exp: 'Trailing `...` unpacks a slice cleanly into variadic arguments.' }
          ]
        },
        {
          id: 'go-slices-errors',
          title: 'Arrays, Slices (`len`/`cap`), Shared Backing Pitfalls & Explicit Errors',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Elementary',
          estimatedMinutes: 8,
          subtopics: ['Fixed arrays `[3]int` vs dynamic slices `[]int`', 'append reallocation & shared backing array trap', 'Full slice expression `s[a:b:b]`', 'errors.New & sentinel errors'],
          shortSummary: 'Master Go slice internals (`ptr, len, cap`), prevent silent shared-backing-array overwrites via `s[a:b:b]`, and handle explicit errors cleanly.',
          whyImportant: 'Appending onto a subslice `sub := orig[:2]; sub = append(sub, 99)` OVERWRITES `orig[2]` silently whenever spare capacity remains!',
          realWorldUse: 'Zero-allocation HTTP parsing buffers, ring buffers, and clean `slices.Clone` / Go 1.21 `slices` helpers.',
          explanation: [
            'A Go slice is a tiny 3-word header `(ptr, len, cap)`. Slicing `sub := base[1:3]` shares the EXACT same underlying array! Calling `append(sub, x)` writes directly into `base[3]` if `cap(sub) > len(sub)`—unless you clamp capacity with a 3-index slice **`base[1:3:3]`** or `slices.Clone`.',
            'Always assign back the returned slice: `s = append(s, v)`. Pre-allocate via `make([]T, 0, capHint)` when size is known.'
          ],
          howItWorks: '`slices` package (`go 1.21+`) provides generic `slices.Sort`, `slices.Contains`, and `slices.Delete`.',
          syntax: 'sub := orig[0:2:2] // cap=2 forces fresh array on append!\nout := make([]int, 0, len(in))',
          keyRules: ['Always assign `s = append(s, x)`.', 'Use 3-index slicing `orig[lo:hi:hi]` or `slices.Clone` before appending to a shared subslice.', 'Prefer `make([]T, 0, n)` rather than `make([]T, n)` before `append` (which would leave `n` leading zeros!).'],
          commonMistakes: ['Writing `buf := make([]int, 5); buf = append(buf, 1)` producing `[0 0 0 0 0 1]` instead of `make([]int, 0, 5)` -> `[1]`!', 'Ignoring `append` modifying caller slices via shared capacity.'],
          terminology: [
            { term: '3-Index Slice a[lo:hi:max]', definition: 'Constrains `cap = max - lo` so subsequent `append` allocates a fresh backing array instead of mutating parent elements.' },
            { term: 'Slice Header', definition: 'Value tuple `{ DataPtr, Len, Cap }` passed cheaply by value.' }
          ],
          code: 'package main\nimport "fmt"\nfunc main() {\n    orig := []int{10, 20, 30, 40}\n    safeSub := orig[0:2:2]\n    safeSub = append(safeSub, 99)\n    fmt.Println(orig[2], safeSub)\n}',
          expectedOutput: '30 [10 20 99]',
          lineByLine: [
            { line: 'safeSub := orig[0:2:2]', explanation: 'Caps `safeSub` capacity at `2` so appending triggers fresh copy rather than overwriting `orig[2]`.' }
          ],
          exercise: {
            title: 'Capacity-Preallocated Positive Filter',
            question: 'Filter positives from `[]int{-2, 5, 0, 9, -1}` into `out := make([]int, 0, 5)` and print `out` and `len(out)` -> `"[5 9] 2"`.',
            requirements: ['Initialize with zero len and capacity hint `make([]int, 0, ...)`'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    in := []int{-2, 5, 0, 9, -1}\n    out := make([]int, 0, len(in))\n    // Append > 0 items and print out, len(out)\n}',
            hint: 'for _, v := range in { if v > 0 { out = append(out, v) } }; fmt.Println(out, len(out))',
            testCases: [{ input: '(none)', expectedOutput: '[5 9] 2' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    in := []int{-2, 5, 0, 9, -1}\n    out := make([]int, 0, len(in))\n    for _, v := range in {\n        if v > 0 {\n            out = append(out, v)\n        }\n    }\n    fmt.Println(out, len(out))\n}',
            solutionExplanation: 'Zero-length pre-capacity slice avoids both leading zero bugs and intermediate re-allocations.'
          },
          mcqs: [
            { q: 'What bug happens when `s := make([]int, 3); s = append(s, 7)` runs?', opts: ['Compile error', 'Prints `[0 0 0 7]` (length starts at 3 zeros instead of `make([]int, 0, 3)`!)', 'Prints `[7]`', 'Panics'], ans: 1, exp: 'Pass `len = 0` alongside capacity (`make([]T, 0, cap)`) whenever using `append`.' },
            { q: 'What silent corruption occurs in `orig := []int{1, 2, 3}; sub := orig[:2]; sub = append(sub, 99)`?', opts: ['Nothing happens to orig', '`orig[2]` gets silently overwritten to `99` because `sub` shared spare capacity!', 'Compile error', 'Panics'], ans: 1, exp: 'Limit capacity via `orig[:2:2]` or copy explicitly.' },
            { q: 'Why does `[3]int` NOT satisfy a function parameter taking `[]int`?', opts: ['Both identical', '`[3]int` is a fixed-length value array; `[]int` is a dynamic slice!', 'Strings only', 'Pointer required'], ans: 1, exp: 'Arrays include length in their type and copy all elements on assignment.' },
            { q: 'What is safe to do on a `var s []int` (`nil` slice) in Go without panicking?', opts: ['s[0] = 1', 'len(s), range s, and s = append(s, 1) all work safely on nil slices!', 'copy(s, other)', 'Nothing works'], ans: 1, exp: 'Nil slices behave identically to 0-length slices for `len`, `range`, and `append`!' },
            { q: 'Which standard library package (`go 1.21+`) supplies `Contains`, `Sort`, and `Clone` generically on slices?', opts: ['container/list', 'slices', 'sortutil', 'math/slices'], ans: 1, exp: 'Standard `slices` replaces noisy `sort.Slice` boilerplate.' }
          ]
        },
        {
          id: 'go-maps-sets',
          title: 'Maps (`make`), Comma-OK Lookup, Set Idioms & Concurrency Panics',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Nil map write panic vs read safety', 'Comma-ok idiom (`v, ok := m[k]`)', '`map[T]struct{}` zero-memory Set', 'Mutex / sync.Map for concurrency'],
          shortSummary: 'Initialize maps properly before writes, distinguish zero values from missing keys using comma-ok, and avoid concurrent map fatal crashes.',
          whyImportant: 'Writing to a `nil` map (`var m map[string]int; m["a"] = 1`) PANICS at runtime, and concurrent map reads+writes CRASH the entire Go process with an unrecoverable fatal error!',
          realWorldUse: 'Frequency counters, O(1) lookup caches, `map[string]struct{}` deduplication sets.',
          explanation: [
            'Reading a missing key from a Go map (`m["missing"]`) returns the zero value (`0`, `""`) WITHOUT crashing—so ALWAYS use **`v, ok := m[k]`** to distinguish an actual stored `0` from an absent key!',
            'Initialize maps with `make(map[K]V)` or literal `map[K]V{}` BEFORE any write (writing to `nil` panics!). Use `map[K]struct{}` (0 bytes per value!) as Go’s idiomatic HashSet.'
          ],
          howItWorks: 'Always guard shared cross-goroutine maps with `sync.RWMutex` or `sync.Map`—Go terminates processes immediately on simultaneous map race writes.',
          syntax: 'seen := make(map[string]struct{})\nseen["ok"] = struct{}{}\nif _, exists := seen["ok"]; exists { ... }',
          keyRules: ['NEVER write to an uninitialized `var m map[K]V` (`nil`)—initialize with `make` or `{}` first.', 'Use `val, ok := m[k]` whenever zero value (`0`, `false`, `""`) is also a valid stored entry.', 'Protect maps accessed by multiple goroutines with `sync.RWMutex` (`recover()` cannot catch fatal concurrent map panics!).'],
          commonMistakes: ['Writing `var counts map[string]int; counts["a"]++` -> immediate panic `assignment to entry in nil map`!', 'Checking `if m[k] == 0` thinking `k` is missing even when `{ "k": 0 }` exists!'],
          terminology: [
            { term: 'Comma-OK Idiom', definition: '`v, ok := m[k]` two-value map read returning `ok == true` only if the key exists.' },
            { term: 'Zero-Byte Set (struct{})', definition: '`map[T]struct{}` storing empty structs consuming zero heap value bytes.' }
          ],
          code: 'package main\nimport "fmt"\nfunc main() {\n    scores := map[string]int{"ada": 0}\n    val, ok := scores["ada"]\n    _, miss := scores["bob"]\n    fmt.Println(val, ok, miss)\n}',
          expectedOutput: '0 true false',
          lineByLine: [
            { line: 'val, ok := scores["ada"]', explanation: 'Confirms `"ada"` genuinely exists (`ok=true`) even though stored score is zero `0`.' }
          ],
          exercise: {
            title: 'Zero-Allocation Word Deduplication Set',
            question: 'Insert `[]string{"go", "rust", "go", "ts"}` into `seen := make(map[string]struct{})` and print `len(seen)` and membership of `"rust"` -> `"3 true"`.',
            requirements: ['Use map[string]struct{} set idiom with make()'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    words := []string{"go", "rust", "go", "ts"}\n    // Deduplicate with map[string]struct{}\n    _ = words\n}',
            hint: 'seen := make(map[string]struct{}); for _, w := range words { seen[w] = struct{}{} }; _, has := seen["rust"]; fmt.Println(len(seen), has)',
            testCases: [{ input: '(none)', expectedOutput: '3 true' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    words := []string{"go", "rust", "go", "ts"}\n    seen := make(map[string]struct{})\n    for _, w := range words {\n        seen[w] = struct{}{}\n    }\n    _, hasRust := seen["rust"]\n    fmt.Println(len(seen), hasRust)\n}',
            solutionExplanation: '`struct{}{}` uses 0 bytes per entry while giving O(1) hash lookup.'
          },
          mcqs: [
            { q: 'What happens at runtime if you execute `var m map[string]int; fmt.Println(m["x"]); m["x"] = 1`?', opts: ['Both fail', 'Reading `m["x"]` safely returns `0`; writing `m["x"] = 1` PANICS (`assignment to entry in nil map`)!', 'Both succeed', 'Compile error'], ans: 1, exp: 'Nil maps support safe zero-value reads and `len`, while writes require `make` initialization.' },
            { q: 'Why does concurrent map read + write across two goroutines ignore `recover()` and crash immediately?', opts: ['Memory leak', 'Go runtime issues a fatal unrecoverable throw on map race corruption—always use `sync.RWMutex` or `sync.Map`!', 'Syntax error', 'Drops keys'], ans: 1, exp: 'Synchronize concurrent map mutations explicitly.' },
            { q: 'Why prefer `map[string]struct{}` over `map[string]bool` for large deduplication sets?', opts: ['bool fails lookups', 'Empty `struct{}{}` consumes 0 bytes per entry whereas `bool` takes 1 byte + padding', 'Faster compile', 'Allows nil'], ans: 1, exp: '`struct{}{}` has zero byte footprint.' },
            { q: 'Can you take the pointer address `&myMap["key"]` in Go?', opts: ['Yes', 'No—compile error because map buckets resize and relocate values in memory cleanly!', 'Only for ints', 'Only with unsafe'], ans: 1, exp: 'Store `*User` pointer values inside the map (`map[string]*User`) if field-addressable mutations are needed.' },
            { q: 'What happens when deleting a key `delete(m, "missing")` that does not exist in `m` (even if `m` is `nil`)?', opts: ['Panics', 'Safe no-op returning cleanly without panic', 'Throws error', 'Clears map'], ans: 1, exp: '`delete()` is a safe no-op on missing keys and nil maps.' }
          ]
        },
        {
          id: 'go-recursion-pointers',
          title: 'Pointers (`*T` / `&x`), Escape Analysis & Stack-Safe Recursion',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Safe Go pointers (no arithmetic)', 'Value vs pointer semantics', 'Heap escape analysis cleanly handled', 'Growable goroutine stacks'],
          shortSummary: 'Use safe non-arithmetic Go pointers (`&x`, `*p`) to share mutation cleanly while letting Go’s compiler decide stack vs heap allocation.',
          whyImportant: 'Returning `&localStruct` from a Go function is 100% SAFE (unlike C!) because Go’s escape analysis moves it to the garbage-collected heap automatically!',
          realWorldUse: 'Mutating service configs, nilable JSON update fields (`*string`), and tree/graph nodes.',
          explanation: [
            'Go supports typed pointers (`&x`, `*p`) for sharing and mutating values WITHOUT pointer arithmetic (`p + 1` is forbidden cleanly unless using `unsafe`).',
            'Never return `&localVar` out of fear: Go’s compiler escape analyzer promotes escaping locals onto the heap safely, while small structs kept on the stack pay zero GC cost!'
          ],
          howItWorks: 'Always check `p != nil` before dereferencing `*p` to prevent nil-pointer dereference panics.',
          syntax: 'func bump(n *int) {\n    if n != nil { *n += 1 }\n}',
          keyRules: ['Guard `p != nil` before dereferencing `*p`.', 'Returning `&localVar` from a function is completely memory-safe in Go.', 'Remember Go does NOT have tail-call optimization—prefer iterative loops over deep O(n) chain recursion.'],
          commonMistakes: ['Passing large 5KB structs by value inside hot loops OR wrapping tiny immutable ints/small structs inside unnecessary heap pointers (`*int` when optionality is not needed).', 'Dereferencing nil pointers returned unchecked.'],
          terminology: [
            { term: 'Escape Analysis', definition: 'Compiler pass moving variables onto the GC heap whenever pointers outlive their creating function frame.' },
            { term: 'Nil-Safe Pointer Guard', definition: 'Checking `p != nil` prior to `*p` dereference to avoid runtime panics.' }
          ],
          code: 'package main\nimport "fmt"\nfunc newCounter(start int) *int {\n    v := start\n    return &v // safely escapes to heap!\n}\nfunc main() {\n    p := newCounter(41)\n    *p++\n    fmt.Println(*p)\n}',
          expectedOutput: '42',
          lineByLine: [
            { line: 'return &v', explanation: 'Safe in Go—compiler escape analysis allocates `v` on heap automatically.' },
            { line: '*p++', explanation: 'Dereferences pointer and increments pointed integer value.' }
          ],
          exercise: {
            title: 'Nil-Safe In-Place Incrementer',
            question: 'Write `addBonus(score *int, delta int)` that checks `score != nil` and adds `delta`, then call on `val := 90` (`&val`, `10`) and also safely call on `nil` -> print `100`.',
            requirements: ['Check `score != nil` before dereference'],
            starterCode: 'package main\nimport "fmt"\nfunc addBonus(score *int, delta int) {\n    // Nil-safe increment\n}\nfunc main() {\n    val := 90\n    addBonus(&val, 10)\n    addBonus(nil, 50)\n    fmt.Println(val)\n}',
            hint: 'if score != nil { *score += delta }',
            testCases: [{ input: '(none)', expectedOutput: '100' }],
            solutionCode: 'package main\nimport "fmt"\nfunc addBonus(score *int, delta int) {\n    if score != nil {\n        *score += delta\n    }\n}\nfunc main() {\n    val := 90\n    addBonus(&val, 10)\n    addBonus(nil, 50)\n    fmt.Println(val)\n}',
            solutionExplanation: 'Guarding `score != nil` prevents panicking when optional callers pass `nil`.'
          },
          mcqs: [
            { q: 'What happens if a Go function allocates `u := User{Name: "Ada"}` locally and executes `return &u`?', opts: ['Undefined behavior dangling pointer like C!', '100% safe—escape analysis automatically allocates `u` on the heap', 'Compile error', 'Copies value instead'], ans: 1, exp: 'Go guarantees pointer memory safety through escape analysis + GC.' },
            { q: 'Does Go allow pointer arithmetic (`ptr++` or `ptr + 1` on `*int`) in normal safe code?', opts: ['Yes', 'No—Go forbids pointer arithmetic outside `unsafe.Pointer` for safety', 'Only on slices', 'Only inside structs'], ans: 1, exp: 'Safe Go prohibits arithmetic off arbitrary pointers.' },
            { q: 'What happens if `*p = 5` executes when `var p *int` is `nil`?', opts: ['No-op', 'Runtime panic: invalid memory address or nil pointer dereference', 'Allocates int', 'Compile error'], ans: 1, exp: 'Always verify `p != nil` or initialize via `&val` / `new(int)`.' },
            { q: 'Which tiny Go feature eliminates `new()` overhead cleanly in struct initialization?', opts: ['&User{Name: "Ada"}', 'malloc', 'calloc', 'alloc'], ans: 0, exp: '`&T{...}` takes the address of a composite literal directly.' },
            { q: 'How do Go stack memory handle recursive calls differently from fixed 1MB C threads?', opts: ['No stack frames', 'Goroutine stacks start tiny (~2KB) and grow dynamically if needed up to gigabytes', 'Tail-call elimination guaranteed', 'Uses heap only'], ans: 1, exp: 'Growable segmented/contiguous stacks handle moderate recursion safely, though tail-call optimization is absent.' }
          ]
        },
        {
          id: 'go-while-control',
          title: 'While-Style Loops, `break`/`continue` & Labelled Loop Control',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['for cond {} while pattern', 'break & continue inside for', 'Labelled `outer: break outer`', 'Avoiding continue infinite loops'],
          shortSummary: 'Write clean while-style sentinel loops using `for cond {}` and break cleanly out of nested loops or `select` blocks using labels.',
          whyImportant: 'Without an explicit `outer:` label, `break` inside a `select` or `switch` inside a `for` loop does NOT exit the `for` loop!',
          realWorldUse: 'Polling retries, digit/GCD loops, and exiting `for { select { ... } }` worker loops.',
          explanation: [
            'Go omits the `while` keyword—just write `for n > 0 { ... }`! For post-test execution (`do-while`), write `for { ... if done { break } }`.',
            'When nesting a `switch` or `select` inside a `for` loop, label the loop (`loop: for { select { case <-ctx.Done(): break loop } }`) so `break loop` exits BOTH cleanly!'
          ],
          howItWorks: 'Always update loop progress variables BEFORE calling `continue`.',
          syntax: 'outer:\nfor _, row := range grid {\n    for _, v := range row {\n        if v < 0 { break outer }\n    }\n}',
          keyRules: ['Write `for cond {}` cleanly in place of `while (cond)`.', 'Label outer `for` loops whenever breaking out from an inner `switch`, `select`, or 2D nested loop.', 'Advance loop counters BEFORE `continue`.'],
          commonMistakes: ['Writing bare `break` inside `for { select { case <-ctx.Done(): break } }` (spins forever in the `for` loop!).', 'Skipping counter update prior to `continue`.'],
          terminology: [{ term: 'Labelled Break', definition: 'Targeted `break labelName` exiting nested loop, switch, or select scopes explicitly.' }],
          code: 'package main\nimport "fmt"\nfunc main() {\n    n, sum := 482, 0\n    for n > 0 {\n        sum += n % 10\n        n /= 10\n    }\n    fmt.Println(sum)\n}',
          expectedOutput: '14',
          lineByLine: [{ line: 'for n > 0', explanation: 'Idiomatic Go while-style loop reducing `n` cleanly toward zero.' }],
          exercise: {
            title: '2D Grid Match with Labelled Break',
            question: 'Search `grid := [][]int{{1, 2}, {3, -5}, {4, 6}}` using `outer:` label, stop immediately on the first negative `< 0`, and print it -> `"-5"`.',
            requirements: ['Use labelled break outer cleanly'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    grid := [][]int{{1, 2}, {3, -5}, {4, 6}}\n    found := 0\n    // Search with outer: label break\n    _ = grid; _ = found\n}',
            hint: 'outer: for _, row := range grid { for _, v := range row { if v < 0 { found = v; break outer } } }',
            testCases: [{ input: '(none)', expectedOutput: '-5' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    grid := [][]int{{1, 2}, {3, -5}, {4, 6}}\n    found := 0\nouter:\n    for _, row := range grid {\n        for _, v := range row {\n            if v < 0 {\n                found = v\n                break outer\n            }\n        }\n    }\n    fmt.Println(found)\n}',
            solutionExplanation: '`break outer` cleanly halts both inner and outer scans on the first match.'
          },
          mcqs: [
            { q: 'What happens inside `for { select { case <-stop: break } }` without a loop label?', opts: ['Exits loop cleanly', '`break` exits ONLY the `select`, trapping the goroutine in an infinite loop!', 'Compile error', 'Panics'], ans: 1, exp: 'Use `return` or `loop: for { select { ... break loop } }`.' },
            { q: 'Which Go syntax replaces `while (x < 10)` from C/Java?', opts: ['while x < 10 {}', 'for x < 10 {}', 'loop x < 10 {}', 'do while'], ans: 1, exp: '`for` serves all 3 loop forms cleanly in Go.' },
            { q: 'How do you write an idiomatic Go post-condition loop ("run once, then stop if done")?', opts: ['do {} while cond', 'for { ...; if stop { break } }', 'repeat until', 'for ; ; cond {}'], ans: 1, exp: 'Unconditional `for {}` + bottom `if stop { break }` handles post-checks concisely.' },
            { q: 'Why verify counter update before `continue` in `for i < n`?', opts: ['Syntax rule', 'Skipping `i++` before `continue` causes an infinite hang on that index', 'Faster GC', 'gofmt rule'], ans: 1, exp: 'Place progress guarantees ahead of `continue` or use `for i := 0; ...` headers.' },
            { q: 'Can Go `goto` jump OVER a variable declaration into its scope?', opts: ['Yes', 'No—Go explicitly forbids `goto` jumping over variable declarations or into new blocks!', 'Only in unsafe', 'Runtime panic'], ans: 1, exp: 'Go restricts `goto` strictly to safe backward/forward jumps within non-initializing scopes.' }
          ]
        },
        {
          id: 'go-recursion-closures',
          title: 'First-Class Functions, Closures, Recursion & Pass-by-Value',
          chapterTitle: 'Chapter 2: Control Flow & Data Structures',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Everything is pass-by-value in Go', 'Closures capturing outer bindings', 'Recursive func literals (declare var first)', 'Memoized Fibonacci'],
          shortSummary: 'Build stateful function closures, understand recursive variable-closure rules, and recognize why EVERYTHING in Go passes by value.',
          whyImportant: 'Declaring `fn := func(n int) int { return fn(n-1) }` FAILS compilation unless you write `var fn func(int) int; fn = func(n int) int { ... }` first!',
          realWorldUse: 'HTTP middleware decorators (`func(http.Handler) http.Handler`), stateful iterators, and `sort.Slice` comparators.',
          explanation: [
            'In Go, **ALL function arguments pass strictly by value** (copying ints, structs, pointer addresses, or 3-word slice headers). Mutating a slice’s elements modifies shared backing data, yet `append` reassigns only the local slice copy unless you return the slice or pass `*[]T`!',
            'To write a recursive anonymous closure inside a function, declare `var fib func(int) int` BEFORE assigning `fib = func(n int) int { ... }`.'
          ],
          howItWorks: 'Closures capture mutable references to captured outer locals, persisting across calls.',
          syntax: 'func makeCounter() func() int {\n    n := 0\n    return func() int { n++; return n }\n}',
          keyRules: ['Return updated slices (`s = append(s, v)`) rather than appending solely inside a value-passed `func f(s []int)`.', 'Pre-declare `var rec func(...)` cleanly before recursive closure literals.', 'Use closures cleanly for `http.Handler` middleware wrappers.'],
          commonMistakes: ['Writing `func addItem(s []int) { s = append(s, 9) }` expecting caller’s `s` length to increase (caller’s slice header len stays unchanged!).', 'Self-referencing `fn := func() { fn() }` in single `:=` step (compile error: undefined `fn`).'],
          terminology: [{ term: 'Pass-by-Value Slice Header', definition: 'Passing `[]T` copies `(ptr, len, cap)` by value: element writes (`s[0]=9`) are visible, `append` length increases are NOT!' }],
          code: 'package main\nimport "fmt"\nfunc makeInc() func(int) int {\n    total := 0\n    return func(d int) int { total += d; return total }\n}\nfunc main() {\n    inc := makeInc()\n    fmt.Println(inc(5), inc(3))\n}',
          expectedOutput: '5 8',
          lineByLine: [{ line: 'return func(d int) int { total += d; return total }', explanation: 'Closure captures `total` on the heap preserving running sum across invocations.' }],
          exercise: {
            title: 'Pre-Declared Recursive Closure Memoizer',
            question: 'Pre-declare `var fib func(int) int`, memoize in `map[int]int`, and print `fib(10)` -> `"55"`.',
            requirements: ['Pre-declare var fib func(int) int before recursive closure assignment'],
            starterCode: 'package main\nimport "fmt"\nfunc main() {\n    memo := map[int]int{0: 0, 1: 1}\n    var fib func(int) int\n    // Assign recursive memoized fib closure and print fib(10)\n    _ = memo; _ = fib\n}',
            hint: 'fib = func(n int) int { if v, ok := memo[n]; ok { return v }; memo[n] = fib(n-1) + fib(n-2); return memo[n] }',
            testCases: [{ input: '(none)', expectedOutput: '55' }],
            solutionCode: 'package main\nimport "fmt"\nfunc main() {\n    memo := map[int]int{0: 0, 1: 1}\n    var fib func(int) int\n    fib = func(n int) int {\n        if v, ok := memo[n]; ok { return v }\n        memo[n] = fib(n-1) + fib(n-2)\n        return memo[n]\n    }\n    fmt.Println(fib(10))\n}',
            solutionExplanation: 'Pre-declaring `var fib` allows the closure body to capture `fib` cleanly.'
          },
          mcqs: [
            { q: 'After `func push(s []int) { s = append(s, 99) }`, what does caller `a := []int{1}; push(a); fmt.Print(len(a))` print?', opts: ['2', '1 (slices pass header `(ptr, len, cap)` by value so `append` updated only `push`’s local `len`!)', 'Panics', '0'], ans: 1, exp: 'Return the new slice (`func push(s []int) []int`) when appending!' },
            { q: 'Why does `f := func(n int) int { return f(n-1) }` fail to compile in Go?', opts: ['No recursion in Go', 'Inside the right-hand side of `:=`, `f` is not yet in scope—pre-declare `var f func(int) int` first!', 'Closure limit', 'Missing return'], ans: 1, exp: 'Separate `var f` declaration from `f = func(...)` initialization cleanly.' },
            { q: 'When `c := makeCounter()` closes over `count := 0`, where does Go allocate `count`?', opts: ['CPU register only', 'Heap (via escape analysis) so `count` safely outlives `makeCounter()` returning!', 'Stack corrupted', 'Global variable'], ans: 1, exp: 'Escape analysis automatically heap-allocates captured closure variables.' },
            { q: 'Which pattern builds idiomatic `net/http` middleware in Go?', opts: ['Abstract base class', 'Higher-order closure `func WithAuth(next http.Handler) http.Handler`', 'Struct tags', 'Reflection'], ans: 1, exp: 'First-class function wrappers chain cleanly across Go web routers.' },
            { q: 'When passing a `map[string]int` to a function that executes `m["x"] = 1`, does the caller see `"x"`?', opts: ['No, maps copy buckets', 'Yes—the map value itself is a header pointer referencing the underlying hash buckets (though reassigning `m = nil` won’t affect caller)!', 'Only pointer maps', 'Panics'], ans: 1, exp: 'Map mutations affect shared hash tables cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'go-m3-intermediate',
      title: 'Module 3: Structs, Methods, Interfaces, Error Chains & Generics',
      description: 'Structs & embedding, pointer vs value receivers, implicit interfaces & nil-interface trap, error wrapping (%w/Is/As), generics, and file/package design.',
      topics: [
        {
          id: 'go-structs-interfaces',
          title: 'Structs, Composition Embedding & Implicit Interfaces',
          chapterTitle: 'Chapter 3: Structs, Interfaces & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Struct embedding vs inheritance', 'Pointer `(r *T)` vs value `(r T)` receivers', 'Implicit interface satisfaction (`io.Reader`)', 'Accept interfaces, return structs'],
          shortSummary: 'Model data with structs and embedding, pick pointer vs value receivers consistently, and satisfy Go interfaces implicitly.',
          whyImportant: 'In Go you NEVER write `implements`: any type implementing `.Read([]byte)` IS an `io.Reader` automatically, making mocking and composition effortless!',
          realWorldUse: 'Standard `io.Reader`/`io.Writer`, HTTP handlers (`http.Handler`), and dependency-injected repositories.',
          explanation: [
            'Follow Go’s golden guideline: **accept small interfaces (`Reader`, `Store`), return concrete structs**—and keep all methods of a type consistently using EITHER pointer receivers (`*T`, needed whenever mutating fields or holding a Mutex) OR value receivers (`T`).',
            'Important trap: returning a typed nil pointer (`var err *MyErr = nil`) inside an interface (`var out error = err`) makes `out != nil` TRUE because interface holds `(type: *MyErr, value: nil)`!'
          ],
          howItWorks: 'An interface variable stores two words: `(concreteType, concreteValue)`. It is `nil` ONLY when BOTH words are nil.',
          syntax: 'type Greeter interface { Greet() string }\nfunc (u User) Greet() string { return u.Name }',
          keyRules: ['Keep receivers consistent across a struct (if one method mutates `*T`, make all methods `*T`).', 'Keep interfaces small (1–3 methods) and define them in the CONSUMER package.', 'Return concrete `error` `nil` directly—NEVER return a typed nil `*MyCustomErr` pointer coerced into `error`!'],
          commonMistakes: ['Returning `var custom *AppError = nil; return custom` as `error` -> `if err != nil` evaluates TRUE cleanly crashing error checks!', 'Mixing value `(T)` and pointer `(*T)` receivers inconsistently breaking interface satisfaction on values.'],
          terminology: [
            { term: 'Implicit Interface', definition: 'Automatic interface satisfaction without an `implements` keyword—having the matching method set suffices.' },
            { term: 'Typed-Nil Interface Trap', definition: 'Interface holding a concrete nil pointer type (`*Err, nil`) evaluating `!= nil` as true!' }
          ],
          code: 'package main\nimport "fmt"\ntype Counter struct{ N int }\nfunc (c *Counter) Add(x int) { c.N += x }\nfunc main() {\n    c := Counter{N: 10}\n    c.Add(5)\n    fmt.Println(c.N)\n}',
          expectedOutput: '15',
          lineByLine: [
            { line: 'func (c *Counter) Add(x int)', explanation: 'Pointer receiver mutates caller’s struct field directly instead of a copy.' }
          ],
          exercise: {
            title: 'Polymorphic Interface Area Calculator',
            question: 'Define `type Shape interface { Area() int }`, struct `Rect{W, H int}` implementing `Area() int`, pass `Rect{6, 7}` into `printArea(s Shape)` -> print `"42"`.',
            requirements: ['Implement Shape implicitly without implements keyword'],
            starterCode: 'package main\nimport "fmt"\ntype Shape interface { Area() int }\ntype Rect struct{ W, H int }\n// Implement Area() on Rect and printArea(s Shape)\nfunc main() {\n    // Call printArea(Rect{6, 7})\n}',
            hint: 'func (r Rect) Area() int { return r.W * r.H }; func printArea(s Shape) { fmt.Println(s.Area()) }',
            testCases: [{ input: '(none)', expectedOutput: '42' }],
            solutionCode: 'package main\nimport "fmt"\ntype Shape interface { Area() int }\ntype Rect struct{ W, H int }\nfunc (r Rect) Area() int { return r.W * r.H }\nfunc printArea(s Shape) { fmt.Println(s.Area()) }\nfunc main() {\n    printArea(Rect{W: 6, H: 7})\n}',
            solutionExplanation: 'Rect satisfies Shape automatically by implementing `Area() int` cleanly.'
          },
          mcqs: [
            { q: 'Why does `var p *MyErr = nil; var err error = p; fmt.Println(err == nil)` print `false`?!', opts: ['Go compiler bug', 'Because an interface is `nil` ONLY when BOTH its dynamic type and value are nil—`err` holds type `*MyErr`!', 'Must use ===', 'Strings fail'], ans: 1, exp: 'Return bare `nil` directly for zero-error `error` values.' },
            { q: 'When MUST a struct method use a pointer receiver `func (s *Srv)` rather than value `(s Srv)`?', opts: ['Always', 'When mutating receiver fields OR when the struct holds non-copyable fields like `sync.Mutex`', 'Only on interfaces', 'Never'], ans: 1, exp: 'Copying a `sync.Mutex` by value corrupts locking!' },
            { q: 'Where should Go interfaces idiomatically be declared following "Accept interfaces, return structs"?', opts: ['One big interfaces.go', 'Small 1–2 method interfaces declared cleanly right inside the CONSUMER package using them', 'Inside struct tags', 'Never'], ans: 1, exp: 'Decouples caller from concrete implementation cleanly.' },
            { q: 'How do you safely type-assert an `any` (`interface{}`) value `x` to `string` without panicking?', opts: ['x.(string) directly', 's, ok := x.(string) using comma-ok!', 'string(x)', 'x as string'], ans: 1, exp: 'Unchecked `x.(T)` panics on mismatch; comma-ok `s, ok := x.(T)` never panics.' },
            { q: 'What happens if a struct `Admin` embeds `User` anonymously (`type Admin struct { User; Level int }`)?', opts: ['True OOP class subtyping (`[]User` accepts `Admin`)', '`User`’s fields and methods promote onto `Admin`, though `Admin` stays a distinct type (composition, NOT inheritance!)', 'Compile error', 'Hides User'], ans: 1, exp: 'Embedding promotes methods cleanly via composition, not subtyping.' }
          ]
        },
        {
          id: 'go-error-handling',
          title: 'Idiomatic Error Handling (`%w`, `errors.Is`, `errors.As`) & `panic`/`recover`',
          chapterTitle: 'Chapter 3: Structs, Interfaces & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Sentinel errors (`ErrNotFound`)', '`fmt.Errorf("...: %w", err)` wrapping', '`errors.Is` vs `==`', 'When panic/recover IS acceptable'],
          shortSummary: 'Build traceable error chains with `%w`, inspect wrapped errors reliably via `errors.Is`/`errors.As`, and keep `panic` out of normal control flow.',
          whyImportant: 'Checking `err == ErrNotFound` FAILS if the caller wrapped the error with context—`errors.Is(err, ErrNotFound)` unwraps chains reliably!',
          realWorldUse: 'SQL `ErrNoRows` mapping to HTTP 404, HTTP middleware `recover()` boundaries, and structured logs.',
          explanation: [
            'Go treats errors as explicit return values rather than hidden throw/catch control flow. Add useful context upward via `fmt.Errorf("fetch user %d: %w", id, err)` using **`%w`** so downstream callers can still inspect the root cause with **`errors.Is`** or **`errors.As`**!',
            'Reserve `panic` solely for truly unrecoverable programmer bugs (or startup impossible config) and HTTP top-level middleware recovery.'
          ],
          howItWorks: '`errors.Is` walks `.Unwrap()` links recursively comparing against sentinel errors cleanly.',
          syntax: 'wrapped := fmt.Errorf("load cfg: %w", ErrMissing)\nif errors.Is(wrapped, ErrMissing) { ... }',
          keyRules: ['Inspect wrapped errors using `errors.Is(err, target)` / `errors.As(err, &typed)`—NEVER raw `err == target`.', 'Start error strings lowercase with no trailing punctuation (`"open file: permission denied"`).', 'NEVER return or ignore `_` errors silently on critical I/O or security operations.'],
          commonMistakes: ['Writing `fmt.Errorf("failed: %v", err)` using `%v` instead of `%w` when intending callers to match `errors.Is`!', 'Comparing wrapped errors with `err == os.ErrNotExist` (fails once wrapped!).'],
          terminology: [
            { term: '%w Verb (Error Wrapping)', definition: 'Produces an `Unwrap() error` chain link readable cleanly by `errors.Is` and `errors.As`.' },
            { term: 'Sentinel Error', definition: 'Package-exported predeclared error variable (`var ErrNotFound = errors.New(...)`) matched via `errors.Is`.' }
          ],
          code: 'package main\nimport (\n    "errors"\n    "fmt"\n)\nvar ErrEmpty = errors.New("empty")\nfunc main() {\n    wrapped := fmt.Errorf("parse: %w", ErrEmpty)\n    fmt.Println(errors.Is(wrapped, ErrEmpty))\n}',
          expectedOutput: 'true',
          lineByLine: [
            { line: 'fmt.Errorf("parse: %w", ErrEmpty)', explanation: 'Wraps sentinel error cleanly with `%w` while preserving chain.' },
            { line: 'errors.Is(wrapped, ErrEmpty)', explanation: 'Unwraps chain cleanly and returns `true` even though strings differ.' }
          ],
          exercise: {
            title: 'Wrapped Sentinel Error Checker',
            question: 'Create sentinel `var ErrDenied = errors.New("denied")`, write `check(role string) error` wrapping `ErrDenied` via `fmt.Errorf("auth: %w", ErrDenied)` when `"guest"`, and print `errors.Is(check("guest"), ErrDenied)` -> `"true"`.',
            requirements: ['Wrap using %w and check with errors.Is'],
            starterCode: 'package main\nimport (\n    "errors"\n    "fmt"\n)\nvar ErrDenied = errors.New("denied")\nfunc check(role string) error {\n    // Wrap ErrDenied when role == "guest"\n    return nil\n}\nfunc main() { fmt.Println(errors.Is(check("guest"), ErrDenied)) }',
            hint: 'if role == "guest" { return fmt.Errorf("auth: %w", ErrDenied) }; return nil',
            testCases: [{ input: '(none)', expectedOutput: 'true' }],
            solutionCode: 'package main\nimport (\n    "errors"\n    "fmt"\n)\nvar ErrDenied = errors.New("denied")\nfunc check(role string) error {\n    if role == "guest" {\n        return fmt.Errorf("auth: %w", ErrDenied)\n    }\n    return nil\n}\nfunc main() { fmt.Println(errors.Is(check("guest"), ErrDenied)) }',
            solutionExplanation: '`%w` keeps `ErrDenied` discoverable via `errors.Is` across wrapping layers.'
          },
          mcqs: [
            { q: 'Why does `err == sql.ErrNoRows` return `false` if a repository did `return fmt.Errorf("find user: %w", sql.ErrNoRows)`?', opts: ['%w discards identity', 'Wrapped error is a new wrapper value; use `errors.Is(err, sql.ErrNoRows)` cleanly!', 'SQL requires errors.As', 'Go bug'], ans: 1, exp: '`errors.Is` walks the unwrap chain properly.' },
            { q: 'What is the subtle difference between `%w` and `%v` inside `fmt.Errorf`?', opts: ['Identical', '`%w` keeps the error wrapped for `errors.Is`/`errors.As`, whereas `%v` flattens to plain text hiding inner types', '%v panics', '%w prints quotes'], ans: 1, exp: 'Use `%w` when exposing causes; `%v` when intentionally hiding internal dependency types.' },
            { q: 'Which helper extracts a concrete typed error struct (`*net.OpError`) from an arbitrary wrapped error chain?', opts: ['errors.Is', 'errors.As(err, &target)', 'errors.Unwrap once', 'reflect.TypeOf'], ans: 1, exp: '`errors.As` finds the first matching typed error in the unwrap tree.' },
            { q: 'Which library design violates Go conventions for library functions?', opts: ['Returning (Val, error)', 'Calling `panic()` when a file does not exist or network times out inside a library', 'Using %w context', 'Returning nil on success'], ans: 1, exp: 'Libraries should return `error`, never `panic` on expected operational failures.' },
            { q: 'Which Go 1.20+ function combines multiple independent errors cleanly into one inspectable `error`?', opts: ['errors.Merge', 'errors.Join(err1, err2)', 'fmt.MultiError', 'errors.Combine'], ans: 1, exp: '`errors.Join` returns a multi-unwrap error compatible with `errors.Is` and `errors.As`.' }
          ]
        },
        {
          id: 'go-generics-files',
          title: 'Go Generics (`[T comparable]`), File I/O (`os`, `filepath`) & Modules',
          chapterTitle: 'Chapter 3: Structs, Interfaces & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Type parameters `[T comparable]`', 'cmp.Ordered & slices generics', 'os.ReadFile & filepath.Join', 'Clean module layout'],
          shortSummary: 'Eliminate duplicated slice/map utilities via Go 1.18+ type parameters while handling cross-platform files cleanly with `os` and `filepath`.',
          whyImportant: 'Hardcoding `"dir/" + file` breaks on Windows/UNC paths while `filepath.Join` handles OS separators safely, and generics cut copy-pasted collection loops cleanly.',
          realWorldUse: 'Reusable data helpers (`Keys[K comparable, V any]`), config file loaders, and CLI utilities.',
          explanation: [
            'Go 1.18 introduced type parameters (`func MapKeys[K comparable, V any](m map[K]V) []K`) and Go 1.21 added `cmp.Ordered` + `min(a, b)` / `max(a, b)` / `clear(m)` built-ins!',
            'Build paths with **`filepath.Join(dir, name)`** (or `path.Join` strictly for forward-slash URLs) and read small files concisely with `os.ReadFile`.'
          ],
          howItWorks: 'Always check `os.WriteFile` permissions (`0o600` for secrets, `0o644` for regular configs) and sanitize untrusted path segments against `..` traversal.',
          syntax: 'func MinVal[T cmp.Ordered](a, b T) T { if a < b { return a }; return b }',
          keyRules: ['Keep generics concise (`comparable`, `cmp.Ordered`) rather than writing abstract generics prematurely.', 'Use `filepath.Join` for filesystem paths and `path.Join` only for HTTP URLs.', 'Guard `filepath.Base(userName)` against `../../etc/passwd` path traversal!'],
          commonMistakes: ['Using `os.ReadFile` directly on multi-gigabyte log files (streams cleanly via `os.Open` + `bufio.Scanner` / `io.Copy`!).', 'Writing custom `MinInt`/`MinFloat64` when Go 1.21+ has built-in `min(a, b)` & `max(a, b)`!'],
          terminology: [
            { term: 'comparable Constraint', definition: 'Built-in constraint allowing `==` and `!=` (required for generic map keys `map[K]V`).' },
            { term: 'cmp.Ordered', definition: 'Go 1.21 constraint covering numeric and string types supporting `<`, `<=`, `>`, `>=`.' }
          ],
          code: 'package main\nimport (\n    "cmp"\n    "fmt"\n)\nfunc clamp[T cmp.Ordered](v, lo, hi T) T {\n    if v < lo { return lo }\n    if v > hi { return hi }\n    return v\n}\nfunc main() { fmt.Println(clamp(150, 0, 100), min(7, 3)) }',
          expectedOutput: '100 3',
          lineByLine: [
            { line: 'func clamp[T cmp.Ordered](v, lo, hi T) T', explanation: 'Generic helper constraining numeric or string ordering cleanly.' }
          ],
          exercise: {
            title: 'Generic Deduplication Filter (`comparable`)',
            question: 'Write generic `uniq[T comparable](in []T) []T` preserving first-seen order using `map[T]struct{}`, and print `uniq([]int{3, 1, 3, 2, 1})` -> `"[3 1 2]"`.',
            requirements: ['Use [T comparable] type parameter'],
            starterCode: 'package main\nimport "fmt"\nfunc uniq[T comparable](in []T) []T {\n    // Preserve order cleanly\n    return nil\n}\nfunc main() { fmt.Println(uniq([]int{3, 1, 3, 2, 1})) }',
            hint: 'seen := make(map[T]struct{}, len(in)); out := make([]T, 0, len(in)); ...',
            testCases: [{ input: '(none)', expectedOutput: '[3 1 2]' }],
            solutionCode: 'package main\nimport "fmt"\nfunc uniq[T comparable](in []T) []T {\n    seen := make(map[T]struct{}, len(in))\n    out := make([]T, 0, len(in))\n    for _, v := range in {\n        if _, ok := seen[v]; !ok {\n            seen[v] = struct{}{}\n            out = append(out, v)\n        }\n    }\n    return out\n}\nfunc main() { fmt.Println(uniq([]int{3, 1, 3, 2, 1})) }',
            solutionExplanation: 'Combines `[T comparable]` map constraint with zero-byte `struct{}` membership cleanly.'
          },
          mcqs: [
            { q: 'Which Go constraint MUST a generic map key type parameter `K` satisfy (`map[K]V`)?', opts: ['any', 'comparable', 'ordered', 'int | string'], ans: 1, exp: 'Map keys require `==`/`!=` support provided by `comparable`.' },
            { q: 'Why does Go forbid generic methods with extra method-level type params (`func (s Set[T]) Map[U any](...)`)?', opts: ['Syntax bug', 'Dynamic interface dispatch cannot instantiate new arbitrary method types at runtime—put `[U]` on a top-level function!', 'Memory leak', 'Only interfaces'], ans: 1, exp: 'Use package-level generic functions like `slices.Map` or `MapSlice[T, U](s, fn)`.' },
            { q: 'Which Go 1.21+ built-ins replace custom `minInt(a, b)` helpers?', opts: ['math.MinInt', 'Built-in generic `min(a, b)` and `max(a, b)` working on ints, floats, and strings!', 'cmp.Min', 'slices.Min only'], ans: 1, exp: 'Built-in `min` and `max` support any `cmp.Ordered` type variadically.' },
            { q: 'Why prefer `os.Open` + `io.Copy` / `bufio.Scanner` over `os.ReadFile` for 5GB CSV exports?', opts: ['Faster syntax', '`os.ReadFile` loads the entire 5GB file into RAM at once risking OOM crashes', 'ReadFile fails UTF-8', 'Windows limit'], ans: 1, exp: 'Streaming readers keep heap usage tiny and constant.' },
            { q: 'What bug prevents `"logs/" + userParam` from being safe in HTTP file handlers?', opts: ['Slow concat', 'Directory traversal (`../../etc/passwd`)—clean with `filepath.Clean`/`os.Root` (Go 1.24+) and base containment checks!', 'Bad encoding', 'Upper case'], ans: 1, exp: 'Go 1.24 added `os.OpenRoot` cleanly sandboxing filesystem escapes!' }
          ]
        },
        {
          id: 'go-time-regex',
          title: 'Time (`time.Duration`), Layouts (`2006-01-02`) & Compiled RegExp',
          chapterTitle: 'Chapter 3: Structs, Interfaces & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Reference time `2006-01-02 15:04:05`', '`time.Duration` explicit units', '`time.Since` monotonic clock', '`regexp.MustCompile` at package level'],
          shortSummary: 'Format timestamps with Go’s famous `2006-01-02` layout, enforce explicit `time.Duration` units, and precompile regexes cleanly.',
          whyImportant: 'Passing `5000` to `time.Sleep(5000)` sleeps **5 microseconds** (not 5 seconds!)—always multiply by `time.Millisecond` or `time.Second`!',
          realWorldUse: 'Rate limit windows, HTTP timeouts, ISO-8601 logs (`time.RFC3339`), and log token extractors.',
          explanation: [
            'Go’s `time` package never guesses format placeholders like `YYYY-MM-DD`: instead format using the exact mnemonic reference date `Mon Jan 2 15:04:05 MST 2006` (`1 2 3 4 5 6`).',
            'Always store durations as `time.Duration` (`5 * time.Second`) and precompile regexes once at package level using `var pat = regexp.MustCompile(...)` (NOT inside request handlers!).'
          ],
          howItWorks: '`time.Now()` carries a hidden monotonic clock reading so `time.Since(start)` stays immune to NTP wall-clock jumps.',
          syntax: 'var semverRe = regexp.MustCompile(`^v\\d+\\.\\d+$`)\nd := 250 * time.Millisecond',
          keyRules: ['Multiply numeric timeouts explicitly by `time.Millisecond` / `time.Second`—never bare `int`!', 'Call `regexp.MustCompile` once at package scope, never inside hot request loops.', 'Use built-in constants like `time.RFC3339` instead of hand-typing ISO formats.'],
          commonMistakes: ['Writing `time.Format("YYYY-MM-DD")` which literally prints `"YYYY-MM-DD"` every time!', 'Calling `regexp.MatchString(pat, s)` inside a 100k-line loop recompiling the regex 100,000 times!'],
          terminology: [
            { term: 'Reference Timestamp', definition: 'Exact Go layout example `2006-01-02T15:04:05Z07:00` representing month 1, day 2, hour 3(PM), min 4, sec 5, year 6.' },
            { term: 'time.Duration', definition: 'Nanosecond-based signed 64-bit duration type forcing explicit time units.' }
          ],
          code: 'package main\nimport (\n    "fmt"\n    "regexp"\n    "time"\n)\nvar tagRe = regexp.MustCompile(`^v[0-9]+$`)\nfunc main() {\n    d := 2 * time.Minute\n    fmt.Println(d.Seconds(), tagRe.MatchString("v3"))\n}',
          expectedOutput: '120 true',
          lineByLine: [
            { line: 'var tagRe = regexp.MustCompile(`^v[0-9]+$`)', explanation: 'Compiles finite-state automaton once at startup.' },
            { line: 'd := 2 * time.Minute', explanation: 'Explicit unit-typed duration eliminating millisecond/second confusion.' }
          ],
          exercise: {
            title: 'Reference Layout & Compiled Log Regex',
            question: 'Precompile regex matching `^[a-z]+-[0-9]+$` with `regexp.MustCompile`, format `time.Date(2026, 5, 9, 0, 0, 0, 0, time.UTC).Format("2006-01-02")`, and print `"2026-05-09 true"` checking `"srv-42"`.',
            requirements: ['Use exact 2006-01-02 Go layout and MustCompile'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "regexp"\n    "time"\n)\nvar idRe = regexp.MustCompile(`^[a-z]+-[0-9]+$`)\nfunc main() {\n    t := time.Date(2026, 5, 9, 0, 0, 0, 0, time.UTC)\n    // Print YYYY-MM-DD and MatchString("srv-42")\n    _ = t\n}',
            hint: 'fmt.Println(t.Format("2006-01-02"), idRe.MatchString("srv-42"))',
            testCases: [{ input: '(none)', expectedOutput: '2026-05-09 true' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "regexp"\n    "time"\n)\nvar idRe = regexp.MustCompile(`^[a-z]+-[0-9]+$`)\nfunc main() {\n    t := time.Date(2026, 5, 9, 0, 0, 0, 0, time.UTC)\n    fmt.Println(t.Format("2006-01-02"), idRe.MatchString("srv-42"))\n}',
            solutionExplanation: 'Remembering Go’s `2006-01-02` anchor ensures accurate ISO calendar dates.'
          },
          mcqs: [
            { q: 'What does `time.Now().Format("YYYY-MM-DD")` print in Go?', opts: ['"2026-12-12"', 'Literally `"YYYY-MM-DD"` because Go parses `2006-01-02`, not YYYY/MM/DD!', 'Panics', 'Empty string'], ans: 1, exp: 'Go uses exact reference date `2006-01-02` (`1=Jan, 2=day, 3=15h, 4=min, 5=sec, 6=2006`).' },
            { q: 'How long does `time.Sleep(1000)` actually pause in Go?', opts: ['1 second', '1 millisecond', '1 microsecond (`1000` nanoseconds! Always multiply `* time.Millisecond`)', '1000 seconds'], ans: 2, exp: '`time.Duration` base unit is nanoseconds (`1e-9` s).' },
            { q: 'Why does Go’s built-in `regexp` engine (`RE2`) resist catastrophic ReDoS attacks cleanly?', opts: ['Ignores backtracking quantifiers like `(a+)+` by guaranteeing linear `O(n)` finite-automata execution', 'Timeouts at 1ms', 'Uses JS V8', 'Limits length 10'], ans: 0, exp: 'Go’s `regexp` package implements linear-time Thompson NFA/RE2 (forgoing backreferences for ReDoS safety!).' },
            { q: 'When should `regexp.Compile` be used instead of `regexp.MustCompile`?', opts: ['Hardcoded literals', 'Whenever the regex pattern comes from dynamic config/user input (`MustCompile` panics on bad syntax!)', 'Inside init()', 'Package variables'], ans: 1, exp: 'Reserve `MustCompile` solely for static hardcoded package patterns.' },
            { q: 'Why is `defer ticker.Stop()` critical after `ticker := time.NewTicker(time.Second)`?', opts: ['Compile requirement', 'Stops underlying timer resources leaking if the worker loop returns early', 'Clears memory cache', 'Prints elapsed time'], ans: 1, exp: 'Always stop tickers cleanly when exiting loops.' }
          ]
        },
        {
          id: 'go-oop-methods',
          title: 'Constructors (`New...`), Value vs Pointer Receivers & Encapsulation',
          chapterTitle: 'Chapter 3: Structs, Interfaces & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Constructor convention NewStore()', 'Method sets of T vs *T', 'Unexported internal state fields', 'Option pattern functional options'],
          shortSummary: 'Design clean Go types using `NewX()` constructors, unexported invariant fields, and consistent pointer/value receiver method sets.',
          whyImportant: 'Functional Options (`NewServer(WithTimeout(5*time.Second))`) keep public Go constructors extensible cleanly without breaking callers as options grow!',
          realWorldUse: 'gRPC / HTTP client constructors, config builders, and encapsulated state machines.',
          explanation: [
            'Go encapsulates invariants by making struct fields lowercase (`timeout time.Duration`) and providing `NewClient(opts ...Option) (*Client, error)` constructors.',
            'Remember: interface variables holding a VALUE `u` (`var g Greeter = User{}`) ONLY access value-receiver `(u User)` methods—whereas `*User` accesses BOTH `(u User)` AND `(u *User)` methods!'
          ],
          howItWorks: 'Validating fields inside `New...` guarantees downstream methods never receive half-baked state.',
          syntax: 'func NewAccount(id string) *Account { return &Account{id: id} }',
          keyRules: ['Validate invariants inside `NewX(...) (*X, error)` constructors whenever invalid zero values exist.', 'Use Functional Options (`type Option func(*Cfg)`) when constructors accept >= 3 optional settings.', 'Keep receiver method sets consistent across a struct (`*T` if any method mutates).'],
          commonMistakes: ['Passing value `s := MyService{}` into an interface requiring `func (s *MyService) Close()` (compile error: `*MyService` implements Closer, `MyService` does not!).'],
          terminology: [{ term: 'Functional Options', definition: 'Variadic `func(*Config)` configuration closures passed to `NewServer(...)` for clean defaultable APIs.' }],
          code: 'package main\nimport "fmt"\ntype Server struct{ port int }\ntype Opt func(*Server)\nfunc WithPort(p int) Opt { return func(s *Server) { s.port = p } }\nfunc NewServer(opts ...Opt) *Server {\n    s := &Server{port: 8080}\n    for _, o := range opts { o(s) }\n    return s\n}\nfunc main() { fmt.Println(NewServer(WithPort(9090)).port) }',
          expectedOutput: '9090',
          lineByLine: [{ line: 'func WithPort(p int) Opt', explanation: 'Applies optional setting cleanly while keeping default `8080` safe when omitted.' }],
          exercise: {
            title: 'Validated Encapsulated Constructor',
            question: 'Write `NewBounded(max int) *Bounded` defaulting `max <= 0` to `10`, plus `Val() int` returning `max`. Print `NewBounded(-5).Val(), NewBounded(25).Val()` -> `"10 25"`.',
            requirements: ['Clamp invalid negative inputs cleanly inside constructor'],
            starterCode: 'package main\nimport "fmt"\ntype Bounded struct{ max int }\n// Implement NewBounded and Val() method\nfunc main() { /* fmt.Println(...) */ }',
            hint: 'func NewBounded(m int) *Bounded { if m <= 0 { m = 10 }; return &Bounded{max: m} }; func (b *Bounded) Val() int { return b.max }',
            testCases: [{ input: '(none)', expectedOutput: '10 25' }],
            solutionCode: 'package main\nimport "fmt"\ntype Bounded struct{ max int }\nfunc NewBounded(m int) *Bounded {\n    if m <= 0 { m = 10 }\n    return &Bounded{max: m}\n}\nfunc (b *Bounded) Val() int { return b.max }\nfunc main() { fmt.Println(NewBounded(-5).Val(), NewBounded(25).Val()) }',
            solutionExplanation: 'Constructor enforces positive capacity invariant across all created instances.'
          },
          mcqs: [
            { q: 'Why does `var w io.Writer = bytes.Buffer{}` fail to compile while `&bytes.Buffer{}` compiles cleanly?', opts: ['Wrong import', '`Write` has a pointer receiver `(*bytes.Buffer)` so only `&bytes.Buffer{}` satisfies `io.Writer`!', 'Size limit', 'Missing init'], ans: 1, exp: 'Pointer-receiver methods belong strictly to the method set of `*T`, not plain `T`.' },
            { q: 'Why do Go libraries (like `grpc.Dial`) use Functional Options `WithTimeout(d)` instead of `Config{ Timeout: 0 }` structs?', opts: ['Shorter memory', 'Zero-value ambiguity (`0` vs unset!) vanishes cleanly AND defaults stay encapsulated without breaking signatures later', 'Faster loops', 'Avoids pointers'], ans: 1, exp: 'Explicit option functions distinguish explicit settings from omitted defaults.' },
            { q: 'When comparing two structs with `a == b` in Go, what causes a compile error?', opts: ['More than 5 fields', 'Containing an incomparable field such as a `slice` (`[]int`), `map`, or `func`!', 'Nested structs', 'Exported fields'], ans: 1, exp: 'Use `slices.Equal` / `maps.Equal` or custom `.Equal()` methods on non-comparable structs.' },
            { q: 'What convention names a factory returning an initialized struct pointer?', opts: ['CreateX()', 'NewX(...) *X (or plain `New(...)` if matching package name like `http.NewRequest`)', 'MakeX()', 'BuildX()'], ans: 1, exp: 'Avoid package stutter (`client.New()` instead of `client.NewClient()`!).' },
            { q: 'Why prefer unexported struct fields (`balance int`) with getter/methods over exported `Balance` when invariants matter?', opts: ['JSON needs it', 'Stops callers from bypassing validation rules (`acc.Balance = -9999`)!', 'Faster access', 'Go compiler enforces it'], ans: 1, exp: 'Package-private fields enforce state invariants strictly through methods.' }
          ]
        },
        {
          id: 'go-polymorphism-embedding',
          title: 'Polymorphism, Type Assertions (`v.(T)`) & Type Switches',
          chapterTitle: 'Chapter 3: Structs, Interfaces & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Type switches switch v := x.(type)', 'Comma-ok type assertions', 'Interface composition (`io.ReadCloser`)', 'Avoiding empty `any` overuse'],
          shortSummary: 'Branch dynamically on interface concrete types using safe type switches (`switch v := x.(type)`) and combine small interfaces via composition.',
          whyImportant: 'Unchecked `x.(string)` PANICS immediately if `x` holds an `int`—comma-ok `s, ok := x.(string)` and `switch x.(type)` NEVER panic!',
          realWorldUse: 'Error type switching, JSON dynamic `any` parsing, and composite `io.ReadWriteCloser` streams.',
          explanation: [
            'Combine tiny interfaces effortlessly via embedding: `type ReadCloser interface { Reader; Closer }`.',
            'Inspect concrete types stored inside interfaces cleanly via **`switch v := x.(type)`**, remembering Go proverb *"The empty interface (`any`) says nothing"*—prefer concrete structs or focused interfaces whenever types are known!'
          ],
          howItWorks: 'In `switch v := x.(type)`, variable `v` takes the narrowed concrete type inside each `case` block automatically.',
          syntax: 'switch v := x.(type) {\ncase int: fmt.Println(v + 1)\ncase string: fmt.Println(len(v))\n}',
          keyRules: ['NEVER write bare single-value `v := x.(string)` unless an invariant mathematically guarantees `T`; use comma-ok `s, ok := x.(string)` or type switch.', 'Compose larger interfaces by embedding tiny 1-method interfaces cleanly.', 'Do not abuse `any` where generics `[T any]` or concrete structs belong.'],
          commonMistakes: ['Calling `n := body["id"].(int)` directly on `encoding/json` output (`json.Unmarshal` decodes ALL numbers inside `any` as `float64`, NOT `int`, causing immediate runtime panic!!).'],
          terminology: [{ term: 'Type Switch', definition: '`switch v := expr.(type)` branching safely on dynamic concrete types inside an interface.' }],
          code: 'package main\nimport "fmt"\nfunc describe(x any) string {\n    switch v := x.(type) {\n    case int:\n        return fmt.Sprintf("int:%d", v)\n    case string:\n        return fmt.Sprintf("str:%d", len(v))\n    default:\n        return "other"\n    }\n}\nfunc main() { fmt.Println(describe(42), describe("go")) }',
          expectedOutput: 'int:42 str:2',
          lineByLine: [{ line: 'switch v := x.(type)', explanation: 'Binds `v` to `int` inside `case int:` and `string` inside `case string:` cleanly.' }],
          exercise: {
            title: 'JSON Number-Aware Type Switch Inspector',
            question: 'Write `toIntSafe(x any) (int, bool)` supporting `int` directly AND `float64` (like decoded JSON!), returning `0, false` otherwise -> print `toIntSafe(float64(9))` (`"9 true"`) and `toIntSafe("bad")` (`"0 false"`).',
            requirements: ['Use type switch handling int, float64, and default cleanly'],
            starterCode: 'package main\nimport "fmt"\nfunc toIntSafe(x any) (int, bool) {\n    // Handle int and float64 via switch x.(type)\n    return 0, false\n}\nfunc main() {\n    fmt.Println(toIntSafe(float64(9)))\n    fmt.Println(toIntSafe("bad"))\n}',
            hint: 'switch v := x.(type) { case int: return v, true; case float64: return int(v), true; default: return 0, false }',
            testCases: [{ input: '(none)', expectedOutput: '9 true\n0 false' }],
            solutionCode: 'package main\nimport "fmt"\nfunc toIntSafe(x any) (int, bool) {\n    switch v := x.(type) {\n    case int:\n        return v, true\n    case float64:\n        return int(v), true\n    default:\n        return 0, false\n    }\n}\nfunc main() {\n    fmt.Println(toIntSafe(float64(9)))\n    fmt.Println(toIntSafe("bad"))\n}',
            solutionExplanation: 'Safe type switch avoids panics when unmarshaled dynamic JSON decodes whole numbers as float64.'
          },
          mcqs: [
            { q: 'What runtime type does `json.Unmarshal([]byte(`{"id": 5}`), &myMap)` (`map[string]any`) assign to `myMap["id"]`?', opts: ['int', 'int64', 'float64 (so `myMap["id"].(int)` PANICS!)', 'json.Number'], ans: 2, exp: 'Unless `dec.UseNumber()` is configured, JSON numbers into `any` always become `float64`.' },
            { q: 'What happens when `s := x.(string)` runs while `x` holds `123` without the `, ok` second return?', opts: ['Returns empty string', 'Immediate runtime PANIC (`interface conversion: interface {} is int, not string`)', 'Compile error', 'Converts "123"'], ans: 1, exp: 'Use `s, ok := x.(string)` or a type switch to avoid panics.' },
            { q: 'Inside `switch v := x.(type) { case int, int64: ... }`, what type does `v` have when multiple types share one `case`?', opts: ['int64', 'Original interface `any` type cleanly (only single-type cases narrow `v`!)', 'Compile error', 'float64'], ans: 1, exp: 'Multi-type case lists keep `v` typed as the input interface; split single cases to access concrete methods.' },
            { q: 'How does `io.ReadWriter` form cleanly in Go standard library?', opts: ['Inheritance', 'Interface embedding: `type ReadWriter interface { Reader; Writer }`', 'Struct tag', 'Macro'], ans: 1, exp: 'Interfaces compose cleanly via embedding.' },
            { q: 'What type alias replaced `interface{}` cleanly in Go 1.18+?', opts: ['object', 'any (predeclared alias `type any = interface{}`)', 'unknown', 'var'], ans: 1, exp: '`any` is 100% interchangeable with `interface{}`.' }
          ]
        },
        {
          id: 'go-files-io',
          title: 'Streaming File I/O (`io.Reader`/`Writer`, `os.Open`, `embed`)',
          chapterTitle: 'Chapter 3: Structs, Interfaces & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['io.Reader & io.Writer abstractions', 'Checking f.Close() errors on writes!', 'embed //go:embed static assets', 'os.OpenRoot (1.24) / filepath hygiene'],
          shortSummary: 'Compose memory, files, compression, and HTTP bodies cleanly with `io.Reader`/`Writer` and check write-close errors properly.',
          whyImportant: 'Ignoring `defer f.Close()` when WRITING files hides buffered disk-full write failures that only flush at `.Close()`!',
          realWorldUse: 'Streaming large CSVs/logs, embedding SQL migrations via `//go:embed`, and zero-temp-file zip/hash pipes.',
          explanation: [
            'Go’s `io.Reader` (`Read(p []byte) (int, error)`) lets ONE function inspect `strings.NewReader(...)`, `*os.File`, `http.Request.Body`, OR `gzip.Reader` identically!',
            'Note `//go:embed migrations/*.sql` bundles SQL/templates straight inside your Go binary at compile time with zero runtime missing-file errors.'
          ],
          howItWorks: '`io.LimitReader(r, maxBytes)` caps untrusted reads safely against OOM.',
          syntax: 'func countBytes(r io.Reader) (int64, error) { return io.Copy(io.Discard, r) }',
          keyRules: ['Use `io.Reader` / `io.Writer` abstractions so logic tests seamlessly in memory via `strings.NewReader` / `bytes.Buffer`.', 'Check errors returned by `f.Close()` on writable files so buffered disk-flush failures surface!', 'Bound untrusted stream reads using `io.LimitReader` / `io.ReadAll` safeguards.'],
          commonMistakes: ['Testing `func Parse(path string)` ONLY against real temp files instead of accepting `io.Reader` cleanly.', 'Omitting `io.LimitReader` before `io.ReadAll(resp.Body)` on untrusted external URLs.'],
          terminology: [{ term: '//go:embed Directive', definition: 'Go 1.16+ compiler directive bundling static files cleanly inside compiled binaries (`embed.FS`).' }],
          code: 'package main\nimport (\n    "fmt"\n    "io"\n    "strings"\n)\nfunc main() {\n    r := io.LimitReader(strings.NewReader("codepulse-go"), 9)\n    b, _ := io.ReadAll(r)\n    fmt.Println(string(b))\n}',
          expectedOutput: 'codepulse',
          lineByLine: [{ line: 'io.LimitReader(..., 9)', explanation: 'Caps stream reading cleanly to at most 9 bytes preventing unbounded memory spikes.' }],
          exercise: {
            title: 'Stream Byte Counter via io.Reader & io.Copy',
            question: 'Write `streamLen(r io.Reader) int64` using `io.Copy(io.Discard, r)`, call it with `strings.NewReader("go-streams-ok")`, and print `"13"`.',
            requirements: ['Accept io.Reader abstraction so no disk file is required'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "io"\n    "strings"\n)\nfunc streamLen(r io.Reader) int64 {\n    // Return byte count using io.Copy(io.Discard, r)\n    return 0\n}\nfunc main() { fmt.Println(streamLen(strings.NewReader("go-streams-ok"))) }',
            hint: 'n, _ := io.Copy(io.Discard, r); return n',
            testCases: [{ input: '(none)', expectedOutput: '13' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "io"\n    "strings"\n)\nfunc streamLen(r io.Reader) int64 {\n    n, _ := io.Copy(io.Discard, r)\n    return n\n}\nfunc main() { fmt.Println(streamLen(strings.NewReader("go-streams-ok"))) }',
            solutionExplanation: 'Accepting `io.Reader` decouples logic cleanly from disk vs network vs test buffers.'
          },
          mcqs: [
            { q: 'Why does writing `func ParseConfig(r io.Reader)` beat `func ParseConfig(filePath string)`?', opts: ['Shorter imports', 'Works cleanly on disk files, embedded files, HTTP bodies, AND instant in-memory `strings.NewReader` tests!', 'Faster OS read', 'Avoids errors'], ans: 1, exp: 'Accepting `io.Reader` makes parsing code trivial to test and compose.' },
            { q: 'What silent bug can `defer outFile.Close()` hide when WRITING buffered data to disk?', opts: ['Reads wrong bytes', 'Buffered OS flush errors (disk full!) may return ONLY from `Close()`, which `defer` silently discards unless checked explicitly!', 'Deletes file', 'Corrupts UTF-8'], ans: 1, exp: 'Check `if err := f.Close(); err != nil { return err }` explicitly on write paths.' },
            { q: 'What safety net stops `io.ReadAll(untrustedBody)` from crashing a server with Out-Of-Memory?', opts: ['bufio.Scan', 'Wrap with `io.LimitReader(untrustedBody, maxBytes)` (or `http.MaxBytesReader`) first!', 'defer Close()', 'sync.Pool'], ans: 1, exp: 'Never `io.ReadAll` an unbounded remote stream blindly.' },
            { q: 'How can a Go server ship HTML templates or SQL migrations inside its single static binary?', opts: ['Copy to /tmp manually', 'Use `//go:embed` directive (`embed.FS`) introduced in Go 1.16', 'Hardcode hex strings', 'Require Docker mount'], ans: 1, exp: '`//go:embed` eliminates missing static file deployment errors.' },
            { q: 'What sentinel error signals normal end-of-stream when calling `reader.Read(buf)` directly?', opts: ['nil', 'io.EOF', 'os.ErrClosed', 'io.ErrShortBuffer'], ans: 1, exp: 'Notice `Read` may return `n > 0` bytes ALONGSIDE `io.EOF`—process `buf[:n]` BEFORE breaking on `err == io.EOF`!' }
          ]
        }
      ]
    },
    {
      id: 'go-m4-advanced',
      title: 'Module 4: Concurrency, Networking, SQL Databases & Testing',
      description: 'Goroutines/WaitGroups/Mutex, channels/select/context cancellation, production net/http servers & clients, SQL prepared queries, and table-driven Go tests.',
      topics: [
        {
          id: 'go-goroutines',
          title: 'Goroutines, WaitGroups, Channels, `select` & `context.Context`',
          chapterTitle: 'Chapter 4: Concurrency, Web & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['Lightweight goroutines & sync.WaitGroup', 'Buffered vs unbuffered channels', '`select` timeout & cancellation', 'Graceful shutdown via context.WithTimeout'],
          shortSummary: 'Coordinate thousands of lightweight goroutines safely using channels, `select`, `sync.WaitGroup`, and `context.Context` deadlines.',
          whyImportant: 'Launching a goroutine blocked forever on an unread channel leaks memory silently until OOM—`select { case ch <- v: case <-ctx.Done(): }` prevents every leak!',
          realWorldUse: 'Worker pools, hedged microservice RPC fan-out, and graceful Kubernetes SIGTERM server shutdowns.',
          explanation: [
            'Go proverb: *"Do not communicate by sharing memory; instead, share memory by communicating"* via typed channels (`ch := make(chan Work, 16)`).',
            'ALWAYS tie background goroutines to `ctx.Done()` inside `select`, call `wg.Add(1)` BEFORE launching `go func()`, and ALWAYS run `go test -race ./...` in CI to catch shared-state data races immediately!'
          ],
          howItWorks: 'Go runtime multiplexes thousands of 2KB goroutines cleanly across OS CPU cores (`GOMAXPROCS`).',
          syntax: 'wg.Add(1)\ngo func() { defer wg.Done(); ch <- result }()\nwg.Wait()',
          keyRules: ['NEVER start a goroutine without knowing how and when it exits (`ctx.Done()` / channel close).', 'Only the SENDER should `close(ch)`—sending on a closed channel PANICS!', 'Call `wg.Add(1)` BEFORE spawning `go func()`, never inside it.'],
          commonMistakes: ['Calling `wg.Add(1)` inside the spawned goroutine (`wg.Wait()` races past before `Add(1)` executes!).', 'Forgetting `defer cancel()` after `ctx, cancel := context.WithTimeout(...)` leaking timer objects!'],
          terminology: [
            { term: 'Goroutine Leak', definition: 'Goroutine blocked indefinitely on an unclosed/unread channel or missing `ctx.Done()` select.' },
            { term: 'context.Context', definition: 'Standard deadline, cancellation signal, and request-scoped propagation tree passed first (`ctx context.Context`).' }
          ],
          code: 'package main\nimport (\n    "fmt"\n    "sync"\n)\nfunc main() {\n    ch := make(chan int, 2)\n    var wg sync.WaitGroup\n    for _, n := range []int{3, 4} {\n        wg.Add(1)\n        go func(v int) {\n            defer wg.Done()\n            ch <- v * v\n        }(n)\n    }\n    wg.Wait()\n    close(ch)\n    sum := 0\n    for v := range ch { sum += v }\n    fmt.Println(sum)\n}',
          expectedOutput: '25',
          lineByLine: [
            { line: 'wg.Add(1)', explanation: 'Registered before goroutine launch to prevent premature Wait return.' },
            { line: 'close(ch)', explanation: 'Signals `for v := range ch` safely after all senders finish.' }
          ],
          exercise: {
            title: 'Fan-Out Buffered Channel Worker Sum',
            question: 'Spawn 3 worker goroutines via `sync.WaitGroup` pushing `10, 20, 30` into a buffered channel `make(chan int, 3)`, `wg.Wait()`, `close(ch)`, sum via `range ch`, and print `"60"`.',
            requirements: ['Use wg.Add before go func, close after Wait, and sum via range ch'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "sync"\n)\nfunc main() {\n    ch := make(chan int, 3)\n    var wg sync.WaitGroup\n    // Launch 3 goroutines pushing 10, 20, 30 -> Wait -> Close -> Sum\n    _ = ch; _ = wg\n}',
            hint: 'for _, x := range []int{10, 20, 30} { wg.Add(1); go func(v int) { defer wg.Done(); ch <- v }(x) }; wg.Wait(); close(ch)...',
            testCases: [{ input: '(none)', expectedOutput: '60' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "sync"\n)\nfunc main() {\n    ch := make(chan int, 3)\n    var wg sync.WaitGroup\n    for _, x := range []int{10, 20, 30} {\n        wg.Add(1)\n        go func(v int) {\n            defer wg.Done()\n            ch <- v\n        }(x)\n    }\n    wg.Wait()\n    close(ch)\n    total := 0\n    for v := range ch {\n        total += v\n    }\n    fmt.Println(total)\n}',
            solutionExplanation: 'Buffered channel holds all results until Wait() completes and sender closes cleanly.'
          },
          mcqs: [
            { q: 'What happens if a consumer calls `close(ch)` while a producer goroutine STILL executes `ch <- item`?', opts: ['Item dropped', 'Runtime PANIC (`send on closed channel`)—only senders should close!', 'Returns error', 'Deadlocks silently'], ans: 1, exp: 'Only the sender (or WaitGroup coordinator after all senders finish) closes channels.' },
            { q: 'Why MUST `wg.Add(1)` execute BEFORE `go func()` rather than inside `go func() { wg.Add(1); ... }`?', opts: ['Faster stack alloc', 'Parent might hit `wg.Wait()` and pass straight through BEFORE the new goroutine even runs `wg.Add(1)`!', 'Mutex required', 'gofmt error'], ans: 1, exp: 'Always call `wg.Add` synchronously prior to spawning.' },
            { q: 'Which flag catches subtle concurrency data races during `go test` in CI?', opts: ['-fast', '-race (`go test -race ./...`)', '-vet', '-parallel'], ans: 1, exp: '`go test -race` instruments memory accesses to expose data races immediately.' },
            { q: 'What is the idiomatic parameter position for `context.Context` across Go APIs?', opts: ['Last optional param', 'First parameter named `ctx` (`func Fetch(ctx context.Context, id string)`)', 'Global var', 'Inside struct'], ans: 1, exp: 'Never store `context.Context` inside a struct—pass it explicitly first.' },
            { q: 'Why ALWAYS `defer cancel()` right after `ctx, cancel := context.WithTimeout(parent, 5*time.Second)`?', opts: ['Cancels network too early', 'Releases internal timer goroutine/references immediately once the work completes early!', 'Required by JSON', 'Avoids compile error'], ans: 1, exp: 'Failing to invoke `cancel()` retains timers until full timeout expiry.' }
          ]
        },
        {
          id: 'go-http-prod',
          title: 'Production HTTP Servers & Clients (`net/http`, Timeouts, JSON)',
          chapterTitle: 'Chapter 4: Concurrency, Web & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['http.Server explicit ReadHeader/Write timeouts', 'http.ServeMux Go 1.22 method/path params', 'JSON encode/decode & http.MaxBytesReader', 'Custom http.Client with Timeout'],
          shortSummary: 'Build resilient Go REST APIs using Go 1.22’s `http.ServeMux` routing, strict `http.Server`/`http.Client` timeouts, and safe JSON decoding.',
          whyImportant: 'Both `http.ListenAndServe` and `http.DefaultClient` have **NO TIMEOUT** (`0` = infinite!) by default, letting Slowloris clients or stalled upstreams hang servers permanently!',
          realWorldUse: 'Production API gateways, webhooks, health checks, and internal microservice communication.',
          explanation: [
            'Never use `http.ListenAndServe` or `http.Get(...)` in production! Always configure explicit **`http.Server{ ReadHeaderTimeout: 5*time.Second, WriteTimeout: 15*time.Second, IdleTimeout: 60*time.Second }`** and **`&http.Client{ Timeout: 5*time.Second }`**.',
            'Go 1.22 upgraded built-in `http.NewServeMux()` with full HTTP methods and path variables (`mux.HandleFunc("GET /users/{id}", ...)`)—requiring zero external frameworks for clean REST APIs!'
          ],
          howItWorks: 'Wrap request bodies with `http.MaxBytesReader` before `json.NewDecoder(r.Body).Decode(&dto)` to stop giant-payload OOM DoS.',
          syntax: 'srv := &http.Server{ Addr: ":8080", Handler: mux, ReadHeaderTimeout: 5 * time.Second }\nmux.HandleFunc("GET /items/{id}", handleItem)',
          keyRules: ['Set explicit `Timeout` on every `http.Client` and `ReadHeaderTimeout`/`WriteTimeout` on `http.Server`.', 'Bound untrusted JSON request sizes with `http.MaxBytesReader` cleanly.', 'Always call `defer resp.Body.Close()` AFTER checking `err == nil`.'],
          commonMistakes: ['Using global `http.DefaultClient` or `http.Get()` in production microservices (zero default timeout hangs connections!).', 'Forgetting `w.Header().Set("Content-Type", "application/json")` BEFORE calling `w.WriteHeader(status)`.'],
          terminology: [
            { term: 'Slowloris Protection', definition: 'Setting `ReadHeaderTimeout` on `http.Server` so slow headers disconnect before exhausting server connections.' },
            { term: 'Go 1.22 ServeMux Routing', definition: 'Built-in standard router supporting `"METHOD /path/{param}"` and `r.PathValue("param")`.' }
          ],
          code: 'package main\nimport (\n    "encoding/json"\n    "fmt"\n)\ntype HealthDTO struct {\n    Status string `json:"status"`\n    Port   int    `json:"port"`\n}\nfunc main() {\n    b, _ := json.Marshal(HealthDTO{Status: "ok", Port: 8080})\n    fmt.Println(string(b))\n}',
          expectedOutput: '{"status":"ok","port":8080}',
          lineByLine: [
            { line: 'Status string `json:"status"`', explanation: 'Exported field + struct tag controls JSON key naming cleanly.' }
          ],
          exercise: {
            title: 'Typed JSON DTO Marshal & Round-Trip Decode',
            question: 'Define `type Item struct { ID int `json:"id"`; Name string `json:"name"` }`, decode `{"id":7,"name":"api"}` into `Item`, and print `it.ID, it.Name` -> `"7 api"`.',
            requirements: ['Use encoding/json tags and json.Unmarshal'],
            starterCode: 'package main\nimport (\n    "encoding/json"\n    "fmt"\n)\ntype Item struct {\n    ID   int    `json:"id"`\n    Name string `json:"name"`\n}\nfunc main() {\n    raw := []byte(`{"id":7,"name":"api"}`)\n    // Unmarshal and print ID Name\n    _ = raw\n}',
            hint: 'var it Item; _ = json.Unmarshal(raw, &it); fmt.Println(it.ID, it.Name)',
            testCases: [{ input: '(none)', expectedOutput: '7 api' }],
            solutionCode: 'package main\nimport (\n    "encoding/json"\n    "fmt"\n)\ntype Item struct {\n    ID   int    `json:"id"`\n    Name string `json:"name"`\n}\nfunc main() {\n    raw := []byte(`{"id":7,"name":"api"}`)\n    var it Item\n    if err := json.Unmarshal(raw, &it); err == nil {\n        fmt.Println(it.ID, it.Name)\n    }\n}',
            solutionExplanation: 'JSON struct tags map lowercase wire keys cleanly onto exported Go struct fields.'
          },
          mcqs: [
            { q: 'Why must production code avoid calling `http.Get(url)` directly?', opts: ['Only supports HTTP/1.0', '`http.DefaultClient` has `Timeout: 0` (infinite hang risk when upstreams stall!)', 'Omits headers', 'Returns nil bytes'], ans: 1, exp: 'Construct `&http.Client{Timeout: 5 * time.Second}` or pass `context.WithTimeout`.' },
            { q: 'Why MUST `w.Header().Set("Content-Type", "application/json")` run BEFORE `w.WriteHeader(201)` in Go `net/http`?', opts: ['Style preference', 'Changing headers after `WriteHeader` has NO effect—status headers are already flushed!', 'Panics otherwise', 'JSON error'], ans: 1, exp: 'Set response headers before calling `WriteHeader` or `Write`.' },
            { q: 'Which Go 1.22 built-in router feature reads `{id}` directly inside `mux.HandleFunc("GET /users/{id}", fn)`?', opts: ['req.URL.Query().Get("id")', 'req.PathValue("id")', 'mux.Var(req, "id")', 'req.Params["id"]'], ans: 1, exp: 'Go 1.22 added `r.PathValue` natively to standard `net/http`.' },
            { q: 'Why wrap `r.Body` with `http.MaxBytesReader(w, r.Body, 1<<20)` before decoding JSON?', opts: ['Compresses body', 'Protects API RAM cleanly by aborting oversized malicious JSON payloads (> 1MB)', 'Enables CORS', 'Sets status 200'], ans: 1, exp: 'Prevents attacker-driven Out-of-Memory spikes.' },
            { q: 'Wait—if `http.Client` receives an HTTP `500 Internal Server Error`, does `client.Do(req)` return `err != nil`?', opts: ['Yes, 500 is an error', 'No—`err` is `nil` with `resp.StatusCode == 500`, so ALWAYS inspect `resp.StatusCode` explicitly!', 'Panics', 'Closes client'], ans: 1, exp: 'Just like JS `fetch()`, `net/http` only returns `err` on transport failures, not 4xx/5xx HTTP statuses!' }
          ]
        },
        {
          id: 'go-sql-database',
          title: 'Databases in Go (`database/sql`, `QueryContext`, Pooling & Transactions)',
          chapterTitle: 'Chapter 4: Concurrency, Web & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['sql.DB built-in connection pool', 'Parameterized QueryContext / ExecContext', 'defer rows.Close() & rows.Err()', 'Rollback/Commit transactions'],
          shortSummary: 'Query SQL databases safely via `database/sql` connection pools, parameterized placeholders, `Context` timeouts, and clean transactions.',
          whyImportant: '`sql.DB` is NOT a single connection—it is a thread-safe pool! Opening a fresh `sql.Open()` inside each HTTP handler exhausts DB connections immediately!',
          realWorldUse: 'PostgreSQL (`pgx`/`database/sql`), SQLite CLIs, and transactional microservices.',
          explanation: [
            'Call `sql.Open` ONCE at server startup (`db.SetMaxOpenConns(25)`, `db.SetConnMaxLifetime(...)`) and inject `*sql.DB` across handlers.',
            'ALWAYS use parameterized placeholders (`$1` for Postgres, `?` for MySQL/SQLite) with `QueryContext(ctx, ...)`—NEVER string-concatenate inputs—and ALWAYS check BOTH `defer rows.Close()` AND `if err := rows.Err(); err != nil` after scanning!'
          ],
          howItWorks: 'Using `defer tx.Rollback()` right after `db.BeginTx` cleanly rolls back failed paths and becomes a harmless no-op after `tx.Commit()`.',
          syntax: 'tx, err := db.BeginTx(ctx, nil)\nif err != nil { return err }\ndefer tx.Rollback()\n// ... tx.ExecContext(...)\nreturn tx.Commit()',
          keyRules: ['Create ONE long-lived `*sql.DB` pool per database rather than calling `sql.Open` per request.', 'Always use `QueryContext`/`ExecContext` with parameterized SQL (`?` / `$1`).', 'Check `rows.Err()` right after `for rows.Next()` finishes!'],
          commonMistakes: ['Calling `sql.Open()` + `defer db.Close()` inside an HTTP handler (destroys pooling and exhausts DB ports!).', 'Omitting `defer tx.Rollback()` cleanly on transaction error branches.'],
          terminology: [
            { term: 'defer tx.Rollback() Pattern', definition: 'Idempotent cleanup pattern automatically aborting transactions on error while safely ignored post-Commit.' },
            { term: 'Connection Pool (sql.DB)', definition: 'Thread-safe Go manager reusing idle TCP connections across concurrent goroutines.' }
          ],
          code: 'package main\nimport "fmt"\nfunc buildSelect(table string, usePostgres bool) string {\n    placeholder := "?"\n    if usePostgres { placeholder = "$1" }\n    return "SELECT id FROM " + table + " WHERE id = " + placeholder\n}\nfunc main() { fmt.Println(buildSelect("users", true)) }',
          expectedOutput: 'SELECT id FROM users WHERE id = $1',
          lineByLine: [
            { line: 'placeholder = "$1"', explanation: 'Generates Postgres-style numbered parameter marker preventing SQL injection cleanly.' }
          ],
          exercise: {
            title: 'Safe Parameterized Transaction State Tracker',
            question: 'Write `runTx(shouldFail bool) string`: simulate `defer rollback` + `commit`: return `"COMMITTED"` when `shouldFail == false`, else `"ROLLED_BACK"`. Print `runTx(false), runTx(true)` -> `"COMMITTED ROLLED_BACK"`.',
            requirements: ['Simulate defer rollback guarded by committed boolean'],
            starterCode: 'package main\nimport "fmt"\nfunc runTx(shouldFail bool) string {\n    // Return COMMITTED or ROLLED_BACK simulating defer rollback\n    return ""\n}\nfunc main() { fmt.Println(runTx(false), runTx(true)) }',
            hint: 'committed := false; if !shouldFail { committed = true; return "COMMITTED" }; if !committed { return "ROLLED_BACK" }',
            testCases: [{ input: '(none)', expectedOutput: 'COMMITTED ROLLED_BACK' }],
            solutionCode: 'package main\nimport "fmt"\nfunc runTx(shouldFail bool) string {\n    committed := false\n    if !shouldFail {\n        committed = true\n        return "COMMITTED"\n    }\n    if !committed {\n        return "ROLLED_BACK"\n    }\n    return "COMMITTED"\n}\nfunc main() { fmt.Println(runTx(false), runTx(true)) }',
            solutionExplanation: 'Explicit rollback guard ensures failed multi-statement DB workflows never commit partial changes.'
          },
          mcqs: [
            { q: 'Why should an HTTP handler NEVER run `db, _ := sql.Open(...); defer db.Close()` on every incoming request?', opts: ['Syntax error', '`*sql.DB` is already a concurrency-safe connection pool designed to live once for the whole server lifetime!', 'Drops HTTPS', 'Locks mutexes forever'], ans: 1, exp: 'Open `*sql.DB` once at boot and share the pool across requests.' },
            { q: 'Why check `rows.Err()` right after `for rows.Next() { rows.Scan(...) }` finishes?', opts: ['Closes cursor', 'Surfaces mid-stream network/cursor errors that forced `rows.Next()` to exit early as `false`!', 'Sorts rows', 'Frees string'], ans: 1, exp: 'Network disconnects during iteration stop `rows.Next()` quietly unless `rows.Err()` is checked.' },
            { q: 'What happens if `defer tx.Rollback()` runs cleanly AFTER `tx.Commit()` already returned `nil`?', opts: ['Reverts committed data!', 'Safe no-op returning `sql.ErrTxDone` (cleanly guaranteeing failed early exits always roll back)', 'Panics', 'Deadlocks DB'], ans: 1, exp: '`defer tx.Rollback()` is Go’s canonical safe transaction idiom.' },
            { q: 'What sentinel error does `db.QueryRowContext(ctx, ...).Scan(&id)` return when zero rows match?', opts: ['nil', 'sql.ErrNoRows', 'EOF', 'sql.ErrNull'], ans: 1, exp: 'Inspect with `errors.Is(err, sql.ErrNoRows)` to distinguish missing records from DB outages.' },
            { q: 'Which SQL placeholder syntax does Postgres (`pq`/`pgx`) use vs SQLite/MySQL?', opts: ['Postgres uses `?`', 'Postgres uses positional `$1, $2`; MySQL and SQLite use `?`', 'Both use `@p1`', 'Strings only'], ans: 1, exp: 'Parameter placeholders keep user values safely outside SQL syntax.' }
          ]
        },
        {
          id: 'go-testing-modules',
          title: 'Table-Driven Tests (`testing`), Subtests (`t.Run`), Benchmarks & Best Practices',
          chapterTitle: 'Chapter 4: Concurrency, Web & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['*_test.go & testing.T', 'Table-driven subtests (t.Run)', 'Benchmarks (`b.N`) & Fuzzing (`testing.F`)', 'Effective Go idioms'],
          shortSummary: 'Write idiomatic Go table-driven unit tests with `t.Run`, subtests, `-race` detection, benchmarks, and `t.Helper()`.',
          whyImportant: 'Go ships full unit testing, coverage (`-cover`), race detection (`-race`), fuzzing, and microbenchmarking right inside `go test` with zero external frameworks!',
          realWorldUse: 'Standard library CI suites, fuzzing input parsers, and benchmark regression checks.',
          explanation: [
            'Put tests right alongside code inside `math_test.go` (`func TestAdd(t *testing.T)`). Group edge cases into clean **table-driven** slices iterated via `t.Run(tc.name, func(t *testing.T) { ... })`.',
            'Call **`t.Helper()`** at the top of shared assertion helpers so failing line numbers highlight the failing test case rather than the helper line!'
          ],
          howItWorks: '`go test -v -race -cover ./...` runs all package suites, checks thread safety, and computes line coverage cleanly.',
          syntax: 'for _, tc := range cases {\n    t.Run(tc.name, func(t *testing.T) { ... })\n}',
          keyRules: ['Mark test helper functions with `t.Helper()` cleanly.', 'Prefer clear `if got != want { t.Errorf("got %v, want %v", got, want) }` checks over heavy DSLs.', 'Always run `go test -race ./...` in CI pipelines.'],
          commonMistakes: ['Omitting `t.Helper()` on assertion helpers (stack traces point inside the helper instead of the failing case line!).', 'Writing `t.Fatal` inside background goroutines (`t.Fatal` must run ONLY on the test goroutine—use `t.Error` or channel results!).'],
          terminology: [
            { term: 'Table-Driven Test', definition: 'Slice of named `{input, want}` test cases executed uniformly inside `t.Run(...)` subtests.' },
            { term: 't.Helper()', definition: 'Marks a test helper so failure stack traces skip the helper frame and report the caller line.' }
          ],
          code: 'package main\nimport "fmt"\nfunc add(a, b int) int { return a + b }\nfunc main() {\n    cases := [][3]int{{2, 3, 5}, {-1, 1, 0}}\n    passed := 0\n    for _, tc := range cases {\n        if add(tc[0], tc[1]) == tc[2] { passed++ }\n    }\n    fmt.Printf("passed=%d/%d\\n", passed, len(cases))\n}',
          expectedOutput: 'passed=2/2',
          lineByLine: [
            { line: 'cases := [][3]int{{2, 3, 5}, {-1, 1, 0}}', explanation: 'Structured table of `(inputA, inputB, expected)` test cases.' }
          ],
          exercise: {
            title: 'Table-Driven Test Runner Loop',
            question: 'Write `clamp01(n int) int` clamping ints into `[0, 100]`, test slice `{{-5, 0}, {42, 42}, {150, 100}}`, count passes, and print `"passed=3/3"`.',
            requirements: ['Run table-driven verification loop checking all 3 boundaries'],
            starterCode: 'package main\nimport "fmt"\nfunc clamp01(n int) int {\n    // Clamp to [0, 100]\n    return n\n}\nfunc main() {\n    cases := [][2]int{{-5, 0}, {42, 42}, {150, 100}}\n    // Run table test loop and print passed=X/Y\n    _ = cases\n}',
            hint: 'if n < 0 { return 0 }; if n > 100 { return 100 }; return n',
            testCases: [{ input: '(none)', expectedOutput: 'passed=3/3' }],
            solutionCode: 'package main\nimport "fmt"\nfunc clamp01(n int) int {\n    if n < 0 { return 0 }\n    if n > 100 { return 100 }\n    return n\n}\nfunc main() {\n    cases := [][2]int{{-5, 0}, {42, 42}, {150, 100}}\n    pass := 0\n    for _, tc := range cases {\n        if clamp01(tc[0]) == tc[1] { pass++ }\n    }\n    fmt.Printf("passed=%d/%d\\n", pass, len(cases))\n}',
            solutionExplanation: 'Table-driven check validates lower bound, interior, and upper clamp uniformly.'
          },
          mcqs: [
            { q: 'What does `t.Helper()` achieve inside a shared test assertion function?', opts: ['Skips slow checks', 'Marks the helper so failure line reports point straight to the calling test line!', 'Enables concurrency', 'Retries test'], ans: 1, exp: 'Always add `t.Helper()` first inside test utilities.' },
            { q: 'Why MUST you NEVER call `t.FailNow()` or `t.Fatal()` directly from inside a spawned goroutine?', opts: ['No panic allowed', '`testing.T.FailNow` calls `runtime.Goexit` cleanly ONLY for the main test goroutine!', 'Slows `-race`', 'Skips coverage'], ans: 1, exp: 'Send errors back over a channel or call `t.Error` synchronously.' },
            { q: 'How do you skip slow integration tests cleanly when running `go test -short ./...`?', opts: ['Delete files', 'Check `if testing.Short() { t.Skip("skipping integration") }`', 'panic("short")', 'Use build tags only'], ans: 1, exp: '`testing.Short()` gives super-fast unit loops during dev while running full integration in CI.' },
            { q: 'What MUST benchmark loops iterate over in `func BenchmarkSort(b *testing.B)`?', opts: ['Fixed 1000 times', '`for i := 0; i < b.N; i++` (or Go 1.24 `for b.Loop()`) letting Go calibrate iterations cleanly!', 'While true', 't.Run'], ans: 1, exp: '`b.N` scales automatically so timings exceed noisy timer ticks.' },
            { q: 'How does Go 1.18+ native fuzz testing (`func FuzzParse(f *testing.F)`) help parser reliability?', opts: ['Compiles faster', 'Automatically mutates seed inputs to discover edge-case panics and crashes!', 'Formats Go code', 'Mocks databases'], ans: 1, exp: '`go test -fuzz=FuzzParse` discovers weird malformed-input crashes effortlessly.' }
          ]
        },
        {
          id: 'go-packages-modules',
          title: 'Multi-File Packages, `internal/` Encapsulation & Dependency Hygiene',
          chapterTitle: 'Chapter 4: Concurrency, Web & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['One directory = one package rule', '`internal/` compiler-enforced visibility', '`cmd/` + `internal/` repo layout', 'No circular package imports'],
          shortSummary: 'Structure scalable Go repositories using `cmd/` executables, compiler-enforced `internal/` packages, and acyclic dependency graphs.',
          whyImportant: 'Go strictly forbids circular imports between packages—understanding `internal/` and flat package cohesion avoids dependency tangles!',
          realWorldUse: 'Standard Go backend services (`cmd/api/main.go`, `internal/store/`, `pkg/`).',
          explanation: [
            'Every `.go` file inside the same directory shares ONE `package` name and accesses package-private lowercase helpers freely—split large packages across cohesive files cleanly without creating artificial tiny subdirectories.',
            'Code under `internal/foo` can ONLY be imported by packages sharing the parent of `internal/`—enforced strictly by the Go compiler itself!'
          ],
          howItWorks: 'Go rejects `package A -> B -> A` import cycles immediately at compile time, encouraging clean DAG dependency layers.',
          syntax: '// Layout: cmd/api/main.go + internal/auth/token.go + go.mod',
          keyRules: ['Keep one package cohesive rather than 50 single-file micro-packages.', 'Put application-private services inside `internal/` so external callers cannot depend on internal implementation.', 'Resolve import cycles cleanly via shared domain types or small consumer interfaces.'],
          commonMistakes: ['Naming every Java-style directory `models/`, `controllers/`, `helpers/` causing instant circular imports!', 'Putting package name stutter like `user.UserService` (`user.Service` reads cleaner!).'],
          terminology: [{ term: 'internal/ Directory', definition: 'Special Go package path strictly unimportable outside its own module root.' }],
          code: 'package main\nimport "fmt"\nfunc canImportInternal(sameRoot bool) string {\n    if !sameRoot { return "COMPILE_ERROR" }\n    return "ALLOWED"\n}\nfunc main() { fmt.Println(canImportInternal(true), canImportInternal(false)) }',
          expectedOutput: 'ALLOWED COMPILE_ERROR',
          lineByLine: [{ line: 'if !sameRoot', explanation: 'Mirrors Go compiler rule restricting `internal/` imports to sibling subtrees.' }],
          exercise: {
            title: 'Stutter-Free Package Naming Audit',
            question: 'Check `pkg, sym` pairs: strip redundant package prefix cleanly (`"store", "StoreRepo"` -> `"store.Repo"` else keep `"store.Client"`). Print result for `("user", "UserProfile")`.',
            requirements: ['Apply Go anti-stutter naming convention cleanly'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc cleanExport(pkg, sym string) string {\n    // If sym starts with Title(pkg) cleanly strip prefix\n    return pkg + "." + sym\n}\nfunc main() { fmt.Println(cleanExport("user", "UserProfile")) }',
            hint: 'cap := strings.ToUpper(pkg[:1]) + pkg[1:]; trimmed := strings.TrimPrefix(sym, cap); return pkg + "." + trimmed',
            testCases: [{ input: '(none)', expectedOutput: 'user.Profile' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "strings"\n)\nfunc cleanExport(pkg, sym string) string {\n    capPkg := strings.ToUpper(pkg[:1]) + pkg[1:]\n    trimmed := strings.TrimPrefix(sym, capPkg)\n    if trimmed == "" { trimmed = sym }\n    return pkg + "." + trimmed\n}\nfunc main() { fmt.Println(cleanExport("user", "UserProfile")) }',
            solutionExplanation: 'Idiomatic Go exports `user.Profile` or `http.Client`, avoiding `user.UserProfile` stutter.'
          },
          mcqs: [
            { q: 'What enforces that outside repositories CANNOT import packages under `github.com/my/app/internal/secret`?', opts: ['MIT License only', 'The Go compiler itself rejects external imports crossing an `internal/` directory boundary!', 'Git hook', 'Private GOPROXY'], ans: 1, exp: '`internal/` is a built-in language tooling security/API boundary.' },
            { q: 'What happens if package `a` imports `b` AND `b` imports `a` in Go?', opts: ['Works via pointers', 'Strict compile error: `import cycle not allowed`', 'Runtime panic', 'Warning only'], ans: 1, exp: 'Keep dependencies strictly acyclic (extract shared contracts cleanly).' },
            { q: 'Which exported symbol name violates Go’s anti-stutter guideline inside `package cache`?', opts: ['cache.Store', 'cache.CacheStore (prefer `cache.Store` cleanly!)', 'cache.New', 'cache.Options'], ans: 1, exp: 'Caller already writes `cache.` so avoid repeating `Cache`.' },
            { q: 'When are multiple `init()` functions allowed inside a single Go file/package?', opts: ['Never', 'Allowed (though avoid hidden side-effect `init()` magic—prefer explicit startup calls inside `main()`!)', 'Only 1 per repo', 'Tests only'], ans: 1, exp: 'Explicit initialization in `main()` keeps tests deterministic and debuggable.' },
            { q: 'Why keep `.go` tests inside the SAME package (`package store`) vs `_test` package (`package store_test`)?', opts: ['Identical', 'Same package tests internals; `package store_test` verifies the public exported API cleanly as an external caller!', 'Faster compile', 'No difference'], ans: 1, exp: 'Black-box `_test` packages guarantee exported signatures are complete and clean.' }
          ]
        },
        {
          id: 'go-mutex-atomics',
          title: 'Synchronization (`sync.Mutex`, `RWMutex`, `sync/atomic`) & `-race` Safety',
          chapterTitle: 'Chapter 4: Concurrency, Web & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Mutex vs RWMutex contention', 'atomic.Int64 (Go 1.19+) counters', 'sync.Once lazy singletons', 'Detecting races cleanly'],
          shortSummary: 'Eliminate data races on shared memory safely with `sync.Mutex`, `sync.Once`, and lock-free `atomic.Int64` counters.',
          whyImportant: 'Doing `counter++` across two goroutines IS a data race dropping increments randomly—`atomic.Int64.Add(1)` fixes it in 1 lock-free CPU instruction!',
          realWorldUse: 'Request metric counters, lazy DB/config singletons (`sync.Once`), and cache locking.',
          explanation: [
            'Go 1.19+ added clean typed atomic wrappers: **`var hits atomic.Int64; hits.Add(1)`**—eliminating raw pointer mistakes with old `atomic.AddInt64(&x, 1)`!',
            'Use **`sync.Once`** (`once.Do(initFn)`) cleanly when initializing a shared resource thread-safely once on first use.'
          ],
          howItWorks: 'Atomics perform hardware atomic instructions for simple single counters/flags; Mutexes protect multi-field invariants.',
          syntax: 'var count atomic.Int64\ncount.Add(1)\nfmt.Println(count.Load())',
          keyRules: ['NEVER read or write shared variables across goroutines without synchronization (`Mutex`, channel, or `atomic`).', 'Prefer typed `atomic.Int64` / `atomic.Bool` (Go 1.19+) over raw `atomic.LoadInt64` pointers.', 'Run `go test -race ./...` regularly on concurrent packages.'],
          commonMistakes: ['Writing `if !initialized { mu.Lock(); ... }` broken double-checked locking without atomics (`sync.Once` handles it bug-free!).', 'Using `atomic` separately on 2 correlated fields instead of ONE `Mutex` preserving invariant consistency!'],
          terminology: [{ term: 'atomic.Int64 (Go 1.19+)', definition: 'Type-safe atomic integer wrapper preventing unaligned/non-atomic accidental reads.' }],
          code: 'package main\nimport (\n    "fmt"\n    "sync"\n    "sync/atomic"\n)\nfunc main() {\n    var hits atomic.Int64\n    var wg sync.WaitGroup\n    for i := 0; i < 4; i++ {\n        wg.Add(1)\n        go func() { defer wg.Done(); hits.Add(1) }()\n    }\n    wg.Wait()\n    fmt.Println(hits.Load())\n}',
          expectedOutput: '4',
          lineByLine: [{ line: 'hits.Add(1)', explanation: 'Lock-free thread-safe increment verified cleanly by `-race`.' }],
          exercise: {
            title: 'Thread-Safe Atomic + sync.Once Guard',
            question: 'Use `sync.Once` so `bootCount` increments ONLY once across 3 concurrent calls, plus `atomic.Int64` incrementing `1` per call (`3` total), and print `"boot=1 calls=3"`.',
            requirements: ['Use sync.Once and atomic.Int64 with WaitGroup'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "sync"\n    "sync/atomic"\n)\nfunc main() {\n    var once sync.Once\n    var boots, calls atomic.Int64\n    // Launch 3 goroutines calling once.Do(...) and calls.Add(1)\n    _ = once; _ = boots; _ = calls\n}',
            hint: 'for i := 0; i < 3; i++ { wg.Add(1); go func() { defer wg.Done(); once.Do(func() { boots.Add(1) }); calls.Add(1) }() }',
            testCases: [{ input: '(none)', expectedOutput: 'boot=1 calls=3' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "sync"\n    "sync/atomic"\n)\nfunc main() {\n    var once sync.Once\n    var boots, calls atomic.Int64\n    var wg sync.WaitGroup\n    for i := 0; i < 3; i++ {\n        wg.Add(1)\n        go func() {\n            defer wg.Done()\n            once.Do(func() { boots.Add(1) })\n            calls.Add(1)\n        }()\n    }\n    wg.Wait()\n    fmt.Printf("boot=%d calls=%d\\n", boots.Load(), calls.Load())\n}',
            solutionExplanation: '`sync.Once` runs the boot hook exactly once across all racing goroutines.'
          },
          mcqs: [
            { q: 'Why does `var n int; go func(){ n++ }(); go func(){ n++ }()` fail under `go test -race` even though `n++` looks like 1 line?', opts: ['No failure', '`n++` is load-add-store (3 separate steps), creating an unsynchronized data race—use `atomic.Int64` or `sync.Mutex`!', 'Compile error', 'Prints 3'], ans: 1, exp: 'Go requires explicit synchronization on any concurrent write.' },
            { q: 'How does `sync.Once.Do(init)` behave if TWO goroutines call it at the exact same nanosecond?', opts: ['Both execute init()', 'One executes `init` completely while the second waits until `init` finishes, guaranteeing visibility!', 'Second returns panic', 'Deadlocks'], ans: 1, exp: '`sync.Once` blocks late callers until initialization completes safely.' },
            { q: 'When does `sync.RWMutex` actually run SLOWER than plain `sync.Mutex`?', opts: ['Never', 'When protected sections are ultra-short (microseconds) or write-heavy, where RWMutex reader-tracking atomic contention outweighs benefits!', 'Only on 1 core', 'Always faster'], ans: 1, exp: 'Benchmark before choosing `RWMutex` over simple `Mutex`.' },
            { q: 'Which atomic wrapper added in Go 1.19 makes storing booleans/pointers clean and typed?', opts: ['atomic.Var<T>', 'atomic.Bool and generic atomic.Pointer[T]', 'sync.Atom', 'mutex.Bool'], ans: 1, exp: 'Typed atomics (`atomic.Int64`, `atomic.Bool`, `atomic.Pointer[T]`) prevent alignment and raw pointer bugs.' },
            { q: 'Does `sync.Mutex` allow re-entrant locking (the same goroutine locking `mu.Lock()` twice recursively)?', opts: ['Yes, like Java synchronized', 'NO—Go `sync.Mutex` is NOT re-entrant, so locking twice in one goroutine DEADLOCKS immediately!', 'Only with RLock', 'Ignored'], ans: 1, exp: 'Break internal unlocked helpers out when nested calls need shared locks.' }
          ]
        },
        {
          id: 'go-best-practices-clean',
          title: 'Idiomatic Go Best Practices, Clean Code & Performance Profiling',
          chapterTitle: 'Chapter 4: Concurrency, Web & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Make the zero value useful', 'Early return & shallow nesting', 'Preallocate slices & avoid premature pointers', 'Clear is better than clever'],
          shortSummary: 'Write crystal-clear idiomatic Go following Go Proverbs: clear over clever, shallow guards, preallocated slices, and explicit error paths.',
          whyImportant: 'Clean Go avoids over-engineered Java/C++ inheritance abstractions—making codebases immediately readable by any teammate six months later.',
          realWorldUse: 'Production Go code reviews, `golangci-lint` CI setups, and low-GC allocation tuning.',
          explanation: [
            'Internalize Go’s top proverbs: **"Clear is better than clever"**, **"Errors are values"**, **"A little copying is better than a little dependency"**, and **"Don’t just check errors, handle them gracefully"**.',
            'Keep happy paths unindented along the left margin by returning early on errors, preallocate slices (`make([]T, 0, n)`) when length is known, and benchmark with `go test -bench=. -benchmem` before tuning!'
          ],
          howItWorks: 'Checking `pprof` allocation profiles highlights real GC bottlenecks rather than guessing.',
          syntax: 'if err := validate(req); err != nil {\n    return err\n}\n// happy path continues left-aligned!',
          keyRules: ['Keep happy paths unindented using early error returns.', 'Never drop `_ = fn()` error returns silently on network/file/DB operations.', 'Measure allocations with `-benchmem` before reaching for `unsafe` or complex pooling.'],
          commonMistakes: ['Deep nested `if err == nil { if user != nil { ... } }` arrowheads.', 'Over-abstracting single-implementation services behind 5 interface layers prematurely.'],
          terminology: [{ term: 'Left-Aligned Happy Path', definition: 'Idiomatic Go style handling `if err != nil { return err }` early so normal code stays unnested.' }],
          code: 'package main\nimport "fmt"\nfunc validateUser(name string, age int) string {\n    if name == "" { return "ERR:name" }\n    if age < 0 { return "ERR:age" }\n    return "OK:" + name\n}\nfunc main() { fmt.Println(validateUser("Ada", 25)) }',
          expectedOutput: 'OK:Ada',
          lineByLine: [{ line: 'if name == "" { return "ERR:name" }', explanation: 'Flat guard clause keeps main return unindented cleanly.' }],
          exercise: {
            title: 'Flat Guard Pipeline Validator',
            question: 'Write `processOrder(qty int, stock int) string` with clean early returns: `qty <= 0` -> `"ERR_QTY"`, `qty > stock` -> `"OUT_OF_STOCK"`, else `"CONFIRMED"`. Print `processOrder(3, 10), processOrder(12, 10)`.',
            requirements: ['Flatten checks with early returns instead of nested else blocks'],
            starterCode: 'package main\nimport "fmt"\nfunc processOrder(qty, stock int) string {\n    // Early-return validation checks\n    return ""\n}\nfunc main() { fmt.Println(processOrder(3, 10), processOrder(12, 10)) }',
            hint: 'if qty <= 0 { return "ERR_QTY" }; if qty > stock { return "OUT_OF_STOCK" }; return "CONFIRMED"',
            testCases: [{ input: '(none)', expectedOutput: 'CONFIRMED OUT_OF_STOCK' }],
            solutionCode: 'package main\nimport "fmt"\nfunc processOrder(qty, stock int) string {\n    if qty <= 0 { return "ERR_QTY" }\n    if qty > stock { return "OUT_OF_STOCK" }\n    return "CONFIRMED"\n}\nfunc main() { fmt.Println(processOrder(3, 10), processOrder(12, 10)) }',
            solutionExplanation: 'Left-aligned early returns make boundary invariants effortless to verify.'
          },
          mcqs: [
            { q: 'Why do Go reviews prefer `if err != nil { return err }` early rather than `if err == nil { ... }` wrapping 40 lines?', opts: ['Compiler speed', 'Keeps the normal success path flat along the left margin without deep rightward nesting!', 'Saves memory', 'Required by gofmt'], ans: 1, exp: 'Early error returns improve scanning speed dramatically.' },
            { q: 'Which flag adds heap allocation counts (`B/op`, `allocs/op`) to `go test` benchmarks?', opts: ['-race', '-benchmem (`go test -bench=. -benchmem`)', '-cover', '-v'], ans: 1, exp: '`-benchmem` reveals unnecessary slice/string heap allocations immediately.' },
            { q: 'What does Go’s proverb "A little copying is better than a little dependency" suggest?', opts: ['Copy whole frameworks', 'Prefer writing a clean 10-line pure helper over pulling an entire 50-transitive-dep npm/Go library!', 'Never use go.mod', 'Duplicate structs'], ans: 1, exp: 'Small self-contained helpers keep supply chains clean and fast.' },
            { q: 'Why preallocate `out := make([]Item, 0, len(in))` before filtering/mapping loops when output length is roughly known?', opts: ['Compile requirement', 'Eliminates repeated `2x` slice capacity doublings and GC copies inside tight loops!', 'Thread safety', 'Auto-sorts'], ans: 1, exp: 'One upfront capacity hint cuts allocations drastically.' },
            { q: 'Which popular meta-linter bundles `errcheck`, `govet`, `staticcheck`, and `unused` together in Go CI?', opts: ['gofmt only', 'golangci-lint', 'eslint-go', 'pylint'], ans: 1, exp: '`golangci-lint` is the standard Go CI linter suite.' }
          ]
        }
      ]
    },
    {
      id: 'go-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Senior Go interview prep (slices, interfaces, scheduler GMP, memory escape) plus Beginner, Intermediate, and Capstone Go systems projects.',
      topics: [
        {
          id: 'go-interview-prep',
          title: 'Top Go Systems Interview Questions (Slices, GMP Scheduler, Nil Interfaces & Escape Analysis)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['GMP goroutine scheduler M:N', 'Slice backing capacity & append', 'Nil interface vs typed-nil pointer', 'Mutex vs channel rules of thumb'],
          shortSummary: 'Explain Go’s M:N scheduler, slice header sharing, typed-nil interface pitfalls, and mutex-vs-channel choices accurately in interviews.',
          whyImportant: 'Go backend interviews focus heavily on slice mutation, concurrency leaks, context deadlines, and interface internals.',
          realWorldUse: 'Senior backend systems interviews and architecture design reviews.',
          explanation: [
            'Understand the **GMP model**: lightweight **G**oroutines multiplexed onto OS **M**achines by logical **P**rocessors (`GOMAXPROCS`) with work stealing!',
            'Pick **`sync.Mutex`** for protecting simple shared struct state/caches in memory, and pick **channels** for passing ownership of work, signaling cancellation (`ctx.Done()`), or orchestrating worker pipelines.'
          ],
          howItWorks: 'Always measure contention with `pprof` (`go tool pprof`) and validate correctness with `-race` before micro-optimizing.',
          syntax: '// Mutex for state guard; channels for orchestration & signaling\n// Return plain error nil (never typed-nil pointer coerced into error)',
          keyRules: ['Keep mutex critical sections tiny—never perform slow network/HTTP I/O while holding a lock.', 'Explain clearly why `errors.Is`/`errors.As` beat string comparisons on wrapped errors.', 'Use `sync.RWMutex` cleanly only when reads heavily outnumber writes.'],
          commonMistakes: ['Holding `mu.Lock()` across `http.Get(...)` freezing every caller goroutine!', 'Confusing `make(chan int)` (unbuffered synchronous rendezvous) with `make(chan int, 1)` (buffered async slot).'],
          terminology: [
            { term: 'GMP Scheduler', definition: 'Go runtime scheduler mapping G (goroutines) onto M (OS threads) via P (CPU core logical contexts).' },
            { term: 'Buffered vs Unbuffered Channel', definition: 'Unbuffered channels block sender until receiver arrives; buffered queues up to `cap` items before blocking.' }
          ],
          code: 'package main\nimport "fmt"\nfunc checkMutexRule(holdsDuringHTTP bool) string {\n    if holdsDuringHTTP { return "BAD_BLOCKING_LOCK" }\n    return "CLEAN_CRITICAL_SECTION"\n}\nfunc main() { fmt.Println(checkMutexRule(false)) }',
          expectedOutput: 'CLEAN_CRITICAL_SECTION',
          lineByLine: [
            { line: 'if holdsDuringHTTP', explanation: 'Documents cardinal concurrency rule: release mutexes before slow external I/O.' }
          ],
          exercise: {
            title: 'Concurrency Primitive Selector (Mutex vs Channel)',
            question: 'Write `pickTool(pattern string) string`: `"state"` -> `"sync.Mutex"`, `"pipeline"` -> `"chan"`, `"wait"` -> `"sync.WaitGroup"`. Print `pickTool("state"), pickTool("pipeline")`.',
            requirements: ['Match standard Go concurrency patterns accurately'],
            starterCode: 'package main\nimport "fmt"\nfunc pickTool(pattern string) string {\n    // Return sync.Mutex, chan, or sync.WaitGroup\n    return ""\n}\nfunc main() { fmt.Println(pickTool("state"), pickTool("pipeline")) }',
            hint: 'switch pattern { case "state": return "sync.Mutex"; case "pipeline": return "chan"; default: return "sync.WaitGroup" }',
            testCases: [{ input: '(none)', expectedOutput: 'sync.Mutex chan' }],
            solutionCode: 'package main\nimport "fmt"\nfunc pickTool(pattern string) string {\n    switch pattern {\n    case "state":\n        return "sync.Mutex"\n    case "pipeline":\n        return "chan"\n    default:\n        return "sync.WaitGroup"\n    }\n}\nfunc main() { fmt.Println(pickTool("state"), pickTool("pipeline")) }',
            solutionExplanation: 'Clean selection matches simple state guards to Mutex and pipelines to typed channels.'
          },
          mcqs: [
            { q: 'When is `sync.Mutex` cleaner and faster than a goroutine + channel actor loop?', opts: ['Never', 'When guarding simple fast in-memory struct counters, maps, or caches!', 'When waiting on HTTP timeouts', 'For pub-sub'], ans: 1, exp: 'Go wiki explicitly advises: use mutexes for state protection, channels for ownership transfer and signaling.' },
            { q: 'What blocks on `ch := make(chan int); ch <- 1` inside a single goroutine with no receiver?', opts: ['Drops 1', 'Immediate fatal deadlock panic because unbuffered channels require a simultaneous receiver!', 'Buffers 1 item', 'Returns error'], ans: 1, exp: 'Unbuffered channels synchronize sender and receiver simultaneously.' },
            { q: 'Why do Go HTTP microservices use `pprof` (`net/http/pprof`)?', opts: ['Generates Swagger', 'Profiles CPU, heap allocations, blocking mutexes, and leaked goroutines live with minimal overhead', 'Replaces unit tests', 'Enables TLS'], ans: 1, exp: '`pprof` pinpoints memory leaks and CPU hotspots directly in production.' },
            { q: 'What is `zero-copy` advantage when reading `bufio.Reader` or `io.Copy` between HTTP and files?', opts: ['No UTF-8 check', 'Avoids loading massive multi-GB payloads completely into memory at once', 'Skips syscalls', 'Compresses bytes'], ans: 1, exp: '`io.Copy` streams fixed small chunks (32KB) steadily.' },
            { q: 'Why must a mutex NEVER be copied by value after first use (`copyMu := orig.mu`)?', opts: ['Syntax error', 'Copies internal lock state flag silently leading to corrupted concurrent unlocks (`go vet` flags lock copies!)', 'Slows GC', 'Panics immediately'], ans: 1, exp: 'Keep structs containing `sync.Mutex` passed by pointer `(*T)` everywhere.' }
          ]
        },
        {
          id: 'go-project-beginner',
          title: 'Project 1 (Beginner): CLI Expense & Budget Word-Count Analyzer',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 12,
          subtopics: ['Map category aggregation', 'Integer cents currency safety', 'Sorted deterministic map output', 'Flag / CLI parsing'],
          shortSummary: 'Build a clean CLI analyzer aggregating expenses by category in integer cents and sorting keys deterministically.',
          whyImportant: 'Practises maps, sorted deterministic iteration (`slices.Sort`), zero float drift, and clean `fmt.Printf`.',
          realWorldUse: 'CLI DevOps cost reports and CSV log summarizers.',
          explanation: [
            'Because Go intentionally randomizes `for k := range m` order, collect map keys into a `[]string` slice and sort them before printing summary tables!',
            'Store cents cleanly as integers (`int64`) avoiding float rounding inaccuracies.'
          ],
          howItWorks: 'Groups amounts by category key, sorts category names, and formats `$X.YY` columns cleanly.',
          syntax: 'sort.Strings(keys)\nfor _, k := range keys { ... }',
          keyRules: ['Sort map keys explicitly whenever deterministic CLI/test output is needed.', 'Keep currency amounts in integer cents (`int64`).', 'Verify non-empty inputs gracefully.'],
          commonMistakes: ['Iterating `for k, v := range totals` without sorting (tests pass randomly 50% of runs!).'],
          terminology: [
            { term: 'Deterministic Map Traversal', definition: 'Sorting collected keys via `slices.Sort` / `sort.Strings` before printing Go map entries.' }
          ],
          code: 'package main\nimport (\n    "fmt"\n    "sort"\n)\nfunc main() {\n    cents := map[string]int{"food": 1250, "books": 2000}\n    keys := make([]string, 0, len(cents))\n    for k := range cents { keys = append(keys, k) }\n    sort.Strings(keys)\n    for _, k := range keys {\n        fmt.Printf("%s=$%d.%02d ", k, cents[k]/100, cents[k]%100)\n    }\n    fmt.Println()\n}',
          expectedOutput: 'books=$20.00 food=$12.50',
          lineByLine: [
            { line: 'sort.Strings(keys)', explanation: 'Guarantees `books` prints deterministically before `food` on every execution.' }
          ],
          exercise: {
            title: 'Deterministic Word Frequency Summary',
            question: 'Count occurrences of `[]string{"go", "api", "go", "db", "api", "go"}` into `map[string]int`, sort keys alphabetically, and print `"api:2 db:1 go:3"`.',
            requirements: ['Use map counter and sort keys before formatting'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "sort"\n    "strings"\n)\nfunc main() {\n    words := []string{"go", "api", "go", "db", "api", "go"}\n    // Count, sort keys, join key:count with spaces\n    _ = words; _ = sort.Strings; _ = strings.Join\n}',
            hint: 'counts[w]++ -> collect keys -> sort.Strings(keys) -> build "key:count" slice -> strings.Join',
            testCases: [{ input: '(none)', expectedOutput: 'api:2 db:1 go:3' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "sort"\n    "strings"\n)\nfunc main() {\n    words := []string{"go", "api", "go", "db", "api", "go"}\n    counts := make(map[string]int)\n    for _, w := range words { counts[w]++ }\n    keys := make([]string, 0, len(counts))\n    for k := range counts { keys = append(keys, k) }\n    sort.Strings(keys)\n    out := make([]string, 0, len(keys))\n    for _, k := range keys { out = append(out, fmt.Sprintf("%s:%d", k, counts[k])) }\n    fmt.Println(strings.Join(out, " "))\n}',
            solutionExplanation: 'Explicit key sorting turns randomized Go maps into crisp repeatable CLI outputs.'
          },
          mcqs: [
            { q: 'Why do unit tests checking formatted `map[string]int` Go output occasionally flake if keys are NOT sorted?', opts: ['CPU cache', 'Go runtime deliberately randomizes map iteration starting offset per loop!', 'sort bug', 'Float rounding'], ans: 1, exp: 'Collect keys into `[]string` and `slices.Sort` before rendering.' },
            { q: 'Why does `%02d` cleanly format cents remainder (`5` -> `"05"`)?', opts: ['Rounds float', 'Zero-pads single-digit cents to 2 characters cleanly (`$10.05` instead of `$10.5`)!', 'Cuts decimals', 'Adds spaces'], ans: 1, exp: '`%02d` keeps `$X.05` cleanly two-digit padded.' },
            { q: 'What zero-value convenience helps `counts[w]++` work immediately after `counts := map[string]int{}`?', opts: ['Missing key reads as zero `0`, so `counts[w]++` sets missing words directly to `1`!', 'Auto-allocates nil', 'Panics', 'Requires check'], ans: 0, exp: 'Go maps initialized via `make` cleanly return `0` for absent integer keys.' },
            { q: 'Which flag package ships natively in Go standard library for CLI arguments?', opts: ['cobra', 'flag', 'argparse', 'getopt'], ans: 1, exp: 'Built-in `flag` handles CLI flags with zero dependencies.' },
            { q: 'What does `make([]string, 0, len(m))` prevent vs `make([]string, len(m))` when collecting map keys via `append`?', opts: ['Pre-sizes capacity cleanly WITHOUT creating `len(m)` empty leading `""` strings!', 'Faster hash', 'Sorts automatically', 'Concurrency safe'], ans: 0, exp: '`len = 0, cap = len(m)` is idiomatic slice preallocation.' }
          ]
        },
        {
          id: 'go-project-intermediate',
          title: 'Project 2 (Intermediate): Concurrent Worker Pool with Bounded Channels & Context',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Fixed N worker goroutines', 'Bounded job & result channels', 'sync.WaitGroup coordination', 'Graceful shutdown'],
          shortSummary: 'Build a bounded-concurrency Worker Pool running fixed goroutines pulling from a typed job channel and shutting down cleanly.',
          whyImportant: 'Spawning 100,000 unbounded goroutines per batch crashes downstream DBs and exhausts sockets—a 4–32 worker pool bounds resource load reliably!',
          realWorldUse: 'Thumbnail processors, webhook dispatchers, bulk emailers, and ETL batch pipelines.',
          explanation: [
            'Pattern: (1) create `jobs := make(chan Job)` and `results := make(chan Res, count)`, (2) launch `W` workers reading `for job := range jobs`, (3) push jobs & `close(jobs)`, and (4) wait via `wg.Wait()` then `close(results)`!',
            'Add `select { case jobs <- j: case <-ctx.Done(): return }` when cancellation/timeouts must abort queued jobs immediately.'
          ],
          howItWorks: 'Channel closure wakes all `range jobs` worker loops cleanly so zero goroutines leak on exit.',
          syntax: 'close(jobs)\nwg.Wait()\nclose(results)',
          keyRules: ['Always close `jobs` from the producer once feeding finishes so workers exit `for j := range jobs` cleanly.', 'Collect worker exit via `WaitGroup` BEFORE closing `results`!', 'Bound worker count (`workers <= 64` or CPU/pool size) rather than spawning one goroutine per arbitrary user array item.'],
          commonMistakes: ['Closing `jobs` BEFORE checking `ctx.Done()` or leaving workers blocked forever without closing `jobs` (goroutine leak!).', 'Forgetting `defer wg.Done()` inside worker loop.'],
          terminology: [
            { term: 'Bounded Worker Pool', definition: 'Fixed pool of goroutines pulling concurrently from one closed-when-done input channel.' },
            { term: 'Pipeline Closing Invariant', definition: 'Producer closes `jobs`; workers call `wg.Done()`; coordinator `wg.Wait()`s then closes `results`.' }
          ],
          code: 'package main\nimport (\n    "fmt"\n    "sync"\n)\nfunc main() {\n    jobs := make(chan int, 4)\n    results := make(chan int, 4)\n    var wg sync.WaitGroup\n    for w := 0; w < 2; w++ {\n        wg.Add(1)\n        go func() {\n            defer wg.Done()\n            for j := range jobs { results <- j * 2 }\n        }()\n    }\n    for _, x := range []int{1, 2, 3, 4} { jobs <- x }\n    close(jobs)\n    wg.Wait()\n    close(results)\n    sum := 0\n    for r := range results { sum += r }\n    fmt.Println(sum)\n}',
          expectedOutput: '20',
          lineByLine: [
            { line: 'close(jobs); wg.Wait(); close(results)', explanation: 'Enforces clean pipeline shutdown without deadlocks or sends on closed channels.' }
          ],
          exercise: {
            title: '3-Worker Concurrent Squaring Pool',
            question: 'Create a 3-worker goroutine pool squaring inputs `[2, 3, 4]` into a buffered `results` channel, wait with `sync.WaitGroup`, close `results`, sum all squares (`4+9+16=29`), and print `"29"`.',
            requirements: ['Use WaitGroup + close(jobs) -> Wait -> close(results)'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "sync"\n)\nfunc main() {\n    jobs := make(chan int, 3)\n    results := make(chan int, 3)\n    var wg sync.WaitGroup\n    // Launch 3 workers, enqueue 2,3,4, Wait, sum squares\n    _ = jobs; _ = results; _ = wg\n}',
            hint: 'Same worker pool pattern emitting `j * j` -> sum = 29.',
            testCases: [{ input: '(none)', expectedOutput: '29' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "sync"\n)\nfunc main() {\n    jobs := make(chan int, 3)\n    results := make(chan int, 3)\n    var wg sync.WaitGroup\n    for w := 0; w < 3; w++ {\n        wg.Add(1)\n        go func() {\n            defer wg.Done()\n            for j := range jobs {\n                results <- j * j\n            }\n        }()\n    }\n    for _, n := range []int{2, 3, 4} { jobs <- n }\n    close(jobs)\n    wg.Wait()\n    close(results)\n    total := 0\n    for v := range results { total += v }\n    fmt.Println(total)\n}',
            solutionExplanation: 'Clean bounded pool distributes squaring concurrently and shuts down deterministically.'
          },
          mcqs: [
            { q: 'What deadlock occurs if you forget `close(jobs)` before `wg.Wait()` in a worker pool?', opts: ['No issue', 'Workers wait forever inside `for j := range jobs` while main blocks forever in `wg.Wait()` -> deadlock panic!', 'Drops last item', 'Skips workers'], ans: 1, exp: 'Only closing `jobs` terminates `range jobs` inside workers cleanly.' },
            { q: 'Why MUST `wg.Wait()` execute BEFORE `close(results)`?', opts: ['Speeds GC', 'Ensures no live worker will try to send onto `results` after it closes (preventing send-on-closed panic!)', 'Sorts output', 'Syntax rule'], ans: 1, exp: 'Coordinate channel closure safely after every producer finishes.' },
            { q: 'How does `golang.org/x/sync/errgroup` simplify worker pools cleanly?', opts: ['Removes channels', '`errgroup.WithContext` cancels sibling goroutines automatically if any task returns an error, plus `g.SetLimit(N)` bounds concurrency!', 'Single-threaded', 'No WaitGroup'], ans: 1, exp: '`errgroup` is standard-library-adjacent production worker coordination.' },
            { q: 'What happens if `results` buffer is smaller than job count AND main only drains `results` AFTER `wg.Wait()`?', opts: ['Faster RAM', 'All workers block trying to send onto full `results` while main blocks in `wg.Wait()` -> DEADLOCK!', 'Drops overflow', 'Auto-grows channel'], ans: 1, exp: 'Either drain `results` concurrently inside a reader goroutine or size buffer >= total outputs!' },
            { q: 'How do you pass per-task cancellation deadlines safely into each job handler?', opts: ['time.Sleep', 'Pass `ctx context.Context` cleanly and select on `<-ctx.Done()`', 'os.Exit', 'recover()'], ans: 1, exp: 'Context propagation shuts slow jobs down cleanly.' }
          ]
        },
        {
          id: 'go-project-capstone',
          title: 'Project 3 (Capstone): Thread-Safe Sliding-Window Rate Limiter + JSON API',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['sync.Mutex guarded sliding window', 'Deterministic injectable clock', 'HTTP 429 JSON status response', 'Zero race under `-race`'],
          shortSummary: 'Build a race-free sliding-window Rate Limiter guarded by `sync.Mutex` with injected time testing and structured HTTP/JSON status.',
          whyImportant: 'Combines Go concurrency safety (`sync.Mutex`), slices cleanup, JSON DTOs, and deterministic testing cleanly in one service.',
          realWorldUse: 'API gateway middleware, login brute-force throttling, and tenant quota enforcers.',
          explanation: [
            'Protect per-IP timestamp slices inside a struct holding `mu sync.Mutex` and `hits map[string][]int64`. On each request `Allow(key, nowMs)`, lock `mu`, prune expired timestamps outside `[nowMs - window, nowMs]`, check `len < limit`, and unlock cleanly via `defer mu.Unlock()`!',
            'Because `Limiter` contains `sync.Mutex`, ALWAYS pass `*Limiter` pointers everywhere (`NewLimiter(...) *Limiter`).'
          ],
          howItWorks: 'Prunes aged timestamps incrementally and checks limit atomically under mutex guard.',
          syntax: 'func (l *Limiter) Allow(key string, now int64) bool { l.mu.Lock(); defer l.mu.Unlock(); ... }',
          keyRules: ['Pass `*Limiter` pointers—NEVER copy structs containing `sync.Mutex` by value.', 'Prune empty client slices periodically so millions of one-time visitors don’t leak memory.', 'Accept injectable `nowMs` (`func() int64` clock) so rate-limit tests execute cleanly in microseconds.'],
          commonMistakes: ['Returning a value `Limiter` (not `*Limiter`) containing `sync.Mutex`.', 'Forgetting `defer l.mu.Unlock()` before early return branches -> instant mutex deadlock!'],
          terminology: [
            { term: 'defer mu.Unlock()', definition: 'Guarantees mutex release on every return path inside a critical section.' },
            { term: 'Sliding Window Quota', definition: 'Rolling timestamp filter counting exact hits inside the latest `W` milliseconds.' }
          ],
          code: 'package main\nimport (\n    "fmt"\n    "sync"\n)\ntype Limiter struct {\n    mu   sync.Mutex\n    max  int\n    win  int64\n    hits map[string][]int64\n}\nfunc (l *Limiter) Allow(k string, now int64) bool {\n    l.mu.Lock()\n    defer l.mu.Unlock()\n    var kept []int64\n    for _, t := range l.hits[k] {\n        if now-t < l.win { kept = append(kept, t) }\n    }\n    if len(kept) >= l.max { l.hits[k] = kept; return false }\n    l.hits[k] = append(kept, now)\n    return true\n}\nfunc main() {\n    lim := &Limiter{max: 2, win: 1000, hits: map[string][]int64{}}\n    fmt.Println(lim.Allow("ip1", 100), lim.Allow("ip1", 200), lim.Allow("ip1", 300), lim.Allow("ip1", 1200))\n}',
          expectedOutput: 'true true false true',
          lineByLine: [
            { line: 'l.mu.Lock(); defer l.mu.Unlock()', explanation: 'Synchronizes concurrent map and slice updates safely across goroutines.' },
            { line: 'if now-t < l.win', explanation: 'Retains only active requests inside the sliding time window.' }
          ],
          exercise: {
            title: 'Thread-Safe Sliding-Window Decision Check',
            question: 'Write `Allow(lim *Limiter, k string, now int64)` permitting max `2` requests inside `win = 500`, run requests at `t = 0, 100, 200, 600` on `"u1"`, and print results -> `"true true false true"`.',
            requirements: ['Protect state with sync.Mutex pointer receiver and prune expired entries'],
            starterCode: 'package main\nimport (\n    "fmt"\n    "sync"\n)\ntype Limiter struct {\n    mu sync.Mutex\n    max int\n    win int64\n    hits map[string][]int64\n}\n// Add Allow method on *Limiter and test t=0, 100, 200, 600\nfunc main() {}',
            hint: 'Return kept timestamps where `now - t < l.win`; allow if `len(kept) < l.max`.',
            testCases: [{ input: '(none)', expectedOutput: 'true true false true' }],
            solutionCode: 'package main\nimport (\n    "fmt"\n    "sync"\n)\ntype Limiter struct {\n    mu sync.Mutex\n    max int\n    win int64\n    hits map[string][]int64\n}\nfunc (l *Limiter) Allow(k string, now int64) bool {\n    l.mu.Lock()\n    defer l.mu.Unlock()\n    var kept []int64\n    for _, t := range l.hits[k] {\n        if now-t < l.win { kept = append(kept, t) }\n    }\n    if len(kept) >= l.max { l.hits[k] = kept; return false }\n    l.hits[k] = append(kept, now)\n    return true\n}\nfunc main() {\n    lim := &Limiter{max: 2, win: 500, hits: map[string][]int64{}}\n    fmt.Println(lim.Allow("u1", 0), lim.Allow("u1", 100), lim.Allow("u1", 200), lim.Allow("u1", 600))\n}',
            solutionExplanation: 'At t=600, t=0 expires (`600 - 0 >= 500`), leaving only t=100,200? Wait: t=0 expires AND t=100 (`600 - 100 = 500`, not `< 500`!) also expires cleanly leaving 1 slot open!'
          },
          mcqs: [
            { q: 'Why MUST `NewLimiter(...)` return `*Limiter` instead of value `Limiter`?', opts: ['Shorter syntax', 'Structs embedding `sync.Mutex` must NEVER be copied by value after initialization', 'JSON fails', 'Go interface law'], ans: 1, exp: '`go vet` reports copying locks immediately.' },
            { q: 'What happens if `Allow` forgets `defer l.mu.Unlock()` before `return false` on the rejected branch?', opts: ['Unlocks automatically', 'Mutex stays locked permanently—next request deadlocks the entire API server!', 'Compile error', 'Drops map'], ans: 1, exp: 'Always pair `Lock()` immediately with `defer Unlock()`.' },
            { q: 'Why return HTTP `429 Too Many Requests` + `Retry-After` header cleanly when `Allow` returns `false`?', opts: ['Browser CSS', 'Standard RFC HTTP contract signaling well-behaved API clients to back off', 'Triggers CORS', 'Saves SQL'], ans: 1, exp: 'Standard HTTP semantics prevent angry retry storms.' },
            { q: 'Why evict empty keys `if len(kept) == 0 { delete(l.hits, k) }` periodically in production rate limiters?', opts: ['Faster sorting', 'Stops millions of expired unique IPs from filling Go heap memory over months', 'Avoids mutex', 'JSON rule'], ans: 1, exp: 'Stale map entry pruning bounds long-lived server memory.' },
            { q: 'When scaling this limiter horizontally across 10 stateless Go pods behind a load balancer, what changes?', opts: ['Nothing', 'Replace local map with shared Redis atomic Lua / sorted-set window or distributed token store!', 'Increase heap', 'Use RWMutex'], ans: 1, exp: 'Shared state requires a centralized store like Redis across replicas.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'go-proj-freq-budget',
      title: 'CLI Expense & Frequency Analyzer',
      difficulty: 'Beginner',
      overview: 'Aggregate structured expenses in integer cents with deterministic alphabetically sorted category outputs.',
      objectives: ['Use Go maps cleanly', 'Sort map keys before printing to eliminate randomized Go map order'],
      requiredConcepts: ['map[string]int', 'sort.Strings', 'Integer cents', 'fmt.Printf'],
      steps: [
        'Accumulate minor-unit integer cents per category key inside a map.',
        'Collect map keys into a pre-sized slice and sort with `sort.Strings`.',
        'Print cleanly zero-padded `$dollars.cents` summaries.'
      ],
      sourceCode: 'package main\nimport ("fmt"; "sort")\nfunc main() {\n    m := map[string]int{"food": 1250, "books": 2000}\n    var ks []string\n    for k := range m { ks = append(ks, k) }\n    sort.Strings(ks)\n    for _, k := range ks { fmt.Printf("%s=$%d.%02d\\n", k, m[k]/100, m[k]%100) }\n}',
      expectedResult: 'books=$20.00\nfood=$12.50',
      explanation: 'Demonstrates clean map initialization and deterministic CLI summaries.',
      extensions: ['Read CSV files streaming via `bufio.Scanner`.', 'Export summary as JSON via `encoding/json`.'],
      languageLabel: 'Go'
    },
    {
      id: 'go-proj-worker-pool',
      title: 'Bounded Concurrent Worker Pool',
      difficulty: 'Intermediate',
      overview: 'Build a fixed-size goroutine pool processing jobs over typed channels with clean shutdown via sync.WaitGroup.',
      objectives: ['Coordinate N workers cleanly without leaking goroutines', 'Enforce producer/coordinator close order'],
      requiredConcepts: ['Goroutines', 'Buffered channels', 'sync.WaitGroup', 'defer wg.Done()'],
      steps: [
        'Launch `W` goroutines reading `for job := range jobs`.',
        'Enqueue bounded tasks and close `jobs`.',
        'Await `wg.Wait()` before closing `results` and reducing outputs.'
      ],
      sourceCode: 'package main\nimport ("fmt"; "sync")\nfunc main() {\n    jobs, res := make(chan int, 3), make(chan int, 3)\n    var wg sync.WaitGroup\n    for w := 0; w < 2; w++ { wg.Add(1); go func() { defer wg.Done(); for j := range jobs { res <- j * j } }() }\n    for _, n := range []int{2, 3, 4} { jobs <- n }\n    close(jobs); wg.Wait(); close(res)\n    sum := 0; for v := range res { sum += v }\n    fmt.Println(sum)\n}',
      expectedResult: '29',
      explanation: 'Core concurrency pattern used across Go backend workers and scrapers.',
      extensions: ['Add `context.WithTimeout` cancellation inside `select`.', 'Add structured error collection via `errgroup`.'],
      languageLabel: 'Go'
    },
    {
      id: 'go-proj-ratelimit',
      title: 'Thread-Safe Sliding-Window Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Implement an HTTP-ready rate limiter protected by `sync.Mutex` with injected time testing and zero data races.',
      objectives: ['Synchronize concurrent map slices safely via *Limiter', 'Pass go test -race cleanly'],
      requiredConcepts: ['sync.Mutex', 'defer Unlock', 'Pointer receivers', 'Sliding window'],
      steps: [
        'Guard per-key timestamp slices behind `mu sync.Mutex`.',
        'Prune timestamps older than `windowMs` atomically on every check.',
        'Test burst rejection and post-window recovery cleanly without sleeps.'
      ],
      sourceCode: 'package main\nimport ("fmt"; "sync")\ntype Lim struct { mu sync.Mutex; h []int64 }\nfunc (l *Lim) Ok(now int64) bool { l.mu.Lock(); defer l.mu.Unlock(); var k []int64; for _, t := range l.h { if now-t < 500 { k = append(k, t) } }; if len(k) >= 2 { l.h = k; return false }; l.h = append(k, now); return true }\nfunc main() { l := &Lim{}; fmt.Println(l.Ok(0), l.Ok(100), l.Ok(200), l.Ok(600)) }',
      expectedResult: 'true true false true',
      explanation: 'Production synchronization pattern protecting APIs against abusive traffic spikes.',
      extensions: ['Expose HTTP middleware writing 429 JSON responses.', 'Back with Redis for multi-node pods.'],
      languageLabel: 'Go'
    }
  ]
};
