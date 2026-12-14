import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2RubyCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Ruby', 'simulated', [
    {
      id: 'rb-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Modern Ruby 3.3+ object philosophy, frozen_string_literal, variables/Symbols/constants, types & strict nil/truthiness rules, I/O, operators, Strings, conditionals & pattern matching, and loops.',
      topics: [
        {
          id: 'rb-hello',
          title: 'Introduction to Ruby 3.3+, Developer Happiness & YJIT',
          chapterTitle: 'Chapter 1: Ruby 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Everything is an Object in Ruby', 'Ruby 3.3 YJIT performance gains', 'Rails, Sinatra, Homebrew & Fastlane ecosystems', '# frozen_string_literal: true magic comment'],
          shortSummary: 'Ruby is an expressive, pure object-oriented dynamic language powering Rails APIs, Homebrew, Fastlane, and Stripe/Shopify systems with Ruby 3.3 YJIT speed.',
          whyImportant: 'Knowing everything—even integers (`42.times`) and `nil` (`nil.nil?`)—is an object unlocks Ruby’s unusually clean, composable standard library!',
          realWorldUse: 'Ruby on Rails monoliths (Shopify, GitHub, Basecamp), Fastlane iOS/Android CI scripts, and Rake build automation.',
          explanation: [
            'In Ruby, **everything is an object**: `5.abs`, `"abc".reverse`, and `nil.to_s` are real method calls.',
            'Add **`# frozen_string_literal: true`** at line 1 of Ruby files so string literals become immutable and shared, slashing GC heap allocations substantially!'
          ],
          howItWorks: 'MRI CRuby + YJIT compiles hot dynamic Ruby call sites into native machine code during server runs.',
          syntax: '# frozen_string_literal: true\nputs "Ruby #{RUBY_VERSION}"',
          keyRules: ['Start `.rb` source files with `# frozen_string_literal: true`.', 'Use `puts` (adds newline) vs `p` (inspect representation distinguishing `nil`, `""`, and `"42"` vs `42`!).', 'Treat EVERYTHING—numbers, classes, `true`, `nil`—as message-receiving objects.'],
          commonMistakes: ['Mutating a literal string with `<<` inside a `# frozen_string_literal: true` file (raises `FrozenError`)—use `+` or `String.new`.', 'Using `puts` instead of `p` when debugging `nil` vs empty string `""`!'],
          terminology: [
            { term: 'frozen_string_literal', definition: 'Top-of-file pragma making string literals immutable to cut memory allocations.' },
            { term: 'p vs puts', definition: '`puts` writes human-readable `.to_s`, whereas `p` prints `.inspect` revealing `nil` vs `""`.' }
          ],
          code: '# frozen_string_literal: true\nver = "3.3"\nputs "Ruby #{ver} alive!"',
          expectedOutput: 'Ruby 3.3 alive!',
          lineByLine: [{ line: 'puts "Ruby #{ver} alive!"', explanation: 'Evaluates interpolation inside double-quoted string and appends trailing newline cleanly.' }],
          exercise: {
            title: 'Frozen Literal Ruby Greeting',
            question: 'Write Ruby code declaring `lang = "Ruby"` and printing `"Hello Ruby 3"` using `#{} ` string interpolation cleanly.',
            requirements: ['Include # frozen_string_literal: true and #{lang} interpolation'],
            starterCode: '# frozen_string_literal: true\nlang = "Ruby"\n# Print Hello Ruby 3 using string interpolation\n',
            hint: 'puts "Hello #{lang} 3"',
            testCases: [{ input: '(none)', expectedOutput: 'Hello Ruby 3' }],
            solutionCode: '# frozen_string_literal: true\nlang = "Ruby"\nputs "Hello #{lang} 3"',
            solutionExplanation: 'Double quotes evaluate `#{...}` inline expressions cleanly.'
          },
          mcqs: [
            { q: 'Why add `# frozen_string_literal: true` at line 1 of production Ruby files?', opts: ['Enables Rails routes', 'Shares immutable string literals cleanly across calls instead of allocating a new `String` object every iteration!', 'Fixes syntax errors', 'Locks variables'], ans: 1, exp: 'Saves massive short-lived string heap churn cleanly.' },
            { q: 'Why does `puts nil` print an empty blank line while `p nil` prints `nil`?', opts: ['Bug', '`puts` calls `.to_s` (`nil.to_s == ""`), whereas `p` calls `.inspect` (`"nil"`) revealing type and quotes!', 'Crash', 'Only Rails'], ans: 1, exp: 'Prefer `p value` while inspecting ambiguous `nil`/`""`/numeric logs.' },
            { q: 'Wait—in Ruby, is `42` a primitive value bypassing object methods?', opts: ['Yes, scalar primitive', 'No! `42.even?` and `42.times { ... }` are real method calls cleanly on `Integer` objects!', 'Only in Rails', 'Only strings'], ans: 1, exp: 'Uniform message-passing means zero special-case utility wrappers.' },
            { q: 'What built-in Ruby 3.2+ JIT compiler boosts Shopify/Rails request speed without code edits?', opts: ['V8', 'YJIT (built directly into CRuby `--yjit`)', 'JVM', 'WASM'], ans: 1, exp: 'Enable `--yjit` in Ruby 3.3+ for instant production throughput gains.' },
            { q: 'In Ruby, which two values are the ONLY falsy values across `if` / `unless` conditions?', opts: ['0 and nil', '`false` and `nil` ONLY (zero `0`, `""`, and `[]` are ALL truthy!)', '"" and false', '[] and 0'], ans: 1, exp: 'Huge Ruby gotcha: `0` and `""` evaluate **truthy** cleanly—never test length via `if str`!' }
          ]
        },
        {
          id: 'rb-bundler-rspec',
          title: 'Syntax, Bundler (`Gemfile.lock`), Interactive `irb` & RSpec Unit Testing',
          chapterTitle: 'Chapter 1: Ruby 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['snake_case variables vs CamelCase constants/classes', 'Gemfile & Gemfile.lock determinism', 'Implicit return of the last evaluated expression', 'RSpec describe/it/expect equality vs Minitest'],
          shortSummary: 'Use clean Ruby naming conventions (`snake_case` methods, `?` predicates, `!` mutators), deterministic `Gemfile.lock` bundles, and clear RSpec assertions.',
          whyImportant: 'Skipping `bundle exec` runs accidentally loaded wrong system gem versions while ignoring Ruby’s implicit last-expression returns hides cleaner idioms!',
          realWorldUse: 'Rails CI pipelines (`bundle exec rspec`), RuboCop style enforcement, and RubyGems libraries.',
          explanation: [
            'Methods end with **`?`** when returning booleans (`empty?`, `include?`) and **`!`** when mutating in-place (`sort!`, `upcase!`) or raising on failure (`save!`!).',
            'Prefix CLI commands with **`bundle exec`** (`bundle exec rspec`) so dependencies resolve strictly from `Gemfile.lock`, never mismatched global gems!'
          ],
          howItWorks: 'Ruby methods automatically return the value of their final evaluated expression without requiring `return` at the tail.',
          syntax: 'def even?(n)\n  n % 2 == 0\nend',
          keyRules: ['Always check `Gemfile.lock` into git for apps and run tools via `bundle exec ...`.', 'Write `?` suffixes only on predicate methods returning booleans.', 'Use `unless condition` cleanly ONLY when no `else` branch exists (never `unless ... else`!).'],
          commonMistakes: ['Writing `unless valid?; ...; else; ...; end` (confusing double-negative logic—use `if valid?` instead!).', 'Writing `.map { |x| return x * 2 }` using `return` inside a block causing immediate exit from the outer enclosing method!!'],
          terminology: [
            { term: 'Predicate (?) / Bang (!) Suffixes', definition: 'Idiomatic naming indicating boolean queries (`valid?`) vs in-place mutation or exception-raising (`save!`).' },
            { term: 'Implicit Return', definition: 'Final expression evaluated inside a method becomes its return value automatically cleanly.' }
          ],
          code: '# frozen_string_literal: true\ndef valid_port?(p)\n  p.is_a?(Integer) && p.between?(1, 65_535)\nend\nraise "Fail" unless valid_port?(443) && !valid_port?(0)\nputs "RSPEC_OK:443"',
          expectedOutput: 'RSPEC_OK:443',
          lineByLine: [{ line: 'p.between?(1, 65_535)', explanation: 'Readable stdlib predicate with underscore digit separators returning implicit boolean cleanly.' }],
          exercise: {
            title: 'Ruby Predicate `?` & Implicit Return Verifier',
            question: 'Define predicate `adult?(age)` using implicit return checking `age >= 18`, verify `!adult?(17) && adult?(21)` (raising if false), and print `"OK:true"`.',
            requirements: ['Use ? suffix and implicit return without explicit return keyword'],
            starterCode: '# frozen_string_literal: true\n# Define adult?(age) with implicit return\nraise "Bad" unless !adult?(17) && adult?(21)\nputs "OK:#{adult?(21)}"',
            hint: 'def adult?(age)\n  age >= 18\nend',
            testCases: [{ input: '(none)', expectedOutput: 'OK:true' }],
            solutionCode: '# frozen_string_literal: true\ndef adult?(age)\n  age >= 18\nend\nraise "Bad" unless !adult?(17) && adult?(21)\nputs "OK:#{adult?(21)}"',
            solutionExplanation: 'Clean Ruby predicate `adult?` evaluates `age >= 18` implicitly.'
          },
          mcqs: [
            { q: 'What bug hits `def find_first(xs); xs.each { |x| return x if x > 5 }; end` vs `.map { |x| return x * 2 }`?', opts: ['No issue', '`return` inside a Ruby block/proc exits the ENTIRE enclosing `def` method immediately on element 1 instead of yielding cleanly from the block (use `next` instead)!', 'Syntax error', 'Slows loop'], ans: 1, exp: 'Use implicit block value or `next value` inside `.map`/`.each` blocks!' },
            { q: 'Why run `bundle exec rspec` instead of bare `rspec` in CI?', opts: ['Downloads gems', 'Locks execution strictly to exact gem versions recorded in `Gemfile.lock` rather than newer incompatible global gems!', 'Formats code', 'Enables YJIT'], ans: 1, exp: '`bundle exec` guarantees identical gem graphs across dev and CI.' },
            { q: 'What convention distinguishes `arr.sort` from `arr.sort!` in Ruby?', opts: ['Sorts reversed', '`sort` returns a new sorted copy leaving `arr` untouched, whereas `sort!` mutates `arr` in-place (or signals a dangerous/raising variant like ActiveRecord `save!`)!', 'Thread-safe sort', 'Lazy sort'], ans: 1, exp: '`!` alerts readers cleanly to mutation or exception-raising side effects.' },
            { q: 'Why forbid `unless condition ... else ... end` in Ruby style guides (`RuboCop`)?', opts: ['Syntax error', 'Double-negation mentally flips the `else` branch—positive `if condition ... else ... end` is far clearer!', 'Slower bytecode', 'Rails deprecated'], ans: 1, exp: 'Reserve `unless` strictly for single-branch early guards (`return if/unless`).' },
            { q: 'Are underscores allowed inside large Ruby integer literals like `1_000_000`?', opts: ['Only floats', 'Yes, ignored cleanly by parser for effortless human readability', 'Syntax error', 'Converts to String'], ans: 1, exp: 'Write `65_535` or `1_000_000` freely for clarity.' }
          ]
        },
        {
          id: 'rb-vars-symbols-constants',
          title: 'Variables, Symbols (`:key`) vs Strings, Constants & Lexical Scope',
          chapterTitle: 'Chapter 1: Ruby 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Local (x), instance (@x), class (@@x), global ($x)', 'Constants (UPPER_CASE) + .freeze trap', 'Interned immutable :symbols vs heap Strings', 'Parallel destructuring assignment (a, b = b, a)'],
          shortSummary: 'Distinguish local, instance (`@x`), and constant scopes, intern repeated Hash keys cleanly as immutable `:symbol`s, and swap variables via parallel assignment.',
          whyImportant: 'Notice Ruby’s quirky `"mutable"` Constants: `ROLES = ["admin"]` warns if reassigned, YET **`ROLES << "hack"` mutates the array silently** unless frozen with **`.freeze`**!!',
          realWorldUse: 'Hash option keys (`status: :active`), frozen config constants (`ALLOWED = %w[read write].freeze`), and clean parallel unpacking.',
          explanation: [
            '**`:symbol`s** are lightweight interned identifiers (`:pending.object_id == :pending.object_id` always!) making Hash keys fast and bug-free compared to allocating mutable string keys repeatedly.',
            'Ruby Constants start with an uppercase letter (`MAX = 10`)—reassignment triggers a warning (not an error!), AND collection constants MUST be explicitly `.freeze`n.'
          ],
          howItWorks: '`a, b = 10, 20; a, b = b, a` swaps two values cleanly without a temporary variable.',
          syntax: 'ROLES = %w[admin viewer].freeze\ncfg = { env: :prod, retries: 3 }',
          keyRules: ['Freeze array/hash constants explicitly (`TYPES = %i[a b].freeze`).', 'Use `:symbols` for internal enum/hash keys and `String` for external user text.', 'Avoid `$global` and `@@class_vars` (shared unexpectedly across subclasses!)—use class instance vars `@x` instead.'],
          commonMistakes: ['Putting mutable arrays `OPTS = ["a", "b"]` into constants without `.freeze` allowing silent mutation bugs.', 'Mixing string `"id"` keys with symbol `:id` keys in the exact same Ruby Hash (`h[:id]` returns `nil` for `{"id" => 1}`!).'],
          terminology: [
            { term: 'Symbol (:name)', definition: 'Unique immutable interned identifier ideal for hash keys, method names, and status codes.' },
            { term: 'Symbol vs String Hash Key', definition: 'In Ruby `{"a" => 1}[:a]` is ALWAYS `nil` unless normalized (`Hash#transform_keys` / Rails `HashWithIndifferentAccess`).' }
          ],
          code: '# frozen_string_literal: true\nALLOWED = %i[read write].freeze\ncfg = { mode: :fast, workers: 4 }\na, b = 1, 2; a, b = b, a\nputs "#{cfg[:mode]} #{a}-#{b} #{ALLOWED.include?(:read)}"',
          expectedOutput: 'fast 2-1 true',
          lineByLine: [{ line: 'ALLOWED = %i[read write].freeze', explanation: '`%i[...]` creates an immutable Symbol array preventing accidental mutation.' }],
          exercise: {
            title: 'Symbol Config Lookup & Parallel Swap',
            question: 'Create `cfg = { host: "api", port: 8080 }`, unpack `first, second = 10, 20` then swap them `first, second = second, first`, and print `"#{cfg[:host]}:#{first}-#{second}"` -> `"api:20-10"`.',
            requirements: ['Use Symbol hash key lookup and parallel swap'],
            starterCode: '# frozen_string_literal: true\ncfg = { host: "api", port: 8080 }\nfirst, second = 10, 20\n# Swap first & second via parallel assignment\nputs "#{cfg[:host]}:#{first}-#{second}"',
            hint: 'first, second = second, first',
            testCases: [{ input: '(none)', expectedOutput: 'api:20-10' }],
            solutionCode: '# frozen_string_literal: true\ncfg = { host: "api", port: 8080 }\nfirst, second = 10, 20\nfirst, second = second, first\nputs "#{cfg[:host]}:#{first}-#{second}"',
            solutionExplanation: 'Parallel assignment evaluates the right-hand tuple first before binding left-hand locals cleanly.'
          },
          mcqs: [
            { q: 'Why does `{ "role" => "admin" }[:role]` return `nil` in plain Ruby?', opts: ['Typo', 'String `"role"` and Symbol `:role` are totally distinct object types with different hash identities!', 'Hash empty', 'Case sensitivity'], ans: 1, exp: 'Use consistent `:symbol` keys internally or `.transform_keys(&:to_sym)` on parsed JSON.' },
            { q: 'What happens if you run `LIST = [1, 2]; LIST << 3` in Ruby?', opts: ['FrozenError', 'Succeeds silently with ZERO warning unless `.freeze` was called on `[1, 2]`!', 'Warning', 'Creates copy'], ans: 1, exp: 'Constant binding protects reassignment only, NOT mutating the referenced array—always `.freeze`!' },
            { q: 'Why avoid `@@shared_count` class variables in Ruby inheritance hierarchies?', opts: ['Syntax error', '`@@` variables share ONE slot across BOTH parent AND all child subclasses (modifying child silently mutates parent)!', 'Thread panic', 'Global leaks'], ans: 1, exp: 'Prefer class-level instance variables `@x` with `class << self` accessors cleanly.' },
            { q: 'What shorthand literal creates an array of Symbols `%i[ok err]` without commas or colons?', opts: ['%w[ok err]', '`%i[ok err]` (`%w[...]` builds Strings; `%i[...]` builds Symbols!)', '%s[ok err]', '%a[ok err]'], ans: 1, exp: '`%w` = words (Strings); `%i` = interned Symbols cleanly.' },
            { q: 'Compare memory/identity of `:ok.object_id == :ok.object_id` vs `"ok".object_id == "ok".object_id` (without frozen_string_literal):', opts: ['Both identical', 'Symbols ALWAYS share one exact `object_id`, whereas unfrozen strings allocate separate objects each evaluation!', 'Both allocate new', 'Only Rails shares'], ans: 1, exp: 'Interned symbols optimize hash lookups and keyword tags cleanly.' }
          ]
        },
        {
          id: 'rb-types-casting-truthiness',
          title: 'Data Types, Truthiness (`0` & `""` Trap!), Safe Type Casting & `===`',
          chapterTitle: 'Chapter 1: Ruby 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Integer arbitrary-precision bignums, Float, Rational/BigDecimal', 'Why 0, "", [] are ALL truthy in Ruby!', 'Integer("12abc") strict raise vs "12abc".to_i silent 12!', 'Case equality === vs == vs eql?'],
          shortSummary: 'Avoid classic Python/JS bugs where `0` or `""` evaluate truthy in Ruby, prefer strict `Integer(s)` parsing over silent `.to_i`, and use exact `Rational`/`BigDecimal` for money.',
          whyImportant: 'Classic Ruby bug: **`"abc".to_i`** silently returns **`0`** instead of failing validation!! Call **`Integer(str)`** cleanly whenever invalid input should raise `ArgumentError`!',
          realWorldUse: 'Safe CLI flag parsing (`Integer(arg, exception: false)`), exact e-commerce cent/BigDecimal pricing, and validation predicates.',
          explanation: [
            'ONLY **`false`** and **`nil`** are falsy in Ruby—`0`, `0.0`, `""`, and `[]` ALL evaluate **truthy**! Check `.zero?` or `.empty?` explicitly.',
            '**`Integer("42abc")`** raises `ArgumentError` cleanly (or `Integer(s, 10, exception: false)` returns `nil`), unlike permissive `"42abc".to_i` returning `42`!'
          ],
          howItWorks: 'Ruby `5 / 2` performs **exact integer division** (`2`), whereas Python 3 returns `2.5`—promote via `.fdiv(2)` (`2.5`) whenever floating quotient is wanted!',
          syntax: 'n = Integer("42", 10, exception: false)\nratio = 5.fdiv(2)',
          keyRules: ['Use `Integer(input, 10, exception: false)` to parse strict numeric strings safely without false `0`s.', 'Remember `5 / 2 == 2` integer division; use `a.fdiv(b)` cleanly for exact float division.', 'NEVER write `if array` or `if count` expecting empty/zero falsiness—check `.empty?` / `> 0`!'],
          commonMistakes: ['Writing `"bad".to_i` and treating valid `"0"` identically to unparseable `"bad"`!', 'Writing `5 / 2` expecting `2.5` instead of `2` integer truncation!'],
          terminology: [
            { term: 'Truthiness (Ruby)', definition: 'Only `false` and `nil` evaluate falsy; `0`, `""`, and `[]` are all truthy.' },
            { term: 'Integer(s, exception: false)', definition: 'Strict Ruby parser rejecting trailing junk (`"12x" -> nil`) unlike lenient `"12x".to_i -> 12`.' }
          ],
          code: '# frozen_string_literal: true\na = Integer("42", 10, exception: false)\nb = Integer("42x", 10, exception: false)\nputs "#{a} #{b.nil?} #{5.fdiv(2)}"',
          expectedOutput: '42 true 2.5',
          lineByLine: [{ line: '5.fdiv(2)', explanation: 'Explicit float division preventing silent `5 / 2 == 2` integer truncation.' }],
          exercise: {
            title: 'Strict Numeric Validator & Exact Quotient',
            question: 'Write `parse_pos(s)` returning `Integer(s, 10, exception: false)` ONLY if valid non-nil and `> 0`, else `"ERR"`. Print `"#{parse_pos("15")} #{parse_pos("15px")} #{parse_pos("0")}"` -> `"15 ERR ERR"`.',
            requirements: ['Use Integer(s, 10, exception: false) cleanly'],
            starterCode: '# frozen_string_literal: true\ndef parse_pos(s)\n  # Parse strict base-10 integer and require > 0\n  "ERR"\nend\nputs "#{parse_pos("15")} #{parse_pos("15px")} #{parse_pos("0")}"',
            hint: 'n = Integer(s, 10, exception: false); n && n > 0 ? n : "ERR"',
            testCases: [{ input: '(none)', expectedOutput: '15 ERR ERR' }],
            solutionCode: '# frozen_string_literal: true\ndef parse_pos(s)\n  n = Integer(s, 10, exception: false)\n  n && n > 0 ? n : "ERR"\nend\nputs "#{parse_pos("15")} #{parse_pos("15px")} #{parse_pos("0")}"',
            solutionExplanation: 'Strict `Integer(..., exception: false)` rejects `"15px"` safely as `nil` instead of silently returning `15`.'
          },
          mcqs: [
            { q: 'What prints in Ruby for `puts("bad".to_i)` vs `Integer("bad", exception: false)`?', opts: ['Both nil', '`"bad".to_i` silently returns `0` (!), whereas `Integer("bad", exception: false)` returns `nil` safely!', 'Both crash', 'Both return "bad"'], ans: 1, exp: 'Never validate user numeric strings with `.to_i`!' },
            { q: 'In Ruby, what evaluates `if "" && 0 && [] then "YES" else "NO" end`?', opts: ['"NO" (empty string & 0 are falsy)', '"YES"! Because ONLY `false` and `nil` are falsy in Ruby!', 'TypeError', '"NO" on empty []'], ans: 1, exp: 'Explicit `.empty?` and `.zero?` checks keep intent crystal clear.' },
            { q: 'What returns `9 / 2` in Ruby compared to Python 3 `9 / 2`?', opts: ['4.5 in both', '`4` (integer floor division!) vs `4.5` in Python—use `9.fdiv(2)` in Ruby for floats!', '5', '4.5'], ans: 1, exp: '`Integer / Integer` returns truncated `Integer` (`9 / 2 == 4`, note `-9 / 2 == -5` floor!).' },
            { q: 'Wait—what does `1 == 1.0` return vs `1.eql?(1.0)` in Ruby?', opts: ['Both true', '`1 == 1.0` is `true` (numeric value equality), whereas `1.eql?(1.0)` is `false` (same class + hash check used by Hash keys)!', 'Both false', 'Error'], ans: 1, exp: '`Hash` compares key equality via `.eql?`, distinguishing integer `1` from float `1.0`.' },
            { q: 'What does Ruby `10**100` (googol) do natively without overflow errors?', opts: ['Wraps negative', 'Promotes transparently to arbitrary-precision `Integer` natively without `i64` overflow!', 'Returns Infinity float', 'Raises RangeError'], ans: 1, exp: 'Modern Ruby Integers grow arbitrarily large seamlessly.' }
          ]
        },
        {
          id: 'rb-io-operators-strings',
          title: 'Console I/O (`gets.chomp`), Operators, Safe Navigation (`&.`) & Strings',
          chapterTitle: 'Chapter 1: Ruby 3 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['gets.chomp newline trimming & $stdin.each_line', 'Safe navigation &. vs nil checks', 'Ranges (1..5 inclusive vs 1...5 exclusive) & endless ranges', 'String slicing, split, strip, gsub, tr'],
          shortSummary: 'Trim input lines reliably (`gets&.chomp`), guard chained calls with `&.`, slice strings using inclusive `..` / exclusive `...` ranges, and transform strings cleanly.',
          whyImportant: 'Notice **`&.`** (safe navigation) in Ruby skips evaluation whenever the receiver is `nil`—while **`1...5`** (`3 dots`) EXCLUDES `5` whereas **`1..5`** (`2 dots`) INCLUDES `5`!!',
          realWorldUse: 'Safe nested hash/model access (`user&.profile&.city&.upcase`), CLI STDIN streaming, and string/date range matching.',
          explanation: [
            '**`user&.name&.strip`** returns `nil` immediately instead of raising `NoMethodError: undefined method for nil:NilClass`!',
            'Wait: Ruby range **`(1..5)`** includes `5` (`1,2,3,4,5`), while **`(1...5)`** excludes `5` (`1,2,3,4`—easy mnemonic: 3 dots eat space leaving less, excluding the right bound!).'
          ],
          howItWorks: 'Endless ranges `(5..)` and `(...10)` (`arr[2..]`, `case x when 90..`) simplify array tails and thresholds cleanly.',
          syntax: 'name = raw&.strip&.capitalize || "Guest"\nputs (1...4).to_a.join(",")',
          keyRules: ['Use `||=` cleanly ONLY when `false` is NOT a valid stored cached value (`@x ||= load` reloads if `load` returns `false`!).', 'Remember `..` (2 dots) is inclusive and `...` (3 dots) is half-open exclusive.', 'Call `.chomp` (NOT `.chop` which drops the last character blindly even if no newline exists!).'],
          commonMistakes: ['Using `.chop` instead of `.chomp` on `gets` without trailing newline—accidentally deleting the last real digit/letter!', 'Writing `@enabled ||= check_flag()` where `@enabled = false` re-evaluates `check_flag()` every single call!'],
          terminology: [
            { term: 'Safe Navigation (&.)', definition: 'Short-circuit operator invoking a method only if receiver is non-nil (returns `nil` otherwise).' },
            { term: 'chomp vs chop', definition: '`chomp` strips only trailing record separator (`\\n`/`\\r\\n`), whereas `chop` removes ANY final character unconditionally.' }
          ],
          code: '# frozen_string_literal: true\nu = nil\nn = u&.strip || "anon"\nputs "#{n} #{(1...4).to_a.join("-")} #{[10, 20, 30, 40][1..2].sum}"',
          expectedOutput: 'anon 1-2-3 50',
          lineByLine: [{ line: '(1...4).to_a', explanation: '3-dot range cleanly generates `[1, 2, 3]` excluding right bound `4`.' }],
          exercise: {
            title: 'Safe Navigation Cleaner & Inclusive/Exclusive Range Check',
            question: 'Write `clean_tag(s)` chaining `s&.strip&.downcase` defaulting `"none"` if `nil` or empty (`t = s&.strip&.downcase; t.nil? || t.empty? ? "none" : t`). Test `clean_tag("  PRO  ")` and `clean_tag(nil)`, printing `"pro | none"`.',
            requirements: ['Use safe navigation &. cleanly'],
            starterCode: '# frozen_string_literal: true\ndef clean_tag(s)\n  # Safely strip & downcase with &. defaulting to "none"\n  "none"\nend\nputs "#{clean_tag("  PRO  ")} | #{clean_tag(nil)}"',
            hint: 't = s&.strip&.downcase; (t.nil? || t.empty?) ? "none" : t',
            testCases: [{ input: '(none)', expectedOutput: 'pro | none' }],
            solutionCode: '# frozen_string_literal: true\ndef clean_tag(s)\n  t = s&.strip&.downcase\n  (t.nil? || t.empty?) ? "none" : t\nend\nputs "#{clean_tag("  PRO  ")} | #{clean_tag(nil)}"',
            solutionExplanation: '`&.` collapses guarded nil checks into a clear linear chain.'
          },
          mcqs: [
            { q: 'Why does `gets.chomp` beat `gets.chop` for stripping trailing newlines cleanly?', opts: ['Faster C code', '`chop` unconditionally deletes the final character even when EOF lacks a newline, corrupting data—`chomp` strips ONLY line endings!', 'Converts encoding', 'Removes leading spaces'], ans: 1, exp: 'Always reach for `.chomp` over `.chop`.' },
            { q: 'What array produces `(1...5).to_a` vs `(1..5).to_a`?', opts: ['Both 1..5', '`[1, 2, 3, 4]` (3 dots exclude `5`) vs `[1, 2, 3, 4, 5]` (2 dots include `5`)!', '[2, 3, 4]', '[1, 5]'], ans: 1, exp: '2 dots = inclusive `[a, b]`; 3 dots = exclusive `[a, b)`.' },
            { q: 'What hidden bug bites `@flag ||= false_returning_check()` when memoizing booleans?', opts: ['Syntax error', 'Because `false` is falsy, `||=` re-runs the expensive check EVERY single call unless guarding with `defined?(@flag)` or `.nil?`!', 'Raises FrozenError', 'Mutates Symbol'], ans: 1, exp: 'Check `return @flag unless @flag.nil?` cleanly when caching boolean values.' },
            { q: 'If `user = { name: "Ada" }` (a Hash, not an Object with `.name`), what does `user&.name` do?!', opts: ['Returns "Ada"', 'Raises `NoMethodError`! Ruby Hashes require `user[:name]` or `user&.dig(:profile, :city)` (`&.` checks `nil`, NOT Hash keys)!', 'Returns nil', 'Symbolizes'], ans: 1, exp: 'For nested Hashes, always use **`hash.dig(:a, :b)`** cleanly!' },
            { q: 'What does `"hello"[1..3]` slice cleanly?', opts: ['"he"', '"ell" (indices 1, 2, 3 inclusive!)', '"el"', '"llo"'], ans: 1, exp: 'Range slicing works natively on both Strings and Arrays.' }
          ]
        },
        {
          id: 'rb-conditionals-pattern-match',
          title: 'Conditionals, `case`/`when` (`===`) & Ruby 3 Pattern Matching (`in` / `case..in`)',
          chapterTitle: 'Chapter 2: Control Flow & Functional Ruby',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['if / elsif / modifier if (guard return if ...)', 'case/when using === (Ranges, Regex, Classes)', 'Ruby 3 Structural Pattern Matching (case x in { role: "admin", age: 18.. })', 'Pin operator ^expected_val inside patterns'],
          shortSummary: 'Write concise guard clauses, harness `case`/`when` `===` dispatch across classes/ranges/regexes, and destructure nested JSON/Hashes via Ruby 3 `case ... in` pattern matching.',
          whyImportant: 'Ruby `case`/`when` compares via **`===`** (letting `when 200..299`, `when /^err/`, and `when Integer` mix effortlessly!), AND Ruby 3 `case ... in` enforces strict `NoMatchingPatternError` destructuring!',
          realWorldUse: 'HTTP status handlers, webhook JSON payload destructuring (`in { event: "paid", data: { id: id } }`), and clean early returns.',
          explanation: [
            '**`case x when ...`** returns the matched arm value directly (`label = case code when 200..299 then "OK" ... end`) cleanly matching ranges, regexes, and classes!',
            'Ruby 3+ **Pattern Matching (`case val in { role: "admin", name: }`)** binds nested keys in one line AND raises `NoMatchingPatternError` automatically if no `in` pattern matches!'
          ],
          howItWorks: 'Prefix an outer variable with `^var` inside an `in` pattern (`in [^expected, _]`) to assert equality instead of shadowing `expected`!',
          syntax: 'case payload\nin { type: "ok", id: Integer => id } then id\nelse 0\nend',
          keyRules: ['Prefer `case` returning values cleanly over assigning `result = ...` in every branch.', 'Use `case ... in` (structural matching) when validating nested Hash/Array shapes rather than long manual key checks.', 'Pin existing local variables with `^name` inside `in` patterns so Ruby compares instead of rebinding!'],
          commonMistakes: ['Writing `in { port: target_port }` expecting it to compare against `target_port = 8080` (WITHOUT `^target_port`, it OVERWRITES `target_port` cleanly!!).', 'Mixing `when` and `in` branches inside the same `case` statement (`SyntaxError`).'],
          terminology: [
            { term: 'Case Equality (===)', definition: 'Operator invoked by `case`/`when` supporting Range containment, Class `is_a?`, and Regexp matching uniformly.' },
            { term: 'Pin Operator (^x)', definition: 'Prevents a Ruby 3 `in` pattern from rebinding `x`, matching against `x`’s existing value instead.' }
          ],
          code: '# frozen_string_literal: true\nevt = { kind: :msg, user: "Ada", code: 201 }\nres = case evt\n  in { kind: :msg, user:, code: 200..299 } then "#{user}:OK"\n  else "DROP"\nend\nputs res',
          expectedOutput: 'Ada:OK',
          lineByLine: [{ line: 'in { kind: :msg, user:, code: 200..299 }', explanation: 'Key-value punning (`user:`) extracts `user` while matching `code` inside `200..299` cleanly!' }],
          exercise: {
            title: 'Case/When Range & Nested Pattern Destructuring',
            question: 'Write `route_msg(evt)` using `case evt` pattern matching: `in { ok: true, data: { name: n } } then "HI:#{n}"` else `"DENY"`. Print `route_msg({ ok: true, data: { name: "Lin" } })` and `route_msg({ ok: false })`.',
            requirements: ['Use Ruby 3 case ... in structural pattern matching cleanly'],
            starterCode: '# frozen_string_literal: true\ndef route_msg(evt)\n  # Use case evt ... in { ok: true, data: { name: n } }\n  "DENY"\nend\nputs "#{route_msg({ ok: true, data: { name: "Lin" } })} | #{route_msg({ ok: false })}"',
            hint: 'case evt\nin { ok: true, data: { name: n } } then "HI:#{n}"\nelse "DENY"\nend',
            testCases: [{ input: '(none)', expectedOutput: 'HI:Lin | DENY' }],
            solutionCode: '# frozen_string_literal: true\ndef route_msg(evt)\n  case evt\n  in { ok: true, data: { name: n } } then "HI:#{n}"\n  else "DENY"\n  end\nend\nputs "#{route_msg({ ok: true, data: { name: "Lin" } })} | #{route_msg({ ok: false })}"',
            solutionExplanation: 'Hash sub-pattern matching extracts deeply nested fields concisely without explicit nil chains.'
          },
          mcqs: [
            { q: 'Inside `target = 443; case { port: 80 } in { port: target }; end`, what bug occurs WITHOUT `^target`?!', opts: ['NoMatch error', '`target` is OVERWRITTEN with `80` instead of comparing against `443`—write `in { port: ^target }` to pin!', 'Syntax error', 'Works fine'], ans: 1, exp: 'Pin existing comparison values via caret `^var`.' },
            { q: 'What operator does Ruby invoke under the hood for `case x; when 10..20 ... when Integer ...`?', opts: ['==', '`===` (the threequal case-subsumption method implemented differently by Range, Regexp, and Module!)', 'eql?', '<=>'], ans: 1, exp: 'Ranges test `cover?/include?`; Classes test `is_a?`; Regexes test `match?`!' },
            { q: 'What distinguishes `case val in { a: 1 }` WITHOUT an `else` clause from `case val when ...`?', opts: ['Identical behavior', '`case ... in` raises `NoMatchingPatternError` cleanly on mismatch, whereas `case ... when` returns `nil` silently!', 'Both return nil', 'Both raise'], ans: 1, exp: '`in` enforces structural exhaustiveness unless `else` is specified.' },
            { q: 'What shorthand does Ruby 3 `in { user: }` provide when the variable name matches the Hash key `:user`?', opts: ['Invalid syntax', 'Value omission punning (`user:`) automatically binds local `user = hash[:user]` cleanly!', 'Assigns nil', 'Only arrays'], ans: 1, exp: 'Also works in hash literals (`{ user:, count: }`) since Ruby 3.1!' },
            { q: 'Can you add a guard condition on a Ruby `in` branch (`in [Integer => x, y] if x > y`)?', opts: ['No guards', 'Yes! Inline trailing `if` / `unless` clauses refine structural `in` arms cleanly', 'Only when', 'Throws error'], ans: 1, exp: 'Post-pattern `if` guards handle numeric invariants concisely.' }
          ]
        },
        {
          id: 'rb-loops-iterators-control',
          title: 'Ruby Loops (`times`, `each`, `upto`) & Why Blocks Beat `for` Loops',
          chapterTitle: 'Chapter 2: Control Flow & Functional Ruby',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Why avoid Ruby for x in arr (scope leak!)', 'Integer#times / upto / step iterators', 'each_with_index & each.with_index(1)', 'next vs break vs break value'],
          shortSummary: 'Use idiomatic `.each` / `.times` / `.each_with_index` blocks instead of scoping-leaking `for` loops, skip elements cleanly with `next`, and return early loop values via `break val`.',
          whyImportant: 'Idiomatic Rubyists NEVER use `for x in arr` because `for` leaks `x` into outer local scope—`.each` keeps loop variables block-local cleanly!',
          realWorldUse: 'Retry loops (`3.times`), 1-based line numbering (`each.with_index(1)`), and early search exits (`break found`).',
          explanation: [
            '**`for x in xs`** modifies outer local variables (`x` stays alive after the loop!); **`.each { |x| ... }`** keeps `x` strictly local inside the block.',
            'Use **`next`** (Ruby’s `continue`), and pass an optional return argument to **`break value`** to exit `.each`/`.times` returning `value` directly!'
          ],
          howItWorks: '`each.with_index(1)` starts numbering cleanly at `1` instead of `0`, eliminating manual `+ 1` formatting offsets.',
          syntax: '5.times { |i| puts i }\narr.each.with_index(1) { |item, num| puts "#{num}: #{item}" }',
          keyRules: ['Replace `for..in` with `.each` / `.times` / `.upto` always.', 'Use `next` to skip a single block iteration (NEVER `return` which exits the outer method!).', 'Prefer `break result` cleanly when returning an early found item from custom iteration.'],
          commonMistakes: ['Writing `continue` in Ruby (`NameError`—Ruby uses **`next`**!).', 'Expecting `for i in 1..3; x = i; end` to keep `i` or `x` private to the loop (both leak outward!).'],
          terminology: [{ term: 'next vs break', definition: '`next` jumps to the next iteration cleanly (or returns from a single block step); `break val` exits the loop returning `val`.' }],
          code: '# frozen_string_literal: true\nfound = [4, 7, 10].each do |n|\n  next if n.even?\n  break n * 10\nend\nputs found',
          expectedOutput: '70',
          lineByLine: [{ line: 'break n * 10', explanation: 'Stops iteration cleanly at first odd number and sets `found = 70`.' }],
          exercise: {
            title: 'Filter-Skip & Numbered `each.with_index(1)` Summary',
            question: 'Iterate `["", "go", "rb"]` with `.each.with_index(1)`, skip empty strings via `next if s.empty?`, push `"#{idx}:#{s}"` to `out`, and print `out.join(" ")` -> `"2:go 3:rb"`.',
            requirements: ['Use each.with_index(1) and next if s.empty?'],
            starterCode: '# frozen_string_literal: true\nout = []\n["", "go", "rb"].each.with_index(1) do |s, idx|\n  # Skip empty with next and push "#{idx}:#{s}"\nend\nputs out.join(" ")',
            hint: 'next if s.empty?\nout << "#{idx}:#{s}"',
            testCases: [{ input: '(none)', expectedOutput: '2:go 3:rb' }],
            solutionCode: '# frozen_string_literal: true\nout = []\n["", "go", "rb"].each.with_index(1) do |s, idx|\n  next if s.empty?\n  out << "#{idx}:#{s}"\nend\nputs out.join(" ")',
            solutionExplanation: '`each.with_index(1)` preserves real 1-based position even when skipped elements use `next`.'
          },
          mcqs: [
            { q: 'What keyword skips to the next iteration inside a Ruby `.each` block?', opts: ['continue', '`next`', 'skip', 'pass'], ans: 1, exp: 'Ruby uses `next` (matching `next` inside yielded block logic).' },
            { q: 'Why do Ruby style guides warn against `for x in items`?', opts: ['No Enumerator support', '`for` shares local scope outside the loop leaving `x` alive afterward, whereas `.each` isolates block parameters cleanly!', 'Cannot break', 'Throws NoMethodError'], ans: 1, exp: '`.each` prevents accidental variable clobbering.' },
            { q: 'What happens if `break 99` executes inside `(1..10).each { |n| break 99 if n == 3 }`?', opts: ['Returns 1..10', 'The `.each` expression itself evaluates directly to `99` cleanly!', 'Syntax error', 'Raises StopIteration'], ans: 1, exp: '`break value` overrides the loop’s normal return cleanly.' },
            { q: 'Wait—what does `(1..3).each { ... }` return normally if `break` was NOT hit?', opts: ['nil', 'The receiver `(1..3)` itself cleanly (NOT `true` or `nil`)!', '3', '[1,2,3]'], ans: 1, exp: 'Remember `.each` returns its receiver; use `.map` to transform results!' },
            { q: 'How do you iterate descending from 5 down to 1 cleanly without building an array?', opts: ['(5..1).each', '`5.downto(1) { |n| ... }` (note `(5..1)` is an EMPTY range in Ruby because start > end!)', '5.reverse_times', '5.step(-1)'], ans: 1, exp: '`(5..1).to_a` is `[]`; use `5.downto(1)`!' }
          ]
        }
      ]
    },
    {
      id: 'rb-m2-core',
      title: 'Module 2: Methods, Blocks/Procs/Lambdas, Enumerable & Collections',
      description: 'Methods/keyword args/scope, Arrays/Sets/Hashes, Enumerable lazy pipelines, Blocks/Yield/Procs/Lambdas, Recursion & memoization, Classes/OOP, Constructors/Encapsulation, and Inheritance/Polymorphism.',
      topics: [
        {
          id: 'rb-methods-keywords-scope',
          title: 'Methods, Keyword Arguments (`port:`), Splats (`*args`, `**opts`) & Forwarding (`...`)',
          chapterTitle: 'Chapter 2: Control Flow & Functional Ruby',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Positional vs Keyword arguments (Ruby 3.0 strict separation)', 'Double-splat **kwargs & argument forwarding (...)', 'Private helper discipline', 'Default mutable arg pitfall check'],
          shortSummary: 'Design crystal-clear method APIs with keyword arguments, enforce Ruby 3.0 positional/keyword separation, and forward arbitrary parameters cleanly via `(...)`.',
          whyImportant: 'Ruby 3.0 broke old Rails code by strictly separating positional Hashes from `**kwargs`—forwarding parameters cleanly with **`def wrap(...) target(...) end`** bridges both versions effortlessly!',
          realWorldUse: 'Rails controller/service helpers, decorator wrappers (`def call(...)`), and clean option-heavy APIs.',
          explanation: [
            '**Keyword Arguments** (`def connect(host:, port: 443)`) require callers to pass explicit labels (`connect(host: "db")`), raising `ArgumentError` if omitted or misspelled!',
            '**`def wrap(...)`** forwards positional args, `**kwargs`, AND `&block` untouched cleanly into inner calls.'
          ],
          howItWorks: 'Ruby evaluates default expressions (`def f(xs = [])`) freshly ON EVERY CALL cleanly—unlike Python’s shared mutable default list trap!',
          syntax: 'def log(msg, level: :info)\n  "[#{level}] #{msg}"\nend',
          keyRules: ['Use keyword arguments whenever a method accepts >= 3 parameters or booleans (`force: true`).', 'Use `(...)` syntax whenever cleanly delegating all arguments/blocks to another method.', 'Note explicit `**kwargs` in signatures rejects unexpected options unless `**rest` captures them.'],
          commonMistakes: ['Passing a Hash variable directly to a method expecting keyword args in Ruby 3 without double-splat **`**hash`**!'],
          terminology: [{ term: 'Ruby 3 Keyword Separation', definition: 'Strict distinction preventing positional Hash arguments from silently matching keyword parameters unless `**` splatted.' }],
          code: '# frozen_string_literal: true\ndef tag(name, env: :dev)\n  "#{name}@#{env}"\nend\nopts = { env: :prod }\nputs "#{tag("api")} | #{tag("api", **opts)}"',
          expectedOutput: 'api@dev | api@prod',
          lineByLine: [{ line: 'tag("api", **opts)', explanation: 'Explicit `**opts` unpacks Hash as Ruby 3 keyword parameters cleanly.' }],
          exercise: {
            title: 'Required Keyword Arg & Forwarding Wrapper',
            question: 'Write `fmt_user(id:, role: :guest)` returning `"#{id}:#{role}"`, and `trace(...)` forwarding all args cleanly to `fmt_user(...)`. Print `trace(id: 7)` and `trace(id: 9, role: :pro)` -> `"7:guest | 9:pro"`.',
            requirements: ['Use required keyword id:, optional role:, and ... forwarding'],
            starterCode: '# frozen_string_literal: true\ndef fmt_user(id:, role: :guest)\n  "#{id}:#{role}"\nend\ndef trace(...)\n  # Forward all arguments cleanly to fmt_user\nend\nputs "#{trace(id: 7)} | #{trace(id: 9, role: :pro)}"',
            hint: 'fmt_user(...)',
            testCases: [{ input: '(none)', expectedOutput: '7:guest | 9:pro' }],
            solutionCode: '# frozen_string_literal: true\ndef fmt_user(id:, role: :guest)\n  "#{id}:#{role}"\nend\ndef trace(...)\n  fmt_user(...)\nend\nputs "#{trace(id: 7)} | #{trace(id: 9, role: :pro)}"',
            solutionExplanation: '`(...)` preserves positional, keyword, AND block parameters transparently cleanly.'
          },
          mcqs: [
            { q: 'What raises in Ruby 3+ if you call `opts = { port: 80 }; serve(opts)` where `def serve(port:)` expects a keyword argument?', opts: ['Works automatically', '`ArgumentError`! You MUST unpack explicit Hash variables using double-splat `serve(**opts)` in Ruby 3!', 'Sets port = nil', 'Symbol error'], ans: 1, exp: 'Ruby 3 enforces clean separation between positional Hash values and keyword params.' },
            { q: 'What happens if you pass NO value for a required keyword parameter `def build(name:)`?', opts: ['Defaults nil', 'Immediate `ArgumentError: missing keyword: :name` cleanly before body executes!', 'Sets empty string', 'Runtime warning'], ans: 1, exp: 'Required keyword params enforce explicit caller self-documentation.' },
            { q: 'Unlike Python `def add(x, xs=[]):`, what happens when calling `def add(x, xs = []); xs << x; end` twice in Ruby?', opts: ['Shares same array!', 'Ruby evaluates `xs = []` freshly on EVERY call so calls NEVER bleed stale arrays across callers!', 'Freezes xs', 'Raises error'], ans: 1, exp: 'Default argument expressions run per call cleanly in Ruby.' },
            { q: 'What single syntax inside `def proxy(...)` forwards positional args, keyword args, AND blocks cleanly?', opts: ['*args', '`**opts`', '`...` (triple-dot argument forwarding)', '&block'], ans: 2, exp: 'Introduced in Ruby 2.7 and refined in Ruby 3+.' },
            { q: 'How do you explicitly forbid a method from accepting ANY keyword arguments accidentally (`strict zero kwargs`)?', opts: ['def f(a)', '`def f(a, **nil)` raises `ArgumentError` on stray keywords!', 'def f(a, !kwargs)', 'Not possible'], ans: 1, exp: '`**nil` marks a signature cleanly as accepting zero keywords.' }
          ]
        },
        {
          id: 'rb-arrays-hashes-sets',
          title: 'Arrays, Hashes (`fetch`, `dig`, `transform_values`) & Sets',
          chapterTitle: 'Chapter 2: Arrays, Hashes & Enumerable',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Hash#fetch vs [] silent nil bugs', 'Hash#dig safe nested indexing', 'Array#compact, flatten, uniq, & / | set ops', 'Hash.new(0) vs Hash.new { |h, k| h[k] = [] } TRAP!!'],
          shortSummary: 'Build bug-free collections using `hash.fetch(:key)` for strict required lookups, `hash.dig(...)` for nested paths, and safe block initialization `Hash.new { |h, k| h[k] = [] }`.',
          whyImportant: 'Top classic Ruby disaster: **`Hash.new([])`** puts ONE shared empty Array object into EVERY missing key (`h[:a] << 1` mutates `h[:b]` too!!)—ALWAYS pass a block **`Hash.new { |h, k| h[k] = [] }`**!!',
          realWorldUse: 'Graph adjacency lists (`Hash.new { |h, k| h[k] = [] }`), webhook `payload.dig("user", "email")`, and tallying frequencies.',
          explanation: [
            'Use **`h.fetch(:key)`** (raises `KeyError` when missing!) or **`h.fetch(:key, default)`** whenever a key missing means a real config error rather than silent `nil`.',
            '**`h.dig(:user, :profile, :zip)`** safely stops and returns `nil` at any missing intermediate key instead of throwing `NoMethodError on nil`!'
          ],
          howItWorks: 'For frequency maps of immutable numbers, `Hash.new(0)` works safely because `h[k] += 1` rebinds; for mutable arrays/hashes, ONLY `Hash.new { |h, k| h[k] = [] }` creates distinct containers!',
          syntax: 'adj = Hash.new { |h, k| h[k] = [] }\ncity = data.dig(:user, :addr, :city)',
          keyRules: ['NEVER write `Hash.new([])` or `Hash.new({})`—use the block form `Hash.new { |h, k| h[k] = [] }`.', 'Use `Array#tally` (Ruby 2.7+) directly to count item frequencies cleanly (`words.tally`)!', 'Use `Set` (`require "set"` or autoloaded in Ruby 3.2+) for `O(1)` `.include?` membership checks.'],
          commonMistakes: ['Writing `groups = Hash.new([])` and wondering why all keys magically point to the exact same mutated Array!', 'Calling `arr.include?(x)` inside an `O(n)` loop (`O(n^2)` total) instead of building a `Set.new(arr)`!'],
          terminology: [
            { term: 'Hash.new([]) Trap', definition: 'Passes a single shared default mutable object reference across every missing lookup—fix with block initializer `Hash.new { |h, k| h[k] = [] }`.' },
            { term: 'Hash#dig', definition: 'Null-safe multi-level indexing method walking nested Hashes/Arrays cleanly without intermediate nil crashes.' }
          ],
          code: '# frozen_string_literal: true\ngroups = Hash.new { |h, k| h[k] = [] }\n[%w[api go], %w[api py], %w[db sql]].each { |k, v| groups[k] << v }\nputs "#{groups["api"].join(",")} | #{groups.dig("none", 0).nil?}"',
          expectedOutput: 'go,py | true',
          lineByLine: [{ line: 'Hash.new { |h, k| h[k] = [] }', explanation: 'Allocates and stores a brand-new private Array per new group key cleanly.' }],
          exercise: {
            title: 'Frequency Tally & Nested `dig` Extractor',
            question: 'Write `top_city(cfg)` calling `cfg.dig(:user, :addr, :city) || "unknown"` and count `["go", "rb", "go"].tally`. Print `"#{top_city({ user: { addr: { city: "NYC" } } })} #{["go", "rb", "go"].tally["go"]}"` -> `"NYC 2"`.',
            requirements: ['Use Hash#dig and Array#tally cleanly'],
            starterCode: '# frozen_string_literal: true\ndef top_city(cfg)\n  # Extract nested city cleanly via dig\n  "unknown"\nend\nfreq = ["go", "rb", "go"].tally\nputs "#{top_city({ user: { addr: { city: "NYC" } } })} #{freq["go"]}"',
            hint: 'cfg.dig(:user, :addr, :city) || "unknown"',
            testCases: [{ input: '(none)', expectedOutput: 'NYC 2' }],
            solutionCode: '# frozen_string_literal: true\ndef top_city(cfg)\n  cfg.dig(:user, :addr, :city) || "unknown"\nend\nfreq = ["go", "rb", "go"].tally\nputs "#{top_city({ user: { addr: { city: "NYC" } } })} #{freq["go"]}"',
            solutionExplanation: '`dig` avoids multi-line nil checks while `tally` counts frequencies natively in Ruby.'
          },
          mcqs: [
            { q: 'What bug erupts after `g = Hash.new([]); g[:a] << 1; g[:b] << 2`?', opts: ['NoMethodError', 'BOTH `g[:a]` and `g[:b]` mutate the SAME single default array so `g[:a]` becomes `[1, 2]` AND `g` appears empty `{}`!', 'FrozenError', 'Sorts keys'], ans: 1, exp: 'Use `Hash.new { |h, k| h[k] = [] }` cleanly!' },
            { q: 'Which single stdlib method counts element occurrences across `["a", "b", "a"]` returning `{"a"=>2, "b"=>1}`?', opts: ['count_by', '.tally (Ruby 2.7+)', '.group_count', '.histogram'], ans: 1, exp: '`Enumerable#tally` replaces boilerplate frequency loops cleanly.' },
            { q: 'How does `h.fetch(:port)` differ from `h[:port]` when `:port` is missing?', opts: ['Returns 0', '`fetch` raises `KeyError` loudly instead of masking missing required config keys with silent `nil`!', 'Returns false', 'Mutates hash'], ans: 1, exp: 'Fail loudly with `.fetch(:key)` when a key is mandatory.' },
            { q: 'Which method transforms all Hash VALUES cleanly while keeping every key unchanged (`{ a: 1, b: 2 } -> { a: 2, b: 4 }`)?', opts: ['.map', '`.transform_values { |v| v * 2 }`', '.select!', '.each_value'], ans: 1, exp: 'Note `.map` on a Hash returns an `Array`, whereas `.transform_values` preserves the Hash cleanly!' },
            { q: 'How does `arr[-1]` vs `arr.fetch(-10)` behave on a 3-element array?', opts: ['Both return nil', '`arr[-1]` returns the last element cleanly; out-of-bounds `arr.fetch(-10)` raises `IndexError` instead of silent `nil`!', 'Both raise', 'Wraps circular'], ans: 1, exp: 'Use `.fetch(idx)` whenever out-of-range indexing should fail loudly.' }
          ]
        },
        {
          id: 'rb-enumerable',
          title: '`Enumerable` Pipelines (`map`, `select`, `reduce`, `group_by`, `lazy`) & `&:method`',
          chapterTitle: 'Chapter 2: Arrays, Hashes & Enumerable',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['select / reject / filter_map / any? / all? / none?', 'Shorthand &:sym (&:upcase / &:even?)', 'group_by, partition, sort_by, min_by / max_by', 'Enumerable#lazy infinite/large stream pipelines'],
          shortSummary: 'Compose expressive one-pass pipelines with `Enumerable` (`filter_map`, `partition`, `group_by`, `sort_by`), symbol-to-proc `&:method`, and `.lazy` streams.',
          whyImportant: '**`Enumerable`** is Ruby’s crown jewel: 50+ cohesive collection methods (`filter_map`, `group_by`, `sort_by`, `tally`) work identically across Arrays, Hashes, Sets, Ranges, and File streams!',
          realWorldUse: 'E-commerce cart analytics, Rails ActiveRecord enumerable filtering, and multi-GB file streaming via `File.foreach(...).lazy`.',
          explanation: [
            '**`arr.filter_map { |x| x * 2 if x.odd? }`** replaces `.select.map` cleanly in ONE allocation!',
            '**`&:method`** converts a Symbol into a block calling `.method` on each element (`words.map(&:strip).reject(&:empty?)`). Use **`arr.lazy`** when filtering infinite/million-row ranges before `.first(5)`!'
          ],
          howItWorks: '`sort_by { |u| [-u[:score], u[:name]] }` uses a Schwartzian transform computing keys once per element instead of every comparison!',
          syntax: 'res = (1..Float::INFINITY).lazy.select(&:odd?).map { |n| n * n }.first(3)',
          keyRules: ['Use `filter_map` rather than chaining `.map { ... }.compact` cleanly.', 'Prefer `sort_by` over `sort` whenever computing comparison keys cleanly (evaluates key once per item!).', 'Chain `.lazy` before `.select`/`.map` whenever taking `.first(k)` over massive/infinite enumerators.'],
          commonMistakes: ['Writing `rows.sort { |a, b| a.score <=> b.score }.reverse` when `rows.max_by(3, &:score)` avoids sorting the entire array!', 'Forgetting `reduce(0)` initial accumulator on empty arrays (`[].reduce(:+)` returns `nil` instead of `0`!).'],
          terminology: [{ term: 'Symbol#to_proc (&:fn)', definition: 'Turns `:fn` cleanly into `{ |item| item.fn }` inside collection method calls.' }],
          code: '# frozen_string_literal: true\nevens, odds = [1, 2, 3, 4].partition(&:even?)\nfm = [1, 2, 3, 4].filter_map { |n| n * 10 if n > 2 }\nputs "#{evens.sum}:#{odds.sum} #{fm.join(",")}"',
          expectedOutput: '6:4 30,40',
          lineByLine: [{ line: '[1, 2, 3, 4].partition(&:even?)', explanation: 'Splits collection in one pass into `[matching, non_matching]` sub-arrays cleanly.' }],
          exercise: {
            title: 'Lazy Pipeline & `filter_map` Aggregator',
            question: 'Use `(1..100).lazy.filter_map { |n| n * n if n % 3 == 0 }.first(3)` to grab the first 3 squares of multiples of 3 (`[9, 36, 81]`), and print `.join(",")`.',
            requirements: ['Use .lazy and filter_map cleanly'],
            starterCode: '# frozen_string_literal: true\n# Compute first 3 squares of multiples of 3 cleanly with .lazy + filter_map\nvals = []\nputs vals.join(",")',
            hint: 'vals = (1..100).lazy.filter_map { |n| n * n if n % 3 == 0 }.first(3)',
            testCases: [{ input: '(none)', expectedOutput: '9,36,81' }],
            solutionCode: '# frozen_string_literal: true\nvals = (1..100).lazy.filter_map { |n| n * n if n % 3 == 0 }.first(3)\nputs vals.join(",")',
            solutionExplanation: '`.lazy` stops processing right after yielding the 3rd match (`n = 9`), checking only 9 numbers!'
          },
          mcqs: [
            { q: 'What returns `[].reduce(:+)` vs `[].sum` in Ruby?!', opts: ['Both 0', '`[].reduce(:+)` returns `nil` cleanly (`[].sum` returns `0`! Always pass an initial accumulator `[].reduce(0, :+)`)!', 'Raises ZeroError', 'Both nil'], ans: 1, exp: '`sum(0)` handles empty lists safely; `reduce` without seed returns `nil`.' },
            { q: 'Why does `rows.sort_by(&:created_at)` run faster and cleaner than `rows.sort { |a, b| a.created_at <=> b.created_at }`?', opts: ['No comparison', 'Computes `.created_at` ONCE per item (`O(n)`) before sorting instead of twice per `O(n log n)` comparison!', 'Mutates inline', 'Skips nil'], ans: 1, exp: '`sort_by` implements the Schwartzian transform automatically.' },
            { q: 'Which single `Enumerable` call cleans `.map { ... }.compact` OR `.select { ... }.map { ... }` cleanly?', opts: ['zip', '`filter_map` (Ruby 2.7+ returns transformed non-nil values in one array allocation!)', 'flat_map', 'each_object'], ans: 1, exp: '`filter_map` skips `nil` and `false` return values from its block.' },
            { q: 'Why call `.lazy` before `(1..1_000_000).select(&:odd?).first(5)`?', opts: ['Multi-threaded', 'Evaluates only elements `1..9` instead of eagerly allocating a 500,000-integer intermediate Array first!', 'Caches results', 'Required for Ranges'], ans: 1, exp: 'Lazy enumerators stream item-by-item pulling only what `.first(k)` asks for.' },
            { q: 'What does `names.map(&:upcase)` expand into internally via `Symbol#to_proc`?', opts: ['Calls class method', 'Expands cleanly to `names.map { |s| s.public_send(:upcase) }`!', 'Converts to Symbols', 'Filters strings'], ans: 1, exp: '`&` triggers `to_proc` on `:upcase` wrapping the block.' }
          ]
        },
        {
          id: 'rb-blocks-service',
          title: 'Blocks (`yield` / `block_given?`), Closures, `Proc` vs `lambda` (`->`)',
          chapterTitle: 'Chapter 2: Arrays, Hashes & Enumerable',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Implicit blocks via yield & block_given?', 'Resource cleanup pattern (File.open { |f| ... })', 'lambda (->(x) { ... }) strict arity & return semantics vs Proc.new!', 'Closure binding capture'],
          shortSummary: 'Yield to flexible caller blocks cleanly for resource scoping (`ensure` cleanup), and choose strict `lambda` (`->`) over loose `Proc` for first-class callable variables.',
          whyImportant: 'Crucial interview & bug divider: a **`Proc`** tolerates wrong argument counts AND **`return` exits the enclosing method**—whereas a **`lambda` (`->`)** checks strict argument counts AND `return` only exits the lambda itself!!',
          realWorldUse: 'Transactional resource blocks (`DB.transaction { ... }`), validation lambdas (`scope :active, -> { where(...) }`), and lazy defaults.',
          explanation: [
            'Accept trailing blocks seamlessly with **`yield`** (wrapping cleanup in `ensure` so files/locks close even if the caller’s block raises!).',
            'Always prefer **stabby lambdas (`->(x) { x * 2 }`)** for stored callables because lambdas behave like normal functions (strict arity + local `return`), unlike quirky `Proc.new`.'
          ],
          howItWorks: '`yield(item) if block_given?` falls back gracefully cleanly when callers omit a block.',
          syntax: 'double = ->(n) { n * 2 }\ndef timed\n  yield\nensure\n  puts "CLEANED"\nend',
          keyRules: ['Use `->(x) { ... }` (`lambda`) instead of `Proc.new` whenever storing reusable functions.', 'Wrap yielded resource acquisition (`open`/`lock`) cleanly with `ensure` cleanup.', 'Check `return to_enum(__method__) unless block_given?` in custom Enumerable methods.'],
          commonMistakes: ['Returning inside a `Proc.new` passed down to helper code triggering `LocalJumpError` after the defining method already exited!'],
          terminology: [{ term: 'lambda (->) vs Proc', definition: 'Lambdas strictly enforce argument count and confine `return` to themselves; raw `Proc`s silently drop extra args and `return` out of their defining method.' }],
          code: '# frozen_string_literal: true\ndef with_tag(name)\n  "[#{yield(name)}]" if block_given?\nend\nsquare = ->(x) { x * x }\nputs "#{with_tag("rb") { |s| s.upcase }} #{square.call(5)}"',
          expectedOutput: '[RB] 25',
          lineByLine: [{ line: 'square = ->(x) { x * x }', explanation: 'Stabby lambda syntax cleanly enforces 1-argument strict arity (`square.call(5)`).' }],
          exercise: {
            title: 'Block-Guarded Transaction Scope & Strict Lambda',
            question: 'Write `scoped { yield }` printing `"BEGIN"`, yielding block, printing `"END"` inside `ensure` (even if needed), plus lambda `triple = ->(n) { n * 3 }`. Pass block printing `"VAL:#{triple.call(4)}"` so output is `"BEGIN\\nVAL:12\\nEND"`.',
            requirements: ['Use yield with ensure cleanup and stabby -> lambda'],
            starterCode: '# frozen_string_literal: true\ndef scoped\n  puts "BEGIN"\n  yield\nensure\n  puts "END"\nend\ntriple = ->(n) { n * 3 }\n# Call scoped passing block outputting VAL:#{triple.call(4)}\n',
            hint: 'scoped { puts "VAL:#{triple.call(4)}" }',
            testCases: [{ input: '(none)', expectedOutput: 'BEGIN\nVAL:12\nEND' }],
            solutionCode: '# frozen_string_literal: true\ndef scoped\n  puts "BEGIN"\n  yield\nensure\n  puts "END"\nend\ntriple = ->(n) { n * 3 }\nscoped { puts "VAL:#{triple.call(4)}" }',
            solutionExplanation: '`ensure` guarantees cleanup closes safely after the caller’s `yield` completes.'
          },
          mcqs: [
            { q: 'Compare `->(a, b) { a + b }.call(1)` vs `Proc.new { |a, b| a.to_i + b.to_i }.call(1)`:', opts: ['Both crash', 'Stabby lambda raises `ArgumentError` (strict arity: expected 2, got 1), whereas `Proc` fills missing `b` with `nil`!', 'Both return 1', 'Proc raises'], ans: 1, exp: 'Lambdas protect callers from accidental missing/extra argument drops.' },
            { q: 'In `def outer; p = Proc.new { return 10 }; p.call; 20; end`, what does `outer` return?!', opts: ['20', '`10`! Calling `return` inside a non-lambda `Proc` breaks straight out of `outer`, skipping `20`!', 'LocalJumpError', 'nil'], ans: 1, exp: 'Inside a lambda `-> { return 10 }`, `outer` returns `20` as expected!' },
            { q: 'Why wrap `File.open(path)` inside `yield f` + `ensure f.close` cleanly?', opts: ['Faster disk writes', 'Guarantees the OS file handle closes even if the block raises an exception halfway through!', 'Encrypts file', 'Converts UTF-8'], ans: 1, exp: 'Block-scoped resource acquisition is Ruby’s idiomatic RAII.' },
            { q: 'What idiom allows `my_map` without a block to return an `Enumerator` cleanly like `[1, 2].map.with_index`?', opts: ['raise error', '`return to_enum(__method__) unless block_given?`', 'yield nil', 'Proc.new'], ans: 1, exp: 'Makes custom collection methods seamlessly chain `.with_index` / `.lazy`!' },
            { q: 'How do you pass a lambda variable `fn` into a method expecting an implicit `{ ... }` block (`arr.map`)?', opts: ['arr.map(fn)', '`arr.map(&fn)` (leading `&` converts callable Proc/lambda into block slot!)', 'arr.map(*fn)', 'fn.apply(arr)'], ans: 1, exp: '`&` unary prefix unpacks Proc/Symbol cleanly into the block argument.' }
          ]
        },
        {
          id: 'rb-recursion-memoization',
          title: 'Recursion, Stack Limits & Clean Hash Memoization (`TCO` Note)',
          chapterTitle: 'Chapter 2: Arrays, Hashes & Enumerable',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Base case & recursive structural progress', 'Hash memoization (cache[n] ||= ...)', 'SystemStackError default ~10k depth (no default TCO)', 'Converting deep tail recursion into crisp iterative Ruby loops'],
          shortSummary: 'Solve recursive tree/combinatorial algorithms cleanly with base-case guards and memo hashes, while converting >1,000-deep recursion into iteration safely.',
          whyImportant: 'Default MRI Ruby keeps tail-call optimization OFF to preserve complete exception stack traces—recursing `15,000` levels throws `SystemStackError: stack level too deep` unless rewritten iteratively!',
          realWorldUse: 'Nested JSON/DOM tree walkers, Rails category ancestry traversal, and dynamic programming.',
          explanation: [
            'Combine a crisp base case (`return 1 if n <= 1`) with Hash caching (`memo[n] ||= ...`) so overlapping exponential tree calls (`O(2^n)`) drop to linear **`O(n)`**.',
            'Remember Ruby disables Tail-Call Optimization by default, so traverse huge linked lists or multi-thousand-deep chains iteratively via `while` / `.times`.'
          ],
          howItWorks: '`Hash.new { ... }` or passing `memo = {}` cleanly avoids mutable global state across independent test runs.',
          syntax: 'def climb(n, memo = {})\n  return 1 if n <= 1\n  memo[n] ||= climb(n - 1, memo) + climb(n - 2, memo)\nend',
          keyRules: ['Always write and test the terminating base case FIRST.', 'Avoid mutable global `$memo` hashes—pass `memo = {}` per top-level call.', 'Convert >1,000-depth linear chains into iterative `while` loops cleanly (`SystemStackError`).'],
          commonMistakes: ['Forgetting base cases (`n <= 0` for potentially negative inputs) hitting `SystemStackError`.', 'Expecting CRuby to optimize tail recursion without compile options (default raises `SystemStackError` ~10k frames).'],
          terminology: [{ term: 'SystemStackError', definition: 'Exception raised in Ruby when recursion exceeds VM call-stack depth cleanly instead of corrupting memory.' }],
          code: '# frozen_string_literal: true\ndef fib(n, m = {})\n  return n if n <= 1\n  m[n] ||= fib(n - 1, m) + fib(n - 2, m)\nend\nputs fib(10)',
          expectedOutput: '55',
          lineByLine: [{ line: 'm[n] ||= fib(n - 1, m) + fib(n - 2, m)', explanation: 'Evaluates subproblems once per integer key cleanly in `O(n)` time.' }],
          exercise: {
            title: 'Recursive Nested Array Deep Sum',
            question: 'Write `deep_sum(val)` returning `val` if `val.is_a?(Integer)` else `val.sum { |x| deep_sum(x) }`. Print `deep_sum([1, [2, [3, 4]], 5])` -> `15`.',
            requirements: ['Recursively sum nested arbitrary-depth arrays'],
            starterCode: '# frozen_string_literal: true\ndef deep_sum(v)\n  # Return v if Integer, else recurse over elements\n  0\nend\nputs deep_sum([1, [2, [3, 4]], 5])',
            hint: 'v.is_a?(Integer) ? v : v.sum { |x| deep_sum(x) }',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: '# frozen_string_literal: true\ndef deep_sum(v)\n  v.is_a?(Integer) ? v : v.sum { |x| deep_sum(x) }\nend\nputs deep_sum([1, [2, [3, 4]], 5])',
            solutionExplanation: 'Clean structural recursion handles any nesting depth naturally.'
          },
          mcqs: [
            { q: 'Why does deep naive tail recursion (`def count(n); n == 0 ? 0 : count(n - 1); end; count(50_000)`) raise `SystemStackError` in default Ruby?', opts: ['No base case', 'CRuby leaves Tail-Call Optimization disabled by default so backtraces remain intact!', 'Out of heap RAM', 'Frozen strings'], ans: 1, exp: 'Use clean iterative loops (`50_000.times` or `while`) for deep linear counts.' },
            { q: 'What happens if `memo = {}` caches `0` vs `false` using `memo[k] ||= compute()`?', opts: ['Breaks on 0', 'For `0`, `0` IS truthy in Ruby so `0 ||= ...` keeps `0`! Wait: ONLY `false`/`nil` fails `||=`, so guard boolean caches via `memo.fetch(k) { memo[k] = ... }`!', 'Breaks on negative', 'Always recomputes'], ans: 1, exp: '`memo.fetch(k) { memo[k] = val }` handles even `false`/`nil` cleanly!' },
            { q: 'What error signals infinite recursion in Ruby cleanly?', opts: ['RecursionError', '`SystemStackError: stack level too deep`', 'StackOverflowError', 'RangeError'], ans: 1, exp: 'CRuby catches VM stack limit cleanly with `SystemStackError`.' },
            { q: 'Why pass `memo = {}` default parameter rather than defining `CACHE = {}` constant across recursive solutions?', opts: ['Faster hash', 'Keeps calls isolated and avoids stale/unbounded cross-request memory leaks cleanly!', 'Syntax rule', 'Thread safety'], ans: 1, exp: 'Per-call hash scoping leaks zero memory between inputs.' },
            { q: 'How does memoizing `fib(50)` reduce calls from trillions down to ~100?', opts: ['Parallel threads', 'Each distinct sub-index `0..50` computes at most once (`O(n)` instead of `O(2^n)`)!', 'YJIT only', 'Bignum packing'], ans: 1, exp: 'Dynamic programming memoization collapses exponential overlapping trees cleanly.' }
          ]
        },
        {
          id: 'rb-oop-classes-data',
          title: 'Classes, Objects, `attr_reader` & Ruby 3.2 Immutable `Data.define` Value Objects',
          chapterTitle: 'Chapter 3: OOP, Mixins & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['initialize, instance vars @field & attr_reader / attr_accessor', 'private / protected encapsulation', 'Struct vs Ruby 3.2 immutable Data.define', '== equality customization via Value Objects'],
          shortSummary: 'Encapsulate domain invariants cleanly inside classes using `attr_reader` + `private`, and model immutable Value Objects concisely with Ruby 3.2 `Data.define`.',
          whyImportant: 'Exposing `attr_accessor` blindly invites callers to corrupt balance invariants (`acct.balance = -500`)—expose `attr_reader` + validating methods, or immutable **`Data.define(:x, :y)`**!',
          realWorldUse: 'Rails service objects (`Call.new(user).perform`), Money/Coordinate `Data.define` value types, and clean encapsulation.',
          explanation: [
            '**`Data.define(:id, :cents)`** (Ruby 3.2+) generates a frozen, pattern-matchable, value-equal (`==`) class with keyword constructor + `.with(...)` updater in 1 line!',
            'Place `private` above internal helper methods (note in Ruby, `private` allows `other.secret`? Wait: `private` forbids explicit receiver `self.helper` in older Ruby OR `other.helper` always—use `protected` when comparing two instances cleanly!).'
          ],
          howItWorks: '`Money = Data.define(:cents)` produces immutable value equality (`Money.new(5) == Money.new(5)` is `true`!).',
          syntax: 'Money = Data.define(:cents) do\n  def dollars = cents / 100.0\nend',
          keyRules: ['Prefer `attr_reader` over `attr_accessor` to protect invariants.', 'Use `Data.define` (Ruby 3.2+) for immutable value records cleanly instead of mutable `Struct`.', 'Keep `initialize` lightweight; validate bad inputs cleanly raising `ArgumentError`.'],
          commonMistakes: ['Exposing `attr_accessor` everywhere turning classes into unprotected data bags.', 'Confusing `Struct` (mutable, positional nil-defaulted!) with `Data.define` (frozen, required kwargs/args!).'],
          terminology: [{ term: 'Data.define', definition: 'Ruby 3.2+ factory creating frozen immutable value objects with value `==`, `.with`, and pattern matching.' }],
          code: '# frozen_string_literal: true\nPoint = Data.define(:x, :y) do\n  def move(dx, dy) = with(x: x + dx, y: y + dy)\nend\np1 = Point.new(x: 2, y: 3)\np2 = p1.move(5, -1)\nputs "#{p1.x},#{p1.y} -> #{p2.x},#{p2.y}"',
          expectedOutput: '2,3 -> 7,2',
          lineByLine: [{ line: 'with(x: x + dx, y: y + dy)', explanation: 'Produces updated immutable `Point` clone leaving `p1` cleanly untouched.' }],
          exercise: {
            title: 'Encapsulated Wallet Class with Validating Deposit',
            question: 'Create `class Wallet` with `attr_reader :cents`, `initialize(cents = 0)`, and `deposit(n)` raising `ArgumentError` if `n <= 0` else `@cents += n`. Test `w = Wallet.new(100); w.deposit(50); puts w.cents` -> `150`.',
            requirements: ['Use attr_reader and validating deposit cleanly'],
            starterCode: '# frozen_string_literal: true\nclass Wallet\n  attr_reader :cents\n  def initialize(cents = 0)\n    @cents = cents\n  end\n  def deposit(n)\n    # Raise ArgumentError if n <= 0, else add to @cents\n  end\nend\nw = Wallet.new(100); w.deposit(50)\nputs w.cents',
            hint: 'raise ArgumentError if n <= 0\n@cents += n',
            testCases: [{ input: '(none)', expectedOutput: '150' }],
            solutionCode: '# frozen_string_literal: true\nclass Wallet\n  attr_reader :cents\n  def initialize(cents = 0)\n    @cents = cents\n  end\n  def deposit(n)\n    raise ArgumentError if n <= 0\n    @cents += n\n  end\nend\nw = Wallet.new(100); w.deposit(50)\nputs w.cents',
            solutionExplanation: '`attr_reader` blocks external `@cents = -9` writes while `deposit` guards invariants.'
          },
          mcqs: [
            { q: 'Why did Ruby 3.2 add `Data.define(:a, :b)` alongside classic `Struct.new`?', opts: ['Faster arrays', '`Data.define` builds truly frozen immutable Value Objects missing required field errors rather than mutable nil-padded `Struct`s!', 'C extension only', 'Rails migration'], ans: 1, exp: '`Data.define` also integrates cleanly with `.with(...)` and `deconstruct_keys` pattern matching.' },
            { q: 'Wait—what surprising Ruby bug catches `def status=(v); status = v; end` vs `@status = v`?', opts: ['Syntax error', 'Without `self.status =`, bare `status = v` creates a brand-new LOCAL variable instead of calling the setter method!', 'Mutates constant', 'Freezes object'], ans: 1, exp: 'Local variable assignment shadows setter methods—write `self.prop =` or `@prop =`!' },
            { q: 'When comparing two instances inside `def <=>(other)` using an internal secret field, why mark that getter `protected` rather than `private`?', opts: ['Faster dispatch', '`private` methods cannot be called with an explicit receiver `other.secret` in Ruby—`protected` allows sibling instances to share!', 'Syntax requirement', 'No difference'], ans: 1, exp: 'Classic Ruby distinction: `protected` allows `other.method` within the class family.' },
            { q: 'Does writing `attr_reader :items` automatically prevent callers from calling `obj.items << "hack"`?!', opts: ['Yes, read-only', 'No! Rebinding is blocked, yet mutating the returned Array in-place succeeds unless `.dup` or `.freeze` guards it!', 'Raises FrozenError', 'Copies array'], ans: 1, exp: 'Return `@items.dup` or freeze internal arrays for strict encapsulation.' },
            { q: 'How does Ruby implement value equality on `Data.define(:x, :y)`?', opts: ['Reference address only', 'Compares class AND every field cleanly (`a == b` true for identical fields!)', 'Always false', 'JSON string match'], ans: 1, exp: 'Value equality makes test assertions and Set/Hash usage natural.' }
          ]
        },
        {
          id: 'rb-modules-mixins',
          title: 'Inheritance vs Composition, Modules (`include`/`prepend`/`extend`) & Duck Typing',
          chapterTitle: 'Chapter 3: OOP, Mixins & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Single inheritance (<) + super cleanly', 'Namespaces (module Billing; class Invoice)', 'Mixin order: include vs prepend vs extend', 'Polymorphism via Duck Typing (respond_to? / shared contract)'],
          shortSummary: 'Share reusable behaviors cleanly without fragile multi-level inheritance using `module` mixins (`include` / `prepend` / `extend`) and Ruby Duck Typing.',
          whyImportant: 'Ruby uses **single class inheritance** plus **`Module` mixins**: knowing `ancestors` lookup order (`prepend` wraps BEFORE the class, `include` sits AFTER it!) explains how Rails/gems hook methods cleanly!',
          realWorldUse: 'Rails `ActiveSupport::Concern`, `include Comparable` (get `<, >, ==, between?` from one `<=>`!), and clean namespaces.',
          explanation: [
            '**`include Mixin`** inserts methods right ABOVE the class in `.ancestors` (so class overrides mixin); **`prepend Mixin`** places mixin FIRST (so mixin wraps the class via `super`!).',
            '**`extend Mixin`** adds methods onto the singleton class (`User.find`, **class methods**!). And Ruby **Duck Typing** checks behavior (`can_charge?(obj)`), not brittle class pedigree!'
          ],
          howItWorks: 'Including `Comparable` and defining just `<=>` instantly grants `<`, `<=`, `==`, `>=`, `>`, and `between?` cleanly!',
          syntax: 'module Timed\n  def run = "[T]#{super}"\nend\nclass Job\n  prepend Timed\n  def run = "OK"\nend',
          keyRules: ['Include `Enumerable` (`each`) or `Comparable` (`<=>`) cleanly rather than re-implementing helpers.', 'Use `prepend` cleanly for decorator/timing wrappers calling `super`.', 'Namespace classes inside `module App::Billing` avoiding global constant collisions.'],
          commonMistakes: ['Calling `include Helper` when wanting class methods `MyClass.helper` (`include` adds instance methods; `extend` adds class methods!).', 'Mutating parent class state across unrelated mixin consumers (`@state` collisions without clear prefixes).'],
          terminology: [
            { term: 'prepend vs include vs extend', definition: '`prepend` inserts ahead of class in ancestors; `include` inserts behind class; `extend` attaches onto singleton/class methods.' },
            { term: 'Duck Typing', definition: 'Polymorphism based on what methods an object responds to rather than strict ancestor classes.' }
          ],
          code: '# frozen_string_literal: true\nmodule Prefix; def greet = "PRE:#{super}"; end\nclass Hi; prepend Prefix; def greet = "Ruby"; end\nputs "#{Hi.new.greet} | #{Hi.ancestors.take(2).join(",")}"',
          expectedOutput: 'PRE:Ruby | Prefix,Hi',
          lineByLine: [{ line: 'prepend Prefix', explanation: 'Places `Prefix` ahead of `Hi` in method lookup so `Prefix#greet` wraps `Hi#greet` via `super`!' }],
          exercise: {
            title: '`Comparable` Mixin & Duck-Type Dispatcher',
            question: 'Create `class Score` with `include Comparable`, `attr_reader :v`, `initialize(v)`, and `def <=>(o) = v <=> o.v`. Test `Score.new(10) < Score.new(20)` and `Score.new(15).between?(Score.new(10), Score.new(20))` -> `"true true"`.',
            requirements: ['Include Comparable and define <=> cleanly'],
            starterCode: '# frozen_string_literal: true\nclass Score\n  include Comparable\n  attr_reader :v\n  def initialize(v) = @v = v\n  # Define <=> comparing v and o.v\nend\nputs "#{Score.new(10) < Score.new(20)} #{Score.new(15).between?(Score.new(10), Score.new(20))}"',
            hint: 'def <=>(o) = v <=> o.v',
            testCases: [{ input: '(none)', expectedOutput: 'true true' }],
            solutionCode: '# frozen_string_literal: true\nclass Score\n  include Comparable\n  attr_reader :v\n  def initialize(v) = @v = v\n  def <=>(o) = v <=> o.v\nend\nputs "#{Score.new(10) < Score.new(20)} #{Score.new(15).between?(Score.new(10), Score.new(20))}"',
            solutionExplanation: 'Defining one `<=>` method unlocks 6 comparison operators automatically via `Comparable`!'
          },
          mcqs: [
            { q: 'Which mixin keyword places a wrapper module AHEAD of the class itself so `super` inside the module delegates DOWN to the class method?', opts: ['include', '`prepend`', 'extend', 'require'], ans: 1, exp: '`prepend` makes clean decorator wrappers without `alias_method` hacks.' },
            { q: 'If `module Loggable; def info; "OK"; end; end` is added to `class App` via `extend Loggable`, how is `.info` called?', opts: ['App.new.info', '`App.info` (`extend` mixes methods onto `App` as class/singleton methods!)', 'Loggable.info', 'Only subclasses'], ans: 1, exp: '`include` -> instance methods; `extend` -> class/object singleton methods.' },
            { q: 'What single method must your class implement after `include Comparable` to gain `<`, `<=`, `==`, `>=`, `>`, and `.between?`?', opts: ['equals?', '`<=>` (spaceship returning -1, 0, 1, or nil)', 'compare_to', 'cmp'], ans: 1, exp: '`Comparable` builds every comparison method cleanly on top of `<=>`.' },
            { q: 'Wait—inside a subclass override `def save(a, b)`, what happens if you write bare `super` vs `super()`?!', opts: ['Identical', 'Bare `super` silently forwards ALL arguments `(a, b)` automatically, whereas `super()` forwards ZERO arguments!', 'Bare super passes nil', 'super() fails'], ans: 1, exp: 'Classic Ruby subtlety: call `super()` explicitly with parentheses when passing zero args!' },
            { q: 'Why does Ruby `MyClass.ancestors` include `Kernel` and `BasicObject`?', opts: ['Compiler debug info', 'Top-level methods (`puts`, `raise`, `p`) live inside `Kernel` mixed into `Object` cleanly!', 'C pointers', 'Gem bundler list'], ans: 1, exp: 'Every `Object` inherits `Kernel` message handlers cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'rb-m3-intermediate',
      title: 'Module 3: Exceptions, Files, Dates, Regex, Concurrency & Ecosystem APIs',
      description: 'Exception handling (StandardError guard!), File/Pathname I/O, Gems/Stdlib, Time/Dates, Regex, JSON & HTTP APIs, SQLite/ActiveRecord DBs, Concurrency (Threads, Ractors, Fibers) and Metaprogramming.',
      topics: [
        {
          id: 'rb-errors-guard',
          title: 'Exception Handling (`begin`/`rescue`/`ensure`), `retry` & Custom Error Hierarchies',
          chapterTitle: 'Chapter 3: OOP, Mixins & Exceptions',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Why NEVER bare rescue Exception!! (StandardError)', 'Inline method rescue / ensure / else', 'Custom error hierarchy < StandardError', 'Bounded retry for transient glitches'],
          shortSummary: 'Catch specific failures subclassed from `StandardError`, NEVER bare `Exception` (which swallows Ctrl+C / SyntaxError / MemoryError!), and clean resources in `ensure`.',
          whyImportant: 'Classic dangerous Ruby bug: **`rescue Exception`** catches `Interrupt` (`Ctrl+C`), `SystemExit`, and `NoMemoryError`, making stuck servers unkillable—ALWAYS subclass & catch **`StandardError`** (which bare `rescue` uses by default)!',
          realWorldUse: 'Custom API client errors (`RateLimitError < StandardError`), bounded idempotent retries, and safe transactional cleanup.',
          explanation: [
            'Define domain exceptions inheriting from **`StandardError`** (`class ApiError < StandardError`), NEVER directly from `Exception`!',
            'Bare `rescue => e` defaults safely to **`rescue StandardError => e`**, whereas `rescue Exception` dangerously intercepts process shutdown signals.'
          ],
          howItWorks: '`else` inside `begin ... rescue ... else ... ensure end` runs cleanly ONLY if ZERO exceptions fired before `ensure`.',
          syntax: 'class BadInput < StandardError; end\nbegin\n  parse!(x)\nrescue BadInput => e\n  e.message\nend',
          keyRules: ['Inherit ALL custom errors from `StandardError` (never `Exception`).', 'Catch specific named error classes rather than swallowing arbitrary bugs with bare `rescue`.', 'Never use exceptions for ordinary validation flow when `nil` / Result objects clarify intent faster.'],
          commonMistakes: ['Writing `rescue Exception => e` swallowing `Ctrl+C` (`Interrupt`) and `ScriptError`/`SyntaxError`!', 'Writing `expr rescue nil` inline silencing real `NoMethodError` typos invisibly!'],
          terminology: [{ term: 'StandardError vs Exception', definition: '`StandardError` covers normal recoverable runtime errors; `Exception` sits above system interrupts, syntax errors, and OOM.' }],
          code: '# frozen_string_literal: true\nclass EmptyOrder < StandardError; end\ndef total(items)\n  raise EmptyOrder, "no items" if items.empty?\n  items.sum\nrescue EmptyOrder => e\n  "ERR:#{e.message}"\nend\nputs "#{total([])} | #{total([10, 20])}"',
          expectedOutput: 'ERR:no items | 30',
          lineByLine: [{ line: 'rescue EmptyOrder => e', explanation: 'Matches only domain empty-order failure leaving unrelated bugs unmasked.' }],
          exercise: {
            title: 'Bounded Retry & Ensure Cleanup',
            question: 'Write `run_flaky(max_tries)` simulating a failure on `tries == 1` raising `RuntimeError`, rescuing with `tries += 1; retry if tries <= max_tries`, returning `"OK_ON_#{tries}"`. Print `run_flaky(2)` -> `"OK_ON_2"`.',
            requirements: ['Use bounded retry cleanly without infinite loop'],
            starterCode: '# frozen_string_literal: true\ndef run_flaky(max_tries)\n  tries = 0\n  begin\n    tries += 1\n    raise "blip" if tries == 1\n    "OK_ON_#{tries}"\n  rescue RuntimeError\n    # Retry if tries < max_tries else re-raise\n  end\nend\nputs run_flaky(2)',
            hint: 'retry if tries < max_tries; raise',
            testCases: [{ input: '(none)', expectedOutput: 'OK_ON_2' }],
            solutionCode: '# frozen_string_literal: true\ndef run_flaky(max_tries)\n  tries = 0\n  begin\n    tries += 1\n    raise "blip" if tries == 1\n    "OK_ON_#{tries}"\n  rescue RuntimeError\n    retry if tries < max_tries\n    raise\n  end\nend\nputs run_flaky(2)',
            solutionExplanation: 'Putting `tries = 0` OUTSIDE `begin` keeps attempt count persistent across `retry` jumps cleanly.'
          },
          mcqs: [
            { q: 'Why MUST custom error classes inherit from `StandardError`, NEVER directly from `Exception`?', opts: ['Smaller object', 'Bare `rescue` catches `StandardError` subclasses ONLY—inheriting from `Exception` bypasses normal `rescue` blocks and catches Ctrl+C!', 'Requires require "error"', 'Throws NameError'], ans: 1, exp: 'Keep `Exception` solely for Ruby runtime internals (`SignalException`, `NoMemoryError`).' },
            { q: 'What bug lurks inside `foo.bar rescue 0` inline modifier expressions?', opts: ['Syntax error', 'Silently catches EVERY `StandardError` including typos (`NoMethodError`), hiding broken code cleanly!', 'Doesn’t catch RuntimeError', 'Slows loop'], ans: 1, exp: 'Always rescue explicit exception types inside structured `begin..rescue`.' },
            { q: 'When does an `else` clause inside `begin ... rescue ... else ... ensure end` run?', opts: ['Whenever error caught', 'ONLY when zero exceptions occurred inside `begin` (before `ensure` runs)!', 'Always runs', 'Syntax error'], ans: 1, exp: 'Useful to keep post-try non-error code outside the `rescue` safety net.' },
            { q: 'Inside `rescue => e; puts e.message; ...`, what re-raises the exact original exception and backtrace cleanly?', opts: ['raise e.message', 'Bare `raise` with no arguments re-throws the active exception preserving original class & stack!', 'throw e', 'retry'], ans: 1, exp: '`raise` alone rethrows unmodified exception context cleanly.' },
            { q: 'Wait—if `puts "A"; return "X"` sits in `begin` AND `ensure` executes, does `ensure` STILL run before `"X"` returns?', opts: ['No, return skips it', 'Yes! `ensure` ALWAYS runs even on `return`—and NEVER put `return` inside `ensure` itself (or it silently swallows active exceptions!!)!', 'Only on raise', 'Only files'], ans: 1, exp: 'Rule of thumb: perform cleanup only inside `ensure`, NEVER `return` from `ensure`!' }
          ]
        },
        {
          id: 'rb-files-pathname-csv',
          title: 'Files, `Pathname` API, Streaming CSV & Safe Path Boundaries',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Pathname clean composition (root / "sub" / file)', 'File.foreach streaming large files in O(1) RAM', 'Why NEVER Kernel#open or YAML.load on untrusted input!!', 'Atomic temp-write + rename / realpath containment'],
          shortSummary: 'Compose clean cross-platform paths with `Pathname`, stream large files via `File.foreach`, and block famous Ruby `Kernel#open("|cmd")` & `YAML.load` RCE vulnerabilities.',
          whyImportant: 'Two legendary Ruby RCE traps: calling **`open("|rm -rf ...")`** runs shell commands cleanly (ALWAYS use **`File.open`**!), and calling unsafe **`YAML.load`** executes arbitrary Ruby objects (use **`YAML.safe_load`**)!',
          realWorldUse: 'Safe asset imports, CSV streaming ETL (`CSV.foreach`), and verified sandboxed storage downloads.',
          explanation: [
            '**`Pathname`** (`require "pathname"`) wraps string paths in clean object methods (`dir.join("log.txt").exist?`, `.expand_path`).',
            'Never call bare `open(path)`—use explicit **`File.open`** (or `File.read`), and check **`Pathname#cleanpath` / `realpath`** containment inside storage roots cleanly!'
          ],
          howItWorks: '`File.foreach(path)` yields one line at a time without loading multi-GB logs into memory.',
          syntax: 'File.open(path, "r:UTF-8") { |f| f.each_line { |line| ... } }',
          keyRules: ['Use `File.open` / `File.read` instead of dangerous `Kernel#open` (which interprets leading `|` as a shell pipe!).', 'Use `YAML.safe_load` rather than `YAML.load` for untrusted YAML.', 'Validate canonical `Pathname#expand_path` / `realpath` prefixes on user-supplied filenames.'],
          commonMistakes: ['Calling `open(user_filename)` enabling `|whoami` arbitrary command injection!', 'Using `File.readlines(huge_csv)` causing instant OOM instead of streaming `File.foreach`!'],
          terminology: [{ term: 'Kernel#open Pipe Injection', definition: 'Historical Ruby feature where bare `open("|cmd")` spawns a subprocess—avoided completely by calling `File.open`.' }],
          code: '# frozen_string_literal: true\nrequire "pathname"\nroot = Pathname("/var/data")\ncand = (root + "../etc/passwd").cleanpath\ninside = cand.to_s.start_with?("#{root}/")\nputs "#{cand} safe=#{inside}"',
          expectedOutput: '/var/etc/passwd safe=false',
          lineByLine: [{ line: 'cand.to_s.start_with?("#{root}/")', explanation: 'Note trailing slash check prevents `/var/data_evil` prefix-spoofing!' }],
          exercise: {
            title: 'Path Traversal Containment Guard',
            question: 'Write `safe_join(base, rel)` using `Pathname` cleanly: expand `joined = (Pathname(base) + rel).cleanpath.to_s`, returning `joined` if `joined.start_with?("#{base}/")` else `"REJECT"`. Print calls on `("/srv/docs", "a/b.txt")` and `("/srv/docs", "../../etc")`!',
            requirements: ['Require pathname, cleanpath, and verify trailing slash boundary'],
            starterCode: '# frozen_string_literal: true\nrequire "pathname"\ndef safe_join(base, rel)\n  # Return clean path only if strictly inside "#{base}/"\n  "REJECT"\nend\nputs "#{safe_join("/srv/docs", "a/b.txt")} | #{safe_join("/srv/docs", "../../etc")}"',
            hint: 'p = (Pathname(base) + rel).cleanpath.to_s; p.start_with?("#{base}/") ? p : "REJECT"',
            testCases: [{ input: '(none)', expectedOutput: '/srv/docs/a/b.txt | REJECT' }],
            solutionCode: '# frozen_string_literal: true\nrequire "pathname"\ndef safe_join(base, rel)\n  p = (Pathname(base) + rel).cleanpath.to_s\n  p.start_with?("#{base}/") ? p : "REJECT"\nend\nputs "#{safe_join("/srv/docs", "a/b.txt")} | #{safe_join("/srv/docs", "../../etc")}"',
            solutionExplanation: 'Trailing slash prevents `/srv/docs2` siblings matching `start_with?` falsely.'
          },
          mcqs: [
            { q: 'Why do security scanners flag calling bare `open(filename)` instead of `File.open(filename)` in Ruby?', opts: ['Slower syscall', '`Kernel#open` executes shell subprocesses if `filename` starts with `"|"` (Remote Code Execution)!', 'Deprecated syntax', 'Blocks UTF-8'], ans: 1, exp: 'Use `File.open` / `URI.open` explicitly instead.' },
            { q: 'Which YAML parser method prevents attackers executing arbitrary Ruby objects from untrusted `.yml` configs?', opts: ['YAML.parse', 'YAML.safe_load(yaml_str)', 'YAML.load_file', 'YAML.dump'], ans: 1, exp: 'Always use `YAML.safe_load` when parsing external/untrusted YAML.' },
            { q: 'Why append trailing slash `"/srv/uploads/"` inside `path.start_with?(root + "/")` path checks?', opts: ['URL consistency', 'Prevents sibling directories like `"/srv/uploads_secret/key"` passing `start_with?("/srv/uploads")`!', 'POSIX error', 'Windows only'], ans: 1, exp: 'Always terminate root directory checks cleanly with `/`.' },
            { q: 'How do you read a 4GB server access log line-by-line in Ruby using tiny constant memory?', opts: ['File.read.lines', '`File.foreach(path) { |line| ... }`', 'IO.readlines', 'StringIO.new'], ans: 1, exp: '`File.foreach` yields streaming chunks cleanly.' },
            { q: 'What convenience class lets you combine path segments with `/` operator (`Pathname("/app") / "tmp" / "a.log"`)?', opts: ['FilePath', 'Pathname (`require "pathname"`)', 'DirPath', 'StringPath'], ans: 1, exp: '`Pathname` makes filesystem composition expressive and cross-platform.' }
          ]
        },
        {
          id: 'rb-dates-time-regex',
          title: 'Time/Dates (`Time`, `Date`, `utc`), String Encodings & Safe Regex (`\\A...\\z` Trap!)',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Ruby Regex Trap: ^/$ match newlines!! ALWAYS use \\A and \\z!', 'Regexp.match? (zero MatchData allocation)', 'Time.now.utc & ISO-8601 formatting', 'Numeric time helpers vs plain seconds arithmetic'],
          shortSummary: 'Stop classic Ruby validation bypasses by replacing `^`/`$` with `\\A`/`\\z`, inspect UTC `Time` cleanly with ISO-8601, and optimize hot checks via `.match?`.',
          whyImportant: 'FAMOUS RUBY SECURITY TRAP: `^` and `$` match **line boundaries (`\\n`)**, NOT start/end of string—so `"admin\\n<script>" =~ /^[a-z]+$/` PASSES cleanly!! ALWAYS write **`\\A...\\z`**!!',
          realWorldUse: 'Rails `validates :username, format: { with: /\\A[a-z0-9_]+\\z/ }` (Rails raises `ArgumentError` if you accidentally use `^`/`$`!), UTC timestamps.',
          explanation: [
            'In Ruby Regex, `^` matches after ANY `\\n` and `$` matches before ANY `\\n`—use **`\\A`** (absolute start) and **`\\z`** (absolute end, never `\\Z` which still allows a trailing `\\n`!) for EVERY validation regex!',
            'Use **`regex.match?(str)`** for boolean checks (skips allocating `MatchData` / `$~` globals!).'
          ],
          howItWorks: '`Time.utc(2026, 6, 1).iso8601` prints canonical UTC timestamps safe for JSON/DB persistence.',
          syntax: '/\\A[a-z0-9_]{3,16}\\z/.match?(username)',
          keyRules: ['ALWAYS use `\\A...\\z` (NEVER `^...$` or `\\Z`) for full-string regex validation in Ruby!', 'Use `Regexp#match?` when you don’t need capture groups (`$1`/`m[:name]`).', 'Store and compare backend `Time` strictly in `.utc`, converting to local zones strictly in UI presentation.'],
          commonMistakes: ['Validating usernames/URLs using `/^[a-z]+$/` letting attackers sneak `\\n<bad_payload>` right past validation!', 'Using `\\Z` thinking it matches end-of-string (`\\Z` STILL matches before a final newline!).'],
          terminology: [{ term: '\\A and \\z Anchors', definition: 'Strict start-of-string and end-of-string Ruby regex anchors (unlike multiline `^` / `$`).' }],
          code: '# frozen_string_literal: true\nrequire "time"\nstrict = /\\A[a-z]+\\z/.match?("ruby\\n")\nloose  = /^[a-z]+$/.match?("ruby\\n")\nputs "strict=#{strict} loose=#{loose} utc=#{Time.utc(2026, 1, 2).strftime("%Y-%m-%d")}"',
          expectedOutput: 'strict=false loose=true utc=2026-01-02',
          lineByLine: [{ line: '/\\A[a-z]+\\z/.match?("ruby\\n")', explanation: 'Correctly rejects strings hiding trailing newlines unlike `^/$`.' }],
          exercise: {
            title: 'Strict `\\A...\\z` Slug Validator & Capture Extractor',
            question: 'Write `valid_slug?(s)` matching `/\\A[a-z0-9-]+\\z/.match?(s)`, test `"rb-3"` (true) vs `"rb-3\\n"` (false), and extract version from `"v2.4"` using `m = /\\Av(?<maj>\\d+)\\.(?<min>\\d+)\\z/.match("v2.4")`. Print `"true false 2:4"`.',
            requirements: ['Use strict \\A...\\z anchors and named capture groups'],
            starterCode: '# frozen_string_literal: true\ndef valid_slug?(s)\n  # Use strict \\A...\\z anchor\n  false\nend\nm = /\\Av(?<maj>\\d+)\\.(?<min>\\d+)\\z/.match("v2.4")\nputs "#{valid_slug?("rb-3")} #{valid_slug?("rb-3\\n")} #{m[:maj]}:#{m[:min]}"',
            hint: '/\\A[a-z0-9-]+\\z/.match?(s)',
            testCases: [{ input: '(none)', expectedOutput: 'true false 2:4' }],
            solutionCode: '# frozen_string_literal: true\ndef valid_slug?(s)\n  /\\A[a-z0-9-]+\\z/.match?(s)\nend\nm = /\\Av(?<maj>\\d+)\\.(?<min>\\d+)\\z/.match("v2.4")\nputs "#{valid_slug?("rb-3")} #{valid_slug?("rb-3\\n")} #{m[:maj]}:#{m[:min]}"',
            solutionExplanation: '`\\A` and `\\z` cleanly block trailing newline smuggle bugs while named captures `(?<maj>...)` make matches readable.'
          },
          mcqs: [
            { q: 'Why does Rails throw an error on `validates :email, format: { with: /^...$/ }` forcing `\\A...\\z`?!', opts: ['Style preference only', 'Ruby `^` and `$` always treat `\\n` as line breaks, allowing `"good\\nevil"` to bypass validation cleanly!', 'Regex speed', 'UTF-8 syntax'], ans: 1, exp: 'ALWAYS anchor full-string validations with `\\A` and `\\z`!' },
            { q: 'Even between `\\Z` and `\\z`, which one rejects a trailing newline `"abc\\n"`?', opts: ['Both', '`\\z` ONLY! (`\\Z` matches right BEFORE a trailing `\\n`!)', 'Neither', 'Only UTF-8'], ans: 1, exp: 'Always pick lowercase `\\z` for exact end-of-string!' },
            { q: 'Why call `regex.match?(str)` instead of `regex =~ str` or `regex.match(str)` when only true/false matters?', opts: ['Supports backrefs', 'Skips allocating a `MatchData` object and modifying global `$~` cleanly!', 'Auto-compiles regex', 'Catches errors'], ans: 1, exp: 'Zero allocation predicate check cleanly.' },
            { q: 'How do you access a named capture `(?<year>\\d{4})` from `m = re.match(text)`?', opts: ['m.year', '`m[:year]` (after guarding `return nil unless m`!)', 'm.get("year")', '$year'], ans: 1, exp: 'Symbol indexing `m[:year]` reads named captures cleanly.' },
            { q: 'Why convert user/system timestamps via `.utc` before persisting to DB or logs?', opts: ['Faster sorting', 'Avoids ambiguity across DST transitions ("fall back" duplicate local hours!) and distributed server timezones!', 'Shorter ISO string', 'SQLite limit'], ans: 1, exp: 'Store UTC everywhere; localize solely in frontend UI.' }
          ]
        },
        {
          id: 'rb-json-http-apis',
          title: 'JSON Serialization, `Net::HTTP` Timeouts & REST Client Safety',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['JSON.parse(raw, symbolize_names: true) vs JSON.generate', 'Never Net::HTTP.get without open_timeout & read_timeout!', 'Checking Net::HTTPSuccess (4xx/5xx do not raise in Net::HTTP!)', 'Bounded retries with jitter on idempotent GETs'],
          shortSummary: 'Parse JSON safely into symbolized Hashes (`symbolize_names: true`) and guard `Net::HTTP` calls with explicit timeouts and `is_a?(Net::HTTPSuccess)` status validation.',
          whyImportant: 'Watch out: Ruby `Net::HTTP.get_response` returns an object—NOT an exception—on **HTTP 404 or 500**!! Always inspect **`res.is_a?(Net::HTTPSuccess)`** and configure `open_timeout` + `read_timeout`!',
          realWorldUse: 'Shopify/Stripe Ruby webhook clients, Faraday middleware stacks, and REST microservice integrations.',
          explanation: [
            'Pass **`symbolize_names: true`** into `JSON.parse` cleanly whenever keys map into internal Ruby kwargs/pattern matches (`JSON.parse(raw, symbolize_names: true)`—only on trusted bounded schemas; avoid unbounded atom creation on arbitrary user keys in older Rubies though Ruby 2.2+ GCs dynamic Symbols!).',
            'Always set BOTH `http.open_timeout = 3` AND `http.read_timeout = 10` on `Net::HTTP` sockets—never trust 60s defaults!'
          ],
          howItWorks: '`JSON.generate(obj)` never mutates keys while handling nested `Array`/`Hash` payloads smoothly.',
          syntax: 'data = JSON.parse(raw, symbolize_names: true)\nres.is_a?(Net::HTTPSuccess)',
          keyRules: ['Set explicit `open_timeout` and `read_timeout` on ALL `Net::HTTP` / Faraday requests.', 'Check `res.is_a?(Net::HTTPSuccess)` (or status `200..299`) explicitly—4xx/5xx do NOT raise in `Net::HTTP`!', 'Validate `JSON::ParserError` around untrusted HTTP response bodies cleanly.'],
          commonMistakes: ['Assuming `res = Net::HTTP.get_response(uri)` succeeded without checking `res.is_a?(Net::HTTPSuccess)` — then crashing inside `JSON.parse(html_502_page)`!', 'Omitting `open_timeout`/`read_timeout` pinning Puma server threads for 60+ seconds per hang!'],
          terminology: [{ term: 'symbolize_names: true', definition: '`JSON.parse` option converting JSON object string keys cleanly into Ruby `:symbols` for pattern matching and `.dig`.' }],
          code: '# frozen_string_literal: true\nrequire "json"\nraw = \'{"user":{"name":"Ada","role":"pro"}}\'\ndata = JSON.parse(raw, symbolize_names: true)\nputs "#{data.dig(:user, :name)}:#{data.dig(:user, :role)}"',
          expectedOutput: 'Ada:pro',
          lineByLine: [{ line: 'JSON.parse(raw, symbolize_names: true)', explanation: 'Produces symbol-keyed Ruby Hashes matching idiomatic `:symbol` access.' }],
          exercise: {
            title: 'Guarded JSON Decoder & Safe Status Router',
            question: 'Write `decode_user(raw)` parsing JSON (`symbolize_names: true`), returning `"#{d[:id]}:#{d[:ok]}"` or `"BAD_JSON"` if `JSON::ParserError` rescues. Run `' + "'" + '{"id":5,"ok":true}' + "'" + '` and `"{bad"`. Print `"5:true | BAD_JSON"`.',
            requirements: ['Rescue JSON::ParserError specifically and use symbolize_names: true'],
            starterCode: '# frozen_string_literal: true\nrequire "json"\ndef decode_user(raw)\n  # Parse JSON with symbolize_names: true and rescue JSON::ParserError\n  "BAD_JSON"\nend\nputs "#{decode_user(\'{"id":5,"ok":true}\')} | #{decode_user("{bad")}"',
            hint: 'd = JSON.parse(raw, symbolize_names: true); "#{d[:id]}:#{d[:ok]}"\nrescue JSON::ParserError\n  "BAD_JSON"',
            testCases: [{ input: '(none)', expectedOutput: '5:true | BAD_JSON' }],
            solutionCode: '# frozen_string_literal: true\nrequire "json"\ndef decode_user(raw)\n  d = JSON.parse(raw, symbolize_names: true)\n  "#{d[:id]}:#{d[:ok]}"\nrescue JSON::ParserError\n  "BAD_JSON"\nend\nputs "#{decode_user(\'{"id":5,"ok":true}\')} | #{decode_user("{bad")}"',
            solutionExplanation: 'Rescuing `JSON::ParserError` cleanly protects parsers from non-JSON HTML error pages.'
          },
          mcqs: [
            { q: 'Wait—what happens when `Net::HTTP.get_response(uri)` receives an HTTP `500 Internal Server Error`?', opts: ['Raises Net::HTTPError', 'Returns a `Net::HTTPInternalServerError` response object normally WITHOUT raising—so you MUST check `res.is_a?(Net::HTTPSuccess)`!', 'Retries 3 times', 'Returns nil'], ans: 1, exp: 'Never treat non-nil `get_response` as automatic HTTP 200 success!' },
            { q: 'Why MUST every `Net::HTTP` client in Puma/Sidekiq configure `open_timeout` and `read_timeout` explicitly?', opts: ['Enables gzip', 'Default 60-second read timeouts tie up finite Puma worker threads across hung upstream APIs taking down the app!', 'TLS requirement', 'Reduces JSON size'], ans: 1, exp: 'Fast-fail (e.g. `open_timeout = 3, read_timeout = 8`) preserves worker capacity cleanly.' },
            { q: 'Why pass `symbolize_names: true` into `JSON.parse(body, symbolize_names: true)`?', opts: ['Runs 10x faster', 'Matches standard Ruby `:symbol` Hashes (`data.dig(:user, :id)` & pattern matching `in { id: }`)!', 'Strips nulls', 'Converts ints'], ans: 1, exp: 'Harmonizes decoded payloads with Ruby keyword/symbol idioms.' },
            { q: 'Wait—what happens if you pass `JSON.parse("null")` cleanly vs `JSON.load("null")`?', opts: ['Both crash', '`JSON.load` behaves like unsafe Marshal/unserialize on special Ruby class tags in legacy formats—ALWAYS prefer `JSON.parse`!', 'JSON.parse raises on valid JSON', 'No difference'], ans: 1, exp: 'Stick strictly to `JSON.parse` & `JSON.generate` on untrusted network payloads.' },
            { q: 'Should your API client retry HTTP `400 Bad Request` or `401 Unauthorized` 3 times?', opts: ['Yes, always', 'No! Deterministic 4xx client errors fail identically every attempt—retry only network timeouts, 429, or 5xx!', 'Only with POST', 'With JSON.generate'], ans: 1, exp: 'Avoid burning quota and latency retrying client-side errors.' }
          ]
        },
        {
          id: 'rb-db-sqlite-activerecord',
          title: 'Database Connectivity, Parameterized SQL Queries & N+1 Query Defense',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Never interpolate "#{param}" inside .where(...) SQL strings!!', 'Placeholder binding (? or :named)', 'ActiveRecord eager loading (.includes) vs N+1 loop traps', 'Transactional updates (ActiveRecord::Base.transaction)'],
          shortSummary: 'Prevent SQL injection strictly via `?` / `:name` bindings, keep multi-step financial writes atomic in DB transactions, and squash N+1 loops using batched `WHERE IN` / `.includes`.',
          whyImportant: 'FAMOUS RAILS / RUBY VULNERABILITY: **`User.where("email = \'#{params[:email]}\'")`** enables full **SQL Injection**—always write **`User.where(email: params[:email])`** or **`User.where("age >= ?", min)`**!!',
          realWorldUse: 'Rails ActiveRecord, Sequel dataset queries, and financial ledger SQL transactions.',
          explanation: [
            '**NEVER** interpolate `#{...}` variables into SQL strings (even inside `.order(...)` or `.where(...)`!). Pass Hash criteria (`where(role: r)`) or `?` placeholders (`where("score > ?", s)`). For dynamic `.order(col)`, strictly allowlist `col` against an explicit `%w[created_at score]` list!',
            'Spot N+1 queries whenever looping `orders.each { |o| puts o.user.name }`—eager-load `.includes(:user)` (or batch `WHERE id IN (...)`) cleanly!'
          ],
          howItWorks: 'Always batch-fetch parent records (`users_by_id`) before iterating child orders so query count stays constant `O(1)` (`2` queries instead of `N+1`).',
          syntax: 'User.where("score >= ? AND active = ?", min, true)',
          keyRules: ['Use parameterized Hash/placeholder queries (`?` / `:key`) everywhere—NEVER `#{}` SQL interpolation.', 'Allowlist sort columns & directions strictly against static constants (`ALLOWED_SORTS.fetch(key)`).', 'Wrap multi-table balance/inventory mutations inside explicit DB transactions.'],
          commonMistakes: ['Thinking Rails protects `User.order("#{params[:sort]} DESC")` automatically (`order()` accepts raw SQL fragments allowing SQLi unless allowlisted!).', 'Triggering N+1 SQL queries inside JSON serializers / ERB views!'],
          terminology: [{ term: 'SQL Order-By Allowlist', definition: 'Mapping user sort strings exclusively via fixed hash/array lookup (`ALLOWED.fetch(col, "id")`) because SQL placeholders cannot parameterize column identifiers.' }],
          code: '# frozen_string_literal: true\nALLOWED = { "pts" => "score DESC", "new" => "created_at DESC" }.freeze\ndef safe_sort(k) = ALLOWED.fetch(k, "id ASC")\nputs "#{safe_sort("pts")} | #{safe_sort("1; DROP TABLE users")}"',
          expectedOutput: 'score DESC | id ASC',
          lineByLine: [{ line: 'ALLOWED.fetch(k, "id ASC")', explanation: 'Completely neutralizes SQL injection inside ORDER BY clauses via static allowlist.' }],
          exercise: {
            title: 'Allowlisted Query Sorter & Parameterized Tuple Builder',
            question: 'Write `build_filter(role, sort_key)` using `SORTS = { "az" => "name ASC", "top" => "pts DESC" }.freeze`. Return `["role = ?", [role], SORTS.fetch(sort_key, "id ASC")]`. Print result for `("pro", "bad")` formatted as `"#{sql} #{binds[0]} #{order}"` -> `"role = ? pro id ASC"`.',
            requirements: ['Separate SQL string ? placeholder from bind array and allowlist sort column'],
            starterCode: '# frozen_string_literal: true\nSORTS = { "az" => "name ASC", "top" => "pts DESC" }.freeze\ndef build_filter(role, sort_key)\n  # Return [placeholder_sql, [role], safe_order_clause]\n  ["", [], ""]\nend\nsql, binds, order = build_filter("pro", "bad")\nputs "#{sql} #{binds[0]} #{order}"',
            hint: '["role = ?", [role], SORTS.fetch(sort_key, "id ASC")]',
            testCases: [{ input: '(none)', expectedOutput: 'role = ? pro id ASC' }],
            solutionCode: '# frozen_string_literal: true\nSORTS = { "az" => "name ASC", "top" => "pts DESC" }.freeze\ndef build_filter(role, sort_key)\n  ["role = ?", [role], SORTS.fetch(sort_key, "id ASC")]\nend\nsql, binds, order = build_filter("pro", "bad")\nputs "#{sql} #{binds[0]} #{order}"',
            solutionExplanation: 'Keeps user data in separate bind variables while allowlisting SQL identifiers strictly.'
          },
          mcqs: [
            { q: 'Why does `User.order(params[:sort])` STILL expose SQL Injection in Rails/Sequel even though `.where(email: ...)` is safe?', opts: ['Bug in ActiveRecord', 'SQL `ORDER BY` accepts raw column expressions rather than bound literal values—ALWAYS map `params[:sort]` through a strict static allowlist Hash!', 'Only SQLite', 'Needs freeze'], ans: 1, exp: 'Never forward raw strings into `.order()`, `.select()`, `.group()`, or `.pluck()`!' },
            { q: 'What causes an N+1 query inside `posts.each { |p| puts p.author.name }`?', opts: ['Ruby loops slowly', 'Fetching 50 `posts` runs 1 query, then lazy-loading `p.author` fires 50 extra SQL queries unless eager-loaded via `.includes(:author)`!', 'Missing index', 'Frozen array'], ans: 1, exp: 'Use `Post.includes(:author)` (or Bullet gem in dev/test!) to catch N+1 immediately.' },
            { q: 'What happens if `ActiveRecord::Base.transaction do ... raise CustomErr ... end` fires midway through debiting Account A before crediting B?', opts: ['A loses money', 'The transaction cleanly issues `ROLLBACK`, reverting Account A back to original state before re-raising `CustomErr`!', 'Commits A only', 'Swallows CustomErr'], ans: 1, exp: 'Any uncaught exception rolling out of `transaction` triggers automatic SQL rollback cleanly.' },
            { q: 'Wait—what happens if you mistakenly write `rescue ActiveRecord::Rollback`? No—if you rescue an exception INSIDE `transaction` WITHOUT re-raising, does the DB roll back?', opts: ['Yes always', 'No! Swallowing an exception inside `transaction` makes Ruby think the block SUCCEEDED and COMMITS partial changes—only uncaught exceptions (or `raise ActiveRecord::Rollback`) abort it!', 'Slows lock', 'Syntax error'], ans: 1, exp: 'Never swallow DB failures silently inside `transaction` blocks!' },
            { q: 'How do you batch-update/read 1 million DB rows in Ruby without loading 1M objects into RAM at once?', opts: ['User.all.each', '`User.find_each(batch_size: 1000)` / cursor pagination (`WHERE id > last_id LIMIT 1000`)!', 'User.to_a', 'sort_by'], ans: 1, exp: 'Keyset/cursor batching keeps Ruby worker RAM steady (`< 100MB`).' }
          ]
        },
        {
          id: 'rb-concurrency-threads-ractor-fiber',
          title: 'Concurrency: MRI GVL/GIL, I/O `Thread`s, `Fiber` Scheduler & Ruby 3 `Ractor`s',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['CRuby GVL releases during blocking I/O & sleeps!', 'Mutex synchronization for shared state', 'Non-blocking Fibers & Fiber.scheduler (Falcon / Async gem)', 'Ruby 3.0+ Ractors true parallel CPU isolation (shareable objects)'],
          shortSummary: 'Understand how CRuby’s GVL runs I/O Threads concurrently (while protecting shared state via `Mutex`), asynchronous non-blocking `Fiber`s, and isolated parallel `Ractor` actors.',
          whyImportant: 'Crucial concurrency distinction in CRuby: `Thread`s speed up **network/HTTP/DB I/O** greatly (because C sockets release the GVL!), whereas CPU-heavy work needs **`Ractor`s** or multi-process workers (Puma)!',
          realWorldUse: 'Puma multi-threaded I/O pools, `Async` / `Falcon` Fiber HTTP servers, and multi-core `Ractor` compute pools.',
          explanation: [
            '**CRuby Threads** share heap memory cleanly while holding the **GVL** (`Global VM Lock`) during pure Ruby execution—yet release the GVL cleanly on sockets/DB/sleep so 10 concurrent API fetches overlap!',
            '**`Fiber`** is a lightweight cooperative coroutine (`Fiber.yield` / `.resume`) powering non-blocking Async servers, while **`Ractor`** gives Actor-style parallel CPU execution isolating mutable objects (`Ractor.make_shareable`).'
          ],
          howItWorks: 'Wrap EVERY shared mutable write (`counter += 1`, `hash[k] = v`) across threads inside a **`Mutex#synchronize { ... }`**!',
          syntax: 'lock = Mutex.new\nt = Thread.new { lock.synchronize { count += 1 } }\nt.join',
          keyRules: ['ALWAYS synchronize shared mutable arrays/hashes/counters between `Thread`s via `Mutex#synchronize` (the GVL does NOT make compound ops like `x += 1` atomic!).', 'Call `t.join` (or `t.value`) to wait and surface thread exceptions cleanly.', 'Use multi-process Puma / `Ractor`s rather than `Thread`s for pure CPU-bound math.'],
          commonMistakes: ['Assuming Ruby’s GVL makes `shared_counter += 1` thread-safe across Threads (`count += 1` reads, adds, then writes across VM pre-emption!).', 'Never calling `.join` leaving background thread exceptions unseen cleanly!'],
          terminology: [
            { term: 'GVL (Global VM Lock)', definition: 'CRuby lock allowing one Thread to execute Ruby VM opcodes at a time while releasing during external blocking I/O.' },
            { term: 'Ractor', definition: 'Ruby 3 actor primitive running isolated Ruby execution in true OS multi-core parallelism without GVL contention.' }
          ],
          code: '# frozen_string_literal: true\nlock = Mutex.new\nsum = 0\n[10, 20, 30].map { |v| Thread.new { lock.synchronize { sum += v } } }.each(&:join)\nputs sum',
          expectedOutput: '60',
          lineByLine: [{ line: 'lock.synchronize { sum += v }', explanation: 'Prevents read-modify-write race conditions even under CRuby VM time-slicing!' }],
          exercise: {
            title: 'Cooperative `Fiber` Generator Sequence',
            question: 'Create a `Fiber.new` generator yielding `10`, `20`, `30` via `Fiber.yield` cleanly, pull 3 values with `f.resume`, and print them space-separated (`"10 20 30"`).',
            requirements: ['Use Fiber.new, Fiber.yield, and f.resume cleanly'],
            starterCode: '# frozen_string_literal: true\nf = Fiber.new do\n  # Yield 10, 20, 30 cleanly\nend\nputs "#{f.resume} #{f.resume} #{f.resume}"',
            hint: 'Fiber.yield 10; Fiber.yield 20; 30',
            testCases: [{ input: '(none)', expectedOutput: '10 20 30' }],
            solutionCode: '# frozen_string_literal: true\nf = Fiber.new do\n  Fiber.yield 10\n  Fiber.yield 20\n  30\nend\nputs "#{f.resume} #{f.resume} #{f.resume}"',
            solutionExplanation: '`Fiber` suspends stack execution cleanly at each `Fiber.yield` and returns its final expression `30` on the 3rd resume.'
          },
          mcqs: [
            { q: 'Does CRuby’s GVL eliminate the need for `Mutex#synchronize` around `total += amount` between two Threads?!', opts: ['Yes, GVL locks all ops', 'NO! CRuby switches threads between VM instructions (`get`, `+`, `set`), causing lost updates without `Mutex`!', 'Only on arrays', 'Ruby 3 fixed automatically'], ans: 1, exp: 'Read-modify-write (`+=`, `||=`) MUST always be guarded by `Mutex` across threads!' },
            { q: 'Why do multi-threaded Ruby `Net::HTTP` API calls STILL run ~5x faster concurrently despite the CRuby GVL?', opts: ['Runs on JVM', 'CRuby releases the GVL while waiting on OS network/socket/DB I/O syscalls cleanly!', 'Compiler removes GVL', 'Uses Ractors'], ans: 1, exp: 'GVL blocks parallel CPU Ruby opcodes, NOT concurrent waiting I/O.' },
            { q: 'Which Ruby 3 feature unlocks true multi-core parallel CPU computation via isolated message passing without shared mutable memory?', opts: ['Fiber', '`Ractor` (`Ractor.new` + `send`/`receive`)', 'Proc', 'Mutex'], ans: 1, exp: '`Ractor` passes shareable/frozen values or moves objects cleanly across independent GVL-free execution units.' },
            { q: 'What happens when calling `Fiber.resume` again AFTER a `Fiber` block already finished returning its final value?', opts: ['Restarts block', 'Raises `FiberError: attempt to resume a terminated fiber` (check `f.alive?` first)!', 'Returns nil', 'Yields nil'], ans: 1, exp: 'Fibers are single-run stateful coroutines.' },
            { q: 'Why does Puma (with `Thread` pool + `workers` cluster mode) scale Ruby web apps well?', opts: ['Runs JS inside', 'Threads handle concurrent I/O per worker while separate `workers` processes bypass the GVL across CPU cores!', 'Uses Fibers only', 'Skips Bundler'], ans: 1, exp: 'Process workers scale CPU cores cleanly while thread pools saturate I/O wait.' }
          ]
        },
        {
          id: 'rb-metaprogramming-clean-idioms',
          title: 'Metaprogramming (`define_method`, `public_send`) & Clean Ruby Best Practices',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['public_send vs unsafe send (private bypass!)', 'define_method dynamic helpers vs method_missing', 'Why define respond_to_missing? if writing method_missing', 'Never eval() or send(user_input)!!'],
          shortSummary: 'Wield Ruby metaprogramming responsibly: generate explicit methods with `define_method`, dispatch safely using `public_send`, and forbid `eval(user_input)` or unsafe `send`.',
          whyImportant: 'DANGEROUS RUBY TRAP: **`obj.send(user_input)`** invokes **`private`** methods AND even `Kernel#eval` / `system`!! ALWAYS allowlist dynamic method dispatches AND use **`public_send`**!',
          realWorldUse: 'Rails dynamic DSL builders (`define_method`), clean polymorphic adapters (`public_send`), and RuboCop hygiene.',
          explanation: [
            '**`define_method`** defines real inspectable methods directly at class load time (zero `method_missing` overhead and clean stack traces!).',
            'Never dispatch unvalidated user strings into `.send(name)`—use an explicit allowlist + **`public_send`** so `private` helpers and `Kernel` globals stay protected!'
          ],
          howItWorks: '`Object#public_send` refuses to invoke private/protected internals cleanly unlike `Object#send`.',
          syntax: 'ALLOWED = %i[upper lower].freeze\nres = ALLOWED.include?(op) ? obj.public_send(op) : raise("Blocked")',
          keyRules: ['Use `public_send` + explicit allowlist—NEVER raw `.send(untrusted)`!', 'Prefer `define_method` over `method_missing` whenever keys are known at load time.', 'Always pair any custom `method_missing` override with a matching `respond_to_missing?`.'],
          commonMistakes: ['Calling `obj.send(params[:action])` allowing callers to run `obj.send(:instance_eval, ...)` or `private` methods!', 'Implementing `method_missing` WITHOUT `respond_to_missing?` breaking `method(:name)` and RSpec checks!'],
          terminology: [{ term: 'public_send vs send', definition: '`public_send` respects private/protected encapsulation whereas `send` bypasses all visibility checks.' }],
          code: '# frozen_string_literal: true\nclass Badge\n  %w[info warn].each { |lvl| define_method("#{lvl}?") { lvl == @t } }\n  def initialize(t) = @t = t\nend\nb = Badge.new("warn")\nputs "#{b.info?} #{b.warn?}"',
          expectedOutput: 'false true',
          lineByLine: [{ line: 'define_method("#{lvl}?")', explanation: 'Generates concrete predicate methods once cleanly without `method_missing` reflection.' }],
          exercise: {
            title: 'Allowlisted Safe `public_send` Dispatcher',
            question: 'Write `run_op(str, op)` with `OPS = %i[upcase reverse].freeze`: convert `sym = op.to_sym`; return `str.public_send(sym)` only if `OPS.include?(sym)` else `"DENIED"`. Print calls on `("ruby", "upcase")` and `("ruby", "system")` -> `"RUBY | DENIED"`.',
            requirements: ['Check allowlist and call public_send cleanly'],
            starterCode: '# frozen_string_literal: true\nOPS = %i[upcase reverse].freeze\ndef run_op(str, op)\n  # Verify op.to_sym in OPS then call str.public_send(sym)\n  "DENIED"\nend\nputs "#{run_op("ruby", "upcase")} | #{run_op("ruby", "system")}"',
            hint: 'sym = op.to_sym\nOPS.include?(sym) ? str.public_send(sym) : "DENIED"',
            testCases: [{ input: '(none)', expectedOutput: 'RUBY | DENIED' }],
            solutionCode: '# frozen_string_literal: true\nOPS = %i[upcase reverse].freeze\ndef run_op(str, op)\n  sym = op.to_sym\n  OPS.include?(sym) ? str.public_send(sym) : "DENIED"\nend\nputs "#{run_op("ruby", "upcase")} | #{run_op("ruby", "system")}"',
            solutionExplanation: 'Allowlisting + `public_send` blocks calling dangerous private or inherited `Kernel` methods.'
          },
          mcqs: [
            { q: 'Why does `user.send(param)` introduce severe risk compared to `user.public_send(param)` + an allowlist?', opts: ['Slower lookup', '`Object#send` bypasses `private` encapsulation AND can invoke `Kernel#eval` / `system` / `exit` inherited via Object!', 'Fails on Symbols', 'No arguments allowed'], ans: 1, exp: 'Never pass unvalidated strings into `.send`—use allowlists + `.public_send`!' },
            { q: 'When writing dynamic DSL wrappers in Ruby, why prefer `define_method` over `method_missing`?', opts: ['No closure capture', '`define_method` creates real fast methods inspectable by `.methods`, docs, and backtraces without catching typos silently!', 'Required by Ruby 3', 'Avoids modules'], ans: 1, exp: 'Save `method_missing` strictly for open-ended dynamic proxy names.' },
            { q: 'Wait—if you DO implement `method_missing`, what partner method MUST accompany it?', opts: ['missing_ok?', '`respond_to_missing?(method_name, include_private = false)`', 'has_method?', 'check_missing'], ans: 1, exp: 'Keeps `obj.respond_to?(:dyn_name)` and `obj.method(:dyn_name)` working seamlessly!' },
            { q: 'Why avoid dynamically calling `.to_sym` on millions of unbounded attacker-controlled HTTP parameter strings in legacy Rubies or unlimited caches?', opts: ['Syntax error', 'Modern CRuby (2.2+) garbage-collects dynamic symbols, YET converting huge untrusted strings unnecessarily pollutes memory—use String keys for untrusted input!', 'Freezes strings', 'Breaks Rails'], ans: 1, exp: 'Keep `:symbols` cleanly for bounded code-defined identifiers and allowlists.' },
            { q: 'What security hazard lurks in `eval("Config::#{user_input}")` when loading a plugin class dynamically?', opts: ['Slow parse', 'Arbitrary code execution! Look up pre-registered class maps (`HANDLERS.fetch(key)`) instead of string `eval` or unchecked `constantize`!', 'Case sensitive', 'Frozen error'], ans: 1, exp: 'Static Hash lookup maps replace `eval` and `constantize(user_str)` cleanly.' }
          ]
        },
        {
          id: 'rb-strings-heredoc-utf8',
          title: 'UTF-8 Strings, Squiggly Heredoc (`<<~TXT`), `%w`/`%i` & Format Discipline',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Squiggly heredoc <<~TXT stripping shared indentation', 'Single-quoted literal heredoc <<~\'TXT\'', 'String#delete_prefix / delete_suffix vs tr/gsub', 'Encoding UTF-8 safety & bytesize vs length'],
          shortSummary: 'Write multi-line SQL/JSON snippets cleanly without ugly indentation leaks via squiggly heredocs (`<<~SQL`), and replace fragile `gsub` prefix cuts with exact `.delete_prefix`!',
          whyImportant: 'Calling `"/api/v1/api".gsub("/api", "")` accidentally strips `"/api"` EVERYWHERE in the string—Ruby’s **`delete_prefix("/api")`** safely strips leading prefixes ONCE cleanly!',
          realWorldUse: 'Readable ActiveRecord multi-line raw SQL blocks (`<<~SQL`), URL path normalization (`delete_prefix`), and clean formatting.',
          explanation: [
            '**`<<~SQL ... SQL`** (squiggly heredoc) strips the common leading whitespace indent automatically so multi-line strings stay aligned cleanly inside deeply nested methods!',
            'Prefer **`delete_prefix` / `delete_suffix`** over `sub(/^.../, "")` or `gsub`, and inspect character length (`length`) vs raw byte count (`bytesize`) cleanly.'
          ],
          howItWorks: 'Prefix literal heredocs with single quotes (`<<~\'TXT\'`) whenever `#{}` interpolation should stay literal.',
          syntax: 'sql = <<~SQL.strip\n  SELECT id FROM users\nSQL',
          keyRules: ['Always use `<<~` squiggly heredoc over unindented `<<` heredocs.', 'Use `delete_prefix` / `delete_suffix` rather than regex or `chomp` when removing known literal substrings.', 'Use `String#split` limit or `strip` cleanly over hand-written whitespace loops.'],
          commonMistakes: ['Calling `str.gsub(prefix, "")` deleting interior substrings instead of `str.delete_prefix(prefix)`.', 'Calling `str.tr("ab", "x")` forgetting `tr` replaces CHARACTER-BY-CHARACTER (`a->x, b->x`), not substring `"ab"`!'],
          terminology: [{ term: 'Squiggly Heredoc (<<~)', definition: 'Indented multi-line string literal stripping minimum shared leading whitespace automatically.' }],
          code: '# frozen_string_literal: true\nmsg = <<~TXT.strip\n  Hello\n  Ruby\nTXT\nputs "#{msg.gsub("\\n", "|")} #{ "/api/users".delete_prefix("/api") }"',
          expectedOutput: 'Hello|Ruby /users',
          lineByLine: [{ line: '"/api/users".delete_prefix("/api")', explanation: 'Safely removes leading `"/api"` once without corrupting interior substrings.' }],
          exercise: {
            title: 'Squiggly Heredoc & Exact Prefix/Suffix Trim',
            question: 'Write `clean_route(p)` calling `p.strip.delete_prefix("/v1").delete_suffix("/")` cleanly, then print `clean_route("  /v1/items/ ")` -> `"/items"`.',
            requirements: ['Use delete_prefix and delete_suffix cleanly'],
            starterCode: '# frozen_string_literal: true\ndef clean_route(p)\n  # Strip spaces, leading "/v1", and trailing "/"\n  ""\nend\nputs clean_route("  /v1/items/ ")',
            hint: 'p.strip.delete_prefix("/v1").delete_suffix("/")',
            testCases: [{ input: '(none)', expectedOutput: '/items' }],
            solutionCode: '# frozen_string_literal: true\ndef clean_route(p)\n  p.strip.delete_prefix("/v1").delete_suffix("/")\nend\nputs clean_route("  /v1/items/ ")',
            solutionExplanation: 'Literal prefix/suffix stripping is clearer and faster than compiling regular expressions.'
          },
          mcqs: [
            { q: 'Why does `<<~SQL` beat `<<-SQL` for clean multi-line strings inside indented Ruby methods?', opts: ['Encrypts quotes', '`<<~` automatically removes shared leading whitespace indentation from every line cleanly!', 'Converts UTF-8', 'Runs faster'], ans: 1, exp: 'Squiggly heredocs keep code indentation clean without extra runtime spaces.' },
            { q: 'What bug hits `"api/api/v1".sub("api/", "")` vs `.delete_prefix("api/")` when input is `"users/api/v1"`?', opts: ['No difference', '`.sub("api/", "")` deletes `"api/"` from the MIDDLE of `"users/api/v1"` leaving `"users/v1"`, whereas `delete_prefix` matches strictly at index 0!', 'Deletes everything', 'Raises error'], ans: 1, exp: '`delete_prefix` / `delete_suffix` match only exact start/end anchors cleanly.' },
            { q: 'Wait—what does `"banana".tr("an", "x")` output vs `.gsub("an", "x")`?', opts: ['Both "bxxa"', '`.tr` translates EACH char (`a->x, n->x` = `"bxxxxa"`) whereas `.gsub` replaces substring `"an"` (`"bxxa"`)!', 'Both error', 'Reverses string'], ans: 1, exp: '`tr` maps character sets (`tr("a-z", "A-Z")`); `gsub` replaces patterns!' },
            { q: 'Which check accurately inspects byte size for an HTTP `Content-Length` header in Ruby for `"café"`?', opts: ['"café".length (4 chars!)', '`"café".bytesize` (`5` UTF-8 bytes!)', '"café".size', '"café".count'], ans: 1, exp: '`Content-Length` measures bytes (`bytesize`), not character count (`length`).' },
            { q: 'How do you disable `#{...}` interpolation inside a squiggly heredoc?', opts: ['Add `\\` everywhere', 'Single-quote the delimiter: `<<~\'EOF\' ... EOF`!', 'Use `r` prefix', 'Only `<<` supports it'], ans: 1, exp: '`<<~\'TAG\'` behaves like single-quoted literals cleanly.' }
          ]
        },
        {
          id: 'rb-sets-ranges-structs',
          title: 'Set Algebra (`Set`), Endless Ranges & OpenStruct Warning vs Struct/Hash',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['O(1) Set intersection (&), union (|), difference (-)', 'Endless (10..) and beginless (..5) ranges cleanly', 'Why NEVER OpenStruct (method cache invalidation!)', 'Array#bsearch binary search O(log n)'],
          shortSummary: 'Compute `O(1)` membership and clean set algebra (`&`, `|`, `-`) with `Set`, run `O(log n)` binary searches via `Array#bsearch`, and avoid slow `OpenStruct`.',
          whyImportant: 'Notice `OpenStruct` dynamically redefines methods on Ruby’s global VM cache, disabling YJIT optimizations—replace it cleanly with `Data.define` or `Struct(..., keyword_init: true)`!',
          realWorldUse: 'Permission diff checks (`req_scopes - user_scopes`), sorted timestamp `bsearch`, and tag intersection filters.',
          explanation: [
            '**`Set`** (`require "set"`—autoloaded in Ruby 3.2+) supports crisp math operators: intersection **`&`**, union **`|`**, difference **`-`**, and subset **`<=`**!',
            '**`sorted_arr.bsearch { |x| x >= target }`** runs fast C-level binary search in **`O(log n)`** cleanly without writing off-by-one loop bounds!'
          ],
          howItWorks: 'Always verify collections are ALREADY sorted before calling `bsearch` (note `find-minimum` vs `find-any` modes in Ruby `bsearch`!).',
          syntax: 'missing = required_set - granted_set\nhit = sorted.bsearch { |x| x >= 25 }',
          keyRules: ['Use `Set` for `.include?` inside loops and permission comparisons (`&`, `-`).', 'Replace `OpenStruct` cleanly with `Data.define`, `Struct`, or symbolized Hashes.', 'Remember Ruby `bsearch` find-minimum mode returns the FIRST element matching true on monotonic `[false..false, true..true]`.'],
          commonMistakes: ['Writing `tags.include?(t)` on a 10,000-element Array inside a loop (`O(n^2)`!) instead of a `Set` (`O(n)`).', 'Using `OpenStruct.new(hash)` in hot loops or Rails models hurting YJIT speed and raising RuboCop warnings.'],
          terminology: [{ term: 'Array#bsearch Monotonic Mode', definition: 'Passes a predicate returning true once sorted values pass a threshold, finding the smallest qualifying entry in `O(log n)`.' }],
          code: '# frozen_string_literal: true\nrequire "set"\nneed = Set[:read, :write, :export]\nhave = Set[:read, :export]\nmissing = (need - have).to_a\nfirst_ge = [10, 20, 35, 50].bsearch { |n| n >= 25 }\nputs "#{missing.join(",")} #{first_ge}"',
          expectedOutput: 'write 35',
          lineByLine: [{ line: '(need - have)', explanation: 'Clean O(n) set difference identifying missing scopes concisely.' }],
          exercise: {
            title: 'Permission Diff (`Set`) & `bsearch` Threshold Lookup',
            question: 'Compute overlap `shared = (Set[1, 2, 3] & Set[2, 3, 4]).to_a.sort` and `hit = [5, 12, 18, 30].bsearch { |x| x >= 15 }`. Print `"#{shared.join(",")} #{hit}"` -> `"2,3 18"`.',
            requirements: ['Use Set & intersection and Array#bsearch cleanly'],
            starterCode: '# frozen_string_literal: true\nrequire "set"\n# Intersect sets and binary search >= 15\nputs ""',
            hint: 'shared = (Set[1, 2, 3] & Set[2, 3, 4]).to_a.sort\nhit = [5, 12, 18, 30].bsearch { |x| x >= 15 }\nputs "#{shared.join(",")} #{hit}"',
            testCases: [{ input: '(none)', expectedOutput: '2,3 18' }],
            solutionCode: '# frozen_string_literal: true\nrequire "set"\nshared = (Set[1, 2, 3] & Set[2, 3, 4]).to_a.sort\nhit = [5, 12, 18, 30].bsearch { |x| x >= 15 }\nputs "#{shared.join(",")} #{hit}"',
            solutionExplanation: 'Combines crisp `Set` algebra with `O(log n)` binary search.'
          },
          mcqs: [
            { q: 'What operator computes elements present in `Set A` that are NOT in `Set B`?', opts: ['A / B', '`A - B` (clean set difference operator!)', 'A ^ B', 'A % B'], ans: 1, exp: '`A - B` returns missing items; `A ^ B` returns symmetric difference.' },
            { q: 'Why does Ruby `bsearch` offer a 1-arg true/false predicate `{ |x| x >= target }` cleanly?', opts: ['Linear scan', 'Find-minimum binary search returns the LEFTMOST element where a monotonic condition flips from false to true in `O(log n)`!', 'Hashes array', 'Only ints'], ans: 1, exp: 'Requires collection to be partitioned `[false..., true...]` under predicate.' },
            { q: 'Why does RuboCop / official Ruby docs recommend replacing `OpenStruct` cleanly?', opts: ['Cannot nest', '`OpenStruct` invalidates Ruby global VM inline method caches on initialization and exposes memory-churn vectors!', 'Deprecated entirely', 'Lacks equality'], ans: 1, exp: 'Choose `Data.define` (immutable) or `Struct` / Hash instead.' },
            { q: 'What does `arr[2..]` (Ruby 2.6+ endless range slicing) extract cleanly from `[10, 20, 30, 40]`?', opts: ['SyntaxError', '`[30, 40]` (all elements from index 2 through the end!)', '[10, 20]', '[20, 30]'], ans: 1, exp: 'Endless `(2..)` and beginless `(..1)` ranges make sub-array slicing super crisp.' },
            { q: 'What speed gain makes checking `valid_ids.include?(id)` on `Set` beats `Array` cleanly at `N = 50,000`?', opts: ['No gain', 'O(1) hash lookup per check vs O(n) linear scan—saving tens of seconds on batch validation loops!', 'Uses less RAM', 'Parallelized'], ans: 1, exp: 'Convert repeated membership lookup lists into `Set` once upfront.' }
          ]
        },
        {
          id: 'rb-sorting-algorithms-stdlib',
          title: 'Multi-Key Sorting (`sort_by`, `min_by`, `<=>`), Chunking & Enumerator Tools',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Multi-key sort_by { |u| [-u[:pts], u[:name]] }', 'top-K via max_by(k) / min_by(k) heap optimization!', 'chunk / slice_when / each_cons / each_slice', 'each_with_object clean accumulation'],
          shortSummary: 'Write fast multi-criteria sorts with `sort_by` tuples, grab top-K items cleanly with `.max_by(k)` in O(n log k), and slice sliding windows with `each_cons` / `each_slice`.',
          whyImportant: 'Calling **`rows.max_by(5, &:score)`** computes the top 5 leaderboard rows without allocating a full `O(n log n)` sorted array, AND **`each_cons(2)`** compares consecutive log entries cleanly in 1 line!',
          realWorldUse: 'Leaderboards (`sort_by { |x| [-x[:score], x[:name]] }`), batch SQL inserts (`each_slice(500)`), and sliding-window metrics (`each_cons`).',
          explanation: [
            'Pass tuple arrays into **`sort_by { |u| [-u[:score], u[:name]] }`** for multi-column ascending/descending ties cleanly!',
            'Batch huge operations cleanly with **`each_slice(N)`** (non-overlapping chunks) and inspect adjacent items with **`each_cons(2)`** (sliding windows!).'
          ],
          howItWorks: '`rows.group_by(&:role).transform_values(&:size)` counts per category clearly cleanly (note `group_by` + `tally` cover 90% of reporting loops!).',
          syntax: 'top2 = players.max_by(2) { |p| p[:pts] }\nids.each_slice(100) { |batch| bulk_insert(batch) }',
          keyRules: ['Use `max_by(k)` / `min_by(k)` cleanly whenever selecting top/bottom K without full sorting.', 'Use `each_slice` for chunked API/DB batches (never manual index slices!).', 'Use negative signs `-num` carefully inside `sort_by` (for Strings descending, compare via `.sort` custom `<=>` since `-string` does not exist!).'],
          commonMistakes: ['Writing `rows.sort_by(&:pts).reverse.take(5)` allocating a whole sorted copy when `rows.max_by(5, &:pts)` works cleanly in one call!', 'Confusing `each_slice(2)` (disjoint `[1,2], [3,4]`) with `each_cons(2)` (overlapping `[1,2], [2,3], [3,4]`).'],
          terminology: [
            { term: 'each_slice vs each_cons', definition: '`each_slice(n)` partitions into disjoint fixed chunks; `each_cons(n)` slides overlapping windows of size `n`.' }
          ],
          code: '# frozen_string_literal: true\nrows = [{ n: "zoe", p: 10 }, { n: "ada", p: 20 }, { n: "bob", p: 20 }]\nordered = rows.sort_by { |r| [-r[:p], r[:n]] }\nwins = [1, 3, 6].each_cons(2).map { |a, b| b - a }\nputs "#{ordered.map { |r| r[:n] }.join(",")} | #{wins.join(",")}"',
          expectedOutput: 'ada,bob,zoe | 2,3',
          lineByLine: [{ line: 'rows.sort_by { |r| [-r[:p], r[:n]] }', explanation: 'Descending points primary key, alphabetical name secondary tie-breaker cleanly!' }],
          exercise: {
            title: 'Multi-Key Leaderboard & Sliding Delta Calculator',
            question: 'Sort `players = [{ n: "bo", p: 5 }, { n: "al", p: 9 }, { n: "cy", p: 9 }]` by `[-p, n]`, join names with `,`, and append top score (`max_by`) printing `"al,cy,bo top=al"`.',
            requirements: ['Use sort_by tuple and max_by cleanly'],
            starterCode: '# frozen_string_literal: true\nplayers = [{ n: "bo", p: 5 }, { n: "al", p: 9 }, { n: "cy", p: 9 }]\n# Sort by [-p, n] and find top name with min_by/max_by\nputs ""',
            hint: 's = players.sort_by { |r| [-r[:p], r[:n]] }\ntop = players.min_by { |r| [-r[:p], r[:n]] }\nputs "#{s.map { |r| r[:n] }.join(",")} top=#{top[:n]}"',
            testCases: [{ input: '(none)', expectedOutput: 'al,cy,bo top=al' }],
            solutionCode: '# frozen_string_literal: true\nplayers = [{ n: "bo", p: 5 }, { n: "al", p: 9 }, { n: "cy", p: 9 }]\ns = players.sort_by { |r| [-r[:p], r[:n]] }\ntop = players.min_by { |r| [-r[:p], r[:n]] }\nputs "#{s.map { |r| r[:n] }.join(",")} top=#{top[:n]}"',
            solutionExplanation: 'Notice using matching sort key `[-p, n]` inside `min_by` breaks ties deterministically too!'
          },
          mcqs: [
            { q: 'Distinguish `[1, 2, 3, 4].each_slice(2).to_a` vs `.each_cons(2).to_a`:', opts: ['Identical', '`each_slice` emits disjoint `[[1, 2], [3, 4]]`; `each_cons` emits sliding windows `[[1, 2], [2, 3], [3, 4]]`!', 'Reversed order', 'Drops 4'], ans: 1, exp: 'Batch chunks = `each_slice`; moving windows = `each_cons`.' },
            { q: 'How does `items.max_by(3, &:score)` optimize retrieving the top 3 items cleanly?', opts: ['Requires sorted input', 'Uses an `O(n log k)` bounded heap without sorting all `n` entries cleanly!', 'Returns 3 booleans', 'Random sample'], ans: 1, exp: 'Huge win on large log streams when only the top 3–10 entries matter.' },
            { q: 'What happens if a tie happens between strings in `sort_by { |u| [u[:score], u[:name]] }` vs descending name?', opts: ['Write `-u[:name]`', 'Strings don’t negate with `-`: either implement `<=>` directly inside `.sort` or negate numeric fields only!', 'String#neg', 'Uses UTF-8 bytes'], ans: 1, exp: 'For mixed descending strings, write `a[:name] <=> b[:name]` or reverse in `sort`.' },
            { q: 'Wait—why does `Enumerable#sort` NOT promise stable preservation on ties across arbitrary identical-key inputs before checking `sort_by.with_index`?', opts: ['Uses bubble sort', 'Quicksort isn’t stable! To make ANY `sort_by` 100% deterministic stable on ties, tie-break with `.each_with_index.sort_by { |x, idx| [key(x), idx] }`!', 'Ruby sorts backwards', 'Modifies hash'], ans: 1, exp: 'Adding `.with_index` index makes any Ruby `sort_by` strictly deterministic and stable!' },
            { q: 'What single method splits an array cleanly into groups whenever an adjacent predicate flips (`[1,2,4,5,6].slice_when { |a, b| b != a + 1 }`)?', opts: ['partition', '`slice_when` (grouping consecutive runs `[[1,2], [4,5,6]]` cleanly!)', 'chunk_by', 'tally'], ans: 1, exp: '`slice_when` splits consecutive sequence runs effortlessly!' }
          ]
        },
        {
          id: 'rb-refinements-dsls',
          title: 'Blocks in DSLs (`instance_eval`), Refinements vs Monkey-Patching & Safety',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Why global monkey-patching Integer/String breaks dependencies!', 'Scoped Refinements (refine String do ... end; using MyRef)', 'Builder DSLs with explicit block param (yield self) over instance_eval traps', 'Freeze & defensive copying discipline'],
          shortSummary: 'Build clean domain DSLs by passing `yield self` into blocks (keeping outer caller `self` intact!), and scope stdlib extensions safely via **Refinements** instead of global monkey patches.',
          whyImportant: 'Classic Ruby pitfall: using **`instance_eval(&block)`** inside a DSL hijacks `self` inside caller blocks, breaking `@my_controller_ivars` & helper methods silently! Passing **`yield builder`** cleanly avoids this trap!',
          realWorldUse: 'Clean Rake/RSpec/FactoryBot DSLs, safe `using StrHelpers` Refinements without polluting global String across gems.',
          explanation: [
            '**Global Monkey-Patching** (`class String; def slug ...`) collides unpredictably across gems—prefer plain helper functions OR file-scoped **Refinements (`module SlugRef; refine String do ... end; end` + `using SlugRef`)**!',
            'Prefer **`yield config`** cleanly (`Router.draw { |r| r.get "/up" }`) over `instance_eval` unless you intentionally accept arity-0 DSL blocks without outer `self` references.'
          ],
          howItWorks: '`using MyRefinement` applies strictly lexically within that file/module scope—leaving third-party gems 100% untouched.',
          syntax: 'module TagRef\n  refine String { def tag = "##{self}" }\nend',
          keyRules: ['Prefer passing `yield self` to DSL blocks (`|cfg|`) over `instance_eval` so outer ivars/helpers keep working.', 'Scope core extensions cleanly inside `refine ... using` instead of global monkey-patching.', 'Test Refinement boundaries cleanly when extracting shared utilities into gems.'],
          commonMistakes: ['Using `instance_eval(&block)` inside a controller/view helper causing `@user` inside `{ get "/me", user: @user }` to become `nil` because `self` changed!!'],
          terminology: [
            { term: 'Ruby Refinement', definition: 'Lexically scoped extension (`refine Class` + `using Mod`) avoiding global monkey-patching conflicts.' },
            { term: 'instance_eval self Trap', definition: 'Overwriting `self` inside a caller’s block breaks access to enclosing `@instance_variables` and private helpers.' }
          ],
          code: '# frozen_string_literal: true\nclass RouteCfg\n  attr_reader :paths\n  def initialize = @paths = []\n  def get(p) = (@paths << p)\n  def self.build; c = new; yield c; c.paths; end\nend\nroutes = RouteCfg.build { |r| r.get "/health"; r.get "/v1" }\nputs routes.join(",")',
          expectedOutput: '/health,/v1',
          lineByLine: [{ line: 'c = new; yield c; c.paths', explanation: 'Yields explicit `r` builder keeping caller `self` completely intact!' }],
          exercise: {
            title: 'Scoped Refinement + Yielded DSL Configurator',
            question: 'Build `Cfg.make { |c| c.set(:env, "prod"); c.set(:port, 8080) }` saving settings into a Hash via `yield c`, and print `"#{res[:env]}:#{res[:port]}"` -> `"prod:8080"`.',
            requirements: ['Use explicit yield builder cleanly without instance_eval'],
            starterCode: '# frozen_string_literal: true\nclass Cfg\n  attr_reader :opts\n  def initialize = @opts = {}\n  def set(k, v) = (@opts[k] = v)\n  # Define self.make returning c.opts after yielding c\nend\nres = Cfg.make { |c| c.set(:env, "prod"); c.set(:port, 8080) }\nputs "#{res[:env]}:#{res[:port]}"',
            hint: 'def self.make; c = new; yield c; c.opts; end',
            testCases: [{ input: '(none)', expectedOutput: 'prod:8080' }],
            solutionCode: '# frozen_string_literal: true\nclass Cfg\n  attr_reader :opts\n  def initialize = @opts = {}\n  def set(k, v) = (@opts[k] = v)\n  def self.make; c = new; yield c; c.opts; end\nend\nres = Cfg.make { |c| c.set(:env, "prod"); c.set(:port, 8080) }\nputs "#{res[:env]}:#{res[:port]}"',
            solutionExplanation: 'Explicit block parameter `|c|` avoids outer `@ivar` capture confusion while still feeling expressive.'
          },
          mcqs: [
            { q: 'Why does `instance_eval(&block)` inside a DSL cause mysterious `nil` bugs when users write `Route.draw { get @admin_prefix }`?', opts: ['Syntax error', '`instance_eval` swaps `self` to the Router object so `@admin_prefix` looks up on Router instead of the outer controller!', 'Freezes strings', 'Drops block args'], ans: 1, exp: 'Prefer `yield router` (`|r| r.get @admin_prefix`) keeping outer `self` clean!' },
            { q: 'How do Ruby Refinements solve library monkey-patching conflicts cleanly?', opts: ['Disable String', '`using Mod` activates `refine` methods strictly within the lexical file/class where activated—gems never see them!', 'Compiles C extensions', 'Global aliases'], ans: 1, exp: 'Zero global namespace pollution across dependencies.' },
            { q: 'Inside `class A; def build(&blk); blk.arity == 0 ? instance_eval(&blk) : yield(self); end`, what handles BOTH styles cleanly?', opts: ['Always fail', 'Checking `blk.arity` supports clean 1-arg `|cfg|` OR zero-arg configuration blocks intentionally!', 'Never check arity', 'Only yield'], ans: 1, exp: 'Wait: document clearly if zero-arg uses `instance_eval` because outer `@ivars` still won’t bind!' },
            { q: 'Why did classic Rails/ActiveSupport monkey patches historically carry maintenance risk for plain Ruby libraries?', opts: ['Faster load', 'Redefining core `Hash#slice` or `Array#to_s` globally changes behavior in unrelated gems unexpectedly!', 'Breaks integers', 'Requires YJIT'], ans: 1, exp: 'Standalone libraries should never mutate core stdlib classes globally.' },
            { q: 'Notice `method(:foo).source_location` cleanly reveals what during confusing DSL debugging?', opts: ['CPU cycles', 'Exact `[file_path, line_number]` where dynamic/monkey-patched method `foo` was actually defined!', 'Heap bytes', 'Git author'], ans: 1, exp: 'Invaluable `irb`/`rails c` superpower tracking where a mystery method came from!' }
          ]
        },
        {
          id: 'rb-queues-caching-redis',
          title: 'Caching (`fetch`), Stampede Locks, Background Jobs (`Sidekiq`) & Idempotency',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Cache-aside pattern with finite TTL', 'Why pass IDs (not ActiveRecord objects!) to Sidekiq/ActiveJob!', 'Idempotent job design (at-least-once delivery!)', 'Negative caching & cache stampede defense'],
          shortSummary: 'Speed up reads with cache-aside TTL wrappers, keep Sidekiq/ActiveJob payloads tiny JSON IDs (never raw objects!), and write idempotent retry-safe background jobs.',
          whyImportant: 'Sidekiq runs jobs cleanly via JSON over Redis—passing non-JSON Ruby objects fails AND guarantees **"at-least-once"** execution, meaning EVERY background job MUST tolerate running twice safely (**Idempotency**)!!',
          realWorldUse: 'Rails `Rails.cache.fetch(key, expires_in: 5.minutes)`, Sidekiq worker pipelines, and Stripe webhook deduplication.',
          explanation: [
            '**Cache-Aside (`fetch`)**: return cached hit if valid `now < exp`; otherwise recompute cleanly under TTL. Add jitter or mutex locks to prevent synchronized DB cache stampedes!',
            '**Background Workers**: enqueue primitive `JSON`-safe arguments (`perform_later(user.id)`), reload committed state safely inside the job (note DB `after_commit`!), and make retries idempotent!'
          ],
          howItWorks: 'Enqueuing inside a SQL transaction BEFORE `COMMIT` lets fast Sidekiq workers wake up BEFORE the row is visible in Postgres (`RecordNotFound`) — always use **`after_commit`** or enqueue outside the DB transaction!',
          syntax: 'Rails.cache.fetch("top", expires_in: 300) { query_top }',
          keyRules: ['Pass ONLY simple JSON primitives (`user_id`, `order_id`) to Sidekiq/ActiveJob workers.', 'Enqueue background jobs cleanly in **`after_commit`** (NEVER `after_save` inside open DB transactions!).', 'Design workers cleanly to be **idempotent** (`find_or_create_by` / status guard) against duplicate execution.'],
          commonMistakes: ['Calling `SendEmailJob.perform_async(order.id)` inside `after_save` BEFORE PostgreSQL commits (Sidekiq pops it in 1ms and crashes with `RecordNotFound`!).', 'Sending duplicate payment confirmation emails when Sidekiq retries after a transient error!'],
          terminology: [
            { term: 'after_commit Enqueue Rule', definition: 'Delaying Sidekiq job dispatch until the SQL transaction commits so workers never race uncommitted rows.' },
            { term: 'At-Least-Once Idempotency', definition: 'Guaranteeing a job yields exact single effect even if worker restarts run the same job payload twice.' }
          ],
          code: '# frozen_string_literal: true\nstore = { "cfg" => { val: "v1", exp: 200 } }\ndef fetch_ttl(s, k, now, ttl)\n  hit = s[k]\n  return "HIT:#{hit[:val]}" if hit && now < hit[:exp]\n  val = yield; s[k] = { val: val, exp: now + ttl }; "MISS:#{val}"\nend\nputs "#{fetch_ttl(store, "cfg", 150, 60) { "x" }} #{fetch_ttl(store, "cfg", 210, 60) { "v2" }}"',
          expectedOutput: 'HIT:v1 MISS:v2',
          lineByLine: [{ line: 'return "HIT:#{hit[:val]}" if hit && now < hit[:exp]', explanation: 'Clean TTL guard returning cached hits without recomputing expensive queries.' }],
          exercise: {
            title: 'Idempotent Ledger Worker Simulator',
            question: 'Write `process_once(seen_ids, order_id)` using a `Set`: if `seen_ids.include?(order_id)` return `"SKIP"`, else `seen_ids.add(order_id); "CHARGED"`. Run `[10, 10, 11]` printing `"CHARGED SKIP CHARGED"`.',
            requirements: ['Use Set idempotency deduplication cleanly'],
            starterCode: '# frozen_string_literal: true\nrequire "set"\nseen = Set.new\ndef process_once(seen, id)\n  # Return "SKIP" if seen else add and return "CHARGED"\n  "SKIP"\nend\nputs [10, 10, 11].map { |id| process_once(seen, id) }.join(" ")',
            hint: 'return "SKIP" if seen.include?(id)\nseen.add(id)\n"CHARGED"',
            testCases: [{ input: '(none)', expectedOutput: 'CHARGED SKIP CHARGED' }],
            solutionCode: '# frozen_string_literal: true\nrequire "set"\nseen = Set.new\ndef process_once(seen, id)\n  return "SKIP" if seen.include?(id)\n  seen.add(id)\n  "CHARGED"\nend\nputs [10, 10, 11].map { |id| process_once(seen, id) }.join(" ")',
            solutionExplanation: 'Unique deduplication keys guarantee retries never double-charge or spam duplicates cleanly.'
          },
          mcqs: [
            { q: 'Why does calling `ReceiptMailerJob.perform_later(order.id)` inside Rails `after_save` intermittently crash Sidekiq with `ActiveRecord::RecordNotFound`?!', opts: ['JSON bug', 'Sidekiq pops and runs the job milliseconds BEFORE the SQL transaction finishes committing—use `after_commit` instead!', 'Redis drops integers', 'Thread limit'], ans: 1, exp: 'Enqueuing inside open transactions creates a classic DB visibility race condition!' },
            { q: 'Why should Sidekiq workers receive primitive IDs (`42`) instead of serialized complex objects?', opts: ['Larger memory', 'Redis uses pure JSON strings AND objects go stale while waiting in a busy queue!', 'Ruby forbids serialization', 'Faster HTTP'], ans: 1, exp: 'Workers fetch fresh authoritative DB state cleanly by ID.' },
            { q: 'Notice Sidekiq pledges **at-least-once** delivery rather than exactly-once: what MUST every worker guarantee?', opts: ['No SQL writes', 'Idempotent execution (re-running with the same ID produces no duplicate charges/records)!', 'Zero retries', 'Mutex globally'], ans: 1, exp: 'Pair unique DB constraints (`UNIQUE(idempotency_key)`) with guard checks cleanly.' },
            { q: 'When Redis holds a hot 60-second dashboard cache that expires under 400 req/s traffic, what protects PostgreSQL cleanly?', opts: ['Disable Redis', 'Race-condition TTL lock (`race_condition_ttl` in Rails.cache / singleflight lock) serving slightly stale value to 399 requests while 1 rebuilds!', 'Longer query', 'Use OpenStruct'], ans: 1, exp: 'Prevents thundering cache-stampede DB spikes gracefully.' },
            { q: 'Why add small random jitter onto batch cache TTL expirations (`300 + rand(0..30)`)?', opts: ['Security', 'Spreads cache rebuild spikes evenly over time instead of all keys expiring simultaneously!', 'JSON order', 'Saves Redis bytes'], ans: 1, exp: 'Jitter smooths cache refresh load reliably.' }
          ]
        },
        {
          id: 'rb-testing-mocks-fakes',
          title: 'Testing Discipline: RSpec/Minitest Doubles, In-Memory Fakes & Time Freezing',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Why preferring In-Memory Fakes / verified doubles over blind mocks!', 'RSpec instance_double verifying real method signatures', 'Deterministic injected clocks (now: Time.current) over flaky sleep!', 'Avoiding shared mutable state across test examples'],
          shortSummary: 'Write fast, reliable Ruby tests using deterministic In-Memory Fakes, verified `instance_double` contracts instead of fragile mocks, and injected clocks instead of `sleep`.',
          whyImportant: 'Classic fragile test mistake: stubbing a deleted method name with an unverified `double(chrg: true)` passes all unit specs while **crashing in production**!! Use **`instance_double`** or working **In-Memory Fakes**!',
          realWorldUse: 'Fast 5,000-test RSpec suites, Rails `travel_to(Time.utc(...))` time tests, and clean Gateway Fakes.',
          explanation: [
            '**Verified Doubles & Fakes**: `instance_double(PaymentGateway, charge: true)` verifies that `PaymentGateway` ACTUALLY defines `#charge` with matching arity—OR even better, implement a tiny `FakeGateway` class tested against the same contract!',
            'Inject `clock:` (`now = clock.call`) instead of `sleep(0.5)` so expiry tests run in microseconds deterministically.'
          ],
          howItWorks: 'Keep test objects isolated cleanly inside local factory helpers rather than mutating shared global `$fixtures`.',
          syntax: 'class FakeClock; def initialize(t) = @t = t; def now = @t; end',
          keyRules: ['Use `instance_double` (verified) over raw unverified `double` in RSpec.', 'Prefer simple stateful In-Memory Fakes over over-mocked expectations tied to internal calls.', 'Inject clock dependencies cleanly rather than calling `sleep` inside tests.'],
          commonMistakes: ['Writing `sleep(1.1)` inside unit tests testing 1-second token expiration (adds minutes to CI AND flakes on busy CPUs!).', 'Mocking out the unit under test’s own helper methods masking real bugs.'],
          terminology: [{ term: 'Verified Double (instance_double)', definition: 'RSpec double verifying at test runtime that stubbed methods actually exist with matching argument counts on the real class.' }],
          code: '# frozen_string_literal: true\nclass FakeMailer\n  attr_reader :sent\n  def initialize = @sent = []\n  def send_mail(to, sub) = (@sent << "#{to}:#{sub}")\nend\nm = FakeMailer.new; m.send_mail("a@b.io", "Hi")\nraise "Fail" unless m.sent == ["a@b.io:Hi"]\nputs "TEST_OK:#{m.sent[0]}"',
          expectedOutput: 'TEST_OK:a@b.io:Hi',
          lineByLine: [{ line: '@sent << "#{to}:#{sub}"', explanation: 'In-memory Fake captures clean observable behavior surviving internal refactors!' }],
          exercise: {
            title: 'Clock-Injected Expiry Checker + Fake Notifier',
            question: 'Write `expired?(exp_ms, now:)` returning `now >= exp_ms`. Test `expired?(500, now: 499)` (`false`) and `expired?(500, now: 500)` (`true`), printing `"false true"`.',
            requirements: ['Use clean keyword clock parameter now: cleanly without sleep'],
            starterCode: '# frozen_string_literal: true\ndef expired?(exp_ms, now: Time.now.to_i)\n  # Compare now >= exp_ms\n  false\nend\nputs "#{expired?(500, now: 499)} #{expired?(500, now: 500)}"',
            hint: 'now >= exp_ms',
            testCases: [{ input: '(none)', expectedOutput: 'false true' }],
            solutionCode: '# frozen_string_literal: true\ndef expired?(exp_ms, now: Time.now.to_i)\n  now >= exp_ms\nend\nputs "#{expired?(500, now: 499)} #{expired?(500, now: 500)}"',
            solutionExplanation: 'Defaulting `now:` to real time in production while injecting integers in tests eliminates flaky sleeps completely.'
          },
          mcqs: [
            { q: 'Why does RSpec `instance_double(StripeClient, bill: true)` catch bugs missed by plain `double(bill: true)`?', opts: ['Runs HTTP call', 'Checks `StripeClient` actually defines `#bill` cleanly—failing the test immediately if renamed to `#charge`!', 'Faster specs', 'Saves DB queries'], ans: 1, exp: 'Unverified mocks drift silently out of sync with real refactored classes.' },
            { q: 'Why inject a `clock:` argument (or use Rails `travel_to`) instead of calling `sleep(2)` in expiration specs?', opts: ['Ruby sleep broken', 'Zero-wait tests execute deterministically in `< 0.1ms` with zero CI CPU timing flakes!', 'Avoids UTC', 'Thread limit'], ans: 1, exp: 'Time injection prevents both slow suites and flaky failures.' },
            { q: 'Why verify state via an `InMemoryStore` Fake (`store.sent.size == 1`) over mocking `.expect(repo).to receive(:insert_sql).once`?', opts: ['No gem needed', 'Allows internal refactoring (`insert_sql` -> `upsert_batch`) safely without rewriting every test!', 'Mocks don’t pass arguments', 'Faster SQL'], ans: 1, exp: 'Assert observable state/contracts rather than brittle implementation steps.' },
            { q: 'In RSpec, what distinguishes `let(:user)` from `let!(:user)` (bang)?', opts: ['Freezes user', '`let` is lazy (evaluates ONLY if referenced in `it`); `let!` runs BEFORE every `it` block unconditionally!', 'Global constant', 'Runs once per file'], ans: 1, exp: 'Important when testing scopes like `User.count` where lazy `let` hasn’t inserted yet!' },
            { q: 'What guarantees `subject` remains clean across test examples (`it` blocks)?', opts: ['Manual reset', 'RSpec re-evaluates `let`/`subject` freshly per `it`—JUST avoid mutating global constants or shared class vars inside tests!', 'Freezes RAM', 'Isolates threads'], ans: 1, exp: 'Avoid `@@class_var` or unfrozen constants so test execution order stays randomizable (`--order rand`).' }
          ]
        },
        {
          id: 'rb-cli-rake-scripting',
          title: 'CLI Tooling, `OptionParser`, `Rake` Tasks & Clean Exit Status Discipline',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['OptionParser stdlib zero-gem CLI flags', 'Exit codes (exit 0 / abort msg -> stderr + exit 1)', 'Separating STDOUT data from $stderr errors', 'Rake task dependencies & environment guards'],
          shortSummary: 'Build crisp Ruby CLI automation scripts with stdlib `OptionParser`, stream clean outputs to `STDOUT` vs errors to `$stderr`, and return POSIX exit codes (`abort` / `exit`).',
          whyImportant: 'Writing error logs to `puts` (`STDOUT`) corrupts piped UNIX tools (`my_cli | jq .`)—always write diagnostics to **`warn` (`$stderr`)** and errors cleanly with **`abort("msg")`** (`exit 1` + stderr)!',
          realWorldUse: 'Fastlane/Homebrew CLI plugins, Rake migration/ETL tasks (`bundle exec rake db:seed`), and DevOps glue tools.',
          explanation: [
            '**`warn("warning text")`** writes safely to `$stderr` leaving `STDOUT` clean for machine-readable JSON/CSV pipes!',
            '**`OptionParser`** (Ruby stdlib) generates `--help`, validates integer flags cleanly, and shifts parsed flags out of `ARGV`.'
          ],
          howItWorks: '`abort("invalid flag")` prints cleanly to `$stderr` AND terminates immediately with exit code `1`.',
          syntax: 'warn "[info] processing..."\nputs JSON.generate(result)',
          keyRules: ['Send logs/diagnostics cleanly via `warn` (`$stderr`) so `puts` (`STDOUT`) stays pipe-friendly.', 'Exit non-zero (`abort` / `exit 1`) on fatal CLI failures so CI pipelines detect failures accurately.', 'Guard destructive Rake tasks (`abort if Rails.env.production? && !ENV["FORCE"]`).'],
          commonMistakes: ['Writing `puts "Loading..."` followed by JSON breaking `script | jq` downstream pipelines!', 'Calling `exit 0` accidentally when catching errors instead of returning non-zero exit status `1`!'],
          terminology: [{ term: 'warn / abort ($stderr)', definition: 'Built-in Kernel CLI helpers directing log warnings cleanly to STDERR and exiting `1` on fatal aborts.' }],
          code: '# frozen_string_literal: true\nrequire "optparse"\nopts = { env: "dev", port: 3000 }\nOptionParser.new do |o|\n  o.on("-eENV", "--env=ENV") { |v| opts[:env] = v }\n  o.on("-pPORT", "--port=PORT", Integer) { |v| opts[:port] = v }\nend.parse!(["-e", "prod", "-p", "8080"])\nputs "#{opts[:env]}:#{opts[:port]}"',
          expectedOutput: 'prod:8080',
          lineByLine: [{ line: 'o.on("-pPORT", "--port=PORT", Integer)', explanation: 'Coerces flag cleanly to Integer automatically throwing `OptionParser::InvalidArgument` on junk!' }],
          exercise: {
            title: '`OptionParser` Typed CLI Flag & Default Config Parser',
            question: 'Parse synthetic array `["--workers", "4", "--dry-run"]` with `OptionParser` into `cfg = { workers: 1, dry: false }`, setting `Integer` `--workers` and boolean `--dry-run`, then print `"w=#{cfg[:workers]} dry=#{cfg[:dry]}"` -> `"w=4 dry=true"`.',
            requirements: ['Require optparse, parse simulated ARGV cleanly with Integer conversion'],
            starterCode: '# frozen_string_literal: true\nrequire "optparse"\ncfg = { workers: 1, dry: false }\nargs = ["--workers", "4", "--dry-run"]\n# Configure OptionParser for --workers=N (Integer) and --dry-run\nputs "w=#{cfg[:workers]} dry=#{cfg[:dry]}"',
            hint: 'OptionParser.new { |o| o.on("--workers=N", Integer) { |v| cfg[:workers] = v }; o.on("--dry-run") { cfg[:dry] = true } }.parse!(args)',
            testCases: [{ input: '(none)', expectedOutput: 'w=4 dry=true' }],
            solutionCode: '# frozen_string_literal: true\nrequire "optparse"\ncfg = { workers: 1, dry: false }\nargs = ["--workers", "4", "--dry-run"]\nOptionParser.new do |o|\n  o.on("--workers=N", Integer) { |v| cfg[:workers] = v }\n  o.on("--dry-run") { cfg[:dry] = true }\nend.parse!(args)\nputs "w=#{cfg[:workers]} dry=#{cfg[:dry]}"',
            solutionExplanation: 'Stdlib `OptionParser` validates flags with zero third-party gem dependencies.'
          },
          mcqs: [
            { q: 'Why prefer `warn "loading"` over `puts "loading"` inside Ruby CLIs meant to pipe JSON/CSV into `jq` or `grep`?', opts: ['Shorter output', '`warn` writes cleanly to `$stderr`, keeping `$stdout` purely valid data for UNIX pipelines!', 'Faster disk flush', 'Color formatting'], ans: 1, exp: 'Separate diagnostics (`$stderr`) cleanly from program data (`$stdout`).' },
            { q: 'What built-in Kernel call prints a fatal error message cleanly to `$stderr` AND exits with status code `1`?', opts: ['raise_exit', '`abort("error reason")`', 'exit(0)', 'fail_log'], ans: 1, exp: '`abort` ensures GitHub Actions / Bash `&&` chains fail loudly on CLI errors.' },
            { q: 'Wait—in `OptionParser`, what happens if `--port=abc` fails the `Integer` constraint cleanly?', opts: ['Sets nil', 'Raises `OptionParser::InvalidArgument` before main CLI execution starts!', 'Silently assigns 0', 'Strings only'], ans: 1, exp: 'Stdlib type checks eliminate manual `Integer(val)` parsing per flag.' },
            { q: 'Why differentiate `.parse(args)` vs `.parse!(args)` on `OptionParser`?', opts: ['No difference', '`parse!` removes recognized flags from `args` IN PLACE leaving remaining positional file paths cleanly in `ARGV`!', 'Mutates frozen constants', 'Sorts flags'], ans: 1, exp: 'Always pair `parse!(ARGV)` with remaining positional file paths (`ARGV.each`).' },
            { q: 'Inside a `Rakefile`, how do you declare task `:deploy` depends on running `:test` first automatically?', opts: ['call(:test)', '`task deploy: :test do ... end`', 'require_task :test', 'before :test'], ans: 1, exp: 'Rake resolves DAG prerequisite tasks cleanly once per invocation.' }
          ]
        },
        {
          id: 'rb-yjit-gc-performance',
          title: 'Ruby 3.3+ Memory Optimization, Allocation Reduction & YJIT Best Practices',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Frozen literals & avoiding unnecessary .dup/string concat', 'Bang in-place transforms cleanly on owned intermediate arrays', 'Lazy File/Enumerable streaming vs loading 500MB RAM', 'Why stable shapes (consistent ivar order) unlock YJIT speed!'],
          shortSummary: 'Eliminate GC bottlenecks in Ruby services by trimming per-request heap allocations, keeping instance-variable object shapes stable for YJIT, and using streaming enumerators.',
          whyImportant: 'Notice **Object Shapes** in Ruby 3.2+: initializing `@x` and `@y` in a DIFFERENT order (or lazily creating new `@ivars` later!) breaks polymorphic inline caches and slows YJIT—declare all `@ivars` consistently upfront in `initialize`!',
          realWorldUse: 'Scaling Shopify/GitHub Rails workers under strict p99 latency budgets with Ruby 3.3 YJIT.',
          explanation: [
            '**Allocation Diet**: Ruby GC time scales with temporary objects created—use `# frozen_string_literal: true`, `filter_map`, `each_with_object`, and avoid `s += ...` in tight loops (prefer `s << ...` on mutable buffer!).',
            '**Consistent Object Shapes**: initialize EVERY instance variable (`@id`, `@cache = nil`) cleanly inside `initialize` in deterministic order so YJIT generates fast direct memory-offset machine instructions!'
          ],
          howItWorks: 'Streaming `String.new` mutation via `buf << part` avoids copying intermediate string buffers repeatedly inside heavy generators.',
          syntax: 'buf = +"" # mutable empty string buffer\nitems.each { |s| buf << s }',
          keyRules: ['Initialize all instance variables cleanly in `initialize` in fixed order (`Object Shapes`).', 'Use `String.new` / unary `+""` mutable buffer with `<<` inside hot loops (remember `# frozen_string_literal: true`!).', 'Stream big exports lazily instead of allocating multi-hundred-MB arrays.'],
          commonMistakes: ['Writing `buf = ""` then `buf << x` inside `# frozen_string_literal: true` hitting `FrozenError` (use `buf = +""` or `String.new`!).', 'Lazily adding ad-hoc `@extra_flag = true` conditionally outside `initialize` de-optimizing YJIT Object Shapes!'],
          terminology: [{ term: 'Ruby Object Shape', definition: 'Hidden class/layout descriptor shared by instances adding identical `@ivars` in identical order—crucial for YJIT speed.' }],
          code: '# frozen_string_literal: true\nbuf = +""\n%w[a b c].each { |x| buf << x }\nputs buf',
          expectedOutput: 'abc',
          lineByLine: [{ line: 'buf = +""', explanation: 'Creates a mutable empty string cleanly compatible with `# frozen_string_literal: true`!' }],
          exercise: {
            title: 'Zero-Churn Mutable Buffer Accumulator',
            question: 'With `# frozen_string_literal: true` active, allocate mutable `out = +""`, append `["api", "v2", "ok"]` separated cleanly with `"-"` via `<<`, and print `"api-v2-ok"`.',
            requirements: ['Use unary +"" mutable buffer under frozen_string_literal cleanly'],
            starterCode: '# frozen_string_literal: true\nout = +""\n["api", "v2", "ok"].each_with_index do |w, i|\n  # Append "-" if i > 0 and append w using <<\nend\nputs out',
            hint: 'out << "-" if i > 0\nout << w',
            testCases: [{ input: '(none)', expectedOutput: 'api-v2-ok' }],
            solutionCode: '# frozen_string_literal: true\nout = +""\n["api", "v2", "ok"].each_with_index do |w, i|\n  out << "-" if i > 0\n  out << w\nend\nputs out',
            solutionExplanation: 'Unary `+""` explicitly allocates a single unfrozen mutable buffer while literals remain shared and frozen.'
          },
          mcqs: [
            { q: 'Under `# frozen_string_literal: true`, why does `s = ""; s << "a"` raise `FrozenError`, and how do you fix it cleanly?', opts: ['Remove header', 'Use `s = +""` or `String.new` so `s` is explicitly mutable while other literals stay frozen!', 'Use Symbols', 'Use s += "a"'], ans: 1, exp: 'Unary `+` returns an unfrozen copy (`String#-@` freezes; `String#+@` unfreezes)!' },
            { q: 'Why does Shopify / CRuby 3.3 advise declaring `@cache = nil` inside `initialize` even before first use?', opts: ['Avoids nil errors', 'Preserves stable **Object Shapes** across all instances so YJIT compiles fast single-offset reads!', 'Prevents Thread locks', 'Required by RSpec'], ans: 1, exp: 'Predictable `@ivar` layouts unlock YJIT polymorphic inline caching!' },
            { q: 'What overhead does `rows.map(&:upcase).select { |s| s.start_with?("A") }.join(",")` add vs combining?', opts: ['No overhead', 'Allocates two intermediate Arrays AND uppercases strings discarded by `select`—filter FIRST or use `.filter_map`!', 'Crashes empty', 'YJIT skips'], ans: 1, exp: 'Filter before transforming to minimize temporary allocations.' },
            { q: 'Wait—what unary operator produces a frozen deduped string even WITHOUT the top pragma?', opts: ['+"abc"', '`-"abc"` (or `"abc".freeze`, plus Ruby optimizes `hash["key"]` literals cleanly!)', '~"abc"', '!"abc"'], ans: 1, exp: '`-"literal"` deduplicates identical frozen strings explicitly.' },
            { q: 'Why run `GC.compact` on worker fork master processes (`Puma preload_app!`) before forking workers?', opts: ['Deletes constants', 'Packs heap pages tightly BEFORE fork, maximizing Linux Copy-on-Write shared memory across Puma workers!', 'Enables YJIT', 'Closes sockets'], ans: 1, exp: 'Compacting before fork boosts CoW RAM savings dramatically across Rails pods.' }
          ]
        },
        {
          id: 'rb-security-csrf-xss-sql',
          title: 'Web Security: Constant-Time CSRF/HMAC, ERB Escaping, Password Hashing & Mass Assignment',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['ActiveSupport::SecurityUtils.secure_compare / Rack::Utils.secure_compare', 'Strong Parameters (permit(:name, :email)) stopping Mass Assignment!', 'ERB auto-escaping vs dangerous .html_safe XSS!', 'Always inspect HTTP scheme (http/https only) before user link_to'],
          shortSummary: 'Eliminate top Ruby web vulnerabilities: block Mass Assignment via allowlisted parameter filtering (`slice` / `permit`), prevent timing attacks with constant-time compare, and stop `.html_safe` XSS.',
          whyImportant: 'Classic Ruby/Rails XSS & Auth traps: passing **`params.permit!`** allows attackers to POST `{ "role": "admin" }` (**Mass Assignment**!), and calling **`raw_bio.html_safe`** turns stored `<script>` XSS live!!',
          realWorldUse: 'Rails Strong Parameters, Webhook HMAC verification (`OpenSSL::HMAC`), and XSS-safe view rendering.',
          explanation: [
            '**Mass Assignment Defense**: filter incoming body hashes strictly via allowlisted keys (`payload.slice(:name, :bio)` or Rails `params.require(:user).permit(:name)`)—NEVER assign unfiltered request hashes directly onto models!',
            '**`OpenSSL.fixed_length_secure_compare`** compares HMAC/CSRF tokens in constant time preventing byte-by-byte timing leaks, and **`ERB::Util.html_escape(s)`** escapes `< > & " \'` safely!'
          ],
          howItWorks: 'Also validate user-supplied href URLs strictly against `%w[http https]` schemes before rendering links (blocking `javascript:alert(1)` XSS URIs!).',
          syntax: 'safe_params = body.slice(:name, :email)\nh = ERB::Util.html_escape(raw_str)',
          keyRules: ['Use explicit key allowlisting (`slice` / `permit`) on every POST/PATCH payload.', 'NEVER mark untrusted user HTML `.html_safe`—use explicit HTML sanitizers (`Loofah`) if rich formatting is needed.', 'Validate user-supplied `<a href>` URLs strictly allowlisting `http`/`https` schemes (reject `javascript:`)!'],
          commonMistakes: ['Calling `user.update(params)` without strong permit filtering allowing attackers to modify `is_admin`!', 'Escaping `<script>` yet forgetting `href="javascript:..."` inside links (`URI.parse` scheme validation needed!).'],
          terminology: [
            { term: 'Mass Assignment', definition: 'Vulnerability where unallowlisted HTTP JSON/form keys overwrite privileged attributes (`role`, `verified`, `balance`).' }
          ],
          code: '# frozen_string_literal: true\nrequire "erb"\nbody = { name: "Ada", role: "admin", email: "a@b.io" }\nsafe = body.slice(:name, :email)\nputs "#{safe.keys.join(",")} #{ERB::Util.html_escape("<b>Hi</b>")}"',
          expectedOutput: 'name,email &lt;b&gt;Hi&lt;/b&gt;',
          lineByLine: [{ line: 'body.slice(:name, :email)', explanation: 'Drops unpermitted privileged `:role` parameter cleanly before persisting.' }],
          exercise: {
            title: 'Allowlisted Payload Filter + Safe URL Scheme Checker',
            question: 'Write `safe_href(url)` parsing via `URI.parse(url)`: return `url` ONLY if `uri.scheme == "http" || uri.scheme == "https"`, rescuing `URI::InvalidURIError` cleanly -> `"#"`. Test `"https://dev.io"` and `"javascript:alert(1)"` -> `"https://dev.io | #"`.',
            requirements: ['Require uri, verify http/https scheme strictly, rescue URI::InvalidURIError'],
            starterCode: '# frozen_string_literal: true\nrequire "uri"\ndef safe_href(url)\n  # Allow strictly http or https schemes else "#"\n  "#"\nend\nputs "#{safe_href("https://dev.io")} | #{safe_href("javascript:alert(1)")}"',
            hint: 's = URI.parse(url).scheme\n%w[http https].include?(s) ? url : "#"\nrescue URI::InvalidURIError\n  "#"',
            testCases: [{ input: '(none)', expectedOutput: 'https://dev.io | #' }],
            solutionCode: '# frozen_string_literal: true\nrequire "uri"\ndef safe_href(url)\n  s = URI.parse(url).scheme\n  %w[http https].include?(s) ? url : "#"\nrescue URI::InvalidURIError\n  "#"\nend\nputs "#{safe_href("https://dev.io")} | #{safe_href("javascript:alert(1)")}"',
            solutionExplanation: 'Scheme allowlisting closes classic `javascript:` link-click XSS vectors.'
          },
          mcqs: [
            { q: 'Why does `ERB::Util.html_escape(url)` NOT stop XSS inside `<a href="<%= url %>">Click</a>`?!', opts: ['Bug in ERB', '`html_escape` leaves `javascript:alert(1)` untouched because it has no HTML brackets—you MUST verify `URI.parse(url).scheme` is strictly `http` or `https`!', 'Encodes colons', 'Ignores href'], ans: 1, exp: 'HTML entity encoding does NOT block `javascript:` or `data:` URI schemes!' },
            { q: 'What vulnerability happens when assigning `user.update!(params[:user])` without allowlisting permitted keys?', opts: ['XSS', 'Mass Assignment (attackers pass `{ admin: true, balance: 9999 }` overwriting protected DB columns!)', 'Timing attack', 'CRLF injection'], ans: 1, exp: 'Always allowlist updatable attributes explicitly (`permit(:name, :bio)`).' },
            { q: 'Why compare HMAC webhook signatures via `OpenSSL.fixed_length_secure_compare` instead of `sig == expected`?', opts: ['Faster C', 'Standard `==` returns immediately on first mismatch, leaking signature bytes via timing analysis!', 'Ignores case', 'JSON parse'], ans: 1, exp: 'Constant-time comparison prevents signature forging oracle attacks.' },
            { q: 'Wait—in Rails/ERB, why is `hello_user.html_safe` dangerous on ANY variable containing user text?', opts: ['Slow string', '`.html_safe` marks the string as ALREADY safe, bypassing ERB auto-escaping completely and executing embedded `<script>` tags!', 'Strips whitespace', 'Freezes UTF-8'], ans: 1, exp: 'Never mark user strings `.html_safe`; build HTML via `content_tag` / `sanitize` cleanly.' },
            { q: 'Why wrap incoming cookies & passwords cleanly via `ActiveSupport::ParameterFilter` (`filter_parameters += [:password, :token]`)?', opts: ['Encrypts DB', 'Prevents raw user passwords and tokens from leaking straight into plaintext production logs!', 'Speeds JSON', 'Blocks CSRF'], ans: 1, exp: 'Protect credentials at every log boundary automatically.' }
          ]
        },
        {
          id: 'rb-clean-architecture-services',
          title: 'Clean Ruby Architecture: Service Objects, Result Objects & Idiomatic RuboCop',
          chapterTitle: 'Chapter 4: Ecosystem, Concurrency & Data',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Single-purpose Service Objects (.call) keeping models/controllers slim', 'Structured Result Data.define(:ok, :value, :error)', 'Constructor dependency injection for zero-pain testing', 'Guard clauses minimizing nested if/else pyramids'],
          shortSummary: 'Keep large Ruby/Rails apps clean by extracting workflows into small DI-friendly Service Objects returning typed `Result`s (`Data.define`) with flat guard clauses.',
          whyImportant: 'Stuffing 15 callbacks and API calls into ActiveRecord models turns simple `user.save` calls into unpredictable side-effect cascades—isolated Services (`.call`) keep flows explicit and testable!',
          realWorldUse: 'Shopify/GitHub Rails service objects (`Checkout::ApplyCoupon.call(...)`), Dry-Monads Result flows, and clean RuboCop codebases.',
          explanation: [
            '**Slim Models + Explicit Services**: let ActiveRecord models manage DB persistence & data invariants, while multi-step workflows (API calls + emails + billing) live in plain Ruby **Service Objects** with injected collaborators!',
            'Return explicit **`Result = Data.define(:ok?, :val, :err)`** instead of mixing `nil`, `false`, and ad-hoc exceptions on expected business failures (`card_declined`).'
          ],
          howItWorks: 'Prefix failure early returns with Ruby modifier guards (`return Result.fail("empty") if items.empty?`) keeping core logic at shallow nesting.',
          syntax: 'Result = Data.define(:ok, :val, :err)\ndef call\n  return Result.new(ok: false, val: nil, err: "BAD") if invalid?\n  ...\nend',
          keyRules: ['Keep business workflows in plain Ruby Service classes cleanly decoupled from HTTP Controllers.', 'Inject external gateways/mailers via keyword defaults (`def initialize(gateway: LiveGateway.new)`) so unit tests inject Fakes in 1 line!', 'Use early guard returns cleanly rather than deeply nested `if/else` pyramids.'],
          commonMistakes: ['Putting external email/Slack/Stripe calls inside `before_save` / `after_save` model callbacks making every unit test hit external code cleanly!'],
          terminology: [{ term: 'Service Object', definition: 'Focused single-responsibility plain Ruby class (`Verb::Noun.new(...).call`) coordinating one explicit business use-case.' }],
          code: '# frozen_string_literal: true\nRes = Data.define(:ok, :msg)\nclass ChargeOrder\n  def initialize(min:) = @min = min\n  def call(cents)\n    return Res.new(ok: false, msg: "LOW") if cents < @min\n    Res.new(ok: true, msg: "OK:#{cents}")\n  end\nend\nsvc = ChargeOrder.new(min: 100)\nputs "#{svc.call(50).msg} | #{svc.call(250).msg}"',
          expectedOutput: 'LOW | OK:250',
          lineByLine: [{ line: 'return Res.new(ok: false, msg: "LOW") if cents < @min', explanation: 'Flat early guard keeps happy path crystal clear cleanly!' }],
          exercise: {
            title: 'DI Service Object with Guarded Coupon Validator',
            question: 'Create `ApplyPromo` taking keyword `rate:` returning `final_cents` (integer `(amt * (100 - @rate)) / 100`) if `amt > 0` else `0`. Print `ApplyPromo.new(rate: 20).call(500)` and `.call(0)` -> `"400 0"`.',
            requirements: ['Use Service Object initialize + .call method cleanly with guard return'],
            starterCode: '# frozen_string_literal: true\nclass ApplyPromo\n  def initialize(rate:) = @rate = rate\n  def call(amt)\n    # Guard amt <= 0 -> 0 else apply discount percentage\n    0\n  end\nend\nsvc = ApplyPromo.new(rate: 20)\nputs "#{svc.call(500)} #{svc.call(0)}"',
            hint: 'return 0 if amt <= 0\n(amt * (100 - @rate)) / 100',
            testCases: [{ input: '(none)', expectedOutput: '400 0' }],
            solutionCode: '# frozen_string_literal: true\nclass ApplyPromo\n  def initialize(rate:) = @rate = rate\n  def call(amt)\n    return 0 if amt <= 0\n    (amt * (100 - @rate)) / 100\n  end\nend\nsvc = ApplyPromo.new(rate: 20)\nputs "#{svc.call(500)} #{svc.call(0)}"',
            solutionExplanation: 'Clean Service Object encapsulates discount formula with injected dependencies and flat guards.'
          },
          mcqs: [
            { q: 'Why do growing Rails codebases avoid firing Stripe HTTP calls or emails inside `ActiveRecord after_save` callbacks?', opts: ['Callbacks don’t support JSON', 'Every simple test or data backfill calling `.save` unexpectedly hits Stripe/emails inside open DB transactions!', 'Callbacks run out of order', 'Slower SQL'], ans: 1, exp: 'Explicit Service Objects (`CheckoutService.call`) run side effects cleanly only when intended.' },
            { q: 'How does defaulting dependencies in `def initialize(repo: PgRepo.new)` make Service Objects effortless to test?', opts: ['No constructor needed', 'Production passes zero args (`Service.new`), while RSpec passes `Service.new(repo: FakeRepo.new)` cleanly with zero global monkey-patching!', 'Skips Bundler', 'Freezes repo'], ans: 1, exp: 'Keyword DI keeps both production calls and tests clean and decoupled.' },
            { q: 'When should a Service return an explicit `Result` (`ok: false, err:`) vs raising a Ruby Exception?', opts: ['Always raise', 'Return `Result` on expected business rejections (`insufficient_funds`), reserve exceptions for unexpected crashes/bugs!', 'Never return booleans', 'Only HTTP 500'], ans: 1, exp: 'Control flow via typed `Result` keeps expected rejection paths explicit and fast.' },
            { q: 'What style gain comes from RuboCop’s `Style/GuardClause` rule (`return if invalid?`)?', opts: ['Fewer classes', 'Eliminates deep right-drifting `if ... else ... end` nesting so happy path flows top-to-bottom cleanly!', 'Faster YJIT', 'Removes locals'], ans: 1, exp: 'Shallow flat guards dramatically improve long-term readability.' },
            { q: 'What guarantees a Service Object remains thread-safe across Puma worker threads if instantiated once vs per call?', opts: ['Ruby locks objects', 'Creating fresh per-call (`Svc.new.call(args)`) ensures `@instance_vars` never collide across concurrent requests!', 'Use @@class vars', 'Mutex everything'], ans: 1, exp: 'Stateless `class.call(...) -> new(...).call` keeps Puma threads 100% isolated.' }
          ]
        }
      ]
    },
    {
      id: 'rb-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Senior Ruby/Rails engineering interview prep plus Beginner, Intermediate, and Capstone Ruby projects.',
      topics: [
        {
          id: 'rb-interview-prep',
          title: 'Top Ruby Engineering Interview Questions (GVL, Proc vs Lambda, Ancestors, Symbol vs String)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Proc vs Lambda arity & return semantics', 'GVL behavior on CPU vs Network Threads', 'include vs prepend vs extend lookup chain', 'Truthiness (0 / "" truthy) & StandardError'],
          shortSummary: 'Articulate CRuby internals clearly: GVL I/O concurrency, `Proc` vs `lambda`, mixin ancestor order, and Ruby 3 immutable `Data.define`.',
          whyImportant: 'Senior Ruby interviews probe core object-model and runtime mechanics beyond framework controller syntax.',
          realWorldUse: 'Rails/Stripe/Shopify backend engineering interviews and architecture reviews.',
          explanation: [
            '**Method Lookup**: Ruby checks object singleton class -> `prepend`ed modules -> class itself -> `include`d modules -> superclass -> `Object` -> `Kernel` -> `BasicObject` cleanly!',
            '**Memory & Speed**: pair `# frozen_string_literal: true`, `--yjit`, and `Data.define` immutable records for crisp high-throughput services.'
          ],
          howItWorks: 'Trace `klass.ancestors` directly whenever debugging unexpected override or decorator behavior.',
          syntax: 'MyClass.ancestors',
          keyRules: ['Verify `Proc` (`return` exits parent method) vs `lambda` (`return` local, strict arity).', 'Explain clearly that CRuby GVL does NOT make `x += 1` atomic across threads.', 'Remember `0`, `""`, and `[]` are truthy cleanly in Ruby.'],
          commonMistakes: ['Claiming "Ruby has true multi-core CPU threads" (CRuby `Thread`s hold GVL during Ruby opcodes—only blocking I/O or `Ractor`s/processes parallelize!).'],
          terminology: [{ term: 'Method Lookup Chain (ancestors)', definition: 'Ordered list of classes and modules Ruby walks to dispatch any method call cleanly.' }],
          code: '# frozen_string_literal: true\ndef pick(mode)\n  mode == :truthy ? "only_nil_false_falsy" : "gvl_releases_on_io"\nend\nputs "#{pick(:truthy)} | #{pick(:io)}"',
          expectedOutput: 'only_nil_false_falsy | gvl_releases_on_io',
          lineByLine: [{ line: 'mode == :truthy', explanation: 'Matches crisp core Ruby VM semantics cleanly.' }],
          exercise: {
            title: 'Ruby Semantics Concept Verifier',
            question: 'Write `rb_fact(q)` returning `"lambda"` for `:strict_arity`, `"prepend"` for `:before_class`, and `"StandardError"` for `:base_rescue`. Print all 3 space-separated.',
            requirements: ['Use Ruby case statement cleanly'],
            starterCode: '# frozen_string_literal: true\ndef rb_fact(q)\n  # Return "lambda", "prepend", or "StandardError"\n  ""\nend\nputs %i[strict_arity before_class base_rescue].map { |k| rb_fact(k) }.join(" ")',
            hint: 'case q\nwhen :strict_arity then "lambda"\nwhen :before_class then "prepend"\nelse "StandardError"\nend',
            testCases: [{ input: '(none)', expectedOutput: 'lambda prepend StandardError' }],
            solutionCode: '# frozen_string_literal: true\ndef rb_fact(q)\n  case q\n  when :strict_arity then "lambda"\n  when :before_class then "prepend"\n  else "StandardError"\n  end\nend\nputs %i[strict_arity before_class base_rescue].map { |k| rb_fact(k) }.join(" ")',
            solutionExplanation: 'Distinguishes strict lambda checks, `prepend` precedence, and safe `StandardError` root.'
          },
          mcqs: [
            { q: 'What evaluates to `true` vs `false` in `if 0 && "" && []; "A" else "B" end`?', opts: ['"B"', '"A" (ONLY `false` and `nil` are falsy in Ruby!)', 'TypeError', 'nil'], ans: 1, exp: 'Never rely on numeric zero or empty strings acting falsy.' },
            { q: 'Why does `prepend Loggable` wrap a class method cleanly using `super`, whereas `include Loggable` gets bypassed if the class defines the method?', opts: ['Syntax sugar', '`prepend` inserts the module BEFORE the class in `ancestors`; `include` inserts it AFTER the class!', 'extend runs last', 'Kernel override'], ans: 1, exp: 'Module lookup stops on the first match in `.ancestors`.' },
            { q: 'Which Ruby 3.2 construct replaces mutable `Struct` for frozen value objects?', opts: ['OpenStruct', '`Data.define(:field1, :field2)`', 'SimpleDelegator', 'Marshal'], ans: 1, exp: '`Data.define` is fast, frozen, and avoids slow method invalidation of `OpenStruct`.' },
            { q: 'Why did Ruby 3+ deprecate/discourage `OpenStruct` in production code?', opts: ['No JSON method', 'Defines dynamic methods dynamically on every instance, blowing Ruby’s global method cache and hurting YJIT speed!', 'Uses too little RAM', 'Only Rails'], ans: 1, exp: 'Use `Data.define`, explicit classes, or symbolized Hashes instead of `OpenStruct`.' },
            { q: 'Which check accurately inspects `Thread` CPU vs Network concurrency in CRuby?', opts: ['Threads parallelize CPU loops cleanly', 'Threads shine on blocking Network/DB I/O (GVL releases); processes (`workers`) or `Ractor`s parallelize heavy CPU!', 'Threads never block', 'Threads have no Mutex'], ans: 1, exp: 'Match concurrency model accurately to I/O-bound vs CPU-bound workloads.' }
          ]
        },
        {
          id: 'rb-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Expense Aggregator (`Enumerable` + `Integer`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['group_by + transform_values clean pipeline', 'Integer cents currency safety', 'Alphabetical deterministic formatting', 'Zero-padded sprintf cents ($4.05)'],
          shortSummary: 'Aggregate expenses cleanly in integer cents using Ruby `Enumerable` (`each_with_object(Hash.new(0))` + `sort_by`) and `format("$%d.%02d", ...)`.',
          whyImportant: 'Combines Ruby’s famous expressive collection blocks (`each_with_object`, `sort_by`, `format`) with bug-free integer arithmetic.',
          realWorldUse: 'CLI accounting summaries, CSV invoice totals, and billing audit scripts.',
          explanation: [
            'Accumulate totals cleanly via `rows.each_with_object(Hash.new(0)) { |(cat, c), acc| acc[cat] += c }` with ZERO nil key checks!',
            'Sort deterministically by key (`acc.keys.sort`) and format dollars & cents via `format("%s=$%d.%02d", cat, c / 100, c % 100)`.'
          ],
          howItWorks: '`Hash.new(0)` returns `0` cleanly on new category keys while `+=` updates the Hash entry.',
          syntax: 'totals = items.each_with_object(Hash.new(0)) { |(k, v), h| h[k] += v }',
          keyRules: ['Store money strictly in integer cents (`405` = `$4.05`).', 'Sort output keys before printing so test output stays 100% deterministic.', 'Never mutate input records during summary aggregation.'],
          commonMistakes: ['Computing with floats (`15.05 + 4.95`) risking binary rounding drift cleanly avoided by integer cents.'],
          terminology: [{ term: 'each_with_object', definition: 'Enumerable fold yielding each item alongside a persistent accumulator object and returning that accumulator directly.' }],
          code: '# frozen_string_literal: true\nrows = [["api", 405], ["dev", 1505], ["dev", 495]]\ntotals = rows.each_with_object(Hash.new(0)) { |(k, c), h| h[k] += c }\ntotals.keys.sort.each { |k| v = totals[k]; puts format("%s=$%d.%02d", k, v / 100, v % 100) }',
          expectedOutput: 'api=$4.05\ndev=$20.00',
          lineByLine: [{ line: 'rows.each_with_object(Hash.new(0))', explanation: 'Aggregates category sums cleanly in one expressive pass without returning `acc` manually!' }],
          exercise: {
            title: 'Single-Line Sorted Totals Reporter',
            question: 'Given `rows = [["b", 50], ["a", 125], ["b", 75]]`, aggregate category totals into `Hash.new(0)` with `each_with_object`, sort keys, and join `"key:$X.YY"` comma-separated printing `"a:$1.25,b:$1.25"`.',
            requirements: ['Use each_with_object(Hash.new(0)) and format()'],
            starterCode: '# frozen_string_literal: true\nrows = [["b", 50], ["a", 125], ["b", 75]]\n# Sum in Hash.new(0), sort keys, format "$%d.%02d", join(",")\nputs ""',
            hint: 't = rows.each_with_object(Hash.new(0)) { |(k, c), h| h[k] += c }\nputs t.keys.sort.map { |k| format("%s:$%d.%02d", k, t[k] / 100, t[k] % 100) }.join(",")',
            testCases: [{ input: '(none)', expectedOutput: 'a:$1.25,b:$1.25' }],
            solutionCode: '# frozen_string_literal: true\nrows = [["b", 50], ["a", 125], ["b", 75]]\nt = rows.each_with_object(Hash.new(0)) { |(k, c), h| h[k] += c }\nputs t.keys.sort.map { |k| format("%s:$%d.%02d", k, t[k] / 100, t[k] % 100) }.join(",")',
            solutionExplanation: '`each_with_object` + `%02d` yields crisp idiomatic financial reporting.'
          },
          mcqs: [
            { q: 'Why does `Hash.new(0)` work cleanly with `h[k] += v` EVEN though `Hash.new([])` is a dangerous trap?', opts: ['Compiler checks', 'Because `Integer` `0` is immutable—`h[k] += v` rebinds `h[k] = 0 + v`, NEVER mutating the shared default object!', 'Strings only trap', '0 is special nil'], ans: 1, exp: 'Mutable objects (`[]`, `{}`) MUST use `Hash.new { |h, k| h[k] = [] }` instead!' },
            { q: 'Why pick `each_with_object(acc)` over `reduce(acc)` when mutating a Hash accumulator?', opts: ['Faster GC', '`reduce` breaks silently if a block forgets to return `acc` on the last line—`each_with_object` ALWAYS returns `acc` cleanly!', 'Works on floats', 'Only Ruby 3'], ans: 1, exp: '`each_with_object` protects against missing tail returns.' },
            { q: 'In `format("$%d.%02d", cents / 100, cents % 100)`, what happens if `cents = 405` without `%02d`?', opts: ['Prints $4.05', 'Prints `$4.5` losing the leading zero in `.05`!', 'Prints $4.50', 'Raises error'], ans: 1, exp: '`%02d` pads single-digit cents properly (`05`).' },
            { q: 'Notice `rows.each { |(k, c)| ... }` destructured `["api", 405]` cleanly—what syntax enabled tuple unpacking?', opts: ['Special Array class', 'Wrapping block params in parentheses `(k, c)` unpacks nested sub-arrays cleanly!', 'Required *splat', 'Only hashes'], ans: 1, exp: 'Cleanly unpacks `[key, value]` or `[cat, cents]` pairs right in block signatures.' },
            { q: 'Why sort `totals.keys.sort` before exporting or comparing text reports?', opts: ['Hash inserts fail', 'Makes reports deterministic regardless of log input order!', 'Saves RAM', 'Required by sprintf'], ans: 1, exp: 'Deterministic ordering keeps CLI outputs cleanly testable.' }
          ]
        },
        {
          id: 'rb-project-intermediate',
          title: 'Project 2 (Intermediate): Immutable Pattern-Matched Order State Machine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Data.define immutable State value type', 'case [state, event] in tuple transition guards', 'Blocking illegal state skips cleanly', 'Pure deterministic transition testing'],
          shortSummary: 'Model e-commerce order transitions (`:draft -> :paid -> :shipped`) cleanly via `Data.define` + Ruby 3 pattern-matched tuple guards.',
          whyImportant: 'Replaces brittle boolean flag spaghetti (`paid = true; shipped = false`) with unbreakable transition rules verified in milliseconds.',
          realWorldUse: 'Rails AASM / Statesman order workflows, Stripe subscription lifecycles, and saga orchestrators.',
          explanation: [
            'Pattern match `[state.status, event]` using **`case ... in`** guards (`if amt > 0`) returning updated `state.with(...)` immutable `Data.define` clones!',
            'Illegal jumps (`:draft -> :ship`) fall safely through `else state` leaving business invariants rock solid.'
          ],
          howItWorks: 'Pure `step(state, event)` takes immutable `OrderState` and emits the next `OrderState` cleanly without DB side effects.',
          syntax: 'OrderState = Data.define(:status, :cents)',
          keyRules: ['Keep transition reducers 100% pure (zero HTTP/DB calls inside `step`).', 'Validate guards (`amt > 0`) inside valid pattern branches.', 'Preserve existing state cleanly or raise explicitly on illegal events depending on contract.'],
          commonMistakes: ['Allowing `:ship` event when `status == :draft` by only disabling a frontend UI button without server transition guards!'],
          terminology: [{ term: 'Pure Transition Reducer', definition: 'Side-effect-free `(state, event) -> next_state` function simplifying unit tests and audit logs.' }],
          code: '# frozen_string_literal: true\nOrd = Data.define(:status, :cents)\ndef step(s, ev)\n  case [s.status, ev]\n  in [:draft, [:pay, Integer => a]] if a > 0 then Ord.new(status: :paid, cents: a)\n  in [:paid, [:ship]] then s.with(status: :shipped)\n  else s\n  end\nend\na = step(step(Ord.new(status: :draft, cents: 0), [:pay, 500]), [:ship])\nb = step(Ord.new(status: :draft, cents: 0), [:ship])\nputs "#{a.status}:#{a.cents} | #{b.status}"',
          expectedOutput: 'shipped:500 | draft',
          lineByLine: [{ line: 'in [:draft, [:pay, Integer => a]] if a > 0', explanation: 'Combines structural tuple matching, type pinning, AND positive amount guard in one crisp arm!' }],
          exercise: {
            title: 'Tuple State Reducer with Cancel Guard',
            question: 'Extend `step(s, ev)` handling `[:draft, [:pay, a]] if a > 0 -> paid(a)`, `[:paid, :ship] -> shipped`, and `[:draft, :cancel] -> cancelled` (forbid cancelling `:paid`!). Print statuses for `draft->pay(90)->ship` and `paid->cancel` -> `"shipped | paid"`.',
            requirements: ['Use Data.define and case..in pattern matching cleanly'],
            starterCode: '# frozen_string_literal: true\nSt = Data.define(:tag, :amt)\ndef reduce(s, ev)\n  # Match [:draft, [:pay, a]], [:paid, :ship], [:draft, :cancel]\n  s\nend\ns1 = reduce(reduce(St.new(tag: :draft, amt: 0), [:pay, 90]), :ship)\ns2 = reduce(St.new(tag: :paid, amt: 90), :cancel)\nputs "#{s1.tag} | #{s2.tag}"',
            hint: 'case [s.tag, ev]\nin [:draft, [:pay, Integer => a]] if a > 0 then St.new(tag: :paid, amt: a)\nin [:paid, :ship] then s.with(tag: :shipped)\nin [:draft, :cancel] then s.with(tag: :cancelled)\nelse s\nend',
            testCases: [{ input: '(none)', expectedOutput: 'shipped | paid' }],
            solutionCode: '# frozen_string_literal: true\nSt = Data.define(:tag, :amt)\ndef reduce(s, ev)\n  case [s.tag, ev]\n  in [:draft, [:pay, Integer => a]] if a > 0 then St.new(tag: :paid, amt: a)\n  in [:paid, :ship] then s.with(tag: :shipped)\n  in [:draft, :cancel] then s.with(tag: :cancelled)\n  else s\n  end\nend\ns1 = reduce(reduce(St.new(tag: :draft, amt: 0), [:pay, 90]), :ship)\ns2 = reduce(St.new(tag: :paid, amt: 90), :cancel)\nputs "#{s1.tag} | #{s2.tag}"',
            solutionExplanation: 'Immutability + pattern matching guarantees invalid paid cancellations are harmlessly rejected.'
          },
          mcqs: [
            { q: 'Why pair `Data.define(:tag, :amt)` with `.with(...)` inside state machine reducers?', opts: ['Faster SQL', 'Returns fresh immutable snapshots so history logs never accidentally alias or mutate past states!', 'Only Ruby 2', 'Compresses Symbols'], ans: 1, exp: 'Each step preserves prior snapshots untouched cleanly.' },
            { q: 'What guarantees `[:draft, [:pay, -10]]` fails safely when checked cleanly?', opts: ['Type check only', 'Adding `if a > 0` guard directly onto the `in` branch!', 'Frozen error', 'Nil check'], ans: 1, exp: 'Pattern guards keep invalid amounts out of paid state.' },
            { q: 'Why test illegal transitions (`draft -> ship`, `shipped -> cancel`) equally alongside happy paths?', opts: ['Extra coverage number', 'Catches state bypass security bugs where replay attacks jump straight from draft to shipped!', 'Faster test suite', 'Avoids nil'], ans: 1, exp: 'Negative transition invariants prevent billing/shipping exploits.' },
            { q: 'If `reduce` drops into `else s`, how is `reduce` verified cleanly in RSpec?', opts: ['Mock database', 'Simple `expect(reduce(draft, :ship)).to eq(draft)` equality check in 0.01ms!', 'HTTP server call', 'Thread sleep'], ans: 1, exp: 'Pure reducers test effortlessly without DB setup.' },
            { q: 'What happens if `reduce` ALSO runs `Mailer.send_receipt!` directly inside `:pay` branch?', opts: ['Cleaner code', 'Couples state transition testing to SMTP/network I/O AND risks sending emails if DB transaction rolls back afterward!', 'Speeds up', 'Required by Rails'], ans: 1, exp: 'Return clean transition state/events; trigger side effects AFTER persisting.' }
          ]
        },
        {
          id: 'rb-project-capstone',
          title: 'Project 3 (Capstone): Thread-Safe Sliding-Window API Rate Limiter',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Per-tenant timestamp sliding window', 'Mutex thread safety across Puma workers', 'Injectable clock now_ms testability', 'Admit-only append & stale-key cleanup'],
          shortSummary: 'Build a thread-safe sliding-window `RateLimiter` protecting API endpoints per tenant using `Mutex`, injected time, and clean stale-hit pruning.',
          whyImportant: 'Unifies Ruby classes, Hash block defaults (`Hash.new { |h, k| h[k] = [] }`), `Mutex` concurrency safety, and sliding window algorithms cleanly.',
          realWorldUse: 'Rack::Attack middleware style API throttling and multi-threaded Puma webhook guards.',
          explanation: [
            'Inside `@lock.synchronize`, prune expired timestamps via `@hits[key].select! { |t| now_ms - t < @win_ms }`, reject cleanly (`false`) if `count >= @max`, else append `now_ms` and admit (`true`)!',
            'Notice passing `now_ms` avoids brittle `sleep` calls in RSpec tests; in multi-process/multi-pod Rails clusters, swap the backing store cleanly for atomic Redis Lua sorted sets.'
          ],
          howItWorks: 'Deleting empty key buckets (`@hits.delete(key) if kept.empty?`) keeps long-lived server memory bounded cleanly.',
          syntax: '@lock.synchronize { ... }',
          keyRules: ['Always guard `@hits` updates with `Mutex#synchronize` inside multi-threaded Puma apps.', 'Record timestamps ONLY when admitted—never count blocked 429 retries against the sliding quota.', 'Prune empty key buckets so expired anonymous IPs don’t accumulate forever in RAM.'],
          commonMistakes: ['Forgot `Mutex` inside Puma multi-threaded server causing concurrent `<<` / `select!` `ConcurrencyError` or race leaks!', 'Recording rejected 429 hits pushing legitimate retries deeper into permanent lockout!'],
          terminology: [{ term: 'Middleware Adapter Swap', definition: 'Keeping identical `allow?(key, now_ms)` API across both in-memory `Mutex` tests and Redis production backends.' }],
          code: '# frozen_string_literal: true\nclass RateLimiter\n  def initialize(max_req:, win_ms:)\n    @max = max_req; @win = win_ms\n    @hits = {}; @lock = Mutex.new\n  end\n  def allow?(key, now_ms)\n    @lock.synchronize do\n      kept = (@hits[key] || []).select { |t| now_ms - t < @win }\n      if kept.size >= @max\n        @hits[key] = kept\n        return false\n      end\n      @hits[key] = kept << now_ms\n      true\n    end\n  end\nend\nlim = RateLimiter.new(max_req: 2, win_ms: 1000)\nputs [100, 200, 300, 1200].map { |t| lim.allow?("u1", t) }.join(" ")',
          expectedOutput: 'true true false true',
          lineByLine: [{ line: '@hits[key] = kept << now_ms', explanation: 'Retains active timestamps within window and records only admitted calls cleanly.' }],
          exercise: {
            title: 'HTTP Status 200 / 429 Quota Checker',
            question: 'Write `Quota#check(key, now_ms)` (`max_req: 2, win_ms: 500`) returning `200` if allowed and `429` if rejected. Evaluate `"a"` at `[0, 100, 200, 600]` printing `"200 200 429 200"`.',
            requirements: ['Filter active window hits and return 200 / 429 inside Mutex'],
            starterCode: '# frozen_string_literal: true\nclass Quota\n  def initialize(max_req:, win_ms:)\n    @max = max_req; @win = win_ms; @hits = {}; @lock = Mutex.new\n  end\n  def check(k, now)\n    # Filter now - t < @win under @lock; return 200 or 429\n    200\n  end\nend\nq = Quota.new(max_req: 2, win_ms: 500)\nputs [0, 100, 200, 600].map { |t| q.check("a", t) }.join(" ")',
            hint: '@lock.synchronize do\n  kept = (@hits[k] || []).select { |t| now - t < @win }\n  if kept.size >= @max\n    @hits[k] = kept\n    next 429\n  end\n  @hits[k] = kept << now\n  200\nend',
            testCases: [{ input: '(none)', expectedOutput: '200 200 429 200' }],
            solutionCode: '# frozen_string_literal: true\nclass Quota\n  def initialize(max_req:, win_ms:)\n    @max = max_req; @win = win_ms; @hits = {}; @lock = Mutex.new\n  end\n  def check(k, now)\n    @lock.synchronize do\n      kept = (@hits[k] || []).select { |t| now - t < @win }\n      if kept.size >= @max\n        @hits[k] = kept\n        next 429\n      end\n      @hits[k] = kept << now\n      200\n    end\n  end\nend\nq = Quota.new(max_req: 2, win_ms: 500)\nputs [0, 100, 200, 600].map { |t| q.check("a", t) }.join(" ")',
            solutionExplanation: 'Notice using `next 429` safely exits `@lock.synchronize` block returning `429` cleanly!'
          },
          mcqs: [
            { q: 'Notice in `@lock.synchronize { ... next 429 ... }`, why use `next 429` rather than raw `return 429` inside `synchronize`?', opts: ['Either works here in a method, yet `next` returns strictly from the block releasing lock scope cleanly', 'return deadlocks Mutex', 'Syntax error', 'Only lambda supports return'], ans: 0, exp: '`next` consistently communicates block-result value cleanly inside Ruby blocks.' },
            { q: 'When scaling a Rails API across 8 Docker containers behind an ALB, why swap in-memory `@hits` for Redis?', opts: ['Ruby Hash overflows', 'Each container holds separate local RAM—an attacker hitting round-robin nodes would get 8x the quota without shared Redis state!', 'Puma forbids Mutex', 'Faster JSON'], ans: 1, exp: 'Distributed clusters require shared atomic Redis (`MULTI`/`Lua`) state.' },
            { q: 'Why delete empty `@hits.delete(key)` when `kept.empty?` cleanly?', opts: ['Faster sorting', 'Stops one-time scanner IPs from leaking millions of permanent empty array entries in server RAM!', 'Required by Mutex', 'Freezes hash'], ans: 1, exp: 'Reclaims keys for idle clients cleanly.' },
            { q: 'Why inject `now_ms` as an argument in unit specs instead of calling `Process.clock_gettime` directly?', opts: ['Clock unavailable', 'Deterministic tests verify millisecond boundaries (`499ms -> 429` vs `500ms -> 200`) instantaneously without `sleep`!', 'Avoids float math', 'Matches JS'], ans: 1, exp: 'Time injection makes sliding windows trivial to unit test reliably.' },
            { q: 'Why check `kept.size >= @max` BEFORE appending `now_ms` cleanly?', opts: ['Syntax rule', 'Rejected requests must NOT pollute the sliding hit list or legitimate traffic gets locked out permanently by retries!', 'Faster select', 'Saves 1 byte'], ans: 1, exp: 'Only admitted calls consume quota slots.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'rb-proj-budget',
      title: 'Cents-Exact Ruby Expense Aggregator',
      difficulty: 'Beginner',
      overview: 'Aggregate financial line items using Integer cents, `Hash.new(0)` with `each_with_object`, and deterministic `format` currency rows.',
      objectives: ['Use Enumerable folds without manual temp loops', 'Eliminate IEEE-754 cent rounding errors cleanly'],
      requiredConcepts: ['each_with_object', 'Hash.new(0)', 'Integer cents', 'format("%02d")'],
      steps: [
        'Store expenses strictly in integer cents.',
        'Accumulate totals cleanly via `each_with_object(Hash.new(0))`.',
        'Sort keys alphabetically and emit `$X.YY` summaries.'
      ],
      sourceCode: '# frozen_string_literal: true\nrows = [["api", 405], ["dev", 1505], ["dev", 495]]\ntot = rows.each_with_object(Hash.new(0)) { |(k, c), h| h[k] += c }\ntot.keys.sort.each { |k| puts format("%s=$%d.%02d", k, tot[k] / 100, tot[k] % 100) }',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Demonstrates clean Enumerable aggregation and exact integer cent arithmetic.',
      extensions: ['Stream CSV files directly via `CSV.foreach`.', 'Export JSON totals with `JSON.pretty_generate`.'],
      languageLabel: 'Ruby'
    },
    {
      id: 'rb-proj-fsm',
      title: 'Immutable Pattern-Matched Order Workflow',
      difficulty: 'Intermediate',
      overview: 'Implement a pure e-commerce order reducer using Ruby 3.2 `Data.define` and Ruby 3 `case ... in` tuple pattern guards.',
      objectives: ['Replace mutable boolean flags with closed state symbols', 'Verify valid and illegal transitions cleanly'],
      requiredConcepts: ['Data.define', '.with', 'case..in tuple match', 'Pattern guards'],
      steps: [
        'Model order state cleanly as immutable `Data.define(:status, :cents)`.',
        'Write pure `step(state, event)` validating positive payments and valid order steps.',
        'Assert both valid transitions and guarded rejections in RSpec.'
      ],
      sourceCode: '# frozen_string_literal: true\nS = Data.define(:st, :amt)\ndef step(s, e)\n  case [s.st, e]\n  in [:draft, [:pay, a]] if a > 0 then S.new(st: :paid, amt: a)\n  in [:paid, :ship] then s.with(st: :shipped)\n  else s\n  end\nend\na = step(step(S.new(st: :draft, amt: 0), [:pay, 500]), :ship)\nb = step(S.new(st: :draft, amt: 0), :ship)\nputs "#{a.st}:#{a.amt} #{b.st}"',
      expectedResult: 'shipped:500 draft',
      explanation: 'Pure state modeling ready directly for Rails backend service objects.',
      extensions: ['Publish transition audit records cleanly inside a DB transaction.', 'Add refund edge rules cleanly.'],
      languageLabel: 'Ruby'
    },
    {
      id: 'rb-proj-limiter',
      title: 'Thread-Safe Sliding-Window Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Build a thread-safe per-client sliding-window HTTP rate limiter guarded by `Mutex#synchronize` cleanly.',
      objectives: ['Guard concurrent Hash updates safely with Mutex', 'Evict expired timestamps cleanly without sleep'],
      requiredConcepts: ['Mutex#synchronize', 'Sliding timestamp filter', 'Time injection', 'HTTP 429'],
      steps: [
        'Protect per-key timestamp lists inside `Mutex#synchronize`.',
        'Prune hits older than `window_ms` before verifying quota capacity.',
        'Return `true`/`200` on allow and `false`/`429` cleanly when throttled.'
      ],
      sourceCode: '# frozen_string_literal: true\nclass L\n  def initialize(m, w) = (@m = m; @w = w; @h = {}; @l = Mutex.new)\n  def ok(k, n)\n    @l.synchronize { ks = (@h[k] || []).select { |t| n - t < @w }; return false if ks.size >= @m; @h[k] = ks << n; true }\n  end\nend\nl = L.new(2, 1000)\nputs [100, 200, 300, 1200].map { |t| l.ok("u", t) }.join(" ")',
      expectedResult: 'true true false true',
      explanation: 'Rack-ready per-client throttling foundation using thread-safe Ruby primitives.',
      extensions: ['Swap in-memory hash for Redis sorted sets cleanly across containers.', 'Attach `Retry-After` response header calculations.'],
      languageLabel: 'Ruby'
    }
  ]
};
