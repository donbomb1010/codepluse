import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2PerlCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Perl', 'simulated', [
    {
      id: 'perl-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Modern Perl 5.36+ (`use v5.36`), CPAN/Test2 testing, strict/warnings lexical safety, scalars/arrays/hashes & context rules, I/O/operators, strings, conditionals, and loops.',
      topics: [
        {
          id: 'perl-intro-uses',
          title: 'Introduction to Modern Perl 5.36+, Text Processing & Systems Glue',
          chapterTitle: 'Chapter 1: Modern Perl Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Modern Perl (use v5.36 / use strict / use warnings)', 'Why legacy Perl 4 scripts give Perl a bad name', 'Text pipelines, genomics/bioinformatics, NetOps & DevOps glue', 'say vs print cleanly'],
          shortSummary: 'Modern Perl (`use v5.36;`) enables strict scoping, warnings, subroutine signatures, and `say` automatically—powering fast PCRE text pipelines and Linux/bioinformatics tools.',
          whyImportant: 'Adding a single **`use v5.36;`** header turns off all ancient unsafe Perl defaults (enforcing `strict`, `warnings`, function `signatures`, and `say`!), making modern Perl clean and reliable!',
          realWorldUse: 'High-speed log ETL parsers, bioinformatics FASTA/VCF tools, DuckDuckGo/Booking/cPanel legacy & modern systems automation.',
          explanation: [
            '**`use v5.36;`** replaces old boilerplate (`use strict; use warnings; use feature qw(say signatures);`) in ONE crisp line!',
            'Use **`say`** (prints with trailing `\\n` automatically) cleanly instead of appending `\\n` to every `print`.'
          ],
          howItWorks: 'Always put `use v5.36;` (or at minimum `use strict; use warnings;`) right below `#!/usr/bin/env perl` in EVERY script and module.',
          syntax: 'use v5.36;\nsay "Modern Perl ready!";',
          keyRules: ['Start EVERY Perl script/module with `use v5.36;` (or `use strict; use warnings;`).', 'Use `say` for clean newline-terminated output.', 'Avoid ancient un-scoped global variables and implicit `$_` nests in multi-line functions.'],
          commonMistakes: ['Omitting `use strict; use warnings;` allowing typos (`$conut` instead of `$count`) to create silent `undef` variables without errors!'],
          terminology: [{ term: 'use v5.36', definition: 'Single pragma activating `strict`, `warnings`, `say`, lexical `signatures`, and modern Perl defaults cleanly.' }],
          code: 'use v5.36;\nmy $lang = "Perl";\nsay "$lang 5.36 ready!";',
          expectedOutput: 'Perl 5.36 ready!',
          lineByLine: [{ line: 'use v5.36;', explanation: 'Enables `strict`, `warnings`, `say`, and function signatures automatically!' }],
          exercise: {
            title: 'Modern `use v5.36` Interpolated Greeting',
            question: 'Write a modern Perl script starting with `use v5.36;`, declaring `my $ver = 36;` and calling `say "Perl v5.$ver";`.',
            requirements: ['Include use v5.36;, my lexical variable, and say output'],
            starterCode: 'use v5.36;\nmy $ver = 36;\n# Print Perl v5.36 using say\n',
            hint: 'say "Perl v5.$ver";',
            testCases: [{ input: '(none)', expectedOutput: 'Perl v5.36' }],
            solutionCode: 'use v5.36;\nmy $ver = 36;\nsay "Perl v5.$ver";',
            solutionExplanation: '`use v5.36;` grants `say` cleanly with strict/warnings enforcement.'
          },
          mcqs: [
            { q: 'What huge safety upgrade comes automatically when placing `use v5.36;` at line 1 of a Perl file?', opts: ['Enables Python syntax', 'Activates `strict`, `warnings`, `say`, AND native subroutine parameter `signatures` cleanly in one pragma!', 'Compiles C', 'Disables regex'], ans: 1, exp: 'Never ship Perl without `strict` and `warnings` enabled.' },
            { q: 'What bug hits an un-strict old Perl script if you misspell `$score` as `$scroe`?', opts: ['Compile error', 'Autovivifies `$scroe = undef` silently causing mysterious `0`/empty results!', 'Throws Exception', 'Crash'], ans: 1, exp: '`use strict;` turns undeclared variable typos into immediate compile failures.' },
            { q: 'How does `say $val;` improve over `print $val . "\\n";`?', opts: ['Escapes HTML', 'Appends `\\n` automatically cleanly!', 'Formats JSON', 'Thread locks'], ans: 1, exp: 'Enabled automatically by `use v5.10;` or `use v5.36;`.' },
            { q: 'Which warning catches accidentally using `"abc"` in math (`"abc" + 1`)?', opts: ['No warning', '`use warnings;` emits `Argument "abc" isn\'t numeric in addition` immediately!', 'Strict only', 'SyntaxError'], ans: 1, exp: 'Pair `use warnings FATAL => ...` cautiously or review warning logs in CI.' },
            { q: 'Do modern Perl (`v5.36+`) subroutines STILL force manual `my ($a, $b) = @_;` unpacking?', opts: ['Yes, always', 'No! `use v5.36;` enables clean `sub add ($a, $b) { ... }` signatures out of the box!', 'Only objects', 'Needs Moose'], ans: 1, exp: 'Native parameter validation rejects wrong argument counts cleanly too!' }
          ]
        },
        {
          id: 'perl-cpan-testing',
          title: 'Tooling (`cpanm`, `perltidy`, `Perl::Critic`), `prove` & Unit Testing (`Test2::V0`)',
          chapterTitle: 'Chapter 1: Modern Perl Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['CPAN & local::lib / Carton cpanfile lockfiles', 'prove test harness + Test::More / Test2::V0', 'perltidy & Perl::Critic static cleanliness', 'Scalar strict comparison is vs == vs eq!!'],
          shortSummary: 'Manage dependencies cleanly with `cpanfile` + `cpanm`, verify behavior via `prove` / `Test2::V0` (`is` vs `==` / `eq`), and lint code with `Perl::Critic`.',
          whyImportant: 'Classic Perl beginner bug: testing strings with **`==`** (`"apple" == "orange"` evaluates **`TRUE`** cleanly because BOTH coerce numerically to `0`!!)—ALWAYS compare strings via **`eq`** and numbers via **`==`**!',
          realWorldUse: 'CPAN modules, CI test suites (`prove -lr t/`), and static `Perl::Critic` checks.',
          explanation: [
            '**String vs Numeric Comparison**: **`eq` / `ne` / `cmp`** compare TEXT (`"01" ne "1"`); **`==` / `!=` / `<=>`** coerce to NUMBERS (`"01" == "1"` and `"apple" == "orange"`!!).',
            'In **`Test2::V0`** / `Test::More`, use `is($got, $expected, "desc")` cleanly and run all `.t` test scripts via `prove -lrv t/`.'
          ],
          howItWorks: 'Commit `cpanfile` (plus `cpanfile.snapshot` via Carton) for reproducible CI Perl dependency installs.',
          syntax: 'use v5.36;\nmy $ok = ("v1" eq "v1") && (10 == 10);',
          keyRules: ['ALWAYS use `eq`/`ne`/`lt`/`gt`/`cmp` for Strings and `==`/`!=`/`<`/`>`/`<=>` for Numbers!', 'Run `prove -l t/` regularly; commit `cpanfile` for project dependencies.', 'Enforce `perltidy` formatting & `Perl::Critic` hygiene in CI.'],
          commonMistakes: ['Writing `if ($env == "prod")` evaluating TRUE EVEN WHEN `$env = "dev"` (`"dev" == "prod"` is `0 == 0` -> TRUE!!).'],
          terminology: [{ term: 'eq vs == Trap', definition: 'Perl chooses comparison semantics by operator (`eq` for strings, `==` for numbers)—never compare strings with `==`!' }],
          code: 'use v5.36;\nsub slug ($s) { return lc($s =~ s/^\\s+|\\s+$//gr =~ s/ /-/gr); }\ndie "Fail" unless slug("Code Pulse") eq "code-pulse";\nsay "CPAN_READY:" . slug("Perl Five");',
          expectedOutput: 'CPAN_READY:perl-five',
          lineByLine: [{ line: 'unless slug("Code Pulse") eq "code-pulse"', explanation: 'Uses explicit string equality `eq` (never numeric `==`) verifying exact slug text.' }],
          exercise: {
            title: 'String `eq` Guard & Numeric Clamper',
            question: 'Write `sub clamp_pct ($n) { return $n < 0 ? 0 : ($n > 100 ? 100 : $n); }`, assert `clamp_pct(-5) == 0 && clamp_pct(140) == 100`, check `"ok" eq "ok"`, and print `say "PASS:" . clamp_pct(90);`.',
            requirements: ['Use use v5.36; signature syntax, == for ints, and eq for strings'],
            starterCode: 'use v5.36;\nsub clamp_pct ($n) {\n  # Clamp $n into 0..100 cleanly\n  return $n;\n}\ndie "fail" unless clamp_pct(-5) == 0 && clamp_pct(140) == 100 && "ok" eq "ok";\nsay "PASS:" . clamp_pct(90);',
            hint: 'return $n < 0 ? 0 : ($n > 100 ? 100 : $n);',
            testCases: [{ input: '(none)', expectedOutput: 'PASS:90' }],
            solutionCode: 'use v5.36;\nsub clamp_pct ($n) {\n  return $n < 0 ? 0 : ($n > 100 ? 100 : $n);\n}\ndie "fail" unless clamp_pct(-5) == 0 && clamp_pct(140) == 100 && "ok" eq "ok";\nsay "PASS:" . clamp_pct(90);',
            solutionExplanation: 'Distinguishing `==` and `eq` prevents silent `"dev" == "prod"` bugs completely.'
          },
          mcqs: [
            { q: 'What surprising bug occurs if you write `if ($mode == "prod") { wipe_db(); }` when `$mode = "dev"`?!', opts: ['Syntax error', 'Both `"dev"` and `"prod"` coerce to `0`, so `"dev" == "prod"` is **TRUE**, wiping the DB!! Always write `$mode eq "prod"`!', 'Throws TypeError', 'Evaluates false'], ans: 1, exp: 'Rule #1 of Perl: `eq`/`ne` for Strings, `==`/`!=` for Numbers!' },
            { q: 'Which CLI command runs Perl’s standard TAP `.t` test directory cleanly?', opts: ['perl test', '`prove -l t/`', 'cpan test', 'make check'], ans: 1, exp: '`prove` summarizes passing/failing assertions in TAP format cleanly.' },
            { q: 'Notice Perl’s `Test::More` / `Test2::V0`: which checks string vs deep array structure cleanly?', opts: ['assertEq', '`is($got, $want, $name)` for scalars and `is_deeply` (or `Test2::V0::is`) for hashes/arrays!', 'same()', 'check()'], ans: 1, exp: '`Test2::V0` upgrades `is` cleanly to compare nested structures too.' },
            { q: 'How do Perl teams lock repeatable CPAN module versions cleanly across servers?', opts: ['cpan global', '`cpanfile` + `Carton` (`cpanfile.snapshot`) or `cpm`!', 'Edit @INC paths manually', 'Copy /usr/lib'], ans: 1, exp: '`Carton` isolates app dependencies per project cleanly.' },
            { q: 'What static tool flags risky legacy patterns (`no strict`, 2-arg `open`, string `==`) cleanly in Perl?', opts: ['perltidy', '`Perl::Critic` (`perlcritic`)!', 'deparse', 'gcc -Wall'], ans: 1, exp: '`perltidy` formats code cleanly; `Perl::Critic` catches bugs/antipatterns.' }
          ]
        },
        {
          id: 'perl-scalars-hashes',
          title: 'Sigils (`$`, `@`, `%`), Lexical `my` Scope, Context Rules & Hashes',
          chapterTitle: 'Chapter 1: Modern Perl Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Why $arr[0] and $hash{k} start with $ (you access ONE scalar!)', 'Scalar vs List Context (`my $len = @arr;` returns count!!)', 'my vs our vs Read-only Constants (use constant / Readonly)', 'Hash slice & defined/exists checks (`exists $h{k}` vs `defined`)'],
          shortSummary: 'Master Perl’s intuitive **what-you-want sigil rule** (`$` = 1 item, `@` = list, `%` = key/val map), **Scalar vs List Context**, and `exists` vs `defined` on hashes.',
          whyImportant: 'Once Perl’s **sigil rule** clicks (`$arr[0]` asks for ONE `$scalar` from `@arr`, while `@hash{"a", "b"}` asks for a `@list` slice from `%hash`!), Perl syntax suddenly makes total sense!!',
          realWorldUse: 'Fast CSV parsing, hash slices (`@cfg{qw(host port)}`), and context-aware APIs.',
          explanation: [
            '**Sigil = Shape of Result**: `$` means a single scalar (`$x`, `$list[0]`, `$map{key}`); `@` means a list (`@list`, `@map{qw(a b)}`); `%` means an unordered key/value hash (`%map`).',
            '**Context Matters**: evaluating `@arr` in **scalar context** (`my $n = @arr;`) returns element count (`O(1)`!), while **list context** (`my @copy = @arr;`) unpacks items! Check key presence in `%h` via **`exists $h{$k}`** (not `if ($h{$k})` which autovivifies nothing YET fails cleanly on `0`!).'
          ],
          howItWorks: 'Beware `undef` vs `0` vs `""`: check `exists $h{$k}` (key in hash), `defined $v` (not `undef`), or truthiness cleanly!',
          syntax: 'my @tags = qw(go pl rb);\nmy $count = @tags;\nmy %cfg = (host => "db", port => 5432);',
          keyRules: ['Check hash key presence using `exists $hash{$key}` (not `defined` or boolean truthiness if value could be `0`/`""`!).', 'Use `my` lexical variables everywhere; avoid `our` package globals unless configuring Exporter.', 'Write `qw(a b c)` quote-words cleanly for readable string lists without comma/quote noise.'],
          commonMistakes: ['Writing `my ($x) = @arr;` (list context: grabs `$arr[0]`!) vs `my $x = @arr;` (scalar context: gets ARRAY LENGTH!!).', 'Checking `if ($hash{$k})` when `$hash{$k} = 0` or `""` is a valid stored value (`0` and `""` are falsy!).'],
          terminology: [
            { term: 'Scalar vs List Context', definition: 'Expressions return different values based on what LHS asks for (`my $n = @xs` gives count, `my ($first) = @xs` gives first item!).' },
            { term: 'exists vs defined', definition: '`exists $h{k}` tests key presence (even if value is `undef`); `defined $x` tests non-`undef` (even if `0` or `""`).' }
          ],
          code: 'use v5.36;\nmy @xs = qw(a b c);\nmy $n = @xs;\nmy %m = (ok => 0, name => "ada");\nsay "$n exists_ok=" . (exists $m{ok} ? "1" : "0") . " name=$m{name}";',
          expectedOutput: '3 exists_ok=1 name=ada',
          lineByLine: [{ line: 'exists $m{ok}', explanation: 'Correctly sees key `ok` exists even though its value is falsy `0`!' }],
          exercise: {
            title: 'Context Count vs Unpack & Safe `exists` Guard',
            question: 'Given `my @items = qw(dev qa prod); my $cnt = @items; my ($first) = @items;` and `my %scores = (zero => 0);`, check `exists $scores{zero}` -> `1` and `exists $scores{none}` -> `0`, printing `"3:dev 1:0"`.',
            requirements: ['Demonstrate scalar vs list context assignment and exists %hash check cleanly'],
            starterCode: 'use v5.36;\nmy @items = qw(dev qa prod);\nmy $cnt = @items;\nmy ($first) = @items;\nmy %scores = (zero => 0);\n# Check exists $scores{zero} and $scores{none}\n',
            hint: 'say "$cnt:$first " . (exists $scores{zero} ? 1 : 0) . ":" . (exists $scores{none} ? 1 : 0);',
            testCases: [{ input: '(none)', expectedOutput: '3:dev 1:0' }],
            solutionCode: 'use v5.36;\nmy @items = qw(dev qa prod);\nmy $cnt = @items;\nmy ($first) = @items;\nmy %scores = (zero => 0);\nsay "$cnt:$first " . (exists $scores{zero} ? 1 : 0) . ":" . (exists $scores{none} ? 1 : 0);',
            solutionExplanation: 'Parentheses `(my ($first) = @items)` create list context (`"dev"`), whereas scalar `my $cnt = @items` returns length `3`!'
          },
          mcqs: [
            { q: 'Compare `my $x = @arr;` vs `my ($x) = @arr;` when `@arr = (10, 20, 30)`:', opts: ['Both set $x = 10', 'First (`$x`) assigns length **`3`** (scalar context!), second (`($x)`) assigns **`10`** (list context)!', 'Both set $x = 3', 'Throws error'], ans: 1, exp: 'Parentheses on LHS flip scalar assignment cleanly into list destructuring!' },
            { q: 'Why does `if ($cfg{retries})` return FALSE EVEN WHEN `$cfg{retries} = 0` was explicitly configured?!', opts: ['Zero undefs key', '`0`, `"0"`, `""`, `()` and `undef` are ALL falsy in Perl—ALWAYS use `exists $cfg{retries}` or `//` defined-or!', 'Need eq', 'Bug'], ans: 1, exp: 'Note `"0"` (single zero string!) is ALSO falsy in Perl—use `defined` / `//`!!' },
            { q: 'How do you extract two keys `"host"` and `"port"` together in ONE clean line from `%cfg`?', opts: ['my ($h, $p) = $cfg{host, port}', '`my ($h, $p) = @cfg{qw(host port)};` (Hash Slice using `@` because you want a list of 2 items!)', 'my ($h, $p) = %cfg', '$cfg->slice()'], ans: 1, exp: 'Hash slices `@hash{@keys}` make multi-field unpacking ultra-concise.' },
            { q: 'What returns `keys %h` in scalar context (`my $k = keys %h;`)?', opts: ['First key string', 'Number of keys in `%h` cleanly (`0` if empty)!', 'Array ref', 'Random key'], ans: 1, exp: '`%h` evaluated directly in boolean `if (%h)` efficiently tests non-emptiness cleanly!' },
            { q: 'Wait—check Perl’s weird falsy rule carefully: is the string `"0"` truthy or falsy in `if ("0")`?', opts: ['Truthy like Python/Ruby', '**FALSY**!! `"0"` evaluates false in Perl (`"00"` is truthy)—ALWAYS use `length($s)` or `defined($s)` instead of `if ($str)`!!', 'SyntaxError', 'Depends on v5.36'], ans: 1, exp: 'CRITICAL Perl rule: `"0"` is falsy cleanly—check `length($str)` instead of `if ($str)` whenever `"0"` is valid input!' }
          ]
        },
        {
          id: 'perl-types-casting-defined-or',
          title: 'Scalar Context Conversion, `"0"` Truthiness Trap, Defined-Or (`//`) & Explicit Parsing',
          chapterTitle: 'Chapter 1: Modern Perl Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Defined-or // ($x // "default") vs logical-or || ($x || "default" drops 0 & ""!!)', 'Perl falsy trap: undef, 0, 0.0, "", "0"!', 'Scalar::Util looks_like_number vs regex validation', 'Integer division via use integer or int()'],
          shortSummary: 'Eliminate the classic `0` / `"0"` fallback bug by replacing `||` defaults with **defined-or `//`**, and validate external numeric strings safely using `Scalar::Util::looks_like_number`.',
          whyImportant: 'Classic bug: `$retries = $arg || 3;` **silently turns valid `0` into `3`!!** Using **`$arg // 3`** (`defined-or`) swaps ONLY `undef` for `3` while keeping `0`, `"0"`, and `""` intact cleanly!!',
          realWorldUse: 'Safe CLI defaults (`$workers // 4`), checking non-empty strings via `length($s // "")`, and numeric input guards.',
          explanation: [
            '**`//` (Defined-Or)** & **`//=`**: tests **`defined($lhs)`** (NOT boolean truthiness!), preserving valid `0`, `"0"`, and `""` defaults safely!',
            'Because Perl automatically coerces `"12px" + 1 == 13` with only a warning (or silently cleanly in older scripts!), validate numbers explicitly via regex `/\\A[+-]?\\d+\\z/` or `Scalar::Util::looks_like_number`!'
          ],
          howItWorks: '`length($s // "") > 0` safely accepts `"0"` while rejecting `""` and `undef` without warnings!',
          syntax: 'my $limit = $input // 0;\nmy $is_int = ($s // "") =~ /\\A-?\\d+\\z/;',
          keyRules: ['ALWAYS use `//` (`//=`), NOT `||` (`||=`), for default argument fallbacks (`my $port = $p // 8080;`).', 'Test string non-emptiness with `defined($s) && length($s) > 0` (NOT `if ($s)` which fails on `"0"`!).', 'Validate external numeric text strictly with `/\\A[+-]?\\d+\\z/` before arithmetic.'],
          commonMistakes: ['Writing `my $port = $user_port || 80;` turning explicit `0` (ephemeral OS port!) silently into `80`!', 'Checking `if ($query)` rejecting user search `"0"`!'],
          terminology: [{ term: 'Defined-Or (//)', definition: 'Short-circuit operator returning left operand if `defined` (even `0` or `""`), falling back strictly on `undef`.' }],
          code: 'use v5.36;\nmy $z = 0;\nmy $bad = $z || 9;\nmy $good = $z // 9;\nsay "or=$bad defor=$good len0=" . length("0");',
          expectedOutput: 'or=9 defor=0 len0=1',
          lineByLine: [{ line: 'my $good = $z // 9;', explanation: 'Preserves valid `0` cleanly while falling back strictly on `undef`!' }],
          exercise: {
            title: 'Defined-Or `//` Default & Strict Integer Parser',
            question: 'Write `sub parse_or_zero ($s) { return (defined($s) && $s =~ /\\A\\d+\\z/) ? int($s) : -1; }` and test `$x // 5` for `undef` (`5`) vs `0` (`0`). Print `"${parse_or_zero("12")}:${parse_or_zero("12x")} ${(undef // 5)}:${(0 // 5)}"` -> `"12:-1 5:0"`.',
            requirements: ['Use strict integer regex /\\A\\d+\\z/ and // defined-or'],
            starterCode: 'use v5.36;\nsub parse_or_zero ($s) {\n  # Return int($s) if defined and strictly digits \\A\\d+\\z else -1\n  return -1;\n}\nmy $u = undef; my $z = 0;\nsay parse_or_zero("12") . ":" . parse_or_zero("12x") . " " . ($u // 5) . ":" . ($z // 5);',
            hint: 'return (defined($s) && $s =~ /\\A\\d+\\z/) ? int($s) : -1;',
            testCases: [{ input: '(none)', expectedOutput: '12:-1 5:0' }],
            solutionCode: 'use v5.36;\nsub parse_or_zero ($s) {\n  return (defined($s) && $s =~ /\\A\\d+\\z/) ? int($s) : -1;\n}\nmy $u = undef; my $z = 0;\nsay parse_or_zero("12") . ":" . parse_or_zero("12x") . " " . ($u // 5) . ":" . ($z // 5);',
            solutionExplanation: '`//` protects `0` cleanly while `\\A\\d+\\z` avoids silent `"12x" -> 12` prefix coercion.'
          },
          mcqs: [
            { q: 'Why did `$retries = $opt // 3;` fix a nasty bug over `$retries = $opt || 3;` when `$opt = 0`?', opts: ['Runs faster', 'Logical `||` treats `0` as falsy returning `3`, whereas `//` checks `defined($opt)` and preserves `0` cleanly!', 'Works on hashes', 'Avoids warnings'], ans: 1, exp: 'Prefer `//` and `//=` everywhere for defaults in modern Perl!' },
            { q: 'What fails in `sub greet ($name) { return "NA" unless $name; return $name; }` if someone passes `$name = "0"`?', opts: ['Concat error', '`"0"` is falsy in Perl—so `greet("0")` wrongly returns `"NA"`! Fix with `unless defined($name) && length($name)`!', 'Syntax error', 'Works fine'], ans: 1, exp: 'Check `length($name)` whenever `"0"` or whitespace matters.' },
            { q: 'Wait—what happens with `"42px" + 8` in Perl without regex validation?', opts: ['Throws TypeError', 'Emits an `"isn\'t numeric"` warning AND evaluates cleanly to `50` using leading prefix `"42"`!', 'Evaluates to 8', 'Concatenates strings'], ans: 1, exp: 'Always validate external number inputs via regex `/\\A[+-]?\\d+\\z/` first!' },
            { q: 'In Perl, what value returns `7 / 2` vs `int(7 / 2)`?', opts: ['3 and 3', '`3.5` (floating-point division by default!) vs `3` (or `use integer;`)!', 'Both 3.5', 'Throws exception'], ans: 1, exp: 'Perl `/` is float division cleanly (`int()` or `use integer` truncates).' },
            { q: 'What evaluates `undef + 5` under `use warnings;`?', opts: ['NullPointerError', 'Emits `"Use of uninitialized value in addition"` warning and treats `undef` as `0` (`5`)!', 'Returns undef', 'NaN'], ans: 1, exp: 'Guard nullable arithmetic explicitly via `($x // 0)` eliminating uninitialized warnings cleanly.' }
          ]
        },
        {
          id: 'perl-io-operators-strings',
          title: 'Console I/O (`chomp`, `<>`), String Ops (`.`, `x`), Heredoc & Formatting (`sprintf`)',
          chapterTitle: 'Chapter 1: Modern Perl Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['chomp vs chop newline stripping', 'String concat . & repetition x ("-" x 5)', 'Indented <<~\'EOF\' squiggly heredoc (Perl 5.26+!)', 'sprintf deterministic zero padding & single vs double quotes'],
          shortSummary: 'Trim input records safely (`chomp`), format aligned outputs cleanly via `sprintf`, and write clean indented multi-line literals with Perl 5.26+ `<<~` squiggly heredocs.',
          whyImportant: 'Perl 5.26 added clean **indented heredocs (`<<~\'TXT\'`)**, AND remembering **`chomp`** (strips ONLY newline) vs **`chop`** (deletes last character unconditionally!) saves user strings!',
          realWorldUse: 'Clean SQL/HTML template blocks (`<<~\'SQL\'`), tabular reports (`sprintf`), and UNIX `<STDIN>` filters.',
          explanation: [
            '**String Operators**: concatenation uses dot **`.`** (`"a" . "b"`), NOT `+` (remember `"1" + "2" == 3` in Perl!), and **`x`** repeats strings (`"*" x 4` = `"****"`!).',
            '**`<<~EOF`** (Perl 5.26+) strips leading shared indentation cleanly; single-quote delimiter `<<~\'EOF\'` disables variable `$` interpolation cleanly!'
          ],
          howItWorks: '`chomp($line)` mutates `$line` in place and returns `1` if a trailing record separator was removed (NOT the string itself!).',
          syntax: 'my $sql = <<~\'SQL\';\n  SELECT * FROM logs\nSQL\nchomp(my $in = "hi\\n");',
          keyRules: ['ALWAYS use `.` for string joining (never `+`!).', 'Remember `chomp($s)` mutates `$s` IN-PLACE returning count trimmed—do NOT assign `my $x = chomp($s)` (`$x` becomes `1`!).', 'Use `<<~\'EOF\'` squiggly single-quoted heredoc for clean uninterpolated templates.'],
          commonMistakes: ['Writing `my $line = chomp(<STDIN>);` setting `$line = 1` instead of the text line!! Write `chomp(my $line = <STDIN>);`!'],
          terminology: [{ term: 'chomp Return Trap', definition: '`chomp($s)` mutates `$s` and returns number of chars stripped (assigning `my $x = chomp($s)` assigns `1`!).' }],
          code: 'use v5.36;\nmy $s = "perl\\n";\nchomp($s);\nsay "$s-" . ("*" x 3) . " " . sprintf("$%d.%02d", 4, 5);',
          expectedOutput: 'perl-*** $4.05',
          lineByLine: [{ line: 'chomp($s);', explanation: 'Mutates `$s` in-place stripping trailing newline cleanly.' }],
          exercise: {
            title: 'In-Place `chomp` + Indented Squiggly Heredoc & `sprintf`',
            question: 'Set `chomp(my $tag = "v2\\n");`, repeat `"="` 3 times (`"=" x 3`), and format `sprintf("%s-%s:%02d", $tag, "=" x 3, 7)` printing `"v2-===:07"`.',
            requirements: ['Use chomp(my $v = ...), x repetition, and sprintf cleanly'],
            starterCode: 'use v5.36;\nchomp(my $tag = "v2\\n");\n# Output v2-===:07 using x repetition and sprintf\n',
            hint: 'say sprintf("%s-%s:%02d", $tag, "=" x 3, 7);',
            testCases: [{ input: '(none)', expectedOutput: 'v2-===:07' }],
            solutionCode: 'use v5.36;\nchomp(my $tag = "v2\\n");\nsay sprintf("%s-%s:%02d", $tag, "=" x 3, 7);',
            solutionExplanation: '`chomp(my $x = ...)` trims safely inside declaration while `sprintf` guarantees exact zero padding.'
          },
          mcqs: [
            { q: 'What bug ruins `my $name = chomp($raw);` when `$raw = "Ada\\n"`?!', opts: ['No change', '`chomp` modifies `$raw` IN PLACE and returns `1` (the count of chars removed)—setting `$name = 1`!! Write `chomp(my $name = $raw);`!', 'Throws Error', 'Deletes "a"'], ans: 1, exp: 'Classic Perl beginner mistake cleanly avoided via `chomp(my $x = ...)`.' },
            { q: 'Why does `"hello" + "world"` print `0` (plus two warnings!) in Perl?', opts: ['Bug', '`+` is strictly numeric addition—concatenation in Perl ALWAYS uses dot `.` (`"hello" . "world"`)!', 'SyntaxError', 'Uses x'], ans: 1, exp: '`.` = string concat; `+` = numeric add; `==` = numeric compare; `eq` = string compare!' },
            { q: 'Notice Perl 5.26+ indented heredoc `<<~\'TXT\'`: what do the `~` and single quotes `\'TXT\'` do?', opts: ['Reverse string', '`~` strips shared leading code indentation AND `\'...\'` prevents accidental `$var` / `@arr` interpolation!', 'Creates array', 'Forces UTF-8'], ans: 1, exp: 'Cleaner than unindented `<<\'TXT\'` in functions and methods.' },
            { q: 'Wait—when printing an email literal `"dev@corp.io"` inside DOUBLE quotes (`say "dev@corp.io"`), what sneaky Perl error happens?', opts: ['None', 'Perl tries to interpolate `@corp` as an ARRAY `@corp`! Escape `\\@` or use single quotes `\'dev@corp.io\'`!', 'Prints hex', 'Syntax error on dot'], ans: 1, exp: '`$` AND `@` both interpolate inside `"..."`—single quotes `\'...\'` prevent interpolation completely!' },
            { q: 'What operator repeats list or string elements (`("-") x 4` vs `"-" x 4`)?', opts: ['*', '`x` repetition operator cleanly!', '**', 'repeat'], ans: 1, exp: '`my @zeros = (0) x 5;` initializes a 5-element zero array cleanly too!' }
          ]
        },
        {
          id: 'perl-conditionals-switch',
          title: 'Conditionals (`if`/`elsif`/`unless`) & Safe Dispatch Tables (Why Avoid Deprecated `given/when`)',
          chapterTitle: 'Chapter 1: Modern Perl Foundations',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['if / elsif / else (note elsif spelling!)', 'Single-branch unless guards without else', 'Why Perl 5.38+ deprecated experimental given/when smartmatch!!', 'Clean Hash Dispatch Tables replacing huge elsif chains'],
          shortSummary: 'Write readable conditional guards (`if`/`elsif` & flat `unless`), avoid deprecated `given`/`when` smartmatch `~~`, and model branching cleanly with Perl Hash dispatch tables.',
          whyImportant: 'Modern Perl (`5.38`/`5.40`) officially **removed/deprecated `given`/`when` smartmatch (`~~`)** due to inconsistent coercions—using **`if/elsif` + Hash Dispatch Tables (`$handlers{$cmd}->()`)** is faster, clearer, and 100% future-proof!',
          realWorldUse: 'CLI subcommand dispatch (`%CMD = (sync => \\&do_sync, ...)`), flat guard clauses, and router callbacks.',
          explanation: [
            '**Spelling Alert**: Perl uses **`elsif`** (NO second `e`—not `elseif` and not `elif`!).',
            'Replace long `if/elsif` dispatchers cleanly with **Hash Code-Reference Dispatch Tables** (`my %DISPATCH = (add => sub ($a,$b) { $a + $b });`)—O(1) lookup and easily extensible!'
          ],
          howItWorks: 'Check `exists $DISPATCH{$op}` BEFORE invoking `$DISPATCH{$op}->(...)` cleanly falling back to `"ERR"`!',
          syntax: 'my %OPS = (up => sub ($s) { uc($s) });\nmy $res = exists $OPS{$op} ? $OPS{$op}->($txt) : "ERR";',
          keyRules: ['Spell `elsif` cleanly (not `elseif`!).', 'NEVER use experimental/removed `given`/`when` or `~~` smartmatch—use `if`/`elsif` or Hash Dispatch Tables.', 'Reserve trailing `unless` strictly for simple positive early guards (`return if !...` / `die unless ...`) without `else`.'],
          commonMistakes: ['Using deprecated `given ($x) { when ("a") ... }` producing warnings and breaking in Perl 5.42+!', 'Misspelling `elseif` or `elif` cleanly throwing syntax error!'],
          terminology: [{ term: 'Hash Dispatch Table', definition: 'Associative table mapping string command keys directly to anonymous `sub` references in O(1) time.' }],
          code: 'use v5.36;\nmy %ROUTES = (health => sub { "200:UP" }, ping => sub { "200:PONG" });\nsub route ($p) { return exists $ROUTES{$p} ? $ROUTES{$p}->() : "404:MISS"; }\nsay route("ping") . " | " . route("other");',
          expectedOutput: '200:PONG | 404:MISS',
          lineByLine: [{ line: 'exists $ROUTES{$p} ? $ROUTES{$p}->() : "404:MISS"', explanation: 'Invokes matched anonymous subroutine cleanly via `->()` arrow dereference in O(1)!' }],
          exercise: {
            title: 'Hash Dispatch Calculator (`elsif`-Free)',
            question: 'Build `%OPS` dispatch hash with `add => sub ($a, $b) { $a + $b }` and `mul => sub ($a, $b) { $a * $b }`. Write `sub calc ($op, $a, $b)` returning `$OPS{$op}->($a, $b)` if `exists $OPS{$op}` else `"ERR"`. Print `calc("mul", 6, 7) . " " . calc("bad", 1, 2)` -> `"42 ERR"`.',
            requirements: ['Use Hash code-ref dispatch table and exists check cleanly'],
            starterCode: 'use v5.36;\nmy %OPS = (\n  add => sub ($a, $b) { $a + $b },\n  mul => sub ($a, $b) { $a * $b },\n);\nsub calc ($op, $a, $b) {\n  # Check exists $OPS{$op} and invoke ->($a, $b) else "ERR"\n  return "ERR";\n}\nsay calc("mul", 6, 7) . " " . calc("bad", 1, 2);',
            hint: 'return exists $OPS{$op} ? $OPS{$op}->($a, $b) : "ERR";',
            testCases: [{ input: '(none)', expectedOutput: '42 ERR' }],
            solutionCode: 'use v5.36;\nmy %OPS = (\n  add => sub ($a, $b) { $a + $b },\n  mul => sub ($a, $b) { $a * $b },\n);\nsub calc ($op, $a, $b) {\n  return exists $OPS{$op} ? $OPS{$op}->($a, $b) : "ERR";\n}\nsay calc("mul", 6, 7) . " " . calc("bad", 1, 2);',
            solutionExplanation: 'Dispatch hashes replace verbose `elsif` chains AND avoid deprecated `given/when` completely!'
          },
          mcqs: [
            { q: 'Why do modern Perl guides strongly forbid `given / when` and `~~` smartmatch?', opts: ['Slower CPU', 'Complex buggy type coercion rules led official Perl (5.38+) to deprecate and schedule removal of `given`/`when` and `~~`!', 'Only Linux', 'No closures'], ans: 1, exp: 'Use `if / elsif / else` cleanly or `%HASH` dispatch tables.' },
            { q: 'Notice Perl’s exact keyword spelling for chained branches:', opts: ['else if only', '`elsif` (NO second `e`!)', 'elif', 'elseif'], ans: 1, exp: '`elsif` matches Ruby cleanly (`elif` is Python!).' },
            { q: 'What subtle bug hides in `my $x = 5 if $cond;` (conditional trailing `if` ON a `my` declaration)?!', opts: ['Syntax error cleanly in 5.36?', 'Classic undefined behavior in older Perl leaving `$x` keeping stale values across calls—ALWAYS declare `my $x;` separately BEFORE `if`!', 'Slower loop', 'Memory leak'], ans: 1, exp: 'Perl now warns/deprecates statement modifiers on `my` declarations cleanly—initialize `my $x = $cond ? 5 : undef;`!' },
            { q: 'How do you dereference and invoke a subroutine reference stored inside `%OPS` at key `$k`?', opts: ['$OPS{$k}() only', '`$OPS{$k}->($arg)` (explicit arrow `->()` works cleanly on any `$ref`)!', 'call($OPS{$k})', 'run %OPS'], ans: 1, exp: '`->` clearly signals invoking a code reference (`sub { ... }`).' },
            { q: 'When is trailing `unless` idiomatic (`die "Bad" unless $ok;`) vs confusing?', opts: ['In nested if/else', 'Great strictly for short 1-line guard clauses (`next unless ...`, `return unless ...`); NEVER mix `unless` with `else`!', 'With multiple && || negations', 'On my declarations'], ans: 1, exp: 'If `unless` needs `else` or complex `&&`, switch immediately to `if`.' }
          ]
        },
        {
          id: 'perl-loops-control',
          title: 'Loops (`for`, `while`, `each`), Explicit Loop Vars (`for my $x`) & `next`/`last`',
          chapterTitle: 'Chapter 1: Modern Perl Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['ALWAYS explicit for my $item (@arr) vs $_ aliasing traps!', 'next (continue), last (break), redo & LABELED loops', 'for my $i (0 .. $#arr) index loops safely', 'sort keys %hash determinism (never raw keys %hash!)'],
          shortSummary: 'Iterate collections safely with explicit `for my $x (@list)`, remember Perl aliases `$x` directly to array elements, use `next`/`last` (NOT `continue`/`break`!), and always `sort keys %hash`.',
          whyImportant: 'Two essential Perl loop secrets: (1) Perl’s loop keywords are **`next`** and **`last`** (`continue` means something totally different!!), and (2) `for my $x (@arr)` makes `$x` a **LIVE ALIAS** mutating `@arr` if you assign `$x = ...` inside the loop!!',
          realWorldUse: 'Safe log scanning (`while (my $line = <$fh>)`), sorted `%hash` reporting (`for my $k (sort keys %h)`), and labeled 2D search exits.',
          explanation: [
            '**`for` == `foreach`**: write `for my $item (@items)` explicitly instead of relying on global `$_` which nested helper calls can overwrite silently!',
            '**`next`** skips to next iteration; **`last`** breaks out of loop (`OUTER: for ... { last OUTER if ...; }`). Always **`sort keys %hash`** because Perl randomizes hash order per process for HashDoS security!'
          ],
          howItWorks: '`0 .. $#arr` spans from index `0` cleanly through last index `$#arr` inclusively without off-by-one overshoots.',
          syntax: 'OUTER: for my $k (sort keys %m) {\n  next if $m{$k} < 0;\n  last OUTER if $k eq "stop";\n}',
          keyRules: ['Use `next` (skip) and `last` (exit loop) cleanly—NEVER `break`/`continue`.', 'Always write `for my $x (@arr)` with an explicit lexical `$x` (avoid mutating `$x` unless intentionally editing `@arr` in-place!).', 'ALWAYS sort `keys %hash` (`sort keys %h`) whenever iteration order affects output or tests!'],
          commonMistakes: ['Writing `while (<$fh>)` relying on global `$_` across sub calls (inner helper modifying `$_` corrupts outer `$_`!!).', 'Assuming `keys %hash` preserves order (Perl randomizes hash buckets every single run!).'],
          terminology: [
            { term: 'Loop Aliasing in Perl', definition: '`for my $x (@list)` binds `$x` as a direct alias to each element of `@list` (mutating `$x` mutates `@list[$i]`).' },
            { term: 'next / last vs continue/break', definition: 'Perl uses `next` to skip an iteration and `last` to exit the loop early.' }
          ],
          code: 'use v5.36;\nmy @xs = ("", "go", "pl", "stop", "rb");\nmy @kept;\nfor my $w (@xs) {\n  next if $w eq "";\n  last if $w eq "stop";\n  push @kept, uc($w);\n}\nsay join(",", @kept);',
          expectedOutput: 'GO,PL',
          lineByLine: [{ line: 'next if $w eq ""; last if $w eq "stop";', explanation: 'Skips empty entry and cleanly terminates loop before `"rb"`!' }],
          exercise: {
            title: 'Labeled Loop & Deterministic Sorted Hash Scan',
            question: 'Given `my %counts = (z => 1, a => 3, m => 2);`, iterate `for my $k (sort keys %counts)` skipping `"m"` via `next if $k eq "m";`, accumulate `"$k=$counts{$k}"` into `@out`, and print `say join(" ", @out);` -> `"a=3 z=1"`.',
            requirements: ['Use sort keys %counts, explicit my $k loop variable, and next skip'],
            starterCode: 'use v5.36;\nmy %counts = (z => 1, a => 3, m => 2);\nmy @out;\n# Loop sort keys %counts, skip "m" with next, push "$k=$counts{$k}"\nsay join(" ", @out);',
            hint: 'for my $k (sort keys %counts) {\n  next if $k eq "m";\n  push @out, "$k=$counts{$k}";\n}',
            testCases: [{ input: '(none)', expectedOutput: 'a=3 z=1' }],
            solutionCode: 'use v5.36;\nmy %counts = (z => 1, a => 3, m => 2);\nmy @out;\nfor my $k (sort keys %counts) {\n  next if $k eq "m";\n  push @out, "$k=$counts{$k}";\n}\nsay join(" ", @out);',
            solutionExplanation: '`sort keys %counts` overcomes Perl’s randomized hash seed cleanly ensuring reproducible test results.'
          },
          mcqs: [
            { q: 'Which Perl keywords correspond to `continue` and `break` inside a `for` / `while` loop?', opts: ['skip and stop', '`next` (skip) and `last` (break out)!', 'continue and last', 'pass and exit'], ans: 1, exp: 'Remember Perl also has `redo` (restart current iteration cleanly without re-evaluating loop header).' },
            { q: 'What surprising effect happens inside `my @nums = (1, 2); for my $n (@nums) { $n *= 10; } say "@nums";`?!', opts: ['Prints 1 2', 'Prints **`10 20`**! In Perl, `for my $n (@nums)` aliases `$n` directly to each array element!', 'Throws FrozenError', 'SyntaxError'], ans: 1, exp: 'Convenient when intentional, dangerous if accidental—copy first (`my $v = $n;`) before modifying!' },
            { q: 'Why does printing `keys %myhash` directly produce a DIFFERENT order on every run of Perl 5.18+?', opts: ['Disk caching', 'Security randomization (HashDoS protection) randomizes bucket order per process—ALWAYS use `sort keys %myhash`!', 'GC compaction', 'UTF-8 locale'], ans: 1, exp: 'Sorted keys guarantee deterministic CLI reports and snapshot tests.' },
            { q: 'What hazard strikes `while (<$fh>) { process_line(); }` if `process_line` ALSO runs a `while (<$other>)` loop inside?', opts: ['File closes', 'BOTH loops mutate the single shared package global `$_`, overwriting outer `$_`—ALWAYS use explicit `while (my $line = <$fh>)`!', 'SyntaxError', 'Thread lock'], ans: 1, exp: 'Explicit `my $line` prevents subtle `$_` clobbering across function calls.' },
            { q: 'Wait—why avoid Perl’s C-style `for (my $i = 0; $i < @arr; $i++)` when `for my $i (0 .. $#arr)` works?', opts: ['C-style forbidden', '`0 .. $#arr` is cleaner, avoids off-by-one `<` vs `<=` typos, AND works lazily cleanly!', 'Slower binary', 'Strings only'], ans: 1, exp: '`for my $item (@arr)` beats index loops whenever indices aren’t strictly needed.' }
          ]
        }
      ]
    },
    {
      id: 'perl-m2-core',
      title: 'Module 2: Subroutines, References, Arrays/Hashes, OOP & Regex Mastery',
      description: 'Subroutines/signatures & array/hash References (`\\@a`, `$r->[0]`), Functional map/grep/reduce, Recursion, Regex matching (`perl-regex`), Substitutions & Captures (`perl-substitutions-captures`), Modern OOP (bless vs v5.38 class), and Error handling (`eval`/`Try::Tiny`/`builtin::try`).',
      topics: [
        {
          id: 'perl-subroutines-refs',
          title: 'Subroutines (`use v5.36` Signatures), References (`\\@`, `\\%`), Dereferencing (`->*`) & Closures',
          chapterTitle: 'Chapter 2: References, Functional Lists & Regex',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Why Perl flattens (@a, @b) into ONE flat @_ list without References!!', 'Creating & dereferencing ArrayRef [...] & HashRef {...} cleanly', 'Postfix dereferencing ($ref->@*, $ref->%*) in modern Perl!', 'Lexical closures & anonymous sub callbacks'],
          shortSummary: 'Pass multiple arrays and nested structures cleanly using **References** (`\\@arr`, `\\$hash`, `[...]`, `{...}`), clean **postfix deref (`$r->@*`)**, and `v5.36` signatures.',
          whyImportant: 'TOP PERL FUNDAMENTAL: calling `merge(@a, @b)` flattens BOTH arrays into ONE unified `@_` list!! Passing references `merge(\\@a, \\@b)` keeps them cleanly nested and O(1) without copying elements!',
          realWorldUse: 'Nested JSON trees (`$data->{users}[0]{name}`), fast zero-copy array passing (`\\@big_list`), and callback closures.',
          explanation: [
            '**References**: `[1, 2]` creates a scalar **ArrayRef** `$r`; `{ a => 1 }` creates a **HashRef** `$h`. Access elements via clean arrows `$r->[0]` and `$h->{a}` (and nested `$tree->{rows}[0]{id}`!).',
            'Use modern **Postfix Dereferencing** (`$r->@*`, `$h->%*`, `$#{$r}` -> `$r->$#*`) instead of noisy nested `${$r}` / `@{$r}` circumfix braces!'
          ],
          howItWorks: 'Anonymous `sub ($x) { $x * $factor }` captures enclosing `my` lexical variables automatically as true closures.',
          syntax: 'sub head2 ($aref) { return ($aref->[0], $aref->[1]); }\nmy @items = $aref->@*;',
          keyRules: ['Pass arrays/hashes into subroutines as References (`\\@a`, `\\%h`) so `@_` never flattens arguments together!', 'Use clean postfix dereferencing (`$aref->@*`, `$href->%*`) in modern Perl (`v5.24+`/`v5.36`).', 'Use arrow syntax `$ref->[i]` and `$ref->{k}` unambiguously (Perl allows omitting `->` *between* `][` brackets only: `$tree->{users}[0]`).'],
          commonMistakes: ['Writing `sub add_both (@a, @b)` expecting two separate arrays (`@a` greedily swallows ALL arguments leaving `@b` empty unless passed as references `sub add_both ($a, $b)`!!).'],
          terminology: [
            { term: 'Argument Flattening (@_)', definition: 'Passing multiple lists directly into a Perl subroutine flattens them into a single array unless passed as scalar references.' },
            { term: 'Postfix Dereferencing ($r->@*)', definition: 'Left-to-right Perl 5.24+ syntax converting an ArrayRef or HashRef back to a list without nested braces.' }
          ],
          code: 'use v5.36;\nsub first_sum ($a, $b) { return $a->[0] + $b->[0]; }\nmy @x = (10, 20); my @y = (5, 9);\nsay first_sum(\\@x, \\@y) . " " . join(",", [1, 2]->@*);',
          expectedOutput: '15 1,2',
          lineByLine: [{ line: 'first_sum(\\@x, \\@y)', explanation: 'Passes two scalar references O(1) keeping both arrays completely distinct inside `first_sum`!' }],
          exercise: {
            title: 'Reference Pair Merger & Closure Factory',
            question: 'Write `sub make_adder ($base) { return sub ($x) { $base + $x }; }` and `sub count_keys ($href) { return scalar keys $href->%*; }`. Test `$add5 = make_adder(5);` printing `"${count_keys({ a => 1, b => 2 })}:$add5->(7)"` (evaluate `$add5->(7)` safely in a variable first) -> `"2:12"`.',
            requirements: ['Use closure factory, HashRef postfix $href->%*, and code-ref ->() invocation'],
            starterCode: 'use v5.36;\nsub make_adder ($base) {\n  return sub ($x) { $base + $x };\n}\nsub count_keys ($href) {\n  # Return key count via $href->%*\n  return 0;\n}\nmy $add5 = make_adder(5);\nmy $res = $add5->(7);\nsay count_keys({ a => 1, b => 2 }) . ":" . $res;',
            hint: 'return scalar keys $href->%*;',
            testCases: [{ input: '(none)', expectedOutput: '2:12' }],
            solutionCode: 'use v5.36;\nsub make_adder ($base) {\n  return sub ($x) { $base + $x };\n}\nsub count_keys ($href) {\n  return scalar keys $href->%*;\n}\nmy $add5 = make_adder(5);\nmy $res = $add5->(7);\nsay count_keys({ a => 1, b => 2 }) . ":" . $res;',
            solutionExplanation: 'Closures capture `$base` cleanly while postfix `$href->%*` inspects the nested HashRef without copying.'
          },
          mcqs: [
            { q: 'Why does `sub zip_em (@a, @b)` FAIL cleanly in `use v5.36;` (or swallow `@b` completely in older Perl)?', opts: ['No signatures allowed', 'Passing lists directly flattens into ONE `@_`—arrays MUST be passed as scalar References (`\\@a`, `\\@b`)!', 'Max 1 array param', 'Need Array::Zip'], ans: 1, exp: 'Slurpy `@a` only makes sense as the LAST parameter cleanly in signatures.' },
            { q: 'What readable Perl 5.24+ syntax extracts the list of elements from ArrayRef `$r` cleanly (`@{$r}` replacement)?', opts: ['*$r', '`$r->@*` (`$href->%*` for HashRefs, `$r->@*` for ArrayRefs!)', '$r.toArray()', 'deref($r)'], ans: 1, exp: 'Reads left-to-right smoothly even on deeply nested paths like `$doc->{items}->@*`!' },
            { q: 'Important Perl Memory Rule: why can a circular reference `$a->{self} = $a;` leak memory in Perl 5?', opts: ['No GC in Perl', 'Perl 5 uses **reference counting**—cycles never reach refcount 0 unless broken with **`Scalar::Util::weaken($a->{self})`**!', 'Hashes never free', 'Stack leak'], ans: 1, exp: 'Break parent/child or self cycles cleanly with `Scalar::Util::weaken`!' },
            { q: 'In `my $data = { users => [ { name => "Ada" } ] };`, how do you read `"Ada"` cleanly?', opts: ['$data.users.0.name', '`$data->{users}[0]{name}` (leading `->` required before first `[` or `{`!)', '$data{users}[0]{name}', '$$data{users}'], ans: 1, exp: 'First arrow `->` dereferences scalar ref `$data`; arrows between `}[` or `}{` are optional!' },
            { q: 'Notice what happens if you access `$missing_var->{deep}{key}` when `$missing_var` is `undef` in read checks (`if ($h->{a}{b})`)?', opts: ['Throws NPE', '**Autovivification!** Writing `$h->{a}{b}` in rvalue silently creates `$h->{a} = {}` in RAM unless `no autovivification` or checking `exists` top-down!', 'Returns false cleanly', 'Deletes $h'], ans: 1, exp: 'Beware silent intermediate HashRef creation (`autovivification`) when checking deeply nested missing keys!' }
          ]
        },
        {
          id: 'perl-map-grep-pipelines',
          title: 'Functional Lists (`map`, `grep`, `sort`), `List::Util` & Schwartzian Transform',
          chapterTitle: 'Chapter 2: References, Functional Lists & Regex',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['grep { cond } @xs (filter) & map { expr } @xs (transform)', 'CRITICAL: Never mutate $_ inside map/grep unless modifying source array!', 'Custom sort { $a <=> $b || $a cmp $b } (no `my ($a, $b)` shadowing!!)', 'List::Util (sum0, min, max, any, all, uniq)'],
          shortSummary: 'Filter and transform lists crisply using `grep` and `map`, use `List::Util::sum0` safely on empty arrays, and write bug-free custom `sort { $a <=> $b }` comparators.',
          whyImportant: 'Two legendary Perl gotchas: (1) inside **`map` / `grep`**, `$_` is aliased directly to input array elements—mutating `$_` edits `@source`!! (2) Inside **`sort { ... }`**, `$a` and `$b` are magic globals—declaring `my ($a, $b)` shadows them breaking sort order!!',
          realWorldUse: 'Fast ETL array pipelines (`map`/`grep`), multi-key `sort` tie-breakers, and safe reductions (`List::Util`).',
          explanation: [
            '**`grep { $_ > 0 } @xs`** filters; **`map { $_ * 2 } @xs`** transforms (returning 0, 1, or N elements cleanly!). Notice `scalar grep { ... } @xs` counts matches efficiently without building a list!',
            '**`List::Util`** (`use List::Util qw(sum0 min max any all uniq);`) ships in core Perl—prefer **`sum0(@xs)`** over `sum(@xs)` because `sum()` returns `undef` on an empty list whereas `sum0()` safely returns `0`!'
          ],
          howItWorks: 'Numeric sort uses `<=>`; lexical text sort uses `cmp`; reverse order flips `$b <=> $a`; chain secondary tie-breakers cleanly with `||`!',
          syntax: 'my @evens = grep { $_ % 2 == 0 } @nums;\nmy @sorted = sort { $b->{pts} <=> $a->{pts} || $a->{name} cmp $b->{name} } @rows;',
          keyRules: ['Use `List::Util::sum0` rather than `sum` (which returns `undef` on empty lists!).', 'Remember `$a` and `$b` inside `sort { ... }` are special package globals—NEVER declare `my ($a, $b)` in scope!', 'Copy `$_` (`my $s = $_;`) before modifying inside `map`/`grep` (`s///r` non-destructive substitution handles this cleanly too!).'],
          commonMistakes: ['Writing `map { s/a/b/; $_ } @orig` mutating `@orig` IN PLACE—always write **`map { s/a/b/r } @orig`** (`/r` non-destructive return!)!', 'Writing `sort { $a - $b }` on strings/huge numbers instead of `<=>` or `cmp`!'],
          terminology: [
            { term: 'Schwartzian Transform', definition: 'Idiomatic Perl `map { $_->[0] } sort { ... } map { [$_, key($_)] } @xs` computing expensive sort keys once per element instead of every comparison.' },
            { term: 'Non-Destructive /r Flag', definition: 'Perl 5.14+ `s///r` returns the modified string leaving `$_` and original arrays completely untouched!' }
          ],
          code: 'use v5.36;\nuse List::Util qw(sum0);\nmy @words = ("  api ", " db  ");\nmy @clean = map { s/^\\s+|\\s+$//gr } @words;\nsay join(",", @clean) . " sum=" . sum0(10, 20) . " empty=" . sum0();',
          expectedOutput: 'api,db sum=30 empty=0',
          lineByLine: [{ line: 'map { s/^\\s+|\\s+$//gr } @words', explanation: 'Uses `/r` non-destructive substitution cleanly returning trimmed strings without touching `@words`!' }],
          exercise: {
            title: 'Multi-Key HashRef Sort & `grep` Pipeline',
            question: 'Sort `@rows = ({n=>"z",p=>10}, {n=>"a",p=>20}, {n=>"b",p=>20})` descending by `$b->{p} <=> $a->{p}` then ascending `$a->{n} cmp $b->{n}`, map `$_->{n}`, and print `"a,b,z"`.',
            requirements: ['Use sort { ... } with <=> and || cmp tie-breaker without $a/$b my shadowing'],
            starterCode: 'use v5.36;\nmy @rows = ({n => "z", p => 10}, {n => "a", p => 20}, {n => "b", p => 20});\n# Sort descending by p then ascending by n, map n, print CSV\n',
            hint: 'my @s = sort { $b->{p} <=> $a->{p} || $a->{n} cmp $b->{n} } @rows;\nsay join(",", map { $_->{n} } @s);',
            testCases: [{ input: '(none)', expectedOutput: 'a,b,z' }],
            solutionCode: 'use v5.36;\nmy @rows = ({n => "z", p => 10}, {n => "a", p => 20}, {n => "b", p => 20});\nmy @s = sort { $b->{p} <=> $a->{p} || $a->{n} cmp $b->{n} } @rows;\nsay join(",", map { $_->{n} } @s);',
            solutionExplanation: '`||` seamlessly cascades from numeric equality (`0`) into string `cmp` tie-breaking!'
          },
          mcqs: [
            { q: 'Why does `my @out = map { s/old/new/; $_ } @orig;` accidentally corrupt `@orig` in place, and how do you fix it?', opts: ['Perl bug', '`$_` aliases `@orig` directly—add the `/r` non-destructive flag `map { s/old/new/r } @orig;`!', 'Need deep copy', 'map always mutates'], ans: 1, exp: '`/r` makes regex substitution safe and functional cleanly inside `map`!' },
            { q: 'What returns `List::Util::sum(@empty)` vs `List::Util::sum0(@empty)`?', opts: ['Both return 0', '`sum()` returns **`undef`** (warning in math!), whereas `sum0()` cleanly returns **`0`**!', 'Throws Error', 'Both undef'], ans: 1, exp: 'Prefer `sum0` universally in Perl 5.26+.' },
            { q: 'Why should you NEVER write `my ($a, $b) = (1, 2);` at package level in a Perl script using `sort { $a <=> $b }`?', opts: ['No issue', 'Lexical `my ($a, $b)` shadows the package globals `$a` and `$b` that Perl’s `sort` populates—breaking sorting silently!', 'Syntax error', 'Slows hash'], ans: 1, exp: 'Avoid naming ordinary variables `$a` and `$b` in Perl!' },
            { q: 'Notice `sort { $a <=> $b } ("10", "2")` vs `sort ("10", "2")` (bare `sort` without block):', opts: ['Both numeric', 'Bare `sort` sorts ASCII/lexicographically (`"10"` BEFORE `"2"`!)—ALWAYS include `{ $a <=> $b }` when sorting numbers!', 'Both lexical', 'Crash on strings'], ans: 1, exp: 'Classic Perl slip: default `sort @numbers` puts `100` ahead of `20`!' },
            { q: 'How does the **Schwartzian Transform** optimize sorting 50,000 filenames by `-M $file` disk stat time?', opts: ['Caches in OS', 'Maps `[ $_, -M $_ ]` ONCE upfront (`O(n)` disk calls), sorts the pairs in RAM, then extracts `$_->[0]`!', 'Multi-threads sort', 'Skips stat'], ans: 1, exp: 'Avoids repeating `O(n log n)` expensive key calculations cleanly.' }
          ]
        },
        {
          id: 'perl-recursion-memoization',
          title: 'Recursion, Stack Limits, Memoization (`state` / `%cache`) & Tree Traversal',
          chapterTitle: 'Chapter 2: References, Functional Lists & Regex',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Deep recursion warnings (>100 depth!)', 'Lexical %cache hash memoization passing HashRef', 'state $var persistent subroutine locals (use v5.10+)', 'Iterative stack traversal for arbitrarily deep nested trees'],
          shortSummary: 'Guard deep recursive functions against Perl’s `"Deep recursion on subroutine"` warning (at >100 calls!), memoize exponential trees with local HashRefs, and rewrite >1,000-deep chains iteratively.',
          whyImportant: 'Under `use warnings;`, recursing deeper than **100 stack frames** emits `"Deep recursion on subroutine ..."`—switch linear traversals to iterative loops or pass explicit stack arrays `@work`!',
          realWorldUse: 'Nested JSON/directory tree walkers, dynamic programming (`Memoize` core module), and iterative graph traversal.',
          explanation: [
            'Pass a local HashRef (`$memo //= {}`) rather than package globals so independent invocations stay isolated and leak-free!',
            'Core **`Memoize`** (`use Memoize;`) exists, OR write 2-line `$m->{$n} //= ...` cleanly. Rewrite linear chains (>100 depth) via iterative `while (@stack)` to avoid deep-recursion warnings completely.'
          ],
          howItWorks: '`ref($node) eq "ARRAY"` inspects nested mixed Perl data structures cleanly during recursive descent.',
          syntax: 'sub fib ($n, $m = {}) {\n  return $n if $n <= 1;\n  return $m->{$n} //= fib($n - 1, $m) + fib($n - 2, $m);\n}',
          keyRules: ['Avoid >100-frame linear recursion (`use warnings` warns `"Deep recursion"`); iterate via `while (@queue)` instead.', 'Check `ref($val) eq "ARRAY"` / `eq "HASH"` safely during recursive structure walks.', 'Memoize overlapping subproblems cleanly using `//=` on local `$memo` HashRefs.'],
          commonMistakes: ['Ignoring `"Deep recursion on subroutine"` on large directory/JSON trees until server memory spikes!', 'Using `||=` instead of `//=` on cached `0` results causing redundant recomputation!'],
          terminology: [{ term: 'ref($scalar)', definition: 'Returns exact reference type (`"ARRAY"`, `"HASH"`, `"CODE"`, `""` if plain scalar) for safe dynamic traversal.' }],
          code: 'use v5.36;\nsub fib ($n, $m = {}) {\n  return $n if $n <= 1;\n  return $m->{$n} //= fib($n - 1, $m) + fib($n - 2, $m);\n}\nsay fib(10);',
          expectedOutput: '55',
          lineByLine: [{ line: '$m->{$n} //= fib($n - 1, $m) + fib($n - 2, $m)', explanation: 'Evaluates each sub-index once using safe `//=` defined-or memoization cleanly.' }],
          exercise: {
            title: 'Recursive Nested ArrayRef Sum',
            question: 'Write `sub deep_sum ($x)` checking `if (ref($x) eq "ARRAY")`: return sum of `deep_sum($_)` across `$x->@*`, else `int($x)`. Test `[1, [2, [3, 4]], 5]` printing `15`.',
            requirements: ['Use ref($x) eq "ARRAY" and postfix $x->@* cleanly'],
            starterCode: 'use v5.36;\nuse List::Util qw(sum0);\nsub deep_sum ($x) {\n  # Recurse when ref($x) eq "ARRAY", else return $x\n  return 0;\n}\nsay deep_sum([1, [2, [3, 4]], 5]);',
            hint: 'return ref($x) eq "ARRAY" ? sum0(map { deep_sum($_) } $x->@*) : $x;',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: 'use v5.36;\nuse List::Util qw(sum0);\nsub deep_sum ($x) {\n  return ref($x) eq "ARRAY" ? sum0(map { deep_sum($_) } $x->@*) : $x;\n}\nsay deep_sum([1, [2, [3, 4]], 5]);',
            solutionExplanation: '`ref($x)` cleanly distinguishes nested ArrayRefs from scalar numbers.'
          },
          mcqs: [
            { q: 'At what default call depth does `use warnings;` emit `"Deep recursion on subroutine"` in Perl?', opts: ['10,000 frames', '`100` nested recursive calls cleanly alerting developers to consider iterative loops!', '1,000', '50'], ans: 1, exp: 'Convert linear linked-list or huge tree sweeps to explicit `while (@stack)` worklists cleanly.' },
            { q: 'Why write `$memo->{$k} //= compute()` instead of `$memo->{$k} ||= compute()`?', opts: ['Faster hash', 'When `compute()` legitimately returns `0` or `""`, `||=` misses cache EVERY call whereas `//=` caches `0` cleanly!', 'Syntax error', 'Needed for ArrayRef'], ans: 1, exp: 'Always pair caches with defined-or `//=`!' },
            { q: 'What returns `ref("hello")` vs `ref({ a => 1 })` in Perl?', opts: ['"SCALAR" and "HASH"', 'Empty string `""` (plain non-ref scalar!) and `"HASH"` cleanly!', '"String" and "Map"', 'undef and "HASH"'], ans: 1, exp: 'Plain strings/numbers return `""`; references return `"ARRAY"`, `"HASH"`, `"SCALAR"`, `"CODE"`, or blessed class name.' },
            { q: 'Wait—what happens if you write `sub next_id { my $id = 0; return ++$id; }` vs `use v5.10+; sub next_id { state $id = 0; return ++$id; }`?', opts: ['Both return 1', '`my` resets to 0 every call (`1, 1`), whereas `state $id = 0` persists cleanly across calls (`1, 2, 3`)!', 'Both count up', 'state errors in strict'], ans: 1, exp: '`state` replaces clumsy outer wrapper scopes for counters and compiled static regex/caches!' },
            { q: 'How do you walk arbitrary depth JSON hashes iteratively without risking deep-recursion warnings?', opts: ['goto LOOP', 'Maintain `my @work = ($root); while (my $cur = pop @work) { ... }` pushing child refs cleanly onto `@work`!', 'eval string', 'Perl forks'], ans: 1, exp: 'Explicit worklists consume O(depth) heap rather than call frames.' }
          ]
        },
        {
          id: 'perl-regex',
          title: 'PCRE Regex Matching (`=~`, `!~`), Anchors (`\\A...\\z`), Quantifiers & Non-Greedy Guards',
          chapterTitle: 'Chapter 2: References, Functional Lists & Regex',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Perl Regex Trap: ^/$ match newlines under /m or trailing \\n! Use \\A...\\z!', 'Greedy .* vs lazy .*? vs negated [^"]* classes', 'Readability flag /x + case-insensitive /i + /a ASCII digits!', 'Precompiling qr/.../ regex objects'],
          shortSummary: 'Harness Perl’s world-famous PCRE regex engine accurately using strict `\\A...\\z` anchors, ASCII `/a` bounds (`\\d` matches ONLY `0-9` not Unicode Arabic numerals!), and readable `/x` patterns.',
          whyImportant: 'Two subtle Unicode/security regex traps in Perl: **`^...$` STILL allows a trailing `\\n`** (`"abc\\n" =~ /^[a-z]+$/` matches!!)—use **`\\A...\\z`**, AND add **`/a`** when `\\d` should match ONLY ASCII digits `[0-9]` instead of Unicode digits!!',
          realWorldUse: 'High-speed log filtering, firewall/WAF rule validators, input validation (`/\\A[a-z0-9-]+\\z/a`), and bioinformatics motifs.',
          explanation: [
            'Always validate whole-string inputs cleanly with **`\\A`** and **`\\z`** (even **`$`** alone matches right BEFORE a final `\\n`!) and add **`/a`** so `\\d`/`\\w`/`\\s` stay strictly ASCII (`[0-9]` instead of Unicode numerals like `٥`)!',
            'Precompile reused expressions via **`my $RE = qr/.../ax;`** and comment complex patterns cleanly with `/x` ignoring literal whitespace.'
          ],
          howItWorks: 'Add `?` after `+`/`*` (`".*?"`) or better yet use negated char classes (`"[^"]*"`) to avoid slow backtracking!',
          syntax: 'my $SLUG = qr/\\A[a-z0-9-]+\\z/a;\nif ($in =~ $SLUG) { ... }',
          keyRules: ['ALWAYS use `\\A...\\z` (not `^...$`) for exact whole-string input validation!', 'Use `/a` on `\\d` / `\\w` when strictly matching ASCII IDs, ports, or tokens.', 'Precompile complex patterns once via `qr/.../x` and comment regex logic under `/x`.'],
          commonMistakes: ['Validating `"abc\\n"` with `/^[a-z]+$/` (MATCHES cleanly because `$` matches before trailing `\\n`!!).', 'Writing greedy `/".*"/` across `"a" and "b"` capturing the entire line instead of `/".*?"/` or `/"([^"]*)"/`.'],
          terminology: [
            { term: 'qr// Compiled Regex', definition: 'Quote-regex operator compiling patterns once into first-class regex objects reusable across loops and subroutines.' },
            { term: '/a ASCII Modifier', definition: 'Perl 5.14+ flag restricting `\\d`, `\\w`, and `\\s` strictly to ASCII characters (`[0-9]`, `[A-Za-z0-9_]`).' }
          ],
          code: 'use v5.36;\nmy $OK = qr/\\A[a-z0-9-]+\\z/a;\nsay (("ok-1" =~ $OK ? 1 : 0) . " " . ("ok-1\\n" =~ $OK ? 1 : 0));',
          expectedOutput: '1 0',
          lineByLine: [{ line: 'qr/\\A[a-z0-9-]+\\z/a', explanation: 'Strictly rejects trailing newline `"ok-1\\n"` while restricting ASCII digits/letters via `/a`!' }],
          exercise: {
            title: 'Strict `qr/\\A...\\z/a` Port Validator',
            question: 'Compile `my $PORT = qr/\\A\\d{1,5}\\z/a;` checking strictly ASCII 1..5 digits without trailing newlines. Test `"443"` (`1`), `"443\\n"` (`0`), and `"abc"` (`0`), printing `"1 0 0"`.',
            requirements: ['Use qr/\\A\\d{1,5}\\z/a compiled regex object'],
            starterCode: 'use v5.36;\nmy $PORT = qr/\\A\\d{1,5}\\z/a;\nsub ok_port ($s) {\n  # Return 1 if $s =~ $PORT else 0\n  return 0;\n}\nsay join(" ", map { ok_port($_) } ("443", "443\\n", "abc"));',
            hint: 'return ($s =~ $PORT) ? 1 : 0;',
            testCases: [{ input: '(none)', expectedOutput: '1 0 0' }],
            solutionCode: 'use v5.36;\nmy $PORT = qr/\\A\\d{1,5}\\z/a;\nsub ok_port ($s) {\n  return ($s =~ $PORT) ? 1 : 0;\n}\nsay join(" ", map { ok_port($_) } ("443", "443\\n", "abc"));',
            solutionExplanation: '`qr/\\A...\\z/a` rejects hidden newlines and Unicode numeral tricks consistently.'
          },
          mcqs: [
            { q: 'Why does `"user1\\n" =~ /^[a-z0-9]+$/` STILL match `true` in Perl unless `\\A...\\z` is used?!', opts: ['Newline ignored', 'In Perl (and Python/Ruby!), `$` matches BEFORE an optional trailing `\\n` even without `/m`—ALWAYS write `\\A...\\z`!', 'ASCII bug', 'Needs use strict'], ans: 1, exp: 'Classic validation bypass bug fixed cleanly with `\\A...\\z`!' },
            { q: 'Notice Perl’s `/a` regex modifier (`qr/\\A\\d+\\z/a`): what security/validation issue does `/a` prevent on Unicode strings?', opts: ['Slows matching', 'Prevents Unicode digits like `٥` (`U+0665` Arabic-Indic digit five) from matching `\\d` and failing `int()` or DB logic!', 'Disables UTF-8', 'Ignores anchors'], ans: 1, exp: 'Add `/a` whenever `\\d`, `\\w`, or `\\s` should strictly mean ASCII.' },
            { q: 'How do you make Perl pattern `/(.*)/` stop at the FIRST comma instead of gobbling the whole string?', opts: ['Add `/s`', 'Add lazy quantifier `?` (`/(.*?)/`) or better negated character class `/([^,]*)/`!', 'Add `/g`', 'Escape parens'], ans: 1, exp: 'Negated classes `[^,]*` also eliminate catastrophic regex backtracking!' },
            { q: 'What operator checks `"error"` does NOT match pattern `/ok/` cleanly without writing `!(...)`?', opts: ['!==', '`!~` (`$line !~ /ok/`)', '<>', 'not ~'], ans: 1, exp: '`=~` binds positive match; `!~` checks non-match directly cleanly.' },
            { q: 'What benefit does `my $RE = qr/.../x;` provide inside a loop parsing 100,000 log lines?', opts: ['No benefit', 'Pre-compiles pattern ONCE into a named regex object and allows readable multi-line spacing/comments via `/x`!', 'Multi-threads regex', 'Returns JSON'], ans: 1, exp: 'Named `qr//x` patterns turn unreadable regex soup into clean self-documenting code.' }
          ]
        },
        {
          id: 'perl-substitutions-captures',
          title: 'Regex Captures (`(?<name>...)` / `%+`), `s///gr` Non-Destructive Transforms & Global `/g`',
          chapterTitle: 'Chapter 2: References, Functional Lists & Regex',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Checking if ($str =~ /.../) BEFORE reading $1 / $+{name}!!', 'Named captures (?<tag>...) accessed via %+', 'Non-destructive s///r vs in-place s///g', 'Dynamic eval-replacement s///e discipline & avoiding $`/$&/$’ legacy penalties'],
          shortSummary: 'Extract structured fields safely with named captures `(?<name>...)` (checking `if ($s =~ ...)` FIRST!), transform text cleanly without mutation via `s///gr`, and loop `/g` matches cleanly.',
          whyImportant: 'CRITICAL PERL REGEX BUG: reading `$1` when the regex **FAILED TO MATCH** silently returns **the STALE `$1` from a PREVIOUS regex match** in the same scope!! ALWAYS guard **`if ($s =~ /(...)/) { use($1); }`** cleanly!!',
          realWorldUse: 'Parsing `key=value` log streams, safe template interpolation (`s/\\{\\{(\\w+)\\}\\}/$map{$1} // ""/ger`), and multi-match `/g` extraction.',
          explanation: [
            '**NEVER use `$1` without verifying the match returned true (`if ($text =~ /.../)`)** — Perl leaves `$1` untouched from earlier successful matches if a subsequent regex fails!',
            'Name capture groups cleanly with **`(?<maj>\\d+)`** (read **`$+{maj}`**) and use **`s///gr`** when transforming strings without corrupting source scalars.'
          ],
          howItWorks: '`while ($line =~ /(\\w+)=(\\d+)/g) { $map{$1} = $2; }` streams every match sequentially across one string without extra arrays.',
          syntax: 'if ($ver =~ /\\Av(?<maj>\\d+)\\.(?<min>\\d+)\\z/a) {\n  say "$+{maj}:$+{min}";\n}',
          keyRules: ['ALWAYS check match truthiness (`if ($s =~ /.../)`) BEFORE reading `$1` or `%+`!', 'Prefer named captures `(?<name>...)` + `$+{name}` for regexes with >= 2 groups.', 'Use `/r` (`$clean = $raw =~ s/\\s+/ /gr`) to preserve original variables cleanly.'],
          commonMistakes: ['Writing `$str =~ /(\\d+)/; my $id = $1;` unconditionally (`$1` holds old garbage whenever `$str` lacks digits!!).', 'Writing dangerous `/ee` regex eval flags on user strings (Remote Code Execution!).'],
          terminology: [{ term: 'Stale $1 Capture Trap', definition: 'Failed Perl matches leave `$1`, `$2`, and `%+` holding stale values from the previous successful match unless guarded with `if ($s =~ ...)`.' }],
          code: 'use v5.36;\nmy $s = "v2.9";\nif ($s =~ /\\Av(?<maj>\\d+)\\.(?<min>\\d+)\\z/a) {\n  say "$+{maj}:$+{min} " . ($s =~ s/\\./-/gr);\n}',
          expectedOutput: '2:9 v2-9',
          lineByLine: [{ line: 'if ($s =~ /\\Av(?<maj>\\d+)\\.(?<min>\\d+)\\z/a)', explanation: 'Guards named `%+` reads cleanly AND non-destructively substitutes `-` leaving `$s` intact!' }],
          exercise: {
            title: 'Named Capture Parser & Global `/g` Key-Value Extractor',
            question: 'Parse `my $log = "uid=7 pts=42";` using `while ($log =~ /(?<k>[a-z]+)=(?<v>\\d+)/ga)` storing `$m{$+{k}} = $+{v}` cleanly, then print `"$m{uid}:$m{pts}"` -> `"7:42"`.',
            requirements: ['Use named captures (?<k>...) with global /ga while loop cleanly'],
            starterCode: 'use v5.36;\nmy $log = "uid=7 pts=42";\nmy %m;\n# Scan global /(?<k>[a-z]+)=(?<v>\\d+)/ga into %m\nsay "$m{uid}:$m{pts}";',
            hint: 'while ($log =~ /(?<k>[a-z]+)=(?<v>\\d+)/ga) {\n  $m{$+{k}} = $+{v};\n}',
            testCases: [{ input: '(none)', expectedOutput: '7:42' }],
            solutionCode: 'use v5.36;\nmy $log = "uid=7 pts=42";\nmy %m;\nwhile ($log =~ /(?<k>[a-z]+)=(?<v>\\d+)/ga) {\n  $m{$+{k}} = $+{v};\n}\nsay "$m{uid}:$m{pts}";',
            solutionExplanation: 'Scalar-context `/g` iterates matches cleanly updating regex position until exhausted.'
          },
          mcqs: [
            { q: 'What bug hits `my $x = "abc"; "123" =~ /(\\d+)/; $x =~ /(\\d+)/; say $1;` in Perl?!', opts: ['Prints empty line', 'Prints **`123`**! Failed `$x =~ /(\\d+)/` did NOT reset `$1`—ALWAYS guard `if ($x =~ /(\\d+)/) { ... }`!', 'Throws UndefError', 'Prints undef'], ans: 1, exp: 'Never read `$1`, `$2`, or `%+` outside an `if ($s =~ ...)` block!' },
            { q: 'Which flag makes `$new = $old =~ s/foo/bar/gr;` return the updated string WITHOUT changing `$old`?', opts: ['/g', '`/r` (non-destructive return flag added in Perl 5.14!)', '/c', '/i'], ans: 1, exp: 'Makes substitutions inside `map { s/.../.../r }` clean and bug-free.' },
            { q: 'Notice `$log =~ /.../e` (single `/e`) evaluates the replacement side as Perl code once—why NEVER combine `/e` with untrusted replacement strings?', opts: ['Slow regex', 'Allows arbitrary Perl code execution (`s/.../$user_expr/ee`)! Keep replacements data-only hash lookups (`$vars{$1} // ""`)!', 'Syntax warning', 'Needs strict'], ans: 1, exp: 'One `/e` looking up a hash `$map{$1} // ""` is clean and safe; double `/ee` evaluates strings dynamically (dangerous!).' },
            { q: 'How do you access a named capture `(?<host>[^:]+)` cleanly in Perl 5.10+?', opts: ['$_->{host}', '`$+{host}` (`%+` hash holds named captures!)', '$1{host}', '$host'], ans: 1, exp: 'Named captures make complex log regexes resilient to adding extra prefix groups.' },
            { q: 'What distinguishes `my @hits = ($s =~ /\\d+/g)` (list context) from `while ($s =~ /(\\d+)/g)` (scalar context)?', opts: ['Identical loops', 'List context extracts ALL matches at once into `@hits`; scalar `while` steps match-by-match retaining `%+`/`$1` per hit!', 'Scalar finds 1 match', 'List mutates $s'], ans: 1, exp: 'Choose scalar `while (/.../g)` for pair extraction and list `= /.../g` for collecting simple matches.' }
          ]
        },
        {
          id: 'perl-oop-classes',
          title: 'Object-Oriented Perl (`bless` vs Perl 5.38 `class`/`field`/`method`) & Encapsulation',
          chapterTitle: 'Chapter 3: OOP, Files, Time & Modules',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Classic bless({}, $class) OOP & $self-> method arrow', 'Perl 5.38+ native Corinna class / field / method syntax', 'Moo / Moose lightweight attributes vs hand-rolled constructors', 'Package namespacing & Method vs Function call bugs (-> vs ::!!)', 'Role/Composition discipline'],
          shortSummary: 'Build clean encapsulated objects in Perl understanding classic **`bless`** constructors AND Perl 5.38 native `class`/`field`, while avoiding `Pkg::method()` vs `$obj->method()` pitfalls.',
          whyImportant: 'Calling `Pkg::new()` with `::` instead of **`Pkg->new()`** omits passing `"Pkg"` as the first `$class` argument!! Always invoke constructors and methods with arrow **`->`** cleanly!',
          realWorldUse: 'Modern Moo/Moose web frameworks (Catalyst, Mojolicious, Dancer2), Perl 5.38+ Corinna classes, and clean domain Value Objects.',
          explanation: [
            '**Classic `bless`**: `sub new ($class, %args) { bless { cents => $args{cents} // 0 }, $class }` attaches class namespace cleanly so `$obj->method` resolves via `@ISA`.',
            '**`use feature "class"` (Perl 5.38+)**: introduces true native `class Wallet { field $cents :param = 0; method deposit ($n) { ... } }` replacing manual `bless` hashes cleanly!'
          ],
          howItWorks: '`Pkg->new(...)` passes `"Pkg"` automatically as arg 1 (`$class`), whereas `$obj->pay(5)` passes `$obj` as `$self`.',
          syntax: 'package Wallet;\nsub new ($class, $cents = 0) { return bless { cents => $cents }, $class; }\nsub cents ($self) { return $self->{cents}; }',
          keyRules: ['ALWAYS invoke constructors & methods via arrow `->` (`Class->new`, `$obj->act`), NEVER `Class::act()`!', 'Validate input invariants cleanly inside `new` / `Moo BUILD` / `ADJUST` blocks.', 'Keep internal fields (`$self->{_secret}`) encapsulated behind clean accessor methods rather than raw hash reads outside the package.'],
          commonMistakes: ['Calling `Wallet::new(100)` with double-colon `::` omitting `$class` (crashes `Can\'t bless non-reference value` or shifts all args by 1!!).'],
          terminology: [
            { term: 'bless($ref, $class)', definition: 'Core Perl primitive tagging a HashRef/reference with a package class name for method dispatch.' },
            { term: 'Arrow Method Dispatch (->)', definition: 'Passes the left-hand class name or object reference implicitly as the first parameter (`$class` or `$self`).' }
          ],
          code: 'use v5.36;\npackage Tag {\n  sub new ($class, $label) { bless { label => lc($label) }, $class }\n  sub fmt ($self) { return "#" . $self->{label}; }\n}\nmy $t = Tag->new("PERL");\nsay $t->fmt;',
          expectedOutput: '#perl',
          lineByLine: [{ line: 'my $t = Tag->new("PERL");', explanation: 'Arrow dispatch passes `"Tag"` implicitly as `$class` returning blessed `$t`!' }],
          exercise: {
            title: 'Encapsulated Blessed Wallet Class',
            question: 'Write `package Bucket { sub new ($cls, $v = 0) { ... } sub add ($self, $n) { die "bad" if $n <= 0; $self->{v} += $n; } sub val ($self) { $self->{v} } }`. Construct `my $b = Bucket->new(100); $b->add(50); say $b->val;` printing `150`.',
            requirements: ['Use package { ... }, bless, $self methods, and guard invariant'],
            starterCode: 'use v5.36;\npackage Bucket {\n  sub new ($cls, $v = 0) { return bless { v => $v }, $cls; }\n  # Implement add($self, $n) (die if $n <= 0) and val($self)\n}\nmy $b = Bucket->new(100);\n$b->add(50);\nsay $b->val;',
            hint: 'sub add ($self, $n) { die "bad" if $n <= 0; $self->{v} += $n; }\nsub val ($self) { return $self->{v}; }',
            testCases: [{ input: '(none)', expectedOutput: '150' }],
            solutionCode: 'use v5.36;\npackage Bucket {\n  sub new ($cls, $v = 0) { return bless { v => $v }, $cls; }\n  sub add ($self, $n) { die "bad" if $n <= 0; $self->{v} += $n; }\n  sub val ($self) { return $self->{v}; }\n}\nmy $b = Bucket->new(100);\n$b->add(50);\nsay $b->val;',
            solutionExplanation: 'Encapsulates internal state behind validated methods cleanly.'
          },
          mcqs: [
            { q: 'What breaks if you instantiate a Perl class using `User::new(name => "Ada")` instead of `User->new(name => "Ada")`?', opts: ['Faster load', 'Double-colon `::` omits passing `"User"` as `$class`, shifting every argument and crashing `bless`!', 'Creates singleton', 'Auto-exports'], ans: 1, exp: 'Use `->` for ALL class constructors and instance method calls!' },
            { q: 'Notice `Moo` / `Moose` vs manual `bless` HashRefs: why do `Moo` `has` attributes catch field typos cleanly?', opts: ['No hashes used', 'Generates strict accessor methods (`$u->name`) catching `$u->nmae` immediately instead of silently reading `undef` from `$self->{nmae}`!', 'C extension only', 'Threads safe'], ans: 1, exp: 'Calling methods instead of raw hash lookups exposes typos at runtime immediately.' },
            { q: 'How did Perl 5.38 modernize OOP syntax cleanly without external CPAN modules?', opts: ['Removed bless', 'Introduced native `use feature "class"` with `class`, `field :param :reader`, `ADJUST`, and `method` blocks!', 'Copied Python', 'Fixed sigils'], ans: 1, exp: 'Native Corinna `class` stores truly encapsulated lexical fields invisible to external hash peeks!' },
            { q: 'When overriding `DESTROY ($self)` cleanly for cleanup on refcount=0, what caution applies cleanly?', opts: ['Never called', 'Preserve `$@` (`local $@;`) inside `DESTROY` because exceptions/eval inside destructors can silently overwrite an active outer `$@` error!!', 'Runs on exit only', 'Takes args'], ans: 1, exp: 'Always wrap risky ops in `local $@;` inside `DESTROY`!' },
            { q: 'How do modern Perl OOP libraries (`Moo`/`Role::Tiny`) replace messy multiple inheritance cleanly?', opts: ['Eval strings', '**Roles** (`with "Loggable"`) checking method conflicts loudly at compose time cleanly!', 'Multiple @ISA parents', 'Symbolic refs'], ans: 1, exp: 'Roles mirror Trait/Mixin safety without diamond-inheritance ambiguity!' }
          ]
        },
        {
          id: 'perl-errors-exceptions',
          title: 'Exception Handling (`eval`, `Syntax::Keyword::Try` / `v5.34 try/catch`) & Avoiding `$@` Traps!',
          chapterTitle: 'Chapter 3: OOP, Files, Time & Modules',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Why raw eval { ... }; if ($@) has TWO classic bugs!! (forgotten `; 1;` + `$@` clobber!)', 'Try::Tiny or Perl v5.34+ built-in feature "try" (`try / catch ($e) / finally`)', 'Always use local $@ before safe eval blocks!', 'Structured die($obj) exceptions vs string die with newlines'],
          shortSummary: 'Catch Perl runtime errors safely using built-in **`try`/`catch`** (`v5.34+` / `Try::Tiny`) — avoiding classic `eval { ... }; if ($@)` `$@` clobbering and falsy-return traps!',
          whyImportant: 'FAMOUS PERL EXCEPTION TRAP: **`eval { ... }; if ($@) { ... }`** fails silently whenever `DESTROY` runs an `eval` overwriting global `$@`, OR when dying with `""`! Use **`use feature "try"`** / **`Try::Tiny`** cleanly instead!!',
          realWorldUse: 'Transactional DB rollbacks, JSON decode guards, and clean REST error handlers.',
          explanation: [
            'Since Perl 5.34+, **`use feature "try";`** provides native **`try { ... } catch ($e) { ... } finally { ... }`** with zero `$@` global leakage!',
            'If targeting older Perl without `Try::Tiny`, ALWAYS end `eval { ...; 1 }` with `; 1;` AND save error immediately (`my $ok = eval { ...; 1 }; my $err = $@;`) checking `!$ok` rather than bare `if ($@)`!'
          ],
          howItWorks: 'Notice appending trailing `\\n` (`die "bad arg\\n"`) omits appending `" at file.pl line 12"` when printing clean user CLI errors.',
          syntax: 'my $ok = eval { work(); 1 };\nif (!$ok) { my $err = $@; ... }',
          keyRules: ['Prefer `use feature "try"` (v5.34+) or `Try::Tiny` over raw `eval { ... }; if ($@)`.', 'When writing raw `eval`, ALWAYS test return success `my $ok = eval { ...; 1 };` BEFORE reading `$@`!', 'Always end `eval` blocks with `1;` so a falsy `0`/`undef` return value doesn’t look like failure.'],
          commonMistakes: ['Writing `eval { do_something(); }; if ($@) { ... }` WITHOUT `local $@` or `; 1;` check—destructors clearing `$@` silently hide crashes!!'],
          terminology: [{ term: '$@ Clobber Trap', definition: 'Global `$@` gets overwritten if object destructors (`DESTROY`) invoke another `eval` during stack unwinding before your `if ($@)` check runs!' }],
          code: 'use v5.36;\nsub safe_div ($a, $b) {\n  my $res;\n  my $ok = eval { die "zero" if $b == 0; $res = $a / $b; 1 };\n  return $ok ? $res : "ERR";\n}\nsay safe_div(20, 4) . " " . safe_div(20, 0);',
          expectedOutput: '5 ERR',
          lineByLine: [{ line: 'my $ok = eval { ...; 1 };', explanation: 'Checks explicit `; 1;` truthiness cleanly immune to `$@` clobbering during unwind!' }],
          exercise: {
            title: 'Leak-Safe `eval { ...; 1 }` Error Catcher',
            question: 'Write `sub check_pos ($n)` inside `local $@;` `eval { die "neg" if $n <= 0; 1 }` returning `"OK:$n"` on success else `"ERR"` cleanly. Print `check_pos(9) . " " . check_pos(0)` -> `"OK:9 ERR"`.',
            requirements: ['Include local $@ and ; 1; inside eval checking return !$ok'],
            starterCode: 'use v5.36;\nsub check_pos ($n) {\n  local $@;\n  my $ok = eval {\n    # die if $n <= 0, else return 1\n  };\n  return $ok ? "OK:$n" : "ERR";\n}\nsay check_pos(9) . " " . check_pos(0);',
            hint: 'die "neg" if $n <= 0; 1',
            testCases: [{ input: '(none)', expectedOutput: 'OK:9 ERR' }],
            solutionCode: 'use v5.36;\nsub check_pos ($n) {\n  local $@;\n  my $ok = eval {\n    die "neg" if $n <= 0;\n    1;\n  };\n  return $ok ? "OK:$n" : "ERR";\n}\nsay check_pos(9) . " " . check_pos(0);',
            solutionExplanation: '`local $@` + checking `$ok` fixes both classic `eval` vulnerabilities cleanly in core Perl.'
          },
          mcqs: [
            { q: 'Why does `eval { risky(); }; if ($@) { handle($@); }` occasionally MISS caught exceptions in real Perl apps?', opts: ['Syntax limit', 'If a scoped object’s `DESTROY` runs an inner `eval` while unwinding, it OVERWRITES global `$@` cleanly to `""`! Use `try/catch` or `my $ok = eval { ...; 1 }`!', 'Strings ignored', 'Only fatal die'], ans: 1, exp: 'Testing `$ok` cleanly eliminates `$@` race/clobber traps.' },
            { q: 'Notice in `my $ok = eval { compute_zero(); 1 };`: why MUST `; 1;` sit as the last expression?', opts: ['Multiplies result', 'Without `; 1;`, returning valid `0` or `undef` makes `$ok` falsy pretending an exception happened!', 'Syntax error', 'Clears $@'], ans: 1, exp: 'Explicit trailing `1;` differentiates normal zero returns from aborted `die` blocks.' },
            { q: 'Wait—in modern Perl 5.34+, which built-in feature replaces `Try::Tiny` boilerplate completely cleanly?', opts: ['use catch', '`use feature "try";` giving native `try { ... } catch ($e) { ... }`!', 'use except', 'builtin::eval'], ans: 1, exp: 'Even `finally { ... }` landed cleanly in Perl 5.36!' },
            { q: 'What happens if you accidentally write `eval "user_input"` (string `eval`) vs `eval { ... }` (block `eval`)?', opts: ['Identical', 'Block `eval {}` parses ONCE at compile time safely; **string `eval "$str"` compiles and executes arbitrary code at runtime (critical RCE vulnerability!!)**!', 'Block slower', 'String fails errors'], ans: 1, exp: 'NEVER pass external strings into `eval $str`!' },
            { q: 'Notice `$!`: in Perl OS syscalls (`open(...) or die "open $file: $!";`), what information lives in `$!`?', opts: ['Regex capture', 'Exact OS `errno` failure message (`Permission denied`, `No such file or directory`)!', 'Line count', 'Exit code 0'], ans: 1, exp: 'Always include `$!` when failing on file/socket syscalls.' }
          ]
        }
      ]
    },
    {
      id: 'perl-m3-intermediate',
      title: 'Module 3: Files, Dates, Modules, JSON/HTTP, DBI SQL & Async/Performance',
      description: '3-argument lexical File I/O (`perl-files-oneliners`), Time/Dates (`Time::Piece`), Packages/Modules (`Exporter`), JSON & HTTP (`JSON::PP` / `Mojo::UserAgent`), DBI SQL parameterization, Concurrency/Fork/Event loops, and Perl performance.',
      topics: [
        {
          id: 'perl-files-oneliners',
          title: 'Safe 3-Arg Lexical `open`, File Slurp (`Path::Tiny`) & UNIX One-Liner Pipelines (`-n`/`-p`)',
          chapterTitle: 'Chapter 3: OOP, Files, Time & Modules',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['ALWAYS 3-argument lexical open ($fh, "<:encoding(UTF-8)", $path)!!', 'Why 2-arg open(FH, $user) allows command injection (|<cmd)!!', 'Perl streaming while (<$fh>) vs Path::Tiny slurp_utf8', 'UNIX one-liner flags (-e, -E, -n, -p, -a autosplit)'],
          shortSummary: 'Open files securely using **3-argument lexical `open`** (`<:encoding(UTF-8)`), avoid 2-arg `open` pipe RCE, and harness Perl’s rapid `-lane` / `-pe` UNIX stream one-liners cleanly.',
          whyImportant: 'CLASSIC PERL SECURITY RULE: NEVER write 2-argument **`open(FH, $file)`** (`"|rm -rf"` executes shell commands or overwrites files if `$file` starts with `>`!)—ALWAYS write **`open my $fh, "<:encoding(UTF-8)", $file`**!!',
          realWorldUse: 'Safe config readers, gigabyte streaming log filters (`while (my $line = <$fh>)`), and sysadmin `perl -lane` pipelines.',
          explanation: [
            '**3-Argument Lexical `open`**: isolates mode (`"<:encoding(UTF-8)"` or `">:raw"`) completely from filename `$path` so special characters (`|`, `>`, spaces) NEVER interpret as commands or modes!',
            '**UNIX One-Liners**: `-n` loops lines silently, `-p` prints `$_` automatically per line, `-a` splits fields into `@F`, and `-E` enables modern `say`!'
          ],
          howItWorks: 'Always inspect return status (`open my $fh, ... or die "open: $!";` and check `close $fh` on writes to catch full-disk errors!).',
          syntax: 'open my $fh, "<:encoding(UTF-8)", $path or die "open $path: $!";\nwhile (my $line = <$fh>) { chomp $line; ... }\nclose $fh;',
          keyRules: ['ALWAYS use **3-argument** `open` with a **lexical `$fh`** (`open my $fh, "<:encoding(UTF-8)", $p`).', 'Check return value of `close($write_fh)` so disk-full buffered flush errors aren’t ignored.', 'Use `Path::Tiny` (`path($f)->lines_utf8`) cleanly for concise non-core filesystem tooling.'],
          commonMistakes: ['Writing `open(FILE, $filename)` allowing `>exploit` or `|cmd` arbitrary file overwrite/RCE!', 'Using bareword package filehandles `open FILE, ...` instead of `my $fh` (leaks globally across recursive calls!).'],
          terminology: [
            { term: '3-Argument Lexical Open', definition: 'Safe `open my $fh, $mode, $path` separating mode flags cleanly from untrusted filename characters.' },
            { term: 'One-Liner -n vs -p', definition: 'CLI stream flags wrapping `-e` inside a `while (<>)` loop (`-n` skips auto-print; `-p` auto-prints `$_` per line).' }
          ],
          code: 'use v5.36;\nmy $mem = "10,ada\\n20,lin\\n";\nopen my $fh, "<", \\$mem or die $!;\nmy @names;\nwhile (my $l = <$fh>) { chomp $l; push @names, (split /,/, $l)[1]; }\nclose $fh;\nsay join(":", @names);',
          expectedOutput: 'ada:lin',
          lineByLine: [{ line: 'open my $fh, "<", \\$mem', explanation: 'Safely opens an in-memory scalar via 3-arg lexical handle cleanly without temp files!' }],
          exercise: {
            title: '3-Arg In-Memory Stream Filter + Sum',
            question: 'Given `my $csv = "api,10\\ndb,25\\napi,15\\n";`, open a lexical handle `open my $fh, "<", \\$csv or die $!;`, sum values where column 0 `eq "api"`, close `$fh`, and print `say "API:$sum";` -> `"API:25"`.',
            requirements: ['Use 3-arg open my $fh, "<", \\$csv, explicit while (my $row = <$fh>), and close'],
            starterCode: 'use v5.36;\nmy $csv = "api,10\\ndb,25\\napi,15\\n";\nopen my $fh, "<", \\$csv or die $!;\nmy $sum = 0;\n# Loop lines safely with chomp and sum col 1 where col 0 eq "api"\nclose $fh;\nsay "API:$sum";',
            hint: 'while (my $row = <$fh>) {\n  chomp $row;\n  my ($k, $v) = split /,/, $row;\n  $sum += $v if $k eq "api";\n}',
            testCases: [{ input: '(none)', expectedOutput: 'API:25' }],
            solutionCode: 'use v5.36;\nmy $csv = "api,10\\ndb,25\\napi,15\\n";\nopen my $fh, "<", \\$csv or die $!;\nmy $sum = 0;\nwhile (my $row = <$fh>) {\n  chomp $row;\n  my ($k, $v) = split /,/, $row;\n  $sum += $v if $k eq "api";\n}\nclose $fh;\nsay "API:$sum";',
            solutionExplanation: 'In-memory scalar streams test file-parsing pipelines cleanly in unit specs without disk I/O!'
          },
          mcqs: [
            { q: 'Why do security audits ban 2-argument `open(FH, $user_path)` immediately?', opts: ['Slower syscall', '2-arg `open` interprets leading `"|"`, `">"`, or spaces inside `$user_path`, causing shell execution (RCE) or file clobbering—use 3-arg `open my $fh, "<", $path`!', 'Legacy Windows', 'Breaks UTF-8'], ans: 1, exp: '3-arg lexical `open` eliminates shell pipe escapes completely.' },
            { q: 'Why write `open my $fh` (lexical scalar handle) instead of old global bareword `open FILE`?', opts: ['No reason', 'Lexical `$fh` auto-closes cleanly when scope exits AND avoids colliding across nested recursive helper functions!', 'Required for >1GB files', 'Faster seeks'], ans: 1, exp: 'Lexical `$fh` + `or die $!` is mandatory modern Perl.' },
            { q: 'Which CLI flags turn `perl -F, -lane \'say $F[1]\' data.csv` into an instant column-2 CSV extractor?', opts: ['-p only', '`-n` loops lines without auto-print, `-l` auto-chomps/adds newlines, `-a -F,` autosplits on commas into `@F`!', '-c syntax', '-M strictly'], ans: 1, exp: '`perl -F, -lane` rivals `awk` with full PCRE regex power cleanly!' },
            { q: 'Even after `write` prints cleanly to a filehandle, why explicitly inspect `close($fh) or die $!;` on critical file saves?', opts: ['No reason, Perl flushes always', 'OS/IO buffers flush final blocks during `close()`, where "disk quota exceeded" or NFS write failures report!', 'Rewinds offset', 'Deletes lock'], ans: 1, exp: 'Verify `close` on writes cleanly so truncated files never fail silently.' },
            { q: 'Notice `open my $fh, "<", \\$string` in Perl: what super-handy capability does passing a reference `\\$string` unlock?', opts: ['Shared memory lock', 'Opens any in-memory scalar string directly as a standard readable/writable filehandle cleanly for zero-disk unit tests!', 'Encrypts string', 'Thread queue'], ans: 1, exp: 'Seamless testing of STDIN/CSV parsers without temporary files.' }
          ]
        },
        {
          id: 'perl-dates-time-piece',
          title: 'Dates & Time in Core Perl (`Time::Piece`, `gmtime` UTC & Epoch Pitfalls)',
          chapterTitle: 'Chapter 3: OOP, Files, Time & Modules',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Core Time::Piece strptime / strftime object API', 'Why raw localtime() returns month 0..11 and year - 1900!!', 'UTC gmtime / ISO-8601 discipline vs DST shifts', 'Time::HiRes sub-millisecond timing'],
          shortSummary: 'Avoid classic C `localtime()` 1900-year/0-month off-by-one bugs by using core **`Time::Piece`** (`gmtime->datetime`), and measure latencies cleanly via **`Time::HiRes`**.',
          whyImportant: 'CLASSIC PERL TRAP: raw `(localtime)[5]` returns **`year - 1900`** (`126` for `2026`!) and `(localtime)[4]` returns **0-indexed months** (`0` = Jan)—core **`Time::Piece`** (`use Time::Piece; gmtime->ymd`) completely eliminates those bugs cleanly!!',
          realWorldUse: 'ISO-8601 log timestamps, cron/ETL date window calculations, and SLA duration timers (`Time::HiRes::time`).',
          explanation: [
            '**`Time::Piece`** ships in core Perl (`use Time::Piece;`): **`gmtime(0)->ymd`** returns `"1970-01-01"` cleanly (`Time::Piece->strptime($s, "%Y-%m-%d")` parses reliably!), replacing raw array-offset `localtime()`.',
            'Always convert timestamps to UTC (`gmtime`) before comparing calendar days across DST transitions.'
          ],
          howItWorks: '`Time::HiRes qw(time)` provides microsecond monotonic/wall float precision without pulling external CPAN distributions.',
          syntax: 'use Time::Piece;\nmy $t = Time::Piece->strptime("2026-04-09", "%Y-%m-%d");\nsay $t->ymd;',
          keyRules: ['ALWAYS use `Time::Piece` (or CPAN `DateTime`) over raw C-indexed `localtime()` arrays.', 'Store/compare timestamps in UTC (`gmtime`) converting to local timezones only on display.', 'Use `Time::HiRes::time` or `Time::HiRes::clock_gettime(CLOCK_MONOTONIC)` for duration benchmarks.'],
          commonMistakes: ['Writing `(localtime)[4]` for month `1..12` (`0` for January!!) or `(localtime)[5]` without `+ 1900`!', 'Adding `86_400` seconds to local `DateTime` without UTC awareness across 23-hour DST spring-forward days!'],
          terminology: [{ term: 'Time::Piece (Core)', definition: 'Built-in Perl object-oriented wrapper over `localtime`/`gmtime` exposing clean `.ymd`, `.hms`, `.strptime`, and `+ ONE_DAY` arithmetic.' }],
          code: 'use v5.36;\nuse Time::Piece;\nmy $t = Time::Piece->strptime("2026-05-09", "%Y-%m-%d");\nsay $t->year . ":" . $t->mon . " " . $t->strftime("%Y/%m");',
          expectedOutput: '2026:5 2026/05',
          lineByLine: [{ line: '$t->year . ":" . $t->mon', explanation: '`Time::Piece` returns human `2026` and 1-indexed month `5` automatically cleanly!' }],
          exercise: {
            title: '`Time::Piece` ISO Date Parser & Arithmetic',
            question: 'Import `Time::Piece` and `Time::Seconds`. Parse `my $d = Time::Piece->strptime("2026-02-28", "%Y-%m-%d");`, add `ONE_DAY` (`$d + ONE_DAY`), and print `($d + ONE_DAY)->ymd` -> `"2026-03-01"`.',
            requirements: ['Use Time::Piece->strptime and ONE_DAY from Time::Seconds'],
            starterCode: 'use v5.36;\nuse Time::Piece;\nuse Time::Seconds;\nmy $d = Time::Piece->strptime("2026-02-28", "%Y-%m-%d");\n# Add ONE_DAY and print ->ymd\n',
            hint: 'say(($d + ONE_DAY)->ymd);',
            testCases: [{ input: '(none)', expectedOutput: '2026-03-01' }],
            solutionCode: 'use v5.36;\nuse Time::Piece;\nuse Time::Seconds;\nmy $d = Time::Piece->strptime("2026-02-28", "%Y-%m-%d");\nsay(($d + ONE_DAY)->ymd);',
            solutionExplanation: '`Time::Piece` handles leap years cleanly without custom calendar loops.'
          },
          mcqs: [
            { q: 'What bug catches `(localtime(time))[4]` and `(localtime(time))[5]` in raw Perl without `Time::Piece`?', opts: ['Returns strings', 'Month is **0-indexed (`0..11`)** AND year is **`year - 1900`** (`126` for 2026) matching C `struct tm`!', 'UTC only', 'Day starts at 0'], ans: 1, exp: '`Time::Piece` exposes sane `->year` (`2026`) and `->mon` (`1..12`) cleanly in core Perl!' },
            { q: 'How does `Time::Piece->strptime("2026-01-15", "%Y-%m-%d")` improve over naive regex date parsing?', opts: ['Faster', 'Validates real calendar semantics (rejecting `"2026-02-30"`) cleanly via OS/C `strptime`!', 'Timezone DB', 'Converts floats'], ans: 1, exp: 'For full Olson timezones (`America/New_York`), install CPAN `DateTime`.' },
            { q: 'Notice `my $t = gmtime(0);`: why does `gmtime` return an object with `.ymd` ONLY AFTER `use Time::Piece;`?', opts: ['Syntax bug', '`use Time::Piece;` exports safe object-returning wrappers over built-in `gmtime`/`localtime` cleanly!', 'Always an object', 'Perl 5.36 default'], ans: 1, exp: 'Without `use Time::Piece;`, `localtime` returns either a string (scalar context) or 9-elem C tuple (list context).' },
            { q: 'Why measure elapsed execution latency with `Time::HiRes::clock_gettime(CLOCK_MONOTONIC)` instead of `time()`?', opts: ['Higher RAM', '`time()` has 1-second resolution AND NTP clock jumps backward can produce negative elapsed durations cleanly avoided by monotonic clocks!', 'Strings only', 'NTP faster'], ans: 1, exp: 'Monotonic clocks never jump backwards across NTP syncs.' },
            { q: 'Wait—what happens if you benchmark `ONE_DAY` arithmetic using `Time::Piece` parsed as **local** `localtime` vs **UTC** `gmtime` across DST fall-back?', opts: ['Identical always', '`ONE_DAY` adds 86,400 seconds—so across a 25-hour local DST day, `23:00` can drift unless parsed cleanly in UTC `strptime`!', 'Leap bug', 'Crash'], ans: 1, exp: '`Time::Piece->strptime` defaults to UTC cleanly protecting calendar arithmetic!' }
          ]
        },
        {
          id: 'perl-modules-exporter',
          title: 'Packages, Reusable Modules (`.pm`), Clean `@EXPORT_OK` & Namespace Hygiene',
          chapterTitle: 'Chapter 3: OOP, Files, Time & Modules',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Always end .pm files with 1;!', 'Exporter: @EXPORT_OK cleanly over @EXPORT namespace pollution!!', 'Why require 1; returns true at module load', 'Scoped imports (use List::Util qw(sum0))'],
          shortSummary: 'Author clean reusable Perl `.pm` library modules using **`@EXPORT_OK`** (preventing caller namespace pollution!), explicit `qw(...)` imports, and trailing `1;`.',
          whyImportant: 'Stuffing helper names into default **`@EXPORT`** dumps unexpected functions silently into every caller’s package—using **`@EXPORT_OK`** + explicit `use MyMod qw(slug);` keeps imports explicit and collision-free!!',
          realWorldUse: 'Clean internal `.pm` libraries, CPAN distributions, and FindBin/lib directory loading.',
          explanation: [
            '**`@EXPORT_OK`** exports nothing by default: callers explicitly choose `use App::Text qw(slugify);`, protecting existing subs from colliding silently!',
            'Remember EVERY `.pm` file loaded by `use`/`require` MUST evaluate to a true value (`1;`) as its last statement (or Perl fails `"did not return a true value"`!).'
          ],
          howItWorks: '`use FindBin qw($RealBin); use lib "$RealBin/../lib";` adds project `lib/` cleanly regardless of current working directory.',
          syntax: 'package App::Util;\nuse v5.36;\nuse Exporter qw(import);\nour @EXPORT_OK = qw(clamp);\nsub clamp ($n) { ... }\n1;',
          keyRules: ['Use `@EXPORT_OK` (opt-in exports) instead of greedy `@EXPORT` inside new modules.', 'Always end `.pm` module files with `1;` (true return value).', 'Never manipulate `@INC` blindly or write `use lib "."` trusting untrusted cwd directories!'],
          commonMistakes: ['Omitting trailing `1;` at the bottom of `MyMod.pm` causing `"MyMod.pm did not return a true value at ..."`!', 'Putting `use lib ".";` in privileged scripts letting attackers drop malicious `.pm` overrides cleanly in working directories!'],
          terminology: [{ term: '@EXPORT_OK vs @EXPORT', definition: '`@EXPORT_OK` exposes opt-in symbols explicitly requested via `use Mod qw(...)`; `@EXPORT` forces symbols unconditionally.' }],
          code: 'use v5.36;\npackage MathHelp {\n  sub clamp ($n) { $n < 0 ? 0 : ($n > 100 ? 100 : $n) }\n}\nsay MathHelp::clamp(120) . " " . MathHelp::clamp(-3);',
          expectedOutput: '100 0',
          lineByLine: [{ line: 'package MathHelp { ... }', explanation: 'Scopes functions cleanly inside `MathHelp::` preventing global namespace clashes!' }],
          exercise: {
            title: 'Namespaced Helper Package & Qualified Caller',
            question: 'Create inline `package StrClean { sub slug ($s) { return lc($s =~ s/^\\s+|\\s+$//gr =~ s/\\s+/-/gr); } }` and invoke `StrClean::slug("  Perl  Mod  ")` printing `"perl-mod"`.',
            requirements: ['Namespace cleanly inside package { ... } and call via Pkg::sub()'],
            starterCode: 'use v5.36;\npackage StrClean {\n  # Implement sub slug ($s)\n}\nsay StrClean::slug("  Perl  Mod  ");',
            hint: 'sub slug ($s) { return lc($s =~ s/^\\s+|\\s+$//gr =~ s/\\s+/-/gr); }',
            testCases: [{ input: '(none)', expectedOutput: 'perl-mod' }],
            solutionCode: 'use v5.36;\npackage StrClean {\n  sub slug ($s) { return lc($s =~ s/^\\s+|\\s+$//gr =~ s/\\s+/-/gr); }\n}\nsay StrClean::slug("  Perl  Mod  ");',
            solutionExplanation: 'Package blocks isolate utility namespaces cleanly even inside single-file scripts.'
          },
          mcqs: [
            { q: 'Why does Perl throw `"Module.pm did not return a true value"` on `use Module;`?', opts: ['Wrong chmod', 'Every `.pm` module file MUST evaluate a truthy final statement (conventionally `1;`) when loaded!', 'Missing package name', 'Strict mode'], ans: 1, exp: 'Wait: even an accidental trailing variable evaluating `0` breaks `use`—always put `1;` cleanly on the final line!' },
            { q: 'Why prefer `@EXPORT_OK = qw(fn);` over `@EXPORT = qw(fn);` in Perl libraries?', opts: ['Runs faster', 'Prevents polluting callers’ namespaces unless callers explicitly opt in via `use MyMod qw(fn);`!', 'Required by strict', 'Exports classes'], ans: 1, exp: 'Explicit `use Mod qw(...)` makes dependencies greppable and collision-free.' },
            { q: 'What helper import ensures `lib/` relative to the script’s REAL directory loads even when invoked from another folder?', opts: ['use lib "."', '`use FindBin qw($RealBin); use lib "$RealBin/../lib";`', 'cd /app', 'INC += lib'], ans: 1, exp: '`$RealBin` resolves symlinks safely avoiding current-working-dir `.pm` spoofing!' },
            { q: 'Compare `use Foo;` vs `require Foo;` in Perl:', opts: ['Identical', '`use` runs at **compile time** (automatically calling `Foo->import()`); `require` loads at **runtime** without invoking `import()`!', 'require faster', 'use skips 1;'], ans: 1, exp: '`use` catches missing modules before execution begins.' },
            { q: 'How do you skip importing anything (`@EXPORT`) from an older legacy module while still loading it?', opts: ['use Legacy (); (empty parens `()` skip `->import()` cleanly!)', 'require only', 'no Legacy', 'use Legacy qw()'], ans: 0, exp: '`use Legacy ();` loads the module cleanly while avoiding unwanted namespace imports!' }
          ]
        },
        {
          id: 'perl-json-http-apis',
          title: 'JSON Serialization (`JSON::PP` Core), `eval` Guarding & HTTP Client Discipline',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Core JSON::PP / Cpanel::JSON::XS utf8->encode/decode', 'Why NEVER serialize/deserialize Perl Data via Storable::thaw on untrusted input!!', 'Guarded decode_json inside eval + HTTP timeout ($ua->timeout(5))', 'HTTP status is_success & retry rules'],
          shortSummary: 'Encode/decode UTF-8 JSON safely using core **`JSON::PP`** wrapped cleanly against malformed input, enforce timeouts on HTTP clients (`HTTP::Tiny`), and forbid unsafe `Storable::thaw`.',
          whyImportant: 'Classic Perl security flaw: calling **`Storable::thaw($untrusted)`** allows object/code deserialization hazards—ALWAYS exchange external payloads via safe UTF-8 JSON (`JSON::PP` / `Cpanel::JSON::XS`), and remember core **`HTTP::Tiny`** defaults `verify_SSL => 1`? Check! Wait: old `HTTP::Tiny` defaulted `verify_SSL => 0` before recent versions—ALWAYS pass **`verify_SSL => 1`** explicitly!!',
          realWorldUse: 'Core zero-dep REST clients (`HTTP::Tiny->new(timeout => 5, verify_SSL => 1)`), JSON API services, and safe webhook receivers.',
          explanation: [
            '**`JSON::PP`** (`use JSON::PP qw(encode_json decode_json);`) ships built into Perl core since 5.14: `encode_json` encodes UTF-8 bytes cleanly; wrap `decode_json($bytes)` in `eval { ...; 1 }` to catch malformed bodies cleanly!',
            '**`HTTP::Tiny`** is core too: ALWAYS pass explicit **`timeout => 5, verify_SSL => 1`** because historical versions defaulted `verify_SSL => 0` (no TLS validation!!).'
          ],
          howItWorks: '`Cpanel::JSON::XS` swaps cleanly as a C-speed drop-in whenever JSON throughput matters.',
          syntax: 'use JSON::PP qw(encode_json decode_json);\nmy $ok = eval { $data = decode_json($raw); 1 };',
          keyRules: ['ALWAYS wrap `decode_json` cleanly inside `eval { ...; 1 }` / `try` against corrupt bodies.', 'ALWAYS pass `verify_SSL => 1` AND short `timeout` explicitly to `HTTP::Tiny->new(...)`!', 'Never pass untrusted input into `Storable::thaw` or `eval` (use `JSON::PP` cleanly).'],
          commonMistakes: ['Constructing `HTTP::Tiny->new()` omitting `verify_SSL => 1` (silently disabling HTTPS certificate verification in Perl <5.42 environments!!).', 'Calling `decode_json` unguarded crashing the worker process on a 502 HTML gateway error page!'],
          terminology: [{ term: 'HTTP::Tiny verify_SSL Trap', definition: 'Core `HTTP::Tiny` historically defaulted `verify_SSL => 0` unless explicitly set `verify_SSL => 1`.' }],
          code: 'use v5.36;\nuse JSON::PP qw(decode_json);\nsub parse_role ($raw) {\n  my $d; local $@;\n  my $ok = eval { $d = decode_json($raw); 1 };\n  return ($ok && ref($d) eq "HASH") ? ($d->{role} // "none") : "BAD_JSON";\n}\nsay parse_role(\'{"role":"pro"}\') . " | " . parse_role("{bad");',
          expectedOutput: 'pro | BAD_JSON',
          lineByLine: [{ line: '($ok && ref($d) eq "HASH")', explanation: 'Guards against BOTH invalid JSON syntax AND valid JSON primitives (`"null"`/`123`) before HashRef deref!' }],
          exercise: {
            title: 'JSON Guard & HTTP Timeout Retry Policy',
            question: 'Write `sub should_retry ($code, $attempt, $max) { return ($attempt < $max && ($code == 429 || $code >= 500)) ? 1 : 0; }`, test `(503, 1, 3)` and `(400, 1, 3)`, printing `"1 0"`.',
            requirements: ['Use use v5.36 signature checking 429 and >= 500 under retry cap'],
            starterCode: 'use v5.36;\nsub should_retry ($code, $attempt, $max) {\n  # Return 1 only for transient 429 or 5xx under attempt budget else 0\n  return 0;\n}\nsay should_retry(503, 1, 3) . " " . should_retry(400, 1, 3);',
            hint: 'return ($attempt < $max && ($code == 429 || $code >= 500)) ? 1 : 0;',
            testCases: [{ input: '(none)', expectedOutput: '1 0' }],
            solutionCode: 'use v5.36;\nsub should_retry ($code, $attempt, $max) {\n  return ($attempt < $max && ($code == 429 || $code >= 500)) ? 1 : 0;\n}\nsay should_retry(503, 1, 3) . " " . should_retry(400, 1, 3);',
            solutionExplanation: 'Never wastes retry budgets on deterministic 4xx request errors cleanly.'
          },
          mcqs: [
            { q: 'Why MUST Perl code creating `HTTP::Tiny->new(...)` explicitly pass `verify_SSL => 1`?!', opts: ['Enables HTTP/2', 'Historically core `HTTP::Tiny` defaulted `verify_SSL => 0`, silently allowing MitM attacks over HTTPS unless explicitly enabled!', 'Sets timeout', 'Required for JSON'], ans: 1, exp: 'CRITICAL Perl security trap: always specify `verify_SSL => 1, timeout => 5`!' },
            { q: 'Notice `my $d = eval { decode_json("true") }`: why does `ref($d) eq "HASH"` save `parse_role` from crashing?', opts: ['Syntax error', '`JSON::PP` cleanly decodes valid scalar JSON like `"123"` or `"null"`, causing `$d->{role}` to crash unless `ref($d) eq "HASH"` checks first!', 'JSON::PP forbids arrays', 'Memory leak'], ans: 1, exp: 'Validate root JSON shape (`HASH` vs `ARRAY`) cleanly right after decoding!' },
            { q: 'Why NEVER deserialize untrusted network cookies or webhooks using `Storable::thaw`?', opts: ['No UTF-8', '`Storable` reconstructs blessed Perl objects allowing object-destruction/AUTOLOAD gadget chains—use JSON (`JSON::PP`) safely!', 'Too big', 'Windows incompatible'], ans: 1, exp: 'JSON exchanges passive pure data cleanly with zero code/class loading.' },
            { q: 'Notice `JSON::PP->new->utf8->canonical->encode($hash)`: what helpful testing superpower does `->canonical` add?', opts: ['Compresses whitespace', 'Emits keys in sorted deterministic order so snapshot comparisons of encoded JSON never flake on random hash order!', 'Escapes HTML', 'Allows undef'], ans: 1, exp: '`->canonical(1)` neutralizes Perl randomized hash seeds cleanly in JSON output!' },
            { q: 'Why check `$res->{success}` on `HTTP::Tiny->get(...)` before decoding `$res->{content}`?', opts: ['Faster parsing', '`HTTP::Tiny` returns HTTP 500/404/599 errors inside `$res` WITHOUT dying—decode ONLY when `$res->{success}` is true!', 'Follows redirects', 'Converts encoding'], ans: 1, exp: 'Check transport + status (`$res->{success}`) before JSON decoding.' }
          ]
        },
        {
          id: 'perl-dbi-sql-safety',
          title: 'Databases with `DBI`: `?` Placeholders, `RaiseError => 1` & Transaction Atomicity',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['DBI->connect with RaiseError => 1, PrintError => 0, AutoCommit => 1', 'Parameterized SQL prepare/execute(?, ?) vs SQLi interpolation', 'Dynamic ORDER BY allowlists', 'SQLite / Pg transactions ($dbh->begin_work / commit / rollback)'],
          shortSummary: 'Prevent SQL injection strictly with DBI `?` placeholder bindings, configure `RaiseError => 1`, prevent silent partial commits with transactions, and allowlist sort columns.',
          whyImportant: 'Default `DBI->connect` sets **`PrintError => 1, RaiseError => 0`**—printing SQL failures to STDERR while silently continuing!! Always set **`RaiseError => 1, PrintError => 0`** AND bind values solely with `?` placeholders!',
          realWorldUse: 'PostgreSQL/MySQL/SQLite backend scripts (`DBI`), DBIx::Class ORMs, and safe ETL migrations.',
          explanation: [
            '**Strict DBI Defaults**: pass `{ RaiseError => 1, PrintError => 0, AutoCommit => 1 }` on connect so every DB error throws an immediate catchable exception cleanly instead of continuing silently!',
            'Always separate user data into **`execute($email, $role)`** bound cleanly to `?` placeholders—NEVER write `"WHERE email = \'$email\'"` or use `$dbh->quote` manually inside complex SQL when `?` works everywhere!'
          ],
          howItWorks: 'Wrap multi-step updates cleanly using `DBI` transaction block (`$dbh->begin_work; eval { ...; $dbh->commit; 1 } or do { eval { $dbh->rollback }; die ... }`).',
          syntax: 'my $sth = $dbh->prepare("SELECT id FROM users WHERE role = ?");\n$sth->execute($role);',
          keyRules: ['Set `{ RaiseError => 1, PrintError => 0 }` on EVERY `DBI->connect` call.', 'Use `?` placeholders for all SQL literal values; strictly allowlist `ORDER BY` column identifiers.', 'Handle rollbacks defensively inside `eval` so DB disconnect during rollback doesn’t mask original failures.'],
          commonMistakes: ['Interpolating `$user_sort` inside `"ORDER BY $user_sort"` exposing instant SQL injection!', 'Connecting with default `RaiseError => 0` causing broken inserts to continue silently!'],
          terminology: [{ term: 'RaiseError => 1', definition: 'Crucial DBI attribute throwing catchable exceptions automatically on failed SQL prepares/executes instead of silent warnings.' }],
          code: 'use v5.36;\nmy %ALLOWED = (pts => "score DESC", az => "name ASC");\nsub query_spec ($role, $sort) {\n  my $ord = $ALLOWED{$sort} // "id ASC";\n  return ("SELECT * FROM u WHERE role = ? ORDER BY $ord", [$role]);\n}\nmy ($sql, $binds) = query_spec("pro", "bad; DROP TABLE u");\nsay "$sql | bind=$binds->[0]";',
          expectedOutput: 'SELECT * FROM u WHERE role = ? ORDER BY id ASC | bind=pro',
          lineByLine: [{ line: 'my $ord = $ALLOWED{$sort} // "id ASC";', explanation: 'Static allowlist prevents SQLi cleanly inside non-parameterizable `ORDER BY` identifier position!' }],
          exercise: {
            title: 'Allowlisted SQL Filter & Bind Tuple Builder',
            question: 'Write `sub safe_filter ($col, $val)` with `%COLS = (email => "email", uid => "id");`: look up `$c = $COLS{$col} // return undef;` and return `"WHERE $c = ?|$val"`. Test `("uid", "42")` and `("1=1", "x")` printing `"WHERE id = ?|42 BAD"`.',
            requirements: ['Allowlist column identifier cleanly with ? placeholder separation'],
            starterCode: 'use v5.36;\nmy %COLS = (email => "email", uid => "id");\nsub safe_filter ($col, $val) {\n  # Return "WHERE $c = ?|$val" or "BAD" if $col not in %COLS\n  return "BAD";\n}\nsay safe_filter("uid", "42") . " " . safe_filter("1=1", "x");',
            hint: 'my $c = $COLS{$col} // return "BAD";\nreturn "WHERE $c = ?|$val";',
            testCases: [{ input: '(none)', expectedOutput: 'WHERE id = ?|42 BAD' }],
            solutionCode: 'use v5.36;\nmy %COLS = (email => "email", uid => "id");\nsub safe_filter ($col, $val) {\n  my $c = $COLS{$col} // return "BAD";\n  return "WHERE $c = ?|$val";\n}\nsay safe_filter("uid", "42") . " " . safe_filter("1=1", "x");',
            solutionExplanation: 'Even without live DB handles, structuring SQL + bind params cleanly guarantees zero SQLi!'
          },
          mcqs: [
            { q: 'Why MUST every `DBI->connect(...)` pass `{ RaiseError => 1, PrintError => 0 }` explicitly?', opts: ['Enables UTF-8', 'Default DBI silently prints errors without dying (`RaiseError => 0`), letting failed updates continue as if committed!', 'Speeds selects', 'Sets pool size'], ans: 1, exp: 'Never let failed SQL statements proceed silently!' },
            { q: 'Why can’t `?` placeholder binding protect `ORDER BY ?` dynamically cleanly in SQL?', opts: ['DBI bug', 'SQL placeholders bind literal **values** (quoting strings like `\'score\'`), NOT column/table identifiers—use a strict static `%ALLOW` hash!', 'Perl forbids it', 'Only Postgres'], ans: 1, exp: 'Map column/direction parameters strictly via static lookup tables.' },
            { q: 'Wait—when fetching UTF-8 text from SQLite (`DBD::SQLite`) or PostgreSQL (`DBD::Pg`), what attribute prevents double-encoded mojibake?', opts: ['No flag needed', 'Driver flags like `sqlite_unicode => 1` / `pg_enable_utf8 => 1` / `mysql_enable_utf8mb4 => 1`!', 'Only JSON', 'chomp'], ans: 1, exp: 'Always configure proper UTF-8 flags cleanly on DBI drivers.' },
            { q: 'How do you batch-avoid N+1 SQL lookups when processing 1,000 child orders cleanly?', opts: ['Nested prepare inside foreach', 'Prefetch distinct parent IDs in 1 `WHERE id IN (?, ...)` query into a `%by_id` hash once!', 'Use global var', 'Disable strict'], ans: 1, exp: '1 + 1 queries beat 1 + 1,000 network round trips completely.' },
            { q: 'What happens if `die` triggers inside a DBI `$dbh->begin_work` block WITHOUT calling `$dbh->rollback` before exiting scope?', opts: ['Auto commits', 'With `RaiseError => 1` + `eval { ...; $dbh->commit } or do { $dbh->rollback; die }`, explicit rollback safely clears partial mutations immediately!', 'Locks forever', 'Drops table'], ans: 1, exp: 'Wrap transactional blocks with explicit rollback recovery cleanly (or `DBIx::Class::Schema::txn_do`).' }
          ]
        },
        {
          id: 'perl-concurrency-ipc',
          title: 'Concurrency: Why `fork()` & Non-Blocking `Mojolicious`/`AnyEvent` Beat Perl `threads`!',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Why ithreads copy the whole Perl interpreter heap (avoid Perl ithreads!)', 'Clean UNIX fork() multiprocessing & waitpid(-1, 0) / zero-zombie cleanup!', 'Pipe IPC & non-blocking event loops (Mojolicious::IOLoop / IO::Async)', 'Signal safety ($SIG{TERM}) graceful worker shutdowns'],
          shortSummary: 'Choose UNIX `fork()` worker pools or non-blocking Event Loops (`Mojo::IOLoop`) over Perl’s heavy `threads` (`ithreads`), and reap child processes cleanly to prevent zombies.',
          whyImportant: 'Crucial Perl concurrency knowledge: Perl **`use threads;` (`ithreads`) clones the ENTIRE interpreter state per thread**, making it heavy and slow—real high-scale Perl services use **`fork()` (Copy-on-Write OS processes!)** or async **`Mojo::IOLoop`**!!',
          realWorldUse: 'Mojolicious async HTTP workers (`Hypnotoad`), Parallel::ForkManager ETL batch jobs, and zero-zombie daemon management.',
          explanation: [
            '**`fork()` + `Copy-on-Write`**: preload read-only lookups BEFORE forking (`Parallel::ForkManager`), wait cleanly via `waitpid($pid, 0)` (reaping exit codes `$? >> 8` so zero `<defunct>` zombie processes remain!), or use async single-process Event Loops (`IO::Async` / `Mojo::IOLoop`) for thousands of concurrent HTTP sockets.',
            'Handle graceful `SIGTERM`/`SIGINT` flags (`$stop = 1`) rather than executing complex unsafe code directly inside OS `%SIG` handlers.'
          ],
          howItWorks: 'Checking `$SIG{CHLD}` or looping `waitpid` cleanly frees OS PID table slots after worker children exit.',
          syntax: 'my $stop = 0;\n$SIG{TERM} = sub { $stop = 1; }; # Reentrant-safe atomic flag!',
          keyRules: ['Avoid heavy Perl `ithreads` (`use threads`)—prefer `fork()` workers (Copy-on-Write) or Event Loops (`Mojo::IOLoop`).', 'ALWAYS reap forked children (`waitpid`) so OS PID slots don’t leak zombie processes.', 'Inside `$SIG{...}` handlers, ONLY set a simple flag (`$stop = 1`)—never run prints/DB/allocations safely directly inside OS signals!'],
          commonMistakes: ['Writing heavy `sub { log_to_db(); }` directly inside `$SIG{TERM}` corrupting Perl allocator state mid-syscall!', 'Using `open(CMD, "sh -c $user_input |")`-style shell pipes (`system("$cmd")` / backticks `` `$user` ``) instead of multi-argument list `system("tool", $arg1)`!!'],
          terminology: [{ term: 'Multi-Arg system(...) Rule', definition: 'Passing a list `system("grep", $pat, $file)` executes directly via `execvp` bypassing `/bin/sh` shell-metacharacter command injection completely!' }],
          code: 'use v5.36;\n# Multi-arg safe spawn simulation (zero /bin/sh interpolation!)\nsub format_cmd (@args) { return join("|", @args); }\nsay format_cmd("grep", "-F", "a; rm -rf /", "app.log");',
          expectedOutput: 'grep|-F|a; rm -rf /|app.log',
          lineByLine: [{ line: 'format_cmd("grep", "-F", "a; rm -rf /", ...)', explanation: 'Multi-arg list invocation passes `"a; rm -rf /"` safely as ONE literal argument, NEVER executing `; rm -rf /` in `/bin/sh`!' }],
          exercise: {
            title: 'Graceful Signal Flag Loop & Safe Exit Code Unpacker',
            question: 'Recall POSIX wait status `$status`: exit code is `($status >> 8)` and killed signal is `($status & 127)`. Write `sub decode_wait ($st) { my $sig = $st & 127; return $sig ? "SIG:$sig" : "EXIT:" . ($st >> 8); }` and print `decode_wait(0) . " " . decode_wait(2 << 8) . " " . decode_wait(15)` -> `"EXIT:0 EXIT:2 SIG:15"`.',
            requirements: ['Extract POSIX wait status via >> 8 and & 127 cleanly'],
            starterCode: 'use v5.36;\nsub decode_wait ($st) {\n  # Return "SIG:$sig" if ($st & 127) else "EXIT:" . ($st >> 8)\n  return "";\n}\nsay decode_wait(0) . " " . decode_wait(2 << 8) . " " . decode_wait(15);',
            hint: 'my $sig = $st & 127; return $sig ? "SIG:$sig" : "EXIT:" . ($st >> 8);',
            testCases: [{ input: '(none)', expectedOutput: 'EXIT:0 EXIT:2 SIG:15' }],
            solutionCode: 'use v5.36;\nsub decode_wait ($st) {\n  my $sig = $st & 127;\n  return $sig ? "SIG:$sig" : "EXIT:" . ($st >> 8);\n}\nsay decode_wait(0) . " " . decode_wait(2 << 8) . " " . decode_wait(15);',
            solutionExplanation: 'Decodes `$?` child termination cleanly distinguishing OS kills (`SIGTERM = 15`) from clean exit codes.'
          },
          mcqs: [
            { q: 'Why do production Perl backends prefer UNIX `fork()` worker pools or `Mojo::IOLoop` async I/O over Perl’s `use threads;`?', opts: ['No mutexes exist', 'Perl `ithreads` clones the entire interpreter + variables per thread consuming huge RAM—whereas Linux `fork()` shares read-only pages via Copy-on-Write!', 'Threads aren’t in core', 'Fork runs JS'], ans: 1, exp: '`fork()` + `Parallel::ForkManager` or `Mojo::IOLoop` dominates real Perl production systems.' },
            { q: 'Why MUST `system("grep", $pattern, $file)` use a **list** of arguments instead of one concatenated shell string `system("grep $pattern $file")`?', opts: ['Runs slower', 'One string invokes `/bin/sh -c` allowing `; rm -rf /` **Command Injection**—multi-argument `system` bypasses the shell completely!', 'No STDERR', 'Drops quotes'], ans: 1, exp: 'Also use list-form `open my $pipe, "-|", "cmd", $arg1, $arg2` whenever capturing subprocess stdout!' },
            { q: 'What value sits inside `$?` (`CHILD_ERROR`) right after `system(...)` returns, and how do you extract the actual OS exit code (`0..255`)?', opts: ['$? IS the exit code', 'Raw POSIX status packs code in upper bits—shift **`$? >> 8`** for exit code and inspect **`$? & 127`** for signal kill!', '$? % 256', 'abs($?)'], ans: 1, exp: 'Only `$? == 0` guarantees clean success (`die` checks or `IPC::System::Simple` simplify this too!).' },
            { q: 'Why should `%SIG{TERM}` handlers ONLY set `$SHOULD_STOP = 1;` rather than writing directly to files or DBI?', opts: ['No global access', 'Signals can interrupt Perl mid-C-malloc/allocator operations causing memory corruption if complex Perl ops run directly inside the signal handler!', 'Ignored by Linux', 'Slower loop'], ans: 1, exp: 'Deferred safe flags keep worker teardown clean and crash-free.' },
            { q: 'Wait—after calling `my $pid = fork();`, what happens if parent forgets `waitpid($pid, 0)` when children exit?', opts: ['Parent crashes', 'Dead children linger in kernel process tables as **`<defunct>` Zombie processes** until parent terminates or reaps them!', 'Files lock', 'Sockets close'], ans: 1, exp: 'Always wait/reap spawned children cleanly.' }
          ]
        },
        {
          id: 'perl-performance-tuning',
          title: 'Perl Performance Tuning: Reference Passing, Precompiled `qr//`, Avoiding `$&` & Benchmarks',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Why avoid $`, $&, $’ (historical regex copy overhead on Perl < 5.20 & clarity)', 'Precompiling regexes via qr// vs interpolating /$var/ in tight loops!!', 'Benchmark::cmpthese timing vs NYTProf profiler', 'Passing array/hash Refs vs copying giant flat lists!'],
          shortSummary: 'Eliminate O(n^2) list copies cleanly via References, compile dynamic regex patterns ONCE via `/o` or `qr//`, and profile real bottlenecks with `Devel::NYTProf`.',
          whyImportant: 'Calling `process(@million_items)` copies **1,000,000 scalars** onto `@_`, whereas `process(\\@million_items)` copies **1 pointer (`8 bytes`)**! And putting `/$user_pattern/` inside a loop without `qr//` recompiles the regex **every single iteration**!',
          realWorldUse: 'Fast multi-GB genomics/log scanners, `Devel::NYTProf` flamegraphs, and memory-tight Linux microservices.',
          explanation: [
            '**Compile Dynamic Patterns Once**: lift `my $re = qr/\\Q$needle\\E/i;` OUTSIDE loops (remember `\\Q...\\E` escapes accidental regex metacharacters like `.` and `*` cleanly too!!).',
            'Profile hot scripts first with **`perl -d:NYTProf`** (`Devel::NYTProf`—widely praised as one of the finest line-level profilers in any dynamic language!) before guessing optimizations.'
          ],
          howItWorks: '`quotemeta($str)` / `\\Q$str\\E` neutralizes special characters safely when building literal regex matches from runtime strings.',
          syntax: 'my $lit = qr/\\Q$query\\E/i;\nfor my $row (@rows) { ... if $row =~ $lit; }',
          keyRules: ['Pass big `@lists`/`%hashes` as References (`\\@list`, `\\%hash`) inside hot subroutines.', 'Lift dynamic `qr/\\Q$term\\E/` compilation OUTSIDE tight loops (ALWAYS wrap user strings in `\\Q...\\E`!).', 'Never micro-optimize without running `Devel::NYTProf` or `Benchmark::cmpthese` first.'],
          commonMistakes: ['Writing `/$search_term/` inside a 100k loop WITHOUT `\\Q...\\E` (`$search_term = "c++"` CRASHES with invalid nested quantifier `Nested quantifiers in regex` AND opens ReDoS!!).'],
          terminology: [{ term: '\\Q...\\E (quotemeta)', definition: 'Escapes regex metacharacters (`+`, `*`, `.`, `(`, `[`) automatically inside interpolated regexes preventing syntax crashes and ReDoS.' }],
          code: 'use v5.36;\nmy $term = "c++";\nmy $re = qr/\\Q$term\\E/ia;\nsay (("use C++ safely" =~ $re ? 1 : 0) . " " . ("use Rust" =~ $re ? 1 : 0));',
          expectedOutput: '1 0',
          lineByLine: [{ line: 'qr/\\Q$term\\E/ia', explanation: 'Safely escapes `++` inside `"c++"` AND compiles the pattern once cleanly!' }],
          exercise: {
            title: 'ReDoS-Safe `\\Q...\\E` Literal Matcher & Ref Counter',
            question: 'Write `sub count_lit ($lines, $needle)` compiling `my $pat = qr/\\Q$needle\\E/a;` ONCE, returning `scalar grep { $_ =~ $pat } $lines->@*`. Test `count_lit(["a.b", "axb", "a.b"], "a.b")` printing `2` (MUST NOT match `"axb"`!).',
            requirements: ['Use ArrayRef $lines->@* and qr/\\Q$needle\\E/a compiled once'],
            starterCode: 'use v5.36;\nsub count_lit ($lines, $needle) {\n  # Compile qr/\\Q$needle\\E/a once and count matches cleanly\n  return 0;\n}\nsay count_lit(["a.b", "axb", "a.b"], "a.b");',
            hint: 'my $pat = qr/\\Q$needle\\E/a;\nreturn scalar grep { $_ =~ $pat } $lines->@*;',
            testCases: [{ input: '(none)', expectedOutput: '2' }],
            solutionCode: 'use v5.36;\nsub count_lit ($lines, $needle) {\n  my $pat = qr/\\Q$needle\\E/a;\n  return scalar grep { $_ =~ $pat } $lines->@*;\n}\nsay count_lit(["a.b", "axb", "a.b"], "a.b");',
            solutionExplanation: '`\\Q...\\E` escapes `.` cleanly so `"a.b"` matches strictly literal dot, not `"axb"`!'
          },
          mcqs: [
            { q: 'What TWO bugs vanish immediately by wrapping runtime search terms inside `my $re = qr/\\Q$term\\E/;`?', opts: ['UTF-8 & threads', 'Crashes/ReDoS on user regex metacharacters (`"c++"`, `"foo("`) AND compiles the pattern only ONCE outside loops!', 'Stops warnings', 'Reduces Perl version'], ans: 1, exp: '`\\Q...\\E` / `quotemeta` guarantees safe literal matching AND speed!' },
            { q: 'Why does `sum_ref(\\@million)` outperform `sum_list(@million)` dramatically?', opts: ['C math', '`@_` flattens and copies every scalar reference in `O(n)`, whereas `\\@million` passes 1 single `ArrayRef` scalar in `O(1)`!', 'Uses 64-bit', 'Caches sums'], ans: 1, exp: 'Pass Refs for large lists and Hashes universally in Perl.' },
            { q: 'Why do Perl style guides discourage legacy match globals `` $` ``, `$&`, and `$\'` in old Perl versions?', opts: ['Deleted in 5.36', 'Pre-5.20 forced Perl to copy matched/pre/post strings on EVERY regex anywhere in the program—use `/p` (`${^MATCH}`) or explicit capture parens `(...)` cleanly!', 'Always undef', 'Syntax error'], ans: 1, exp: 'Use `($re)` capture groups cleanly everywhere.' },
            { q: 'Which legendary CPAN profiler generates HTML heatmaps pinpointing exact slow Perl lines and sub-calls?', opts: ['Devel::Trace', '`Devel::NYTProf` (`perl -d:NYTProf script.pl`)!', 'Benchmark::Tiny', 'Perl::Profile'], ans: 1, exp: '`Devel::NYTProf` reveals hidden bottleneck lines in minutes.' },
            { q: 'Wait—when iterating 100k integers, does `for my $n (1 .. 100_000)` allocate a 100,000-element array in Perl memory?', opts: ['Yes, huge RAM spike', 'No! Perl optimizes range `for my $n (1 .. 100_000)` lazily in C internally—just DON\'T assign `my @a = 1 .. 100_000;` unless you want the array!', 'Only with strict', 'Throws Overflow'], ans: 1, exp: 'Direct `for my $i (a .. b)` loops cleanly in O(1) memory!' }
          ]
        }
      ]
    },
    {
      id: 'perl-m4-engineering',
      title: 'Module 4: Production Engineering, Security, CLI Tooling & Clean Perl Craft',
      description: 'Mocking/Testing cleanly without fragile mocks, CLI Option Parsing (Getopt::Long), Clean Perl Idioms (Perl::Critic), Web Security & Encoding (UTF-8), OOP/Roles Patterns, Binary/Pack Systems Ops, and Functional Perl.',
      topics: [
        {
          id: 'perl-testing-doubles',
          title: 'Testing Discipline: `Test2::V0` / `Test::More`, In-Memory Fakes & Time Injection',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Clean in-memory Fakes over fragile monkey-patched globals', 'Using local *Sub::fn = sub { ... } ONLY scoped if stubbing!', 'subtest isolation & deterministic injected clocks', 'Testing warnings/dies cleanly without live networks'],
          shortSummary: 'Isolate Perl tests cleanly via injected dependency objects/closures, avoid leaky global glob monkey-patching (`*Pkg::fn = ...` without `local`!), and use deterministic clocks.',
          whyImportant: 'Global symbol-table overrides (`*DateTime::now = sub { ... }`) without **`local`** leak poisoned test state into UNRELATED `.t` subtests—inject `clock => sub { time }` dependencies or ALWAYS scope stubs with **`local *Pkg::sub = ...`**!!',
          realWorldUse: 'Fast `prove -j4 -lr t/` suites, Test2::V0 structured diffs, and clean CI testing.',
          explanation: [
            '**Dependency Injection First**: pass `{ now => sub { time } }` or an in-memory Fake HashRef/Object cleanly so zero global symbol-table hacks are needed!',
            'If testing legacy module internals temporarily, scope overrides strictly with **`local *Target::fn = sub { ... };`** so original behavior restores cleanly when the block exits.'
          ],
          howItWorks: '`subtest "expiry edge" => sub { ... }` scopes local mocks and resets clean fixtures per test scenario.',
          syntax: 'my $fake = { sent => [] };\nmy $send = sub ($m) { push $fake->{sent}->@*, $m; };',
          keyRules: ['Prefer constructor/hash dependency injection over global `*Pkg::sub` monkey-patching.', 'If modifying global vars (`$ENV{FOO}`, `%SIG`, `*sub`), ALWAYS prefix with `local`!', 'Keep tests runnable offline with deterministic timestamps (`now => 500`).'],
          commonMistakes: ['Writing `*Pkg::api = sub { ... };` in test 1 WITHOUT `local`, poisoning tests 2..50 cleanly inside the same `subtest` process!'],
          terminology: [{ term: 'local Glob Scoping', definition: 'Temporarily shadowing package globals/subroutines strictly within the current dynamic call scope until exit.' }],
          code: 'use v5.36;\nsub is_expired ($exp, $now_fn) { return $now_fn->() >= $exp ? 1 : 0; }\nmy $t = 499;\nmy $clock = sub { $t };\nmy $before = is_expired(500, $clock);\n$t = 500;\nsay "$before " . is_expired(500, $clock);',
          expectedOutput: '0 1',
          lineByLine: [{ line: 'is_expired(500, $clock)', explanation: 'Tests exact millisecond boundary cleanly without calling `sleep()`!' }],
          exercise: {
            title: 'Clock-Injected Cache Verifier + In-Memory Fake',
            question: 'Write `sub rec_alert ($sent_ref, $msg) { push $sent_ref->@*, $msg; }`, record `"cpu:95"` into `my @log;` via `rec_alert(\\@log, "cpu:95")`, assert `@log == 1 && $log[0] eq "cpu:95"`, and print `"OK:$log[0]"`.',
            requirements: ['Use ArrayRef Fake recording without global mutations'],
            starterCode: 'use v5.36;\nsub rec_alert ($sent_ref, $msg) { push $sent_ref->@*, $msg; }\nmy @log;\n# Call rec_alert, check count == 1 and eq "cpu:95", print OK:...\n',
            hint: 'rec_alert(\\@log, "cpu:95");\ndie "fail" unless @log == 1 && $log[0] eq "cpu:95";\nsay "OK:$log[0]";',
            testCases: [{ input: '(none)', expectedOutput: 'OK:cpu:95' }],
            solutionCode: 'use v5.36;\nsub rec_alert ($sent_ref, $msg) { push $sent_ref->@*, $msg; }\nmy @log;\nrec_alert(\\@log, "cpu:95");\ndie "fail" unless @log == 1 && $log[0] eq "cpu:95";\nsay "OK:$log[0]";',
            solutionExplanation: 'In-memory array Fakes inspect behavior directly cleanly without external dependencies.'
          },
          mcqs: [
            { q: 'Why MUST any temporary `%ENV` or `*Pkg::fn` override inside a test block carry `local` (`local $ENV{MODE} = "test";`)?', opts: ['No reason', 'Without `local`, the mutation persists globally corrupting subsequent tests inside the same runner!', 'SyntaxError otherwise', 'Strict error'], ans: 1, exp: 'Remember `local` restores the prior value cleanly automatically when exiting `{ ... }` (even on `die`!).' },
            { q: 'Notice `my` vs `local` in Perl: why does `my $ENV{FOO}` fail to compile cleanly?', opts: ['Readonly env', '`my` creates a NEW lexical variable (cannot attach to package globals like `%ENV`, `%SIG`, `$/`!), whereas `local` saves & restores package globals cleanly!', 'Use our', 'Perl 5.36 removed local'], ans: 1, exp: '`my` = new lexical variable; `local` = dynamically scoped global backup/restore!' },
            { q: 'How do Perl developers assert a helper `die`s with expected error message cleanly inside core tests?', opts: ['assertThrows', '`eval { fn(); 1 }` checking `ok(!$ok)` and `like($@, qr/expected/)` (or `Test2::V0::dies { fn() }`)!', 'try only', 'SIG{__DIE__}'], ans: 1, exp: '`dies { ... }` in `Test2::V0` / `Test::Exception` tests error paths cleanly.' },
            { q: 'Why inject `$now_cb = sub { time }` into TTL/expiry helpers instead of calling built-in `time()` directly?', opts: ['Slow syscall', 'Lets suites verify exact boundary flips instantaneously without `sleep 2` waits!', 'Avoids leap seconds', 'Fixes threads'], ans: 1, exp: 'Clock injection guarantees fast, zero-flake CI runs.' },
            { q: 'What TAP tool runs tests concurrently across 4 CPU cores cleanly (`prove -j4 -lr t/`)?', opts: ['cpan test', '`prove -j4 -lr t/` (`-l` prepends `lib/`, `-r` recurses `t/`, `-j4` runs 4 workers)!', 'perltidy -t', 'make -j'], ans: 1, exp: 'Isolate test files from shared temp filenames when enabling `-j4` parallel prove!' }
          ]
        },
        {
          id: 'perl-cli-getopt-long',
          title: 'Production CLI Scripting: `Getopt::Long`, Pod Usage, STDERR Logs & Exit Codes',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Core Getopt::Long GetOptionsFromArray ("port=i", "dry-run!")', 'warn() to STDERR vs say() to STDOUT pipelines', 'Pod::Usage --help documentation in 1 place', 'Strict non-zero exit codes'],
          shortSummary: 'Parse typed CLI flags cleanly with core **`Getopt::Long`**, verify numeric integer arguments automatically (`"workers=i"`), route logs to `STDERR` (`warn`), and keep `STDOUT` clean.',
          whyImportant: 'Testing CLI argument parsing directly without spawning subshells is trivial using **`GetOptionsFromArray(\\@args, ...)`** (leaving global `@ARGV` untouched!).',
          realWorldUse: 'Linux admin utilities, DevOps CI scripts, and `Pod::Usage` self-documenting CLI tools.',
          explanation: [
            '**`Getopt::Long`** ships in Perl core: `"port=i"` mandates an integer (rejecting `"abc"` immediately!), `"env=s"` mandates a string, and `"verbose!"` supports `--no-verbose` negation cleanly!',
            'Keep diagnostic logs strictly on `STDERR` (`warn "[info] ...\\n";`) so `STDOUT` outputs pure pipeable JSON/CSV cleanly.'
          ],
          howItWorks: 'Appending `\\n` at the end of `warn "done\\n"` / `die "bad\\n"` omits printing internal `"at script.pl line 20"` noise to end users!',
          syntax: 'use Getopt::Long qw(GetOptionsFromArray);\nGetOptionsFromArray(\\@args, "workers=i" => \\$w, "dry" => \\$dry);',
          keyRules: ['Use `GetOptionsFromArray` when parsing custom arg arrays cleanly in unit tests.', 'Validate required CLI args explicitly after `GetOptions` returns true.', 'Direct diagnostics to `STDERR` (`warn`/`say STDERR`) keeping `STDOUT` machine-readable.'],
          commonMistakes: ['Writing manual `for (@ARGV)` loops missing `-w=4` vs `--workers 4` edge cases when core `Getopt::Long` handles all POSIX/GNU styles automatically!', 'Omitting `or die ...` when `GetOptions(...)` returns FALSE on invalid user flags!'],
          terminology: [{ term: 'GetOptionsFromArray', definition: 'Core `Getopt::Long` entry accepting an explicit ArrayRef instead of mutating `@ARGV`, enabling instant unit tests.' }],
          code: 'use v5.36;\nuse Getopt::Long qw(GetOptionsFromArray);\nmy @args = ("--workers", "4", "--dry");\nmy ($w, $dry) = (1, 0);\nGetOptionsFromArray(\\@args, "workers=i" => \\$w, "dry" => \\$dry) or die "bad";\nsay "w=$w dry=$dry";',
          expectedOutput: 'w=4 dry=1',
          lineByLine: [{ line: 'GetOptionsFromArray(\\@args, "workers=i" => \\$w, "dry" => \\$dry)', explanation: 'Coerces `--workers` strictly to integer `4` and sets flag `$dry = 1` cleanly!' }],
          exercise: {
            title: '`Getopt::Long` Flag Parser with Validation',
            question: 'Parse `my @in = ("--env=prod", "--port", "8080");` via `GetOptionsFromArray` into `$env` (`"env=s"`) and `$port` (`"port=i"`). Print `"$env:$port"` -> `"prod:8080"`.',
            requirements: ['Use GetOptionsFromArray with =s and =i type specs cleanly'],
            starterCode: 'use v5.36;\nuse Getopt::Long qw(GetOptionsFromArray);\nmy @in = ("--env=prod", "--port", "8080");\nmy ($env, $port) = ("dev", 80);\n# Parse @in using GetOptionsFromArray\nsay "$env:$port";',
            hint: 'GetOptionsFromArray(\\@in, "env=s" => \\$env, "port=i" => \\$port) or die "bad opts";',
            testCases: [{ input: '(none)', expectedOutput: 'prod:8080' }],
            solutionCode: 'use v5.36;\nuse Getopt::Long qw(GetOptionsFromArray);\nmy @in = ("--env=prod", "--port", "8080");\nmy ($env, $port) = ("dev", 80);\nGetOptionsFromArray(\\@in, "env=s" => \\$env, "port=i" => \\$port) or die "bad opts";\nsay "$env:$port";',
            solutionExplanation: '`Getopt::Long` supports `--flag=val` and `--flag val` transparently with integer type enforcement.'
          },
          mcqs: [
            { q: 'Why does `warn "bad\\n";` print cleanly WITHOUT `"at app.pl line 42."`, whereas `warn "bad";` prints file & line?', opts: ['Bug', 'Trailing `\\n` suppresses Perl’s automatic `"at FILE line LINE"` diagnostic suffix—great for clean user CLI errors!', 'Only strict', 'STDERR off'], ans: 1, exp: 'Keep file/line suffixes for developer errors; add trailing `\\n` for user CLI errors!' },
            { q: 'In `Getopt::Long`, what flag specification validates integer arguments AND stops invalid `--port=abc` immediately?', opts: ['"port:int"', '`"port=i"` (`=i` mandates an integer arg cleanly; `=s` mandates string)!', '"port?"', '"port=num"'], ans: 1, exp: '`GetOptions` returns false immediately on invalid argument types.' },
            { q: 'How do you parse a test arg array cleanly with `Getopt::Long` WITHOUT modifying global `@ARGV`?', opts: ['Copy @ARGV always', 'Use `GetOptionsFromArray(\\@custom_args, ...)`!', 'local @ARGV only', 'Not possible'], ans: 1, exp: 'Keeps CLI parsers pure and unit-testable.' },
            { q: 'Why NEVER ignore the boolean return value of `GetOptions(...)`?', opts: ['Strict warning', 'When a user types an unknown `--typo` flag, `GetOptions` emits a warning and returns `false`—continue blindly unless `or die` aborts!', 'Deletes @ARGV', 'Resets flags'], ans: 1, exp: 'Always write `GetOptions(...) or die "Invalid flags\\n";` cleanly.' },
            { q: 'How do you direct log notices cleanly out of piped `STDOUT` inside Perl CLIs?', opts: ['say OUT ...', '`say STDERR "...";` or `warn "...\\n";`', 'print STDOUT', 'open log'], ans: 1, exp: 'Preserves machine-readable STDOUT pipes cleanly.' }
          ]
        },
        {
          id: 'perl-clean-idioms',
          title: 'Clean Perl Best Practices (`Perl::Critic`, Lexical Discipline, Zero Symbolic Refs)',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Why strict refs bans symbolic $$name (use %dispatch_hash instead!)', 'Explicit return vs implicit last-expression inside huge subs', 'Scoped package variables (no mutating global $_ / $a / $b)', 'Reading Damian Conway Perl Best Practices highlights'],
          shortSummary: 'Eliminate cryptic symbolic references and implicit globals (`$_`) cleanly by following modern Perl discipline (`use v5.36`, explicit `return`, Hash tables over `$$dyn_var`).',
          whyImportant: 'Without `use strict`, setting `$name = "foo"; $$name = 1;` dynamically creates arbitrary package variables (**symbolic references**)—use explicit Hash maps `$vars{$name} = 1` instead cleanly under `use strict`!',
          realWorldUse: 'Clean maintainable team Perl codebases, `Perl::Critic` CI gates, and safe plugin tables.',
          explanation: [
            '**`use strict`** enforces 3 clean rules (`vars`, `subs`, `refs`): declare variables with `my`/`our`, quote bareword strings, and forbid dangerous symbolic references (`$$name`)!',
            'Inside multi-line subroutines, prefer explicit **`return $val;`** cleanly so readers never miss what a subroutine outputs (remember Perl returns its last evaluated expression if `return` is omitted!).'
          ],
          howItWorks: '`use English qw(-no_match_vars);` translates cryptic punctuation globals like `$/` (`$INPUT_RECORD_SEPARATOR`) into readable names without match-var penalties.',
          syntax: 'sub compute ($x) {\n  return 0 if $x <= 0;\n  return $x * 2;\n}',
          keyRules: ['NEVER disable `no strict "refs";` to use dynamic `$$varname` hacks—use a Hash `%state`!', 'Write explicit `return` inside multi-statement subs so subtle tail edits (`say "debug"`) don’t silently change the return value to `1`!!', 'Always use lexical `my $x` loop/line vars instead of shared global `$_`.'],
          commonMistakes: ['Adding `say "done";` at the bottom of a subroutine WITHOUT an explicit `return $result;`—silently changing the return value from `$result` to `1` (`say` returns `1`!!).'],
          terminology: [{ term: 'Accidental Tail Return Bug', definition: 'Adding a trailing `print`/`say` log line in a sub omitting `return` quietly switches the sub’s return value to `1`!' }],
          code: 'use v5.36;\nsub safe_double ($n) {\n  return 0 if $n <= 0;\n  my $ans = $n * 2;\n  return $ans;\n}\nsay safe_double(-5) . " " . safe_double(9);',
          expectedOutput: '0 18',
          lineByLine: [{ line: 'return $ans;', explanation: 'Explicit `return` prevents trailing diagnostic log lines from altering return values!' }],
          exercise: {
            title: 'Explicit-Return Guard Refactor (Fixing Implicit `say` Return Bug)',
            question: 'Write `sub calc_net ($gross, $tax_pct)` returning `0` if `$gross <= 0`, else explicitly `return int($gross * (100 - $tax_pct) / 100);`. Test `(500, 20)` -> `400` and `(0, 20)` -> `0`, printing `"400 0"`.',
            requirements: ['Use explicit return cleanly with early guard'],
            starterCode: 'use v5.36;\nsub calc_net ($gross, $tax_pct) {\n  # Return 0 if <= 0 else int($gross * (100 - $tax_pct) / 100) explicitly\n  return 0;\n}\nsay calc_net(500, 20) . " " . calc_net(0, 20);',
            hint: 'return 0 if $gross <= 0;\nreturn int($gross * (100 - $tax_pct) / 100);',
            testCases: [{ input: '(none)', expectedOutput: '400 0' }],
            solutionCode: 'use v5.36;\nsub calc_net ($gross, $tax_pct) {\n  return 0 if $gross <= 0;\n  return int($gross * (100 - $tax_pct) / 100);\n}\nsay calc_net(500, 20) . " " . calc_net(0, 20);',
            solutionExplanation: 'Explicit `return` protects function contracts even when debug statements evolve cleanly.'
          },
          mcqs: [
            { q: 'What bug silently strikes when someone adds `say "finished";` to the bottom of `sub total ($a, $b) { $a + $b; }`?', opts: ['Syntax error', 'Without `return`, `sub total` now returns the return value of `say` (`1`) instead of `$a + $b`!', 'Prints twice', 'No change'], ans: 1, exp: 'Explicit `return` inside multi-line subroutines completely eliminates this trap.' },
            { q: 'Why does `use strict;` forbid writing `$var = "foo"; say $$var;`?', opts: ['Slow RAM', 'Symbolic references allow arbitrary runtime variable name injection; replace with clean Hash lookups `$data{$var}`!', 'Only Perl 4', 'Syntax quirk'], ans: 1, exp: 'Never turn off `no strict "refs"` for dynamic key lookups!' },
            { q: 'Wait—in `sub foo { return (); }`, why write bare `return;` (`undef` in scalar, `()` in list!) rather than `return undef;`?!', opts: ['No difference', 'In LIST context (`my @arr = fn()`), `return undef;` returns a 1-element TRUTH list `(undef)`! Bare `return;` returns empty `()` in list AND `undef` in scalar cleanly!', 'SyntaxError', 'Faster'], ans: 1, exp: 'Classic *Perl Best Practices* rule: `return;` (not `return undef;`)!' },
            { q: 'Notice `my $str = "a,b,,"; my @parts = split /,/, $str;`: how many elements sit in `@parts` unless limit `-1` is passed (`split /,/, $str, -1`)?', opts: ['4', 'Just `2` (`"a", "b"`)! Default `split` silently drops trailing empty fields unless a negative 3rd limit `-1` is passed!', '3', '5'], ans: 1, exp: 'CRITICAL CSV parsing trap: always write `split /,/, $line, -1` to keep trailing empty columns!' },
            { q: 'What bug happens if you write `local $_;` forgetting `for` inside legacy helpers still touches `$_`?', opts: ['No bug', 'Even safer: avoid `$_` altogether across multi-line subs (`while (my $line = ...)` / `for my $x (...)`) cleanly!', 'Strict fails', 'Faster'], ans: 1, exp: 'Named lexical loop variables eliminate `$_` collisions 100%.' }
          ]
        },
        {
          id: 'perl-security-utf8-taint',
          title: 'Security & Encoding in Perl: UTF-8 (`Encode`), Taint Discipline, HTML & Constant-Time Auth',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Double-encoding & mojibake vs decode_utf8/use utf8 discipline', 'Constant-time XOR byte comparison (never eq for HMAC/CSRF tokens!)', 'Allowlisting URL schemes & HTML entity escaping', 'Never passing raw inputs into system(), open(2-arg), or eval($str)!'],
          shortSummary: 'Secure Perl web and CLI code against timing attacks (constant-time byte XOR), double-UTF-8 mojibake (`Encode`), command injection, and XSS escaping.',
          whyImportant: 'Checking UTF-8 inside source literals requires **`use utf8;`**, whereas reading external UTF-8 bytes from files/sockets requires **`decode_utf8` / `:encoding(UTF-8)`**—mixing them up creates garbled Latin-1 mojibake cleanly avoided via `use Encode`!',
          realWorldUse: 'Webhook HMAC verification, sanitized HTML templates, and Unicode-clean API gateways.',
          explanation: [
            '**Constant-Time Check**: compare secret tokens with constant-time XOR over lengths rather than early-exiting `eq` string comparisons!',
            '**UTF-8 Boundary Rule**: decode external bytes -> internal Perl characters AT ENTRY (`:encoding(UTF-8)` / `Encode::decode("UTF-8", $b, Encode::FB_CROAK)`); encode characters -> UTF-8 bytes AT EXIT!'
          ],
          howItWorks: 'Also remember `use utf8;` ONLY tells the Perl parser that the `.pl` source file itself contains UTF-8 characters—it does NOT automatically decode `<STDIN>` or files!',
          syntax: 'my $diff = length($a) ^ length($b);\n# XOR byte-by-byte across min length without early exit!',
          keyRules: ['Use `:encoding(UTF-8)` (validates malformed UTF-8 sequences unlike loose `:utf8`!) on filehandles.', 'Compare CSRF/HMAC tokens in constant time without short-circuit `eq`.', 'Escape dynamic HTML text strictly (`< > & " \'`) and allowlist `http`/`https` URL schemes only.'],
          commonMistakes: ['Writing `<:utf8` instead of `<:encoding(UTF-8)` (`:utf8` accepts invalid malformed byte sequences risking C-level errors or security bypasses!!).', 'Thinking `use utf8;` automatically converts STDIN/file handles to UTF-8 (false—only parses literals in script source!).'],
          terminology: [{ term: ':encoding(UTF-8) vs :utf8', definition: '`:encoding(UTF-8)` strictly validates UTF-8 bytes on I/O, whereas `:utf8` blindly trusts incoming bytes without validation.' }],
          code: 'use v5.36;\nsub ct_eq ($a, $b) {\n  return 0 unless length($a) == length($b);\n  my $d = 0;\n  $d |= (ord(substr($a, $_, 1)) ^ ord(substr($b, $_, 1))) for 0 .. length($a) - 1;\n  return $d == 0 ? 1 : 0;\n}\nsay ct_eq("tok1", "tok1") . " " . ct_eq("tok1", "tok2");',
          expectedOutput: '1 0',
          lineByLine: [{ line: '$d |= (ord(...) ^ ord(...))', explanation: 'Accumulates byte differences cleanly without early return leaks on mismatch!' }],
          exercise: {
            title: 'HTML Escape + Safe Scheme Verifier',
            question: 'Write `sub esc_html ($s)` escaping `&`, `<`, `>`, `"` to `&amp;`, `&lt;`, `&gt;`, `&quot;` (`%E = ("&"=>"&amp;","<"=>"&lt;",">"=>"&gt;",\'"\'=>"&quot;")` via `$s =~ s/([&<>"])/$E{$1}/gr`). Test `"<b>&\\"x\\""` printing `"&lt;b&gt;&amp;&quot;x&quot;"`.',
            requirements: ['Use non-destructive s///gr character map escaping cleanly'],
            starterCode: 'use v5.36;\nmy %E = ("&" => "&amp;", "<" => "&lt;", ">" => "&gt;", \'"\' => "&quot;");\nsub esc_html ($s) {\n  # Escape &, <, >, " safely with /gr cleanly\n  return "";\n}\nsay esc_html(\'<b>&"x"\');',
            hint: 'return $s =~ s/([&<>"])/$E{$1}/gr;',
            testCases: [{ input: '(none)', expectedOutput: '&lt;b&gt;&amp;&quot;x&quot;' }],
            solutionCode: 'use v5.36;\nmy %E = ("&" => "&amp;", "<" => "&lt;", ">" => "&gt;", \'"\' => "&quot;");\nsub esc_html ($s) {\n  return $s =~ s/([&<>"])/$E{$1}/gr;\n}\nsay esc_html(\'<b>&"x"\');',
            solutionExplanation: 'Single-pass substitution safely encodes all 4 metacharacters without double-escaping `&lt;`!'
          },
          mcqs: [
            { q: 'Why do modern Perl security guides insist on `<:encoding(UTF-8)` rather than `<:utf8` when opening files?', opts: ['Faster parsing', '`:utf8` trusts raw bytes unchecked (allowing invalid UTF-8 sequences inside internal strings!), whereas `:encoding(UTF-8)` strictly validates UTF-8!', 'Windows compatible', 'Skips BOM'], ans: 1, exp: 'Never accept unchecked invalid byte sequences into internal UTF-8 text.' },
            { q: 'True or False: putting `use utf8;` at top of a `.pl` file automatically decodes `STDIN` and `@ARGV` as UTF-8?', opts: ['True', '**FALSE!** `use utf8;` ONLY tells Perl’s parser that the script source file itself contains UTF-8 strings (`my $s = "café"`)—I/O handles need `:encoding(UTF-8)` or `Encode::decode`!', 'Depends on Linux', 'Only v5.36'], ans: 1, exp: 'Classic Perl encoding misconception cleanly cleared!' },
            { q: 'Why compare HMAC signatures with constant-time XOR loops (`ord ^ ord`) instead of `"$sig" eq "$expected"`?', opts: ['Unicode error', 'Plain `eq` aborts on the first differing byte allowing timing side-channel guessing byte-by-byte!', 'Slower eq', 'Regex match fails'], ans: 1, exp: 'Cryptographic tokens require constant-time comparison.' },
            { q: 'Notice Perl’s optional `-T` **Taint Mode**: what happens when `$ENV{PATH}` or HTTP `<$in>` data touches `system` or `open(">...")` under `-T`?', opts: ['Logs notice', 'Perl aborts with `"Insecure dependency"` until untainted cleanly via validated capture regex (`$safe = $1` after `match`)!', 'Silently strips bad chars', 'Disabled since 5.10'], ans: 1, exp: 'Even without `-T`, always extract allowlisted captures instead of passing raw user strings to OS ops.' },
            { q: 'In `s/([&<>"])/$E{$1}/gr`, why does translating `&` inside the SAME single regex beat 4 sequential `s///g` calls (`s/&/&amp;/g; s/</&lt;/g;`)?', opts: ['Uses less RAM', 'Running `s/&/&amp;/g` AFTER `s/</&lt;/g` would **double-escape** `&lt;` into `&amp;lt;` unless done in 1 pass or `&` FIRST cleanly!', 'Faster regex', 'Strict rule'], ans: 1, exp: 'Single character-map substitution makes escape ordering bugs impossible!' }
          ]
        },
        {
          id: 'perl-oop-roles-moo',
          title: 'Modular Composition: Roles (`Role::Tiny`/`Moo`), Factories & Dependency Injection',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Constructor dependency injection (clean HashRef config)', 'Polymorphic Duck Typing & can($method) checks', 'Why composition & Roles beat deep @ISA trees', 'Immutable clone/with patterns on blessed/HashRef records'],
          shortSummary: 'Compose clean polymorphic services via constructor injection and behavioral capability checks (`$obj->can("run")`), favoring small single-purpose factories over deep `@ISA` trees.',
          whyImportant: 'Checking **`$handler->can("execute")`** cleanly verifies whether ANY blessed object or mock implements `"execute"` at runtime—enabling lightweight interface testing cleanly in Perl!',
          realWorldUse: 'Mojolicious/Dancer plugin hooks, extensible exporter/importer backends (`can("export")`), and DI service containers.',
          explanation: [
            '**`$obj->can("method_name")`**: returns true (`CODE` ref to the method!) if `$obj` implements `method_name` cleanly via class or `@ISA`—replacing brittle `eval { $obj->foo; 1 }` checks!',
            'Inject dependencies via optional constructor keys (`sub new ($cls, %args)` -> `$args{clock} // sub { time }`) keeping unit tests zero-mock cleanly.'
          ],
          howItWorks: 'Prefix `$obj->isa("Pkg")` cleanly checks inheritance (`eval { $x->isa(...) }` or `Scalar::Util::blessed($x)` guarding non-objects!).',
          syntax: 'use Scalar::Util qw(blessed);\nif (blessed($x) && $x->can("fmt")) { say $x->fmt; }',
          keyRules: ['ALWAYS check `Scalar::Util::blessed($x)` BEFORE calling `$x->can(...)` / `$x->isa(...)` on untrusted values (plain strings crash `Can\'t call method "can" without a package`!).', 'Favor clean Hash/constructor DI over static global singletons.', 'Compose cross-cutting behaviors with Roles (`Role::Tiny`/`Moo::Role`) over multi-level `@ISA` chains.'],
          commonMistakes: ['Calling `$x->isa("User")` when `$x` might be `undef` or a plain HashRef (`Can\'t locate object method "isa" via unblessed ref` crash!).'],
          terminology: [{ term: 'Scalar::Util::blessed', definition: 'Core check returning true class name if `$x` is a blessed object, or `undef` on plain scalars/unblessed HashRefs cleanly.' }],
          code: 'use v5.36;\nuse Scalar::Util qw(blessed);\npackage Fmt { sub new ($c) { bless {}, $c } sub fmt ($s) { "OBJ" } }\nsub show ($x) { return (blessed($x) && $x->can("fmt")) ? $x->fmt : "PLAIN"; }\nsay show(Fmt->new) . " " . show({ fmt => 1 });',
          expectedOutput: 'OBJ PLAIN',
          lineByLine: [{ line: '(blessed($x) && $x->can("fmt"))', explanation: 'Safely skips plain unblessed `{ fmt => 1 }` HashRefs avoiding method-call crashes!' }],
          exercise: {
            title: 'Polymorphic Capability Dispatcher with `blessed` Guard',
            question: 'Create `package JsonOut { sub new ($c) { bless {}, $c } sub render ($s, $k) { "{\\"$k\\":1}" } }` and `sub emit ($out, $k)` checking `blessed($out) && $out->can("render")`, calling `$out->render($k)` else `"BAD"`. Print `emit(JsonOut->new, "ok") . " " . emit("raw", "ok")` -> `\'{"ok":1} BAD\'`.',
            requirements: ['Import Scalar::Util::blessed and check ->can("render") safely'],
            starterCode: 'use v5.36;\nuse Scalar::Util qw(blessed);\npackage JsonOut {\n  sub new ($c) { bless {}, $c }\n  sub render ($s, $k) { return "{\\"$k\\":1}"; }\n}\nsub emit ($out, $k) {\n  # Guard with blessed($out) && $out->can("render")\n  return "BAD";\n}\nsay emit(JsonOut->new, "ok") . " " . emit("raw", "ok");',
            hint: 'return (blessed($out) && $out->can("render")) ? $out->render($k) : "BAD";',
            testCases: [{ input: '(none)', expectedOutput: '{"ok":1} BAD' }],
            solutionCode: 'use v5.36;\nuse Scalar::Util qw(blessed);\npackage JsonOut {\n  sub new ($c) { bless {}, $c }\n  sub render ($s, $k) { return "{\\"$k\\":1}"; }\n}\nsub emit ($out, $k) {\n  return (blessed($out) && $out->can("render")) ? $out->render($k) : "BAD";\n}\nsay emit(JsonOut->new, "ok") . " " . emit("raw", "ok");',
            solutionExplanation: '`blessed` + `can` delivers safe idiomatic duck-typing cleanly across any object or fake.'
          },
          mcqs: [
            { q: 'Why guard `$x->isa("MyClass")` or `$x->can("save")` with `Scalar::Util::blessed($x)` first?', opts: ['Speeds hash', 'Calling `->isa` or `->can` on a plain HashRef `{}` or `undef` throws `"Can\'t call method on unblessed reference"` cleanly avoided by `blessed($x)`!', 'Perl 4 bug', 'Only strict'], ans: 1, exp: '`blessed($x) && $x->can(...)` is standard rock-solid defensive Perl.' },
            { q: 'Notice `$x->can("run")` returns a CODE reference when found: can you invoke `$fn = $x->can("run")` directly as `$x->$fn(@args)`?', opts: ['No, boolean only', 'Yes! Calling `$obj->$code_ref(@args)` invokes the resolved method directly in O(1) without looking up the method twice!', 'Throws error', 'Creates closure'], ans: 1, exp: 'Handy trick inside hot dispatch loops cleanly!' },
            { q: 'Why do Perl architectures (`Moo`/`Moose`) recommend `Moo::Role` over `use base qw(A B);` multiple inheritance?', opts: ['Shorter word', 'Roles compose flat methods & verify name collisions immediately at compile time instead of confusing `@ISA` MRO conflicts!', 'C speed', 'No blessed refs'], ans: 1, exp: 'Enable `use mro "c3";` too whenever real single/diamond inheritance hierarchies exist.' },
            { q: 'Notice `$copy = { %$orig, status => "paid" };`: what does `{ %$orig, key => val }` create cleanly in Perl?', opts: ['Reference alias', 'A fresh shallow HashRef copy updating ONLY `status` while leaving `$orig` untouched cleanly!', 'SyntaxError', 'Flattens array'], ans: 1, exp: 'Clean immutable state cloning works effortlessly with Perl’s hash flattening `{ $orig->%*, key => val }`!' },
            { q: 'What core module exports `looks_like_number`, `blessed`, and `weaken` without CPAN installs?', opts: ['Data::Dumper', '`Scalar::Util` (built into standard Perl core!)', 'List::MoreUtils', 'Class::Struct'], ans: 1, exp: 'Every production Perl file benefits from knowing `List::Util` + `Scalar::Util`!' }
          ]
        },
        {
          id: 'perl-pack-binary-systems',
          title: 'Binary Protocols (`pack`/`unpack`), Bitwise Ops & Fixed-Record Systems Parsing',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['pack("N n", ...) network big-endian headers cleanly', 'unpack("A8 N", ...) fixed-width binary/legacy records', 'Hex encode/decode (unpack("H*", $bin) / pack("H*", $hex))', 'Bitwise (&, |, ^, <<, >>) flags vs strings'],
          shortSummary: 'Encode and decode binary network packets, fixed-width mainframe records, and hex digests cleanly using Perl’s terse core **`pack` / `unpack`** templates.',
          whyImportant: 'Perl’s **`pack`/`unpack`** decodes network structs (`"n"` 16-bit big-endian, `"N"` 32-bit big-endian, `"H*"` hex) in 1 line without C extensions—making Perl awesome for DNS/TCP/binary file tools!',
          realWorldUse: 'Binary telemetry header parsers, hex cryptographic digest formatting (`unpack("H*", $bytes)`), and mainframe fixed-record ETL.',
          explanation: [
            '**`pack("H*", $hex)`** / **`unpack("H*", $bytes)`** converts between raw binary buffers and lowercase hex strings cleanly in C speed!',
            '**`unpack("N n", $pkt)`** extracts unsigned 32-bit big-endian int (`N` = network byte order!) followed by 16-bit big-endian int (`n`) cleanly cross-platform regardless of host CPU endianness!'
          ],
          howItWorks: '`pack("N", 0x1234)` always writes big-endian network order cleanly on x86/ARM little-endian servers.',
          syntax: 'my $pkt = pack("n N", 1, 9999);\nmy ($ver, $len) = unpack("n N", $pkt);',
          keyRules: ['Always use portable network-endian specifiers (`n`/`N`/`Q>`) rather than host-endian `s`/`l` for file/socket protocols.', 'Verify exact byte length (`length($buf) >= $needed`) BEFORE calling `unpack(...)` so truncated packets don’t emit short `undef` values!', 'Keep `use bytes;` scoped strictly for byte lengths; normally pass explicit `:raw` binmode on binary filehandles.'],
          commonMistakes: ['Reading binary packets through a default UTF-8 text handle or Windows CRLF translation without `:raw` (`binmode $fh, ":raw"` corrupts `\\n` / UTF-8 bytes!!).'],
          terminology: [{ term: 'pack / unpack Network Endianness', definition: '`n` (16-bit) and `N` (32-bit) encode big-endian network integers identically across x86 and ARM CPUs.' }],
          code: 'use v5.36;\nmy $pkt = pack("n N", 7, 1024);\nmy ($tag, $val) = unpack("n N", $pkt);\nsay "$tag:$val hex=" . unpack("H*", $pkt);',
          expectedOutput: '7:1024 hex=000700000400',
          lineByLine: [{ line: 'pack("n N", 7, 1024)', explanation: 'Encodes 2-byte tag + 4-byte count in exact portable network byte order (`6` bytes total).' }],
          exercise: {
            title: 'Portable Header Decoder + Hex Formatter',
            question: 'Pack `my $raw = pack("C n", 2, 443);` (1-byte version + 2-byte big-endian port), guard `length($raw) == 3`, decode `my ($v, $p) = unpack("C n", $raw);`, and print `"v$v:$p hex=" . unpack("H*", $raw)` -> `"v2:443 hex=0201bb"`.',
            requirements: ['Use pack("C n"), length guard, and unpack("C n" / "H*") cleanly'],
            starterCode: 'use v5.36;\nmy $raw = pack("C n", 2, 443);\ndie "len" unless length($raw) == 3;\n# Unpack version C and port n, plus hex H*\n',
            hint: 'my ($v, $p) = unpack("C n", $raw);\nsay "v$v:$p hex=" . unpack("H*", $raw);',
            testCases: [{ input: '(none)', expectedOutput: 'v2:443 hex=0201bb' }],
            solutionCode: 'use v5.36;\nmy $raw = pack("C n", 2, 443);\ndie "len" unless length($raw) == 3;\nmy ($v, $p) = unpack("C n", $raw);\nsay "v$v:$p hex=" . unpack("H*", $raw);',
            solutionExplanation: '`C` encodes unsigned 8-bit char (`02`) while `n` encodes 16-bit network order `443` (`01bb`).'
          },
          mcqs: [
            { q: 'Why choose `pack("N", $id)` over `pack("L", $id)` when designing network/file protocols in Perl?', opts: ['Handles floats', '`N` guarantees big-endian 32-bit network byte order on ALL CPUs, whereas `L` swaps byte order between x86 and big-endian chips!', 'Smaller size', 'Strict requires N'], ans: 1, exp: 'Also `Q>` / `L>` force big-endian explicitly (`<` forces little-endian) on modern Perl 5.10+!' },
            { q: 'What MUST run on filehandles reading binary PNG/ZIP/packets (`pack` data) on Windows or UTF-8 setups?', opts: ['use utf8;', 'Open with `":raw"` mode (`open my $fh, "<:raw", $p` or `binmode $fh, ":raw"`) avoiding CRLF/UTF-8 corruption!', 'use strict;', 'chomp'], ans: 1, exp: 'Never let text line-ending translation touch binary blobs!' },
            { q: 'Which crisp template turns raw binary bytes `"\\x0A\\xFF"` into `"0aff"` lowercase hex?', opts: ['sprintf "%x"', '`unpack("H*", $bytes)` (and `pack("H*", $hex)` reverses it cleanly!)', 'hex($bytes)', 'ord($bytes)'], ans: 1, exp: '`H*` converts entire binary buffers cleanly in C speed.' },
            { q: 'What happens if `unpack("N", $two_bytes)` receives a truncated 2-byte buffer instead of 4 bytes?', opts: ['Throws BoundsError', 'Returns `undef` quietly without dying—ALWAYS check `length($buf) >= $needed` BEFORE `unpack`!', 'Pads zeros', 'Reads next RAM'], ans: 1, exp: 'Explicit length checks prevent silent truncated-packet bugs.' },
            { q: 'Wait—in bitwise `1 | 4`, what happens if you accidentally pass string `"1" | "4"` (`bitwise` on STRINGS in Perl!!)?', opts: ['Computes 5', 'CLASSIC PERL TRAP: string `"1" | "4"` computes character-by-character ASCII bitwise OR returning `"5"`, whereas `"01" | "04"` returns `"05"`!! Always ensure numeric context or `use feature "bitwise"` (`|.` vs `|`) cleanly!', 'TypeError', 'Returns 0'], ans: 1, exp: 'Perl 5.22+ `use feature "bitwise"` (enabled under `v5.28+` / `v5.36`!) gives separate `|` (always numeric!) and `|.` (strings!)!' }
          ]
        },
        {
          id: 'perl-functional-pipelines',
          title: 'Functional Perl: Higher-Order Transforms (`List::Util`), Dispatch & Clean Data Pipelines',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Chaining grep -> sort -> map right-to-left data flow', 'Reducer accumulators via List::Util::reduce ($a, $b)', 'Immutable shallow HashRef evolutions', 'Separating pure transform logic from file I/O'],
          shortSummary: 'Build concise, zero-mutation Perl data pipelines composing `grep`/`map`/`List::Util::reduce`, separating pure parsing helpers cleanly from `<$fh>` disk loops.',
          whyImportant: 'Perl’s pipeline flow reads right-to-left (`join ",", map { ... } grep { ... } @lines`), making multi-step CSV/log cleaning compact and 100% pure!',
          realWorldUse: 'ETL row pipelines, metric aggregators (`List::Util::pairs`), and testable streaming transforms.',
          explanation: [
            '**Right-to-Left Pipelines**: `@rows` feeds into `grep { ... }` -> `sort { ... }` -> `map { ... }`, producing cleaned results without intermediate mutable loops.',
            '**`List::Util::reduce { $a + $b } 0, @xs`**: passes initial seed `0` safely first in list so empty `@xs` safely returns `0` (like `$a`/`$b` globals inside `sort`, never declare `my ($a, $b)` inside `reduce`!).'
          ],
          howItWorks: '`pairmap` / `pairs` from `List::Util` cleanly iterate key/value pairs inside flat even-sized option lists (`a => 1, b => 2`)!',
          syntax: 'my @res = map { lc } grep { length } map { s/^\\s+|\\s+$//gr } @raw;',
          keyRules: ['Keep pure line-transformation logic decoupled from `<$fh>` reading so unit tests pass strings/arrays directly.', 'Remember `map`/`grep` pipelines evaluate right-to-left cleanly.', 'Provide an initial seed (`0`, `{}`) first in `List::Util::reduce` if inputs can be empty.'],
          commonMistakes: ['Declaring `my $a` or `my $b` shadowing `List::Util::reduce` globals (`$a` is accumulator, `$b` is current element!).'],
          terminology: [{ term: 'Right-to-Left List Flow', definition: 'Composing `map { f } grep { p } @in` cleanly feeding filtered items upward without temp array variables.' }],
          code: 'use v5.36;\nuse List::Util qw(reduce);\nmy @raw = ("  API ", "", "  DB  ");\nmy @clean = map { lc } grep { length > 0 } map { s/^\\s+|\\s+$//gr } @raw;\nmy $sum = reduce { $a + $b } 0, map { length } @clean;\nsay join(",", @clean) . " len=$sum";',
          expectedOutput: 'api,db len=5',
          lineByLine: [{ line: 'map { lc } grep { length > 0 } map { s/^\\s+|\\s+$//gr } @raw', explanation: 'Trims, drops empty items, and lowercases cleanly in one zero-mutation flow!' }],
          exercise: {
            title: 'Right-to-Left Pipeline + `reduce` Word-Length Product',
            question: 'Write a clean pipeline over `@items = ("go", "", "perl", "rb")` trimming/filtering non-empty (`grep { length > 0 }`), mapping `length`, and computing `reduce { $a * $b } 1, ...` (`2 * 4 * 2 = 16`). Print `"16"`.',
            requirements: ['Use grep, map, and List::Util::reduce with initial seed 1 cleanly'],
            starterCode: 'use v5.36;\nuse List::Util qw(reduce);\nmy @items = ("go", "", "perl", "rb");\n# Compute product of lengths of non-empty items via reduce/map/grep\n',
            hint: 'say reduce { $a * $b } 1, map { length } grep { length > 0 } @items;',
            testCases: [{ input: '(none)', expectedOutput: '16' }],
            solutionCode: 'use v5.36;\nuse List::Util qw(reduce);\nmy @items = ("go", "", "perl", "rb");\nsay reduce { $a * $b } 1, map { length } grep { length > 0 } @items;',
            solutionExplanation: 'Chained functional combinators stay compact without extra loop state variables.'
          },
          mcqs: [
            { q: 'In `map { lc } grep { length > 0 } map { s/^\\s+|\\s+$//gr } @raw`, WHICH stage executes FIRST on `@raw`?', opts: ['map { lc }', 'Rightmost **`map { s/^\\s+|\\s+$//gr }`** reads `@raw` first, piping trimmed strings left into `grep`, then `lc`!', 'Random', 'grep'], ans: 1, exp: 'Perl list operators consume arguments from right to left.' },
            { q: 'Notice `reduce { $a + $b } 0, @list`: what special variables carry accumulator and current element inside `List::Util::reduce`?', opts: ['$_ and $1', '`$a` (accumulator) and `$b` (next item)—NEVER shadow them with `my ($a, $b)`!', '$acc and $val', '$_[0]'], ans: 1, exp: 'Identical package-global mechanism to `sort { $a <=> $b }`.' },
            { q: 'What core `List::Util` helper iterates pairs `(k => v, ...)` cleanly (`"a=1"`, `"b=2"`) without manually copying into `%hash` first?', opts: ['zip_kv', '`pairmap { "$a=$b" } @kv_list` (also `pairs`, `pairkeys`, `pairvalues`!)', 'each_pair', 'tuple_map'], ans: 1, exp: '`pairmap` preserves original ordered option pairs cleanly!' },
            { q: 'Why write pure helpers taking ArrayRefs (`sub clean_rows ($rows)`) rather than hardcoding `<$fh>` reads inside business transforms?', opts: ['Slower IO', 'Tests pass static array literals `[...]` in memory cleanly with zero disk setup!', 'Throws strict error', 'Global @_'], ans: 1, exp: 'Decoupling pure parsing from I/O yields effortless testing.' },
            { q: 'What returns `reduce { $a + $b } @empty_list` WITHOUT an explicit `0` seed upfront?', opts: ['0', '`undef` cleanly (because empty list has 0 elements)! Always place identity seed `0` first when `@list` may be empty!', '1', 'Dies'], ans: 1, exp: 'Place seed first (`0, @list` or use `sum0(@list)` directly!).' }
          ]
        },
        {
          id: 'perl-slices-autovivification',
          title: 'Key-Value Slices (`%h{@k}`), Array-Index Slices (`%a[@i]`) & Safe Autovivification Guards',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Perl 5.20+ Key-Value Hash Slices %cfg{@keys}!', 'Index-Value Array Slices %arr[@idx]', 'Autovivification hazard on nested read checks (`if ($h->{a}{b}{c})`)!', 'Hash merge idiom (%merged = (%defaults, %overrides))'],
          shortSummary: 'Extract clean subsets using Perl 5.20+ **`%hash{@keys}`** key-value slices, merge configs cleanly via hash flattening, and guard against sneaky nested **autovivification** side effects.',
          whyImportant: 'Surprise: simply CHECKING `if ($cfg->{db}{tls}{ca})` when `$cfg->{db}` was `undef` **SILENTLY INSERTS `$cfg->{db} = { tls => {} }` INTO MEMORY** (`autovivification`)!! Always walk levels safely (`exists $cfg->{db} && ...`)!',
          realWorldUse: 'Safe nested JSON config reads, allowlisted parameter subsetting (`my %safe = %input{qw(name bio)}`), and clean map merging.',
          explanation: [
            '**Key-Value Slice `%h{@keys}` (Perl 5.20+)**: whereas `@h{@keys}` returns ONLY the values list, **`%h{@keys}`** returns alternating `key => value` pairs ready directly for `my %subset = %user{qw(id name)};`!',
            '**Hash Merge**: `my %final = (%defaults, %user_opts);` overwrites defaults cleanly in right-to-left order without mutating either original hash.'
          ],
          howItWorks: 'Prevent silent intermediate hash creation on reads (`$h->{a}{b}`) by checking `exists $h->{a}` first (or using CPAN `no autovivification;`).',
          syntax: 'my %safe = %payload{qw(name email)};\nmy %cfg = (%DEFAULT, %OVERRIDE);',
          keyRules: ['Use `%hash{@keys}` (key-value slice) cleanly to whitelist permitted request fields into a new Hash.', 'Guard deep nested checks (`exists $h->{a} && ref($h->{a}) eq "HASH"`) to prevent accidental autovivification.', 'Merge hashes immutably cleanly using `(%defaults, %overrides)`.'],
          commonMistakes: ['Writing `if ($tree->{a}{b}) { ... }` inside loops querying missing keys and accidentally filling `%$tree` with thousands of phantom `{ a => {} }` hashes!!'],
          terminology: [{ term: 'Key-Value Slice (%h{@k})', definition: 'Perl 5.20+ slice returning both keys and values for a subset list, ideal for filtering Hashes cleanly.' }],
          code: 'use v5.36;\nmy %raw = (name => "Ada", role => "admin", city => "NYC");\nmy %safe = %raw{qw(name city)};\nmy %cfg = (port => 80, tls => 0, port => 443);\nsay join(",", sort keys %safe) . " p=$cfg{port}";',
          expectedOutput: 'city,name p=443',
          lineByLine: [{ line: 'my %safe = %raw{qw(name city)};', explanation: 'Whitelists permitted keys cleanly in one line dropping `role => "admin"`!' }],
          exercise: {
            title: 'Immutable Hash Merge & Key-Value Slice Allowlist',
            question: 'Define `my %base = (host => "a", port => 80);` and `my %over = (port => 443, env => "prod");`. Merge into `my %cfg = (%base, %over);` and extract slice `my %pub = %cfg{qw(host port)};`. Print `join(" ", map { "$_=$pub{$_}" } sort keys %pub)` -> `"host=a port=443"`.',
            requirements: ['Use (%base, %over) merge and %cfg{@keys} key-value slice cleanly'],
            starterCode: 'use v5.36;\nmy %base = (host => "a", port => 80);\nmy %over = (port => 443, env => "prod");\n# Merge and slice qw(host port) cleanly\n',
            hint: 'my %cfg = (%base, %over);\nmy %pub = %cfg{qw(host port)};\nsay join(" ", map { "$_=$pub{$_}" } sort keys %pub);',
            testCases: [{ input: '(none)', expectedOutput: 'host=a port=443' }],
            solutionCode: 'use v5.36;\nmy %base = (host => "a", port => 80);\nmy %over = (port => 443, env => "prod");\nmy %cfg = (%base, %over);\nmy %pub = %cfg{qw(host port)};\nsay join(" ", map { "$_=$pub{$_}" } sort keys %pub);',
            solutionExplanation: 'Perl key-value slices avoid verbose loops cleanly when allowlisting request or output DTO fields.'
          },
          mcqs: [
            { q: 'Distinguish Perl `@user{qw(id name)}` from Perl 5.20+ `%user{qw(id name)}` cleanly:', opts: ['Identical', '`@user{...}` returns ONLY the values list `("1", "Ada")`, whereas `%user{...}` returns key-value pairs `(id => 1, name => "Ada")`!', '%user errors', '@user includes keys'], ans: 1, exp: '`%h{@keys}` drops straight into `my %subset = %h{@keys};`!' },
            { q: 'What silent side effect occurs when running `if ($doc->{meta}{author}{name}) { ... }` on `$doc = {}`?!', opts: ['Throws NPE', '**Autovivification** quietly mutates `$doc` to `{ meta => { author => {} } }` in RAM even inside a read-only `if`!', 'Returns undef untouched', 'SyntaxError'], ans: 1, exp: 'Guard nested existence top-down (`ref($doc->{meta}) eq "HASH"`) cleanly!' },
            { q: 'Wait—after slicing `%sub = %orig{qw(a missing_key)}` where `"missing_key"` was NOT in `%orig`, what exists inside `%sub`?', opts: ['Only "a"', '`missing_key => undef` IS created cleanly inside `%sub` (use `grep { exists $orig{$_} }` if absent keys should stay excluded)!', 'Throws KeyError', 'Drops "a"'], ans: 1, exp: 'Useful subtlety: filter `@keys` by `exists $orig{$_}` when omitting missing optional fields.' },
            { q: 'In `my %merged = (%defaults, %overrides);`, if both contain `port`, which wins?', opts: ['%defaults', '`%overrides` (later keys overwrite earlier keys right-to-left cleanly when flattening into `%merged`)!', 'Array created', 'Error'], ans: 1, exp: 'Zero-mutation immutable configuration merging in 1 line!' },
            { q: 'Notice `%arr[@indices]` array key-value slice: what does `my %pairs = %arr[1, 3]` produce on `my @arr = qw(z a m b)`?', opts: ['Syntax error', '`1 => "a", 3 => "b"` (index-value pairs cleanly supported on Arrays since Perl 5.20)!', 'Throws TypeError', 'Drops indices'], ans: 1, exp: 'Handy for recording index positions of selected elements cleanly.' }
          ]
        },
        {
          id: 'perl-spl-queues-caches',
          title: 'Queues (`shift`/`push`), In-Memory Caches (TTL + Negative Sentinel) & Rate Safety',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['O(1) Perl native Array AV shift/unshift/push/pop!! (O(1) head & tail!)', 'TTL cache-aside pattern (%cache with expiry)', 'Negative caching distinction (exists vs defined)', 'Bounded cache size eviction against OOM'],
          shortSummary: 'Take advantage of Perl’s built-in **O(1) head AND tail arrays** (`shift`/`unshift`/`push`/`pop`), implement crisp TTL caches, and bound cache sizes safely.',
          whyImportant: 'Surprise C internal win: unlike Python `list.pop(0)` or PHP `array_shift` (`O(n)`), Perl’s C `AV` array maintains head offset pointers (`AvARRAY`), so **`shift @queue` and `push @queue` BOTH run in `O(1)` amortized!!**',
          realWorldUse: 'Fast BFS work queues in pure Perl (`while (my $node = shift @q)`), TTL memory caches, and bounded worker buffers.',
          explanation: [
            '**Perl `AV` Deque Speed**: `push`/`pop` AND **`shift`/`unshift`** run in **`O(1)` amortized** directly on native `@arr` lists (`OFA`/`AvARRAY` pointer bump in C!!)—zero extra queue class needed for huge BFS queues!',
            'Inside TTL caches, distinguish **`undef` (cache miss / negative sentinel)** cleanly with explicit `{ val => ..., exp => ... }` wrapper HashRefs and evict/cap cache entries so keys don’t leak forever!'
          ],
          howItWorks: 'Always accept injected `now` integer seconds cleanly into TTL cache helpers so unit specs verify expiration deterministically.',
          syntax: 'while (my $job = shift @queue) { ... }\nreturn "HIT:$e->{v}" if $e && $now < $e->{exp};',
          keyRules: ['Leverage native `push` + `shift` cleanly as `O(1)` FIFO queues in Perl!', 'Store `{ v => ..., exp => ... }` wrappers inside TTL caches rather than raw scalars (handling cached `undef` safely).', 'Purge expired entries or enforce max cache key limits in long-running daemons.'],
          commonMistakes: ['Caching raw `my $res = $cache{$k}` failing to distinguish "key expired/missing" from cached `0`/`undef` values!'],
          terminology: [{ term: 'Perl O(1) AV Head Offset', definition: 'C-level `AvARRAY` start-pointer advance making `shift @queue` execute in O(1) without copying remaining elements!' }],
          code: 'use v5.36;\nmy @q = qw(t1 t2 t3);\nmy $done = shift @q;\npush @q, "t4";\nsay "$done | " . join(",", @q);',
          expectedOutput: 't1 | t2,t3,t4',
          lineByLine: [{ line: 'my $done = shift @q; push @q, "t4";', explanation: 'Native C pointer shift + tail push operates as an O(1) FIFO deque natively!' }],
          exercise: {
            title: 'TTL Cache-Aside Helper with Expiry Check',
            question: 'Write `sub get_cached ($c, $k, $now, $ttl, $fn)` checking `if (exists $c->{$k} && $now < $c->{$k}{exp}) { return "H:" . $c->{$k}{v}; }` else computing `$v = $fn->()`, storing `$c->{$k} = { v => $v, exp => $now + $ttl }`, and returning `"M:$v"`. Test `("p", 0, 50)` -> `"M:one"`, `("p", 30, 50)` -> `"H:one"`, `("p", 60, 50)` -> `"M:two"`.',
            requirements: ['Use exists, HashRef cache wrapper { v, exp }, and code-ref generator'],
            starterCode: 'use v5.36;\nmy $c = {};\nsub get_cached ($c, $k, $now, $ttl, $fn) {\n  # Return "H:val" on TTL hit else invoke $fn->(), store { v, exp }, return "M:val"\n  return "";\n}\nsay get_cached($c, "p", 0, 50, sub { "one" }) . " " . get_cached($c, "p", 30, 50, sub { "two" }) . " " . get_cached($c, "p", 60, 50, sub { "two" });',
            hint: 'if (exists $c->{$k} && $now < $c->{$k}{exp}) { return "H:" . $c->{$k}{v}; }\nmy $v = $fn->();\n$c->{$k} = { v => $v, exp => $now + $ttl };\nreturn "M:$v";',
            testCases: [{ input: '(none)', expectedOutput: 'M:one H:one M:two' }],
            solutionCode: 'use v5.36;\nmy $c = {};\nsub get_cached ($c, $k, $now, $ttl, $fn) {\n  if (exists $c->{$k} && $now < $c->{$k}{exp}) {\n    return "H:" . $c->{$k}{v};\n  }\n  my $v = $fn->();\n  $c->{$k} = { v => $v, exp => $now + $ttl };\n  return "M:$v";\n}\nsay get_cached($c, "p", 0, 50, sub { "one" }) . " " . get_cached($c, "p", 30, 50, sub { "two" }) . " " . get_cached($c, "p", 60, 50, sub { "two" });',
            solutionExplanation: 'Cache wrapper differentiates valid cached hits (`t=30 < 50`) cleanly from expired entries (`t=60`).'
          },
          mcqs: [
            { q: 'Why does `shift @big_queue` inside a 100k-node BFS loop run in linear **O(n)** total time in Perl unlike Python `list.pop(0)` (`O(n^2)`)?', opts: ['Linked list internally', 'Perl’s C `AV` array adjusts its internal `AvARRAY` start pointer in **O(1)** time without shifting trailing elements!', 'Multi-threaded', 'Uses Hash'], ans: 1, exp: 'One of Perl’s best low-level performance features!' },
            { q: 'Inside `while (@queue)`, why prefer writing `while (my $item = shift @queue)` carefully ONLY when `0`/`""`/`undef` cannot sit inside `@queue`?!', opts: ['No issue', 'If valid queue items can be **`0`**, **`""`**, or **`undef`**, `while (my $item = shift @q)` exits EARLY!! Always write **`while (@q) { my $item = shift @q; ... }`**!', 'Syntax error', 'Slower loop'], ans: 1, exp: 'CRITICAL Perl loop subtlety: `while (@q)` checks exact array length `> 0`, NEVER stopping early on `0`!' },
            { q: 'What happens to a persistent Mojolicious daemon if a cache `%memo` inserts per-IP keys forever without TTL sweeps or an LRU cap?', opts: ['Perl auto-evicts oldest', 'Memory grows monotonically until Linux OOM-kills the daemon!', 'Hashes freeze at 64k', 'Writes to /tmp'], ans: 1, exp: 'Always pair long-lived daemon caches with explicit key eviction or `CHI` / Redis!' },
            { q: 'Why pass `$ttl` + `$now` explicitly into `get_cached` rather than calling `time()` internally?', opts: ['No time() in Perl', 'Enables instantaneous deterministic expiration boundary unit tests without `sleep`!', 'Saves syscall cost only', 'Strict requires it'], ans: 1, exp: 'Time injection makes cache & rate-limit testing super clean.' },
            { q: 'Notice in Perl caching: what happens if `$fn` dies halfway through generating a cache entry?', opts: ['Caches partial undef', 'Nothing was assigned to `$c->{$k}` yet, leaving the cache clean for the next retry!', 'Locks %c', 'Clears %c'], ans: 1, exp: 'Only assign `$c->{$k} = ...` cleanly after generation completes!' }
          ]
        },
        {
          id: 'perl-clean-architecture-patterns',
          title: 'Structured Logging, Dependency Boundaries & Maintainable Perl Modules',
          chapterTitle: 'Chapter 4: Production Perl & Security',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Separating pure domain services from HTTP/DB/CLI I/O adapters', 'Structured key=value log sanitization (masking passwords/tokens!)', 'Modular package namespaces avoiding giant 2000-line script.pl files', 'CPAN Log::Any structured logging abstraction'],
          shortSummary: 'Keep long-lived Perl systems clean by splitting pure domain logic from I/O, sanitizing secret keys (`password`/`token`) before structured logging, and abstracting loggers (`Log::Any`).',
          whyImportant: 'Giant monolithic 3,000-line `.pl` scripts rot fast—organizing cohesive `lib/App/*.pm` modules with secret-scrubbed logs turns Perl into a clean, long-term team codebase!',
          realWorldUse: 'Enterprise Catalyst/Mojolicious/Plack backends, `Log::Any` adapters, and modular CPAN architectures.',
          explanation: [
            '**Thin Shell, Pure Core**: keep HTTP parsing, CLI flags, and SQL queries strictly at outer boundaries (`App::Controller` / CLI wrapper), passing clean normalized HashRefs into pure domain modules!',
            '**Scrub Secrets at Log Boundaries**: always filter keys matching `/password|secret|token|cvv/i` out of structured log hashes before printing or shipping logs.'
          ],
          howItWorks: '`Log::Any` lets reusable libraries emit logs cleanly without hardcoding `Log4perl`, `STDERR`, or `Mojolicious` loggers!',
          syntax: 'for my $k (keys %ctx) { $ctx{$k} = "***" if $k =~ /token|secret/i; }',
          keyRules: ['Keep reusable `.pm` modules free of global HTTP/CLI assumptions and hard-coded `die`/`exit`.', 'Redact sensitive keys before serializing structured context hashes to logs.', 'Extract multi-step monolith scripts cleanly into testable `lib/` modules paired with `t/*.t` specs.'],
          commonMistakes: ['Dumping `Data::Dumper::Dumper($req_hash)` directly into error logs including raw `Authorization` bearer headers and user passwords!'],
          terminology: [{ term: 'Log Redaction Filter', definition: 'Masking sensitive field keys (`/pass|token|secret/i`) prior to formatting structured log records.' }],
          code: 'use v5.36;\nsub fmt_log ($evt, $ctx) {\n  my @parts = ($evt);\n  for my $k (sort keys $ctx->%*) {\n    my $v = ($k =~ /\\A(secret|token|pw)\\z/ia) ? "[MASK]" : $ctx->{$k};\n    push @parts, "$k=$v";\n  }\n  return join(" ", @parts);\n}\nsay fmt_log("login", { uid => 7, token => "abc999" });',
          expectedOutput: 'login token=[MASK] uid=7',
          lineByLine: [{ line: '($k =~ /\\A(secret|token|pw)\\z/ia) ? "[MASK]" : $ctx->{$k}', explanation: 'Prevents raw bearer tokens from spilling into diagnostic logs cleanly!' }],
          exercise: {
            title: 'Redacted Structured Telemetry Formatter',
            question: 'Write `sub safe_event ($name, $meta)` masking keys `secret` or `password` case-insensitively (`$k =~ /\\A(secret|password)\\z/ia`) to `"***"`, sorting keys, and formatting `"$name " . join(" ", map { "$_=$v" } ...)`. Print `safe_event("auth", { uid => 9, password => "p123" })` -> `"auth password=*** uid=9"`.',
            requirements: ['Use sort keys $meta->%*, case-insensitive /ia match, and [MASK]/' + '"***"' + ' redaction cleanly'],
            starterCode: 'use v5.36;\nsub safe_event ($name, $meta) {\n  # Format sorted key=val pairs masking secret/password as "***"\n  return $name;\n}\nsay safe_event("auth", { uid => 9, password => "p123" });',
            hint: 'my @p = ($name);\nfor my $k (sort keys $meta->%*) {\n  my $v = ($k =~ /\\A(secret|password)\\z/ia) ? "***" : $meta->{$k};\n  push @p, "$k=$v";\n}\nreturn join(" ", @p);',
            testCases: [{ input: '(none)', expectedOutput: 'auth password=*** uid=9' }],
            solutionCode: 'use v5.36;\nsub safe_event ($name, $meta) {\n  my @p = ($name);\n  for my $k (sort keys $meta->%*) {\n    my $v = ($k =~ /\\A(secret|password)\\z/ia) ? "***" : $meta->{$k};\n    push @p, "$k=$v";\n  }\n  return join(" ", @p);\n}\nsay safe_event("auth", { uid => 9, password => "p123" });',
            solutionExplanation: 'Centralizing log formatting ensures secrets are scrubbed uniformly across every service boundary.'
          },
          mcqs: [
            { q: 'Why NEVER dump raw `$req` / `%params` via `Data::Dumper` straight into error logs in production Perl backends?', opts: ['Too slow', 'Dumps plaintext passwords, cookies, CSRF tokens, and API secrets straight into searchable log aggregators!', 'Throws UTF-8 error', 'Only strict mode'], ans: 1, exp: 'Redact secret keys consistently before logging any structured object.' },
            { q: 'Which CPAN facade lets reusable `.pm` libraries emit structured/severity logs cleanly without locking consumers to `Log::Log4perl` vs `Mojo::Log`?', opts: ['STDERR.pm', '`Log::Any` (clean adapter decoupler used across CPAN modules!)', 'Carp::Heavy', 'Sys::Syslog only'], ans: 1, exp: 'Apps configure one `Log::Any::Adapter` at startup while libraries stay cleanly agnostic.' },
            { q: 'Notice `Carp::croak("bad arg")` vs built-in `die("bad arg")` inside reusable Perl library `.pm` files:', opts: ['Identical', '`croak` reports the error from the **caller’s** file and line number (showing callers where *they* passed bad args!), whereas `die` blames the helper line inside your `.pm`!', 'croak retries', 'croak doesn’t exit eval'], ans: 1, exp: 'Use `Carp qw(carp croak)` cleanly for public module precondition diagnostics!' },
            { q: 'How do CPAN/Plack teams turn 2,000-line legacy `.pl` scripts cleanly into unit-testable code?', opts: ['Copy script per test', 'Move functions into `lib/App/*.pm` modules returning results, leaving `.pl` as a thin 10-line runner (`prove t/` tests `lib/` directly)!', 'Use eval string', 'Disable strict'], ans: 1, exp: 'Thin CLI/CGI entrypoints + tested `.pm` core is classic Maintainable Perl (`modulino` pattern too!).' },
            { q: 'Wait—what is Perl’s famous **"Modulino"** idiom (`__PACKAGE__->run(@ARGV) unless caller;`)?', opts: ['No strict', 'A `.pm` file that runs as a normal CLI script when executed directly (`!caller`), YET loads cleanly as an importable library inside `prove t/` (`caller` is truthy)!', 'CPAN package', 'Daemon fork'], ans: 1, exp: 'Super-clean pattern making single-file scripts instantly unit-testable with zero duplication!' }
          ]
        }
      ]
    },
    {
      id: 'perl-m5-projects',
      title: 'Module 5: Projects & Perl Engineering Interview Prep',
      description: 'Senior Perl engineering interview prep (sigils, context, refs, regex traps, fork vs ithreads) plus Beginner, Intermediate, and Capstone Perl projects.',
      topics: [
        {
          id: 'perl-interview-prep',
          title: 'Top Perl Interview Questions (Context, References, Regex Pitfalls, `eq` vs `==`, `//` vs `||`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Scalar vs List context & subroutine @_ flattening', 'eq/cmp vs ==/<=> & "0" falsy rule', 'Regex stale $1, ^/$ newline trap, /r & \\Q...\\E', '3-arg lexical open, fork CoW vs ithreads, eval $ok'],
          shortSummary: 'Articulate Perl’s core engineering principles cleanly: context switching, scalar References, regex capture safety, defined-or `//`, and modern `use v5.36` architecture.',
          whyImportant: 'Strong Perl roles probe exact semantic edge cases (`"0"` falsy, `@_` flattening, stale `$1`, 2-arg `open` RCE, `ithreads` bloat) that distinguish production engineers from hobbyists.',
          realWorldUse: 'Senior Perl systems/backend interviews (Booking, cPanel, fintech infrastructure, genomics).',
          explanation: [
            '**Context & References**: `@_` flattens multiple lists—pass `\\@arr` / `\\%hash` references; `my $x = @arr` gives count while `my ($x) = @arr` unpacks element 0!',
            '**Security & Safety**: `use v5.36;`, 3-arg `open my $fh`, list-form `system("cmd", $arg)`, `\\A...\\z/a` anchors, `eval { ...; 1 }`, and `DBI` `RaiseError => 1` + `?` binds.'
          ],
          howItWorks: 'Combines crisp diagnostic mastery across text, systems, and SQL layers cleanly.',
          syntax: 'use v5.36;\n# eq vs == | // vs || | \\A...\\z | 3-arg open | ->@*',
          keyRules: ['Distinguish `//` (defined-or) from `||` (breaks on `0`/`"0"`).', 'Explain clearly why `eval { ...; 1 }` beats bare `if ($@)`.', 'Default all arrays/hashes across subroutine calls cleanly to References.'],
          commonMistakes: ['Saying Perl `sort @nums` sorts numerically (`sort` is lexical ASCII unless `{ $a <=> $b }`!).'],
          terminology: [{ term: 'Context-Sensitive Evaluation', definition: 'Perl’s defining trait where identical expressions (`@arr`, `localtime`, `/g`) return counts vs lists based on caller context.' }],
          code: 'use v5.36;\nsub perl_fact ($k) {\n  return "eq" if $k eq "str_cmp";\n  return "defined_or" if $k eq "keep_zero";\n  return "3_arg_open";\n}\nsay perl_fact("str_cmp") . " | " . perl_fact("keep_zero") . " | " . perl_fact("io");',
          expectedOutput: 'eq | defined_or | 3_arg_open',
          lineByLine: [{ line: 'return "eq" if $k eq "str_cmp";', explanation: 'Direct concise routing over Perl’s core interview pillars.' }],
          exercise: {
            title: 'Perl Pitfall Diagnostic Selector',
            question: 'Write `sub fix_for ($trap)` returning `"//"` for `"zero_default"`, `"\\\\A...\\\\z"` for `"newline_regex"`, `"3_arg_open"` for `"pipe_rce"`, and `"eq"` otherwise. Print results for `"zero_default"`, `"pipe_rce"`, `"str"` space-separated.',
            requirements: ['Use use v5.36; signature and eq checks cleanly'],
            starterCode: 'use v5.36;\nsub fix_for ($trap) {\n  # Return "//", "\\\\A...\\\\z", "3_arg_open", or "eq"\n  return "eq";\n}\nsay join(" ", map { fix_for($_) } ("zero_default", "pipe_rce", "str"));',
            hint: 'return "//" if $trap eq "zero_default";\nreturn "\\\\A...\\\\z" if $trap eq "newline_regex";\nreturn "3_arg_open" if $trap eq "pipe_rce";\nreturn "eq";',
            testCases: [{ input: '(none)', expectedOutput: '// 3_arg_open eq' }],
            solutionCode: 'use v5.36;\nsub fix_for ($trap) {\n  return "//" if $trap eq "zero_default";\n  return "\\\\A...\\\\z" if $trap eq "newline_regex";\n  return "3_arg_open" if $trap eq "pipe_rce";\n  return "eq";\n}\nsay join(" ", map { fix_for($_) } ("zero_default", "pipe_rce", "str"));',
            solutionExplanation: 'Maps top 3 classic Perl bugs directly to their exact modern idioms cleanly.'
          },
          mcqs: [
            { q: 'Why does `my $s = "abc\\n"; say ($s =~ /^[a-z]+$/ ? 1 : 0);` print `1`?', opts: ['Bug in perl', '`$` matches before trailing `\\n`—ALWAYS use `\\A` and `\\z`!', 'Regex ignores \\n', 'Need use strict'], ans: 1, exp: 'Only `\\A...\\z` matches absolute string boundaries.' },
            { q: 'What returns `sort (10, 2, 1)` in Perl when `{ $a <=> $b }` is omitted?', opts: ['(1, 2, 10)', '`(1, 10, 2)`! Bare `sort` compares strings lexicographically unless `{ $a <=> $b }` is supplied!', '(10, 2, 1)', 'Throws warning'], ans: 1, exp: 'Specify `{ $a <=> $b }` explicitly for numeric sorting!' },
            { q: 'Notice `$val = 0; $a = $val || 5; $b = $val // 5;`: what are `$a` and `$b`?', opts: ['0 and 0', '`$a = 5` (oops! 0 is falsy) and `$b = 0` (`//` checks definedness cleanly)!', '5 and 5', 'undef and 0'], ans: 1, exp: 'Defined-or `//` handles numeric/empty zero cleanly.' },
            { q: 'What happens if `split /,/, "a,b,,"` omits the 3rd limit `-1`?', opts: ['Returns 4 fields', 'Drops trailing empty fields returning only `("a", "b")`—pass `-1` (`split /,/, $s, -1`) for fixed-column CSVs!', 'Crash', 'Adds spaces'], ans: 1, exp: 'Negative 3rd argument preserves trailing empty CSV cells.' },
            { q: 'Why use `use v5.36;` in new Perl modules cleanly?', opts: ['Faster disk IO', 'Automatically enables `strict`, `warnings`, `say`, and checked subroutine `signatures` cleanly!', 'Uses threads', 'Replaces CPAN'], ans: 1, exp: 'Zero boilerplate modern safety cleanly enabled at line 1.' }
          ]
        },
        {
          id: 'perl-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Expense Aggregator (`//=` + `sort keys` + `sprintf`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['Hash += safe integer aggregation', 'Deterministic sort keys %totals', 'Integer cents currency safety (int($v/100))', 'Zero-padded sprintf("$%d.%02d")'],
          shortSummary: 'Build a floating-point-free Expense Reporter aggregating integer cents in a Perl hash, sorting keys deterministically, and emitting exact `$X.YY` summaries with `sprintf`.',
          whyImportant: 'Demonstrates clean Perl hash accumulation (`$tot{$k} = ($tot{$k} // 0) + $c`), deterministic `sort keys`, and exact `int()` + `sprintf` formatting.',
          realWorldUse: 'CLI expense summaries, TSV/CSV billing reports, and sysadmin log aggregators.',
          explanation: [
            'Accumulate integer cents safely using `$tot{$k} //= 0; $tot{$k} += $cents;` (zero `uninitialized value` warnings!).',
            'Iterate `sort keys %tot` so output stays deterministic regardless of Perl’s randomized hash seed, formatting `$c` with `sprintf("%s=$%d.%02d", $k, int($c / 100), $c % 100)`.'
          ],
          howItWorks: 'Remember Perl `/` produces float (`405 / 100 == 4.05`), so wrap quotient explicitly inside **`int($c / 100)`** (`use integer;` or `int()`)!',
          syntax: 'say sprintf("%s=$%d.%02d", $k, int($v / 100), $v % 100);',
          keyRules: ['Keep amounts in integer cents and use `int($v / 100)` cleanly.', 'Initialize missing keys cleanly via `//=` before `+=` or accept under `warnings`.', 'Always sort `keys %hash` before printing or comparing CLI reports.'],
          commonMistakes: ['Computing `$v / 100` without `int(...)` inside `sprintf("%d", ...)` or relying on unordered `keys %tot`!'],
          terminology: [{ term: 'int($c / 100)', definition: 'Explicit integer quotient truncation pairing cleanly with `$c % 100` exact cents modulo.' }],
          code: 'use v5.36;\nmy @rows = (["api", 405], ["dev", 1505], ["dev", 495]);\nmy %tot;\nfor my $r (@rows) {\n  $tot{$r->[0]} //= 0;\n  $tot{$r->[0]} += $r->[1];\n}\nfor my $k (sort keys %tot) {\n  my $v = $tot{$k};\n  say sprintf("%s=$%d.%02d", $k, int($v / 100), $v % 100);\n}',
          expectedOutput: 'api=$4.05\ndev=$20.00',
          lineByLine: [{ line: '$tot{$r->[0]} //= 0; $tot{$r->[0]} += $r->[1];', explanation: 'Avoids any uninitialized-warning noise cleanly while summing exact cents.' }],
          exercise: {
            title: 'Single-Line Sorted Expense Formatter',
            question: 'Aggregate `my @rows = (["b", 50], ["a", 125], ["b", 75]);` into `%tot`, sort keys, map `sprintf("%s:$%d.%02d", $k, int($tot{$k} / 100), $tot{$k} % 100)`, join with `,`, and print `"a:$1.25,b:$1.25"`.',
            requirements: ['Use ArrayRefs, sort keys %tot, int(), and %02d sprintf'],
            starterCode: 'use v5.36;\nmy @rows = (["b", 50], ["a", 125], ["b", 75]);\nmy %tot;\n# Sum into %tot, sort keys, format CSV\n',
            hint: '$tot{$_->[0]} //= 0, $tot{$_->[0]} += $_->[1] for @rows;\nsay join(",", map { my $v = $tot{$_}; sprintf("%s:$%d.%02d", $_, int($v / 100), $v % 100) } sort keys %tot);',
            testCases: [{ input: '(none)', expectedOutput: 'a:$1.25,b:$1.25' }],
            solutionCode: 'use v5.36;\nmy @rows = (["b", 50], ["a", 125], ["b", 75]);\nmy %tot;\nfor my $r (@rows) { $tot{$r->[0]} //= 0; $tot{$r->[0]} += $r->[1]; }\nsay join(",", map { my $v = $tot{$_}; sprintf("%s:$%d.%02d", $_, int($v / 100), $v % 100) } sort keys %tot);',
            solutionExplanation: 'Deterministic sorting + integer cents keeps reporting rock solid under Perl warnings.'
          },
          mcqs: [
            { q: 'Why pre-initialize `$tot{$k} //= 0;` (actually Perl `+=` handles `undef` silently yet explicit `//=` documents intent cleanly) AND sort `keys %tot`?', opts: ['Faster hash', 'Sorting keys defeats Perl’s randomized per-process hash order making outputs 100% deterministic!', 'Prevents overflow', 'Strict requires //='], ans: 1, exp: 'Never test raw unsorted `keys %h` outputs.' },
            { q: 'Why wrap `$v / 100` cleanly in `int($v / 100)` rather than floating division alone?', opts: ['No modulo exists', 'Pairs cleanly with exact integer remainder `$v % 100` so `$4.05` never prints decimal artifacts!', 'Faster sprintf', 'Strict fails float'], ans: 1, exp: 'Exact `%d.%02d` formatting prevents `.5` missing zero bugs cleanly.' },
            { q: 'Notice Perl’s `sprintf("$%d.%02d", ...)` inside double quotes `"..."`: why didn’t `$%` try interpolating a `$` variable?!', opts: ['Special sprintf magic', 'In Perl strings, `$%` followed by `d` isn’t a variable (`$%` alone is legacy format var—safe yet single quotes `\'$%d.%02d\'` make literal intent crystal clear!)', 'Needs $$', 'Strict blocks it'], ans: 1, exp: 'Wait: use **single quotes** `\'$%d.%02d\'` cleanly in Perl format strings so `$` never accidentally interpolates a special punctuation variable like `$/` or `$.`!!' },
            { q: 'CRITICAL CATCH ABOVE: in `sprintf("$%d", ...)` what if the format string used `$.` (`"$."`)?! `$.` IS Perl’s special current line-number variable—so ALWAYS write format templates in single quotes `\'$%d.%02d\'`!', opts: ['True!', 'Yes! Single quotes `\'$%d.%02d\'` completely prevent `$` or `@` inside format strings from accidentally interpolating!', 'Not needed', 'Single quotes fail sprintf'], ans: 1, exp: 'Great defensive Perl habit: single-quote `sprintf` format strings!' },
            { q: 'Why prefer `["api", 405]` ArrayRef pairs over pushing flat pairs into `@rows` cleanly here?', opts: ['Faster memory', 'Every entry is an unambiguous 2-tuple reference cleanly destructured by `$_->[0]` / `$_->[1]`!', 'No flattening bug', 'Both A and C!'], ans: 3, exp: 'ArrayRefs keep grouped records cleanly structured cleanly.' }
          ]
        },
        {
          id: 'perl-project-intermediate',
          title: 'Project 2 (Intermediate): Hash-Table Workflow Order State Machine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Immutable shallow HashRef state clones', 'Table-driven + guarded state transition step($st, $ev)', 'Blocking out-of-order Draft -> Ship transitions cleanly', 'Zero-side-effect pure transition tests'],
          shortSummary: 'Build a clean pure Order State Machine in Perl combining immutable shallow HashRef clones (`{ $s->%* }`) with guarded transition handlers.',
          whyImportant: 'Replaces scattered mutable `$order->{status} = ...` edits across files with one central, verifiable transition reducer.',
          realWorldUse: 'Workflow daemons, ticket escalation tools, and API entity lifecycles.',
          explanation: [
            'Represent state immutably as `{ tag => "draft", amt => 0 }`. Transition `step($s, $ev)` checks `"$s->{tag}:$ev->{type}"` returning fresh `{ tag => "paid", amt => $ev->{amt} }` only when guards pass (`$ev->{amt} > 0`)!',
            'Return unchanged `$s` cleanly whenever an illegal jump (`draft:ship`) is dispatched.'
          ],
          howItWorks: 'Pure HashRef transitions compose cleanly inside `eval` transactions or audit event logs.',
          syntax: 'return { tag => "paid", amt => $ev->{amt} } if $s->{tag} eq "draft" && $ev->{type} eq "pay" && $ev->{amt} > 0;',
          keyRules: ['Clone state HashRefs (`{ $s->%*, tag => "shipped" }`) cleanly instead of mutating shared state in place.', 'Enforce positive numeric guards inside transitions cleanly.', 'Test invalid edge transitions alongside happy flows.'],
          commonMistakes: ['Mutating `$s->{tag} = "shipped"` in place corrupting historical audit references pointing to `$s`!'],
          terminology: [{ term: 'Immutable HashRef Transition', definition: 'Returning `{ $s->%*, field => val }` clones so caller history snapshots stay unmodified.' }],
          code: 'use v5.36;\nsub step ($s, $e) {\n  if ($s->{t} eq "draft" && $e->{t} eq "pay" && ($e->{a} // 0) > 0) {\n    return { t => "paid", a => $e->{a} };\n  }\n  if ($s->{t} eq "paid" && $e->{t} eq "ship") {\n    return { $s->%*, t => "shipped", c => $e->{c} };\n  }\n  return $s;\n}\nmy $a = step(step({ t => "draft", a => 0 }, { t => "pay", a => 500 }), { t => "ship", c => "T9" });\nmy $b = step({ t => "draft", a => 0 }, { t => "ship", c => "X" });\nsay "$a->{t}:$a->{c} $b->{t}";',
          expectedOutput: 'shipped:T9 draft',
          lineByLine: [{ line: 'return { $s->%*, t => "shipped", c => $e->{c} };', explanation: 'Preserves `amt` from previous state while producing a fresh HashRef cleanly!' }],
          exercise: {
            title: 'Guarded Order Cancel State Reducer',
            question: 'Write `sub red ($s, $e)` handling `draft + pay(a > 0) -> paid(a)` and `draft + cancel -> cancelled` (forbid cancelling `paid`!). Print `"$r1->{t} $r2->{t}"` for `draft->cancel` and `paid(90)->cancel` -> `"cancelled paid"`.',
            requirements: ['Use immutable HashRef clones { $s->%*, ... } and positive pay guard'],
            starterCode: 'use v5.36;\nsub red ($s, $e) {\n  # Handle draft+pay(a>0)->paid, draft+cancel->cancelled, else $s\n  return $s;\n}\nmy $r1 = red({ t => "draft", a => 0 }, { t => "cancel" });\nmy $r2 = red({ t => "paid", a => 90 }, { t => "cancel" });\nsay "$r1->{t} $r2->{t}";',
            hint: 'return { t => "paid", a => $e->{a} } if $s->{t} eq "draft" && $e->{t} eq "pay" && ($e->{a} // 0) > 0;\nreturn { $s->%*, t => "cancelled" } if $s->{t} eq "draft" && $e->{t} eq "cancel";\nreturn $s;',
            testCases: [{ input: '(none)', expectedOutput: 'cancelled paid' }],
            solutionCode: 'use v5.36;\nsub red ($s, $e) {\n  return { t => "paid", a => $e->{a} } if $s->{t} eq "draft" && $e->{t} eq "pay" && ($e->{a} // 0) > 0;\n  return { $s->%*, t => "cancelled" } if $s->{t} eq "draft" && $e->{t} eq "cancel";\n  return $s;\n}\nmy $r1 = red({ t => "draft", a => 0 }, { t => "cancel" });\nmy $r2 = red({ t => "paid", a => 90 }, { t => "cancel" });\nsay "$r1->{t} $r2->{t}";',
            solutionExplanation: 'Centralized transition rules keep billing/cancellation invariants unbreakable cleanly.'
          },
          mcqs: [
            { q: 'Why write `return { $s->%*, t => "shipped" };` instead of mutating `$s->{t} = "shipped"` in place?', opts: ['Slower RAM', 'Keeps prior state snapshot `$s` untouched cleanly for undo, auditing, or retries!', 'Required by strict', 'Drops old keys'], ans: 1, exp: 'Shallow HashRef spread updates are concise and race-free.' },
            { q: 'Notice `($e->{a} // 0) > 0`: why wrap `$e->{a}` in `// 0` before `> 0`?', opts: ['No reason', 'Prevents Perl `"Use of uninitialized value in >"` warnings cleanly if `$e->{a}` is `undef`!', 'Required by JSON', 'Converts float'], ans: 1, exp: 'Always guard optional numeric hash keys cleanly with `// 0` under `use warnings`.' },
            { q: 'Why forbid `draft -> shipped` inside `red(...)` unconditionally regardless of frontend checks?', opts: ['No JS', 'Network retries, API scripts, or stale webhooks can dispatch out-of-order events straight to backend workers!', 'Saves 2 lines', 'Hash limitation'], ans: 1, exp: 'Backend domain reducers are the ultimate source of truth.' },
            { q: 'Notice testing `step($paid, $cancel)`: what fast zero-dep assertion checks HashRef equality in core Perl `Test2::V0`?', opts: ['==', '`is($got, $want, "blocks paid cancel")` (deep HashRef structural comparison in `Test2::V0`)!', 'eq', 'cmp'], ans: 1, exp: '`eq`/`==` on plain HashRefs checks stringified address (`HASH(0x...)`)—use `is` / `is_deeply`!' },
            { q: 'Wait—what happens if you accidentally compare two HashRefs with `$hashA == $hashB` vs `is_deeply`?', opts: ['Compares keys', 'Compares numeric memory addresses (`false` for equal content distinct hashes!)—always inspect fields or `Test2::V0::is`!', 'Compiles error', 'Sorts keys'], ans: 1, exp: 'Don’t confuse reference address comparison with structural equality cleanly!' }
          ]
        },
        {
          id: 'perl-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window API Rate Limiter (OO Blessed Class + Time Inject)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Blessed RateLimiter class encapsulating %hits', 'Grep-based sliding timestamp eviction', 'Injectable now_ms parameter eliminating sleep tests', 'HTTP 200 / 429 + stale bucket cleanup'],
          shortSummary: 'Build an object-oriented sliding-window `RateLimiter` in clean modern Perl (`use v5.36`), pruning expired timestamps via `grep`, testing boundaries deterministically, and handling empty-bucket cleanup.',
          whyImportant: 'Unifies Perl’s `bless` classes, HashRef of ArrayRefs (`$self->{hits}{$key}`), `grep` pruning, and clean HTTP 200/429 throttling logic.',
          realWorldUse: 'Mojolicious/Plack API rate-limiting middleware, webhook throttling, and Redis-swappable quota adapters.',
          explanation: [
            'Store per-client hit lists inside `$self->{hits}{$key} //= []`. On `allow($k, $now_ms)`, keep active timestamps cleanly via `my @kept = grep { ($now_ms - $_) < $self->{win} } $hits->@*;`!',
            'Check `@kept >= $self->{max}` BEFORE pushing `$now_ms` so rejected requests never pollute admitted quotas, and delete idle keys when `@kept == 0`.'
          ],
          howItWorks: 'In multi-worker Hypnotoad/Starman HTTP clusters (`fork()` workers don’t share local RAM!), back the exact same class API cleanly with Redis.',
          syntax: 'my @kept = grep { ($now - $_) < $self->{win} } ($self->{hits}{$k} // [])->@*;',
          keyRules: ['Prune stale hits BEFORE checking quota capacity.', 'Push `$now_ms` ONLY when admitted (never count 429 retries against active quota!).', 'Delete empty buckets or back with Redis across forked workers in production.'],
          commonMistakes: ['Assuming `fork()` workers in Hypnotoad/Starman share `$self->{hits}` in RAM (separate processes have isolated memory—use Redis across workers!!).'],
          terminology: [{ term: 'Fork-Isolated Memory Trap', definition: 'In multi-process Perl (`fork()`) servers, per-process hashes cannot coordinate global rate limits—share quota state in Redis/Memcached.' }],
          code: 'use v5.36;\npackage RateLimiter {\n  sub new ($cls, %a) { bless { max => $a{max}, win => $a{win}, hits => {} }, $cls }\n  sub allow ($s, $k, $now) {\n    my @kept = grep { ($now - $_) < $s->{win} } ($s->{hits}{$k} // [])->@*;\n    if (@kept >= $s->{max}) { $s->{hits}{$k} = \\@kept; return 0; }\n    push @kept, $now; $s->{hits}{$k} = \\@kept;\n    return 1;\n  }\n}\nmy $l = RateLimiter->new(max => 2, win => 1000);\nsay join(" ", map { $l->allow("u1", $_) } (100, 200, 300, 1200));',
          expectedOutput: '1 1 0 1',
          lineByLine: [{ line: 'grep { ($now - $_) < $s->{win} }', explanation: 'Retains only active window timestamps without mutating array offsets!' }],
          exercise: {
            title: 'HTTP `200`/`429` Quota Limiter Class',
            question: 'Write `package Quota` method `check ($s, $k, $now)` returning `429` if `@kept >= $s->{max}` else admitting `$now` and returning `200`. Evaluate `(max => 2, win => 500)` on `"a"` at `(0, 100, 200, 600)` printing `"200 200 429 200"`.',
            requirements: ['Use blessed package Quota returning 200 and 429 cleanly'],
            starterCode: 'use v5.36;\npackage Quota {\n  sub new ($cls, %a) { bless { max => $a{max}, win => $a{win}, hits => {} }, $cls }\n  sub check ($s, $k, $now) {\n    # Filter active timestamps; return 429 or push & return 200\n    return 200;\n  }\n}\nmy $q = Quota->new(max => 2, win => 500);\nsay join(" ", map { $q->check("a", $_) } (0, 100, 200, 600));',
            hint: 'my @kept = grep { ($now - $_) < $s->{win} } ($s->{hits}{$k} // [])->@*;\nif (@kept >= $s->{max}) { $s->{hits}{$k} = \\@kept; return 429; }\npush @kept, $now; $s->{hits}{$k} = \\@kept; return 200;',
            testCases: [{ input: '(none)', expectedOutput: '200 200 429 200' }],
            solutionCode: 'use v5.36;\npackage Quota {\n  sub new ($cls, %a) { bless { max => $a{max}, win => $a{win}, hits => {} }, $cls }\n  sub check ($s, $k, $now) {\n    my @kept = grep { ($now - $_) < $s->{win} } ($s->{hits}{$k} // [])->@*;\n    if (@kept >= $s->{max}) { $s->{hits}{$k} = \\@kept; return 429; }\n    push @kept, $now; $s->{hits}{$k} = \\@kept;\n    return 200;\n  }\n}\nmy $q = Quota->new(max => 2, win => 500);\nsay join(" ", map { $q->check("a", $_) } (0, 100, 200, 600));',
            solutionExplanation: 'Clean sliding-window pruning with scalar-context `@kept >= $s->{max}` length comparison!'
          },
          mcqs: [
            { q: 'Why does an in-memory `%hits` `RateLimiter` work cleanly in single-process tests yet fail to block bursts cleanly across 8 `Starman`/`Hypnotoad` `fork()` workers?', opts: ['Perl hashes corrupt', 'Forked OS worker processes have SEPARATE private heap RAM—use shared Redis across processes!', 'AutoCommit fails', 'Perl clears refs'], ans: 1, exp: 'Redis sorted sets (`ZREMRANGEBYSCORE` + `ZCARD` + `ZADD`) synchronize cleanly across forked workers.' },
            { q: 'Notice `$s->{hits}{$k} // []`: why append `->@*` safely after parenthesizing `($s->{hits}{$k} // [])->@*`?', opts: ['Syntax candy', 'Dereferences cleanly to `()` even when `$k` has NEVER been seen yet without autovivifying/failing on `undef`!', 'Compresses array', 'Locks mutex'], ans: 1, exp: 'Defined-or `// []` guarantees safe array dereferencing on cold keys.' },
            { q: 'What happens if `Time::HiRes::time` returns float seconds (`1700.123`) vs integer `now_ms` passed in tests?', opts: ['No difference', 'Multiply `int(Time::HiRes::time * 1000)` in production adapters while passing exact `int` milliseconds in deterministic tests!', 'Floats forbidden', 'Throws warning'], ans: 1, exp: 'Integer milliseconds prevent float boundary jitter on edge comparisons (`now - t < win`).' },
            { q: 'Notice `@kept >= $s->{max}` in `check`: why didn’t we call `scalar(@kept)` explicitly before `>=`?', opts: ['Typo', '`>=` is a numeric operator forcing **scalar context** on `@kept` automatically (`@kept` evaluates to its element count)!', 'Array compare', 'Needs List::Util'], ans: 1, exp: 'Understanding scalar context keeps Perl remarkably expressive.' },
            { q: 'Why store ONLY timestamps inside `@kept` without storing full request headers per hit?', opts: ['UTF-8 limit', 'Minimizes memory per client (`~32 bytes/hit`) cleanly while supporting arbitrary window eviction!', 'Strings crash grep', 'Redis limit'], ans: 1, exp: 'Compact metadata handles high concurrency smoothly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'perl-proj-budget',
      title: 'Cents-Exact Perl Expense Reporter',
      difficulty: 'Beginner',
      overview: 'Aggregate expenses cleanly in integer cents inside a Perl hash with deterministic `sort keys` and exact `sprintf` formatting.',
      objectives: ['Use strict v5.36 HashRef tuple accumulation', 'Avoid randomized hash output via sort keys %tot'],
      requiredConcepts: ['//=', 'sort keys %tot', 'int($v/100)', 'Single-quoted sprintf'],
      steps: [
        'Parse line-item ArrayRefs holding integer cents.',
        'Aggregate per category safely using `$tot{$k} //= 0; $tot{$k} += $c;`.',
        'Sort keys explicitly and emit exact `$X.YY` currency rows.'
      ],
      sourceCode: 'use v5.36;\nmy @r = (["api", 405], ["dev", 1505], ["dev", 495]);\nmy %t; $t{$_->[0]} //= 0, $t{$_->[0]} += $_->[1] for @r;\nsay sprintf(\'%s=$%d.%02d\', $_, int($t{$_} / 100), $t{$_} % 100) for sort keys %t;',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Eliminates rounding bugs and random HashDoS ordering in crisp modern Perl.',
      extensions: ['Read CSV streams cleanly via 3-arg `open my $fh, "<:encoding(UTF-8)"`.', 'Emit canonical JSON via `JSON::PP->new->canonical->encode`.'],
      languageLabel: 'Perl'
    },
    {
      id: 'perl-proj-fsm',
      title: 'Immutable HashRef Order Workflow',
      difficulty: 'Intermediate',
      overview: 'Model an order state machine (`draft -> paid -> shipped`) using pure immutable HashRef `{ $s->%*, ... }` transitions and guards.',
      objectives: ['Enforce transition guards centrally', 'Return fresh immutable state snapshots per step'],
      requiredConcepts: ['Postfix deref $s->%*', 'Guarded eq/numeric checks', 'Pure reducer', 'No in-place mutation'],
      steps: [
        'Model order state as immutable `{ t => "draft", a => 0 }` HashRef.',
        'Implement pure `step($s, $e)` verifying positive payment and valid transitions.',
        'Assert happy chains and blocked direct jumps deterministically.'
      ],
      sourceCode: 'use v5.36;\nsub step ($s, $e) {\n  return { t => "paid", a => $e->{a} } if $s->{t} eq "draft" && $e->{t} eq "pay" && ($e->{a} // 0) > 0;\n  return { $s->%*, t => "shipped", c => $e->{c} } if $s->{t} eq "paid" && $e->{t} eq "ship";\n  return $s;\n}\nmy $a = step(step({ t => "draft", a => 0 }, { t => "pay", a => 500 }), { t => "ship", c => "T9" });\nmy $b = step({ t => "draft", a => 0 }, { t => "ship", c => "X" });\nsay "$a->{t}:$a->{c} $b->{t}";',
      expectedResult: 'shipped:T9 draft',
      explanation: 'Pure state modeling ready directly for Mojolicious/worker pipelines.',
      extensions: ['Log audit transitions cleanly to SQLite via `DBI` transaction.', 'Expose HTTP status adapter cleanly.'],
      languageLabel: 'Perl'
    },
    {
      id: 'perl-proj-limiter',
      title: 'OO Sliding-Window API Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Engineer a blessed `RateLimiter` class tracking active sliding timestamps via `grep`, injectable millisecond clocks, and HTTP 200/429 responses.',
      objectives: ['Filter active window timestamps safely via grep', 'Keep quota state isolated per key without recording blocked hits'],
      requiredConcepts: ['bless OO package', 'grep timestamp pruning', '($r // [])->@*', 'Time injection'],
      steps: [
        'Maintain active hit ArrayRefs keyed by client ID.',
        'Prune hits older than `win` before checking `max` capacity.',
        'Back cleanly with Redis when scaled across forked Perl HTTP workers.'
      ],
      sourceCode: 'use v5.36;\npackage L {\n  sub new ($c, %a) { bless { m => $a{m}, w => $a{w}, h => {} }, $c }\n  sub ok ($s, $k, $n) { my @ks = grep { ($n - $_) < $s->{w} } ($s->{h}{$k} // [])->@*; return 0 if @ks >= $s->{m}; push @ks, $n; $s->{h}{$k} = \\@ks; 1 }\n}\nmy $l = L->new(m => 2, w => 1000);\nsay join(" ", map { $l->ok("u", $_) } (100, 200, 300, 1200));',
      expectedResult: '1 1 0 1',
      explanation: 'Clean throttling core ready for Plack/Mojolicious API guards.',
      extensions: ['Swap local HashRef storage cleanly for Redis sorted sets across `fork()` workers.', 'Return HTTP 429 JSON error + `Retry-After`.'],
      languageLabel: 'Perl'
    }
  ]
};
