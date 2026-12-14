import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2PhpCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('PHP', 'simulated', [
    {
      id: 'php-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Modern PHP 8.3+ runtime & ecosystems, Composer/syntax, strict_types=1, variables/constants, data types & === strict checks, casting, I/O, operators (??, ?->), and UTF-8 strings.',
      topics: [
        {
          id: 'php-intro-uses',
          title: 'Introduction to Modern PHP 8.3+, JIT Engine & Web Backends',
          chapterTitle: 'Chapter 1: PHP 8 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Modern PHP 8.x vs legacy PHP 5 myths', 'Zend Engine + OPcache & JIT', 'Laravel, Symfony & WordPress ecosystems', 'declare(strict_types=1)'],
          shortSummary: 'Modern PHP 8.3+ is a fast, strictly typed, object-oriented web language powered by OPcache, Composer, Laravel, and Symfony.',
          whyImportant: 'Modern PHP 8+ has union types, enums, readonly properties, attributes, and `match`—bearing almost zero resemblance to loose un-typed 2005 PHP scripts!',
          realWorldUse: 'Laravel SaaS APIs, Symfony enterprise backends, high-traffic e-commerce platforms, and Composer CLIs.',
          explanation: [
            'PHP powers ~75% of server-rendered web sites while modern PHP 8.x delivers competitive performance via **OPcache** bytecode caching and static union/intersection typing.',
            'Enable **`declare(strict_types=1);`** at the top of modern `.php` files so silent type coercion (`"5"` passing for `int`) becomes an immediate `TypeError` caught during dev/testing!'
          ],
          howItWorks: 'PHP-FPM / FrankPHP executes requests rapidly from precompiled OPcache memory without cold VM restarts.',
          syntax: '<?php\ndeclare(strict_types=1);\necho "PHP 8.3 Ready\\n";',
          keyRules: ['Put `declare(strict_types=1);` at the top of every modern PHP file.', 'Omit closing `?>` at the end of pure-PHP files to prevent stray trailing whitespace breaking HTTP headers!', 'Always test against supported PHP 8.2 / 8.3+ runtimes.'],
          commonMistakes: ['Writing a closing `?>` followed by a blank space/newline on pure PHP class files (triggers `"Cannot modify header information - headers already sent"`!).', 'Omitting `strict_types=1` allowing sloppy silent string-to-int coercions.'],
          terminology: [
            { term: 'declare(strict_types=1)', definition: 'Per-file directive disabling silent scalar type coercions on function calls and returns.' },
            { term: 'OPcache', definition: 'Built-in shared-memory bytecode cache eliminating repeated PHP file reparsing across HTTP requests.' }
          ],
          code: '<?php\ndeclare(strict_types=1);\nfunction banner(string $name, int $ver): string {\n    return "$name $ver";\n}\necho banner("PHP", 8) . "\\n";',
          expectedOutput: 'PHP 8',
          lineByLine: [{ line: 'declare(strict_types=1);', explanation: 'Rejects accidental non-int strings cleanly at call sites.' }],
          exercise: {
            title: 'Strict-Typed Modern PHP Greeting',
            question: 'Write `greet(string $who): string` under `declare(strict_types=1);` returning `"Hello $who"`, and echo `greet("PHP 8.3") . "\\n"`.',
            requirements: ['Include <?php, declare(strict_types=1);, and typed signature'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction greet(string $who): string {\n    // Return greeting\n    return "";\n}\necho greet("PHP 8.3") . "\\n";',
            hint: 'return "Hello $who";',
            testCases: [{ input: '(none)', expectedOutput: 'Hello PHP 8.3' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction greet(string $who): string {\n    return "Hello $who";\n}\necho greet("PHP 8.3") . "\\n";',
            solutionExplanation: 'Strict scalar + return annotations verify exact types natively in PHP 8.'
          },
          mcqs: [
            { q: 'Why do PSR-12 guidelines omit the closing `?>` tag at the end of pure-PHP `.php` library files?', opts: ['Syntax error in PHP 8', 'Trailing whitespace after `?>` echoes into HTTP responses and breaks `header()` / cookies!', 'Slows OPcache', 'Blocks Composer'], ans: 1, exp: 'Keep files pure PHP cleanly without closing `?>`.' },
            { q: 'What effect does `declare(strict_types=1);` enforce on `function add(int $a)`?', opts: ['Makes PHP interpreted', 'Passing `"5"` string into `add("5")` throws immediate `TypeError` instead of silently coercing `"5"` to `5`!', 'Locks variables', 'Enables JIT'], ans: 1, exp: '`strict_types=1` applies cleanly per caller file.' },
            { q: 'Which shared-memory PHP extension caches compiled opcodes so requests never re-parse `.php` source files repeatedly?', opts: ['Redis', 'OPcache (built into core PHP!)', 'Composer', 'PDO'], ans: 1, exp: 'OPcache eliminates repeated disk parsing overhead cleanly.' },
            { q: 'What PHP 8.x runtime handles PSR-7 worker-mode servers eliminating per-request boot completely?', opts: ['CGI', 'FrankenPHP / Laravel Octane (Swoole/RoadRunner)', 'mod_php only', 'FastCGI 1.0'], ans: 1, exp: 'Long-running worker runtimes keep frameworks warm in RAM for sub-millisecond responses.' },
            { q: 'Are PHP `function` and method names case-sensitive or case-insensitive?!', opts: ['Strict case-sensitive', 'Variables (`$foo`) ARE case-sensitive, yet historically function/class names are case-insensitive—ALWAYS match exact casing per PSR-12!', 'Nothing case-sensitive', 'Only constants'], ans: 1, exp: 'Always match declared identifier casing consistently.' }
          ]
        },
        {
          id: 'php-composer-phpunit',
          title: 'Syntax, PSR-4 Autoloading, Composer Ecosystem & PHPUnit Verification',
          chapterTitle: 'Chapter 1: PHP 8 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Composer (`composer.json` & `composer.lock`)', 'PSR-4 namespace autoloading', 'PHPUnit assertions & edge-case tests', 'Static analysis (PHPStan / Psalm)'],
          shortSummary: 'Manage dependencies cleanly with Composer (`composer.lock`), organize namespaces using PSR-4 autoloading, and catch type bugs via PHPUnit & PHPStan.',
          whyImportant: 'Never manually chain `require_once` across 50 files—PSR-4 autoloading maps `App\\Auth\\Token` directly to `src/Auth/Token.php` automatically!',
          realWorldUse: 'Every modern Laravel/Symfony codebase, CI pipelines (`phpstan analyse && vendor/bin/phpunit`), and Packagist libraries.',
          explanation: [
            'Composer loads packages via single `require __DIR__ . "/vendor/autoload.php";` using PSR-4 namespace-to-directory mapping inside `composer.json`.',
            'Pair **PHPUnit** unit tests (`assertSame`, `expectException`) with **PHPStan** (`level: 8` static analyzer catching nullable/array bugs before runtime!).'
          ],
          howItWorks: 'Commit `composer.lock` in apps so production installs identical tested versions cleanly (`composer install --no-dev`).',
          syntax: '// composer.json autoload: { "psr-4": { "App\\\\": "src/" } }\n// Assert strictly with PHPUnit $this->assertSame(expected, actual);',
          keyRules: ['Commit `composer.lock` for deployed web applications (`composer install` reads lockfile; `composer update` bumps it).', 'Use `$this->assertSame()` (strict `===`) over `$this->assertEquals()` (loose `==`) in PHPUnit!', 'Run PHPStan / Psalm alongside PHPUnit in CI.'],
          commonMistakes: ['Running `composer update` directly on production servers instead of `composer install --no-dev --optimize-autoloader`!', 'Using `assertEquals(0, "abc")` passing falsely in old PHP loose semantics instead of strict `assertSame`!'],
          terminology: [{ term: 'PSR-4 Autoloading', definition: 'PHP standard mapping namespace prefixes (`App\\`) cleanly onto filesystem directories (`src/`).' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction slug(string $s): string { return strtolower(trim(str_replace(" ", "-", $s))); }\nif (slug("Code Pulse") !== "code-pulse") { throw new RuntimeException("fail"); }\necho "PHPUNIT_READY:" . slug("PHP Eight") . "\\n";',
          expectedOutput: 'PHPUNIT_READY:php-eight',
          lineByLine: [{ line: 'slug("Code Pulse") !== "code-pulse"', explanation: 'Verifies strict `!==` identity equivalence matching PHPUnit `assertSame`.' }],
          exercise: {
            title: 'Strict-Assertion Normalized Title Verifier',
            question: 'Write `clampScore(int $n): int` clamping `0..100` (`max(0, min(100, $n))`), assert strict `!==` on `-5 => 0` and `140 => 100`, and echo `"PASS:" . clampScore(88)`.',
            requirements: ['Use strict !== assertion check and max(0, min(100, $n))'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction clampScore(int $n): int {\n    // Clamp 0..100 cleanly\n    return $n;\n}\nif (clampScore(-5) !== 0 || clampScore(140) !== 100) { exit(1); }\necho "PASS:" . clampScore(88) . "\\n";',
            hint: 'return max(0, min(100, $n));',
            testCases: [{ input: '(none)', expectedOutput: 'PASS:88' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction clampScore(int $n): int {\n    return max(0, min(100, $n));\n}\nif (clampScore(-5) !== 0 || clampScore(140) !== 100) { exit(1); }\necho "PASS:" . clampScore(88) . "\\n";',
            solutionExplanation: 'Strict `!==` comparisons catch subtle string vs int mismatches that loose `!=` hides.'
          },
          mcqs: [
            { q: 'Why prefer PHPUnit’s `$this->assertSame($exp, $act)` over `$this->assertEquals(...)`?', opts: ['Shorter word', '`assertSame` checks strict `===` (catching `"10"` vs `10` or `0` vs `"abc"`!), while `assertEquals` uses loose `==`', 'Faster only', 'Async support'], ans: 1, exp: 'Strict assertions prevent false-green tests cleanly.' },
            { q: 'Which command installs exact locked packages on a production deploy server safely?', opts: ['composer update', 'composer install --no-dev --optimize-autoloader', 'composer require', 'composer dump'], ans: 1, exp: '`composer install` honors `composer.lock` deterministically.' },
            { q: 'What file path maps cleanly for class `App\\Billing\\Invoice` under `"psr-4": { "App\\\\": "src/" }`?', opts: ['src/App/Billing/Invoice.php', 'src/Billing/Invoice.php', 'vendor/Invoice.php', 'app/invoice.php'], ans: 1, exp: 'Prefix `App\\` maps straight to `src/` leaving `Billing/Invoice.php`.' },
            { q: 'Which PHP static analyzer catches null dereferences and undefined keys across codebases without running code?', opts: ['OPcache', 'PHPStan / Psalm', 'Xdebug only', 'PECL'], ans: 1, exp: 'PHPStan brings static compiler-level safety to PHP 8 CI pipelines.' },
            { q: 'Why NEVER expose `vendor/` or `.env` files inside the web server’s public `public/` document root?', opts: ['Slows routing', 'Prevents visitors downloading database passwords in `.env` or probing raw library scripts via HTTP!', 'PHP error', 'UTF-8 issue'], ans: 1, exp: 'Point Nginx/Apache document root strictly at `public/` containing `index.php` only.' }
          ]
        },
        {
          id: 'php-variables-constants',
          title: 'Variables (`$`), Constants (`const` vs `define`), Scope & References',
          chapterTitle: 'Chapter 1: PHP 8 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['$var assignment vs pass-by-value', 'Function scope (needs `use` in closures!)', 'const UPPER_CASE vs define()', 'Avoid `global` keyword'],
          shortSummary: 'Understand PHP’s function variable isolation (`$x` is strictly local unless passed or imported via closure `use`), and choose compile-time `const` cleanly.',
          whyImportant: 'Unlike JS/Python, PHP functions do NOT automatically see outer variables—AND closures (`function () use ($x)`) explicitly declare captured variables (while arrow `fn($y) => $y + $x` auto-captures by value!).',
          realWorldUse: 'Clean stateless helper functions, arrow callbacks `fn($u) => $u->id`, and module constants.',
          explanation: [
            'Variables start with **`$`** (`$count = 0`). Functions in PHP NEVER read outer scope implicitly (`global` is an anti-pattern—pass arguments explicitly!).',
            'Anonymous closures use **`use ($tax)`** (`$fn = function ($p) use ($tax) { ... }`), while PHP 7.4+ concise arrow functions **`fn($p) => $p + $tax`** capture outer variables automatically by value!'
          ],
          howItWorks: 'Always check existence with `isset($var)` or `$var ?? default` rather than ignoring Undefined variable warnings (promoted in PHP 8!).',
          syntax: 'const MAX_LIMIT = 50;\n$fn = fn(int $x): int => $x + MAX_LIMIT;',
          keyRules: ['Avoid `global $db;` completely—inject dependencies as explicit parameters.', 'Use `const NAME = ...;` inside classes/namespaces; reserve `define()` only for conditional top-level setup.', 'Prefer `fn($x) => ...` short arrows when capturing read-only outer values cleanly.'],
          commonMistakes: ['Reading an undefined variable inside a function (`Warning: Undefined variable $x`!).', 'Trying to mutate an outer variable inside `fn($x) => $outer++` (arrow functions capture strictly BY VALUE!).'],
          terminology: [{ term: 'Arrow Function (fn =>)', definition: 'PHP 7.4+ single-expression closure auto-capturing outer bindings by value.' }],
          code: '<?php\ndeclare(strict_types=1);\nconst BONUS = 5;\n$offset = 10;\n$calc = fn(int $n): int => $n + $offset + BONUS;\necho $calc(3) . "\\n";',
          expectedOutput: '18',
          lineByLine: [{ line: 'fn(int $n): int => $n + $offset + BONUS;', explanation: 'Auto-captures `$offset` cleanly by value alongside constant `BONUS`.' }],
          exercise: {
            title: 'Arrow Auto-Capture vs Explicit Closure Scope',
            question: 'Declare `const TAX = 2`, `let` `$fee = 3`, arrow `$total = fn(int $p): int => $p + $fee + TAX`, mutate `$fee = 99` afterward, and verify `$total(10)` still prints `"15"` (value capture!).',
            requirements: ['Use const and PHP arrow fn() capturing $fee by value'],
            starterCode: '<?php\ndeclare(strict_types=1);\nconst TAX = 2;\n$fee = 3;\n// Define arrow $total, reassign $fee = 99, echo $total(10)\n',
            hint: '$total = fn(int $p): int => $p + $fee + TAX; $fee = 99; echo $total(10) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nconst TAX = 2;\n$fee = 3;\n$total = fn(int $p): int => $p + $fee + TAX;\n$fee = 99;\necho $total(10) . "\\n";',
            solutionExplanation: 'Value capture snapshots `$fee = 3` cleanly when `fn()` is evaluated.'
          },
          mcqs: [
            { q: 'Why does `function addTax($p) { return $p + $tax; }` warn `Undefined variable $tax` even if `$tax = 5` sits right above it?', opts: ['Missing const', 'PHP functions do NOT inherit outer global/script variables implicitly—pass `$tax` as an argument!', 'Missing $this', 'Needs strict_types=0'], ans: 1, exp: 'Explicit parameter passing avoids hidden global dependencies.' },
            { q: 'How does `$fn = fn($x) => $x + $k` capture `$k` compared to `function ($x) use (&$k)`?', opts: ['Identical', 'Arrow `fn` captures `$k` automatically by VALUE (immutable inside closure); `use (&$k)` shares mutable reference!', 'Arrows mutate outer vars', 'Arrows cannot read $k'], ans: 1, exp: 'Value capture prevents accidental closure state bugs cleanly.' },
            { q: 'Which constant keyword works INSIDE class definitions (`class Cfg { ... }`)?', opts: ['define()', 'const (`public const MAX = 100;`, or `public final const` in PHP 8.1!)', 'static val', 'readonly static'], ans: 1, exp: '`const` defines class and namespace constants cleanly at compile time.' },
            { q: 'In PHP 8+, how severe is accessing an uninitialized `$missingVar` variable?', opts: ['Silent null', 'Promoted to an explicit Warning (`Undefined variable`), and frameworks convert warnings cleanly into ErrorExceptions!', 'Fatal parse error', 'Ignored'], ans: 1, exp: 'Initialize every variable explicitly cleanly before reading.' },
            { q: 'Wait—when `$a = [1, 2]; $b = $a; $b[] = 3;` runs in PHP, what is `count($a)`?!', opts: ['3 (arrays are references!)', '2 (PHP arrays use Copy-on-Write VALUE semantics, NOT reference semantics!)', 'Fatal error', '0'], ans: 1, exp: 'PHP arrays behave as value types unless explicitly passed via `&$arr`!' }
          ]
        },
        {
          id: 'php-types-strict-comparison',
          title: 'Data Types, Type Casting & PHP 8 Strict Comparison (`===` vs `==`)',
          chapterTitle: 'Chapter 1: PHP 8 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['int, float, bool, string, array, object, null', 'PHP 8 fix to `0 == "abc"` trap!', 'Always use === / !==', 'Safe filter_var & (int) casting'],
          shortSummary: 'Eliminate type-juggling security vulnerabilities completely by ALWAYS using strict **`===`** / **`!==`** and explicit type checks.',
          whyImportant: 'Classic pre-PHP-8 security flaw: `0 == "secret_password"` used to evaluate **`true`**!! Even with PHP 8 fixing non-numeric string comparison (`false`), `0 == "0"` and `"1e2" == "100"` STILL coerce under `==`!',
          realWorldUse: 'Authentication token comparisons (`hash_equals`), strict API validators, and `in_array($x, $list, strict: true)`.',
          explanation: [
            'Golden rule in PHP: **NEVER use `==` or `!=`—ALWAYS use `===` and `!==`!** And when calling **`in_array($val, $arr, true)`**, ALWAYS pass **`true`** as the 3rd strict argument!',
            'Notice PHP 8.0 fixed `0 == "abc"` (`false` now, vs `true` in PHP 7!), yet `==` still turns `"100" == "1e2"` into float equality `true` unless `===` is used.'
          ],
          howItWorks: '`hash_equals($known, $user)` prevents timing side-channel leaks when checking HMAC signatures or API tokens.',
          syntax: '$ok = ($role === "admin");\n$found = in_array($id, $validIds, true);',
          keyRules: ['Use strict `===` and `!==` everywhere.', 'ALWAYS pass 3rd argument `true` to `in_array($needle, $haystack, true)` and `array_search(..., true)`.', 'Compare security tokens strictly with `hash_equals($a, $b)`.'],
          commonMistakes: ['Calling `in_array(0, ["admin", "user"])` WITHOUT `true` (`0 == "admin"` in PHP 7, or `"" == 0` traps!).', 'Checking `if (strpos($str, "go"))` instead of `str_contains($str, "go")` (PHP 8.0) (`strpos` returning `0` index evaluates falsy!).'],
          terminology: [{ term: 'Type Juggling', definition: 'Implicit PHP conversion across strings/numbers/booleans during loose `==` comparisons (avoided via `===`).' }],
          code: '<?php\ndeclare(strict_types=1);\n$n = (int) "42px";\n$strict = in_array("1", [1, 2], true);\nvar_export([$n, $strict]);\necho "\\n";',
          expectedOutput: 'array (\n  0 => 42,\n  1 => false,\n)',
          lineByLine: [{ line: 'in_array("1", [1, 2], true)', explanation: 'Strict 3rd parameter `true` prevents `"1"` string falsely matching int `1`.' }],
          exercise: {
            title: 'Strict Comparison & filter_var Int Parser',
            question: 'Validate integer `"42"` cleanly using `filter_var($raw, FILTER_VALIDATE_INT)` (returns `42` or `false` on `"42px"`!), check `is_int(...)`, and echo `"42 valid"`.',
            requirements: ['Use filter_var FILTER_VALIDATE_INT rather than truncating (int) "42px" cast'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$raw = "42";\n$parsed = filter_var($raw, FILTER_VALIDATE_INT);\n// Print "$parsed valid" when $parsed !== false else "invalid"\n',
            hint: 'echo ($parsed !== false ? "$parsed valid" : "invalid") . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '42 valid' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$raw = "42";\n$parsed = filter_var($raw, FILTER_VALIDATE_INT);\necho ($parsed !== false ? "$parsed valid" : "invalid") . "\\n";',
            solutionExplanation: '`filter_var(..., FILTER_VALIDATE_INT)` rejects `"42px"` cleanly (unlike `(int)"42px" === 42`!) and check `!== false` preserves valid `0`!'
          },
          mcqs: [
            { q: 'Why does `if (filter_var("0", FILTER_VALIDATE_INT))` introduce a zero-value bug unless written `!== false`?', opts: ['Throws TypeError', '`0` is falsy in PHP so `if (0)` fails, treating valid input `"0"` identically to `false` failure!', 'Returns "0"', 'PHP 8 removed filter_var'], ans: 1, exp: 'Compare `!== false` whenever `0` is a valid parsed return value!' },
            { q: 'What bug hits `in_array("admin", [0, 1])` or `in_array(1, ["1px", "2"])` if you omit the 3rd `true` strict flag?', opts: ['Syntax error', 'Loose `==` checks allow unintended type coercions—ALWAYS pass `true`: `in_array($v, $list, true)`!', 'Sorts array', 'Fails strict_types'], ans: 1, exp: 'Strict mode inside `in_array` checks `===` accurately.' },
            { q: 'Why does `(int) "42abc"` silently return `42` instead of rejecting invalid `"abc"` suffixes?', opts: ['Filter bug', 'PHP explicit cast `(int)` parses leading digits—use `filter_var($s, FILTER_VALIDATE_INT)` for real validation!', 'Strict types stops it', 'Throws TypeError'], ans: 1, exp: '`filter_var` verifies the entire string is a clean integer.' },
            { q: 'What PHP 8.0+ function cleanly fixes the classic `if (strpos($s, "php") == false)` zero-index trap?', opts: ['str_has()', 'str_contains($s, "php") (plus `str_starts_with` / `str_ends_with`!)', 'str_match()', 'mb_has()'], ans: 1, exp: '`str_contains` returns clean `bool` `true`/`false` instead of `0 | false`!' },
            { q: 'Which function compares API HMAC/CSRF signatures securely against timing side-channel leaks?', opts: ['===', 'hash_equals($expected, $actual)', 'strcmp()', 'md5() == md5()'], ans: 1, exp: '`hash_equals` runs in constant time cleanly.' }
          ]
        },
        {
          id: 'php-io-operators-strings',
          title: 'I/O, Null-Safe Operators (`??`, `?->`), String Interpolation & UTF-8 (`mb_*`)',
          chapterTitle: 'Chapter 1: PHP 8 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Null coalescing ?? & ??=', 'PHP 8.0 Nullsafe `?->` operator', 'Nowdoc / Heredoc & `"hi {$user->name}"`', 'Multibyte UTF-8 `mb_strlen` vs `strlen`'],
          shortSummary: 'Chain nullable calls safely with PHP 8 `?->` and `??`, avoid string-index traps, and measure UTF-8 text accurately via `mb_strlen`.',
          whyImportant: '`strlen("🚀")` returns **`4`** bytes in PHP whereas **`mb_strlen("🚀")`** returns **`1`** Unicode character—and `+` adds numbers while **`.`** concatenates strings!',
          realWorldUse: 'Safe nullable object access (`$user?->profile?->city ?? "NA"`), UTF-8 form counters (`mb_strlen`), and template HTML escaping (`htmlspecialchars`).',
          explanation: [
            'Critical PHP operator syntax: **`.`** concatenates strings (`"a" . "b"`), NOT `+` (`"1" + "2" === 3` integer math!!).',
            'PHP 8.0 added the **Nullsafe operator `?->`** (`$user?->address?->city ?? "Unknown"`) cleanly avoiding fatal null-method crashes, and PHP 8.0 added `str_contains`, `str_starts_with`, and `str_ends_with` natively!'
          ],
          howItWorks: 'Always pass `ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8"` (default in PHP 8.1+!) to `htmlspecialchars` when rendering untrusted user text inside HTML.',
          syntax: '$city = $user?->address?->city ?? "NA";\n$len = mb_strlen($text, "UTF-8");',
          keyRules: ['Use `.` for string concatenation (`"x" . "y"`), reserving `+` for numeric addition.', 'Use `mb_*` string functions (`mb_strlen`, `mb_strtolower`, `mb_substr`) on user UTF-8 text.', 'Always escape untrusted text with `htmlspecialchars()` before outputting HTML.'],
          commonMistakes: ['Writing `"Hello " + $name` (`TypeError: Unsupported operand types: string + string` in PHP 8!).', 'Using `substr($utf8, 0, 5)` cutting multi-byte accents/emojis in half (`mb_substr` prevents mojibake!).'],
          terminology: [{ term: 'Nullsafe Operator (?->)', definition: 'PHP 8.0 operator short-circuiting property/method calls cleanly to `null` when left operand is `null`.' }],
          code: '<?php\ndeclare(strict_types=1);\n$cfg = ["host" => null];\n$host = $cfg["host"] ?? "localhost";\n$ok = str_starts_with("v2_api", "v2_");\necho $host . " " . ($ok ? "true" : "false") . "\\n";',
          expectedOutput: 'localhost true',
          lineByLine: [{ line: '$cfg["host"] ?? "localhost"', explanation: 'Returns safe default without Undefined Array Key warnings when key is missing OR `null`!' }],
          exercise: {
            title: 'Nullsafe Fallback & PHP 8 Prefix Check',
            question: 'Use `??` on `["port" => 0]` (verifying `0` stays `0`!) and `str_contains("php-8.3", "8.3")`, printing `"0 true"`.',
            requirements: ['Use null coalescing ?? preserving 0 and PHP 8 str_contains'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$cfg = ["port" => 0];\n// Read port via ?? 8080 and check str_contains("php-8.3", "8.3")\n',
            hint: '$p = $cfg["port"] ?? 8080; $ok = str_contains("php-8.3", "8.3") ? "true" : "false"; echo "$p $ok\\n";',
            testCases: [{ input: '(none)', expectedOutput: '0 true' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$cfg = ["port" => 0];\n$p = $cfg["port"] ?? 8080;\n$ok = str_contains("php-8.3", "8.3") ? "true" : "false";\necho "$p $ok\\n";',
            solutionExplanation: '`??` triggers ONLY on missing keys or `null`, preserving valid `0` accurately.'
          },
          mcqs: [
            { q: 'What happens if `"Hi " + "PHP"` executes in PHP 8?', opts: ['"Hi PHP"', 'Throws `TypeError: Unsupported operand types: string + string`—use `.` (`"Hi " . "PHP"`)!', '"0"', '"Hi"'], ans: 1, exp: 'PHP uses dot `.` for string concatenation and `+` strictly for math/array-key union.' },
            { q: 'Why does `strlen("🚀")` return `4` while `mb_strlen("🚀", "UTF-8")` returns `1`?', opts: ['PHP 7 bug', '`strlen()` counts raw bytes, whereas `mb_strlen()` counts actual multi-byte Unicode characters!', 'Spaces included', 'Null byte'], ans: 1, exp: 'Use `mb_*` helpers on user-facing text!' },
            { q: 'Does `$arr["missing"] ?? "default"` emit a `Warning: Undefined array key` in PHP 8?', opts: ['Yes, warns first', 'No—`??` checks key existence safely like `isset()` with ZERO warning!', 'Throws exception', 'Only strict_types'], ans: 1, exp: '`??` is the cleanest null/missing-key guard in PHP.' },
            { q: 'When `$x = 0;`, what does `$x ?: 10` (short Elvis) return vs `$x ?? 10` (null coalescing)?', opts: ['Both return 0', 'Elvis `?:` treats `0` as falsy returning `10`; null coalescing `??` preserves `0` cleanly!', 'Both return 10', 'Throws error'], ans: 1, exp: 'Prefer `??` over `?:` whenever `0`, `false`, or `""` are valid values.' },
            { q: 'Why write `"Item: {$user->name}"` with curly braces inside double-quoted strings?', opts: ['Required for simple $x', 'Curly syntax `{...}` clearly delimits property/array expressions and prevents `$names` ambiguity!', 'Escapes HTML', 'Slower'], ans: 1, exp: 'Complex object/array interpolation always requires `{...}` inside `"..."`.' }
          ]
        },
        {
          id: 'php-hello',
          title: 'Conditionals, Strict `match` (PHP 8.0) & Guard Clauses',
          chapterTitle: 'Chapter 2: Control Flow & Functional PHP',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['if / elseif / else & guard clauses', 'PHP 8.0 `match` expression (`===` strict!)', 'No implicit fallthrough in match', 'UnhandledMatchError safety'],
          shortSummary: 'Replace error-prone loose `switch` statements with PHP 8.0’s strict `match` expression (`===`), clean comma arms, and early-return guards.',
          whyImportant: 'Classic `switch` uses loose `==` AND falls through unless `break;` is typed—PHP 8.0 **`match ($code)` uses strict `===`**, returns a value directly, and NEVER falls through!',
          realWorldUse: 'HTTP status mapping, discount rule dispatch, and enum state matching.',
          explanation: [
            'Introduced in PHP 8.0, **`match ($x) { 200, 201 => "ok", 404 => "missing", default => "err" }`** evaluates strictly (`===`), groups comma arms cleanly, requires NO `break`, and returns its result as an expression!',
            'Wait: if no arm matches and `default =>` is omitted, `match` fails loudly throwing **`UnhandledMatchError`** instead of silently continuing!'
          ],
          howItWorks: 'Keep guard clauses (`if (!$valid) { return ...; }`) flat at function entry.',
          syntax: '$label = match ($status) {\n    200, 201 => "ok",\n    404 => "missing",\n    default => "err",\n};',
          keyRules: ['Prefer PHP 8 `match` over `switch` for single-expression value mappings.', 'Always note `match` uses strict `===` (unlike `switch` loose `==`!).', 'Include `default =>` unless matching an exhaustive closed enum set.'],
          commonMistakes: ['Writing `match ("200") { 200 => "ok" }` expecting string `"200"` to match integer `200` (`match` compares strictly via `===` -> throws `UnhandledMatchError`!).', 'Forgetting the trailing semicolon `;` after `$res = match (...) { ... };` assignment!'],
          terminology: [{ term: 'PHP 8 match Expression', definition: 'Strict-comparison (`===`), non-fallthrough conditional expression returning a matched arm value.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction tier(int $code): string {\n    return match ($code) {\n        200, 201 => "ok",\n        404 => "missing",\n        default => "err",\n    };\n}\necho tier(201) . " " . tier(500) . "\\n";',
          expectedOutput: 'ok err',
          lineByLine: [{ line: '200, 201 => "ok",', explanation: 'Multiple comma-separated strict keys map to one clean expression.' }],
          exercise: {
            title: 'PHP 8 Strict match Expression Router',
            question: 'Write `roleLevel(string $r): int` using `match ($r)` returning `"admin" => 10`, `"mod", "editor" => 5`, `default => 1`, and print `"10 5 1"` for `"admin"`, `"editor"`, `"guest"`.',
            requirements: ['Use PHP 8.0 match expression cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction roleLevel(string $r): int {\n    // Return match($r) { ... };\n    return 0;\n}\necho roleLevel("admin") . " " . roleLevel("editor") . " " . roleLevel("guest") . "\\n";',
            hint: 'return match ($r) { "admin" => 10, "mod", "editor" => 5, default => 1 };',
            testCases: [{ input: '(none)', expectedOutput: '10 5 1' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction roleLevel(string $r): int {\n    return match ($r) {\n        "admin" => 10,\n        "mod", "editor" => 5,\n        default => 1,\n    };\n}\necho roleLevel("admin") . " " . roleLevel("editor") . " " . roleLevel("guest") . "\\n";',
            solutionExplanation: '`match` handles grouped cases cleanly without `break` clutter and requires a terminating `;`.'
          },
          mcqs: [
            { q: 'What crucial difference makes PHP 8 `match ("0") { 0 => "zero", default => "str" }` choose `"str"` unlike `switch ("0")`?', opts: ['No difference', '`match` uses STRICT comparison (`===`) whereas `switch` uses LOOSE comparison (`==`)!', 'match swaps strings', 'switch throws'], ans: 1, exp: 'Strict equality inside `match` eliminates sneaky `"0" == 0` type-juggling bugs.' },
            { q: 'What happens if NO arm in `match ($v)` matches and `default => ...` is omitted?', opts: ['Evaluates null quietly', 'Throws `UnhandledMatchError` loudly!', 'Returns false', 'Skips assignment'], ans: 1, exp: 'Fail-fast error prevents unnoticed missing state cases.' },
            { q: 'Why does `switch ($x)` inside a `foreach ($list as $v)` cause a common `continue` bug in PHP?!', opts: ['No continue keyword', 'In PHP, `continue;` inside a `switch` acts identically to `break;` exiting ONLY the `switch`, NOT the outer `foreach`—use `continue 2;`!', 'Throws syntax error', 'Reverses loop'], ans: 1, exp: 'PHP emits a deprecation/warning cleanly flagging bare `continue;` inside `switch`!' },
            { q: 'Why prefer `elseif` without space in PSR-12?', opts: ['Space fails in PHP', 'PSR-12 standardizes single keyword `elseif` cleanly (consistent across braced and colon blocks)', 'Faster OPcache', 'Strict types'], ans: 1, exp: '`elseif` conforms cleanly to PSR-12.' },
            { q: 'Can `match (true) { $score >= 90 => "A", $score >= 75 => "B", default => "C" }` check boolean conditions cleanly?', opts: ['No, scalars only', 'Yes—`match (true)` evaluates arm conditions sequentially like Kotlin `when { }`!', 'PHP 9 only', 'Throws Error'], ans: 1, exp: '`match (true)` expresses clean range thresholds cleanly!' }
          ]
        },
        {
          id: 'php-loops-functions',
          title: 'Loops (`for`, `foreach`, `while`) & Functions (Named Args, Reference `&` Trap)',
          chapterTitle: 'Chapter 2: Control Flow & Functional PHP',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['foreach ($arr as $k => $v)', 'foreach &$val reference `unset($val)` trap!', 'PHP 8.0 Named Arguments', 'Variadic ...$args'],
          shortSummary: 'Iterate arrays cleanly with `foreach`, pass expressive PHP 8.0 Named Arguments, and avoid the notorious lingering `foreach (&$val)` reference bug.',
          whyImportant: 'After **`foreach ($nums as &$v) { ... }`** finishes, **`$v` STILL aliases the LAST element `$nums[last]`**—reusing `foreach ($nums as $v)` below overwrites the last array item silently unless `unset($v)` runs immediately!!',
          realWorldUse: 'In-place array processing (`array_map` beats `foreach &$v`!), expressive API calls with named params, and multi-level `break 2`.',
          explanation: [
            'Classic PHP pitfall: if you iterate by reference (`foreach ($items as &$x)`), `$x` remains bound to `$items[last]` AFTER the loop ends! Always call **`unset($x)`** immediately—or better yet, use pure **`array_map(...)`**!',
            'PHP 8.0 added **Named Arguments** (`setCookie(name: "sid", httponly: true)`) plus variadic splat `sum(...$nums)`!'
          ],
          howItWorks: 'Always verify progress invariants inside `while` loops and check loop count preconditions (`count($arr)` saved outside old `for` headers).',
          syntax: 'foreach ($rows as $key => $val) { ... }\n$out = array_map(fn(int $x): int => $x * 2, $nums);',
          keyRules: ['Prefer pure `array_map` over `foreach (&$v)`—if you ever use `&$v`, ALWAYS call `unset($v)` immediately after the closing `}`!', 'Use PHP 8 Named Arguments (`httponly: true, secure: true`) for boolean flags.', 'Precompute or use `foreach` rather than calling `count($arr)` inside every `for` iteration condition.'],
          commonMistakes: ['Writing `foreach ($a as &$x) {} foreach ($a as $x) {}` and silently corrupting `$a[last]`!', 'Omitting named argument order mismatches (`setFlags(false, true, true)`).'],
          terminology: [{ term: 'Lingering foreach Reference Trap', definition: 'After `foreach ($arr as &$v)`, `$v` stays aliased to the final element unless `unset($v)` clears the reference.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction connect(string $host, int $port = 5432, bool $tls = true): string {\n    return "$host:$port:" . ($tls ? "tls" : "plain");\n}\necho connect(host: "db.prod", tls: false) . "\\n";',
          expectedOutput: 'db.prod:5432:plain',
          lineByLine: [{ line: 'connect(host: "db.prod", tls: false)', explanation: 'Skips middle default `$port` cleanly using PHP 8 named arguments.' }],
          exercise: {
            title: 'Named Arguments & Safe Reference Unset',
            question: 'Double `[2, 4, 6]` cleanly with `array_map(fn(int $x): int => $x * 2, ...)` AND test `scale(num: 5, factor: 3)` returning `15`, printing `"4,8,12 15"`.',
            requirements: ['Use arrow array_map (avoiding &$v traps) and PHP 8 named arguments'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction scale(int $num, int $factor = 2): int { return $num * $factor; }\n$nums = [2, 4, 6];\n// Map doubled array, join with ",", and call scale(factor: 3, num: 5)\n',
            hint: '$doubled = array_map(fn(int $x): int => $x * 2, $nums); echo implode(",", $doubled) . " " . scale(factor: 3, num: 5) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '4,8,12 15' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction scale(int $num, int $factor = 2): int { return $num * $factor; }\n$nums = [2, 4, 6];\n$doubled = array_map(fn(int $x): int => $x * 2, $nums);\necho implode(",", $doubled) . " " . scale(factor: 3, num: 5) . "\\n";',
            solutionExplanation: 'Pure `array_map` avoids reference-alias corruption completely while named args clarify argument intent.'
          },
          mcqs: [
            { q: 'What bug hits `foreach ($a as &$x) { $x++; } foreach ($a as $x) { }` if `unset($x)` was forgotten after loop 1?!', opts: ['Syntax error', 'Loop 2 overwrites `$a[last]` repeatedly on every step because `$x` STILL references the last element of `$a`!', 'Doubles array', 'Memory leak'], ans: 1, exp: 'Prefer `array_map` cleanly, or call `unset($x)` right after any `&` reference loop.' },
            { q: 'Which PHP version introduced Named Arguments (`fn(port: 8080, tls: true)`)?', opts: ['PHP 5.6', 'PHP 7.4', 'PHP 8.0', 'PHP 8.3'], ans: 2, exp: 'PHP 8.0 added clean named parameter passing.' },
            { q: 'How do you exit TWO nested `foreach` loops simultaneously in PHP?', opts: ['Labels only', '`break 2;` exits two enclosing loop levels cleanly', 'goto end;', 'continue 2'], ans: 1, exp: '`break N` jumps cleanly out of `N` nested loop/switch blocks.' },
            { q: 'How do you unpack an array `[10, 20]` cleanly into `add(int $a, int $b)`?', opts: ['add(unpack($arr))', 'add(...$arr) (argument unpacking splat `...`)', 'add(*$arr)', 'call_user_func only'], ans: 1, exp: 'PHP supports `...` splat both in calls and variadic parameters.' },
            { q: 'Why prefer `array_map` over `foreach` accumulating into a new array whenever transforming lists 1-to-1?', opts: ['Slower CPU', 'Eliminates mutable accumulator setup cleanly and communicates pure 1-to-1 projection intent', 'Skips type hints', 'Mutates in place'], ans: 1, exp: 'Clean functional array helpers express transforms clearly.' }
          ]
        },
        {
          id: 'php-functions-scope-closures',
          title: 'Functions, Arrow Closures (`fn`), `use ($var)` Capture & Union Return Types',
          chapterTitle: 'Chapter 2: Control Flow & Functional PHP',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Explicit union & nullable returns (?string / int|string)', 'Classic Closure() use ($x) vs fn() auto-capture', 'First-class callable syntax (strlen(...))', 'never return type (PHP 8.1)'],
          shortSummary: 'Write self-documenting PHP 8 functions using union types, arrow closure auto-capture (`fn`), and PHP 8.1 first-class callables (`strlen(...)`).',
          whyImportant: 'Classic `function () { ... }` closures CANNOT read outer variables unless passed in `use ($var)`—while concise `fn ($x) => ...` arrows capture outer variables automatically by value!',
          realWorldUse: 'Laravel collection callbacks, middleware pipelines, and array transforms.',
          explanation: [
            '**`fn($x) => ...`** is single-expression and captures outer locals by value automatically; multi-line **`function ($x) use ($outer) { ... }`** requires explicit `use (...)` lists.',
            'Since PHP 8.1, replace string callbacks like `"strlen"` or `[$obj, "save"]` cleanly with **first-class callable syntax**: **`strlen(...)`** and **`$obj->save(...)`** — refactoring tools and IDEs track them statically!'
          ],
          howItWorks: '`use (&$acc)` captures by reference for accumulators when closures need to mutate outer counters.',
          syntax: '$scale = 3;\n$fn = fn(int $n): int => $n * $scale;\n$lens = array_map(strlen(...), ["hi", "php"]);',
          keyRules: ['Use `fn(...) =>` for short 1-expression transformations cleanly.', 'Prefer PHP 8.1 `fnName(...)` over fragile string function names `"fnName"`.', 'Annotate functions that always throw or `exit` cleanly with `: never`.'],
          commonMistakes: ['Writing `$fn = function ($n) { return $n * $scale; }` forgetting `use ($scale)` (`Undefined variable $scale`)!', 'Expecting `fn()` to mutate outer `$count++` (auto-capture is strictly by-value!).'],
          terminology: [
            { term: 'First-Class Callable', definition: 'PHP 8.1 `foo(...)` syntax creating a Closure referencing a function or method safely without string names.' },
            { term: 'Union / Never Type', definition: 'Type declarations permitting multiple valid types (`int|false`) or signaling execution never returns normally (`never`).' }
          ],
          code: '<?php\ndeclare(strict_types=1);\n$factor = 10;\n$mul = fn(int $x): int => $x * $factor;\n$lens = array_map(strlen(...), ["go", "php8"]);\necho $mul(4) . " " . implode(",", $lens) . "\\n";',
          expectedOutput: '40 2,4',
          lineByLine: [{ line: 'array_map(strlen(...), ...)', explanation: 'Type-safe PHP 8.1 first-class callable avoids string callback refactoring bugs.' }],
          exercise: {
            title: 'Arrow Closure Multiplier + First-Class Callable',
            question: 'Define `$tax = 2` and arrow `$addTax = fn(int $p): int => $p + $tax`, map `strtolower(...)` over `["API", "DB"]`, and echo `$addTax(8) . ":" . implode(",", $lower)`.',
            requirements: ['Use fn() arrow capture and strtolower(...) first-class callable'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$tax = 2;\n$addTax = fn(int $p): int => $p;\n$lower = ["API", "DB"];\necho $addTax(8) . ":" . implode(",", $lower) . "\\n";',
            hint: '$addTax = fn(int $p): int => $p + $tax; $lower = array_map(strtolower(...), ["API", "DB"]);',
            testCases: [{ input: '(none)', expectedOutput: '10:api,db' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$tax = 2;\n$addTax = fn(int $p): int => $p + $tax;\n$lower = array_map(strtolower(...), ["API", "DB"]);\necho $addTax(8) . ":" . implode(",", $lower) . "\\n";',
            solutionExplanation: '`fn()` captures `$tax` automatically by value cleanly.'
          },
          mcqs: [
            { q: 'Why does `$a = 1; $f = fn() => $a++; $f(); echo $a;` STILL print `1`?!', opts: ['Syntax bug', 'Arrow `fn()` captures outer variables strictly by VALUE so `$a++` only modifies a local copy!', 'Needs strict_types', 'OPcache bug'], ans: 1, exp: 'Use `function () use (&$a)` whenever outer state must mutate.' },
            { q: 'Which modern PHP 8.1 feature cleanly replaces `"strlen"` inside `array_map("strlen", $arr)`?', opts: ['&strlen', 'strlen(...)', 'fn::strlen', '@strlen'], ans: 1, exp: '`strlen(...)` is IDE-refactorable and checked statically by PHPStan.' },
            { q: 'What return type documents `function abortWith(int $code): ... { http_response_code($code); exit; }`?', opts: ['void', 'never (PHP 8.1 bottom type indicating no normal return ever happens!)', 'null', 'false'], ans: 1, exp: '`never` tells analyzers code after calling `abortWith()` is unreachable.' },
            { q: 'Can `use ($x)` appear on a short `fn()` arrow function?', opts: ['Yes, optional', 'No—arrow functions forbid `use (...)` cleanly because outer locals are auto-captured!', 'PHP 8.3 only', 'Only inside classes'], ans: 1, exp: '`fn()` inherits outer variables automatically by value.' },
            { q: 'Which PHP 8.2+ type lets a function declare it ALWAYS returns `false` or `null`?', opts: ['void', 'Standalone `false`, `true`, and `null` types cleanly!', 'never only', 'mixed'], ans: 1, exp: 'PHP 8.2 elevated `true`, `false`, and `null` to standalone type annotations.' }
          ]
        },
        {
          id: 'php-strings-mbstring-heredoc',
          title: 'UTF-8 Strings (`mb_*`), Nowdoc vs Heredoc & PHP 8 String Functions',
          chapterTitle: 'Chapter 2: Control Flow & Functional PHP',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['str_contains / str_starts_with / str_ends_with', 'strlen bytes vs mb_strlen UTF-8 characters', 'Heredoc <<<EOT vs Nowdoc <<<\'EOT\'', 'sprintf deterministic formatting'],
          shortSummary: 'Check substrings cleanly with PHP 8 `str_contains`, preserve multi-byte Unicode accurately using `mb_*` functions, and write multi-line templates via Heredoc/Nowdoc.',
          whyImportant: 'Classic bug: `strlen("café")` returns **5 bytes** instead of 4 characters—truncating with `substr()` slices mid-character producing corrupt symbols!! Use **`mb_strlen`** / **`mb_substr`**!',
          realWorldUse: 'Safe blog slugs, SQL templates, email generation, and Unicode validation.',
          explanation: [
            'PHP 8 introduced clean boolean string checks (`str_contains`, `str_starts_with`, `str_ends_with`) replacing ugly `strpos($s, "x") !== false` pitfalls where index `0` evaluated falsely!',
            'Always specify `"UTF-8"` (or rely on PHP 8 UTF-8 defaults) via **`mb_substr`** / **`mb_strtolower`** for international user text.'
          ],
          howItWorks: 'Heredoc `<<<SQL ... SQL;` interpolates `$vars`, whereas single-quoted Nowdoc `<<<\'TXT\' ... TXT;` keeps `$signs` literal.',
          syntax: 'str_starts_with($url, "https://");\nmb_strlen("héllo", "UTF-8");',
          keyRules: ['Replace `strpos($h, $n) !== false` cleanly with `str_contains($h, $n)`.', 'Use `mb_*` string functions for user-facing names, previews, and international characters.', 'Use Nowdoc `<<<\'EOT\'` when embedding regex/shell `$vars` safely without interpolation.'],
          commonMistakes: ['Writing `if (strpos($s, "php"))`—bug fails whenever `"php"` appears at index `0` because `0` is falsy!', 'Slicing emoji/accented names with `substr()` instead of `mb_substr()`.'],
          terminology: [{ term: 'strpos !== false Trap', definition: 'Historical bug fixed in PHP 8 via `str_contains()`, where matching at index 0 evaluated falsy under loose `if (strpos(...))`.' }],
          code: '<?php\ndeclare(strict_types=1);\n$url = "https://api.dev/v2";\necho (str_starts_with($url, "https://") && str_contains($url, "/v2") ? "OK" : "NO") . "\\n";',
          expectedOutput: 'OK',
          lineByLine: [{ line: 'str_starts_with($url, "https://")', explanation: 'Readable O(1)-prefix check avoiding substr slicing mistakes.' }],
          exercise: {
            title: 'PHP 8 Safe Prefix/Suffix & Formatted Line',
            question: 'Check `$p = "/api/v1/users"` starts with `"/api/"` AND contains `"users"`, format `"v1:07"` via `sprintf("%s:%02d", "v1", 7)`, and echo `"VALID v1:07"`.',
            requirements: ['Use str_starts_with, str_contains, and sprintf cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$p = "/api/v1/users";\necho "\\n";',
            hint: '$ok = str_starts_with($p, "/api/") && str_contains($p, "users"); echo ($ok ? "VALID " : "BAD ") . sprintf("%s:%02d", "v1", 7) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'VALID v1:07' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$p = "/api/v1/users";\n$ok = str_starts_with($p, "/api/") && str_contains($p, "users");\necho ($ok ? "VALID " : "BAD ") . sprintf("%s:%02d", "v1", 7) . "\\n";',
            solutionExplanation: '`str_starts_with` + `str_contains` cleanly replace older error-prone `strpos`/`substr` checks.'
          },
          mcqs: [
            { q: 'Why does `if (strpos("php is fast", "php"))` evaluate `false` even though `"php"` IS in the string?!', opts: ['Case mismatch', '`strpos` returns `0` (index 0!), and PHP evaluates `0` as falsy in loose `if`!', 'Deprecated in PHP 8', 'Needs UTF-8'], ans: 1, exp: 'Use clean PHP 8 `str_contains($haystack, $needle)` instead!' },
            { q: 'What bug happens if you slice `"🚀Code"` with `substr($s, 0, 2)` instead of `mb_substr($s, 0, 2, "UTF-8")`?', opts: ['Works identically', '`substr` cuts inside the 4-byte UTF-8 rocket sequence leaving garbled invalid bytes!', 'Throws TypeError', 'Deletes spaces'], ans: 1, exp: 'Always use `mb_*` functions when slicing user Unicode text.' },
            { q: 'What distinguishes Nowdoc (`<<<\'SQL\'`) from Heredoc (`<<<SQL`)?', opts: ['Multi-line length', 'Nowdoc behaves like single-quoted strings—NO `$var` interpolation happens inside it!', 'Indents differently', 'Only arrays'], ans: 1, exp: 'Nowdoc cleanly prevents accidental `$var` expansion in scripts or regex blocks.' },
            { q: 'Do PHP 8’s `str_contains` / `str_starts_with` treat `""` empty string needle as matched?', opts: ['No, throws ValueError', 'Yes, every string contains `""` (`true`) consistently with empty-prefix semantics', 'Returns false', 'Returns null'], ans: 1, exp: 'Remember to validate non-empty `$needle` explicitly if empty query inputs must reject.' },
            { q: 'Which function safely escapes dynamic text before placing it inside an HTML body tag?', opts: ['addslashes()', '`htmlspecialchars($text, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8")`', 'strip_tags()', 'trim()'], ans: 1, exp: 'Never use `addslashes` or raw strings for HTML—escape with `htmlspecialchars` (or Twig/Blade autoescaping).' }
          ]
        },
        {
          id: 'php-arrays-sorting-destructuring',
          title: 'Array Sorting (`usort`, `<=>` Spaceship), Array Unpacking & Destructuring',
          chapterTitle: 'Chapter 2: Control Flow & Functional PHP',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['sort/rsort vs asort/ksort vs usort', 'Spaceship `<=>` comparator (`$a->score <=> $b->score`)', 'List destructuring `[$id, $name] = $row`', 'String-keyed array spreading (`[...$a, ...$b]`) in PHP 8.1+'],
          shortSummary: 'Sort associative maps cleanly without destroying keys (`asort`/`ksort`), write crisp multi-key `usort` comparators with `<=>`, and merge maps using `[...$a, ...$b]`.',
          whyImportant: 'Calling plain **`sort($assocMap)`** silently deletes all string keys and replaces them with `0, 1, 2`—use **`asort`/`ksort`** to keep associative keys intact!',
          realWorldUse: 'Leaderboard sorting, merging HTTP default configs, and unpacking CSV/SQL tuples cleanly.',
          explanation: [
            '**`asort`/`arsort`** sort by VALUE keeping keys; **`ksort`/`krsort`** sort by KEY; **`usort`** sorts lists with custom `<=>` spaceship comparator resetting keys `0..n-1`.',
            'Since PHP 8.1, **`[...$defaults, ...$overrides]`** unpacks BOTH numeric AND string-keyed arrays (with later string keys winning cleanly!).'
          ],
          howItWorks: '`$a["pts"] <=> $b["pts"] ?: strcmp($a["name"], $b["name"])` chains secondary tie-breakers cleanly using short-circuit `?:` on `0` equality!',
          syntax: 'usort($rows, fn($a, $b) => ($b["pts"] <=> $a["pts"]) ?: strcmp($a["n"], $b["n"]));',
          keyRules: ['Remember ALL PHP `*sort()` functions mutate IN PLACE and return `bool` (`true`), NOT a new array!', 'Use `asort`/`ksort` for maps rather than `sort()` which wipes string keys.', 'Prefer `[...$a, ...$b]` over `array_merge` for readable immutable overrides.'],
          commonMistakes: ['Writing `$sorted = sort($nums);` — `$sorted` receives boolean `true` instead of the array!!', 'Calling `sort($scoresByName)` wiping student string keys completely!'],
          terminology: [{ term: 'Spaceship (<=>)', definition: 'Three-way comparator returning `-1`, `0`, or `1` cleanly for custom `usort` callbacks.' }],
          code: '<?php\ndeclare(strict_types=1);\n$rows = [["n" => "zoe", "p" => 10], ["n" => "ada", "p" => 20], ["n" => "bob", "p" => 20]];\nusort($rows, fn(array $a, array $b): int => ($b["p"] <=> $a["p"]) ?: strcmp($a["n"], $b["n"]));\necho implode(",", array_column($rows, "n")) . "\\n";',
          expectedOutput: 'ada,bob,zoe',
          lineByLine: [{ line: '($b["p"] <=> $a["p"]) ?: strcmp($a["n"], $b["n"])', explanation: 'Sorts descending points, breaking ties alphabetically cleanly.' }],
          exercise: {
            title: 'Associative Spread Merge & Alphabetical Map Sort',
            question: 'Merge `$base = ["host" => "a", "port" => 80]` with `$over = ["port" => 443, "tls" => 1]` via `[...$base, ...$over]`, call `ksort($cfg)`, and print `key=val` pairs space-separated (`"host=a port=443 tls=1"`).',
            requirements: ['Use array spread unpacking and ksort()'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$base = ["host" => "a", "port" => 80];\n$over = ["port" => 443, "tls" => 1];\necho "\\n";',
            hint: '$cfg = [...$base, ...$over]; ksort($cfg); $out = []; foreach ($cfg as $k => $v) { $out[] = "$k=$v"; } echo implode(" ", $out) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'host=a port=443 tls=1' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$base = ["host" => "a", "port" => 80];\n$over = ["port" => 443, "tls" => 1];\n$cfg = [...$base, ...$over];\nksort($cfg);\n$out = [];\nforeach ($cfg as $k => $v) { $out[] = "$k=$v"; }\necho implode(" ", $out) . "\\n";',
            solutionExplanation: 'PHP 8.1+ array spread preserves and overrides string keys identically to `array_merge`.'
          },
          mcqs: [
            { q: 'What value sits inside `$res` after running `$a = [3, 1, 2]; $res = sort($a);`?', opts: ['`[1, 2, 3]`', 'Boolean `true`! PHP sorting functions mutate `$a` in-place and return a success boolean!', '`null`', '`[3, 1, 2]`'], ans: 1, exp: 'Never assign the return value of `sort()` as the sorted array!' },
            { q: 'Which function sorts an associative map `["b" => 5, "a" => 10]` by its KEYS while keeping `"a"` and `"b"`?', opts: ['sort()', 'ksort() / krsort()', 'usort()', 'rsort()'], ans: 1, exp: '`k` = key sort; `a` = preserve association.' },
            { q: 'Wait: what happens if you merge `[10 => "x"]` and `[20 => "y"]` using `array_merge` vs `[...$a, ...$b]`?', opts: ['Preserves keys 10, 20', 'BOTH re-index numeric `int` keys cleanly (`0, 1`) while overriding duplicate string keys!', 'Throws error', 'Sorts keys'], ans: 1, exp: 'Both renumber integer keys sequentially; use `$a + $b` array union only when numeric IDs must stay intact.' },
            { q: 'How do you skip the first column cleanly when destructuring `[$_, $name] = $row;`?', opts: ['Must bind var', 'Write `[, $name] = $row;` omitting unused leading slots natively in PHP!', 'Requires shift', 'Only associative'], ans: 1, exp: 'Symmetric destructuring supports skipping slots cleanly (`[, $second] = $pair;`).' },
            { q: 'Why pair `array_column($rows, "n")` cleanly instead of a manual loop extracting one field?', opts: ['Uses generators', 'Single C-level call extracting columns or re-keying records (`array_column($rows, null, "id")`) cleanly!', 'Mutates rows', 'Sorts results'], ans: 1, exp: '`array_column` indexes arrays by ID in C speed (`O(n)`).' }
          ]
        }
      ]
    },
    {
      id: 'php-m2-core',
      title: 'Module 2: Arrays, Functional Collections, OOP, Enums & Exceptions',
      description: 'Unified ordered PHP arrays/maps, array_filter/map/reduce & list vs assoc traps, recursion/memoization, PHP 8.2+ classes/readonly/promoted props, interfaces/traits, enums, and exceptions.',
      topics: [
        {
          id: 'php-arrays-func',
          title: 'Arrays (Lists vs Hash Maps), `array_is_list`, `array_filter` Key Traps & Pipelines',
          chapterTitle: 'Chapter 2: Arrays & Collections',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['PHP array = ordered hash map + CoW', '`array_filter` preserves old keys!!', '`array_values()` re-indexing for JSON `[...]`', 'array_is_list (PHP 8.1) & spread'],
          shortSummary: 'Transform PHP arrays accurately using `array_map`/`array_filter`/`array_reduce`, re-indexing sparse keys via `array_values()` before JSON encoding.',
          whyImportant: 'Notorious PHP JSON bug: `array_filter([10, 20, 30], fn($n) => $n > 15)` keeps indices `[1 => 20, 2 => 30]` causing **`json_encode` to emit an OBJECT `{"1":20,"2":30}` instead of an ARRAY `[20,30]`** unless `array_values(...)` wraps it!!',
          realWorldUse: 'Clean JSON API response arrays, frequency associative maps, and multi-column sorting.',
          explanation: [
            'Every PHP `array` is an ordered Copy-on-Write hash map serving BOTH integer lists (`[10, 20]`) and associative maps (`["id" => 1]`). Check true 0-indexed JSON arrays cleanly via PHP 8.1 **`array_is_list($arr)`**!',
            'Wait: **`array_filter`** preserves original keys (leaving gaps like index `1, 2` without `0`!), turning `json_encode` output into JSON `{ "1": ... }` objects—wrap filtered lists in **`array_values(...)`**!'
          ],
          howItWorks: 'Notice `array_map` resets keys cleanly when transforming ONE array, whereas `array_filter` ALWAYS preserves keys!',
          syntax: '$clean = array_values(array_filter($nums, fn(int $n): bool => $n > 0));',
          keyRules: ['Wrap `array_filter(...)` results in `array_values(...)` whenever returning sequential JSON arrays (`[1, 2]`).', 'Always pass an explicit initial seed value to `array_reduce($arr, fn, 0)`.', 'Verify sequential list keys with `array_is_list()` (PHP 8.1+).'],
          commonMistakes: ['Returning `json_encode(array_filter($items, ...))` directly to a React/TS frontend and breaking `.map()` because PHP emitted `{"1": {...}}` JSON object instead of `[{...}]` array!!', 'Using `array_merge($a, $b)` expecting numeric keys not to renumber vs string keys overwriting.'],
          terminology: [{ term: 'JSON Sparse-Key Object Trap', definition: '`json_encode` serializes any array missing sequential `0..n-1` integer keys as `{...}` JSON objects instead of `[...]` arrays.' }],
          code: '<?php\ndeclare(strict_types=1);\n$nums = [-5, 10, -2, 20];\n$pos = array_values(array_filter($nums, fn(int $n): bool => $n > 0));\necho json_encode($pos) . "\\n";',
          expectedOutput: '[10,20]',
          lineByLine: [{ line: 'array_values(array_filter(...))', explanation: 'Re-indexes gaps `[1 => 10, 3 => 20]` cleanly to `[0 => 10, 1 => 20]` so `json_encode` outputs JSON array.' }],
          exercise: {
            title: 'JSON-Safe Filter & Sum Pipeline',
            question: 'Filter `["10", "-3", "25"]` (cast/keep `> 0`), re-index cleanly with `array_values` into JSON array `[10,25]` AND sum via `array_reduce(..., fn($a, $b) => $a + $b, 0)` -> print `"[10,25] sum=35"`.',
            requirements: ['Re-index filtered list with array_values and use explicit 0 seed in array_reduce'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$raw = [10, -3, 25];\n// Filter > 0, re-index with array_values, compute array_reduce sum\n',
            hint: '$kept = array_values(array_filter($raw, fn(int $x): bool => $x > 0)); $sum = array_reduce($kept, fn(int $a, int $b): int => $a + $b, 0); echo json_encode($kept) . " sum=$sum\\n";',
            testCases: [{ input: '(none)', expectedOutput: '[10,25] sum=35' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$raw = [10, -3, 25];\n$kept = array_values(array_filter($raw, fn(int $x): bool => $x > 0));\n$sum = array_reduce($kept, fn(int $a, int $b): int => $a + $b, 0);\necho json_encode($kept) . " sum=$sum\\n";',
            solutionExplanation: '`array_values` restores `0..n-1` list keys guaranteeing clean `[10,25]` JSON output.'
          },
          mcqs: [
            { q: 'Why does `json_encode(array_filter([1, 2, 3], fn($n) => $n > 1))` emit `{"1":2,"2":3}` instead of `[2,3]`?!', opts: ['json_encode bug', '`array_filter` keeps original key indices `1` and `2`, missing index `0`, so PHP encodes a JSON object!', 'Needs JSON_FORCE_OBJECT', 'Ints must be strings'], ans: 1, exp: 'Wrap with `array_values(...)` whenever sequential list indices are needed.' },
            { q: 'Which PHP 8.1+ built-in tells you instantly if `$arr` will serialize as a JSON array (`0..n-1`) vs JSON object?', opts: ['is_list()', 'array_is_list($arr)', 'array_sequential()', 'is_indexed()'], ans: 1, exp: '`array_is_list` checks sequential integer keys `0..count-1` cleanly.' },
            { q: 'What does `ksort($map)` do to `$map`?', opts: ['Returns sorted copy', 'Sorts `$map` IN PLACE by keys returning `true` (NOT the sorted array!)', 'Sorts values only', 'Deletes keys'], ans: 1, exp: 'Beware PHP array sort mutators (`sort`, `ksort`, `asort`) modify in place and return `bool`!' },
            { q: 'What happens if `[...$a, ...$b]` spreads two string-keyed associative arrays (`["k" => 1]` and `["k" => 2]`) in PHP 8.1+?', opts: ['Syntax error', 'PHP 8.1 added full string-key unpacking so right-hand `"k" => 2` cleanly overwrites left!', 'Fails on strings', 'Ignores b'], ans: 1, exp: 'PHP 8.1+ supports associative string-key array spread cleanly.' },
            { q: 'How does `$counts[$word] = ($counts[$word] ?? 0) + 1;` beat `$counts[$word]++` on unseen words?', opts: ['Same speed', 'Unseen `$counts[$word]++` triggers an `Undefined array key` Warning in PHP 8—`?? 0` initializes cleanly with zero warning!', 'Mutates string', 'Sorts keys'], ans: 1, exp: 'Eliminate PHP 8 undefined key warnings using `?? 0` cleanly.' }
          ]
        },
        {
          id: 'php-sets-maps-recursion',
          title: 'Set Patterns, Associative Grouping & Recursion Memoization',
          chapterTitle: 'Chapter 2: Arrays & Collections',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['O(1) key-lookup Sets `[$k => true]` vs array_unique!', 'Associative bucket grouping', 'Recursive static/parameter memoization', 'Stack-depth safety (xdebug/limit)'],
          shortSummary: 'Achieve true `O(1)` Set deduplication using `isset($set[$key])` (100x faster than `in_array`!) and pass explicit memo arrays in recursive algorithms.',
          whyImportant: 'Calling `in_array($x, $seen, true)` in a 50k loop degrades to **`O(n^2)` ~2.5 billion checks**, whereas `$seen[$x] = true; isset($seen[$x])` runs in **O(1) hash time**!',
          realWorldUse: 'Fast deduplication pipelines, category grouping, and recursive menu/tree traversal.',
          explanation: [
            'Because PHP lacks a built-in hash `Set` class outside `SplObjectStorage`, store strings/ints cleanly as dictionary keys (**`$set[$id] = true; isset($set[$id])`**) for O(1) lookup (`array_keys($set)` extracts unique items!).',
            'Wait: for recursive DP or tree traversal, pass memo arrays explicitly **by reference `array &$memo`** (because plain `array` copies on write cleanly leaving recursive updates lost unless `&` or `ArrayObject` is passed!).'
          ],
          howItWorks: '`isset($map[$k])` runs faster than `array_key_exists` AND never triggers undefined-key notices (keep non-null values like `true` when using `isset`!).',
          syntax: 'function fib(int $n, array &$memo = []): int { ... }',
          keyRules: ['Use `$seen[$k] = true` + `isset($seen[$k])` (or `array_flip`) instead of `O(n)` `in_array()` loops on large datasets.', 'Pass recursive memoization arrays by reference `array &$memo` so sub-calls share cached hits.', 'Guard recursion depth explicitly on untrusted nested JSON/XML trees.'],
          commonMistakes: ['Writing `function fib(int $n, array $memo = [])` WITHOUT `&`: because PHP arrays use Copy-on-Write values, child memo inserts disappear on return leaving exponential runtime!!'],
          terminology: [{ term: 'O(1) Key-Set Idiom', definition: 'Storing keys inside `[$val => true]` and testing `isset($set[$val])` instead of `O(n)` `in_array`.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction fib(int $n, array &$memo = []): int {\n    if ($n <= 1) { return $n; }\n    if (isset($memo[$n])) { return $memo[$n]; }\n    return $memo[$n] = fib($n - 1, $memo) + fib($n - 2, $memo);\n}\n$m = [];\necho fib(12, $m) . "\\n";',
          expectedOutput: '144',
          lineByLine: [{ line: 'array &$memo', explanation: 'Reference `&` ensures recursive calls persist cached entries into caller’s array instead of value copies!' }],
          exercise: {
            title: 'O(1) Hash-Key Deduplication + Memoized Step Counter',
            question: 'Deduplicate `["php", "sql", "php", "go"]` in insertion order using `$seen[$w] = true` + `isset` (`array_keys($seen)`), and print comma-joined `"php,sql,go"`.',
            requirements: ['Use $seen[$w] = true O(1) key map instead of O(n^2) in_array'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$tags = ["php", "sql", "php", "go"];\n$seen = [];\n// Insert cleanly as map keys and echo implode(",", array_keys($seen))\n',
            hint: 'foreach ($tags as $t) { $seen[$t] = true; } echo implode(",", array_keys($seen)) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'php,sql,go' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$tags = ["php", "sql", "php", "go"];\n$seen = [];\nforeach ($tags as $t) {\n    $seen[(string) $t] = true;\n}\necho implode(",", array_keys($seen)) . "\\n";',
            solutionExplanation: 'PHP hash map preserves insertion order and deduplicates in O(1) per element.'
          },
          mcqs: [
            { q: 'Why does `function dp(int $n, array $memo = [])` STILL run in exponential time unless `$memo` is declared `array &$memo`?!', opts: ['Static cache only', 'PHP arrays pass by Copy-on-Write value—writes inside `$memo` only modify local copies rather than sharing across sibling calls!', 'Needs global', 'PHP disallows array params'], ans: 1, exp: 'Pass shared DP caches as `array &$memo` or inside an `ArrayObject`/class property.' },
            { q: 'How does `$set[$key] = true; isset($set[$key])` outperform `in_array($key, $arr, true)` across 50,000 IDs?', opts: ['No difference', 'Uses O(1) hash-table bucket lookup instead of scanning up to 50,000 elements per call!', 'Sorts keys', 'Saves 50% strings'], ans: 1, exp: 'Turn repeated `in_array` checks into `array_flip` / key-set maps cleanly.' },
            { q: 'Wait—when `$map = ["k" => null]`, what subtle trap separates `isset($map["k"])` from `array_key_exists("k", $map)`?', opts: ['Identical', '`isset($map["k"])` returns `FALSE` when stored value is `null`, while `array_key_exists` returns `TRUE`!', 'isset warns', 'array_key_exists mutates'], ans: 1, exp: 'Always store `true` (not `null`) inside key sets, or use `array_key_exists` for nullable JSON fields!' },
            { q: 'What happens if `array_unique(["a", "b", "a"])` runs?', opts: ['Re-indexes 0..1', 'Preserves keys `[0 => "a", 2 => "b"]` AND uses slow sort comparison by default—`array_keys(array_flip($arr))` runs far faster on strings/ints!', 'Drops duplicates only in 8.3', 'Throws on empty'], ans: 1, exp: 'Remember to wrap `array_values` or use `array_keys($seen)` cleanly.' },
            { q: 'Which PHP 8.3 setting guards against infinite-recursion stack overflow segfaults cleanly?', opts: ['zend.max_allowed_stack_size (throws Error cleanly before C-stack segfault!)', 'strict_types', 'opcache.jit', 'memory_limit=-1'], ans: 0, exp: 'PHP 8.3 detects C stack limits cleanly converting overflows into catchable `Error` exceptions.' }
          ]
        },
        {
          id: 'php-oop-classes-readonly',
          title: 'PHP 8.2+ OOP: Constructor Promotion, `readonly` Properties & Classes',
          chapterTitle: 'Chapter 3: Modern OOP, Enums & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Constructor Property Promotion (PHP 8.0)', '`readonly` properties & `readonly class` (8.2)', 'Typed class constants (PHP 8.3)', 'Immutable DTO patterns'],
          shortSummary: 'Eliminate verbose PHP setter/getter boilerplate cleanly using Constructor Property Promotion (PHP 8.0) and `readonly class` immutables (PHP 8.2).',
          whyImportant: 'Modern PHP 8.2 writes immutable DTOs in 4 clean lines (`readonly class Money { public function __construct(public int $cents) {} }`)—zero boilerplate!',
          realWorldUse: 'Laravel/Symfony Request/Response DTOs, value objects, and immutable service dependencies.',
          explanation: [
            'Combine PHP 8.0 **Constructor Property Promotion** (`public function __construct(public readonly string $id) {}`) with PHP 8.2 **`readonly class`**, making every declared property immutable after construction automatically!',
            'Wait: PHP objects ALWAYS pass by object handle (reference-like)—use **`readonly`** and **`clone`** (`clone $dto` / PHP 8.3 `readonly` anonymous clone rules) so callers can’t corrupt shared state.'
          ],
          howItWorks: 'Validation inside `__construct` rejects invalid arguments cleanly before properties freeze.',
          syntax: 'final readonly class Money {\n    public function __construct(public int $cents) {}\n}',
          keyRules: ['Use Constructor Property Promotion + `readonly` on DTOs and injected service dependencies.', 'Validate domain invariants right inside `__construct` (`if ($cents < 0) throw ...`).', 'Mark classes `final` cleanly by default unless designed as extensible base templates.'],
          commonMistakes: ['Writing 40 lines of private property declarations + trivial `getFoo()` getters when `public readonly` suffices cleanly!', 'Trying to assign `$this->prop = 2` on a `readonly` property outside `__construct`.'],
          terminology: [{ term: 'Constructor Promotion', definition: 'PHP 8.0 syntax declaring, typing, and initializing properties straight inside `__construct(...)`.' }],
          code: '<?php\ndeclare(strict_types=1);\nfinal readonly class Item {\n    public function __construct(public string $name, public int $qty) {}\n}\n$it = new Item(name: "Book", qty: 3);\necho "{$it->name}:{$it->qty}\\n";',
          expectedOutput: 'Book:3',
          lineByLine: [{ line: 'final readonly class Item', explanation: 'Prevents inheritance and enforces immutability on all properties cleanly in PHP 8.2+.' }],
          exercise: {
            title: 'Immutable Readonly Domain Wallet',
            question: 'Write `final readonly class Wallet` with promoted `public int $cents`, throwing `InvalidArgumentException` in `__construct` if `$cents < 0`, plus `add(int $d): self` returning `new self($this->cents + $d)`, and echo `(new Wallet(50))->add(25)->cents`.',
            requirements: ['Use constructor property promotion, readonly, and non-mutating new self()'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfinal readonly class Wallet {\n    // Promoted public int $cents with < 0 check + immutable add(int $d): self\n}\necho (new Wallet(50))->add(25)->cents . "\\n";',
            hint: 'public function __construct(public int $cents) { if ($cents < 0) throw new InvalidArgumentException("neg"); }\npublic function add(int $d): self { return new self($this->cents + $d); }',
            testCases: [{ input: '(none)', expectedOutput: '75' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfinal readonly class Wallet {\n    public function __construct(public int $cents) {\n        if ($cents < 0) {\n            throw new InvalidArgumentException("Negative cents");\n        }\n    }\n    public function add(int $d): self {\n        return new self($this->cents + $d);\n    }\n}\necho (new Wallet(50))->add(25)->cents . "\\n";',
            solutionExplanation: 'Immutable `readonly` value objects return fresh validated instances on every update.'
          },
          mcqs: [
            { q: 'What happens if code tries executing `$user->id = 99;` after constructing `readonly class User { public function __construct(public int $id) {} }`?', opts: ['Updates cleanly', 'Throws `Error: Cannot modify readonly property User::$id`!', 'Creates dynamic property', 'Silently ignored'], ans: 1, exp: '`readonly` guarantees write-once initialization cleanly.' },
            { q: 'What deprecation warning arrived in PHP 8.2 stopping silent typo bugs on `$obj->emali = "x";`?', opts: ['Nothing changed', 'Dynamic properties are deprecated unless class declares `#[AllowDynamicProperties]`!', 'SyntaxError', 'Auto-created private'], ans: 1, exp: 'Catching misspelled property writes immediately avoids subtle runtime bugs!' },
            { q: 'Inside `final class Box`, why use `: self` or `: static` return type cleanly?', opts: ['Identical', 'In `final` classes `: self` and `: static` match identically cleanly; in inheritable classes `: static` preserves child subtype return types!', 'Only interfaces', 'Deprecated'], ans: 1, exp: 'Returning `static` cleanly preserves fluent factory types across subclasses.' },
            { q: 'What PHP 8.1 syntax initializes an object directly inside a parameter default (`function f(Logger $log = new NullLogger())`)?', opts: ['Not allowed', '`new In Initializers` (`= new NullLogger()`) works natively in PHP 8.1+ parameter & property defaults!', 'Only null', 'Only const'], ans: 1, exp: '`= new DefaultHelper()` cleans up `Logger $log = null` + `??=` boilerplate.' },
            { q: 'Why mark `class OrderService` `final` cleanly when using Interfaces for mocking/polymorphism?', opts: ['Slower runtime', 'Signals callers to extend via interfaces/composition rather than brittle subclass overrides (cleanly mockable via Interface!)', 'Prevents DI', 'OPcache error'], ans: 1, exp: 'Depend on interfaces (`OrderRepoInterface`), keep concrete classes `final`!' }
          ]
        },
        {
          id: 'php-oop-enums',
          title: 'Backed Enums (PHP 8.1), Interfaces, Traits & Polymorphism',
          chapterTitle: 'Chapter 3: Modern OOP, Enums & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Backed Enum (`enum Status: string`) & `tryFrom`', 'Enum methods & `match ($this)`', 'Interfaces & Dependency Injection', 'Traits (conflicts `insteadof`)'],
          shortSummary: 'Model fixed states safely using PHP 8.1 Backed Enums (`.tryFrom()`), program to `interface` contracts, and share horizontal helpers via `trait`s cleanly.',
          whyImportant: 'Replacing magic `"paid"` / `"PAID"` strings with **`enum Status: string`** gives compile-time checking, methods on enums, AND safe `Status::tryFrom($input)` returning `null` cleanly!',
          realWorldUse: 'Eloquent/Doctrine model enum casting, status workflows, and DI service interfaces.',
          explanation: [
            'PHP 8.1 introduced true first-class **Backed Enums**: `enum Role: string { case Admin = "admin"; case User = "user"; }` supporting `$role->value`, methods (`public function canEdit(): bool`), AND safe parsing **`Role::tryFrom($str)`** (returns `null` vs throwing `ValueError` in `from()`)!',
            'Prefer small **`interface`** contracts + constructor DI over inheritance hierarchies, reserving **`trait`**s cleanly for small reusable horizontal traits without hidden state.'
          ],
          howItWorks: 'Enums can implement interfaces (`enum Status: string implements Labelled`) cleanly.',
          syntax: 'enum Tier: string { case Free = "free"; case Pro = "pro"; }\n$t = Tier::tryFrom($input) ?? Tier::Free;',
          keyRules: ['Use `Enum::tryFrom($untrusted)` + `??` rather than `Enum::from(...)` on external/API input.', 'Use interfaces for polymorphic dependencies cleanly.', 'Keep traits minimal and stateless rather than hidden inheritance spaghetti.'],
          commonMistakes: ['Calling `Status::from($_GET["s"])` directly on bad query params (throws uncaught `ValueError`!).', 'Trying to instantiate an Enum dynamically via `new Status()`.'],
          terminology: [{ term: 'Backed Enum (tryFrom)', definition: 'PHP 8.1 enum backed by `int` or `string` scalars exposing `.value` and non-throwing `tryFrom()` lookup.' }],
          code: '<?php\ndeclare(strict_types=1);\nenum Tier: string {\n    case Free = "free";\n    case Pro = "pro";\n    public function limit(): int { return match ($this) { self::Free => 5, self::Pro => 100 }; }\n}\n$t = Tier::tryFrom("unknown") ?? Tier::Free;\necho "{$t->value}:{$t->limit()}\\n";',
          expectedOutput: 'free:5',
          lineByLine: [{ line: 'Tier::tryFrom("unknown") ?? Tier::Free', explanation: 'Safely returns `null` on invalid string rather than throwing `ValueError`.' }],
          exercise: {
            title: 'Backed Enum + Polymorphic Interface Dispatcher',
            question: 'Create `interface Priced { public function cents(): int; }`, `enum Plan: string implements Priced` with `Basic = "basic"` (`500`) and `Team = "team"` (`2000`), parse `Plan::tryFrom("team")`, and echo `"team=2000"`.',
            requirements: ['Implement interface on PHP 8.1 Backed Enum and parse with tryFrom'],
            starterCode: '<?php\ndeclare(strict_types=1);\ninterface Priced { public function cents(): int; }\nenum Plan: string implements Priced {\n    case Basic = "basic";\n    case Team = "team";\n    public function cents(): int { return match ($this) { self::Basic => 500, self::Team => 2000 }; }\n}\n// Parse "team" via Plan::tryFrom and print team=2000\n',
            hint: '$p = Plan::tryFrom("team"); echo ($p ? "{$p->value}={$p->cents()}" : "none") . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'team=2000' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\ninterface Priced { public function cents(): int; }\nenum Plan: string implements Priced {\n    case Basic = "basic";\n    case Team = "team";\n    public function cents(): int { return match ($this) { self::Basic => 500, self::Team => 2000 }; }\n}\n$p = Plan::tryFrom("team");\necho ($p ? "{$p->value}={$p->cents()}" : "none") . "\\n";',
            solutionExplanation: 'PHP 8.1 enums can implement interfaces directly while keeping domain mappings type-safe.'
          },
          mcqs: [
            { q: 'How does `Status::tryFrom($raw)` behave differently from `Status::from($raw)` when `$raw` is invalid?', opts: ['Identical', '`tryFrom` safely returns `null` (`?Status`), whereas `from` throws `ValueError`!', 'Both return default', 'Compile error'], ans: 1, exp: 'Use `tryFrom` cleanly at HTTP/CLI parsing boundaries.' },
            { q: 'Can PHP 8.1 Enums hold per-instance mutable properties (`public int $count`) or inherit from classes?', opts: ['Yes, both', 'No—enums are fixed singleton cases supporting methods, constants, and interfaces ONLY (no state properties or class `extends`)!', 'Only abstract', 'Only traits'], ans: 1, exp: 'Keep dynamic state inside `readonly class` value objects referencing the enum.' },
            { q: 'How can PHP `trait` conflicts (`Fatal error: Trait method log has not been applied`) be resolved if two traits share one method name?', opts: ['Cannot resolve', 'Use explicit `insteadof` and optional `as` aliasing inside the `use TraitA, TraitB { ... }` block!', 'First wins', 'Override only'], ans: 1, exp: '`TraitA::log insteadof TraitB;` picks cleanly.' },
            { q: 'What PHP 8.3 method reads an enum case dynamically safely or lists all cases (`Status::cases()`)?', opts: ['Status::values()', 'Status::cases() returns an array of all Enum cases cleanly!', 'get_class_vars', 'Status::all()'], ans: 1, exp: '`cases()` iterates every enum case deterministically.' },
            { q: 'Why depend on `LoggerInterface` (PSR-3) inside constructors rather than concrete `FileLogger`?', opts: ['Required by Composer', 'Swaps cleanly for `NullLogger` or mock spies in tests and cloud loggers in production!', 'Faster OPcache', 'Reduces RAM'], ans: 1, exp: 'Interface dependency injection decouples infrastructure from business rules.' }
          ]
        },
        {
          id: 'php-exceptions-files',
          title: 'Exception Hierarchy (`Throwable`, `try`/`catch`/`finally`) & Safe File/Path I/O',
          chapterTitle: 'Chapter 3: Modern OOP, Enums & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Throwable (Error vs Exception)', 'Multi-catch (`InvalidArgumentException | DomainException`)', 'finally cleanup & fopen/flock', 'realpath() Path Traversal Defense'],
          shortSummary: 'Handle exceptions cleanly using specific multi-catch blocks (`Throwable` awareness), guard file handles via `try/finally`, and block `../` traversal with `realpath()`.',
          whyImportant: 'In PHP 8, engine failures (`TypeError`, `DivisionByZeroError`) implement **`Error`** (NOT `Exception`)—so `catch (Throwable $e)` catches both at top-level error boundaries, while `realpath` blocks `../../.env` reads!',
          realWorldUse: 'Global API JSON exception handlers, CSV stream exporters (`fputcsv`), and safe user upload storage.',
          explanation: [
            'Catch tight specific exceptions cleanly (`catch (InvalidArgumentException | JsonException $e)`), reserving broad `catch (Throwable $e)` strictly for top-level HTTP error middleware logging `get_class($e)` + returning safe generic 500 JSON!',
            'Wait: NEVER trust raw user filenames in `file_get_contents("/uploads/" . $_GET["f"])`—verify `basename()` or confirm `str_starts_with(realpath($path), $root . DIRECTORY_SEPARATOR)` AND pass `JSON_THROW_ON_ERROR` to `json_decode`!'
          ],
          howItWorks: 'Passing `JSON_THROW_ON_ERROR` turns silent `json_decode` `null` returns into catchable `JsonException` errors!',
          syntax: '$data = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);',
          keyRules: ['ALWAYS pass `JSON_THROW_ON_ERROR` into `json_encode`/`json_decode`!', 'Close/unlock file resources cleanly inside `finally` blocks.', 'Verify `realpath` prefix containment or `basename()` cleanly before reading dynamic files.'],
          commonMistakes: ['Writing `$d = json_decode($str, true);` without `JSON_THROW_ON_ERROR` (`"null"` AND invalid JSON BOTH return `null` silently!!).', 'Leaking `$e->getMessage()` SQL/stack trace internals straight back into HTTP JSON responses!'],
          terminology: [{ term: 'JSON_THROW_ON_ERROR', definition: 'PHP 7.3+ flag converting silent JSON syntax failures into catchable `JsonException` exceptions.' }],
          code: '<?php\ndeclare(strict_types=1);\ntry {\n    $decoded = json_decode("{bad", true, 512, JSON_THROW_ON_ERROR);\n} catch (JsonException $e) {\n    echo "CAUGHT_JSON\\n";\n}',
          expectedOutput: 'CAUGHT_JSON',
          lineByLine: [{ line: 'json_decode("{bad", true, 512, JSON_THROW_ON_ERROR)', explanation: 'Forces invalid JSON to throw `JsonException` rather than returning silent `null`.' }],
          exercise: {
            title: 'JSON_THROW_ON_ERROR & Path Traversal Check',
            question: 'Write `safeJson($raw): string` using `json_decode($raw, true, 512, JSON_THROW_ON_ERROR)` returning `$d["role"] ?? "none"` inside `try/catch (JsonException)`, printing calls for `\'{"role":"pro"}\'` and `"{broken"` -> `"pro BAD_JSON"`.',
            requirements: ['Pass JSON_THROW_ON_ERROR and catch JsonException specifically'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction safeJson(string $raw): string {\n    // Decode with JSON_THROW_ON_ERROR catching JsonException\n    return "BAD_JSON";\n}\necho safeJson(\'{"role":"pro"}\') . " " . safeJson("{broken") . "\\n";',
            hint: 'try { $d = json_decode($raw, true, 512, JSON_THROW_ON_ERROR); return is_array($d) ? (string) ($d["role"] ?? "none") : "none"; } catch (JsonException) { return "BAD_JSON"; }',
            testCases: [{ input: '(none)', expectedOutput: 'pro BAD_JSON' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction safeJson(string $raw): string {\n    try {\n        $d = json_decode($raw, true, 512, JSON_THROW_ON_ERROR);\n        return is_array($d) ? (string) ($d["role"] ?? "none") : "none";\n    } catch (JsonException) {\n        return "BAD_JSON";\n    }\n}\necho safeJson(\'{"role":"pro"}\') . " " . safeJson("{broken") . "\\n";',
            solutionExplanation: 'PHP 8 non-capturing `catch (JsonException)` cleanly converts malformed JSON into structured fallback.'
          },
          mcqs: [
            { q: 'Why does `json_decode($str, true)` WITHOUT `JSON_THROW_ON_ERROR` create ambiguous bugs?', opts: ['Always throws', 'Invalid JSON silently returns `null` AND valid `"null"` returns `null` (making `json_last_error()` mandatory unless `JSON_THROW_ON_ERROR` is passed!)', 'Returns []', 'Converts string'], ans: 1, exp: 'Always include `JSON_THROW_ON_ERROR`!' },
            { q: 'Wait—in PHP 8, does `catch (Exception $e)` catch a `TypeError` or `DivisionByZeroError`?', opts: ['Yes, Exception is root', 'No—engine/type failures extend `Error`, NOT `Exception`; both share `Throwable` (`catch (Throwable $e)`)!', 'Throws compile error', 'Ignored'], ans: 1, exp: 'Catch `Throwable` strictly at outer request error boundaries.' },
            { q: 'What PHP 8.0+ convenience omits an unused variable name inside `catch`?', opts: ['catch ()', '`catch (JsonException) { ... }` (omitting `$e` when only type matters!)', 'catch _', 'except'], ans: 1, exp: 'Non-capturing catches avoid unused-variable linter noise cleanly.' },
            { q: 'How can `path/../../.env` sneak past naive `str_replace("../", "", $path)` sanitization?!', opts: ['No bypass', 'Input `"....//"` turns directly back into `"../"` after stripping `"../"` once! Always validate resolved `realpath()` prefix containment!', 'UTF-8 only', 'Windows only'], ans: 1, exp: 'Allowlist safe filenames or check canonical `realpath()` containment inside the allowed root!' },
            { q: 'When reading a 2GB CSV export in PHP (`memory_limit = 128M`), which beats `file_get_contents()`?', opts: ['file()', 'Stream line-by-line cleanly via `fopen` + `fgetcsv` (or `SplFileObject`) using O(1) RAM!', 'unserialize()', 'curl'], ans: 1, exp: '`file_get_contents()` / `file()` load entire files into memory risking OOM.' }
          ]
        },
        {
          id: 'php-oop-inheritance-magic',
          title: 'Inheritance (`extends`), `final` Discipline, Static Late Binding (`static::`) & `__toString`',
          chapterTitle: 'Chapter 3: Modern OOP, Enums & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['final classes & abstract base templates', 'self:: vs static:: late static binding', 'Modern __construct vs Stringable __toString()', 'Why avoid __get / __set magic over explicit typed props'],
          shortSummary: 'Choose composition + `final` concrete classes over brittle inheritance hierarchies, and distinguish `self::` from late-static-bound `static::` factory calls.',
          whyImportant: 'Classic `new self()` inside an abstract base factory always returns the PARENT class even when called on `Child::make()`—using **`new static()`** resolves the actual runtime child!',
          realWorldUse: 'Clean domain models, `Stringable` value objects, and polymorphic repository builders.',
          explanation: [
            'Declare leaf domain services **`final`** and share utility behavior cleanly via **Interfaces + Traits** rather than fragile 4-level class trees.',
            'Inside factory methods on parent classes, use **`static::`** (Late Static Binding) instead of **`self::`** so subclasses return instances of themselves cleanly!'
          ],
          howItWorks: '`abstract class Base { public static function tag(): string { return static::$name; } }` binds `$name` to the called subclass dynamically.',
          syntax: 'final class Money implements Stringable {\n    public function __construct(public readonly int $cents) {}\n    public function __toString(): string { return sprintf("$%d.%02d", intdiv($this->cents, 100), $this->cents % 100); }\n}',
          keyRules: ['Implement `Stringable` cleanly whenever overriding `__toString()`.', 'Use `static::` for extensible factory methods and `self::` inside `final` classes.', 'Avoid hidden magic `__get`/`__set` bypassing PHP 8 typed properties & IDE autocomplete.'],
          commonMistakes: ['Writing `new self()` inside an abstract base factory returning base class instances or abstract instantiation crashes.', 'Using `__get`/`__set` magic properties hiding bugs until runtime instead of typed properties.'],
          terminology: [{ term: 'Late Static Binding (static::)', definition: 'Resolves static method/property calls at runtime against the invoked subclass rather than compile-time parent `self::`.' }],
          code: '<?php\ndeclare(strict_types=1);\nfinal readonly class Tag implements Stringable {\n    public function __construct(public string $label) {}\n    public function __toString(): string { return "#" . strtolower($this->label); }\n}\necho new Tag("PHP8") . "\\n";',
          expectedOutput: '#php8',
          lineByLine: [{ line: 'implements Stringable', explanation: 'Allows objects to pass cleanly where `string|Stringable` is expected.' }],
          exercise: {
            title: 'Late Static Binding Factory Method',
            question: 'Create `abstract class Base { protected static string $kind = "base"; public static function describe(): string { return static::$kind; } }` and subclass `class UserNode extends Base { protected static string $kind = "user"; }`. Print `UserNode::describe()`.',
            requirements: ['Use static::$kind for late static binding'],
            starterCode: '<?php\ndeclare(strict_types=1);\nabstract class Base {\n    protected static string $kind = "base";\n    public static function describe(): string {\n        return self::$kind;\n    }\n}\nfinal class UserNode extends Base { protected static string $kind = "user"; }\necho UserNode::describe() . "\\n";',
            hint: 'return static::$kind;',
            testCases: [{ input: '(none)', expectedOutput: 'user' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nabstract class Base {\n    protected static string $kind = "base";\n    public static function describe(): string {\n        return static::$kind;\n    }\n}\nfinal class UserNode extends Base { protected static string $kind = "user"; }\necho UserNode::describe() . "\\n";',
            solutionExplanation: '`static::$kind` resolves dynamically to `UserNode::$kind` (`"user"`).'
          },
          mcqs: [
            { q: 'What returns if `Child::create()` invokes `return new self();` inside parent class `Base`?', opts: ['Returns `Child`', 'Returns `Base` (`self` binds strictly at compile time to the lexical defining class `Base`!)', 'Throws TypeError', 'Returns null'], ans: 1, exp: 'Always use `static::` (`new static()`) in inherited static factories!' },
            { q: 'What interface does PHP 8.0+ automatically associate with any class defining `__toString(): string`?', opts: ['Serializable', 'Stringable', 'Printable', 'Countable'], ans: 1, exp: 'Both explicit and implicit `Stringable` conformance work seamlessly across PHP 8 types.' },
            { q: 'Why mark concrete service classes `final` by default in modern OOP PHP?', opts: ['Skips constructor', 'Prevents accidental fragile subclass coupling—forcing clean Interface mocks & composition!', 'Faster HTTP', 'No namespaces needed'], ans: 1, exp: 'Testing against Interfaces replaces mocking concrete inheritance hierarchies.' },
            { q: 'Wait—can a PHP 8.2+ `readonly class` extend a non-readonly class?', opts: ['Yes always', 'No! A `readonly class` may only extend another `readonly class` so immutability guarantees hold cleanly!', 'Only interfaces fail', 'Converts parent silently'], ans: 1, exp: '`readonly` status must stay consistent across inheritance hierarchies.' },
            { q: 'Why avoid dynamic `__get`/`__set` magic properties on domain DTOs?', opts: ['Syntax deprecated', 'Breaks strict property types, hides typos until runtime, and disables IDE/PHPStan type checks!', 'Slower OPcache load', 'Blocks JSON'], ans: 1, exp: 'Explicit typed properties catch typos immediately in editors and tests.' }
          ]
        },
        {
          id: 'php-namespaces-attributes',
          title: 'Namespaces (`use`), PHP 8 Attributes (`#[Route]`) & Reflection Metadata',
          chapterTitle: 'Chapter 3: Modern OOP, Enums & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Namespace resolution & use aliasing', 'Custom #[Attribute(Attribute::TARGET_METHOD)] definitions', 'Reading runtime metadata via ReflectionClass', 'Replacing fragile /** @docblock */ annotations'],
          shortSummary: 'Organize classes cleanly with PSR-4 namespaces and attach machine-checked PHP 8 `#[Attribute]` metadata inspected safely via Reflection.',
          whyImportant: 'Modern Symfony/Laravel routing, ORM entities, and validation constraints ALL use native **`#[Attribute]`** syntax instead of brittle regex-parsed `@docblock` comments!',
          realWorldUse: 'Symfony `#[Route("/users")]`, Doctrine `#[ORM\\Column]`, and Spatie/custom validator pipelines.',
          explanation: [
            '**`#[Attribute(Attribute::TARGET_METHOD)]`** turns any plain PHP class into compiler-checked structured metadata verified on targets (class, method, property, param)!',
            'Inspect attributes safely via `ReflectionMethod::getAttributes(MyAttr::class)` calling `$attr->newInstance()` only when metadata exists.'
          ],
          howItWorks: 'Unlike comments (`/** @Route */`), PHP Attributes validate class names, parameter types, and allowed targets cleanly at parse/instantiation time.',
          syntax: '#[Attribute(Attribute::TARGET_METHOD)]\nfinal readonly class Route { public function __construct(public string $path) {} }',
          keyRules: ['Restrict attribute placement tightly via `Attribute::TARGET_*` flags.', 'Use `Attribute::IS_REPEATABLE` only when stacking multiple instances on one target makes sense.', 'Import external classes via `use` (or qualify global built-ins like `\\strlen` inside hot namespaces).'],
          commonMistakes: ['Writing `#[Attribute]` expecting multiple usages on one method without adding `| Attribute::IS_REPEATABLE`!'],
          terminology: [{ term: 'PHP 8 Attribute', definition: 'Structured compile-validated metadata tag (`#[MyAttr(...)]`) replacing comment annotations.' }],
          code: '<?php\ndeclare(strict_types=1);\n#[Attribute(Attribute::TARGET_METHOD)]\nfinal readonly class Get { public function __construct(public string $path) {} }\nfinal class Api { #[Get("/health")] public function ok(): string { return "up"; } }\n$rm = new ReflectionMethod(Api::class, "ok");\necho $rm->getAttributes(Get::class)[0]->newInstance()->path . "\\n";',
          expectedOutput: '/health',
          lineByLine: [{ line: '$rm->getAttributes(Get::class)[0]->newInstance()', explanation: 'Constructs the typed `Get` attribute object reading `.path` cleanly.' }],
          exercise: {
            title: 'Typed Role Attribute Inspector',
            question: 'Create `#[Attribute] final readonly class Role { public function __construct(public string $name) {} }`, decorate `final class AdminPanel` with `#[Role("super")]`, inspect via `ReflectionClass(AdminPanel::class)`, and print `"super"`.',
            requirements: ['Define #[Attribute] class Role and read via ReflectionClass'],
            starterCode: '<?php\ndeclare(strict_types=1);\n#[Attribute]\nfinal readonly class Role { public function __construct(public string $name) {} }\nfinal class AdminPanel {}\necho "\\n";',
            hint: 'Add #[Role("super")] above AdminPanel; echo (new ReflectionClass(AdminPanel::class))->getAttributes(Role::class)[0]->newInstance()->name . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'super' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n#[Attribute]\nfinal readonly class Role { public function __construct(public string $name) {} }\n#[Role("super")]\nfinal class AdminPanel {}\necho (new ReflectionClass(AdminPanel::class))->getAttributes(Role::class)[0]->newInstance()->name . "\\n";',
            solutionExplanation: '`ReflectionClass::getAttributes` retrieves typed metadata cleanly at runtime.'
          },
          mcqs: [
            { q: 'Why did PHP 8 introduce native `#[Attribute]` metadata over `@annotation` docblock comments?', opts: ['Required for JSON', 'Real PHP classes validated by static tools/IDEs—never skipped by OPcache comment-stripping configs!', 'Faster strings', 'HTML support'], ans: 1, exp: 'In production `opcache.save_comments=0` broke comment annotations cleanly—native Attributes always remain intact!' },
            { q: 'How do you allow applying the SAME attribute twice (`#[Role("a")] #[Role("b")]`) onto one class?', opts: ['Default always', 'Combine `Attribute::TARGET_CLASS | Attribute::IS_REPEATABLE` in `#[Attribute(...)]`', 'Use arrays only', 'Not possible'], ans: 1, exp: 'Attributes are single-use per target unless `IS_REPEATABLE` is passed.' },
            { q: 'Inside `namespace App\\Domain;`, what does `new DateTimeImmutable()` look up vs `new \\DateTimeImmutable()`?', opts: ['Always global', 'Looks up `App\\Domain\\DateTimeImmutable` unless imported via `use DateTimeImmutable;` or prefixed with `\\`!', 'Always crashes', 'Searches Composer'], ans: 1, exp: 'Class names require `use` or leading `\\` inside named namespaces.' },
            { q: 'Which flag constrains an Attribute solely to class properties?', opts: ['TARGET_FIELD', 'Attribute::TARGET_PROPERTY', 'TARGET_VAR', 'TARGET_CONST'], ans: 1, exp: '`Attribute::TARGET_PROPERTY` triggers an error if misused on a class or function.' },
            { q: 'Do attributes run automatically when defining a class before Reflection accesses them?', opts: ['Yes, at parse time', 'No! PHP instantiates attributes lazily ONLY when `->newInstance()` is invoked on Reflection!', 'Runs in constructor', 'Runs on Composer dump'], ans: 1, exp: 'Zero runtime overhead until code inspects Reflection.' }
          ]
        },
        {
          id: 'php-spl-data-structures',
          title: 'Standard PHP Library (SPL) Data Structures, `SplQueue` & `WeakMap`',
          chapterTitle: 'Chapter 3: Modern OOP, Enums & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['O(1) SplQueue / SplStack vs O(n) array_shift', 'WeakMap<object, mixed> memory-safe caching', 'ArrayAccess / Countable / IteratorAggregate', 'SplPriorityQueue'],
          shortSummary: 'Eliminate O(n^2) queue bottlenecks using `SplQueue` (`O(1)` dequeue) and prevent memory leaks in object caches cleanly with PHP 8 `WeakMap`.',
          whyImportant: 'Calling `array_shift()` in a 100k BFS queue shifts EVERY element (**O(n)** per pop = **O(n^2)** total!)—using **`SplQueue`** cuts that straight down to **O(n)**!!',
          realWorldUse: 'BFS/scheduler queues, Doctrine/ORM per-entity identity caching via `WeakMap`, and custom typed collections implementing `Countable` + `IteratorAggregate`.',
          explanation: [
            '**`SplQueue`** and **`SplStack`** are built-in doubly linked structures (`enqueue`/`dequeue` in O(1) without array reindexing!).',
            '**`WeakMap`** associates metadata with object instances WITHOUT keeping them alive past garbage collection—crucial for memoizing computed values on long-running PHP workers (Octane/FrankenPHP).'
          ],
          howItWorks: 'Once external references to `$obj` drop, GC reclaims `$obj` AND clears its entry in `$weakMap` automatically!',
          syntax: '$q = new SplQueue(); $q->enqueue("job1"); $next = $q->dequeue();',
          keyRules: ['Use `SplQueue` (or index cursor) for large FIFO queues instead of `array_shift`.', 'Always index object caches in workers using `WeakMap`, never raw `[spl_object_id($o)]` strong/stale arrays!', 'Implement `IteratorAggregate` (`getIterator(): Traversable`) on clean collection classes.'],
          commonMistakes: ['Caching object metadata inside a `static $cache = []` keyed by `spl_object_id` in long-running workers—causing memory leaks AND ID reuse collisions when objects die!', 'Using `array_shift()` inside BFS loops over thousands of nodes.'],
          terminology: [{ term: 'WeakMap', definition: 'PHP 8 map keyed by objects holding weak references so entries vanish automatically when key objects are garbage-collected.' }],
          code: '<?php\ndeclare(strict_types=1);\n$q = new SplQueue();\n$q->enqueue("A"); $q->enqueue("B");\necho $q->dequeue() . "-" . $q->count() . "\\n";',
          expectedOutput: 'A-1',
          lineByLine: [{ line: '$q->dequeue()', explanation: 'Pops head item in O(1) without shifting remaining elements.' }],
          exercise: {
            title: 'SPL Queue Task Processor',
            question: 'Enqueue `"t1"`, `"t2"`, `"t3"` into `SplQueue`, dequeue once, enqueue `"t4"`, then drain remaining items into comma output printing `"t2,t3,t4"`.',
            requirements: ['Use SplQueue enqueue, dequeue, and isEmpty cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$q = new SplQueue();\necho "\\n";',
            hint: '$q->enqueue("t1"); $q->enqueue("t2"); $q->enqueue("t3"); $q->dequeue(); $q->enqueue("t4"); $out = []; while (!$q->isEmpty()) { $out[] = $q->dequeue(); } echo implode(",", $out) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 't2,t3,t4' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$q = new SplQueue();\n$q->enqueue("t1"); $q->enqueue("t2"); $q->enqueue("t3");\n$q->dequeue();\n$q->enqueue("t4");\n$out = [];\nwhile (!$q->isEmpty()) { $out[] = $q->dequeue(); }\necho implode(",", $out) . "\\n";',
            solutionExplanation: 'FIFO ordering keeps queued tasks in exact insertion sequence in O(1) time per step.'
          },
          mcqs: [
            { q: 'Why does `while ($q) { $item = array_shift($q); }` stall badly on 100,000 PHP items?', opts: ['Slow RAM', '`array_shift` re-indexes ALL remaining `N-1` array slots in `O(n)` per step—`SplQueue` runs `O(1)`!', 'GC runs every shift', 'PHP type juggling'], ans: 1, exp: 'Use `SplQueue` or move a read offset `$head++`.' },
            { q: 'What problem did PHP 8.0 `WeakMap` solve for ORMs and Octane/FrankenPHP workers?', opts: ['No SQL needed', 'Caching per-object derived state WITHOUT preventing GC from freeing dead objects once callers release them!', 'Auto JSON serializing', 'Faster sorting'], ans: 1, exp: '`WeakMap` holds weak object keys avoiding worker memory leaks.' },
            { q: 'Which single-method interface lets a collection work in BOTH `foreach ($c as $item)` AND `iterator_to_array($c)` cleanly?', opts: ['Countable', 'IteratorAggregate (`getIterator(): Traversable`)', 'ArrayAccess', 'Serializable'], ans: 1, exp: 'Returning a `yield` Generator inside `getIterator()` is clean and concise.' },
            { q: 'Can plain scalars (`"user1"`, `42`) serve as keys inside a `WeakMap`?', opts: ['Yes, any mixed key', 'No—`WeakMap` keys MUST be `object` instances (scalars live in normal arrays!).', 'Only strings', 'Only ints'], ans: 1, exp: 'Garbage collection lifetimes apply only to objects.' },
            { q: 'Does implementing `ArrayAccess` alone make `$obj` work inside `foreach` or `count($obj)`?', opts: ['Yes', 'No—`foreach` needs `Iterator`/`IteratorAggregate` and `count()` needs `Countable` independently!', 'Only count()', 'Only foreach'], ans: 1, exp: 'Compose interfaces cleanly (`IteratorAggregate, Countable`).' }
          ]
        }
      ]
    },
    {
      id: 'php-m3-intermediate',
      title: 'Module 3: Web Security, Typed JSON, Databases (PDO) & Ecosystem APIs',
      description: 'Typed JSON DTOs, PDO prepared statements & transactions, DateTimeImmutable & PCRE Regex, HTTP clients & sessions/CSRF security, Fibers/Async, and Clean PHP best practices.',
      topics: [
        {
          id: 'php-typed-json',
          title: 'HTTP/REST APIs, Typed DTO Mapping & Safe `JSON_THROW_ON_ERROR` Serialization',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['json_encode / json_decode with JSON_THROW_ON_ERROR', 'JsonSerializable interface on DTOs', 'Content-Type header & status code', 'Never unserialize() untrusted input!'],
          shortSummary: 'Build JSON REST APIs cleanly with typed DTOs implementing `JsonSerializable`, strict header setup, and zero `unserialize()` deserialization RCE risk.',
          whyImportant: 'Calling PHP **`unserialize($userInput)`** allows attackers to execute arbitrary PHP code (Object Injection POP chains!)—ALWAYS exchange data via JSON (`json_decode`)!',
          realWorldUse: 'Laravel/Symfony JSON API endpoints, webhooks, and PSR-7 response emitters.',
          explanation: [
            'Always set `header("Content-Type: application/json; charset=utf-8");` + `http_response_code(200)` BEFORE emitting JSON bytes, and encode DTOs cleanly with `JsonSerializable` (`jsonSerialize(): array`).',
            '**NEVER** pass untrusted cookies, query params, or Redis payloads from untrusted sources into `unserialize()`—use JSON exclusively!'
          ],
          howItWorks: '`json_encode($dto, JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE)` produces UTF-8 JSON without bloated `\\uXXXX` escapes.',
          syntax: 'header("Content-Type: application/json");\necho json_encode($dto, JSON_THROW_ON_ERROR);',
          keyRules: ['ALWAYS use JSON (`json_decode`)—NEVER `unserialize()` untrusted data!', 'Check `is_string($dto["email"]) && ...` on decoded arrays cleanly rather than assuming HTTP clients sent strings.', 'Implement `JsonSerializable` on domain/DTO objects so internal private secrets never accidentally leak.'],
          commonMistakes: ['Calling `json_decode($body)` without `assoc: true` / object type guards.', 'Leaving `unserialize($_COOKIE["prefs"])` open to PHP Object Injection RCE!'],
          terminology: [{ term: 'JsonSerializable', definition: 'Built-in PHP interface exposing `jsonSerialize(): mixed` controlling exact JSON output of classes.' }],
          code: '<?php\ndeclare(strict_types=1);\nfinal readonly class UserDto implements JsonSerializable {\n    public function __construct(public int $id, public string $name, private string $secret) {}\n    public function jsonSerialize(): array { return ["id" => $this->id, "name" => $this->name]; }\n}\necho json_encode(new UserDto(1, "Ada", "top-secret"), JSON_THROW_ON_ERROR) . "\\n";',
          expectedOutput: '{"id":1,"name":"Ada"}',
          lineByLine: [{ line: 'public function jsonSerialize(): array', explanation: 'Excludes `$this->secret` explicitly while formatting clean public JSON.' }],
          exercise: {
            title: 'JsonSerializable Safe DTO Response',
            question: 'Write `ApiResp implements JsonSerializable` with `public bool $ok, public int $code, private string $debugNote` returning `["ok" => $this->ok, "code" => $this->code]`, and print `json_encode(new ApiResp(true, 201, "internal"), JSON_THROW_ON_ERROR)`.',
            requirements: ['Implement JsonSerializable omitting private debugNote field'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfinal readonly class ApiResp implements JsonSerializable {\n    public function __construct(public bool $ok, public int $code, private string $debug) {}\n    public function jsonSerialize(): array { return []; }\n}\necho json_encode(new ApiResp(true, 201, "internal"), JSON_THROW_ON_ERROR) . "\\n";',
            hint: 'return ["ok" => $this->ok, "code" => $this->code];',
            testCases: [{ input: '(none)', expectedOutput: '{"ok":true,"code":201}' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfinal readonly class ApiResp implements JsonSerializable {\n    public function __construct(public bool $ok, public int $code, private string $debug) {}\n    public function jsonSerialize(): array { return ["ok" => $this->ok, "code" => $this->code]; }\n}\necho json_encode(new ApiResp(true, 201, "internal"), JSON_THROW_ON_ERROR) . "\\n";',
            solutionExplanation: '`JsonSerializable` enforces clean API schema boundaries excluding internal diagnostics.'
          },
          mcqs: [
            { q: 'Why MUST `unserialize($userCookie)` NEVER execute on untrusted client data in PHP?', opts: ['Slow RAM', 'PHP Object Injection lets attackers instantiate arbitrary gadget classes triggering Remote Code Execution (RCE)!', 'Missing JSON flag', 'Deprecated in PHP 8'], ans: 1, exp: 'Use strictly typed `json_decode(..., JSON_THROW_ON_ERROR)` instead.' },
            { q: 'Which flag keeps non-ASCII Unicode emojis/text clean in `json_encode` without `\\u1f680` escaping?', opts: ['JSON_PRETTY_PRINT', 'JSON_UNESCAPED_UNICODE', 'JSON_THROW_ON_ERROR', 'JSON_NUMERIC_CHECK'], ans: 1, exp: 'Pair `JSON_THROW_ON_ERROR | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES` for crisp JSON!' },
            { q: 'What problem hits `JSON_NUMERIC_CHECK` inside `json_encode(["zip" => "07030", "phone" => "1e5"])`?!', opts: ['Throws syntax error', 'Corrupts string IDs/ZIP codes by converting `"07030"` into number `7030` (losing leading zero!) and `"1e5"` into `100000`!', 'Faster encode', 'Drops keys'], ans: 1, exp: 'Keep numeric types explicitly typed inside PHP rather than using `JSON_NUMERIC_CHECK`.' },
            { q: 'How do PHP REST handlers read raw JSON request bodies sent via POST `application/json`?', opts: ['$_POST', 'file_get_contents("php://input")', '$_REQUEST', '$_GET'], ans: 1, exp: '`$_POST` populates only form-encoded/multipart payloads—read raw JSON cleanly from `php://input`.' },
            { q: 'What HTTP header prevents browsers sniffing HTML/XSS inside uploaded text or JSON API responses?', opts: ['Access-Control-Max-Age', 'X-Content-Type-Options: nosniff paired with explicit `Content-Type: application/json`', 'Expires', 'ETag'], ans: 1, exp: '`nosniff` blocks MIME-confusion XSS attacks.' }
          ]
        },
        {
          id: 'php-pdo-security',
          title: 'Databases with PDO (`prepare`/`execute`), Disabling Emulation & Security Essentials',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['PDO ATTR_EMULATE_PREPARES => false!', 'Prepared statements vs SQL injection', 'PDO ERRMODE_EXCEPTION & transactions', 'password_hash (Argon2id/Bcrypt), CSRF & XSS'],
          shortSummary: 'Secure PHP database and auth pipelines cleanly using native PDO prepared statements (`ATTR_EMULATE_PREPARES => false`), `password_hash`, CSRF tokens, and XSS escaping.',
          whyImportant: 'Default MySQL PDO can EMULATE prepared statements client-side unless `PDO::ATTR_EMULATE_PREPARES => false` forces genuine server-side prepared statements!',
          realWorldUse: 'Production MySQL/PostgreSQL/SQLite PHP queries, secure user login (`password_hash`/`password_verify`), and CSRF protection.',
          explanation: [
            'Configure PDO securely once at boot: `PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION`, `PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC`, and **`PDO::ATTR_EMULATE_PREPARES => false`** so bound parameters are sent separately at protocol level!',
            'Hash passwords ONLY with **`password_hash($pwd, PASSWORD_DEFAULT)`** + **`password_verify($pwd, $hash)`** (NEVER `md5`/`sha256`!), and escape HTML output cleanly with `htmlspecialchars(..., ENT_QUOTES, "UTF-8")`!'
          ],
          howItWorks: 'Wrap multi-query updates inside `$pdo->beginTransaction(); ... $pdo->commit();` with `$pdo->rollBack()` inside `catch`!',
          syntax: '$stmt = $pdo->prepare("SELECT id, email FROM users WHERE id = :id");\n$stmt->execute(["id" => $uid]);',
          keyRules: ['ALWAYS use PDO prepared statements (`prepare`/`execute`) for ANY dynamic SQL data.', 'Set `PDO::ATTR_EMULATE_PREPARES => false` for genuine database-level prepared separation.', 'Use `password_hash($p, PASSWORD_DEFAULT)` + `password_verify`—NEVER MD5/SHA1/SHA256 for user passwords!'],
          commonMistakes: ['Interpolating `ORDER BY $col` directly without allowlisting column names (`in_array($col, ["name", "created_at"], true)`—SQL prepared params ONLY bind values, NOT column/table names!).', 'Calling `md5($password)` instead of `password_hash`.'],
          terminology: [{ term: 'ATTR_EMULATE_PREPARES => false', definition: 'PDO option forcing real database server prepared execution instead of PHP client interpolation.' }],
          code: '<?php\ndeclare(strict_types=1);\n$allowedSort = ["created_at", "price"];\n$reqSort = "price; DROP TABLE users";\n$safeCol = in_array($reqSort, $allowedSort, true) ? $reqSort : "created_at";\necho "SELECT id FROM items ORDER BY $safeCol\\n";',
          expectedOutput: 'SELECT id FROM items ORDER BY created_at',
          lineByLine: [{ line: 'in_array($reqSort, $allowedSort, true)', explanation: 'Allowlists sort columns safely because SQL prepared `?` cannot parameterize column identifiers!' }],
          exercise: {
            title: 'Password Hash Verification & Sort Allowlist',
            question: 'Hash `"Secret#2026"` with `password_hash(..., PASSWORD_DEFAULT)`, verify matching vs wrong string via `password_verify`, and print `"true false"`.',
            requirements: ['Use native PHP password_hash and password_verify'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$hash = password_hash("Secret#2026", PASSWORD_DEFAULT);\n// Verify matching and mismatching passwords -> print "true false"\n',
            hint: 'echo (password_verify("Secret#2026", $hash) ? "true" : "false") . " " . (password_verify("wrong", $hash) ? "true" : "false") . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'true false' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$hash = password_hash("Secret#2026", PASSWORD_DEFAULT);\necho (password_verify("Secret#2026", $hash) ? "true" : "false") . " " . (password_verify("wrong", $hash) ? "true" : "false") . "\\n";',
            solutionExplanation: '`password_hash` embeds random salt and work factor automatically; `password_verify` verifies in constant time.'
          },
          mcqs: [
            { q: 'Why CAN\'T PDO `?` prepared statement placeholders fix SQL injection in `ORDER BY ?` or table names?', opts: ['PDO bug', 'SQL syntax allows bind parameters strictly for scalar DATA values, never identifiers/keywords—strictly **allowlist** column/direction strings!', 'Strings work', 'Postgres allows it'], ans: 1, exp: 'Map user sort keys via strict `match` or `in_array($col, $ALLOWED, true)` allowlists!' },
            { q: 'Why disable PDO MySQL client emulation via `PDO::ATTR_EMULATE_PREPARES => false`?', opts: ['Faster syntax', 'Forces true wire-protocol separation between SQL query AST and user data values on the DB server!', 'Required for SQLite', 'Enables ORM'], ans: 1, exp: 'Real prepared statements eliminate multi-byte encoding bypasses completely.' },
            { q: 'Why does `password_hash($pwd, PASSWORD_DEFAULT)` beat `hash("sha256", $salt . $pwd)` dramatically?', opts: ['Shorter output', 'Uses intentionally slow adaptive Bcrypt/Argon2 cost factors resisting GPU brute-force + handles random salts cleanly!', 'Faster check', 'Reversible'], ans: 1, exp: 'Passwords need slow memory/compute-hard KDFs, never fast hashes.' },
            { q: 'What critical cookie flag blocks JavaScript (`document.cookie`) from stealing PHP session IDs via XSS?', opts: ['SameSite=None', 'HttpOnly (alongside `Secure` over HTTPS and `SameSite=Lax`/`Strict`)', 'Domain=*', 'Max-Age'], ans: 1, exp: '`httponly: true` shields session cookies from JS reads.' },
            { q: 'Wait—when wrapping PDO SQL writes in `$pdo->beginTransaction()`, what ensures rollback happens on BOTH failures AND thrown `Throwable`s?', opts: ['Nothing needed', '`try { ... $pdo->commit(); } catch (Throwable $e) { if ($pdo->inTransaction()) { $pdo->rollBack(); } throw $e; }`', 'Auto-rollback', 'sleep()'], ans: 1, exp: 'Check `inTransaction()` before rolling back and rethrowing!' }
          ]
        },
        {
          id: 'php-dates-regex',
          title: '`DateTimeImmutable`, Timezones (`UTC`) & Safe `preg_match` / `preg_replace_callback`',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['DateTimeImmutable vs mutable DateTime trap!', 'DateTimeZone("UTC") storage best practice', 'preg_match strict === 1 check', 'PCRE backtrack limits & timeouts'],
          shortSummary: 'Eliminate subtle mutation bugs using **`DateTimeImmutable`**, store UTC timestamps explicitly, and check `preg_match(...) === 1` strictly.',
          whyImportant: 'Classic bug: `$expiry = $now->modify("+1 day")` on mutable `DateTime` MUTATES `$now` too! **`DateTimeImmutable`** returns a clean new copy without side effects!',
          realWorldUse: 'JWT/OTP expiration calculations, ISO-8601 logs (`DateTimeInterface::ATOM`), and token regex extractors.',
          explanation: [
            'NEVER instantiate mutable `new DateTime()` when passing timestamps around—ALWAYS use **`new DateTimeImmutable(..., new DateTimeZone("UTC"))`** so `.modify("+7 days")` leaves the original timestamp untouched!',
            'Remember `preg_match($pat, $str, $matches)` returns **`1`** (matched), **`0`** (no match), or **`false`** (regex engine error)—check `=== 1` explicitly!'
          ],
          howItWorks: 'Wrap `preg_replace_callback` rather than deprecated `/e` eval modifiers cleanly.',
          syntax: '$now = new DateTimeImmutable("2026-05-09", new DateTimeZone("UTC"));\n$next = $now->modify("+1 day");',
          keyRules: ['Use `DateTimeImmutable` everywhere—NEVER mutable `DateTime`.', 'Store/compute backend timestamps in UTC (`DateTimeZone("UTC")`), formatting to user timezones strictly at UI display.', 'Test `preg_match(...) === 1` strictly (not bare truthiness).'],
          commonMistakes: ['Writing `$end = $start->modify("+30 minutes")` when `$start` is mutable `DateTime` (`$start === $end`!).', 'Skipping `=== 1` checks on `preg_match` missing PCRE errors (`false`).'],
          terminology: [{ term: 'DateTimeImmutable', definition: 'PHP value-like timestamp returning fresh instances cleanly on `.modify()`, `.add()`, and `.setTimezone()`.' }],
          code: '<?php\ndeclare(strict_types=1);\n$base = new DateTimeImmutable("2026-05-09", new DateTimeZone("UTC"));\n$tomorrow = $base->modify("+1 day");\necho $base->format("Y-m-d") . " -> " . $tomorrow->format("Y-m-d") . "\\n";',
          expectedOutput: '2026-05-09 -> 2026-05-10',
          lineByLine: [{ line: '$tomorrow = $base->modify("+1 day");', explanation: 'Creates brand-new `DateTimeImmutable` leaving `$base` unchanged at `2026-05-09`!' }],
          exercise: {
            title: 'Immutable Expiry & Strict Regex Group Parser',
            question: 'Verify `"v3.14"` via `preg_match("/^v(\\d+)\\.(\\d+)$/", $ver, $m) === 1` printing `"3.14"`, and add `+2 days` to immutable `2026-12-10` UTC -> print `"3.14 2026-12-12"`.',
            requirements: ['Use DateTimeImmutable and strict preg_match === 1'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$ver = "v3.14";\n$d = new DateTimeImmutable("2026-12-10", new DateTimeZone("UTC"));\n// Strict preg_match === 1 and immutable modify("+2 days")\n',
            hint: '$ok = preg_match("/^v(\\\\d+)\\\\.(\\\\d+)$/", $ver, $m) === 1 ? "{$m[1]}.{$m[2]}" : "bad"; echo "$ok " . $d->modify("+2 days")->format("Y-m-d") . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '3.14 2026-12-12' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$ver = "v3.14";\n$d = new DateTimeImmutable("2026-12-10", new DateTimeZone("UTC"));\n$ok = preg_match("/^v(\\d+)\\.(\\d+)$/", $ver, $m) === 1 ? "{$m[1]}.{$m[2]}" : "bad";\necho "$ok " . $d->modify("+2 days")->format("Y-m-d") . "\\n";',
            solutionExplanation: '`DateTimeImmutable` leaves `$d` safe while `=== 1` guards regex matches accurately.'
          },
          mcqs: [
            { q: 'What bug happens when `$exp = $issuedAt->modify("+1 hour");` executes if `$issuedAt` is `new DateTime()`?', opts: ['Copies safely', 'BOTH `$issuedAt` AND `$exp` advance `+1 hour` because `DateTime` mutates in place—use `DateTimeImmutable`!', 'Compile error', 'Loses timezone'], ans: 1, exp: 'Always reach for `DateTimeImmutable` across functions and entities.' },
            { q: 'Why check `preg_match(...) === 1` instead of `if (preg_match(...))`?', opts: ['No reason', '`preg_match` returns `1` on match, `0` on mismatch, AND `false` on PCRE limit error—`=== 1` distinguishes match cleanly!', 'Faster regex', 'Returns array'], ans: 1, exp: 'Also watch PCRE backtrack exhaustion on untrusted user regexes.' },
            { q: 'Which constant formats clean ISO-8601 / RFC-3339 API timestamps in PHP?', opts: ['DateTimeInterface::ATOM', '"YYYY-MM-DD"', 'DateTime::SHORT', 'DATE_LOCAL'], ans: 0, exp: '`DateTimeInterface::ATOM` emits standard `2026-12-11T10:30:00+00:00` cleanly.' },
            { q: 'Why avoid legacy `strtotime()` on ambiguous localized dates like `"04/05/2026"`?', opts: ['Deprecated', 'Ambiguous US `MM/DD` vs EU `DD/MM` ordering—parse explicit format via `DateTimeImmutable::createFromFormat("d/m/Y", $s)`!', 'Returns null always', 'Requires timezone'], ans: 1, exp: '`createFromFormat` guarantees unambiguous calendar parsing.' },
            { q: 'Which flag tells PCRE (`preg_match`) to treat the pattern and subject safely as UTF-8 multi-byte characters?', opts: ['/i', '/u (PCRE UTF-8 modifier!)', '/m', '/s'], ans: 1, exp: '`/u` ensures regex `.` and character classes match full Unicode code points cleanly.' }
          ]
        },
        {
          id: 'php-generators-fibers-clean',
          title: 'Generators (`yield`), Iterators, PHP 8.1 Fibers & Clean Best Practices',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Memory-flat streaming with `yield`', 'SPL Iterators & lazy pipelines', 'PHP 8.1 Fibers (RevoltPHP / Amp async)', 'Clean PHP 8 architecture rules'],
          shortSummary: 'Process massive streams in constant O(1) RAM using `yield` generators, understand PHP 8.1 Fibers powering async runtimes, and apply Clean PHP engineering practices.',
          whyImportant: 'Reading 1,000,000 database/CSV rows into a PHP `array` hits `memory_limit` instantly—a `yield` generator processes them smoothly in **2 MB RAM**!',
          realWorldUse: 'Large CSV/report streaming exports, pagination cursors (`yield $row;`), and async PHP (Amp/ReactPHP/FrankenPHP).',
          explanation: [
            'Any function containing **`yield`** becomes a lazy `Generator` suspending between items without building huge arrays in memory—ideal for `exportCsv()` endpoints and DB cursor batches!',
            'PHP 8.1 added lightweight **Fibers** allowing libraries like Amp and ReactPHP to run non-blocking concurrent HTTP/DB I/O cleanly with flat sequential syntax.'
          ],
          howItWorks: 'Pair `declare(strict_types=1)`, `readonly` DTOs, `Enum`s, `PDO` prepared statements, and `JSON_THROW_ON_ERROR` into crisp single-responsibility services.',
          syntax: 'function seq(int $n): Generator { for ($i = 0; $i < $n; $i++) yield $i; }',
          keyRules: ['Use `yield` generators when exporting or streaming unbounded DB/CSV batches.', 'Keep business services independent of superglobals (`$_GET`/`$_POST` passed as typed DTOs instead!).', 'Eliminate legacy functions (`mysql_*`, `eval`, `extract($_POST)`, dynamic `$$var` variable variables!).'],
          commonMistakes: ['Calling `extract($_POST)` overwriting local security variables `$isAdmin = true` via crafted form fields!!', 'Attempting to iterate the same exhausted `Generator` twice without regenerating it.'],
          terminology: [{ term: 'extract($_POST) Vulnerability', definition: 'Insecure legacy PHP habit turning attacker request keys straight into local variables.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction fibGen(int $count): Generator {\n    [$a, $b] = [0, 1];\n    for ($i = 0; $i < $count; $i++) {\n        yield $a;\n        [$a, $b] = [$b, $a + $b];\n    }\n}\necho implode(",", iterator_to_array(fibGen(6))) . "\\n";',
          expectedOutput: '0,1,1,2,3,5',
          lineByLine: [{ line: 'yield $a;', explanation: 'Suspends generator emitting each Fibonacci integer lazily in O(1) heap space.' }],
          exercise: {
            title: 'Lazy Generator Filtered Even Stream',
            question: 'Write `evenGen(int $max): Generator` yielding evens `0..$max` inclusively via `yield $i`, convert to comma string with `implode(",", iterator_to_array(evenGen(6)))`, and print `"0,2,4,6"`.',
            requirements: ['Use Generator yield return type cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction evenGen(int $max): Generator {\n    // Yield 0, 2, ... up to $max\n    yield 0;\n}\necho implode(",", iterator_to_array(evenGen(6))) . "\\n";',
            hint: 'for ($i = 0; $i <= $max; $i += 2) { yield $i; }',
            testCases: [{ input: '(none)', expectedOutput: '0,2,4,6' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction evenGen(int $max): Generator {\n    for ($i = 0; $i <= $max; $i += 2) {\n        yield $i;\n    }\n}\necho implode(",", iterator_to_array(evenGen(6))) . "\\n";',
            solutionExplanation: 'Generators yield values cleanly on demand without pre-allocating an array.'
          },
          mcqs: [
            { q: 'Why NEVER call `extract($_GET)` or `extract($_POST)` in PHP?', opts: ['Deprecated syntax', 'Attacker-controlled query/body keys silently overwrite sensitive local variables like `$isAdmin` or `$userId`!', 'Slower OPcache', 'Breaks strict_types'], ans: 1, exp: 'Read explicit allowlisted keys into typed DTOs instead.' },
            { q: 'How does replacing `return $millionRowsArray;` with `yield $row;` rescue a CSV export script hitting `Allowed memory size exhausted`?', opts: ['Increases RAM limit', 'Streams one row at a time reusing tiny constant O(1) memory rather than storing 1M arrays at once!', 'Uses Fibers automatically', 'Compresses bytes'], ans: 1, exp: 'Generators make memory usage flat regardless of row count.' },
            { q: 'What happens if you `foreach ($gen as $x)` TWICE on the exact same `Generator` instance?', opts: ['Loops cleanly twice', 'Throws `Exception: Cannot traverse an already closed generator` on the second loop!', 'Resets to index 0', 'Infinite loop'], ans: 1, exp: 'Generators are single-pass forward iterators.' },
            { q: 'What runtime role do PHP 8.1 `Fiber`s play inside async ecosystems like RevoltPHP / Amp?', opts: ['UI templates', 'Cooperative stackful lightweight coroutines suspending/resuming on non-blocking I/O cleanly without callbacks!', 'Multi-core threads', 'SQL optimizer'], ans: 1, exp: 'Fibers decouple async sockets cleanly via structured cooperative switching.' },
            { q: 'Why pass PSR-7 `ServerRequestInterface` or typed DTOs into Controllers instead of reading raw `$_GET`/`$_POST` deep inside models?', opts: ['No global access', 'Keeps domain services pure and trivially unit-testable in PHPUnit without mocking global HTTP superglobals!', 'Required by PDO', 'OPcache requirement'], ans: 1, exp: 'Isolate superglobals strictly at the outer HTTP adapter.' }
          ]
        },
        {
          id: 'php-sessions-auth-csrf-xss',
          title: 'Web Security: Sessions, Password Hashing (`Argon2id`), CSRF Tokens & XSS Encoding',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['password_hash / password_verify timing-safe check', 'session_regenerate_id(true) on privilege change', 'hash_equals() constant-time CSRF check', 'htmlspecialchars ENT_QUOTES + HttpOnly cookies'],
          shortSummary: 'Eliminate top OWASP PHP vulnerabilities: hash credentials with `password_hash`, rotate session IDs at login, check CSRF tokens via `hash_equals`, and escape HTML with `htmlspecialchars`.',
          whyImportant: 'One missing `htmlspecialchars()` leaks user session cookies via XSS, and plain `===` string comparison leaks secret HMAC/CSRF tokens byte-by-byte via timing attacks—use **`hash_equals`**!',
          realWorldUse: 'Authentication middlewares, checkout CSRF guards, and server-rendered admin templates.',
          explanation: [
            'Rotate session identifiers on login (`session_regenerate_id(true)`) with `httponly: true, secure: true, samesite: "Lax"` cookie flags to block session fixation.',
            'Verify secrets & CSRF tokens ONLY via constant-time **`hash_equals($expected, $actual)`** so early byte mismatches cannot leak timing clues.'
          ],
          howItWorks: '`password_hash($pw, PASSWORD_DEFAULT)` embeds automatic per-user cryptographic salt + algorithm cost directly inside one stored string.',
          syntax: '$ok = password_verify($input, $hash) && hash_equals($_SESSION["csrf"], $postedToken);',
          keyRules: ['Never hash passwords with `md5()` or `sha256()`—ALWAYS use `password_hash(..., PASSWORD_DEFAULT)`.', 'Always check CSRF tokens & HMAC signatures with `hash_equals()`, never `===`.', 'Escape dynamic HTML text strictly with `htmlspecialchars($s, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8")`.'],
          commonMistakes: ['Comparing CSRF/HMAC signatures via `$sig === $expected` allowing timing side-channel forgery!', 'Trusting client cookies without server session lookup or HMAC verification.'],
          terminology: [
            { term: 'hash_equals', definition: 'Constant-time string comparison preventing attackers from deducing secret bytes via response latency.' },
            { term: 'Session Fixation', definition: 'Attack mitigated cleanly by calling `session_regenerate_id(true)` immediately after login succeeds.' }
          ],
          code: '<?php\ndeclare(strict_types=1);\n$safeHtml = htmlspecialchars("<script>alert(1)</script>", ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8");\n$tokenOk = hash_equals("tok_9a", "tok_9a");\necho $safeHtml . " " . ($tokenOk ? "SAFE" : "FAIL") . "\\n";',
          expectedOutput: '&lt;script&gt;alert(1)&lt;/script&gt; SAFE',
          lineByLine: [{ line: 'htmlspecialchars(..., ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8")', explanation: 'Encodes `<`, `>`, `"`, `\'` neutralizing inline script & attribute injection cleanly.' }],
          exercise: {
            title: 'Constant-Time Token & HTML Escape Helper',
            question: 'Write `renderBadge(string $raw, string $csrfA, string $csrfB): string` returning `"DENIED"` unless `hash_equals($csrfA, $csrfB)`, else returning `htmlspecialchars($raw, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8")`. Test matched (`"<b>Hi</b>"`, `"abc"`, `"abc"`) and mismatched (`"x"`, `"abc"`, `"abd"`).',
            requirements: ['Use hash_equals and htmlspecialchars cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction renderBadge(string $raw, string $a, string $b): string {\n    return "";\n}\necho renderBadge("<b>Hi</b>", "abc", "abc") . "|" . renderBadge("x", "abc", "abd") . "\\n";',
            hint: 'if (!hash_equals($a, $b)) { return "DENIED"; } return htmlspecialchars($raw, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8");',
            testCases: [{ input: '(none)', expectedOutput: '&lt;b&gt;Hi&lt;/b&gt;|DENIED' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction renderBadge(string $raw, string $a, string $b): string {\n    if (!hash_equals($a, $b)) {\n        return "DENIED";\n    }\n    return htmlspecialchars($raw, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8");\n}\necho renderBadge("<b>Hi</b>", "abc", "abc") . "|" . renderBadge("x", "abc", "abd") . "\\n";',
            solutionExplanation: 'Combines constant-time CSRF check with strict UTF-8 HTML entity encoding.'
          },
          mcqs: [
            { q: 'Why MUST HMAC / CSRF token verification use `hash_equals($expected, $provided)` rather than `$expected === $provided`?', opts: ['Strict === throws warnings', 'Plain `===` exits early on the first wrong byte, leaking valid secret prefixes via timing measurement!', 'Case conversion', 'Needs strict_types=1'], ans: 1, exp: '`hash_equals` runs in constant time over the string length.' },
            { q: 'What MUST run right after verifying `$user` credentials cleanly during `login()`?', opts: ['session_destroy()', '`session_regenerate_id(true);` deleting the pre-login session ID to stop Session Fixation!', 'setcookie("uid", $id)', 'md5($id)'], ans: 1, exp: 'Regenerating session ID binds the post-auth session cleanly.' },
            { q: 'Does `password_verify($plain, $storedHash)` require passing the original salt separately?', opts: ['Yes, 3rd arg', 'No—`password_hash()` embeds algorithm ID, cost factor, and salt directly inside the returned string cleanly!', 'Only for Argon2', 'Salts globally'], ans: 1, exp: 'Store the single opaque output of `password_hash()` cleanly.' },
            { q: 'Why pass `ENT_QUOTES` explicitly inside `htmlspecialchars($val, ENT_QUOTES | ENT_SUBSTITUTE, "UTF-8")`?', opts: ['Encodes spaces', 'In older/attribute contexts without `ENT_QUOTES`, unescaped single quotes (`\'`) could break `<input value=\'...\'>`!', 'Needed by JSON', 'Converts emoji'], ans: 1, exp: 'Always pass `ENT_QUOTES | ENT_SUBSTITUTE` + UTF-8 cleanly.' },
            { q: 'Why set cookie attribute `HttpOnly = true` on session cookies?', opts: ['Forces HTTPS', 'Prevents browser JavaScript (`document.cookie`) from stealing session tokens even if minor script injection exists!', 'Compresses header', 'Extends TTL'], ans: 1, exp: 'Pair `HttpOnly` + `Secure` (HTTPS-only) + `SameSite=Lax` cleanly.' }
          ]
        },
        {
          id: 'php-http-curl-streams',
          title: 'HTTP Clients (Guzzle / Symfony HttpClient / cURL), Timeouts & Retries',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Why never call bare curl_exec without timeouts', 'CURLOPT_CONNECTTIMEOUT + CURLOPT_TIMEOUT', 'TLS peer verification ALWAYS enabled', 'Bounded jittered backoff & circuit breaking'],
          shortSummary: 'Issue outbound REST/webhook calls safely in PHP using explicit connect/request timeouts, verified TLS certificates, and bounded backoff retries on 5xx errors.',
          whyImportant: 'Calling `file_get_contents("https://slow-api.com")` or raw `curl_init` WITHOUT **`CURLOPT_TIMEOUT`** hangs a PHP-FPM worker slot forever (`default_socket_timeout = 60s`), taking down your whole site cleanly during upstream hiccups!',
          realWorldUse: 'Stripe/payment webhooks, microservice HTTP clients (`Http::timeout(5)->retry(3, 100)`), and OAuth token exchanges.',
          explanation: [
            'Set BOTH connection timeout (`CURLOPT_CONNECTTIMEOUT`) and total ceiling timeout (`CURLOPT_TIMEOUT`), plus strict `CURLOPT_SSL_VERIFYPEER => true` (never disable TLS verification in production!).',
            'Use bounded retries with jitter ONLY on idempotent requests (`GET`/`PUT`/Idempotency-Key `POST`) encountering `429`/`503`/network drops—never blindly retry `400 Bad Request`!'
          ],
          howItWorks: 'Always inspect BOTH `curl_errno($ch)` (transport failure) AND HTTP status code (`CURLINFO_HTTP_CODE >= 400`).',
          syntax: 'curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 3, CURLOPT_TIMEOUT => 10]);',
          keyRules: ['Set connect AND total timeouts on EVERY external HTTP request.', 'NEVER set `CURLOPT_SSL_VERIFYPEER => false` to silence local SSL cert issues.', 'Check transport errors BEFORE decoding HTTP JSON bodies.'],
          commonMistakes: ['Setting `CURLOPT_SSL_VERIFYPEER => false` during local testing and shipping it into production (trivially MitM-intercepted!).', 'Retrying non-idempotent payment `POST` requests without an `Idempotency-Key` header (double-charging users!).'],
          terminology: [{ term: 'FPM Worker Exhaustion', definition: 'Slow/hanging upstream HTTP calls tying up all limited PHP-FPM child worker processes cleanly bringing down healthy endpoints too.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction shouldRetry(int $status, int $attempt, int $max): bool {\n    return $attempt < $max && ($status === 429 || $status >= 500);\n}\necho (shouldRetry(503, 1, 3) ? "RETRY" : "STOP") . " " . (shouldRetry(400, 1, 3) ? "RETRY" : "STOP") . "\\n";',
          expectedOutput: 'RETRY STOP',
          lineByLine: [{ line: '$status === 429 || $status >= 500', explanation: 'Limits retries strictly to transient overload/server faults, never client 4xx validation mistakes.' }],
          exercise: {
            title: 'Exponential Backoff Delay + HTTP Classification',
            question: 'Write `backoffMs(int $attempt): int` returning `100 * (2 ** $attempt)` capped cleanly at `min(1600, ...)` (`attempt 0->100, 2->400, 5->1600`). Print values for `0,2,5` joined by commas.',
            requirements: ['Cap exponential backoff cleanly with min()'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction backoffMs(int $attempt): int {\n    return 0;\n}\necho implode(",", array_map(backoffMs(...), [0, 2, 5])) . "\\n";',
            hint: 'return (int) min(1600, 100 * (2 ** $attempt));',
            testCases: [{ input: '(none)', expectedOutput: '100,400,1600' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction backoffMs(int $attempt): int {\n    return (int) min(1600, 100 * (2 ** $attempt));\n}\necho implode(",", array_map(backoffMs(...), [0, 2, 5])) . "\\n";',
            solutionExplanation: 'Capping retry waits protects both upstream servers and local worker pool timeouts.'
          },
          mcqs: [
            { q: 'Why does skipping `CURLOPT_TIMEOUT` on a third-party webhook inside PHP-FPM bring down UNRELATED site pages?', opts: ['Blocks SQLite', 'Hanging outbound requests keep scarce PHP-FPM worker processes tied up until max_children saturates!', 'Consumes disk space', 'Clears OPcache'], ans: 1, exp: 'Every outbound socket MUST enforce short explicit timeouts.' },
            { q: 'What security flaw opens if a developer adds `CURLOPT_SSL_VERIFYPEER => false`?', opts: ['Slower handshake', 'Disables TLS certificate authenticity checks, allowing invisible Man-in-the-Middle token theft!', 'Forces HTTP/1.0', 'Truncates JSON'], ans: 1, exp: 'Configure proper CA bundles (`cacert.pem`); NEVER turn off peer verification.' },
            { q: 'Should your HTTP client retry an HTTP `422 Unprocessable Entity` validation error cleanly?', opts: ['Yes, 3 times', 'No! Deterministic 4xx client errors fail identically every retry—waste of quota and latency!', 'Only with POST', 'With longer sleep'], ans: 1, exp: 'Retry only transient transport errors, 429, or 5xx responses on idempotent calls.' },
            { q: 'Why attach a deterministic `Idempotency-Key` header whenever retrying a payment `POST` API call?', opts: ['Faster DNS', 'Ensures a timeout followed by a clean retry never charges the customer twice!', 'Avoids JSON headers', 'Required by PHP 8'], ans: 1, exp: 'Payment APIs deduplicate repeated `POST` retries cleanly using `Idempotency-Key`.' },
            { q: 'Does `curl_exec($ch)` returning a response string mean the HTTP API succeeded (`200`)?', opts: ['Yes, non-false means 200', 'No! A 404 or 500 JSON error body still returns a truthy string—always check `curl_getinfo($ch, CURLINFO_HTTP_CODE)`!', 'Throws Exception', 'Returns empty'], ans: 1, exp: 'Check BOTH `curl_errno` and HTTP status codes.' }
          ]
        },
        {
          id: 'php-file-uploads-streams',
          title: 'Safe File Uploads, MIME Verification & Streaming Downloads',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Never trust $_FILES["type"] header!', 'finfo(FILEINFO_MIME_TYPE) magic-byte check', 'Random UUID storage names outside webroot', 'fpassthru / stream_copy_to_stream O(1) RAM'],
          shortSummary: 'Accept user file uploads safely by checking magic bytes with `finfo`, storing files under generated random names outside public `public/`, and streaming downloads cleanly.',
          whyImportant: 'Attackers upload `shell.php` spoofed with `Content-Type: image/png` into `/public/uploads/` and visit it directly (`GET /uploads/shell.php`) to hijack servers (**Remote Code Execution**)!',
          realWorldUse: 'Avatar upload endpoints, invoice PDF downloads, and S3 pre-signed multipart streams.',
          explanation: [
            'Validate uploaded files cleanly by reading real file signatures via **`finfo_file` (`FILEINFO_MIME_TYPE`)**, clamping size (`<= maxBytes`), and writing to an allowlisted extension with a random UUID filename **outside** public docroot (or onto private S3)!',
            'When serving private downloads cleanly, stream via `fopen("rb")` + `fpassthru()` (with `X-Content-Type-Options: nosniff` + `Content-Disposition: attachment`) without reading multi-hundred-MB files into memory.'
          ],
          howItWorks: '`$_FILES["file"]["type"]` and client extensions are attacker-controlled HTTP headers—NEVER rely on them for security!',
          syntax: '$ext = ["image/png" => "png", "image/jpeg" => "jpg"][$mime] ?? throw new InvalidArgumentException("Bad MIME");',
          keyRules: ['Store uploads outside `public/` (or in object storage like S3/R2) never executable by PHP-FPM.', 'Derive saved extension ONLY from validated `finfo` MIME allowlist, never user filenames!', 'Send `X-Content-Type-Options: nosniff` on user-uploaded download responses.'],
          commonMistakes: ['Saving user uploads into `public/uploads/$_FILES["f"]["name"]` allowing `.php` execution or XSS `.svg` uploads!', 'Checking only `str_ends_with($name, ".jpg")` instead of `finfo` MIME allowlist!'],
          terminology: [{ term: 'Magic-Byte MIME Check', definition: 'Inspecting leading file header bytes (`finfo`) rather than trusting HTTP request headers or filenames.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction pickExt(string $mime): string {\n    $map = ["image/png" => "png", "application/pdf" => "pdf"];\n    return $map[$mime] ?? "REJECT";\n}\necho pickExt("image/png") . " " . pickExt("application/x-php") . "\\n";',
          expectedOutput: 'png REJECT',
          lineByLine: [{ line: '$map[$mime] ?? "REJECT"', explanation: 'Strictly allowlists server-derived extensions from detected MIME type cleanly.' }],
          exercise: {
            title: 'Allowlisted Upload Filename Generator',
            question: 'Write `safeStoreName(string $mime, string $id): string` mapping `"image/png" => "png"` and `"image/webp" => "webp"`, returning `"{$id}.{$ext}"` or `"REJECT"` for anything else. Test `("image/webp", "u42")` and `("text/html", "u9")`.',
            requirements: ['Use strict MIME allowlist ignoring caller filenames'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction safeStoreName(string $mime, string $id): string {\n    return "REJECT";\n}\necho safeStoreName("image/webp", "u42") . "|" . safeStoreName("text/html", "u9") . "\\n";',
            hint: '$ext = ["image/png" => "png", "image/webp" => "webp"][$mime] ?? null; return $ext ? "$id.$ext" : "REJECT";',
            testCases: [{ input: '(none)', expectedOutput: 'u42.webp|REJECT' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction safeStoreName(string $mime, string $id): string {\n    $ext = ["image/png" => "png", "image/webp" => "webp"][$mime] ?? null;\n    return $ext !== null ? "$id.$ext" : "REJECT";\n}\necho safeStoreName("image/webp", "u42") . "|" . safeStoreName("text/html", "u9") . "\\n";',
            solutionExplanation: 'Derives clean deterministic filenames with safe allowlisted extensions only.'
          },
          mcqs: [
            { q: 'Why MUST server code inspect `$_FILES["img"]["tmp_name"]` using `finfo` instead of trusting `$_FILES["img"]["type"]`?', opts: ['`type` is always empty', 'The HTTP `Content-Type` header in `$_FILES["type"]` is trivial for any curl script to forge!', 'Saves disk space', 'PHP 8 removed type'], ans: 1, exp: '`finfo(FILEINFO_MIME_TYPE)` reads real binary file magic headers.' },
            { q: 'Even if an attacker can only upload `avatar.svg` into a public domain origin, what attack becomes possible if served inline cleanly?', opts: ['SQL injection', 'Stored XSS! SVG XML files contain `<script>` tags executed by browsers inside your origin!', 'DNS hijack', 'CSRF only'], ans: 1, exp: 'Serve untrusted uploads from sandboxed CDN domain or with `Content-Disposition: attachment` + `nosniff`.' },
            { q: 'Why rename uploaded files to opaque random UUIDs (`bin2hex(random_bytes(16)) . ".png"`) cleanly?', opts: ['Shorter URLs', 'Prevents directory traversal, unicode tricks, overwrite races, and information leaks in filenames!', 'Required by PNG', 'Faster Nginx'], ans: 1, exp: 'Generate UUID names on disk and store original display names purely in DB metadata.' },
            { q: 'How do you stream a 1.5GB authorized ZIP download cleanly from PHP without blowing 128M RAM?', opts: ['echo file_get_contents()', '`fopen` + `fpassthru` (or Nginx `X-Accel-Redirect` offloading streaming straight to web server!)', 'readfile into JSON', 'base64_encode'], ans: 1, exp: 'Offloading via `X-Accel-Redirect` or chunked streaming uses minimal RAM.' },
            { q: 'Wait: can dual-extension filenames like `avatar.php.jpg` still execute PHP on misconfigured older Apache setups?', opts: ['Never', 'Yes—legacy Apache `AddHandler` rules matched `.php` anywhere in filenames; storing outside `public/` removes execution risk cleanly!', 'Only on Windows', 'Only JSON'], ans: 1, exp: 'Never place untrusted uploads inside a PHP-executable webroot.' }
          ]
        }
      ]
    },
    {
      id: 'php-m4-advanced',
      title: 'Module 4: Router Middleware, Caching, Testing Mocks & Performance Profiling',
      description: 'PSR-15 style HTTP middleware pipelines, Redis/APCu cache invalidation & stampede guards, PHPUnit test doubles, DB transactions/CLI scripts, OPcache/N+1 query profiling, and clean architecture.',
      topics: [
        {
          id: 'php-middleware-routing',
          title: 'HTTP Routing, PSR-15 Middleware Pipeline & Dependency Injection',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Russian-doll middleware pipeline (next handler)', 'Constructor Dependency Injection over static globals', 'PSR-7 immutable request/response concepts', 'Strict route parameter validation'],
          shortSummary: 'Compose cross-cutting concerns (auth, logging, rate limits) cleanly using nested PSR-15 middleware functions and constructor Dependency Injection.',
          whyImportant: 'Instead of duplicating auth + CORS checks in 40 controller actions, wrap handlers cleanly inside composable middleware layers!',
          realWorldUse: 'Laravel Middleware, Slim/Symfony HTTP kernels, and clean modular REST APIs.',
          explanation: [
            'A **Middleware** wraps `$next($req)`: inspecting/modifying `$req` before calling `$next($req)`, optionally short-circuiting (`401`/`429`), or wrapping headers onto the returned response!',
            'Pass dependencies (`Logger`, `Mailer`, `PDO`) cleanly via **Constructor Injection** (`__construct(private readonly Repo $repo)`) rather than static `DB::instance()` singletons!'
          ],
          howItWorks: 'Folding middlewares `array_reduce(array_reverse($mws), ...)` builds a crisp single-pass Russian-doll pipeline.',
          syntax: '$handler = fn(array $req): string => "OK:" . $req["path"];',
          keyRules: ['Keep middleware single-purpose (auth OR logging OR CORS, never all-in-one monoliths).', 'Reject early cleanly before invoking `$next($req)` when authentication fails.', 'Prefer Constructor Injection over hidden static `Service::get()` facades in domain classes.'],
          commonMistakes: ['Applying middlewares in reverse unintended order so RateLimiter runs AFTER heavy DB controller execution!', 'Mutating shared singleton state across Swoole/Octane async requests inside middleware constructors!'],
          terminology: [{ term: 'PSR-15 Middleware', definition: 'Chainable HTTP handler wrapping `next($request)` to apply cross-cutting rules cleanly.' }],
          code: '<?php\ndeclare(strict_types=1);\n$core = fn(array $r): string => "200:" . $r["path"];\n$auth = fn(callable $next): callable => fn(array $r): string => ($r["auth"] ?? false) ? $next($r) : "401:UNAUTH";\n$pipe = $auth($core);\necho $pipe(["path" => "/me", "auth" => true]) . " " . $pipe(["path" => "/me", "auth" => false]) . "\\n";',
          expectedOutput: '200:/me 401:UNAUTH',
          lineByLine: [{ line: '$auth = fn(callable $next) => fn(array $r) => ...', explanation: 'Short-circuits unauthenticated calls before reaching core route handler.' }],
          exercise: {
            title: 'Two-Layer Auth + Header Middleware Pipeline',
            question: 'Compose `$logMw` appending `"[LOG]"` prefix AFTER `$next($req)` executes over `$authMw` (blocking `!$req["ok"]` -> `"403"`) around core `$core = fn($r) => "OK:" . $r["u"]`. Run with `["ok"=>true,"u"=>"ada"]` and `["ok"=>false,"u"=>"x"]` printing `"[LOG]OK:ada | [LOG]403"`.',
            requirements: ['Wrap core -> authMw -> logMw cleanly via callable closures'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$core = fn(array $r): string => "OK:" . $r["u"];\n$app = $core;\necho $app(["ok" => true, "u" => "ada"]) . " | " . $app(["ok" => false, "u" => "x"]) . "\\n";',
            hint: '$auth = fn(callable $n) => fn(array $r) => $r["ok"] ? $n($r) : "403"; $log = fn(callable $n) => fn(array $r) => "[LOG]" . $n($r); $app = $log($auth($core));',
            testCases: [{ input: '(none)', expectedOutput: '[LOG]OK:ada | [LOG]403' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$core = fn(array $r): string => "OK:" . $r["u"];\n$auth = fn(callable $n): callable => fn(array $r): string => $r["ok"] ? $n($r) : "403";\n$log  = fn(callable $n): callable => fn(array $r): string => "[LOG]" . $n($r);\n$app = $log($auth($core));\necho $app(["ok" => true, "u" => "ada"]) . " | " . $app(["ok" => false, "u" => "x"]) . "\\n";',
            solutionExplanation: 'Outer logger intercepts BOTH controller successes and early middleware rejections cleanly.'
          },
          mcqs: [
            { q: 'Why fold middlewares backward (`array_reverse`) when composing `[mw1, mw2]` around `$core` with `array_reduce`?', opts: ['Memory efficiency', 'Ensures `$mw1` wraps `$mw2($core)` so `$mw1` executes FIRST on incoming requests!', 'Avoids closures', 'PHP syntax rule'], ans: 1, exp: 'Outer layer wraps inner layers in order.' },
            { q: 'What PHP-worker bug hits storing per-user `$this->currentUser` directly on a singleton middleware property in Laravel Octane / FrankenPHP?', opts: ['Slower CPU', 'Data leaks across subsequent HTTP requests because workers reuse the exact same object instances in memory!', 'Syntax error', 'OPcache crash'], ans: 1, exp: 'Pass request-scoped state via `$request` attributes, NEVER mutable worker singleton fields.' },
            { q: 'Why prefer Constructor Injection over static `Auth::user()` calls inside application services?', opts: ['Less typing', 'Makes dependencies explicit AND trivially swappable with pure fakes in PHPUnit!', 'Required by PSR-4', 'Faster OPcache'], ans: 1, exp: 'Constructor DI decouples domain rules from framework globals.' },
            { q: 'Which PSR defines standard HTTP Request / Response interfaces across modern PHP frameworks?', opts: ['PSR-1', 'PSR-7 (plus PSR-15 for Middleware)', 'PSR-12', 'PSR-4'], ans: 1, exp: 'PSR-7 models HTTP messages immutably; PSR-15 defines request handlers and middleware.' },
            { q: 'When should CORS/Security response headers be attached in a middleware wrapping `$next($req)`?', opts: ['Before database connect', 'On the RETURNED response from `$next($req)` (so even error responses receive consistent security headers)!', 'Never', 'In `index.html`'], ans: 1, exp: 'Modify the response cleanly after calling `$res = $next($req);`.' }
          ]
        },
        {
          id: 'php-caching-queues-jobs',
          title: 'Caching Patterns (Redis / APCu, Cache Stampede), Locks & Background Queues',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Cache-aside (read -> miss -> compute -> TTL)', 'Cache stampede protection (locks / early refresh)', 'APCu local fast cache vs shared Redis', 'Why send emails/PDFs via async queues, not HTTP cycle'],
          shortSummary: 'Accelerate reads with cache-aside patterns, prevent database stampedes when hot keys expire, and push slow I/O jobs cleanly onto Redis queues.',
          whyImportant: 'When a viral homepage cache key expires simultaneously across 500 concurrent requests, 500 identical heavy SQL queries hit the DB at once (**Cache Stampede**)—use singleflight locks or staggered TTLs!',
          realWorldUse: 'Laravel `Cache::lock()` + `Horizon` Redis queues, APCu read-heavy config caching, and CDN surrogate keys.',
          explanation: [
            '**Cache-Aside**: read cache -> return on hit -> compute & store with TTL (`expire`) on miss; invalidate explicitly (`del`) when mutations write.',
            'Push emails, invoice PDFs, and third-party webhook retries out of the synchronous PHP-FPM HTTP cycle onto a Redis/RabbitMQ **Queue Worker** (`202 Accepted` immediately!).'
          ],
          howItWorks: 'Attaching jitter (`baseTtl + random_int(0, 60)`) prevents synchronized mass expirations across batch-warmed keys.',
          syntax: '$val = $cache[$k] ?? ($cache[$k] = $loader());',
          keyRules: ['ALWAYS attach finite TTL expirations so dead keys don’t fill Redis RAM forever.', 'Remember APCu lives per-server RAM while Redis shares state across scaled multi-server PHP nodes.', 'Keep queue job payloads tiny (`["orderId" => 42]`), loading fresh DB rows inside workers safely!'],
          commonMistakes: ['Serializing huge stale ORM objects directly inside queued job payloads (data changes before the worker pops the job!).', 'Caching `null` / empty misses indistinguishable from genuine cache misses unless using a sentinel / wrapper object!'],
          terminology: [{ term: 'Cache Stampede', definition: 'Thundering herd of concurrent workers recomputing the exact same expired expensive cache key simultaneously.' }],
          code: '<?php\ndeclare(strict_types=1);\n$store = ["home" => ["v" => "v1", "exp" => 200]];\nfunction getCached(array &$s, string $k, int $now, callable $build): string {\n    if (isset($s[$k]) && $now < $s[$k]["exp"]) { return "HIT:" . $s[$k]["v"]; }\n    $v = $build(); $s[$k] = ["v" => $v, "exp" => $now + 60]; return "MISS:" . $v;\n}\necho getCached($store, "home", 150, fn() => "fresh") . " " . getCached($store, "home", 210, fn() => "v2") . "\\n";',
          expectedOutput: 'HIT:v1 MISS:v2',
          lineByLine: [{ line: 'isset($s[$k]) && $now < $s[$k]["exp"]', explanation: 'Checks both entry existence AND TTL freshness before returning cached hit.' }],
          exercise: {
            title: 'TTL Cache-Aside Reader & Explicit Invalidation',
            question: 'Write `fetchOrSet(array &$c, string $k, int $now, int $ttl, callable $fn): string` returning `"H:" . val` when valid (`$now < exp`) else storing `["v" => $fn(), "exp" => $now + $ttl]` returning `"M:" . val`. Test `("p", 0, 50)` -> `M:one`, `("p", 30, 50)` -> `H:one`, `("p", 60, 50)` -> `M:two`.',
            requirements: ['Implement hit/miss TTL expiry check cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$c = [];\nfunction fetchOrSet(array &$c, string $k, int $now, int $ttl, callable $fn): string {\n    return "";\n}\necho fetchOrSet($c, "p", 0, 50, fn() => "one") . " " . fetchOrSet($c, "p", 30, 50, fn() => "two") . " " . fetchOrSet($c, "p", 60, 50, fn() => "two") . "\\n";',
            hint: 'if (isset($c[$k]) && $now < $c[$k]["exp"]) { return "H:" . $c[$k]["v"]; } $v = $fn(); $c[$k] = ["v" => $v, "exp" => $now + $ttl]; return "M:" . $v;',
            testCases: [{ input: '(none)', expectedOutput: 'M:one H:one M:two' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$c = [];\nfunction fetchOrSet(array &$c, string $k, int $now, int $ttl, callable $fn): string {\n    if (isset($c[$k]) && $now < $c[$k]["exp"]) { return "H:" . $c[$k]["v"]; }\n    $v = $fn();\n    $c[$k] = ["v" => $v, "exp" => $now + $ttl];\n    return "M:" . $v;\n}\necho fetchOrSet($c, "p", 0, 50, fn() => "one") . " " . fetchOrSet($c, "p", 30, 50, fn() => "two") . " " . fetchOrSet($c, "p", 60, 50, fn() => "two") . "\\n";',
            solutionExplanation: 'At `t=30 < 50`, cache hit serves `"one"` without invoking `$fn()`; at `t=60`, TTL expired so `"two"` recomputes.'
          },
          mcqs: [
            { q: 'Why store ONLY `["orderId" => 99]` inside an async queue job rather than serializing the full `$order` DTO?', opts: ['Smaller base64', 'By the time a worker processes the job seconds later, `$order` status or address may already have been cancelled/edited in DB!', 'PHP 8 forbids serialize', 'Faster JSON decode'], ans: 1, exp: 'Load fresh committed database state cleanly when executing queued work.' },
            { q: 'When scaling a PHP app across 4 separate web servers, why can’t APCu replace Redis for shared user sessions/caches?', opts: ['Slower CPU', 'APCu memory lives strictly locally inside EACH server’s process RAM (writes on node 1 aren’t visible on node 2)!', 'No TTL support', 'Only stores ints'], ans: 1, exp: 'Use APCu for immutable local config/routing maps and Redis for shared mutable state.' },
            { q: 'How do you defend an expensive dashboard query against 1,000 simultaneous Cache Stampede hits upon key expiry?', opts: ['Longer SQL index only', 'Acquire a non-blocking singleflight mutex (`lock("key")`) or probabilistic early refresh before TTL hits zero!', 'Turn off OPcache', 'Use GET params'], ans: 1, exp: 'Singleflight locking ensures only 1 worker rebuilds expired hot keys.' },
            { q: 'What distinguishes negative caching (`MISS -> store sentinel`) carefully from skipping cache?', opts: ['Costs double RAM', 'Prevents invalid bot traffic (`GET /product/99999999`) from hammering SQL DB on every request with tiny short-TTL `"NONE"` markers!', 'Never expires', 'Uses cookies'], ans: 1, exp: 'Cache known misses briefly to protect DBs against enumeration bursts.' },
            { q: 'Why return `202 Accepted` + push heavy video/PDF export jobs into a queue instead of awaiting inside PHP-FPM?', opts: ['Easier HTML', 'HTTP clients/proxies time out around 30–60s AND synchronous tasks lock up finite PHP-FPM worker slots!', 'Queue runs JS', 'Free GPU'], ans: 1, exp: 'Async job queues keep HTTP P99 latency under 100ms.' }
          ]
        },
        {
          id: 'php-transactions-cli-daemons',
          title: 'PDO Transactions, CLI Worker Signals (`pcntl`) & Graceful Worker Shutdowns',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['PDO beginTransaction / commit / rollBack cleanly', 'Avoid nested transaction state corruption', 'Graceful SIGTERM shutdown loops in CLI workers', 'Memory-leak guards & gc_collect_cycles()'],
          shortSummary: 'Keep multi-table SQL mutations atomic with exception-safe PDO transactions and engineer reliable PHP CLI daemon workers honoring `SIGTERM` shutdowns.',
          whyImportant: 'Stopping a queued-job PHP CLI worker abruptly during deployment with hard `SIGKILL` corrupts half-finished payments—listening cleanly to `SIGTERM` lets the active job finish before exiting!',
          realWorldUse: 'Double-entry ledger transfers (`BEGIN`/`COMMIT`/`ROLLBACK`), Symfony Messenger CLI workers, and Laravel `queue:work`.',
          explanation: [
            'Wrap multi-step SQL updates in `try { $pdo->beginTransaction(); ... $pdo->commit(); } catch (Throwable $e) { if ($pdo->inTransaction()) $pdo->rollBack(); throw $e; }`.',
            'CLI daemon loops (`while (!$shouldStop)`) MUST check `memory_get_usage(true)` and exit cleanly after `maxJobs` or `SIGTERM` so Supervisor restarts fresh worker processes periodically!'
          ],
          howItWorks: 'Always inspect `$pdo->inTransaction()` before `rollBack()` inside catch blocks in case a connection failure broke prior state.',
          syntax: 'if ($pdo->inTransaction()) { $pdo->rollBack(); }',
          keyRules: ['Always check `$pdo->inTransaction()` cleanly inside `catch (Throwable)` before rolling back.', 'Never run external slow webhooks INSIDE an open database transaction (holds locks for seconds!).', 'Honor graceful shutdown flags in long-running CLI workers rather than looping forever blindly.'],
          commonMistakes: ['Holding open a PostgreSQL/MySQL transaction while calling an external Stripe HTTP API (`LOCK WAIT TIMEOUT` cascading outage!).'],
          terminology: [{ term: 'Lock-Scope Minimization', definition: 'Keeping SQL transactions tight to DB updates only—performing slow network/file I/O outside lock boundaries.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction transfer(array &$acct, string $from, string $to, int $amt): bool {\n    if (($acct[$from] ?? 0) < $amt) { return false; }\n    $acct[$from] -= $amt; $acct[$to] = ($acct[$to] ?? 0) + $amt;\n    return true;\n}\n$b = ["a" => 100, "b" => 20];\ntransfer($b, "a", "b", 40);\necho $b["a"] . ":" . $b["b"] . "\\n";',
          expectedOutput: '60:60',
          lineByLine: [{ line: 'if (($acct[$from] ?? 0) < $amt) { return false; }', explanation: 'Atomic invariant check prevents half-completed negative debits cleanly.' }],
          exercise: {
            title: 'Atomic Transaction Rollback Simulator',
            question: 'Write `applyBatch(int $bal, array $ops): int`: simulate summing `$ops`; if intermediate balance drops `< 0`, roll back returning original `$bal` cleanly instead! Run `(100, [-40, -80])` -> `100` and `(100, [-40, 20])` -> `80`.',
            requirements: ['Preserve original balance cleanly on mid-batch failure'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction applyBatch(int $bal, array $ops): int {\n    return $bal;\n}\necho applyBatch(100, [-40, -80]) . " " . applyBatch(100, [-40, 20]) . "\\n";',
            hint: '$cur = $bal; foreach ($ops as $d) { $cur += $d; if ($cur < 0) return $bal; } return $cur;',
            testCases: [{ input: '(none)', expectedOutput: '100 80' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction applyBatch(int $bal, array $ops): int {\n    $cur = $bal;\n    foreach ($ops as $d) {\n        $cur += $d;\n        if ($cur < 0) { return $bal; }\n    }\n    return $cur;\n}\necho applyBatch(100, [-40, -80]) . " " . applyBatch(100, [-40, 20]) . "\\n";',
            solutionExplanation: 'All-or-nothing rollback semantics prevent partial invalid ledger updates.'
          },
          mcqs: [
            { q: 'Why MUST external Stripe/email HTTP calls stay OUTSIDE `$pdo->beginTransaction() ... $pdo->commit()`?', opts: ['PDO forbids HTTP', 'Holding database row locks across slow 2-second HTTP calls stalls concurrent checkout requests and causes deadlocks!', 'Breaks UTF-8', 'Slower JSON'], ans: 1, exp: 'Keep DB transactions microsecond-short; trigger side effects via outbox/queues after commit.' },
            { q: 'Why verify `if ($pdo->inTransaction()) { $pdo->rollBack(); }` inside catch blocks?', opts: ['Optional noise', 'Avoids throwing a secondary `PDOException: There is no active transaction` if commit/connection dropped automatically!', 'Logs errors', 'Commits partially'], ans: 1, exp: 'Defends against cascading exceptions masking the original DB error.' },
            { q: 'Wait—in MySQL / PostgreSQL, what does `DDL` like `ALTER TABLE` or `TRUNCATE` often cause inside MySQL transactions?', opts: ['Safe rollback', 'Triggers an **implicit automatic COMMIT** in MySQL, breaking rollback expectations!', 'Throws warning only', 'Locks RAM'], ans: 1, exp: 'Separate schema DDL migrations cleanly from transactional DML data updates.' },
            { q: 'How do Laravel/Symfony queue CLI workers finish an active job without data loss on Kubernetes pod shutdown?', opts: ['Disable SIGTERM', 'Listen for `pcntl` `SIGTERM` / `SIGINT`, finish the single active job, then exit `0` cleanly!', 'Sleep 10 minutes', 'Store state in cookies'], ans: 1, exp: 'Graceful shutdown ensures jobs never abandon halfway through.' },
            { q: 'Why restart long-running PHP queue workers automatically after N processed jobs (`--max-jobs=1000`)?', opts: ['OPcache requires it', 'Caps cumulative cycle/third-party memory creep cleanly without affecting message throughput!', 'PHP limits 1000 loops', 'Resets Redis'], ans: 1, exp: 'Supervisor/Kubernetes seamlessly restarts bounded workers with fresh RAM.' }
          ]
        },
        {
          id: 'php-testing-profiling-performance',
          title: 'PHPUnit Test Doubles, Static Analysis (`PHPStan`) & N+1 / OPcache Optimization',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Stubbing HTTP/DB ports with clean PHP interfaces', 'Data Providers (#[DataProvider]) cleanly testing matrices', 'Fixing N+1 ORM queries via eager JOIN / WHERE IN', 'OPcache validate_timestamps=0 in immutable deploys'],
          shortSummary: 'Verify complex branches via PHPUnit `#[DataProvider]` suites, replace brittle DB mocks with pure in-memory fakes implementing interfaces, and crush N+1 ORM bottlenecks.',
          whyImportant: 'Loading 50 posts then looping `$post->author->name` fires **51 separate SQL round-trips** (**N+1 Query Problem**) slowing pages from 4ms to 400ms—eager-load relations in 1–2 queries instead!',
          realWorldUse: 'High-scale Laravel Eloquent (`->with("author")`), CI `phpstan analyse --level=max`, and Pest/PHPUnit regressions.',
          explanation: [
            'Define repository/gateway **`interface`s** so production injects PDO/Stripe while unit tests inject tiny deterministic **In-Memory Fakes** with zero network flakiness!',
            'Spot and eliminate **N+1 loops** (`foreach ($orders as $o) $repo->findCustomer($o->cid)`): batch-collect IDs cleanly (`WHERE id IN (...)`) or use eager JOIN loading.'
          ],
          howItWorks: 'Immutable Docker builds enable `opcache.validate_timestamps=0` cleanly skipping `stat()` filesystem checks on thousands of PHP files per request!',
          syntax: '// Batch prefetch N IDs in 1 query -> lookup O(1) map [$id] inside loop!',
          keyRules: ['Avoid N+1 queries inside loops—prefetch batch IDs cleanly with `WHERE IN` or JOIN.', 'Prefer explicit in-memory Fake classes over over-specified brittle mock expectations.', 'Run PHPStan level 8/max in CI alongside unit tests to catch subtle array/nullable bugs early.'],
          commonMistakes: ['Calling `DB::query` inside a `foreach ($users as $u)` template loop (`N+1` queries crushing DB CPU).', 'Enabling `opcache.validate_timestamps=0` WITHOUT running a fresh FPM reload/container swap on deploy (serving old cached PHP files forever!).'],
          terminology: [
            { term: 'N+1 Query Bug', definition: 'Fetching N parent records then executing 1 separate DB query per item inside a loop instead of 1 batched fetch.' },
            { term: 'In-Memory Fake', definition: 'Working lightweight test implementation of a repository/gateway interface backed by a plain PHP array.' }
          ],
          code: '<?php\ndeclare(strict_types=1);\n$orders = [["id" => 1, "uid" => 10], ["id" => 2, "uid" => 20]];\n$usersById = [10 => "Ada", 20 => "Lin"];\n$out = array_map(fn(array $o): string => $o["id"] . ":" . ($usersById[$o["uid"]] ?? "?"), $orders);\necho implode(" ", $out) . "\\n";',
          expectedOutput: '1:Ada 2:Lin',
          lineByLine: [{ line: '$usersById[$o["uid"]]', explanation: 'Prefetched hash map eliminates per-order DB lookups cleanly in O(1).' }],
          exercise: {
            title: 'Eliminate N+1 Lookup via Indexed User Map',
            question: 'Given `$users = [["id" => 7, "n" => "Ana"], ["id" => 9, "n" => "Bo"]]`, build `$map = array_column($users, "n", "id")` in O(N), then map `$orders = [["o" => 101, "uid" => 9], ["o" => 102, "uid" => 7]]` to `"101=Bo,102=Ana"`.',
            requirements: ['Use array_column($users, "n", "id") O(1) lookup map cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$users = [["id" => 7, "n" => "Ana"], ["id" => 9, "n" => "Bo"]];\n$orders = [["o" => 101, "uid" => 9], ["o" => 102, "uid" => 7]];\necho "\\n";',
            hint: '$map = array_column($users, "n", "id"); echo implode(",", array_map(fn($x) => $x["o"] . "=" . $map[$x["uid"]], $orders)) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '101=Bo,102=Ana' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$users = [["id" => 7, "n" => "Ana"], ["id" => 9, "n" => "Bo"]];\n$orders = [["o" => 101, "uid" => 9], ["o" => 102, "uid" => 7]];\n$map = array_column($users, "n", "id");\necho implode(",", array_map(fn(array $x): string => $x["o"] . "=" . $map[$x["uid"]], $orders)) . "\\n";',
            solutionExplanation: '`array_column($rows, valCol, keyCol)` turns prefetched SQL batches into O(1) lookup maps immediately.'
          },
          mcqs: [
            { q: 'Why does `$orders = fetchAll(); foreach ($orders as $o) { $o->cust = fetchCustomer($o->cid); }` cripple database latency?', opts: ['Slow loops in PHP', 'Fires 1 + N sequential SQL network round-trips (N+1 queries!) instead of 2 batched queries (`WHERE cid IN (...)`)!', 'PDO closes socket', 'OPcache flushes'], ans: 1, exp: 'Batch-load related records via `WHERE IN` or SQL JOIN.' },
            { q: 'Why prefer testing services with a lightweight `InMemoryOrderRepo implements OrderRepo` Fake over deep `Mockery` method chains?', opts: ['No Composer needed', 'Tests real contract behavior survivable across refactors instead of locking tests to internal query method calls!', 'Saves PHP version', 'Runs async'], ans: 1, exp: 'Interface-backed Fakes make suites fast, clear, and refactor-proof.' },
            { q: 'What PHP 8 attribute attaches reusable matrix test cases directly onto PHPUnit test methods cleanly?', opts: ['#[Matrix]', '#[DataProvider("cases")]', '#[TestEach]', '#[Cases]'], ans: 1, exp: 'PHPUnit 10+ uses native `#[DataProvider(...)]` attributes.' },
            { q: 'What caveat applies when turning on `opcache.validate_timestamps=0` in production?', opts: ['Disables strict_types', 'PHP stops checking file modification times on disk—every code deployment MUST restart FPM or deploy fresh immutable containers!', 'Clears Redis', 'Slows JIT'], ans: 1, exp: 'Immutable Docker container swaps make `validate_timestamps=0` zero-risk and blazing fast.' },
            { q: 'What catches subtle `"Parameter #1 expects int, string|null given"` errors BEFORE even executing PHPUnit?', opts: ['var_dump', 'PHPStan / Psalm static analysis!', 'php -l lint only', 'echo'], ans: 1, exp: '`php -l` checks syntax only; PHPStan checks full control-flow type safety.' }
          ]
        },
        {
          id: 'php-clean-architecture-patterns',
          title: 'Clean PHP Architecture: Value Objects, Actions/UseCases & Domain Separation',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Self-validating Value Objects (Email, Money)', 'Single-responsibility Action / UseCase classes', 'Thin Controllers -> Domain -> Repository boundaries', 'Structured PSR-3 logging without secrets'],
          shortSummary: 'Keep growing PHP web codebases maintainable with self-validating `readonly` Value Objects, crisp single-purpose Action classes, and PSR-3 logging.',
          whyImportant: 'Shoving validation, SQL, billing logic, and emails into 800-line Controllers creates untestable spaghetti—splitting small Value Objects + Actions scales cleanly for years!',
          realWorldUse: 'Production Laravel Action patterns (`CreateInvoiceAction`), Symfony Domain Services, and DDD PHP services.',
          explanation: [
            '**Value Objects** (`final readonly class Email`) enforce invariants in `__construct()` so once constructed, `$email` can NEVER hold an invalid address anywhere downstream!',
            '**Thin Controllers** validate HTTP input -> invoke a focused **Action** (`$action->execute($dto)`) -> map output DTO to HTTP status (`201`), leaving zero SQL or business rules in the controller.'
          ],
          howItWorks: 'PSR-3 contextual logging (`$logger->info("paid", ["orderId" => $id])`) structures telemetry safely without leaking card/password secrets.',
          syntax: 'final readonly class Cents { public function __construct(public int $v) { if ($v < 0) throw new InvalidArgumentException(); } }',
          keyRules: ['Validate domain invariants at construction inside `readonly` Value Objects.', 'Keep HTTP controllers thin adapters translating HTTP <-> Application DTOs cleanly.', 'NEVER log raw passwords, JWT secrets, or credit card numbers in PSR-3 context arrays.'],
          commonMistakes: ['Passing bare `string $email` everywhere and duplicating `filter_var(..., FILTER_VALIDATE_EMAIL)` in 12 controllers instead of an `Email` Value Object!'],
          terminology: [{ term: 'Self-Validating Value Object', definition: 'Immutable type guaranteeing invariant validity on construction so callers never re-validate.' }],
          code: '<?php\ndeclare(strict_types=1);\nfinal readonly class Email {\n    public string $val;\n    public function __construct(string $raw) {\n        if (!str_contains($raw, "@")) { throw new InvalidArgumentException("bad email"); }\n        $this->val = strtolower(trim($raw));\n    }\n}\necho (new Email("  Ada@Dev.IO "))->val . "\\n";',
          expectedOutput: 'ada@dev.io',
          lineByLine: [{ line: '$this->val = strtolower(trim($raw));', explanation: 'Canonicalizes AND guarantees valid domain formatting upon construction.' }],
          exercise: {
            title: 'Immutable Self-Validating PositiveCents Value Object',
            question: 'Create `final readonly class PositiveCents` validating `$val > 0` (throwing `InvalidArgumentException` otherwise) with `add(self $other): self`. Print `(new PositiveCents(150))->add(new PositiveCents(50))->val`.',
            requirements: ['Reject <= 0 in __construct and return new immutable PositiveCents on add'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfinal readonly class PositiveCents {\n    public int $val;\n    public function __construct(int $v) {\n        if ($v <= 0) { throw new InvalidArgumentException("must be > 0"); }\n        $this->val = $v;\n    }\n    public function add(self $o): self {\n        return $this;\n    }\n}\necho (new PositiveCents(150))->add(new PositiveCents(50))->val . "\\n";',
            hint: 'return new self($this->val + $o->val);',
            testCases: [{ input: '(none)', expectedOutput: '200' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfinal readonly class PositiveCents {\n    public int $val;\n    public function __construct(int $v) {\n        if ($v <= 0) { throw new InvalidArgumentException("must be > 0"); }\n        $this->val = $v;\n    }\n    public function add(self $o): self {\n        return new self($this->val + $o->val);\n    }\n}\necho (new PositiveCents(150))->add(new PositiveCents(50))->val . "\\n";',
            solutionExplanation: 'Value Objects reject illegal values at boundaries and compose immutably without aliasing bugs.'
          },
          mcqs: [
            { q: 'Why wrap `$amountCents` inside `final readonly class Money` rather than passing raw `int` everywhere?', opts: ['Smaller opcode', 'Guarantees non-negative invariants and prevents accidentally adding cents directly to percentages (`addTaxRate`)!', 'JSON automatic', 'Faster loops'], ans: 1, exp: 'Type-safe domain Value Objects make unit/currency mismatches compile/type errors.' },
            { q: 'What belongs strictly OUTSIDE domain Action/UseCase services cleanly?', opts: ['Tax math', 'Raw HTTP superglobals (`$_POST`, HTTP headers, `echo`, `exit`), keeping business logic 100% transport-agnostic!', 'Validation rules', 'Value objects'], ans: 1, exp: 'Transport-independent Actions run identically from HTTP controllers, CLI commands, and queue jobs.' },
            { q: 'Why follow PSR-3 structured logging (`$logger->warning("retry", ["orderId" => 5])`) instead of string-concatenated logs?', opts: ['Shorter log file', 'JSON log collectors (Datadog/ELK) index `orderId` fields cleanly for instant dashboards and alerts!', 'Encrypts logs', 'Required by PHP 8'], ans: 1, exp: 'Structured context maps make log search reliable at scale.' },
            { q: 'Which pattern isolates database persistence behind a domain interface (`OrderRepository`) so tests swap PDO for an array cleanly?', opts: ['Singleton active record', 'Repository / Ports-and-Adapters pattern', 'Global helpers', 'Static facades'], ans: 1, exp: 'Depend on repository interfaces rather than concrete SQL drivers.' },
            { q: 'What guarantees `readonly` properties on PHP Value Objects cannot be corrupted elsewhere in a request?', opts: ['OPcache locks', 'PHP engine enforces `Error: Cannot modify readonly property` on any write after initialization!', 'Private keyword', 'Namespace lock'], ans: 1, exp: 'Engine-enforced immutability keeps domain objects predictable across callers.' }
          ]
        },
        {
          id: 'php-error-logging-monitoring',
          title: 'PSR-3 Structured Logging, Error Reporting (`E_ALL`) & Global Exception Boundaries',
          chapterTitle: 'Chapter 4: Ecosystem, Security & Databases',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['error_reporting(E_ALL) + display_errors=0 in prod!', 'Converting PHP warnings to ErrorException during dev/tests', 'PSR-3 Monolog structured context arrays', 'Redacting Authorization/password secrets before logging'],
          shortSummary: 'Catch silent PHP warnings cleanly (`display_errors=0` + `log_errors=1` in production), log structured PSR-3 JSON context, and scrub secrets before emitting telemetry.',
          whyImportant: 'Leaving `display_errors = On` in production leaks database hosts, file paths, and passwords straight inside HTML pages when an error hits—convert warnings safely and emit redacted server logs instead!',
          realWorldUse: 'Monolog JSON pipelines into Datadog/CloudWatch, Sentry exception hooks (`set_exception_handler`), and `E_ALL` strict error handlers.',
          explanation: [
            'In production `php.ini`, ALWAYS keep **`display_errors = Off`** and **`log_errors = On`**, routing uncaught exceptions cleanly through `set_exception_handler` into JSON HTTP 500 responses without leaking trace paths!',
            'Pass structured arrays (`["orderId" => 42, "status" => 502]`) to PSR-3 loggers (`$log->error("gateway_fail", ...)`) and scrub secret keys (`password`, `token`, `cvv`) unconditionally first!'
          ],
          howItWorks: '`set_error_handler` promotes non-fatal warnings into `ErrorException` cleanly during tests so subtle missing keys fail immediately.',
          syntax: 'ini_set("display_errors", "0");\nerror_reporting(E_ALL);',
          keyRules: ['Keep `display_errors = 0` in all internet-facing PHP deployments.', 'Never interpolate unescaped dynamic variables inside log messages (`gateway $id` breaks query aggregation—pass context maps!).', 'Scrub sensitive headers (`Authorization`, `Cookie`, passwords) cleanly at logging boundaries.'],
          commonMistakes: ['Deploying `APP_DEBUG=true` / `display_errors=1` dumping `.env` credentials straight into HTTP 500 error pages!', 'Suppressing bugs with noisy `@file_get_contents(...)` error-suppression `@` operator!'],
          terminology: [{ term: 'PSR-3 Structured Context', definition: 'Logging static event slugs (`"payment_failed"`) paired with machine-indexed associative metadata arrays.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction scrub(array $ctx): array {\n    $hide = ["password" => true, "token" => true];\n    foreach ($ctx as $k => $v) { if (isset($hide[$k])) { $ctx[$k] = "***"; } }\n    return $ctx;\n}\n$safe = scrub(["uid" => 9, "token" => "sec_123"]);\necho $safe["uid"] . ":" . $safe["token"] . "\\n";',
          expectedOutput: '9:***',
          lineByLine: [{ line: 'if (isset($hide[$k])) { $ctx[$k] = "***"; }', explanation: 'Masks sensitive keys reliably before writing JSON telemetry to disk or SaaS logs.' }],
          exercise: {
            title: 'PSR-3 Secret-Scrubbing Log Formatter',
            question: 'Write `logLine(string $evt, array $ctx): string` replacing any key matching `"secret"` or `"pw"` with `"[MASK]"` cleanly (leave others intact), and return `"$evt uid=" . $ctx["uid"] . " secret=" . $ctx["secret"]`. Test `("auth", ["uid" => 7, "secret" => "xyz"])`.',
            requirements: ['Redact secret keys before formatting telemetry line'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction logLine(string $evt, array $ctx): string {\n    // Replace "secret" or "pw" keys with "[MASK]"\n    return "$evt uid=" . $ctx["uid"] . " secret=" . $ctx["secret"];\n}\necho logLine("auth", ["uid" => 7, "secret" => "xyz"]) . "\\n";',
            hint: 'foreach (["secret", "pw"] as $k) { if (array_key_exists($k, $ctx)) { $ctx[$k] = "[MASK]"; } }',
            testCases: [{ input: '(none)', expectedOutput: 'auth uid=7 secret=[MASK]' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction logLine(string $evt, array $ctx): string {\n    foreach (["secret", "pw"] as $k) {\n        if (array_key_exists($k, $ctx)) {\n            $ctx[$k] = "[MASK]";\n        }\n    }\n    return "$evt uid=" . $ctx["uid"] . " secret=" . $ctx["secret"];\n}\necho logLine("auth", ["uid" => 7, "secret" => "xyz"]) . "\\n";',
            solutionExplanation: 'Centralized redaction keeps secret tokens out of plain-text log aggregators reliably.'
          },
          mcqs: [
            { q: 'Why MUST `display_errors` ALWAYS be `"0"` / `"Off"` in production `php.ini`?', opts: ['Slower CPU', 'Public HTTP error stack dumps reveal file structures, SQL queries, and even environment variable secrets to visitors!', 'Stops Composer', 'Breaks JSON'], ans: 1, exp: 'Log detailed traces internally cleanly; serve opaque generic 500 responses publicly.' },
            { q: 'Why avoid prefixing PHP calls with the silent `@` operator (`@fopen(...)`)?', opts: ['Throws syntax error', 'Hides critical errors AND fails to suppress fatal errors leaving blank white screens in debugging!', 'Slows JIT', 'Changes encoding'], ans: 1, exp: 'Check inputs or catch explicit exceptions rather than silencing warnings with `@`.' },
            { q: 'What PHP function lets strict test runners upgrade minor warnings cleanly into thrown exceptions caught by PHPUnit?', opts: ['ini_set', '`set_error_handler` throwing `new ErrorException(...)`', 'error_log', 'trigger_error'], ans: 1, exp: 'PHPUnit installs an error handler failing tests cleanly whenever deprecated warnings occur.' },
            { q: 'Why keep PSR-3 log messages as static short identifiers (`"invoice_paid"`) paired with `$context` arrays instead of `"Invoice #44 paid by Ada"`?', opts: ['Smaller binary', 'Static template strings collapse effortlessly in Sentry/Datadog logs grouped by message key and indexed by structured `invoiceId`!', 'Saves UTF-8', 'PHP 8 enforces'], ans: 1, exp: 'Structured context unlocks metrics & alerting without fragile log regexes.' },
            { q: 'What standard `.env` flag leak famously exposes AWS keys & DB passwords on misconfigured Laravel apps?', opts: ['APP_URL=https', '`APP_DEBUG=true` left enabled in production!', 'LOG_LEVEL=info', 'CACHE_DRIVER=redis'], ans: 1, exp: 'Always verify `APP_DEBUG=false` in staging/production CI checks.' }
          ]
        }
      ]
    },
    {
      id: 'php-m5-interview-projects',
      title: 'Module 5: PHP 8 Internals, Performance & Capstone Projects',
      description: 'Senior PHP 8 interview mastery (CoW memory, OPcache, Fibers, SQL/XSS/CSRF security, Laravel/Symfony DI) plus Beginner, Intermediate, and Capstone projects.',
      topics: [
        {
          id: 'php-interview-prep',
          title: 'Top PHP 8 Engineering Interview Questions (Zvals, CoW, OPcache, Fibers & Security)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Zend Engine Zvals & Copy-on-Write', 'PHP-FPM lifecycle vs FrankenPHP/Octane workers', 'Strict ===, PDO prepare & CSRF/XSS', 'Static analysis + JIT trade-offs'],
          shortSummary: 'Explain PHP 8’s Copy-on-Write Zval arrays, OPcache + PHP-FPM vs persistent worker models, and security defenses concisely in senior interviews.',
          whyImportant: 'Strong PHP engineering interviews test real internal awareness: why PHP arrays copy-on-write, why `ATTR_EMULATE_PREPARES => false` matters, and worker memory leak hygiene!',
          realWorldUse: 'Senior Laravel/Symfony backend interviews and performance/security audits.',
          explanation: [
            'Understand request lifecycles: classic **PHP-FPM** resets request memory completely between calls (zero cross-request memory leaks, cached opcodes in OPcache), while worker runtimes (**Octane/FrankenPHP**) retain app/DI containers in memory (requiring clean state resets between requests!).',
            'Know JIT trade-offs: PHP 8 JIT boosts tight CPU numerical loops dramatically, whereas typical DB/IO-bound Laravel/Symfony endpoints gain far more from **OPcache preloading** + SQL query optimization!'
          ],
          howItWorks: 'Always verify static analysis (PHPStan), strict types, and PDO parameterization first.',
          syntax: '// Key pillars: strict_types=1 | === | ATTR_EMULATE_PREPARES=false | DateTimeImmutable',
          keyRules: ['Articulate clearly why `array` uses Copy-on-Write while objects pass handles.', 'Compare PHP-FPM shared-nothing cleanup vs persistent worker state hygiene.', 'Highlight security basics: PDO prepare, `password_hash`, `htmlspecialchars`, `hash_equals`, SameSite HttpOnly cookies.'],
          commonMistakes: ['Claiming PHP always parses files from disk on every HTTP hit (OPcache keeps compiled opcodes in shared memory!).', 'Using persistent worker servers while caching per-request user state in `static` globals!'],
          terminology: [{ term: 'Shared-Nothing FPM Model', definition: 'Classic PHP execution tearing down per-request heap state cleanly while retaining OPcache code.' }],
          code: '<?php\ndeclare(strict_types=1);\nfunction securityRule(string $need): string {\n    return match ($need) {\n        "password" => "password_hash(PASSWORD_DEFAULT)",\n        "sql" => "PDO prepare + EMULATE_PREPARES=false",\n        "xss" => "htmlspecialchars ENT_QUOTES UTF-8",\n        default => "hash_equals",\n    };\n}\necho securityRule("password") . " | " . securityRule("sql") . "\\n";',
          expectedOutput: 'password_hash(PASSWORD_DEFAULT) | PDO prepare + EMULATE_PREPARES=false',
          lineByLine: [{ line: 'match ($need)', explanation: 'Maps core PHP web security primitives directly to canonical standard APIs.' }],
          exercise: {
            title: 'PHP Security & Internals Selector',
            question: 'Write `phpPick(string $topic): string`: `"json"` -> `"JSON_THROW_ON_ERROR"`, `"dates"` -> `"DateTimeImmutable"`, `"tokens"` -> `"hash_equals"`. Print all 3 separated by `" | "`.',
            requirements: ['Map modern PHP 8 best practices cleanly via match'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfunction phpPick(string $t): string {\n    // Return match($t)\n    return "";\n}\necho phpPick("json") . " | " . phpPick("dates") . " | " . phpPick("tokens") . "\\n";',
            hint: 'return match ($t) { "json" => "JSON_THROW_ON_ERROR", "dates" => "DateTimeImmutable", default => "hash_equals" };',
            testCases: [{ input: '(none)', expectedOutput: 'JSON_THROW_ON_ERROR | DateTimeImmutable | hash_equals' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfunction phpPick(string $t): string {\n    return match ($t) {\n        "json" => "JSON_THROW_ON_ERROR",\n        "dates" => "DateTimeImmutable",\n        default => "hash_equals",\n    };\n}\necho phpPick("json") . " | " . phpPick("dates") . " | " . phpPick("tokens") . "\\n";',
            solutionExplanation: 'Consolidates core PHP 8 safety recommendations cleanly.'
          },
          mcqs: [
            { q: 'Why MUST Laravel Octane / FrankenPHP worker servers NEVER keep user auth inside `static $currentUser` variables?', opts: ['Syntax error', 'Worker processes survive across thousands of HTTP requests—leaking User A’s session straight onto User B’s request!', 'OPcache fails', 'Slower'], ans: 1, exp: 'Persistent worker servers require clean request-scoped DI containers.' },
            { q: 'Which optimization improves typical Laravel/Symfony DB web endpoints MORE than PHP 8 JIT?', opts: ['Disable strict_types', 'OPcache preloading + fixing SQL N+1 queries and missing DB indexes!', 'Use global vars', 'Eval templates'], ans: 1, exp: 'Web apps are primarily I/O and allocation-bound rather than tight mathematical loops.' },
            { q: 'When `$a = [1, 2]; $b = $a;` executes in PHP, when is new array memory actually allocated?', opts: ['Immediately', 'Lazily on Copy-on-Write ONLY when `$a` or `$b` is mutated!', 'Never', 'On function return'], ans: 1, exp: 'Zend Zval refcounts share read-only buffers in O(1).' },
            { q: 'Why prefer CSRF synchronizer tokens paired with `SameSite=Lax` cookies on form POST endpoints?', opts: ['Faster TLS', 'Defense-in-depth stops forged cross-origin requests from exploiting active browser sessions cleanly', 'Required by PDO', 'Avoids JSON'], ans: 1, exp: 'CSRF tokens + `SameSite` protect authenticated state mutations.' },
            { q: 'What allows Composer’s `--optimize-autoloader --classmap-authoritative` flag to speed up PHP production containers?', opts: ['Skips type checks', 'Pre-builds one O(1) class->file map avoiding filesystem `file_exists()` stat calls on autoload!', 'Removes vendor/', 'Compiles C++'], ans: 1, exp: 'Classmap builds eliminate disk `stat()` overhead across hundreds of classes.' }
          ]
        },
        {
          id: 'php-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Budget Aggregator & Sorted Reporter',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 12,
          subtopics: ['readonly class TxRecord', 'Integer cents currency math', 'ksort() deterministic grouping', 'sprintf %02d formatting'],
          shortSummary: 'Build a floating-point-free CLI Budget Aggregator using `readonly class` records, integer cents, and deterministic `ksort()` reporting.',
          whyImportant: 'Practises strict types, `readonly` DTOs, zero-float currency math, and clean formatted output.',
          realWorldUse: 'Invoice line summarizers, billing CSV parsers, and Laravel service helpers.',
          explanation: [
            'Store minor units in `int $cents` inside `final readonly class`, group totals safely with `$totals[$cat] = ($totals[$cat] ?? 0) + $cents;`, and call **`ksort($totals)`** before formatting with `sprintf("%s=$%d.%02d", ...)`!',
            'Notice handling negative balances cleanly (`abs($cents)`) prevents broken `$-1.-5` output.'
          ],
          howItWorks: 'Deterministic sorting guarantees identical output regardless of transaction ordering.',
          syntax: 'ksort($totals);\necho sprintf("%s=$%d.%02d", $cat, intdiv($c, 100), $c % 100);',
          keyRules: ['Avoid float arithmetic on monetary amounts (`intdiv($c, 100)` + `$c % 100`).', 'Initialize unseen array buckets cleanly via `?? 0`.', 'Use `ksort()` before asserting or printing report rows.'],
          commonMistakes: ['Writing `$totals[$cat] += $cents;` on unseen keys (PHP 8 emits Undefined array key warning!).'],
          terminology: [{ term: 'intdiv($a, $b)', definition: 'Exact integer floor-toward-zero division in PHP returning `int` directly (instead of float `/`).' }],
          code: '<?php\ndeclare(strict_types=1);\n$rows = [["food", 1205], ["books", 2000], ["food", 795]];\n$totals = [];\nforeach ($rows as [$cat, $c]) { $totals[$cat] = ($totals[$cat] ?? 0) + $c; }\nksort($totals);\nforeach ($totals as $k => $c) {\n    echo sprintf("%s=$%d.%02d\\n", $k, intdiv($c, 100), $c % 100);\n}',
          expectedOutput: 'books=$20.00\nfood=$20.00',
          lineByLine: [{ line: 'intdiv($c, 100)', explanation: 'Performs clean exact integer dollar division without floating-point coercion.' }],
          exercise: {
            title: 'Integer-Cents Sorted Expense Summary',
            question: 'Aggregate `[["api", 405], ["dev", 1505], ["dev", 495]]`, `ksort`, format `"api=$4.05 dev=$20.00"` with `implode(" ", ...)`, and echo.',
            requirements: ['Use ?? 0, ksort, intdiv, and sprintf %02d'],
            starterCode: '<?php\ndeclare(strict_types=1);\n$rows = [["api", 405], ["dev", 1505], ["dev", 495]];\n$totals = [];\n// Group with ?? 0, ksort, sprintf %s=$%d.%02d, implode(" ")\n',
            hint: 'foreach ($rows as [$k, $c]) { $totals[$k] = ($totals[$k] ?? 0) + $c; } ksort($totals); $out = []; foreach ($totals as $k => $c) { $out[] = sprintf("%s=$%d.%02d", $k, intdiv($c, 100), $c % 100); } echo implode(" ", $out) . "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'api=$4.05 dev=$20.00' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\n$rows = [["api", 405], ["dev", 1505], ["dev", 495]];\n$totals = [];\nforeach ($rows as [$k, $c]) {\n    $totals[$k] = ($totals[$k] ?? 0) + $c;\n}\nksort($totals);\n$out = [];\nforeach ($totals as $k => $c) {\n    $out[] = sprintf("%s=$%d.%02d", $k, intdiv($c, 100), $c % 100);\n}\necho implode(" ", $out) . "\\n";',
            solutionExplanation: 'Combines destructured `foreach` unpacking, `?? 0`, `ksort`, and `intdiv` cleanly.'
          },
          mcqs: [
            { q: 'Why does `intdiv(405, 100)` beat `405 / 100` cleanly in PHP integer money code under `strict_types=1`?', opts: ['Faster', '`405 / 100` returns `float` `4.05` (and integer `/` throws float into strict `int` params!), whereas `intdiv` returns exact `int` `4`!', 'No difference', 'Avoids div0'], ans: 1, exp: 'PHP `/` returns float whenever operands aren’t evenly divisible (or always under precision limits).' },
            { q: 'What happens in PHP 8 when incrementing an uninitialized key `$map[$k] += 10`?', opts: ['No warning', 'Emits `Warning: Undefined array key`—write `$map[$k] = ($map[$k] ?? 0) + 10` cleanly!', 'Fatal crash', 'Returns null'], ans: 1, exp: 'Always coalesce missing associative keys explicitly.' },
            { q: 'Why call `ksort($totals)` before rendering `$totals`?', opts: ['Required for JSON', 'Ensures deterministic key sorting cleanly irrespective of input order', 'Saves RAM', 'PHP hashes randomly'], ans: 1, exp: 'Sorts keys alphabetically in place cleanly.' },
            { q: 'How does `sprintf("%02d", 5)` format single-digit cents cleanly?', opts: ['"50"', '"05"', '"5"', '"5.00"'], ans: 1, exp: 'Zero-pads to minimum 2 digits.' },
            { q: 'Why convert dollar input strings like `"19.99"` using string splitting or BCMath (`bcmul("19.99", "100", 0)`) rather than `(int)(19.99 * 100)`?', opts: ['Shorter code', 'Binary float multiplication like `(int)(19.99 * 100)` can yield `1998` (`19.989999...`)!! Always `round()` or use `bcmul`!', 'Slower PHP', 'Syntax error'], ans: 1, exp: 'Classic float truncation bug—use `(int) round($f * 100)` or `bcmul`!' }
          ]
        },
        {
          id: 'php-project-intermediate',
          title: 'Project 2 (Intermediate): Backed-Enum State Machine & Validation Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Backed Enum transition rules', 'match ([$state, $event]) tuple check', 'JsonSerializable audit output', 'Strict transition safety'],
          shortSummary: 'Engineer a clean Order State Machine enforcing legal transitions (`Draft -> Paid -> Shipped`) using PHP 8.1 Backed Enums and strict `match`.',
          whyImportant: 'Replaces brittle `$order->status = "shipped"` string mutations everywhere with one single auditable state-transition rule table.',
          realWorldUse: 'E-commerce order workflows, payment webhooks, and Symfony Workflow components.',
          explanation: [
            'Combine PHP 8.1 **`enum OrderStatus: string`** with a pure `transition(OrderStatus $s, string $ev): OrderStatus` method using strict `match`.',
            'Reject unauthorized transitions explicitly (or preserve unchanged state / throw `DomainException`) so pending orders can NEVER jump straight to shipped!'
          ],
          howItWorks: 'Strict tuple or nested `match` evaluates exact `(state, event)` pairs with zero coercion risk.',
          syntax: 'return match ([$state, $ev]) { [OrderStatus::Draft, "pay"] => OrderStatus::Paid, ... };',
          keyRules: ['Keep transition validation inside one dedicated domain method rather than duplicated across controllers.', 'Use Backed Enums for typed state values cleanly serialized to JSON/DB.', 'Test valid AND invalid transitions explicitly.'],
          commonMistakes: ['Allowing direct `$order->status = $_POST["status"]` overwrites bypassing payment/audit checks!'],
          terminology: [{ term: 'Transition Guard', definition: 'Domain precondition preventing illegal workflow state skips (e.g. `Draft -> Shipped`).' }],
          code: '<?php\ndeclare(strict_types=1);\nenum OrdState: string { case Draft = "draft"; case Paid = "paid"; case Shipped = "shipped"; }\nfunction step(OrdState $s, string $ev): OrdState {\n    return match (true) {\n        $s === OrdState::Draft && $ev === "pay" => OrdState::Paid,\n        $s === OrdState::Paid && $ev === "ship" => OrdState::Shipped,\n        default => $s,\n    };\n}\n$s1 = step(OrdState::Draft, "pay");\n$s2 = step(OrdState::Draft, "ship");\necho "{$s1->value} {$s2->value}\\n";',
          expectedOutput: 'paid draft',
          lineByLine: [{ line: '$s === OrdState::Draft && $ev === "pay"', explanation: 'Checks enum singleton identity (`===`) and exact event cleanly.' }],
          exercise: {
            title: 'Enum State Transition Verifier',
            question: 'Write `nextState(State $s, string $ev): State` on `Draft -> Paid ("pay")`, `Paid -> Shipped ("ship")`, else keep `$s`. Chain `Draft -> pay -> ship` (`shipped`) and test `Draft -> ship` (`draft`), printing `"shipped draft"`.',
            requirements: ['Use Backed Enum and strict match conditions'],
            starterCode: '<?php\ndeclare(strict_types=1);\nenum State: string { case Draft = "draft"; case Paid = "paid"; case Shipped = "shipped"; }\nfunction nextState(State $s, string $ev): State {\n    // Enforce Draft->Paid on pay, Paid->Shipped on ship\n    return $s;\n}\n$a = nextState(nextState(State::Draft, "pay"), "ship");\n$b = nextState(State::Draft, "ship");\necho "{$a->value} {$b->value}\\n";',
            hint: 'return match (true) { $s === State::Draft && $ev === "pay" => State::Paid, $s === State::Paid && $ev === "ship" => State::Shipped, default => $s };',
            testCases: [{ input: '(none)', expectedOutput: 'shipped draft' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nenum State: string { case Draft = "draft"; case Paid = "paid"; case Shipped = "shipped"; }\nfunction nextState(State $s, string $ev): State {\n    return match (true) {\n        $s === State::Draft && $ev === "pay" => State::Paid,\n        $s === State::Paid && $ev === "ship" => State::Shipped,\n        default => $s,\n    };\n}\n$a = nextState(nextState(State::Draft, "pay"), "ship");\n$b = nextState(State::Draft, "ship");\necho "{$a->value} {$b->value}\\n";',
            solutionExplanation: 'Enum identity `===` and strict `match` block illegal direct jumps cleanly.'
          },
          mcqs: [
            { q: 'Why do two accesses `OrdState::Paid === OrdState::Paid` always compare `true` in PHP 8.1?', opts: ['Value equality', 'Every Enum case in PHP is a unique singleton object instance cleanly compared by identity `===`!', 'String cast', 'Magic __toString'], ans: 1, exp: 'Enum singleton instances work seamlessly with `===` and `match`!' },
            { q: 'How do you serialize an Enum cleanly in `json_encode` without custom boilerplate?', opts: ['Cannot encode', 'Backed Enums (`enum S: string`) encode automatically directly as their scalar value (`"paid"`) in `json_encode()`!', 'Call ->toJson()', 'Needs Serializable'], ans: 1, exp: 'PHP 8.1 Backed Enums implement `BackedEnum` natively recognized by `json_encode`!' },
            { q: 'Why guard invalid transitions like `Draft -> Shipped` inside domain code even if frontend UI hides the button?', opts: ['Faster JS', 'Attackers or duplicate webhooks can hit API endpoints directly in any order!', 'OPcache rule', 'Laravel bug'], ans: 1, exp: 'Always validate domain transitions server-side.' },
            { q: 'What exception class idiomatically fits invalid business/domain state transitions in PHP?', opts: ['TypeError', 'DomainException (from SPL standard exceptions!)', 'ParseError', 'DivisionByZeroError'], ans: 1, exp: 'SPL provides `DomainException` / `LogicException` cleanly.' },
            { q: 'Can PHP Backed Enums share reusable helper behavior cleanly?', opts: ['No', 'Yes—Backed Enums support methods, constants, interfaces, AND using `trait`s (without properties)!', 'Only interfaces', 'Only static methods'], ans: 1, exp: 'Rich behavior on enums eliminates scattered switch helpers cleanly.' }
          ]
        },
        {
          id: 'php-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window API Rate Limiter & Middleware Response',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Per-tenant timestamp window eviction', 'Injectable millisecond clock param', 'Remaining quota & HTTP 429 payload', 'JSON response formatting'],
          shortSummary: 'Build a deterministic sliding-window API Rate Limiter tracking tenant timestamps, returning HTTP 200 vs 429 JSON quota headers cleanly.',
          whyImportant: 'Brings together strict PHP 8 classes, `array_values` sliding filtering, injectable clock testing, and clean JSON API error payloads.',
          realWorldUse: 'Laravel/Symfony API throttle middleware, Redis Lua backing stores, and webhook abuse protection.',
          explanation: [
            'Filter client timestamps keeping ONLY hits inside `[nowMs - windowMs + 1, nowMs]`, check `count($kept) < $maxReq`, append `$nowMs` ONLY if admitted, and return structured decision status (`allowed`, `remaining`, `httpCode`).',
            'In production PHP-FPM servers where workers don’t share local RAM across requests, back the exact same interface cleanly with Redis!'
          ],
          howItWorks: 'Injecting `$nowMs` cleanly tests window expiration in zero-sleep PHPUnit runs.',
          syntax: '$kept = array_values(array_filter($hits, fn(int $t): bool => ($nowMs - $t) < $this->winMs));',
          keyRules: ['Accept injected timestamps (`int $nowMs`) for deterministic unit tests.', 'Never record denied 429 hits into the admitted window.', 'Swap local in-memory arrays for Redis/APCu across multi-worker PHP-FPM servers in production.'],
          commonMistakes: ['Testing local `array` state inside PHP-FPM thinking subsequent HTTP requests share the same process RAM (each FPM request starts fresh—use Redis in multi-request FPM!).'],
          terminology: [{ term: 'Cross-Request Persistence', definition: 'Storing shared rate-limit state in Redis/APCu since PHP-FPM clears local request memory after each response.' }],
          code: '<?php\ndeclare(strict_types=1);\nfinal class RateLimiter {\n    private array $hits = [];\n    public function __construct(private readonly int $maxReq, private readonly int $winMs) {}\n    public function allow(string $k, int $nowMs): bool {\n        $kept = array_values(array_filter($this->hits[$k] ?? [], fn(int $t): bool => ($nowMs - $t) < $this->winMs));\n        if (count($kept) >= $this->maxReq) { $this->hits[$k] = $kept; return false; }\n        $kept[] = $nowMs;\n        $this->hits[$k] = $kept;\n        return true;\n    }\n}\n$lim = new RateLimiter(2, 500);\n$res = array_map(fn(int $t): string => $lim->allow("ip1", $t) ? "1" : "0", [0, 100, 200, 600]);\necho implode(" ", $res) . "\\n";',
          expectedOutput: '1 1 0 1',
          lineByLine: [{ line: '($nowMs - $t) < $this->winMs', explanation: 'Retains active requests inside the sliding window and frees expired slots cleanly.' }],
          exercise: {
            title: 'API Limiter Status + Remaining Count Formatter',
            question: 'Modify `allow` / build `Quota` class (`max=2, win=1000`): evaluate timestamps `[100, 200, 300, 1200]` on `"u1"` returning `"200"`, `"200"`, `"429"`, `"200"`, and print `"200 200 429 200"`.',
            requirements: ['Enforce window limit returning HTTP 200 or 429 cleanly'],
            starterCode: '<?php\ndeclare(strict_types=1);\nfinal class Quota {\n    private array $hits = [];\n    public function __construct(private readonly int $max, private readonly int $win) {}\n    public function check(string $k, int $now): int {\n        // Return 200 if allowed, 429 if rate limited\n        return 200;\n    }\n}\n$q = new Quota(2, 1000);\necho implode(" ", array_map(fn(int $t): int => $q->check("u1", $t), [100, 200, 300, 1200])) . "\\n";',
            hint: '$kept = array_values(array_filter($this->hits[$k] ?? [], fn(int $t): bool => ($now - $t) < $this->win)); if (count($kept) >= $this->max) { $this->hits[$k] = $kept; return 429; } $kept[] = $now; $this->hits[$k] = $kept; return 200;',
            testCases: [{ input: '(none)', expectedOutput: '200 200 429 200' }],
            solutionCode: '<?php\ndeclare(strict_types=1);\nfinal class Quota {\n    private array $hits = [];\n    public function __construct(private readonly int $max, private readonly int $win) {}\n    public function check(string $k, int $now): int {\n        $kept = array_values(array_filter($this->hits[$k] ?? [], fn(int $t): bool => ($now - $t) < $this->win));\n        if (count($kept) >= $this->max) {\n            $this->hits[$k] = $kept;\n            return 429;\n        }\n        $kept[] = $now;\n        $this->hits[$k] = $kept;\n        return 200;\n    }\n}\n$q = new Quota(2, 1000);\necho implode(" ", array_map(fn(int $t): int => $q->check("u1", $t), [100, 200, 300, 1200])) . "\\n";',
            solutionExplanation: 'At `t=1200`, `t=100` expires (`1200 - 100 >= 1000`), admitting the request cleanly as HTTP 200.'
          },
          mcqs: [
            { q: 'Why does a plain PHP `$this->hits = []` RateLimiter work in unit tests yet FAIL across separate HTTP requests under PHP-FPM?', opts: ['Slow arrays', 'PHP-FPM tears down in-memory variables after every single HTTP response—shared rate limiting needs Redis/Memcached!', 'OPcache deletes it', 'Strict types'], ans: 1, exp: 'Use Redis sorted sets (`ZREMRANGEBYSCORE` + `ZCARD` + `ZADD`) in PHP-FPM production clusters.' },
            { q: 'Why pass `array_values(...)` around `array_filter(...)` inside `allow()`?', opts: ['Faster hash', 'Resets sparse keys neatly (`0..n-1`) preventing sparse indices from accumulating over time', 'Required by PHP 8', 'Thread lock'], ans: 1, exp: 'Keeps array memory clean and JSON-list safe if serialized.' },
            { q: 'What standard HTTP response code + header notify clients cleanly when rate-limited?', opts: ['503 + X-Wait', '429 Too Many Requests + `Retry-After` header', '403 + Location', '401'], ans: 1, exp: 'RFC 6585 defines HTTP 429 + `Retry-After`.' },
            { q: 'Why keep `$this->max` and `$this->win` as `private readonly int` constructor promoted properties?', opts: ['Shorter syntax', 'Prevents accidental runtime mutation of quota thresholds while removing boilerplate declarations', 'OPcache inline', 'Required by Redis'], ans: 1, exp: 'Modern PHP 8.1+ promoted readonly properties are concise and safe.' },
            { q: 'Why inject `int $nowMs` instead of hardcoding `hrtime(true)` / `microtime(true)` internally?', opts: ['No clock in PHP', 'Enables 100% deterministic millisecond tests without slow `usleep()` waits!', 'Avoids float error', 'PHPUnit limit'], ans: 1, exp: 'Pure time injection makes boundary verification reliable.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'php-proj-budget',
      title: 'Cents-Exact Ledger & Sorted Category Reporter',
      difficulty: 'Beginner',
      overview: 'Aggregate financial amounts in integer cents with PHP 8 `intdiv` and deterministic `ksort()` category reports.',
      objectives: ['Use declare(strict_types=1) and integer cents', 'Sort category totals cleanly via ksort()'],
      requiredConcepts: ['strict_types=1', '?? 0 initialization', 'ksort', 'intdiv + sprintf'],
      steps: [
        'Parse line-item amounts into integer cents avoiding float drift.',
        'Aggregate totals using `($totals[$k] ?? 0) + $cents` with zero warnings.',
        'Sort via `ksort` and format exact `%d.%02d` rows.'
      ],
      sourceCode: '<?php\ndeclare(strict_types=1);\n$rows = [["api", 405], ["dev", 1505], ["dev", 495]];\n$totals = [];\nforeach ($rows as [$k, $c]) { $totals[$k] = ($totals[$k] ?? 0) + $c; }\nksort($totals);\nforeach ($totals as $k => $c) { echo sprintf("%s=$%d.%02d\\n", $k, intdiv($c, 100), $c % 100); }',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Demonstrates safe PHP 8 arithmetic and deterministic array sorting.',
      extensions: ['Stream CSV reports via `fgetcsv` + `Generator`.', 'Emit `JsonSerializable` DTO output.'],
      languageLabel: 'PHP'
    },
    {
      id: 'php-proj-fsm',
      title: 'Backed-Enum Order Workflow Engine',
      difficulty: 'Intermediate',
      overview: 'Enforce strict e-commerce state transitions (`Draft -> Paid -> Shipped`) using PHP 8.1 Backed Enums and strict `match`.',
      objectives: ['Replace fragile string statuses with Backed Enums', 'Block out-of-order transition jumps cleanly'],
      requiredConcepts: ['enum: string', 'match (true)', 'tryFrom', 'Strict ==='],
      steps: [
        'Define `enum State: string` cases.',
        'Implement pure `nextState(State $s, string $ev): State` validating legal transitions.',
        'Verify both valid progressions and rejected jumps.'
      ],
      sourceCode: '<?php\ndeclare(strict_types=1);\nenum State: string { case Draft = "draft"; case Paid = "paid"; case Shipped = "shipped"; }\nfunction step(State $s, string $e): State { return match (true) { $s === State::Draft && $e === "pay" => State::Paid, $s === State::Paid && $e === "ship" => State::Shipped, default => $s }; }\n$a = step(step(State::Draft, "pay"), "ship"); $b = step(State::Draft, "ship"); echo "{$a->value} {$b->value}\\n";',
      expectedResult: 'shipped draft',
      explanation: 'Eliminates unvalidated `$order->status` string mutations across controllers.',
      extensions: ['Persist state enums cleanly via Laravel Eloquent casts.', 'Emit audit trail JSON events.'],
      languageLabel: 'PHP'
    },
    {
      id: 'php-proj-limiter',
      title: 'Sliding-Window API Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Implement a sliding-window HTTP quota limiter cleanly tracking active request timestamps and emitting HTTP 200 vs 429 decisions.',
      objectives: ['Filter active window hits safely using array_values(array_filter)', 'Test boundary transitions deterministically'],
      requiredConcepts: ['readonly promotion', 'array_values + array_filter', 'HTTP 429', 'Time injection'],
      steps: [
        'Prune expired timestamps older than `windowMs` on each `check(key, nowMs)` call.',
        'Admit and record hits strictly when `count($kept) < $max`.',
        'Back with Redis atomic operations when deploying across PHP-FPM pods.'
      ],
      sourceCode: '<?php\ndeclare(strict_types=1);\nfinal class Q { private array $h = []; public function __construct(private readonly int $m, private readonly int $w) {} public function chk(string $k, int $n): int { $k2 = array_values(array_filter($this->h[$k] ?? [], fn(int $t): bool => ($n - $t) < $this->w)); if (count($k2) >= $this->m) { $this->h[$k] = $k2; return 429; } $k2[] = $n; $this->h[$k] = $k2; return 200; } }\n$q = new Q(2, 1000); echo implode(" ", array_map(fn($t) => $q->chk("u1", $t), [100, 200, 300, 1200])) . "\\n";',
      expectedResult: '200 200 429 200',
      explanation: 'Production API defense pattern cleanly structured for PHP 8 middleware.',
      extensions: ['Add `JsonSerializable` HTTP 429 error DTO.', 'Implement Redis sorted-set backend adapter.'],
      languageLabel: 'PHP'
    }
  ]
};
