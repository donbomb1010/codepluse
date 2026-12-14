import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2LuaCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Lua', 'simulated', [
    {
      id: 'lua-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Lua 5.4 & LuaJIT ecosystem, LuaRocks & syntax, STRICT local scoping vs global leaks, 8 dynamic types & truthiness (0 IS truthy!!), operators/strings (`..` & `#`), conditionals, and 1-based numeric/generic loops.',
      topics: [
        {
          id: 'lua-intro-uses',
          title: 'Introduction to Lua 5.4, LuaJIT Speed & Embedded Scripting',
          chapterTitle: 'Chapter 1: Lua 5.4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Small fast C-embeddable VM (~300KB binary)', 'LuaJIT vs PUC-Rio Lua 5.4 registers & GC', 'Redis EVAL, Nginx OpenResty, Neovim, Roblox Luau & Love2D', 'Multi-return functions cleanly'],
          shortSummary: 'Lua is an ultra-fast, tiny register-based scripting language embedding seamlessly inside Nginx/OpenResty, Redis scripts, Neovim plugins, Roblox, and game engines.',
          whyImportant: 'Lua powers critical backend infrastructure (Cloudflare/OpenResty Nginx WAFs, Redis atomic Lua rate limiters) as well as gaming (WoW, Roblox, Love2D)!',
          realWorldUse: 'Redis atomic `EVAL` Lua scripts, OpenResty/Kong API gateway plugins, Neovim Lua configs, and C/C++/Rust game engines.',
          explanation: [
            '**Tiny Footprint, Huge Reach**: standard Lua compiles cleanly in ANSI C (~300KB), booting in microseconds inside host engines like Redis, Nginx, and game loops!',
            'Lua functions natively return **multiple values** cleanly (`local ok, err = parse(s)`) without allocating wrapper arrays or tuples!'
          ],
          howItWorks: 'Lua executes bytecode on a fast register-based VM rather than a slow stack VM—and LuaJIT compiles hot paths straight to x64/ARM machine code.',
          syntax: 'local ver = "5.4"\nprint("Lua " .. ver .. " ready!")',
          keyRules: ['ALWAYS declare variables with `local` unless intentionally writing to `_G` globals!', 'Expect **1-based array indexing** (`t[1]`, not `t[0]`!) across standard Lua tables and `ipairs`.', 'Use `..` (double dot) to concatenate strings (never `+`!).'],
          commonMistakes: ['Forgetting `local x = 10` (naked `x = 10` silently writes into `_G["x"]` global table polluting the whole VM!!).', 'Indexing Lua arrays at `arr[0]` (`nil` in 1-based `#arr` arrays!).'],
          terminology: [
            { term: 'Implicit Global Pitfall', definition: 'Writing `x = 1` without `local` puts `x` into global `_G` causing race bugs across modules and slow table lookups.' },
            { term: 'Multi-Return Value', definition: 'Lua’s `(ok, err)` idiomatic pattern returning multiple scalars directly on VM registers cleanly.' }
          ],
          code: 'local function divmod(a, b)\n  return a // b, a % b\nend\nlocal q, r = divmod(17, 5)\nprint(q .. " rem=" .. r)',
          expectedOutput: '3 rem=2',
          lineByLine: [{ line: 'return a // b, a % b', explanation: 'Lua 5.3+ floor division `//` + multi-return avoids temporary wrapper tables!' }],
          exercise: {
            title: 'Local Multi-Return Banner',
            question: 'Write `local function info() return "Lua", 5.4 end`, unpack `local lang, ver = info()`, and `print(lang .. " " .. ver)` printing `"Lua 5.4"`.',
            requirements: ['Use local function, multi-return, and .. concatenation'],
            starterCode: 'local function info()\n  -- Return "Lua", 5.4\nend\nlocal lang, ver = info()\nprint(lang .. " " .. ver)',
            hint: 'return "Lua", 5.4',
            testCases: [{ input: '(none)', expectedOutput: 'Lua 5.4' }],
            solutionCode: 'local function info()\n  return "Lua", 5.4\nend\nlocal lang, ver = info()\nprint(lang .. " " .. ver)',
            solutionExplanation: 'Clean register-based multi-return matches idiomatic Lua library conventions.'
          },
          mcqs: [
            { q: 'What happens inside Lua if you write `count = 10` WITHOUT the leading `local` keyword?', opts: ['SyntaxError', 'Creates a global entry `_G["count"] = 10`, polluting shared VM state and slowing down access!', 'Scoped to block', 'Compile warning'], ans: 1, exp: 'Always prefix variables AND internal functions with `local` (enable `luacheck` / `strict` checks!).' },
            { q: 'Notice `#` array indexing in Lua (`local xs = { "a", "b" }`): what does `xs[0]` evaluate to?', opts: ['"a"', '`nil`! Standard Lua arrays start cleanly at **index `1`** (`xs[1] == "a"`, `xs[2] == "b"`)!', 'Throws BoundsError', '"b"'], ans: 1, exp: 'Assigning `xs[0] = "z"` isn’t even counted by `#xs` or `ipairs(xs)`!' },
            { q: 'Which operator performs integer floor division (`7 // 2 == 3`) introduced in Lua 5.3?', opts: ['/', '`//` (`/` ALWAYS converts to float `3.5` cleanly!)', 'div', 'math.div'], ans: 1, exp: 'Remember `/ ` = float (`7 / 2 == 3.5`), `//` = floor integer division (`7 // 2 == 3`).' },
            { q: 'What major backend systems famously embed Lua scripts for atomic ops & edge routing?', opts: ['PostgreSQL only', 'Redis (`EVAL` atomic scripts) and Nginx (`OpenResty` / Kong / Cloudflare edge)!', 'MongoDB', 'Android Studio'], ans: 1, exp: 'Lua’s fast boot & deterministic sandboxing shine inside servers.' },
            { q: 'Why does `"hello" + "world"` fail in Lua?', opts: ['Only prints', '`+` strictly coerces numbers—string concatenation uses `..` (`"hello" .. "world"`)!', 'Uses .', 'Uses &'], ans: 1, exp: 'Notice `~= ` is Lua’s NOT-EQUAL operator (not `!=`!) too!' }
          ]
        },
        {
          id: 'lua-syntax-luarocks-busted',
          title: 'Lua Syntax (`~=` Not Equal, `--` Comments), `luacheck`, `luarocks` & `busted` Testing',
          chapterTitle: 'Chapter 1: Lua 5.4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Not-equal ~= (never !=!!)', 'Comments -- and multi-line --[[ ... ]]', 'luacheck (catches accidental global leaks!) & stylua', 'luarocks rockspec deps & busted assertions'],
          shortSummary: 'Master Lua’s distinctive syntax (`~=` instead of `!=`, `local` everywhere, `--` comments), enforce clean globals with **`luacheck`**, and verify tests using **`busted`**.',
          whyImportant: 'Two immediate syntax catches for C/JS/Python programmers: Lua’s not-equal is **`~=`** (tilde-equals, NEVER `!=`!), and **`!=` throws an immediate syntax error**!! Also **`--`** starts comments (not `//` which means floor division!).',
          realWorldUse: 'Neovim/OpenResty `luacheck` CI (`luacheck src/`), `stylua` formatter, and `busted` unit specs.',
          explanation: [
            '**Unique Symbols**: `~=` means not-equal; `--` starts comments (`--[[ ... ]]` multi-line); `..` concatenates strings; `//` is floor integer division; `and` / `or` / `not` replace `&&` / `||` / `!`!',
            'Run **`luacheck`** in CI on every file—it immediately flags accidental undeclared global reads/writes (`setting non-standard global variable`), dead locals, and shadowed args!'
          ],
          howItWorks: 'Lua `assert(cond, "msg")` throws a runtime error with message `"msg"` and file/line if `cond` evaluates false/nil.',
          syntax: 'if a ~= b then assert(a > 0, "must be positive") end',
          keyRules: ['Use `~=` for not-equal (never `!=`) and `not x` (never `!x`).', 'Run `luacheck` cleanly to catch missing `local` declarations before bugs ship.', 'Use `assert(cond, msg)` cleanly for invariant checks (remember `assert(val)` returns `val` if truthy!).'],
          commonMistakes: ['Writing `if a != b` or `if !ok` out of JS/C habit (`syntax error`!).', 'Writing `// comment` thinking it’s a C comment (`//` is integer division in Lua 5.3+!!).'],
          terminology: [
            { term: '~= and not', definition: 'Lua’s relational inequality and logical negation operators (`!=` and `!` are syntax errors).' },
            { term: 'luacheck', definition: 'Static analyzer catching forgotten `local` declarations (accidental globals) and unused locals in Lua.' }
          ],
          code: 'local function slug(s)\n  return (s:gsub("^%s+", ""):gsub("%s+$", ""):gsub(" ", "-"):lower())\nend\nassert(slug("Code Pulse") == "code-pulse")\nprint("BUSTED_OK:" .. slug("Lua Five"))',
          expectedOutput: 'BUSTED_OK:lua-five',
          lineByLine: [{ line: 'return (s:gsub(...))', explanation: 'Extra outer parens `( ... )` cleanly discard `gsub`’s 2nd return value (match count)!' }],
          exercise: {
            title: 'Lua `~=` Guard & `assert` Boundary Check',
            question: 'Write `local function clamp(n) if n < 0 then return 0 elseif n > 100 then return 100 else return n end end`, verify `assert(clamp(-5) == 0 and clamp(140) == 100 and 1 ~= 2)`, and `print("PASS:" .. clamp(88))`.',
            requirements: ['Use elseif, ~=, assert, and local function cleanly'],
            starterCode: 'local function clamp(n)\n  -- Clamp 0..100 cleanly with if/elseif/else\n  return n\nend\nassert(clamp(-5) == 0 and clamp(140) == 100 and 1 ~= 2)\nprint("PASS:" .. clamp(88))',
            hint: 'if n < 0 then return 0 elseif n > 100 then return 100 else return n end',
            testCases: [{ input: '(none)', expectedOutput: 'PASS:88' }],
            solutionCode: 'local function clamp(n)\n  if n < 0 then return 0 elseif n > 100 then return 100 else return n end\nend\nassert(clamp(-5) == 0 and clamp(140) == 100 and 1 ~= 2)\nprint("PASS:" .. clamp(88))',
            solutionExplanation: '`elseif` (one word!) and `~=` keep conditionals idiomatic while `assert` verifies boundaries cleanly.'
          },
          mcqs: [
            { q: 'Which operator writes NOT-EQUAL cleanly in Lua?', opts: ['!=', '`~=` (`!=` throws a syntax error!)', '<>', 'not='], ans: 1, exp: 'Tilde-equals `~=` comes from Pascal/ALGOL tradition cleanly.' },
            { q: 'Notice `return (s:gsub(" ", "-"))`: why wrap `s:gsub(...)` in an extra pair of parentheses `( ... )`?', opts: ['No effect', '`string.gsub` returns TWO values (`new_str, match_count`)—wrapping in `( ... )` adjusts multi-return strictly to 1 value!', 'Fixes UTF-8', 'Escapes spaces'], ans: 1, exp: 'Vital Lua idiom whenever passing multi-return calls as single arguments or return values!' },
            { q: 'What happens if you write `// comment` in Lua 5.4?', opts: ['Single-line comment', 'Syntax error! Lua uses `--` for single-line comments (`--[[ ... ]]` multi-line); `//` is integer floor division!', 'Docstring', 'Divides zero'], ans: 1, exp: 'Double-dash `--` comments everything cleanly to end of line.' },
            { q: 'What critical bug does `luacheck` catch automatically across Lua repos?', opts: ['Floating point rounding', 'Missing `local` keywords creating accidental global `_G` leaks + unused locals!', 'Sorts tables', 'Compiles bytecode'], ans: 1, exp: 'Never ship large Lua codebases without `luacheck`.' },
            { q: 'In `local val = assert(tonumber(raw), "bad int")`, what does `assert(...)` return when truthy?', opts: ['boolean true only', '`assert(v, msg)` returns ALL its passed truthy arguments (`val`) directly—handy inline assertion + assignment!', 'nil', 'throws anyway'], ans: 1, exp: 'Built-in `assert(io.open(...))` works cleanly in one line!' }
          ]
        },
        {
          id: 'lua-locals-loops',
          title: 'Lexical `local`, `do...end` Block Scope, Loops (`for`, `repeat..until`) & `break` Rules',
          chapterTitle: 'Chapter 1: Lua 5.4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Numeric for (inclusive! for i = 1, 5, 1) vs Generic pairs/ipairs', 'CRITICAL: Lua has NO continue keyword in Lua 5.4 (do..repeat false trick or if filter!)', 'repeat ... until cond (body variable stays IN SCOPE inside until cond!!)', 'Lua 5.4 <const> and <close> variable attributes!'],
          shortSummary: 'Master Lua’s clean `local` scoping, inclusive `for i = start, stop, step` loops, **`<const>` / `<close>`** (Lua 5.4!) attributes, and why Lua intentionally omits `continue` (`if`/nested `repeat..until true` or `goto`).',
          whyImportant: 'BIG LUA SURPRISES: (1) Numeric `for i = 1, 5` is **INCLUSIVE** (`1,2,3,4,5`) AND `i` is implicitly `local`! (2) **Lua 5.1–5.4 has NO `continue` keyword**—wrap body cleanly inside `if cond then ... end` (or `goto continue` in 5.2+)! (3) Lua 5.4 **`local x <const> = 10`** prevents accidental reassignment AND **`local f <close> = ...`** auto-closes resources on scope exit (RAII!)!',
          realWorldUse: 'Safe numeric 1..#arr iteration, Lua 5.4 `<close>` RAII file closing, and `do...end` lexical scoping.',
          explanation: [
            '**Inclusive Numeric Loops**: `for i = 1, #xs do` starts at `1` and stops cleanly at `#xs` inclusively! Note loop counter `i` cannot be modified safely from inside the body—it is local to the loop.',
            '**`Lua 5.4 <const> & <close>`**: `local MAX <const> = 10` causes an immediate compile error if reassigned; `local f <close> = io.open(...)` invokes `__close` metamethod automatically when exiting block (even on errors!!).'
          ],
          howItWorks: '`repeat ... until cond` runs body AT LEAST ONCE and stops when `cond` becomes true (the opposite condition check of `while`!).',
          syntax: 'local LIMIT <const> = 5\nfor i = 1, LIMIT do\n  if i ~= 3 then print(i) end\nend',
          keyRules: ['Prefix ALL non-exported variables and helpers with `local`.', 'Guard skip-cases cleanly with `if ok then ... end` inside loops since standard Lua omits `continue` (`goto` works in 5.2+ if multi-level skip clarifies flow).', 'Notice `for i = 5, 1, -1` requires explicit negative step `-1` (default step `+1` runs 0 times!).'],
          commonMistakes: ['Writing `continue` inside a Lua loop (`syntax error`—use `if` / `goto`!).', 'Writing `for i = 5, 1 do` omitting `-1` step (executes zero times silently!).'],
          terminology: [
            { term: 'Lua 5.4 <const> / <close>', definition: 'Variable attributes enforcing compile-time immutability (`<const>`) or guaranteed RAII `__close` cleanup on scope exit (`<close>`).' },
            { term: 'Inclusive Numeric Loop', definition: '`for i = a, b` iterates both bounds `[a, b]` inclusively without stepping past `a..#xs`.' }
          ],
          code: 'local total = 0\nfor i = 1, 5 do\n  if i % 2 == 1 then total = total + i end\nend\nprint("sum=" .. total)',
          expectedOutput: 'sum=9',
          lineByLine: [{ line: 'if i % 2 == 1 then total = total + i end', explanation: 'Cleanly filters odd indices `1 + 3 + 5 = 9` without needing a `continue` keyword!' }],
          exercise: {
            title: 'Inclusive Countdown & Filter Loop',
            question: 'Iterate `for i = 5, 1, -1 do` skipping `3` (`if i ~= 3 then ...`), collect string values into `local out = {}` via `out[#out + 1] = tostring(i)`, and print `table.concat(out, ",")` -> `"5,4,2,1"`.',
            requirements: ['Use negative step -1, ~= skip guard, and table.concat'],
            starterCode: 'local out = {}\n-- Loop i from 5 down to 1 step -1, skip 3, push tostring(i) to out\nprint(table.concat(out, ","))',
            hint: 'for i = 5, 1, -1 do\n  if i ~= 3 then out[#out + 1] = tostring(i) end\nend',
            testCases: [{ input: '(none)', expectedOutput: '5,4,2,1' }],
            solutionCode: 'local out = {}\nfor i = 5, 1, -1 do\n  if i ~= 3 then out[#out + 1] = tostring(i) end\nend\nprint(table.concat(out, ","))',
            solutionExplanation: '`out[#out + 1] = ...` appends faster cleanly in tight loops than `table.insert` function calls!'
          },
          mcqs: [
            { q: 'Wait—in Lua 5.4, does the `continue` keyword exist inside `for` / `while` loops?', opts: ['Yes, always', 'NO! Lua intentionally omits `continue` (`if cond then ... end` or `goto label` in 5.2+ skips cleanly; Roblox Luau added `continue` separately)!', 'Only LuaJIT', 'Wait: skip exists'], ans: 1, exp: 'Standard PUC Lua keeps the loop syntax minimal with `if` or `goto`.' },
            { q: 'What executes `for i = 10, 1 do print(i) end` (without `-1` step)?', opts: ['Prints 10..1', 'Prints **NOTHING** (`0` iterations because default step is `+1`, and `10 > 1`)—pass `, -1`!', 'Infinite loop', 'Syntax error'], ans: 1, exp: 'Always include explicit `, -1` for descending loops!' },
            { q: 'What Lua 5.4 variable attribute runs cleanup `__close` reliably even if an error interrupts a function (`local f <close> = ...`)?', opts: ['<final>', '`<close>` (to-be-closed variable attribute, Lua 5.4+ RAII!)', '<defer>', '<auto>'], ans: 1, exp: 'Replaces brittle manual `close()` boilerplate across Lua 5.4 file handlers!' },
            { q: 'Notice `break` placement rule in Lua: why MUST `break` sit as the LAST statement inside its enclosing block (`if x then break end`)?', opts: ['Allows arbitrary statements after break', 'In Lua 5.1/clean blocks, `break` ends a block—put `do break end` temporarily ONLY when debugging early loop breaks!', 'Breaks outer loops too', 'Syntax doesn’t care'], ans: 0, exp: 'Lua 5.2+ relaxed `break` placement, while `if cond then break end` keeps intent clear.' },
            { q: 'In `repeat local line = read(); until line == "EOF"`, is `line` visible inside the `until` condition expression?', opts: ['No, out of scope', 'Yes! Unlike C `do...while`, Lua specifically keeps locals declared inside `repeat` IN SCOPE inside `until`!', 'Global only', 'Nil'], ans: 1, exp: 'Great detail showing Lua’s careful lexical scope rules.' }
          ]
        },
        {
          id: 'lua-types-truthiness',
          title: 'The 8 Lua Types, `0` & `""` Truthiness Trap!, `tonumber` & `math` Safety',
          chapterTitle: 'Chapter 1: Lua 5.4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['8 types: nil, boolean, number (int64/float64), string, function, userdata, thread, table', 'ONLY nil and false are falsy! (0, "", {} are ALL truthy!)', 'tonumber("42x") -> nil cleanly vs silent C atoi', 'Ternary trap: `cond and a or b` fails cleanly if `a` is `false` or `nil`!!'],
          shortSummary: 'Avoid huge Lua bugs: **`0` and `""` evaluate TRUTHY**, and Lua’s `cond and a or b` ternary idiom **BREAKS whenever `a` is `false` or `nil`**—write explicit `if/else` when `a` can be falsy!',
          whyImportant: 'Treating `0` or `""` like Python falsy values, or using `cond and a or b` when `a` can evaluate `false`/`nil`, silently corrupts boolean flags and fallbacks!',
          realWorldUse: 'Safe `tonumber(raw, 10)`, Redis Lua `cjson.null` checks, and defensive fallback logic.',
          explanation: [
            '**Only `false` and `nil` are falsy** in Lua: **`0`, `""`, and `{}` are ALL TRUTHY**! Never test `if count then` expecting `0` to be false—write `if count > 0 then`!',
            '**`cond and a or b` Ternary Trap**: if `cond` is `true` AND `a` is `false` or `nil`, `true and false or b` evaluates **`b`** instead of `false`!! Use standard `if cond then ... else ... end` whenever `a` might be false/nil!'
          ],
          howItWorks: 'Lua 5.3+ distinguishes internal `integer` (64-bit exact `math.type(5) == "integer"`) and `float` (`"float"`) cleanly inside the unified `number` type!',
          syntax: 'local n = tonumber("42x") -- nil cleanly!\nlocal res = (n ~= nil) and n or -1',
          keyRules: ['NEVER write `x or default` when `x = false` is a valid boolean value (`if x == nil then x = default end`!).', 'NEVER use `cond and a or b` when `a` can ever evaluate `false` or `nil`!', 'Parse strings safely with `tonumber(str, base)` (`nil` on invalid input!).'],
          commonMistakes: ['Writing `local enabled = cfg.enabled or true` when `cfg.enabled = false` (`false or true` flips `enabled` BACK TO `true`!! Write `if cfg.enabled == nil then enabled = true end`!).', 'Expecting `0` or `""` to act falsy in `if x then`!'],
          terminology: [
            { term: 'and/or Ternary Trap', definition: '`cond and nil_or_false or fallback` collapses to `fallback` because `and` yields a falsy value directly into `or`!' }
          ],
          code: 'local cfg = { tls = false }\nlocal tls = cfg.tls\nif tls == nil then tls = true end\nlocal truthy_zero = (0 and "YES" or "NO")\nprint(tostring(tls) .. " zero_truthy=" .. truthy_zero .. " bad=" .. tostring(tonumber("9x")))',
          expectedOutput: 'false zero_truthy=YES bad=nil',
          lineByLine: [{ line: 'if tls == nil then tls = true end', explanation: 'Preserves explicit `false` setting without falling prey to `false or true -> true` bug!' }],
          exercise: {
            title: 'Safe Boolean Default & `tonumber` Range Validator',
            question: 'Write `local function read_port(s) local n = tonumber(s, 10); if n and n >= 1 and n <= 65535 and math.type(n) == "integer" then return n else return -1 end end`. Print `read_port("443") .. " " .. read_port("443px") .. " " .. read_port("4.5")` -> `"443 -1 -1"`.',
            requirements: ['Use tonumber(s, 10) and Lua 5.4 math.type(n) == "integer" cleanly'],
            starterCode: 'local function read_port(s)\n  local n = tonumber(s, 10)\n  -- Check n non-nil, integer via math.type(n), and 1..65535\n  return -1\nend\nprint(read_port("443") .. " " .. read_port("443px") .. " " .. read_port("4.5"))',
            hint: 'if n and math.type(n) == "integer" and n >= 1 and n <= 65535 then return n else return -1 end',
            testCases: [{ input: '(none)', expectedOutput: '443 -1 -1' }],
            solutionCode: 'local function read_port(s)\n  local n = tonumber(s, 10)\n  if n and math.type(n) == "integer" and n >= 1 and n <= 65535 then\n    return n\n  else\n    return -1\n  end\nend\nprint(read_port("443") .. " " .. read_port("443px") .. " " .. read_port("4.5"))',
            solutionExplanation: '`math.type` cleanly rejects decimal floats (`"4.5"`) while `tonumber(..., 10)` rejects `"443px"` cleanly.'
          },
          mcqs: [
            { q: 'What bug ruins `local cache = opts.cache or true` if caller passes `{ cache = false }`?!', opts: ['NilError', '`false or true` evaluates to **`true`**, silently overriding the caller’s explicit `false`—check `if opts.cache == nil` instead!', 'Syntax error', 'Returns opts'], ans: 1, exp: 'Never use `or default` on boolean flags!' },
            { q: 'What evaluates `if 0 and "" then print("T") else print("F") end` in Lua?', opts: ['"F"', '`"T"`! ONLY `false` and `nil` are falsy in Lua—`0` and `""` are both TRUTHY!', 'TypeError', 'nil'], ans: 1, exp: 'Check `#str > 0` and `num ~= 0` explicitly.' },
            { q: 'Notice `local flag = cond and false or true`: if `cond` is `true`, what does Lua evaluate?!', opts: ['false', '`true`!! Because `true and false` evaluates `false`, then `false or true` yields `true`!', 'nil', 'Syntax error'], ans: 1, exp: 'NEVER use `and/or` as a ternary when the middle result can be `false` or `nil`!' },
            { q: 'What returns `tonumber("12abc")` in Lua compared to C `atoi("12abc")`?', opts: ['12', '`nil` cleanly (zero silent partial numeric parsing)!', '0', 'Throws error'], ans: 1, exp: '`tonumber` fails cleanly to `nil` on garbage characters.' },
            { q: 'In Lua 5.3+, what does `math.type(5)` vs `math.type(5.0)` return?', opts: ['"number" and "number"', '`"integer"` and `"float"` cleanly distinguishing exact 64-bit ints from IEEE floats inside Lua’s `number` type!', '"int" and "double"', 'nil'], ans: 1, exp: 'Remember `type(5.0)` is `"number"` for both; `math.type` checks subtype!' }
          ]
        },
        {
          id: 'lua-operators-strings-patterns',
          title: 'String Concatenation (`..`), Long Brackets (`[[...]]`) & Lua Patterns (Not Full Regex!)',
          chapterTitle: 'Chapter 1: Lua 5.4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Strings are immutable interned bytes; #s measures BYTES!', 'string.format("%s=$%d.%02d", ...)', 'Escaping Lua magic chars via % (NOT backslash \\!! %d %s %.)', 'CRITICAL: Lua Patterns omit alternation (a|b) and {m,n} quantifiers!'],
          shortSummary: 'Format text cleanly via `string.format`, escape raw blocks with `[[...]]`, and write Lua’s ultra-fast **Patterns** (`%d`, `%.`—escaped with **`%`**, NOT backslash `\\`!!).',
          whyImportant: 'MASSIVE LUA PATTERN GOTCHA: Lua does **NOT** include full PCRE regexes to keep its binary tiny! Instead Lua uses **Patterns** where **`%`** escapes classes (`%d+`, `%s+`, `%.`) — writing `\\d` or `(a|b)` does NOT work in plain Lua `string.match`!!',
          realWorldUse: 'Fast string tokenizers (`string.gmatch`), config parsers (`string.match`), and clean `string.format` reports.',
          explanation: [
            '**`%` Not `\\`**: Lua patterns write `%d` (digits), `%a` (letters), `%s` (whitespace), and `%.` (literal dot)!',
            '**`string.gmatch(s, "pat")`**: returns an iterator directly cleanly for `for k, v in s:gmatch("(%a+)=(%d+)") do`! And wrap multi-line strings with **`[[...]]`** (or `[=[...]=]` nesting brackets!) avoiding escape noise cleanly.'
          ],
          howItWorks: 'Notice `string.find` & `string.match` return `nil` on mismatch (or 1-based start/end byte indices)—check `plain = true` (`str:find("a.b", 1, true)`) for instant literal substring checks without escaping magic `.` / `-` characters!',
          syntax: 'local maj, min = ("v3.4"):match("^v(%d+)%.(%d+)$")\nlocal literal_hit = ("a-b"):find("-", 1, true)',
          keyRules: ['Escape Lua pattern magic chars `( ) . % + - * ? [ ^ $` with **`%`** (`%-` for literal hyphen, `%.` for literal dot!), NEVER `\\`.', 'Pass `1, true` (`s:find(sub, 1, true)`) when doing plain literal substring search (CRITICAL trap: `"-"` is a non-greedy quantifier in Lua patterns—so `("a-b"):find("-")` matches wrong without `true`!).', 'Remember Lua `%d` matches digits and `#str` measures BYTES (use `utf8.len` in Lua 5.3+ for UTF-8 characters!).'],
          commonMistakes: ['Writing `s:find("user-1")` WITHOUT `plain=true` or `%-` (`"-"` is a lazy quantifier in Lua patterns so `"foo-bar":find("o-b")` behaves unexpectedly unless escaped `%-` or `plain=true`!!).', 'Writing PCRE `\\d+` instead of `%d+` in `string.match`!'],
          terminology: [
            { term: 'Lua Pattern % Escape', definition: 'Lightweight 500-line pattern engine using `%` instead of `\\` (`%d`, `%.`, `%-`) without alternation `|` or `{m,n}`.' },
            { term: 'Plain Search Flag (1, true)', definition: 'Disables Lua pattern magic chars in `string.find(sub, 1, true)` so `-` and `.` match literally.' }
          ],
          code: 'local maj, min = ("v2.9"):match("^v(%d+)%.(%d+)$")\nlocal has_dash = ("user-1"):find("r-1", 1, true) ~= nil\nprint(maj .. ":" .. min .. " " .. tostring(has_dash) .. " " .. string.format("%02d", 5))',
          expectedOutput: '2:9 true 05',
          lineByLine: [{ line: '("user-1"):find("r-1", 1, true)', explanation: 'Passes `1, true` (`plain = true`) so `-` matches strictly as literal hyphen rather than lazy quantifier!' }],
          exercise: {
            title: 'Lua `%d` Semver Capture & `gmatch` Pair Extractor',
            question: 'Scan `local line = "id=7 pts=42"` cleanly using `for k, v in line:gmatch("(%a+)=(%d+)") do` inserting `m[k] = tonumber(v)`. Print `m.id .. ":" .. m.pts` -> `"7:42"`.',
            requirements: ['Use string:gmatch with Lua pattern captures (%a+)=(%d+)'],
            starterCode: 'local line = "id=7 pts=42"\nlocal m = {}\n-- Scan k=v pairs via line:gmatch("(%a+)=(%d+)") into m\nprint(m.id .. ":" .. m.pts)',
            hint: 'for k, v in line:gmatch("(%a+)=(%d+)") do m[k] = tonumber(v) end',
            testCases: [{ input: '(none)', expectedOutput: '7:42' }],
            solutionCode: 'local line = "id=7 pts=42"\nlocal m = {}\nfor k, v in line:gmatch("(%a+)=(%d+)") do\n  m[k] = tonumber(v)\nend\nprint(m.id .. ":" .. m.pts)',
            solutionExplanation: '`gmatch` turns pattern scans straight into crisp `for..in` loops cleanly.'
          },
          mcqs: [
            { q: 'Why does `("v1.2"):match("\\d+\\.\\d+")` return **`nil`** in Lua?!', opts: ['Needs Anchors', 'Lua Patterns use **`%`** for character classes & escaping (`%d+%.%d+`), NEVER backslash `\\`!', 'Match returns boolean', 'Only numbers'], ans: 1, exp: 'Also notice `%-` escapes hyphen because `-` is Lua’s lazy 0-or-more quantifier!' },
            { q: 'What sneaky bug hits checking `if url:find("my-app") then` WITHOUT `, 1, true`?!', opts: ['Never finds', '`-` in `"my-app"` acts as a lazy pattern quantifier instead of a literal hyphen—pass `url:find("my-app", 1, true)` (`plain = true`)!', 'Case insensitive', 'Slow regex'], ans: 1, exp: 'ALWAYS pass `1, true` (`start=1, plain=true`) for literal substring checks!' },
            { q: 'How do you discard the extra `count` return value cleanly when assigning `local s = ("a b"):gsub(" ", "_")`?', opts: ['No issue cleanly on local `local s =`', 'In single local assignment `local s = ("a b"):gsub(...)`, Lua adjusts to 1 value automatically—ONLY inside function arguments `print((s:gsub(...)))` do outer parens discard the 2nd count!', 'SyntaxError', 'Must use local _, _'], ans: 1, exp: '`print(s:gsub(...))` prints BOTH strings AND integer count unless wrapped in extra `( ... )`!' },
            { q: 'Which standard Lua 5.3+ module counts Unicode code points accurately instead of `#str` byte length?', opts: ['string.utf8', '`utf8.len(str)` (`utf8` library built cleanly into standard Lua 5.3/5.4 core!)', 'unicode.count', 'mbstring'], ans: 1, exp: '`#("café")` returns `5` bytes; `utf8.len("café")` returns `4` code points cleanly!' },
            { q: 'Does standard PUC Lua `string.match` support regex alternation like `"(cat|dog)"`?', opts: ['Yes', 'No! Plain Lua patterns omit `|` alternation and `{m,n}` repeat counts cleanly (use character sets `[...]` or separate matches/LPeg)!', 'Only LuaJIT', 'Wait: {1,3} works'], ans: 1, exp: 'Keeping the pattern engine ~500 lines of C omits regex backtracking monsters too!' }
          ]
        },
        {
          id: 'lua-tables',
          title: 'Tables (`{}`): Unified Arrays, Hash Maps, `#t` Length Holes Trap & Array Ops',
          chapterTitle: 'Chapter 2: Tables, Closures & Metatables',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['1-based dense arrays vs string/object hash maps inside ONE Table type', 'CRITICAL: Sparse arrays ({10, nil, 30}) make `#t` length & ipairs UNDEFINED/STOP EARLY!!', 'Safe table.insert / table.remove / table.concat / table.sort', 'Iterate pairs(map) (unordered) vs ipairs(arr) (1..N integer keys!)'],
          shortSummary: 'Harness Lua’s single brilliant **`table`** structure cleanly as arrays (`ipairs`, `table.concat`) and hash maps (`pairs`), while avoiding **`#t` / `nil`-hole length bugs**!',
          whyImportant: 'TOP LUA PITFALL: putting **`nil`** inside a Lua array (`local xs = { "a", nil, "c" }`) creates a **"hole"** where `ipairs(xs)` stops cleanly at index `1` AND `#xs` becomes unreliable!! NEVER insert `nil` into dense arrays (use `false` sentinel or `table.pack(..., nil, ...).n`)!',
          realWorldUse: 'Fast Redis/OpenResty configs, `table.concat(buf)` O(n) string building (NEVER `s = s .. x` in a loop!!), and sparse-free lists.',
          explanation: [
            '**One Table Type, Two Parts internally**: a C integer array (`1..n`) + a Hash table! **`ipairs(t)`** walks sequential `1, 2, 3...` stopping at the first `nil`; **`pairs(t)`** visits ALL keys (in non-deterministic hash order!).',
            'Never build huge strings with `s = s .. part` in a loop (`O(n^2)` interning copies!)—push parts into `local buf = {}` and call **`table.concat(buf)`** (`O(n)` linear C join!!).'
          ],
          howItWorks: '`t[#t + 1] = val` appends faster than `table.insert(t, val)` in hot loops while `table.remove(t, 1)` shifts O(n) elements.',
          syntax: 'local m = { host = "db", ["Content-Type"] = "json" }\nlocal arr = { "a", "b" }; arr[#arr + 1] = "c"',
          keyRules: ['NEVER leave `nil` gaps inside sequential arrays intended for `#t` or `ipairs`.', 'Always use `table.concat(parts, sep)` cleanly for joining strings in loops (`O(n)` vs `..` `O(n^2)`).', 'Remember `pairs(map)` order is undefined—sort keys first (`table.sort(keys)`) whenever output must be deterministic!'],
          commonMistakes: ['Writing `s = s .. line` inside a 10,000-line loop freezing Lua GC (`table.concat` solves cleanly in milliseconds!).', 'Deleting array entries by setting `arr[i] = nil` inside forward `ipairs` or leaving holes instead of `table.remove(arr, i)` (loop backwards when removing multiple!).'],
          terminology: [
            { term: 'Array Hole Trap', definition: 'Assigning `nil` inside `1..n` sequence creates sparse gaps breaking `#t` length and cutting `ipairs` loops short.' },
            { term: 'ipairs vs pairs', definition: '`ipairs` steps strictly `1, 2, 3...` until first `nil`; `pairs` iterates every key (array + hash) in arbitrary hash order.' }
          ],
          code: 'local m = { z = 1, a = 3, m = 2 }\nlocal keys = {}\nfor k in pairs(m) do keys[#keys + 1] = k end\ntable.sort(keys)\nlocal out = {}\nfor _, k in ipairs(keys) do out[#out + 1] = k .. "=" .. m[k] end\nprint(table.concat(out, " "))',
          expectedOutput: 'a=3 m=2 z=1',
          lineByLine: [{ line: 'table.sort(keys); for _, k in ipairs(keys)', explanation: 'Collects and sorts keys so `pairs(m)` randomness never alters printed order!' }],
          exercise: {
            title: 'O(n) Frequency Map & `table.concat` Formatter',
            question: 'Count occurrences of `local words = { "go", "lua", "go", "rs" }` inside `local freq = {}`, sort unique keys via `table.sort`, format `"k:v"`, and `print(table.concat(out, ","))` -> `"go:2,lua:1,rs:1"`.',
            requirements: ['Use pairs, table.sort, ipairs, and table.concat cleanly'],
            starterCode: 'local words = { "go", "lua", "go", "rs" }\nlocal freq = {}\nfor _, w in ipairs(words) do freq[w] = (freq[w] or 0) + 1 end\n-- Collect keys from freq, sort, build "k:v" array, join with ","\n',
            hint: 'local ks = {}\nfor k in pairs(freq) do ks[#ks + 1] = k end\ntable.sort(ks)\nlocal out = {}\nfor _, k in ipairs(ks) do out[#out + 1] = k .. ":" .. freq[k] end\nprint(table.concat(out, ","))',
            testCases: [{ input: '(none)', expectedOutput: 'go:2,lua:1,rs:1' }],
            solutionCode: 'local words = { "go", "lua", "go", "rs" }\nlocal freq = {}\nfor _, w in ipairs(words) do freq[w] = (freq[w] or 0) + 1 end\nlocal ks = {}\nfor k in pairs(freq) do ks[#ks + 1] = k end\ntable.sort(ks)\nlocal out = {}\nfor _, k in ipairs(ks) do out[#out + 1] = k .. ":" .. freq[k] end\nprint(table.concat(out, ","))',
            solutionExplanation: 'Deterministic key sorting + `table.concat` avoids hash instability and `O(n^2)` string building.'
          },
          mcqs: [
            { q: 'Why does `local t = { "a", nil, "c" }; print(#t)` create subtle bugs in Lua?', opts: ['Syntax error', '`nil` inside a sequence creates a **hole**—`ipairs(t)` stops at index `1`, and `#t` length is non-deterministic/undefined across table boundaries!', 'Throws NullError', 'Returns 2 always'], ans: 1, exp: 'Use `false` as a dense slot placeholder or store explicit `.n` count (`table.pack`).' },
            { q: 'Compare `pairs(tbl)` vs `ipairs(tbl)` cleanly:', opts: ['Identical', '`ipairs` walks integer indices `1, 2, 3...` in guaranteed sequence until `nil`; `pairs` visits ALL array + string keys in unordered hash sequence!', 'pairs faster', 'ipairs visits strings'], ans: 1, exp: 'Remember since Lua 5.3+, `table.sort` works directly on `1..#t` array keys (`ipairs`).' },
            { q: 'Why replace `s = s .. row` inside a 50,000-row Lua CSV generator with `buf[#buf + 1] = row; table.concat(buf)`?', opts: ['Strings are mutable', 'Lua interns immutable strings—repeated `..` allocates and hashes growing strings in `O(n^2)` work whereas `table.concat` merges in `O(n)` C speed!', 'Fixes UTF-8', 'Lua 5.4 error'], ans: 1, exp: 'Single biggest Lua string optimization tip.' },
            { q: 'Notice Lua’s `local m = { a = 1, b = 2 }`: how do you also test if `"c"` exists without copying or sorting?', opts: ['m:has("c")', '`m.c ~= nil` (all table keys evaluate directly to `nil` when absent!)', 'exists(m, "c")', '#m.c > 0'], ans: 1, exp: 'Remember if `false` can be stored, test `~= nil` cleanly (`not m.c` treats `false` and `nil` the same!).' },
            { q: 'In `table.sort(rows, function(a, b) return a.pts > b.pts end)`, what strict rule MUST the comparator satisfy to avoid runtime errors?', opts: ['Must use <= on ties', 'Strict weak ordering: MUST return **`false`** when `a.pts == b.pts` (using `>=` crashes `"invalid order function for sorting"` in Lua!!)!', 'Must return -1/0/1', 'Sorts descending automatically'], ans: 1, exp: 'CRITICAL Lua sort trap: ALWAYS use `<` or `>`, NEVER `<=` or `>=` in `table.sort` comparators!!' }
          ]
        },
        {
          id: 'lua-closures-modules',
          title: 'Functions, Varargs (`...` / `table.pack`), Lexical Closures & Clean Lua Modules',
          chapterTitle: 'Chapter 2: Tables, Closures & Metatables',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['First-class local functions & upvalue lexical closures', 'Varargs ... & safe table.pack(...) preserving nil arguments via .n!', 'Modern Lua module pattern (local M = {}; ... return M) vs deprecated module(..., package.seeall)!', 'Method colon syntax obj:fn() vs dot obj.fn(obj)'],
          shortSummary: 'Write self-contained modules (`local M = {}; ... return M`), preserve `nil` inside varargs using `table.pack`, capture fast lexical **upvalues**, and master `obj:method()` vs `obj.method(obj)`.',
          whyImportant: 'Two essential Lua idioms: (1) Always return a local table **`return M`** from modules (modern Lua **removed** legacy global `module(..., package.seeall)`!). (2) **`{...}` silently drops trailing/interior `nil`s**—use **`table.pack(...)`** (`args.n`!) whenever varargs may include `nil`!!',
          realWorldUse: 'Clean Neovim/OpenResty `require("my.mod")` libraries, callback upvalues, and variadic wrappers.',
          explanation: [
            '**`obj:speak(x)`** is pure syntactic sugar for **`obj.speak(obj, x)`**—automatically passing `self` as parameter 1 (`function M:speak(x)` mirrors it on definition!).',
            '**`local M = {} ... return M`**: keep everything `local` inside files, attach public API functions onto `M`, and `return M` at EOF (`require` caches `package.loaded[name]` automatically on 1st load!).'
          ],
          howItWorks: 'Lua compiles local function captures cleanly as fast VM **upvalues** (`local function makeAdder(base) return function(x) return base + x end end`).',
          syntax: 'local M = {}\nfunction M.add(a, b) return a + b end\nreturn M',
          keyRules: ['Keep everything inside modules `local` inside `local M = {} ... return M` (never leak globals or use deprecated `module()`!).', 'Match dot vs colon consistently: define `function T:m()` -> call `obj:m()`; define `function M.fn()` -> call `M.fn()`.', 'Use `table.pack(...)` + `select("#", ...)` rather than `{...}` when varargs can contain `nil`s!'],
          commonMistakes: ['Calling `obj.speak("hi")` (dot) when `speak` was defined `function Obj:speak(msg)` expecting `self` (`self` becomes `"hi"` and `msg` becomes `nil`!!).', 'Writing `local args = {...}; #args` ignoring nil-hole truncation (`select("#", ...)` counts exact passed args cleanly!).'],
          terminology: [
            { term: 'Colon Self Sugar (:)', definition: '`obj:fn(a)` automatically inserts `obj` as the implicit first argument (`obj.fn(obj, a)`).' },
            { term: 'Upvalue', definition: 'Enclosing lexical variable captured safely by a nested Lua closure even after the outer function returns.' }
          ],
          code: 'local function make_counter(start)\n  local n = start\n  return function(step)\n    n = n + (step or 1)\n    return n\n  end\nend\nlocal c = make_counter(10)\nprint(c(2) .. " " .. c(3))',
          expectedOutput: '12 15',
          lineByLine: [{ line: 'local n = start; return function(step) ...', explanation: 'Encapsulates private mutable `n` cleanly inside closure upvalue unreachable from outside!' }],
          exercise: {
            title: 'Zero-Global Module Pattern & Vararg Nil-Safe Counter',
            question: 'Write `local function pack_count(...) local t = table.pack(...); return t.n end` and module `local M = {}; function M.hi(n) return "Hi:" .. n end`. Print `pack_count("a", nil, nil) .. " " .. M.hi("Lua")` -> `"3 Hi:Lua"`.',
            requirements: ['Use table.pack(...).n cleanly preserving trailing nils and local M module style'],
            starterCode: 'local function pack_count(...)\n  -- Return exact arg count including trailing nils via table.pack\n  return 0\nend\nlocal M = {}\nfunction M.hi(n) return "Hi:" .. n end\nprint(pack_count("a", nil, nil) .. " " .. M.hi("Lua"))',
            hint: 'local t = table.pack(...); return t.n',
            testCases: [{ input: '(none)', expectedOutput: '3 Hi:Lua' }],
            solutionCode: 'local function pack_count(...)\n  local t = table.pack(...)\n  return t.n\nend\nlocal M = {}\nfunction M.hi(n) return "Hi:" .. n end\nprint(pack_count("a", nil, nil) .. " " .. M.hi("Lua"))',
            solutionExplanation: '`table.pack(...)` stores exact count in `.n` (or `select("#", ...)` with zero table allocation!).'
          },
          mcqs: [
            { q: 'Why does `local n = #{...}` return `1` (wrong!) for `fn("a", nil, nil)` while `select("#", ...)` / `table.pack(...).n` returns `3`?', opts: ['Bug in varargs', '`{...}` places `nil` holes cleanly breaking `#`, whereas `select("#", ...)` & `table.pack(...).n` record exact vararg count!', 'Lua drops trailing params', 'Strict warning'], ans: 1, exp: '`select("#", ...)` also allocates zero tables!' },
            { q: 'What bug hits defining `function Widget:draw(x)` and accidentally calling `w.draw(10)` with a DOT `.` instead of COLON `:`?', opts: ['Syntax error', '`self` receives `10` and `x` becomes `nil`! Always match `:` on both definition AND call (or pass `w.draw(w, 10)`)!', 'Skips call', 'Calls global draw'], ans: 1, exp: 'Dot vs colon mismatches are Lua’s #1 OOP call bug.' },
            { q: 'How do modern Lua libraries export functions without polluting `_G` globals?', opts: ['module(..., package.seeall)', 'Declare `local M = {}`, populate `M.fn = ...`, and `return M` cleanly at EOF!', 'setfenv()', 'export keyword'], ans: 1, exp: 'Lua 5.2+ dropped `module()`/`setfenv()` cleanly in favor of `return M`.' },
            { q: 'Wait—when `require("app.util")` runs TWICE across two files in the same Lua VM, how many times does `app/util.lua` execute?', opts: ['Twice', '**Once!** `require` caches the returned table inside `package.loaded["app.util"]` cleanly!', 'Every call', 'Only if global'], ans: 1, exp: 'Note returning `nil` caches `true`—always `return M` explicitly!' },
            { q: 'Notice what happens in `for k = 1, 3 do fns[k] = function() return k end end`: does Lua share ONE `k` like old JS `var` or create distinct loop captures?', opts: ['Shares k=3', 'Each loop iteration binds a fresh local `k` cleanly so `fns[1]()` returns **`1`**!', 'Nil', 'SyntaxError'], ans: 1, exp: 'Both numeric `for` and `for..in` create fresh per-iteration lexical upvalues cleanly.' }
          ]
        },
        {
          id: 'lua-recursion-tailcalls',
          title: 'Recursion, Guaranteed Proper Tail Calls (`return fn(...)`) & Stack Limits',
          chapterTitle: 'Chapter 2: Tables, Closures & Metatables',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Lua GUARANTEES Proper Tail Calls (unlimited stack state machines!)', 'CRITICAL rule: ONLY exact `return fn(args)` triggers tail call (`return 1 + fn(x)` or `(fn(x))` disables it!)', 'Memoized recursion cleanly in local tables', 'Avoiding O(2^n) trees'],
          shortSummary: 'Write infinite-depth state machines cleanly with Lua’s **guaranteed Proper Tail Calls** (`return fn(...)`), avoiding expressions around `return` that silently break tail optimization.',
          whyImportant: 'Unlike Python/Ruby/Dart/Java, Lua **officially guarantees Proper Tail Calls (`OP_TAILCALL`) in the language spec**—so `return stateB(nextArg)` uses **ZERO** call stack (`goto` speed!) even between mutually recursive state functions!!',
          realWorldUse: 'Zero-stack finite-state-machine parsers, coroutines/protocol handlers, and clean recursive algorithms.',
          explanation: [
            '**Strict Tail-Call Rule**: ONLY **`return expr(args)`** (where `expr(args)` is the ENTIRE returned expression!) reuses the current stack frame!',
            'Adding ANYTHING afterward—`return fn(n) + 1`, `return (fn(n))` (outer parens force 1 value adjustment!), or `local r = fn(n); return r`—destroys tail-call elimination (`C stack overflow`)!'
          ],
          howItWorks: 'Notice Lua supports even **mutual tail calls** (`room1()` -> `return room2()` -> `return room1()`) safely at zero stack growth!',
          syntax: 'local function sum_tail(n, acc)\n  if n <= 0 then return acc end\n  return sum_tail(n - 1, acc + n)\nend',
          keyRules: ['Keep tail calls strictly unadorned (`return f(...)` with NO operators or extra parentheses `(f(...))`!).', 'Pass local `memo = memo or {}` tables instead of globals when memoizing tree recursion.', 'Use Proper Tail Calls freely for clean multi-function FSM transitions in Lua!'],
          commonMistakes: ['Writing `return (loop(n - 1))` thinking outer parens don’t matter (outer parens force Lua to emit `OP_CALL` + truncate results rather than `OP_TAILCALL`, causing stack overflow!!).'],
          terminology: [{ term: 'Proper Tail Call (PTC)', definition: 'Language-guaranteed stack-frame reuse occurring strictly on exact `return func(args)` statements.' }],
          code: 'local function fact(n, acc)\n  if n <= 1 then return acc end\n  return fact(n - 1, acc * n)\nend\nprint(fact(5, 1) .. " " .. fact(0, 1))',
          expectedOutput: '120 1',
          lineByLine: [{ line: 'return fact(n - 1, acc * n)', explanation: 'Compiles cleanly to `OP_TAILCALL` running in O(1) VM stack space!' }],
          exercise: {
            title: 'Mutual Proper-Tail-Call Ping-Pong Counter',
            question: 'Write `local ping, pong` mutual tail functions: `ping(n)` returns `n` if `n <= 0` else `return pong(n - 1)`; `pong(n)` returns `-1` if `n <= 0` else `return ping(n - 1)`. Print `ping(4) .. " " .. ping(3)` -> `"0 -1"`.',
            requirements: ['Use mutual Proper Tail Calls return ping(...) / return pong(...) cleanly'],
            starterCode: 'local ping, pong\nfunction ping(n)\n  if n <= 0 then return 0 end\n  -- Proper tail call to pong(n - 1)\nend\nfunction pong(n)\n  if n <= 0 then return -1 end\n  -- Proper tail call to ping(n - 1)\nend\nprint(ping(4) .. " " .. ping(3))',
            hint: 'return pong(n - 1) and return ping(n - 1)',
            testCases: [{ input: '(none)', expectedOutput: '0 -1' }],
            solutionCode: 'local ping, pong\nfunction ping(n)\n  if n <= 0 then return 0 end\n  return pong(n - 1)\nend\nfunction pong(n)\n  if n <= 0 then return -1 end\n  return ping(n - 1)\nend\nprint(ping(4) .. " " .. ping(3))',
            solutionExplanation: 'Even pre-declaring `local ping, pong` enables mutually tail-recursive transitions in O(1) stack!'
          },
          mcqs: [
            { q: 'Which ONE of these `return` statements actually triggers Lua’s guaranteed `OP_TAILCALL` optimization?', opts: ['return f(n - 1) + 0', 'return (f(n - 1))', '`return f(n - 1)` (ONLY bare `return call(args)` with nothing wrapping or modifying its result!)', 'local x = f(n - 1); return x'], ans: 2, exp: 'Any operation or extra parenthesis forces the caller frame to remain on stack!' },
            { q: 'Unlike JVM/Python, what happens cleanly if two Lua functions `stateA()` and `stateB()` call each other `1,000,000` times via `return stateB()` / `return stateA()`?', opts: ['Stack overflow at 200', 'Runs effortlessly in **O(1) constant stack memory** via Proper Tail Calls!', 'Throws RecursionError', 'Only LuaJIT optimizes'], ans: 1, exp: 'Every Lua implementation spec guarantees Proper Tail Calls!' },
            { q: 'Why write `local f, g` forward declarations BEFORE `function f() ... g() end` in Lua?', opts: ['No reason', 'Without forward declaration `local g`, calling `g()` inside `f` resolves to global `_G["g"]` instead of the later local `g`!', 'SyntaxError', 'Faster tables'], ans: 1, exp: 'Crucial rule for mutually recursive local functions in Lua.' },
            { q: 'Notice `local function f()` in Lua: what does Lua desugar that syntax into internally?', opts: ['Static named fn', '`local f; f = function()` — meaning direct self-recursion inside `local function f()` works cleanly automatically!', 'Global f', 'Global + local'], ans: 1, exp: 'Because `local f` binds BEFORE the function body compiles, self-recursion resolves locally—whereas `local f = function() f() end` (missing `local f` beforehand!) would hit global `_G.f`!!' },
            { q: 'CRITICAL CATCH ABOVE: compare `local function f() f() end` vs `local f = function() f() end`!', opts: ['Identical', 'In `local f = function() f() end`, inner `f()` looks up GLOBAL `_G.f` (nil crash!) unless written `local function f()` or `local f; f = function()`!', 'Both crash', 'Second is faster'], ans: 1, exp: 'ALWAYS write `local function f(...)` for recursive local helpers!' }
          ]
        },
        {
          id: 'lua-metatables-oop',
          title: 'Metatables (`__index`, `__newindex`, `__tostring`, `__eq`) & Prototype OOP',
          chapterTitle: 'Chapter 2: Tables, Closures & Metatables',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['setmetatable(obj, Class) + Class.__index = Class OOP', '__newindex read-only / validation proxies (`rawget` / `rawset` bypass!)', 'Operator overloading (__add, __eq, __tostring, __len)', 'Prototype inheritance via Class chaining'],
          shortSummary: 'Build fast prototype classes (`Class.__index = Class`), operator-overloaded vectors, and read-only proxy tables safely using Lua **Metatables** + `rawget`/`rawset`.',
          whyImportant: 'Lua doesn’t bake rigid `class` keywords into the VM—instead **Metatables (`__index`, `__add`, `__tostring`)** let you craft lightweight OOP classes, operator overloads, and read-only constants tables cleanly in ~5 lines!',
          realWorldUse: 'Classic Lua/Love2D/OpenResty classes (`setmetatable(..., MyClass)`), read-only config guards (`__newindex = error`), and `Vector2` math.',
          explanation: [
            '**Standard Class Pattern**: set `Class.__index = Class`; inside `Class.new(init)` return `setmetatable({ ... }, Class)`. When callers access `obj:speak()`, Lua finds `speak` smoothly inside `Class`!',
            'Inside `__newindex` / `__index` hooks, use **`rawget(t, k)` / `rawset(t, k, v)`** whenever touching the underlying table directly—otherwise `t[k] = v` triggers infinite `__newindex` recursion!!'
          ],
          howItWorks: '`setmetatable` attaches one shared Metatable across all instances (`Class`) adding zero per-instance function closures!',
          syntax: 'local Vec = {}; Vec.__index = Vec\nfunction Vec.new(x) return setmetatable({ x = x }, Vec) end\nfunction Vec.__tostring(self) return "V(" .. self.x .. ")" end',
          keyRules: ['Set `Class.__index = Class` ONCE on the shared class table—never allocate fresh method closures inside every `.new()` instance!', 'Use `rawget`/`rawset` inside `__index`/`__newindex` hooks to prevent infinite metamethod recursion.', 'Remember `__eq` ONLY fires when BOTH operands share the SAME `__eq` metamethod!'],
          commonMistakes: ['Writing `t[k] = v` directly inside `__newindex(t, k, v)` causing instant infinite C stack overflow (ALWAYS call `rawset(t, k, v)`!).'],
          terminology: [{ term: '__index Metamethod', definition: 'Fallback table or lookup function invoked whenever a table key reads `nil`, powering prototype/class inheritance in Lua.' }],
          code: 'local Tag = {}; Tag.__index = Tag\nfunction Tag.new(s) return setmetatable({ s = s }, Tag) end\nfunction Tag:fmt() return "#" .. self.s end\nfunction Tag.__tostring(self) return self:fmt() end\nprint(tostring(Tag.new("lua54")))',
          expectedOutput: '#lua54',
          lineByLine: [{ line: 'Tag.__index = Tag; setmetatable({ s = s }, Tag)', explanation: 'Routes missing instance lookups like `tag:fmt()` directly into shared `Tag`!' }],
          exercise: {
            title: 'Operator-Overloaded Vector & Read-Only Guard',
            question: 'Create `local Vec = {}; Vec.__index = Vec`, constructor `Vec.new(x, y)`, `__add(a, b)` returning `Vec.new(a.x + b.x, a.y + b.y)`, and `__tostring(v)` returning `v.x .. "," .. v.y`. Print `tostring(Vec.new(1, 2) + Vec.new(3, 4))` -> `"4,6"`.',
            requirements: ['Implement __index, __add, and __tostring metamethods cleanly'],
            starterCode: 'local Vec = {}; Vec.__index = Vec\nfunction Vec.new(x, y) return setmetatable({ x = x, y = y }, Vec) end\n-- Add __add and __tostring metamethods\nprint(tostring(Vec.new(1, 2) + Vec.new(3, 4)))',
            hint: 'function Vec.__add(a, b) return Vec.new(a.x + b.x, a.y + b.y) end\nfunction Vec.__tostring(v) return v.x .. "," .. v.y end',
            testCases: [{ input: '(none)', expectedOutput: '4,6' }],
            solutionCode: 'local Vec = {}; Vec.__index = Vec\nfunction Vec.new(x, y) return setmetatable({ x = x, y = y }, Vec) end\nfunction Vec.__add(a, b) return Vec.new(a.x + b.x, a.y + b.y) end\nfunction Vec.__tostring(v) return v.x .. "," .. v.y end\nprint(tostring(Vec.new(1, 2) + Vec.new(3, 4)))',
            solutionExplanation: 'Metatables give value types crisp mathematical `+` operators without per-instance overhead.'
          },
          mcqs: [
            { q: 'Why set `MyClass.__index = MyClass` right after declaring `local MyClass = {}`?', opts: ['Freezes MyClass', 'Turns `MyClass` itself into the prototype lookup target for any instance attached via `setmetatable(obj, MyClass)`!', 'Enables private fields', 'Required by require'], ans: 1, exp: 'Saves allocating a separate `{ __index = MyClass }` wrapper table!' },
            { q: 'What fatal bug hits `__newindex = function(t, k, v) t[k] = v end` in Lua?', opts: ['Key dropped', 'Assigning `t[k] = v` inside `__newindex` triggers `__newindex` again endlessly (`C stack overflow`)—ALWAYS call `rawset(t, k, v)`!', 'TypeError', 'Silent nil'], ans: 1, exp: 'Use `rawget`/`rawset` inside `__index`/`__newindex` whenever touching `t` directly.' },
            { q: 'Wait—when comparing `a == b` where `a` has `__eq` and `b` is a plain `{}` table, does `a.__eq` run in Lua?', opts: ['Yes, left wins', '**NO!** In Lua 5.3/5.4, `__eq` ONLY triggers if `a` and `b` share the exact same `__eq` metamethod function (`rawequal` returns false otherwise cleanly)!', 'Throws Error', 'Always true'], ans: 1, exp: 'Keeps equality symmetric (`a == b` implies `b == a`) cleanly.' },
            { q: 'How can you enforce a 100% read-only Lua constants proxy table blocking accidental writes at runtime?', opts: ['local <const> table contents (wait: <const> only protects rebinding the var!)', 'Attach an empty proxy `{}` whose metatable has `__index = backing_tbl` AND `__newindex = function() error("read-only") end`!', 'table.freeze()', 'rawset(true)'], ans: 1, exp: 'Remember `<const>` protects only variable assignment, whereas `__newindex` proxies protect table fields!' },
            { q: 'Why prefer `setmetatable` class methods over inserting `self.method = function() ... end` per object in `.new()`?', opts: ['No difference', 'Shared `Class` methods allocate ZERO extra function closures per instance when creating 100k game entities/records!', 'Allows inheritance only', 'Faster print'], ans: 1, exp: 'Shared metatable methods optimize both memory and LuaJIT inline caches.' }
          ]
        }
      ]
    },
    {
      id: 'lua-m3-intermediate',
      title: 'Module 3: Coroutines, Errors (`pcall`/`xpcall`), Files, C API & Embedding',
      description: 'Error handling (pcall/xpcall), Coroutines (`lua-coroutines-error`), File I/O (`<close>`), Dates/Time (`os.date("!%Y-%m-%d")`), UTF-8/Binary pack (`string.pack`), Embedded C API & FFI (`lua-embed-capi`), JSON/HTTP patterns, and Lua Performance.',
      topics: [
        {
          id: 'lua-coroutines-error',
          title: 'Error Handling (`pcall` / `xpcall`) & Cooperative `coroutine` Generators',
          chapterTitle: 'Chapter 3: Coroutines, Errors & Embedded C API',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['error(msg, level) cleanly blaming caller at level 2!', 'pcall(fn, args...) -> ok, result_or_err', 'xpcall(fn, debug.traceback, ...) preserving full stack trace!', 'coroutine.create / resume / yield & coroutine.wrap iterators'],
          shortSummary: 'Catch Lua errors cleanly via `pcall` and `xpcall(..., debug.traceback)`, blame bad callers accurately with `error(msg, 2)`, and build lightweight **Coroutines** for generators and async scheduling.',
          whyImportant: 'Notice plain **`pcall`** unwinds the stack BEFORE returning an error string, losing the stack trace—use **`xpcall(fn, debug.traceback)`** in top-level handlers so logs show the EXACT failing line!!',
          realWorldUse: 'OpenResty non-blocking Nginx cosockets (powered invisibly by Lua coroutines!), game AI behavior trees, and clean custom iterators (`coroutine.wrap`).',
          explanation: [
            '**`pcall` & `xpcall`**: `local ok, res = pcall(risky, arg)` returns `(true, result)` or `(false, err)`. Prefer **`xpcall`** when logging crash stack traces because handler runs BEFORE stack unwinds!',
            '**Coroutines**: **`coroutine.create`** / **`coroutine.resume`** / **`coroutine.yield`** pause and resume cooperative state stacks cleanly without OS thread locks (`coroutine.wrap` returns a ready `for..in` iterator directly!).'
          ],
          howItWorks: '`coroutine.status(co)` reports `"suspended"`, `"running"`, `"normal"`, or `"dead"`.',
          syntax: 'local ok, val = pcall(function() return 10 end)\nlocal co = coroutine.create(function() coroutine.yield(1); return 2 end)',
          keyRules: ['Return `(nil, "err")` multi-returns for expected recoverable errors; reserve `error(...)` + `pcall` for exceptional failures.', 'Use `xpcall(fn, debug.traceback)` at request/event boundaries to capture full stack backtraces.', 'Use `coroutine.wrap` when returning lazy generators directly into `for x in gen() do` loops.'],
          commonMistakes: ['Calling `coroutine.resume(co)` AFTER `"dead"` without checking `if coroutine.status(co) ~= "dead"` (returns `false, "cannot resume dead coroutine"`!).', 'Throwing `error("bad")` inside a library helper at level 1 blaming internal helper line instead of caller (`error("bad", 2)`)!'],
          terminology: [
            { term: 'xpcall vs pcall', definition: '`xpcall` invokes a trace handler (`debug.traceback`) BEFORE unwinding the stack on error; `pcall` returns only the error value.' },
            { term: 'Coroutine (Lua thread)', definition: 'Cooperative independent call stack yielded/resumed explicitly (`yield`/`resume`) powering async OpenResty and game AI.' }
          ],
          code: 'local function gen()\n  return coroutine.wrap(function()\n    for i = 10, 30, 10 do coroutine.yield(i) end\n  end)\nend\nlocal ok, bad = pcall(function() error("boom", 0) end)\nlocal out = {}\nfor v in gen() do out[#out + 1] = v end\nprint(tostring(ok) .. ":" .. bad .. " | " .. table.concat(out, ","))',
          expectedOutput: 'false:boom | 10,20,30',
          lineByLine: [{ line: 'coroutine.wrap(function() ... coroutine.yield(i) end)', explanation: 'Turns a yielding coroutine cleanly into a 1-arg `for..in` iterator!' }],
          exercise: {
            title: '`pcall` Guarded Validator & Coroutine Pipeline',
            question: 'Write `local function parse_json_like(s) if s:sub(1,1) ~= "{" then error("bad", 0) end return "OK" end` and call via `local ok, res = pcall(parse_json_like, "bad")`, printing `tostring(ok) .. ":" .. res` -> `"false:bad"`.',
            requirements: ['Use error(..., 0) cleanly and catch via pcall'],
            starterCode: 'local function parse_like(s)\n  if s:sub(1, 1) ~= "{" then error("bad", 0) end\n  return "OK"\nend\n-- Invoke parse_like("bad") safely with pcall and print tostring(ok)..":"..res\n',
            hint: 'local ok, res = pcall(parse_like, "bad")\nprint(tostring(ok) .. ":" .. res)',
            testCases: [{ input: '(none)', expectedOutput: 'false:bad' }],
            solutionCode: 'local function parse_like(s)\n  if s:sub(1, 1) ~= "{" then error("bad", 0) end\n  return "OK"\nend\nlocal ok, res = pcall(parse_like, "bad")\nprint(tostring(ok) .. ":" .. res)',
            solutionExplanation: '`pcall` traps thrown Lua errors cleanly into `(false, err)` without crashing the script.'
          },
          mcqs: [
            { q: 'Why does top-level server code prefer `xpcall(fn, debug.traceback)` over `pcall(fn)` when logging crashes?', opts: ['Faster stack', '`xpcall` captures the live stack trace BEFORE unwinding frames, whereas `pcall` loses inner stack frames before returning `err`!', 'Handles multi-return', 'Clears memory'], ans: 1, exp: 'Saves critical debugging hours on production crashes.' },
            { q: 'Inside `local function check_arg(x) if x < 0 then error("neg", 2) end end`, what does level `2` change?', opts: ['Retries twice', 'Reports the **caller’s** file and line number instead of blaming internal `check_arg` itself!', 'Exits OS code 2', 'Ignores traceback'], ans: 1, exp: '`error(msg, 0)` omits file/line prefix completely; level `2` blames caller cleanly!' },
            { q: 'Notice what `coroutine.wrap(fn)` returns compared to `coroutine.create(fn)`:', opts: ['Unresumable thread', 'A callable function whose errors propagate directly (like normal calls!) instead of returning `(false, err)` tuples—perfect for `for..in` iterators!', 'OS thread', 'Metatable'], ans: 1, exp: 'Remember `coroutine.resume` behaves like `pcall` (catching errors as `false, err`), while `coroutine.wrap` rethrows them directly!' },
            { q: 'What happens if you yield from inside a `pcall` in Lua 5.1 vs Lua 5.2+?', opts: ['Always fails', 'Lua 5.1 threw `"attempt to yield across C-call boundary"`—fixed cleanly in **Lua 5.2+/5.4** (and LuaJIT)!', 'Deadlocks', 'Resets coroutine'], ans: 1, exp: 'Modern Lua supports yielding cleanly across `pcall`/`xpcall` boundaries.' },
            { q: 'Notice Lua’s `local ok, err = action()` convention vs `error()`: when use `(nil, "err")` instead of `error()`?', opts: ['Never', 'Use multi-return `nil, "msg"` for normal expected failures (timeout, 404, bad user text); reserve `error()` for invariant violations/bugs!', 'Only C functions', 'Only coroutines'], ans: 1, exp: 'Matches idiomatic `io.open` returning `nil, err_msg, err_code` cleanly.' }
          ]
        },
        {
          id: 'lua-files-io-close',
          title: 'Files (`io.open`), Lua 5.4 `<close>` Handles, Streaming `lines()` & Path Safety',
          chapterTitle: 'Chapter 3: Coroutines, Errors & Embedded C API',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['io.open(path, "rb") binary mode vs text CRLF quirks', 'local f <close> = assert(io.open(...)) safe RAII auto-close!', 'f:lines() streaming line-by-line O(1) RAM vs *a slurp', 'Path traversal validation cleanly in Lua'],
          shortSummary: 'Stream files cleanly in constant RAM via `f:lines()`, protect Windows/Linux binary reads using `"rb"`/`"wb"`, guarantee cleanup in Lua 5.4 with `<close>`, and reject unsafe `..` path escapes.',
          whyImportant: 'Calling **`local f = io.open(...)`** without closing leaks OS file descriptors if an exception hits midway—Lua 5.4’s **`local f <close> = assert(io.open(...))`** closes automatically even on `error()`!!',
          realWorldUse: 'Safe asset loaders, gigabyte log filters (`for line in f:lines()`), and binary header readers (`"rb"`).',
          explanation: [
            '**`io.open(path, mode)`** returns `(nil, err)` on failure cleanly—wrap with **`local f <close> = assert(io.open(path, "rb"))`** in Lua 5.4 so handles NEVER leak!',
            'Note `f:read("*a")` (or `"a"` in 5.3+) reads the entire file into RAM, whereas **`for line in f:lines() do`** streams line-by-line in O(1) memory!'
          ],
          howItWorks: 'Always verify `f:close()` return (`local ok, err = f:close()`) on critical writes when not solely relying on `<close>` so disk-full flushes report cleanly.',
          syntax: 'do\n  local f <close> = assert(io.open(path, "r"))\n  for line in f:lines() do ... end\nend',
          keyRules: ['Use `local f <close>` in Lua 5.4 (or wrap work in `pcall` + manual `f:close()` on older Lua/LuaJIT).', 'Specify `"rb"` / `"wb"` binary mode for non-text files so Windows never corrupts `\\n` / `\\x1a`.', 'Validate user filenames against `".."` segments and strict allowlists before passing to `io.open`.'],
          commonMistakes: ['Calling `os.execute("rm " .. user_file)` or `io.popen("cat " .. user_file)` (CRITICAL OS Command Injection via shell `/bin/sh`!!).'],
          terminology: [{ term: 'os.execute / io.popen Trap', definition: 'Invokes `/bin/sh` directly—NEVER interpolate untrusted input strings into `os.execute` or `io.popen`!' }],
          code: 'local function safe_rel(p)\n  if p == "" or p:sub(1, 1) == "/" or p:find("..", 1, true) then return "REJECT" end\n  return "OK:" .. p\nend\nprint(safe_rel("logs/app.txt") .. " | " .. safe_rel("../etc/passwd"))',
          expectedOutput: 'OK:logs/app.txt | REJECT',
          lineByLine: [{ line: 'p:find("..", 1, true)', explanation: 'Uses literal plain search (`1, true`) catching traversal jumps cleanly!' }],
          exercise: {
            title: 'Path Traversal Guard & Safe Read-Line Pipeline',
            question: 'Write `local function clean_doc(p)` rejecting `""`, leading `"/"`, backslash `"\\\\"`, or `".."` (via `:find("..", 1, true)`), returning `"REJECT"` else `"DOC:" .. p`. Print `clean_doc("a/b.lua") .. " | " .. clean_doc("..\\x") .. " | " .. clean_doc("/etc")` -> `"DOC:a/b.lua | REJECT | REJECT"`.',
            requirements: ['Use literal find(..., 1, true) path validation cleanly'],
            starterCode: 'local function clean_doc(p)\n  -- Reject empty, leading /, backslash, or ".."\n  return "DOC:" .. p\nend\nprint(clean_doc("a/b.lua") .. " | " .. clean_doc("..\\x") .. " | " .. clean_doc("/etc"))',
            hint: 'if p == "" or p:sub(1, 1) == "/" or p:find("\\\\", 1, true) or p:find("..", 1, true) then return "REJECT" end\nreturn "DOC:" .. p',
            testCases: [{ input: '(none)', expectedOutput: 'DOC:a/b.lua | REJECT | REJECT' }],
            solutionCode: 'local function clean_doc(p)\n  if p == "" or p:sub(1, 1) == "/" or p:find("\\\\", 1, true) or p:find("..", 1, true) then\n    return "REJECT"\n  end\n  return "DOC:" .. p\nend\nprint(clean_doc("a/b.lua") .. " | " .. clean_doc("..\\x") .. " | " .. clean_doc("/etc"))',
            solutionExplanation: 'Blocking root prefixes, backslashes, and parent references prevents classic cross-platform traversal bypasses.'
          },
          mcqs: [
            { q: 'Why MUST any call passing untrusted strings into `io.popen(...)` or `os.execute(...)` be treated as critical RCE?', opts: ['Slower CPU', 'Lua passes strings straight to the OS shell `/bin/sh -c` or `cmd.exe`, executing `; rm` / `&&` shell commands!', 'Returns nil', 'Locks files'], ans: 1, exp: 'Standard Lua has no shell-free multi-arg `execvp` built-in—strictly validate inputs or use C library helpers (`luaposix`).' },
            { q: 'How does Lua 5.4 `local f <close> = assert(io.open(p, "r"))` prevent leaking file handles if an error interrupts a loop?', opts: ['Deletes file', 'Invokes the handle’s `__close` metamethod automatically whenever the lexical `do/function` scope exits!', 'Caches in RAM', 'Uses GC finalizer immediately'], ans: 1, exp: 'Relying on GC `__gc` leaks hundreds of open fds before GC triggers; `<close>` closes deterministically immediately!' },
            { q: 'What bug happens if you open a `.png` binary file via `io.open(p, "r")` instead of `"rb"` on Windows?', opts: ['No issue', 'Text mode translates `\\r\\n` sequences and stops early on `0x1A` Ctrl+Z EOF bytes, silently corrupting binary data!', 'Throws syntax error', 'Forces UTF-8'], ans: 1, exp: 'ALWAYS include `"b"` (`"rb"`, `"wb"`) on binary files.' },
            { q: 'Compare `f:read("*a")` vs `for line in f:lines() do ... end` on a 1.5GB server access log:', opts: ['Identical RAM', '`*a` allocates 1.5GB+ in Lua heap at once, whereas `f:lines()` streams line-by-line in O(1) RAM!', 'lines() slower 100x', 'Reads backwards'], ans: 1, exp: 'Prefer line/chunk streaming over full-file slurps.' },
            { q: 'Why check `(".."):find("..", 1, true)` WITH `, 1, true` instead of `p:find("..")`?!', opts: ['No difference', 'Without `, 1, true`, `".."` is TWO Lua regex wildcard dots matching ANY 2-character filename like `"ok.txt"`!!', 'Slower', 'Returns boolean'], ans: 1, exp: '**HUGE trap!** `"ok":find("..")` returns `1, 2` TRUE without `plain=true` (`1, true`)!!' }
          ]
        },
        {
          id: 'lua-dates-utf8-binary',
          title: 'Dates & Time (`os.date("!%Y-%m-%d")`), `utf8` Core Module & Binary `string.pack`',
          chapterTitle: 'Chapter 3: Coroutines, Errors & Embedded C API',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['os.date("!...", t) UTC prefix ! vs local timezone', 'os.time & os.difftime portable elapsed diff', 'Lua 5.3+ utf8.len / utf8.codes Unicode iteration', 'Lua 5.3+ string.pack(">I2I4", ...) / string.unpack binary codecs!'],
          shortSummary: 'Format UTC timestamps safely using **`os.date("!%Y-%m-%d")`** (leading `!`), iterate UTF-8 text accurately with **`utf8.codes`**, and parse network binary structs natively via **`string.pack`/`string.unpack`**!',
          whyImportant: 'Notice **`os.date("!%Y-%m-%dT%H:%M:%SZ", ts)`**—that tiny leading **`!`** switches from tricky local DST timezone to **UTC**! Plus Lua 5.3+ ships built-in **`string.pack(">I2I4", ...)`** rivaling Perl/Python `struct`!',
          realWorldUse: 'Portable game/network binary packets (`string.pack`), UTC audit logs, and UTF-8 text length limits.',
          explanation: [
            '**`!`** inside `os.date("!...", epoch)` forces **UTC** cleanly (`os.date("*t")` returns `{year, month, day, hour...}` table!). Measure time differences portably via `os.difftime(t2, t1)` or `os.clock()` (CPU seconds).',
            '**`string.pack(">I2I4", a, b)`** / **`string.unpack(">I2I4", buf)`** encodes big-endian (`>`) / little-endian (`<`) integers cleanly in standard Lua 5.3+/5.4!'
          ],
          howItWorks: '`utf8.len(s)` returns `nil, bad_byte_pos` if `s` contains invalid UTF-8 bytes—serving as BOTH a counter AND a strict UTF-8 validator cleanly!',
          syntax: 'local utc = os.date("!%Y-%m-%d", 0)\nlocal pkt = string.pack(">BI2", 2, 443)',
          keyRules: ['Prefix `os.date` format strings with `"!"` (`"!%Y-%m-%d"`) for deterministic UTC timestamps.', 'Use `utf8.len(s)` to count characters & validate UTF-8 bytes cleanly instead of byte count `#s`.', 'Specify explicit endianness (`>` big-endian or `<` little-endian) inside `string.pack`/`string.unpack`.'],
          commonMistakes: ['Writing `os.date("%Y-%m-%d", 0)` without `!` producing `"1969-12-31"` in US West Coast timezones instead of `"1970-01-01"`!!', 'Comparing `#user_bio <= 10` on Unicode emoji text (counts UTF-8 bytes `40` instead of `10` characters!).'],
          terminology: [
            { term: 'os.date("!") UTC Prefix', definition: 'Leading exclamation mark inside `os.date` forcing UTC formatting instead of host local timezone.' },
            { term: 'string.pack / string.unpack', definition: 'Built-in Lua 5.3+ binary serialization with explicit endianness (`>` / `<`) and fixed integer widths.' }
          ],
          code: 'local pkt = string.pack(">BI2", 2, 443)\nlocal ver, port = string.unpack(">BI2", pkt)\nprint(ver .. ":" .. port .. " utc=" .. os.date("!%Y-%m-%d", 0))',
          expectedOutput: '2:443 utc=1970-01-01',
          lineByLine: [{ line: 'string.pack(">BI2", 2, 443)', explanation: 'Encodes big-endian 1-byte version + 2-byte port cleanly (`3` bytes total) in core Lua 5.4!' }],
          exercise: {
            title: 'UTF-8 Validator & Big-Endian `string.unpack` Decoder',
            question: 'Pack `local buf = string.pack(">I2I2", 10, 250)`, unpack `local a, b = string.unpack(">I2I2", buf)`, check `local ulen = utf8.len("café")`, and print `a .. ":" .. b .. " u=" .. ulen` -> `"10:250 u=4"`.',
            requirements: ['Use string.pack, string.unpack with >I2, and utf8.len cleanly'],
            starterCode: 'local buf = string.pack(">I2I2", 10, 250)\n-- Unpack a, b cleanly and check utf8.len("café")\nprint("")',
            hint: 'local a, b = string.unpack(">I2I2", buf)\nlocal u = utf8.len("café")\nprint(a .. ":" .. b .. " u=" .. u)',
            testCases: [{ input: '(none)', expectedOutput: '10:250 u=4' }],
            solutionCode: 'local buf = string.pack(">I2I2", 10, 250)\nlocal a, b = string.unpack(">I2I2", buf)\nlocal u = utf8.len("café")\nprint(a .. ":" .. b .. " u=" .. u)',
            solutionExplanation: '`#("café")` equals `5` bytes whereas `utf8.len("café")` equals `4` code points cleanly!'
          },
          mcqs: [
            { q: 'Why does `os.date("%Y-%m-%d", 0)` print `"1969-12-31"` on a California laptop yet `"1970-01-01"` cleanly everywhere when written `os.date("!%Y-%m-%d", 0)`?', opts: ['Bug in C', 'Leading `"!"` tells `os.date` to format strictly in **UTC** rather than host local timezone!', 'Formats nanoseconds', 'Only Linux'], ans: 1, exp: 'Never omit `"!"` when logging or comparing canonical UTC timestamps!' },
            { q: 'What TWO useful facts does `local len, err_pos = utf8.len(str)` give Lua 5.3+/5.4 callers?', opts: ['Only byte count', 'Exact Unicode code-point count when valid, OR **`nil, bad_byte_index`** if `str` contains malformed UTF-8 bytes!', 'Uppercases strings', 'Sorts glyphs'], ans: 1, exp: '`if not utf8.len(s)` doubles as an instant built-in UTF-8 validator!' },
            { q: 'In `string.pack(">I2I4", tag, id)`, why include explicit `>` before `I2I4`?', opts: ['Greater-than assert', '`>` locks Big-Endian network byte order cleanly across x86 (little-endian) and ARM/network chips!', 'Unsigned flag', 'Comments out spaces'], ans: 1, exp: 'Without `>` or `<`, `string.pack` defaults to host native endianness (non-portable across machines!).' },
            { q: 'Wait—what does `os.clock()` measure in Lua compared to wall time `os.time()`?', opts: ['Wall milliseconds', 'Approximate CPU time consumed by the Lua program cleanly (`os.time` gives 1-second wall epoch time)!', 'Network RTT', 'Disk latency'], ans: 1, exp: 'Use `os.clock()` for CPU benchmarks and OS/socket monotonic timers (`luasocket`/`ngx.now()`) for wall latency!' },
            { q: 'Notice `string.unpack` returns ONE extra trailing return value AFTER all unpacked fields: what is it?', opts: ['Checksum', 'Next unread byte index in `buf` (`local v, next_pos = string.unpack(">I2", buf, pos)`), letting sequential loops walk streams cleanly!', 'Error string', 'Nil always'], ans: 1, exp: 'Chaining `pos` through consecutive `string.unpack(fmt, buf, pos)` calls parses entire binary formats cleanly in O(n)!' }
          ]
        },
        {
          id: 'lua-embed-capi',
          title: 'Lua C API Stack Architecture, `LuaJIT FFI`, Sandboxing (`_ENV`) & Host Interop',
          chapterTitle: 'Chapter 3: Coroutines, Errors & Embedded C API',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Virtual C API stack (`lua_push*`, `lua_getglobal`, `lua_pcall`)', '1-indexed positive vs -1 negative top-of-stack indexing', 'Sandboxing untrusted plugin scripts via isolated `_ENV` (`load(code, "plugin", "t", safe_env)`)!!', 'LuaJIT FFI zero-overhead C struct calls'],
          shortSummary: 'Understand how C/Rust/Go hosts exchange values safely with Lua over its virtual **C Stack** (`-1` top / `1` bottom) AND sandbox untrusted user scripts via custom **`_ENV`** environments.',
          whyImportant: 'Embedding Lua cleanly in apps relies on two pillars: (1) balancing pushes/pops cleanly on Lua’s **C stack** (`lua_pcall` instead of raw `lua_call`!), and (2) compiling user scripts safely with mode **`"t"` (TEXT ONLY—no raw bytecode bombs!!)** + custom sandboxed **`_ENV`** omitting `os`/`io`/`debug`!',
          realWorldUse: 'Game mod APIs (Roblox Luau / Factorio / WoW addons), Redis Lua sandbox (`EVAL`), and `LuaJIT` FFI C bindings.',
          explanation: [
            '**Virtual C Stack**: C hosts push arguments (`lua_pushstring`, `lua_pushinteger`), invoke `lua_pcall(L, nargs, nret, 0)`, and read results from stack top (`-1`)—remembering `lua_pop` keeps stack height balanced inside loops!',
            '**Safe `load` Sandboxing**: ALWAYS pass mode **`"t"`** (reject precompiled binary bytecode `"b"` exploits!) AND pass a minimal read-only allowlisted **`env`** table (`{ print = safe_print, math = { abs = math.abs } }`) with ZERO `os`, `io`, `load`, or `debug`!'
          ],
          howItWorks: 'Lua 5.2+/5.4 binds lexical upvalue `_ENV` for globals—calling `load(src, "chunk", "t", sandbox_env)` confines every non-local read/write strictly inside `sandbox_env`!',
          syntax: 'local fn, err = load("return x + 1", "user", "t", { x = 10 })',
          keyRules: ['Pass mode `"t"` (text-only) cleanly to `load()` on external code so malformed binary bytecode cannot crash the VM.', 'Never expose `os`, `io`, `debug`, `package`, `dofile`, or `loadstring`/`load` inside untrusted plugin `_ENV` sandboxes!', 'Pair C host `lua_pcall` error handling + `lua_sethook(..., LUA_MASKCOUNT, ...)` instruction quotas against infinite `while true do end` plugin hangs!'],
          commonMistakes: ['Calling `load(untrusted_lua)` WITHOUT explicit `"t"` and restricted `env` (gives instant access to `os.execute("rm -rf /")` + bytecode VM exploits!!).', 'Leaking C stack slots inside `for` loops without calling `lua_pop` hitting `LUA_MINSTACK` overflow!'],
          terminology: [
            { term: 'Mode "t" Sandbox Load', definition: 'Passing `"t"` to `load(code, name, "t", env)` blocks dangerous precompiled bytecode chunks while isolating globals strictly into `env`.' },
            { term: 'LUA_MASKCOUNT Quota', definition: 'C API debug hook aborting runaway `while true do end` sandboxed Lua plugins cleanly after N VM instructions.' }
          ],
          code: 'local sandbox = { x = 20, math = { max = math.max } }\nlocal fn, err = load("return math.max(x, 5) * 2", "rule", "t", sandbox)\nassert(fn, err)\nprint("SANDBOX:" .. fn())',
          expectedOutput: 'SANDBOX:40',
          lineByLine: [{ line: 'load("return math.max(x, 5) * 2", "rule", "t", sandbox)', explanation: 'Loads strictly text Lua chunk isolated inside `sandbox` with zero access to `os`/`io`!' }],
          exercise: {
            title: 'Sandboxed `_ENV` Expression Evaluator & OS Block Test',
            question: 'Load `local env = { a = 6, b = 7 }` via `load("return a * b", "expr", "t", env)` AND verify `load("return os ~= nil", "probe", "t", env)()` evaluates `false` (`os` blocked cleanly!). Print `"42 false"`.',
            requirements: ['Use load(..., "t", env) mode and confirm os is nil inside sandbox'],
            starterCode: 'local env = { a = 6, b = 7 }\nlocal f1 = assert(load("return a * b", "expr", "t", env))\nlocal f2 = assert(load("return os ~= nil", "probe", "t", env))\nprint(tostring(f1()) .. " " .. tostring(f2()))',
            hint: 'Run f1() and f2() — confirm mode "t" isolates globals strictly into env!',
            testCases: [{ input: '(none)', expectedOutput: '42 false' }],
            solutionCode: 'local env = { a = 6, b = 7 }\nlocal f1 = assert(load("return a * b", "expr", "t", env))\nlocal f2 = assert(load("return os ~= nil", "probe", "t", env))\nprint(tostring(f1()) .. " " .. tostring(f2()))',
            solutionExplanation: 'Notice even `load` cannot read host `_G` globals when `env` omits `os` and `io`!'
          },
          mcqs: [
            { q: 'Why MUST untrusted Lua plugins ALWAYS be loaded via `load(src, name, "t", safe_env)` with mode `"t"` instead of default `"bt"`?', opts: ['Faster JIT', 'Compiled Lua binary bytecode (`"b"`) bypasses source checks and can corrupt C VM registers directly!', 'UTF-8 fix', 'Syntax error without "t"'], ans: 1, exp: 'Never execute untrusted precompiled Lua bytecode!' },
            { q: 'Even AFTER isolating globals into `sandbox_env` (no `os`, no `io`), how can a malicious modder STILL freeze your host game/app with 1 line `while true do end`, and how do C hosts stop it?', opts: ['Garbage collector stops it', 'Install a `lua_sethook` instruction-count limit (`LUA_MASKCOUNT`) in C (plus avoid exposing `string.rep("x", 1e9)` unbounded RAM bombs)!', 'setmetatable blocks loops', 'luacheck blocks it'], ans: 1, exp: 'CPU quotas + string length caps complete true Lua sandboxing.' },
            { q: 'In the Lua C API, what indices refer cleanly to the **BOTTOM (1st pushed arg)** vs **TOP (most recently pushed item)** of the virtual stack?', opts: ['0 and length', '`1` (bottom) and `-1` (top)!', '-1 and 0', '0 and -1'], ans: 1, exp: '1-based C stack indexing matches Lua’s 1-based array convention consistently.' },
            { q: 'Why call `lua_pcall` rather than `lua_call` when invoking untrusted or mod Lua functions from C/C++/Rust?', opts: ['Runs async', '`lua_pcall` catches Lua errors safely returning an error code cleanly instead of calling `abort()` / crashing the entire C host application!', 'Shorter args', 'Only Lua 5.4'], ans: 1, exp: '`lua_call` panics the host C `setjmp/longjmp` handler if no outer protected call exists!' },
            { q: 'What superpower does `LuaJIT FFI` (`ffi.cdef` / `ffi.C`) give LuaJIT scripts compared to writing manual C stack wrappers?', opts: ['Runs Python libs', 'Calls native C functions and maps flat C structs directly from JIT machine code with zero glue boilerplate!', 'No C compiler', 'Sandbox bypass safe'], ans: 1, exp: 'Remember `ffi` grants raw C pointer access—NEVER expose `ffi` inside untrusted sandboxes!' }
          ]
        },
        {
          id: 'lua-json-http-apis',
          title: 'HTTP Clients, Safe JSON (`cjson` / `dkjson`) & Schema Boundaries in OpenResty/Lua',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['cjson.null userdata trap (`val == nil` is FALSE for `cjson.null`!!)', 'Empty array vs empty object `{}` ambiguity in Lua JSON (`cjson.empty_array`)', 'Always guard JSON decode with pcall', 'HTTP timeouts & retry rules (`429`/`5xx` only)'],
          shortSummary: 'Handle Lua’s tricky JSON edge cases (`cjson.null` vs `nil` and `{}` object-vs-array encoding!) safely under `pcall`, and enforce strict timeouts/retries on HTTP clients.',
          whyImportant: 'TOP OPENRESTY / REDIS LUA JSON BUG: `{"bio": null}` decodes into **`cjson.null`** (lightuserdata, **NOT `nil`**!!)—checking `if user.bio then` evaluates **TRUTHY** cleanly on `null` unless you check `~= nil and ~= cjson.null`!!',
          realWorldUse: 'OpenResty Nginx API gateways, Redis Lua `cjson` JSON storage, and Kong plugins.',
          explanation: [
            '**Two Famous Lua JSON Traps**: (1) **`cjson.null`** is NOT `nil` AND is **TRUTHY** in Lua `if` checks! (2) An empty `{}` Lua table encodes as `{}` (object) unless tagged `cjson.empty_array`!',
            'Wrap `json.decode(raw)` strictly inside **`pcall`** so invalid non-JSON gateway HTML error responses cleanly fall back without crashing Nginx workers!'
          ],
          howItWorks: 'On `resty.http` or `luasocket`, always set short connect & read timeouts (`set_timeout(3000)`) and inspect status codes cleanly (`200..299`).',
          syntax: 'local function present(v, null_tok)\n  return v ~= nil and v ~= null_tok\nend',
          keyRules: ['ALWAYS test `v ~= nil and v ~= NULL_SENTINEL` when checking optional JSON nullable fields.', 'Guard `cjson.decode` inside `pcall` cleanly against malformed payloads.', 'Retry ONLY `429`, `5xx`, or transient timeouts on idempotent calls under bounded caps.'],
          commonMistakes: ['Writing `if row.email then send(row.email) end` after `cjson.decode(\'{"email":null}\')` crashing inside `send(userdata)`!!', 'Assuming empty Lua table `{}` serializes as `[]` in JSON (`cjson.encode({})` produces `"{}"`!).'],
          terminology: [
            { term: 'cjson.null Sentinel', definition: 'Special non-nil truthy lightuserdata token representing JSON `null` in Lua JSON decoders because Lua tables delete keys assigned `nil`.' }
          ],
          code: 'local NULL = {} -- sentinel simulating cjson.null\nlocal function read_str(v, def)\n  if type(v) == "string" and #v > 0 then return v end\n  return def\nend\nprint(read_str("Ada", "anon") .. " | " .. read_str(NULL, "anon") .. " | " .. read_str(nil, "anon"))',
          expectedOutput: 'Ada | anon | anon',
          lineByLine: [{ line: 'if type(v) == "string" and #v > 0', explanation: 'Rejects BOTH `nil` AND `cjson.null` userdata (`type == "userdata"`) safely in one check!' }],
          exercise: {
            title: 'JSON Null-Sentinel Filter & HTTP Retry Policy',
            question: 'Write `local function should_retry(code, attempt, max) return attempt < max and (code == 429 or code >= 500) end` and `local function clean_field(v) return type(v) == "string" and v or "NONE" end`. Print `tostring(should_retry(503, 1, 3)) .. " " .. tostring(should_retry(400, 1, 3)) .. " " .. clean_field({})` -> `"true false NONE"`.',
            requirements: ['Use type(v) == "string" guard and transient 429/5xx retry rule cleanly'],
            starterCode: 'local function should_retry(code, attempt, max)\n  return attempt < max and (code == 429 or code >= 500)\nend\nlocal function clean_field(v)\n  -- Return v only if type(v) == "string", else "NONE"\n  return "NONE"\nend\nprint(tostring(should_retry(503, 1, 3)) .. " " .. tostring(should_retry(400, 1, 3)) .. " " .. clean_field({}))',
            hint: 'return type(v) == "string" and v or "NONE"',
            testCases: [{ input: '(none)', expectedOutput: 'true false NONE' }],
            solutionCode: 'local function should_retry(code, attempt, max)\n  return attempt < max and (code == 429 or code >= 500)\nend\nlocal function clean_field(v)\n  if type(v) == "string" then return v else return "NONE" end\nend\nprint(tostring(should_retry(503, 1, 3)) .. " " .. tostring(should_retry(400, 1, 3)) .. " " .. clean_field({}))',
            solutionExplanation: 'Checking `type(v) == "string"` defends simultaneously against `nil`, numbers, tables, AND `cjson.null`!'
          },
          mcqs: [
            { q: 'Why does `local d = cjson.decode(\'{"name":null}\'); if d.name then print("HAS") end` STILL print `"HAS"` in OpenResty/Lua?!', opts: ['JSON failed', 'Because Lua tables cannot hold `nil` keys, `cjson` stores JSON `null` as a truthy lightuserdata **`cjson.null`**—check `d.name ~= nil and d.name ~= cjson.null` (or `type(d.name) == "string"`)!', 'Strings truthy', 'Table empty'], ans: 1, exp: 'Famous OpenResty/Redis Lua production bug!' },
            { q: 'Why does `cjson.encode({})` output `"{}"` instead of `"[]"` cleanly?', opts: ['Syntax limit', 'An empty Lua table looks identical whether intended as an array or map—tag empty arrays explicitly via `setmetatable({}, cjson.empty_array_mt)` / `cjson.empty_array`!', 'Bug in cjson', 'Arrays unsupported'], ans: 1, exp: 'Frontend JS clients break if `"items": {}` arrives instead of `"items": []`!' },
            { q: 'What crash occurs if an upstream API returns `"502 Bad Gateway"` HTML directly into bare `cjson.decode(res.body)`?', opts: ['Returns nil', 'Throws uncaught Lua error aborting the OpenResty request unless wrapped cleanly in **`pcall(cjson.decode, body)`**!', 'Returns HTML string', 'Retries auto'], ans: 1, exp: 'Always verify HTTP status AND `pcall` untrusted `decode` calls.' },
            { q: 'Notice in OpenResty Nginx workers (`resty.http`): why MUST external API fetches configure explicit `set_timeout(3000)`?', opts: ['Enables TLS', 'Slow upstreams tie up worker sockets cleanly risking connection pool exhaustion without short explicit deadlines!', 'Avoids JSON error', 'CJSON requirement'], ans: 1, exp: 'Always reuse keepalive pools (`set_keepalive`) with bounded timeouts cleanly.' },
            { q: 'Notice `type(v) == "number"` vs `type(v) == "string"` in Lua: wait—if `v = "123"`, does `v == 123` return true or false in Lua?', opts: ['True (coerces like JS)', '**`false`!** In Lua `==` NEVER coerces across distinct types (`"123" == 123` is ALWAYS `false`, unlike `+` math!)!', 'Throws TypeError', 'Depends on 5.4'], ans: 1, exp: 'Wait: **`"123" == 123` is `false` cleanly**, whereas `"123" + 0` converts to `123`!' }
          ]
        },
        {
          id: 'lua-redis-db-patterns',
          title: 'Lua in Databases & Redis (`EVAL` Atomic Lua Scripts, `KEYS`/`ARGV` Discipline & SQL Safety)',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Why Redis executes Lua EVAL scripts atomically!', 'CRITICAL Redis Cluster Rule: declare EVERY touched key in KEYS[] (never construct dynamic keys inside Lua!!)', 'ARGV[] parameter parsing & deterministic no-math.random rules', 'SQL Lua (luasql / resty.mysql) quoting & parameterized safety'],
          shortSummary: 'Harness Redis **`EVAL` atomic Lua scripts** cleanly using explicit **`KEYS[]` + `ARGV[]`**, keep multi-step rate limiters race-free, and parameterize/escape SQL cleanly.',
          whyImportant: 'CRITICAL REDIS CLUSTER RULE: if your Redis Lua script constructs a Redis key inside Lua strings instead of receiving it in **`KEYS[1]`**, **Redis Cluster rejects it with `CROSSSLOT` / `Lua script attempted to access a non local key`!!**',
          realWorldUse: 'Redis atomic sliding-window rate limiters, distributed locks (`if GET == token then DEL`), and Nginx OpenResty MySQL/Postgres queries.',
          explanation: [
            '**Redis Atomic `EVAL`**: Redis executes a Lua script completely atomically on a single thread—zero race condition between `ZREMRANGEBYSCORE`, `ZCARD`, and `ZADD`!',
            'ALWAYS pass ALL Redis keys in `KEYS[1], KEYS[2]...` and non-key arguments (quotas, timestamps, values) in `ARGV[1]...` (never hardcode/derive key names inside the Lua script!).'
          ],
          howItWorks: 'Redis also blocks non-deterministic system calls inside `EVAL` cleanly; pass current timestamps explicitly from the application client via `ARGV` (or `redis.call("TIME")`).',
          syntax: '-- Redis EVAL: local key = KEYS[1]; local max = tonumber(ARGV[1])',
          keyRules: ['Pass EVERY accessed Redis key via `KEYS[]` for Redis Cluster compatibility.', 'Keep Redis Lua scripts super fast (<1ms)—a slow infinite/heavy Lua script stalls the entire Redis server!', 'Escape/parameterize SQL queries (`resty.mysql` `quote_sql_str` or Postgres `$1` binds) when hitting SQL DBs cleanly.'],
          commonMistakes: ['Writing `redis.call("GET", "user:" .. ARGV[1])` instead of passing `"user:123"` via `KEYS[1]` breaking Redis Cluster routing cleanly!!', 'Running long `O(N)` `KEYS *` scans inside Redis Lua freezing every client request on that Redis shard!'],
          terminology: [
            { term: 'Redis KEYS vs ARGV Rule', definition: 'Mandatory Redis `EVAL` convention passing all touched keys inside `KEYS[]` (routing/cluster validation) and data arguments in `ARGV[]`.' }
          ],
          code: 'local ALLOW_SORTS = { pts = "score DESC", az = "name ASC" }\nlocal function build_sort(k)\n  return ALLOW_SORTS[k] or "id ASC"\nend\nprint(build_sort("pts") .. " | " .. build_sort("1; DROP TABLE u"))',
          expectedOutput: 'score DESC | id ASC',
          lineByLine: [{ line: 'ALLOW_SORTS[k] or "id ASC"', explanation: 'Static table allowlist prevents SQLi cleanly inside dynamic `ORDER BY` clauses!' }],
          exercise: {
            title: 'Redis `EVAL` Key Validator & SQL Allowlist Builder',
            question: 'Write `local function check_lock_match(stored, expected) if stored == expected then return "DELETED" else return "DENIED" end end` modeling atomic Redis lock release, plus `ALLOW = { ok = "status ASC" }`. Print `check_lock_match("tok1", "tok1") .. " " .. check_lock_match("tok1", "tok2")` -> `"DELETED DENIED"`.',
            requirements: ['Implement atomic token compare invariant without nil-bypass'],
            starterCode: 'local function release_lock(stored, expected)\n  -- Return "DELETED" strictly if stored ~= nil and stored == expected else "DENIED"\n  return "DENIED"\nend\nprint(release_lock("tok1", "tok1") .. " " .. release_lock("tok1", "tok2"))',
            hint: 'if stored ~= nil and stored == expected then return "DELETED" else return "DENIED" end',
            testCases: [{ input: '(none)', expectedOutput: 'DELETED DENIED' }],
            solutionCode: 'local function release_lock(stored, expected)\n  if stored ~= nil and stored == expected then\n    return "DELETED"\n  end\n  return "DENIED"\nend\nprint(release_lock("tok1", "tok1") .. " " .. release_lock("tok1", "tok2"))',
            solutionExplanation: 'Atomic `GET + compare + DEL` in Redis Lua prevents Worker A from accidentally deleting Worker B’s renewed lock!'
          },
          mcqs: [
            { q: 'Why MUST distributed lock release in Redis (`if GET(k) == myToken then DEL(k)`) run inside an atomic **Lua `EVAL` script** instead of two separate app GET + DEL calls?', opts: ['Faster syntax', 'Between separate `GET` and `DEL` network round trips, Worker A’s lock might expire and Worker B acquire it—so `DEL` would wipe Worker B’s live lock!!', 'Redis forbids GET before DEL', 'JSON support'], ans: 1, exp: 'Canonical Redis distributed-lock atomicity pattern!' },
            { q: 'What breaks in **Redis Cluster** if your Lua script writes `redis.call("GET", "quota:" .. ARGV[1])` instead of `redis.call("GET", KEYS[1])`?', opts: ['No issue', 'Cluster nodes reject dynamic key lookups cleanly with cross-slot errors—ALWAYS pass all accessed keys in `KEYS[]`!', 'Deletes key', 'Memory leak'], ans: 1, exp: 'And ensure multi-key scripts share one `{hashTag}` slot!' },
            { q: 'Why MUST Redis Lua scripts execute in microseconds without busy loops or `KEYS *`?', opts: ['GC crashes', 'Redis executes `EVAL` atomically on its single command thread—blocking ALL other Redis clients until the Lua script returns!', 'Lua 5.1 timeout instant', 'Drops RDB'], ans: 1, exp: 'Keep Redis Lua strictly O(1) or tiny bounded O(K).' },
            { q: 'Notice Lua SQL drivers (`ngx.quote_sql_str(val)` vs Postgres `pgmoon` parameterized `$1` binds): which prevents SQLi cleanly?', opts: ['addslashes()', 'Parameterized binds (or driver-level `quote_sql_str` escaping EVERY SQL literal byte cleanly, plus allowlists for `ORDER BY` identifiers)!', 'Lua .. concat', 'Base64'], ans: 1, exp: 'Never manually build `"WHERE id = \'" .. user_id .. "\'"` strings!' },
            { q: 'Why guard `if stored ~= nil and stored == expected` inside Lua lock scripts cleanly (`expected` might accidentally be `nil`)?', opts: ['Syntax rule', 'If a bug passes `expected = nil` when `stored` is missing (`nil`), bare `nil == nil` would evaluate **`true`**, wrongly succeeding!!', 'Strings fail', 'Faster'], ans: 1, exp: 'Never let two `nil`s falsely equal inside auth/token checks cleanly!' }
          ]
        },
        {
          id: 'lua-performance-luajit',
          title: 'Lua & LuaJIT Performance: `local` Caching, Table Pre-Sizing, Eliminating GC Churn & FFI',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Localize stdlib globals in hot loops (`local insert = table.insert; local floor = math.floor`)!', 'O(n) table.concat vs O(n^2) .. concatenation', 'Avoiding NYI (Not Yet Implemented) aborts in LuaJIT hot loops (`pairs` vs numeric `for i = 1, #t`)!', 'Minimizing ephemeral `{}` table allocations inside frame ticks (`game/API`)'],
          shortSummary: 'Achieve C-like Lua & LuaJIT throughput: localize hot math functions (`local sin = math.sin`), build arrays cleanly without per-frame `{}` allocations, and avoid LuaJIT trace aborts.',
          whyImportant: 'In Lua, accessing `math.floor` inside a 1M-step loop performs **two hash lookups (`_G["math"]`, then `math["floor"]`) every iteration**—putting **`local floor = math.floor`** above the loop cuts directly down to a single local VM register access!!',
          realWorldUse: '60/120fps Love2D/Game loops, high-QPS OpenResty/Cloudflare edge filters, and LuaJIT hot traces.',
          explanation: [
            '**Localize Frequently Called Functions**: `local concat = table.concat; local byte = string.byte;` avoids repeated `_ENV` global + module table hash lookups inside hot loops.',
            '**Trace-Friendly Numeric Loops (`LuaJIT`)**: `for i = 1, #xs do` compiles directly down to unboxed native CPU instructions in LuaJIT, whereas `pairs()` can fall off JIT traces (`NYI`)!'
          ],
          howItWorks: 'In game/server tick loops (120fps / 100k req/s), reuse pre-allocated scratch tables or pass flat `(x, y)` scalars instead of allocating temporary `{ x = x, y = y }` tables per frame!',
          syntax: 'local floor = math.floor\nlocal function sum_ints(xs)\n  local s = 0; for i = 1, #xs do s = s + floor(xs[i]) end\n  return s\nend',
          keyRules: ['Cache hot stdlib functions in file-top `local` bindings (`local format = string.format`).', 'Use numeric `for i = 1, #arr do` in performance-critical inner loops.', 'Use `table.concat` cleanly instead of `s = s .. part` inside loops.'],
          commonMistakes: ['Allocating fresh `{}` tables or closures (`function() ... end`) inside 60fps `update(dt)` / per-pixel shaders triggering continuous GC pauses!', 'Concatenating strings in tight loops via `..` (`O(n^2)` interning churn!).'],
          terminology: [
            { term: 'Upvalue Localization', definition: 'Caching `local fn = mod.fn` outside loops so hot paths skip global `_ENV` + table hash lookups.' }
          ],
          code: 'local floor = math.floor\nlocal xs = { 1.9, 2.7, 3.1 }\nlocal s = 0\nfor i = 1, #xs do s = s + floor(xs[i]) end\nprint(s)',
          expectedOutput: '6',
          lineByLine: [{ line: 'local floor = math.floor; for i = 1, #xs', explanation: 'Eliminates global hash lookups AND runs numeric indexed array traversal cleanly!' }],
          exercise: {
            title: 'Zero-Allocation Sum-of-Squares Kernel',
            question: 'Cache `local min = math.min` above `local function clamp_sum(xs, cap)` summing `min(xs[i], cap)` using a numeric `for i = 1, #xs do` loop over `{ 5, 15, 8 }` with `cap = 10` (`5 + 10 + 8 = 23`), printing `23`.',
            requirements: ['Localize math.min outside function and use numeric 1..#xs loop'],
            starterCode: 'local min = math.min\nlocal function clamp_sum(xs, cap)\n  local s = 0\n  -- Loop 1..#xs summing min(xs[i], cap)\n  return s\nend\nprint(clamp_sum({ 5, 15, 8 }, 10))',
            hint: 'for i = 1, #xs do s = s + min(xs[i], cap) end',
            testCases: [{ input: '(none)', expectedOutput: '23' }],
            solutionCode: 'local min = math.min\nlocal function clamp_sum(xs, cap)\n  local s = 0\n  for i = 1, #xs do\n    s = s + min(xs[i], cap)\n  end\n  return s\nend\nprint(clamp_sum({ 5, 15, 8 }, 10))',
            solutionExplanation: 'Local register calls + numeric `#xs` loops deliver near-C performance in Lua and LuaJIT.'
          },
          mcqs: [
            { q: 'Why does placing `local byte = string.byte` at module top speed up tight parser loops in Lua significantly?', opts: ['Strings turn mutable', 'Replaces TWO runtime hash table lookups (`_ENV["string"]` + `string["byte"]`) per character with 1 direct VM local register load!', 'Uses SIMD', 'Skips UTF-8'], ans: 1, exp: 'Every global/stdlib lookup inside Lua hits `_ENV` unless cached locally.' },
            { q: 'Notice building a 50,000-line JSON/HTML response cleanly in Lua: compare `out = out .. line` vs `buf[#buf + 1] = line; table.concat(buf)`:', opts: ['Identical speed', '`..` allocates `O(n^2)` garbage strings interned inside Lua’s global string table, whereas `table.concat` joins in `O(n)` single pass!', 'Concat allocates tables', 'Only Lua 5.4'], ans: 1, exp: 'Rule #1 of fast Lua I/O: push to an array table and `table.concat` once!' },
            { q: 'Inside LuaJIT / OpenResty trace compilation, why pick `for i = 1, #arr do` over `for _, v in pairs(arr) do` on hot arrays?', opts: ['No index', 'Numeric `for` traces cleanly down to unboxed CPU loop assembly, whereas `pairs` historically broke hot JIT traces (`NYI`)!', 'pairs skips index 1', 'ipairs mutates'], ans: 1, exp: 'Numeric array loops are both faster AND immune to array-hole surprises when kept dense.' },
            { q: 'Why avoid creating fresh `function() ... end` closures inside a 60Hz game `draw()` tick?', opts: ['Syntax error', 'Each evaluation allocates a new heap closure object forcing frequent stop-the-world GC sweeps/frame hitches!', 'Upvalues vanish', 'LuaJIT crashes'], ans: 1, exp: 'Hoist reusable helper functions & reusable scratch tables outside tick loops.' },
            { q: 'Wait—in Lua 5.1/5.2/5.4, does setting `ngx.ctx` or reusing `table.clear(t)` (LuaJIT/OpenResty extension) help server latency?', opts: ['Slows reads', 'Resetting and pooling scratch tables (`table.clear`) slashes GC pressure on high-QPS OpenResty endpoints cleanly!', 'Causes holes', 'Drops keys forever'], ans: 1, exp: 'Table reuse (`table.new(narr, nrec)` + `table.clear`) keeps p99 OpenResty latency flat!' }
          ]
        }
      ]
    },
    {
      id: 'lua-m4-engineering',
      title: 'Module 4: Testing, Security, Clean Architecture & Systems Scripting',
      description: 'Testing & Fakes (`busted` / pure pcall checks), Clean Lua Patterns & Global Strictness (`_G __index`), Sandboxing Security & Serialization, OpenResty Non-Blocking Architecture, Bitwise Protocols (Lua 5.4 `& | >> <<`), CLI/Stdio Tooling, and State-Machine / Closure Architecture.',
      topics: [
        {
          id: 'lua-testing-fakes',
          title: 'Testing in Lua (`busted` Specs, Clock Injection & Module Fakes)',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Clean dependency injection (clock/store table args) over monkey-patching _G!', 'Resetting package.loaded[mod] safely if isolating modules', 'Pure assert / pcall failure verification', 'Table deep-equality helper for Lua unit tests'],
          shortSummary: 'Write fast isolated Lua tests (`busted` / plain `assert`) using injected Clock/Store dependencies, clean deep-table equality helpers, and `pcall` error assertions.',
          whyImportant: 'Notice `({ a = 1 }) == ({ a = 1 })` returns **`false`** in Lua because two distinct `{}` tables have different memory identities!! Tests comparing structures need explicit field/deep equality checks cleanly!',
          realWorldUse: 'Fast `busted spec/` test suites, OpenResty unit specs without Redis running, and Neovim plugin testing.',
          explanation: [
            '**Table Equality Pitfall**: `==` compares references on `{}` tables—write a clean `eq_list(a, b)` helper (or `busted` `assert.are.same(a, b)`) instead of `assert(t1 == t2)`!',
            '**Zero-Global DI**: pass `{ now = fake_clock }` dependencies cleanly so tests run deterministically in `< 1ms` without overwriting global `os.time`!'
          ],
          howItWorks: '`local ok, err = pcall(fn)` cleanly asserts thrown error messages (`assert(not ok and err:find("bad", 1, true))`).',
          syntax: 'local ok, err = pcall(validate, -5)\nassert(not ok and tostring(err):find("pos", 1, true))',
          keyRules: ['NEVER assert `tableA == tableB` directly expecting structural comparison (`assert.are.same` in busted or write deep helper!).', 'Prefer passing clock/gateway tables cleanly over patching global `os.time` or `_G`.', 'Test error assertions via `pcall` + `tostring(err):find(needle, 1, true)`.'],
          commonMistakes: ['Writing `assert(parse("1,2") == {"1", "2"})` always failing because `{}` allocates distinct identities!'],
          terminology: [{ term: 'Reference Equality on Tables', definition: 'In Lua `{ 1 } == { 1 }` is ALWAYS `false` unless both tables share a metatable `__eq` or are compared structurally.' }],
          code: 'local function is_expired(exp, now_fn) return now_fn() >= exp end\nlocal t = 499\nlocal clk = function() return t end\nlocal b = is_expired(500, clk)\nt = 500\nprint(tostring(b) .. " " .. tostring(is_expired(500, clk)))',
          expectedOutput: 'false true',
          lineByLine: [{ line: 'is_expired(500, clk)', explanation: 'Clock closure tests exact expiry boundary cleanly without real sleeps!' }],
          exercise: {
            title: 'Shallow Sequence Equality Helper & `pcall` Verifier',
            question: 'Write `local function arr_eq(a, b) if #a ~= #b then return false end for i = 1, #a do if a[i] ~= b[i] then return false end end return true end`. Print `tostring(arr_eq({1, 2}, {1, 2})) .. " " .. tostring({1, 2} == {1, 2})` -> `"true false"`.',
            requirements: ['Implement loop-based arr_eq comparator cleanly without recursion'],
            starterCode: 'local function arr_eq(a, b)\n  -- Return true iff #a == #b and every a[i] == b[i]\n  return false\nend\nprint(tostring(arr_eq({1, 2}, {1, 2})) .. " " .. tostring({1, 2} == {1, 2}))',
            hint: 'if #a ~= #b then return false end\nfor i = 1, #a do if a[i] ~= b[i] then return false end end\nreturn true',
            testCases: [{ input: '(none)', expectedOutput: 'true false' }],
            solutionCode: 'local function arr_eq(a, b)\n  if #a ~= #b then return false end\n  for i = 1, #a do if a[i] ~= b[i] then return false end end\n  return true\nend\nprint(tostring(arr_eq({1, 2}, {1, 2})) .. " " .. tostring({1, 2} == {1, 2}))',
            solutionExplanation: 'Explicit element comparison contrasts clearly against Lua’s default table identity `==`.'
          },
          mcqs: [
            { q: 'Why does `assert({ "a" } == { "a" })` ALWAYS fail in standard Lua?', opts: ['Needs ipairs', 'Plain `{}` tables compare memory identity (`false` for distinct objects) unless metatable `__eq` is defined or elements are compared!', 'Strings differ', 'Table holes'], ans: 1, exp: 'Use `busted` `assert.are.same(expected, actual)` or write explicit deep checks.' },
            { q: 'Notice `assert(not ok and err:find("x-y", 1, true))`: why pass `1, true` on `err:find` inside test assertions?', opts: ['No reason', 'Disables Lua pattern magic (`-`, `.`, `()`) cleanly inside expected error text substrings!', 'Searches backwards', 'Case insensitive'], ans: 1, exp: 'Prevents `[line 4]` / hyphen pattern surprises cleanly in error assertions.' },
            { q: 'If a test needs an isolated fresh load of module `"app.cache"` (`package.loaded["app.cache"]`), how do you reset it safely?', opts: ['Restart VM only', 'Set `package.loaded["app.cache"] = nil` inside test teardown before re-requiring!', 'Delete file', 'clear _G'], ans: 1, exp: 'Better yet: make `"app.cache"` export a `.new()` factory so tests need zero global resets!' },
            { q: 'Why pass a fake logger/clock function cleanly to constructors rather than overwriting global `os.time`?', opts: ['os is read-only', 'Eliminates subtle leaked state across parallel or subsequent test specs cleanly!', 'Faster runtime', 'LuaJIT requirement'], ans: 1, exp: 'Dependency injection keeps Lua tests ultra-fast and side-effect-free.' },
            { q: 'Wait—in `local ok, err = pcall(...)`, what if the failing function called `error({ code = 404 })` passing a TABLE instead of a string?', opts: ['Converts to string', '`err` IS `{ code = 404 }`! In Lua `error()` can throw ANY value cleanly (not just strings)—always check `type(err)` or `tostring(err)` cleanly!', 'Throws TypeError', 'Drops code'], ans: 1, exp: 'Structured `{ code, msg }` error tables make domain `pcall` catches very expressive cleanly!' }
          ]
        },
        {
          id: 'lua-global-strictness-clean',
          title: 'Clean Lua Craft: Blocking Accidental Globals (`_G` Metatable), Naming & Idioms',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Attaching __index/__newindex on _G catching typos at runtime!!', 'File-local discipline & avoiding monkey-patching string/table stdlibs', 'Clear guard clauses & early returns', 'Lua 5.4 <const> hygiene'],
          shortSummary: 'Lock down accidental typos cleanly by slapping a **strict metatable on `_G`**, avoid monkey-patching `string`/`table` globals, and structure clean flat Lua helpers.',
          whyImportant: 'Classic `strict.lua` idiom: attaching `{ __newindex = error, __index = error }` onto `_G` in dev/tests **immediately throws an error the millisecond ANY typo (`local x = couunt`) forgets `local` or misspells a variable!!**',
          realWorldUse: 'OpenResty production worker strict global check (`init_by_lua`), Love2D strict mode, and clean libraries.',
          explanation: [
            '**Strict `_G` Guard**: Lua never declares variables statically unless `luacheck` OR a runtime metatable on `_G` blocks undeclared global reads/writes (`__newindex` & `__index` raising `"undeclared global: " .. k`)!',
            'Keep helper functions `local` cleanly instead of attaching methods onto global `string` / `table` tables across dependencies.'
          ],
          howItWorks: 'Pair `luacheck` static linting + Lua 5.4 `local` `<const>` constants + flat early `if ... then return ... end` guards.',
          syntax: '-- Strict _G catches accidental globals cleanly at runtime!',
          keyRules: ['Run `luacheck` in CI AND optionally lock `_G` against accidental undeclared globals.', 'Keep helper utilities inside explicit module tables (`M.trim`), not monkey-patched onto global `string`.', 'Use early `if invalid then return ... end` guard clauses keeping nesting shallow.'],
          commonMistakes: ['Monkey-patching `function string:split()` globally across third-party Neovim/OpenResty plugins causing unexpected clashes!'],
          terminology: [{ term: '_G Strict Metatable', definition: 'Attaching `__index`/`__newindex` guards onto global `_G` so forgotten `local` declarations raise immediate runtime errors.' }],
          code: 'local function safe_trim(s)\n  if type(s) ~= "string" then return "" end\n  return (s:gsub("^%s+", ""):gsub("%s+$", ""))\nend\nprint("[" .. safe_trim("  lua  ") .. "] [" .. safe_trim(nil) .. "]")',
          expectedOutput: '[lua] []',
          lineByLine: [{ line: 'if type(s) ~= "string" then return "" end', explanation: 'Flat early type guard prevents `attempt to index a nil value` cleanly!' }],
          exercise: {
            title: 'Strict Type-Guarded Guard Pipeline & `_G` Guard Simulator',
            question: 'Write `local function strict_proxy(tbl) return setmetatable({}, { __index = function(_, k) if tbl[k] == nil then error("UNDECLARED:" .. k, 0) end return tbl[k] end }) end`. Wrap `{ api = 1 }` in `local g = strict_proxy({ api = 1 })`, verify `g.api == 1` and `pcall(function() return g.typo end)` returns `false, "UNDECLARED:typo"`. Print `"1 false:UNDECLARED:typo"`.',
            requirements: ['Use __index metatable checking nil undeclared keys and throwing error cleanly'],
            starterCode: 'local function strict_proxy(tbl)\n  return setmetatable({}, {\n    __index = function(_, k)\n      -- Error "UNDECLARED:"..k if tbl[k] == nil else return tbl[k]\n    end\n  })\nend\nlocal g = strict_proxy({ api = 1 })\nlocal ok, err = pcall(function() return g.typo end)\nprint(g.api .. " " .. tostring(ok) .. ":" .. err)',
            hint: 'if tbl[k] == nil then error("UNDECLARED:" .. k, 0) end\nreturn tbl[k]',
            testCases: [{ input: '(none)', expectedOutput: '1 false:UNDECLARED:typo' }],
            solutionCode: 'local function strict_proxy(tbl)\n  return setmetatable({}, {\n    __index = function(_, k)\n      if tbl[k] == nil then error("UNDECLARED:" .. k, 0) end\n      return tbl[k]\n    end\n  })\nend\nlocal g = strict_proxy({ api = 1 })\nlocal ok, err = pcall(function() return g.typo end)\nprint(g.api .. " " .. tostring(ok) .. ":" .. err)',
            solutionExplanation: 'Exact mechanism used by OpenResty & Lua `strict.lua` to turn silent global typos into immediate loud failures!'
          },
          mcqs: [
            { q: 'Why do OpenResty / Nginx production configs attach `__newindex` & `__index` error traps onto global `_G`?', opts: ['Speeds hash lookups', 'Catches accidental non-`local` variables immediately—in Nginx workers, forgotten `local` globals leak across concurrent HTTP requests causing data corruption!', 'Blocks coroutines', 'Compresses globals'], ans: 1, exp: 'CRITICAL Nginx OpenResty bug: non-`local` vars leak across concurrent users cleanly!' },
            { q: 'Why avoid adding `function string.my_split()` globally inside shared Lua libraries?', opts: ['String table locked', 'Pollutes global `string` namespace risking signature collisions across unrelated rocks/plugins—put helpers in your own module `M.split`!', 'Slower GC', 'Breaks Lua 5.4'], ans: 1, exp: 'Keep stdlib globals pure; export clean module functions instead.' },
            { q: 'In Lua 5.4, how does `local MAX <const> = 100` protect code clarity?', opts: ['Freezes nested tables', 'Signals intent AND makes accidental `MAX = 200` reassignment an immediate compile-time error!', 'Turns global', 'Faster arithmetic'], ans: 1, exp: 'Notice `<const>` compiles cleanly with zero runtime cost!' },
            { q: 'Notice `if not valid then return nil, "bad" end`: why do flat guard clauses matter especially in Lua?', opts: ['No continue/switch', 'Since Lua lacks switch/continue, crisp early returns prevent nested `if..then..if..then` indentation pyramids!', 'Faster GC', 'C stack'], ans: 1, exp: 'Early guards keep functions short and shallow.' },
            { q: 'What static check tool catches unused parameters (`function(_, k)` naming convention fixes them!) cleanly in CI?', opts: ['lua -l', '`luacheck` (`_` prefix tells `luacheck` unused params/locals are intentional!)', 'luarocks lint', 'stylua'], ans: 1, exp: 'Prefix intentionally ignored tuple/callback slots cleanly with `_` or `_var`!' }
          ]
        },
        {
          id: 'lua-bitwise-protocols',
          title: 'Lua 5.3/5.4 Native Bitwise Ops (`&`, `|`, `~`, `<<`, `>>`) & Flags',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Bitwise & (AND), | (OR), ~ (XOR binary / NOT unary!!), <<, >>', 'Logical >> unsigned right shift (Lua shifts unsignedly filling zeros!!)', 'Why Lua uses ~ for bitwise XOR instead of ^ (because ^ is exponentiation `2^3 == 8`!!)', 'Bitmask permission checks & Lua 5.1 bit32 note'],
          shortSummary: 'Master Lua 5.3+/5.4’s native 64-bit bitwise operators cleanly—remembering **`~` is XOR (NOT `^` which means exponent `2^3 = 8`!!)** and shifts fill zeros unsignedly!',
          whyImportant: 'BIG LUA OPERATOR SURPRISE: in Lua, **`2 ^ 3`** is **exponentiation (`8.0`)**, NOT bitwise XOR!! Lua 5.3+ uses **tilde `~`** for BOTH unary bitwise NOT (`~0`) AND binary bitwise XOR (`a ~ b`)!!',
          realWorldUse: 'Binary network/packet parsers, compact permission bitfields (`perms & WRITE ~= 0`), and hashing algorithms.',
          explanation: [
            '**Bitwise Operators (Lua 5.3+)**: `&` (AND), `|` (OR), **`~` (binary XOR / unary NOT)**, `<<` (left shift), `>>` (unsigned logical right shift filling zeros!).',
            'Note **`^`** remains float power (`2 ^ 10 == 1024.0`), whereas **`1 << 10 == 1024`** yields an exact `integer`!'
          ],
          howItWorks: 'Passing floats with fractional parts (`3.5 & 1`) throws `number has no integer representation`; whole-value floats (`3.0 & 1`) convert seamlessly.',
          syntax: 'local READ, WRITE = 1 << 0, 1 << 1\nlocal has_w = (flags & WRITE) ~= 0\nlocal toggled = flags ~ WRITE',
          keyRules: ['Use `~` for bitwise XOR (NOT `^`, which computes float exponentiation!).', 'Use `1 << n` rather than `2 ^ n` for integer powers of two and bit flags.', 'Check bit flags strictly via `(mask & FLAG) ~= 0` (remember in Lua `0` is TRUTHY, so `if (mask & FLAG)` WITHOUT `~= 0` ALWAYS enters `if`!!).'],
          commonMistakes: ['Writing `if flags & WRITE then ... end`—EVEN WHEN `(flags & WRITE) == 0`, **`0` IS TRUTHY IN LUA** so the `if` branch ALWAYS RUNS!! ALWAYS write **`(flags & WRITE) ~= 0`**!!'],
          terminology: [
            { term: '0 Truthy Bitmask Trap', definition: 'Checking `(flags & FLAG)` without `~= 0` ALWAYS evaluates true in Lua because numeric `0` is truthy!' }
          ],
          code: 'local R, W, X = 1 << 0, 1 << 1, 1 << 2\nlocal role = R | X -- 5\nlocal can_w = (role & W) ~= 0\nlocal flip_w = role ~ W -- 7\nprint(tostring(can_w) .. " " .. role .. " " .. flip_w)',
          expectedOutput: 'false 5 7',
          lineByLine: [{ line: 'local can_w = (role & W) ~= 0', explanation: 'Explicit `~= 0` avoids Lua’s notorious `0`-is-truthy bitmask trap cleanly!' }],
          exercise: {
            title: 'Permission Mask Checker & XOR Toggler',
            question: 'Define `local READ, WRITE, ADMIN = 1 << 0, 1 << 1, 1 << 2`. Combine `local p = READ | ADMIN` (`5`), test `can_write = (p & WRITE) ~= 0` (`false`) and toggle WRITE `p = p ~ WRITE` (`7`). Print `tostring(can_write) .. ":" .. p` -> `"false:7"`.',
            requirements: ['Use 1 << n, |, &, ~= 0, and ~ XOR cleanly'],
            starterCode: 'local READ, WRITE, ADMIN = 1 << 0, 1 << 1, 1 << 2\nlocal p = READ | ADMIN\n-- Check can_write with ~= 0 and toggle WRITE via ~ XOR\nprint("")',
            hint: 'local can_write = (p & WRITE) ~= 0\np = p ~ WRITE\nprint(tostring(can_write) .. ":" .. p)',
            testCases: [{ input: '(none)', expectedOutput: 'false:7' }],
            solutionCode: 'local READ, WRITE, ADMIN = 1 << 0, 1 << 1, 1 << 2\nlocal p = READ | ADMIN\nlocal can_write = (p & WRITE) ~= 0\np = p ~ WRITE\nprint(tostring(can_write) .. ":" .. p)',
            solutionExplanation: 'Safe explicit `~= 0` flag checks prevent silent authorization bypass bugs.'
          },
          mcqs: [
            { q: 'CRITICAL LUA SECURITY BUG: what evaluates `if (0 & 2) then print("ALLOW") end` in Lua?!', opts: ['Prints nothing', 'Prints **`"ALLOW"`**!! Because `0 & 2 == 0`, and **`0` IS TRUTHY IN LUA**—ALWAYS write `if (flags & FLAG) ~= 0 then`!', 'SyntaxError', 'Returns 0'], ans: 1, exp: 'Top real-world bug for C devs writing permission bitmasks in Lua!' },
            { q: 'Which operator computes bitwise **XOR** in Lua 5.3 / 5.4?', opts: ['^', '`~` (note `a ^ b` computes float exponentiation `a^b`, NOT XOR!)', 'xor', '><'], ans: 1, exp: 'Remember binary `~` = XOR; unary `~` = bitwise NOT!' },
            { q: 'Compare `2 ^ 4` vs `1 << 4` in Lua 5.4 (`math.type`):', opts: ['Both integers', '`2 ^ 4` returns **`16.0` (`float`)**, whereas `1 << 4` returns exact **`16` (`integer`)**!', 'Both floats', '1 << 4 errors'], ans: 1, exp: 'Use `1 << n` cleanly for bit positions and exact integer powers of two.' },
            { q: 'How does Lua 5.4 `>>` right-shift work on negative integers (`-1 >> 1`)?', opts: ['Arithmetic sign-extension (-1)', 'Logical unsigned shift filling left bits with **zeros** (`math.maxinteger`) cleanly!', 'Error on negative', 'Divides by 2'], ans: 1, exp: 'Both `<<` and `>>` treat integers as unsigned 64-bit bit-patterns filling vacated bits cleanly with `0`!' },
            { q: 'Wait—if writing scripts targeting BOTH LuaJIT (Lua 5.1 semantics!) AND Lua 5.4, why can’t scripts use `a | b` syntax directly?', opts: ['Syntax error in Lua 5.1/LuaJIT (`bit.bor` / `bit32.bor` must be used when supporting LuaJIT/5.1)!', 'LuaJIT uses & only', 'Lua 5.4 dropped bit', 'Works everywhere'], ans: 0, exp: 'For LuaJIT/OpenResty compatibility, use the fast built-in `require("bit")` library (`bit.band`, `bit.bor`, `bit.bxor`)!' }
          ]
        },
        {
          id: 'lua-openresty-event-loop',
          title: 'Event-Driven & OpenResty Architecture: Shared Dicts, Cosockets & Yielding Safely',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Why Nginx/OpenResty cosockets NEVER block worker OS threads (coroutines!)', 'ngx.shared.DICT cross-worker atomic counters vs per-request locals', 'Worker-global pollution across concurrent HTTP requests!', 'Safe Lua timer/background work rules'],
          shortSummary: 'Understand how OpenResty multiplexes 100k HTTP sockets across single OS threads via **cosockets + Lua coroutines**, share state safely via `ngx.shared.DICT`, and keep request state local.',
          whyImportant: 'OpenResty/Nginx API gateways handle massive traffic on few worker processes—ONE blocking `os.execute("sleep 1")` or shared module-level mutable `M.user_id` immediately **freezes the worker or leaks users across requests!!**',
          realWorldUse: 'Cloudflare/Kong/OpenResty Nginx WAFs, JWT verification at edge, and Redis cosocket caches.',
          explanation: [
            '**Non-Blocking Cosockets**: calling `httpc:request_uri(...)` inside OpenResty suspends ONLY the current Lua coroutine (`yield`), letting Nginx serve thousands of other clients cleanly until bytes arrive (`resume`)!',
            '**Zero Module-Level Request State**: multiple requests share the exact same loaded module tables (`require("auth")`)—keep user/request state strictly inside `local` variables per request function or `ngx.ctx`!'
          ],
          howItWorks: 'Multiple Nginx worker processes don’t share local Lua module tables; use `ngx.shared.DICT` atomic `incr()` / Redis for cross-worker quotas.',
          syntax: '-- Keep request state strictly in `local` variables per handler call!',
          keyRules: ['Keep per-request user/token variables strictly `local` inside handlers—NEVER store request state inside module `M.current_user`!', 'Never use blocking `luasocket` or `io.popen` inside non-blocking OpenResty HTTP phases (use non-blocking cosockets!).', 'Use `ngx.shared.DICT:incr` atomic methods or Redis for multi-worker counters cleanly.'],
          commonMistakes: ['Storing `M.cur_req = req` at module scope inside a shared Kong/OpenResty plugin leaking Request A’s auth context straight into Request B while suspended on I/O!!'],
          terminology: [{ term: 'Cosocket Coroutine Yield', definition: 'Non-blocking OpenResty socket yielding the active request’s Lua coroutine transparently while waiting on network I/O.' }],
          code: 'local function make_handler()\n  -- Module-level read-only config OK; request state MUST stay local!\n  local PREFIX = "v1"\n  return function(req_user)\n    local local_tag = PREFIX .. ":" .. req_user\n    return local_tag\n  end\nend\nlocal handle = make_handler()\nprint(handle("ada") .. " " .. handle("lin"))',
          expectedOutput: 'v1:ada v1:lin',
          lineByLine: [{ line: 'local local_tag = PREFIX .. ":" .. req_user', explanation: 'Isolates per-request data strictly inside call locals so interleaved coroutines never clash!' }],
          exercise: {
            title: 'Coroutine-Isolated Per-Request Handler Simulation',
            question: 'Simulate two interleaved coroutines `c1`, `c2` yielding inside a shared module closure with strictly local state `local my_id = id` (`coroutine.yield(my_id .. ":step1"); return my_id .. ":step2"`). Resume `c1, c2, c1, c2` and print `"u1:step1 u2:step1 u1:step2 u2:step2"`.',
            requirements: ['Use two coroutines sharing factory cleanly with local per-coroutine state'],
            starterCode: 'local function make_req(id)\n  return coroutine.create(function()\n    local local_id = id\n    -- Yield step1 then return step2\n  end)\nend\nlocal c1, c2 = make_req("u1"), make_req("u2")\nlocal _, a = coroutine.resume(c1); local _, b = coroutine.resume(c2)\nlocal _, c = coroutine.resume(c1); local _, d = coroutine.resume(c2)\nprint(a .. " " .. b .. " " .. c .. " " .. d)',
            hint: 'coroutine.yield(local_id .. ":step1")\nreturn local_id .. ":step2"',
            testCases: [{ input: '(none)', expectedOutput: 'u1:step1 u2:step1 u1:step2 u2:step2' }],
            solutionCode: 'local function make_req(id)\n  return coroutine.create(function()\n    local local_id = id\n    coroutine.yield(local_id .. ":step1")\n    return local_id .. ":step2"\n  end)\nend\nlocal c1, c2 = make_req("u1"), make_req("u2")\nlocal _, a = coroutine.resume(c1); local _, b = coroutine.resume(c2)\nlocal _, c = coroutine.resume(c1); local _, d = coroutine.resume(c2)\nprint(a .. " " .. b .. " " .. c .. " " .. d)',
            solutionExplanation: 'Proves two interleaved coroutines retain completely isolated lexical stacks cleanly!'
          },
          mcqs: [
            { q: 'Why does storing `M.current_token = hdr` on a module table inside Kong/OpenResty leak Auth tokens between concurrent users?', opts: ['Lua copies modules per thread', 'Modules are loaded ONCE per Nginx worker and shared across thousands of interleaved request coroutines—ALWAYS use `local` or `ngx.ctx`!', 'Tokens expire', 'Only HTTP/2'], ans: 1, exp: 'Every `yield` on Redis/HTTP I/O hands execution to another user’s coroutine!' },
            { q: 'Notice in OpenResty, what happens if a developer calls blocking `luasocket` or `os.execute("sleep 2")` inside an API route?', opts: ['Yields coroutine cleanly', 'Freezes the ENTIRE Nginx worker process halting thousands of unrelated concurrent requests for 2 seconds!', 'Runs in background thread', 'Throws Error'], ans: 1, exp: 'Always use cooperative yielding cosockets or `ngx.sleep` cleanly inside Nginx event loops.' },
            { q: 'When scaling OpenResty across 8 CPU worker processes, does `local cache = {}` share counts across workers?', opts: ['Yes, same Nginx master', 'No! Each OS worker process owns separate Lua VM RAM—use `ngx.shared.DICT` shared memory or Redis!', 'Only numeric arrays', 'Only <const>'], ans: 1, exp: '`ngx.shared.DICT` exposes atomic `incr`/`get`/`set` cleanly across all worker processes on 1 host!' },
            { q: 'Wait—in `local ok, res = coroutine.resume(co)`: why capture `ok` explicitly?', opts: ['No reason', 'If `co` throws an unhandled error inside, `coroutine.resume` returns **`false, err_msg`** WITHOUT propagating automatically—never ignore `ok`!', 'Resets coroutine', 'Returns nil'], ans: 1, exp: 'Treat `coroutine.resume` with the same `assert(ok, res)` care as `pcall`!' },
            { q: 'How does `ngx.timer.at(0, bg_job)` safely run post-response webhooks cleanly without delaying client HTTP latency?', opts: ['Blocks socket', 'Schedules an async detached coroutine after the response finishes without keeping the HTTP client waiting!', 'Spawns fork()', 'Uses Redis'], ans: 1, exp: 'Standard zero-latency fire-and-forget log/metric flush pattern cleanly in Nginx/Lua!' }
          ]
        },
        {
          id: 'lua-cli-stdio-scripting',
          title: 'Lua CLI Tooling (`arg`), `io.stderr` Logging & Clean Exit Codes',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Global arg table (arg[0] script name, arg[1..N] CLI flags, negative flags)', 'Separating io.stderr logs from io.stdout data pipes', 'os.exit(code, true) cleanly closing Lua VM!', 'Portable shebang #!/usr/bin/env lua'],
          shortSummary: 'Build crisp standalone Lua CLI scripts parsing `arg[1..N]`, writing diagnostics cleanly to `io.stderr`, keeping `io.stdout` pipe-ready, and exiting via `os.exit(code, true)`.',
          whyImportant: 'Notice **`os.exit(1, true)`** (Lua 5.2+ 2nd parameter **`true`**!) properly runs `lua_close()` and invokes `<close>` RAII finalizers before quitting—calling bare `os.exit(1)` skips closing Lua state and buffered `<close>` handles!!',
          realWorldUse: 'Build helpers, Neovim/CI Lua scripts, and ultra-fast text pipe utilities.',
          explanation: [
            '**`arg` Table**: CLI scripts inspect `arg[1..#arg]` cleanly (`arg[0]` holds script filename; negative indices hold interpreter flags!).',
            '**`io.stderr:write(...)`** keeps diagnostic traces separate from `print(...)` (`stdout`) so `script.lua | jq` works cleanly—and ALWAYS pass `, true` to `os.exit(code, true)` so `<close>` variables flush before exit!'
          ],
          howItWorks: 'Keep argument parsing separate from pure `local function execute(opts)` helpers so `busted` specs call `execute` directly cleanly.',
          syntax: 'io.stderr:write("[warn] fallback\\n")\n-- os.exit(1, true) -- 2nd arg true closes state cleanly!',
          keyRules: ['ALWAYS pass `, true` (`os.exit(code, true)`) in Lua 5.2+/5.4 so open `<close>` filehandles flush cleanly before exit.', 'Direct logs to `io.stderr:write(...)`, reserving `print` strictly for machine/user STDOUT.', 'Validate CLI args in a pure `parse_args(argv)` helper separate from `os.exit`.'],
          commonMistakes: ['Calling `os.exit(1)` inside library modules or without `true` skipping buffered `<close>` flushes!', 'Writing debug `print("loading...")` lines right before JSON output corrupting downstream pipes!'],
          terminology: [{ term: 'os.exit(code, close_state)', definition: 'Passing `true` as 2nd argument invokes `lua_close` running `__close`/`__gc` resource cleanup cleanly before process exit.' }],
          code: 'local function parse_args(argv)\n  local out = { env = "dev", workers = 1 }\n  for i = 1, #argv, 2 do\n    if argv[i] == "--env" then out.env = argv[i + 1]\n    elseif argv[i] == "--workers" then out.workers = tonumber(argv[i + 1]) or 1 end\n  end\n  return out\nend\nlocal c = parse_args({ "--env", "prod", "--workers", "4" })\nprint(c.env .. ":" .. c.workers)',
          expectedOutput: 'prod:4',
          lineByLine: [{ line: 'for i = 1, #argv, 2 do', explanation: 'Steps cleanly through `--flag value` pairs inside testable array `argv`!' }],
          exercise: {
            title: 'Pure CLI Flag Parser with Validation',
            question: 'Write `local function parse_port(argv)` checking `argv[1] == "--port"`: parse `tonumber(argv[2], 10)` requiring non-nil `>= 1 and <= 65535`, returning `(p, nil)` else `(nil, "ERR")`. Test `{"--port", "8080"}` and `{"--port", "bad"}` printing `"8080 | nil:ERR"`.',
            requirements: ['Separate pure argv parser cleanly returning value-or-nil+err tuple'],
            starterCode: 'local function parse_port(argv)\n  if argv[1] ~= "--port" then return nil, "ERR" end\n  local p = tonumber(argv[2], 10)\n  -- Validate integer p in 1..65535 else nil, "ERR"\n  return nil, "ERR"\nend\nlocal a = parse_port({ "--port", "8080" })\nlocal b, e = parse_port({ "--port", "bad" })\nprint(tostring(a) .. " | " .. tostring(b) .. ":" .. e)',
            hint: 'if p and math.type(p) == "integer" and p >= 1 and p <= 65535 then return p, nil end\nreturn nil, "ERR"',
            testCases: [{ input: '(none)', expectedOutput: '8080 | nil:ERR' }],
            solutionCode: 'local function parse_port(argv)\n  if argv[1] ~= "--port" then return nil, "ERR" end\n  local p = tonumber(argv[2], 10)\n  if p and math.type(p) == "integer" and p >= 1 and p <= 65535 then\n    return p, nil\n  end\n  return nil, "ERR"\nend\nlocal a = parse_port({ "--port", "8080" })\nlocal b, e = parse_port({ "--port", "bad" })\nprint(tostring(a) .. " | " .. tostring(b) .. ":" .. e)',
            solutionExplanation: 'Clean `(result, err)` parser runs identically in tests and real CLI `arg` entrypoints.'
          },
          mcqs: [
            { q: 'Why pass `true` as the 2nd argument (`os.exit(1, true)`) cleanly in Lua 5.2+ / 5.4?', opts: ['Prints traceback', 'Closes the Lua VM cleanly running `<close>` file flushes and `__gc` destructors before process exit!', 'Exits silently', 'Returns boolean'], ans: 1, exp: 'Prevents half-flushed logs or lock leaks on explicit exits.' },
            { q: 'Notice Lua’s global CLI `arg` table: what sits at `arg[0]` vs `arg[1]`?', opts: ['arg[0] is 1st flag', '`arg[0]` holds the script filename (`"tool.lua"`), while `arg[1]` holds the FIRST user flag cleanly!', 'nil at arg[0]', 'argv reversed'], ans: 1, exp: 'Keep `arg` 1-based (`#arg`) for user arguments just like all Lua arrays.' },
            { q: 'Why write diagnostic alerts using `io.stderr:write("warn\\n")` instead of `print("warn")`?', opts: ['No flush on print', 'Separates diagnostic warnings cleanly to STDERR so `STDOUT` stays pure pipeable JSON/CSV data!', 'Faster RAM', 'Colors text'], ans: 1, exp: 'Remember `io.stderr:write` does NOT auto-append `\\n` (unlike `print`!).' },
            { q: 'Why avoid calling `os.exit(1)` inside reusable Lua module functions?', opts: ['Syntax error', 'Aborts the ENTIRE host `busted` test runner process—return `(nil, err)` up to the CLI entrypoint instead!', 'Slower GC', 'Forbidden in 5.4'], ans: 1, exp: 'Libraries return error tuples; only outer `main` scripts call `os.exit`.' },
            { q: 'Wait—why does `os.getenv("MISSING_VAR")` return `nil` rather than `""` cleanly in Lua?', opts: ['Error', 'Matches Lua’s natural `nil`-means-absent rule cleanly (`local host = os.getenv("HOST") or "127.0.0.1"`)!', 'Strings only', 'Platform bug'], ans: 1, exp: 'Clean `or` default works nicely on strings since missing env is `nil` (just check empty `""` too if set empty!).' }
          ]
        },
        {
          id: 'lua-security-validation',
          title: 'Lua Security: Timing-Safe Compare (`bit XOR`), Scheme Validation & Safe Formatting',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Constant-time XOR string byte compare (string.byte loop)', 'Allowlisting URL schemes (%a+:// -> http/https only) preventing javascript: XSS', 'HTML entity escaping (& < > " \') via table map gsub!', 'Blocking untrusted load() and format-string injection'],
          shortSummary: 'Protect Lua web gateways and scripts against timing leaks (constant-time `string.byte` XOR), HTML XSS (`gsub` entity table), `javascript:` links, and untrusted `load()`.',
          whyImportant: 'Calling **`string.format(user_input, val)`** lets attackers inject `%s`/`%999999s` causing crashes (**Format String Bug**)—always pass `"%s"` literal format first (`string.format("%s", user_input)`)! And compare secrets via constant-time `string.byte` XOR!',
          realWorldUse: 'OpenResty HTML escaping, Cloudflare/Kong HMAC verification, and safe webhook validators.',
          explanation: [
            '**Constant-Time Check**: `==` in Lua compares interned hashes/pointers in O(1) IF BOTH strings were ALREADY interned—Wait: when comparing non-interned external buffers or maintaining portable defense across lengths/VMs, XOR bytes cleanly over matching lengths with `string.byte`!',
            '**HTML Escaping**: `local ESC = { ["&"]="&amp;", ["<"]="&lt;", [">"]="&gt;", [\'"\']="&quot;", ["\'"]="&#39;" }; return (s:gsub("[&<>\\"\']", ESC))` escapes ALL metacharacters in ONE O(n) C-pattern sweep cleanly!'
          ],
          howItWorks: 'Lua `string.gsub(pat, table)` looks up each matched key directly in `ESC` cleanly with zero closure calls!',
          syntax: 'local ESC = { ["&"] = "&amp;", ["<"] = "&lt;", [">"] = "&gt;", [\'"\'] = "&quot;" }\nlocal safe = (raw:gsub("[&<>\\"]", ESC))',
          keyRules: ['NEVER pass user input directly as the format argument (`string.format(user, ...)`)—always `string.format("%s", user)`.', 'Use single-pass `s:gsub("[&<>\\"\']", ESC_TABLE)` for HTML entity escaping.', 'Allowlist URL schemes strictly (`^https?://`) blocking `javascript:` / `data:` / `file://` links.'],
          commonMistakes: ['Writing sequential `s:gsub("<", "&lt;"):gsub("&", "&amp;")` double-escaping `&lt;` into `&amp;lt;` (`ESC` table map inside single `gsub` completely prevents double-escaping!!).'],
          terminology: [{ term: 'Single-Pass gsub Table Map', definition: 'Passing a replacement lookup table directly to `s:gsub("[...]", MAP)` translating all special chars in one pass without double-escaping.' }],
          code: 'local ESC = { ["&"] = "&amp;", ["<"] = "&lt;", [">"] = "&gt;", [\'"\'] = "&quot;" }\nlocal function esc_html(s) return (s:gsub("[&<>\\"]", ESC)) end\nprint(esc_html(\'<b>&"x"\'))',
          expectedOutput: '&lt;b&gt;&amp;&quot;x&quot;',
          lineByLine: [{ line: '(s:gsub("[&<>\\"]", ESC))', explanation: 'Table-backed `gsub` escapes all 4 HTML chars cleanly in one pass without double-escaping `&`!' }],
          exercise: {
            title: 'Constant-Time Byte Verifier & URL Scheme Guard',
            question: 'Write `local function safe_url(u) return u:match("^https?://") and u or "#" end` and `local function ct_eq(a, b)` verifying `#a == #b` and accumulating `diff = diff | (a:byte(i) ~ b:byte(i))`. Print `safe_url("https://dev.io") .. "|" .. safe_url("javascript:alert(1)") .. " " .. tostring(ct_eq("abc", "abc")) .. ":" .. tostring(ct_eq("abc", "abd"))` -> `"https://dev.io|# true:false"`.',
            requirements: ['Use XOR byte loop ct_eq cleanly and ^https?:// anchor check'],
            starterCode: 'local function safe_url(u)\n  -- Return u if matches ^https?:// else "#"\n  return "#"\nend\nlocal function ct_eq(a, b)\n  if #a ~= #b then return false end\n  local d = 0\n  for i = 1, #a do d = d | (a:byte(i) ~ b:byte(i)) end\n  return d == 0\nend\nprint(safe_url("https://dev.io") .. "|" .. safe_url("javascript:alert(1)") .. " " .. tostring(ct_eq("abc", "abc")) .. ":" .. tostring(ct_eq("abc", "abd")))',
            hint: 'return u:match("^https?://") and u or "#"',
            testCases: [{ input: '(none)', expectedOutput: 'https://dev.io|# true:false' }],
            solutionCode: 'local function safe_url(u)\n  if u:match("^https?://") then return u end\n  return "#"\nend\nlocal function ct_eq(a, b)\n  if #a ~= #b then return false end\n  local d = 0\n  for i = 1, #a do d = d | (a:byte(i) ~ b:byte(i)) end\n  return d == 0\nend\nprint(safe_url("https://dev.io") .. "|" .. safe_url("javascript:alert(1)") .. " " .. tostring(ct_eq("abc", "abc")) .. ":" .. tostring(ct_eq("abc", "abd")))',
            solutionExplanation: 'Remember Lua patterns treat `https?://` natively (`?` = 0 or 1 `s`), matching both `http://` and `https://` cleanly!'
          },
          mcqs: [
            { q: 'Why does `s:gsub("[&<>\\"\']", ESC_MAP)` crush chained `s:gsub("<", "&lt;"):gsub("&", "&amp;")`?', opts: ['Shorter code only', 'Table-lookup `gsub` scans once in C—avoiding double-escaping `&lt;` into `&amp;lt;`!', 'Escapes SQL too', 'Handles binary'], ans: 1, exp: 'Notice table lookup `gsub` in Lua doesn’t even invoke Lua callbacks per match!' },
            { q: 'What vulnerability happens if an API gateway runs `string.format(user_template, user_val)` where `user_template` comes from HTTP input?', opts: ['No issue', 'Attackers send `"%s%s%s"` causing missing-argument errors or huge padding DoS (`%9999999s`)—ALWAYS keep format literals static (`string.format("%s", val)`)!', 'XSS only', 'UTF-8 panic'], ans: 1, exp: 'Never let untrusted input act as a format control string!' },
            { q: 'Why does `u:match("^https?://")` cleanly match `http://` and `https://` while rejecting `javascript:alert(1)`?', opts: ['Checks DNS', 'Anchors strictly at start `^` matching only `http://` or `https://` schemes cleanly!', 'Converts case', 'Only Lua 5.4'], ans: 1, exp: 'Note uppercase `HTTPS://` can also be supported cleanly via `u:lower():match("^https?://")` while returning original `u`!' },
            { q: 'Notice in `ESC_MAP`, why MUST single quotes `\'` (`&#39;`) ALSO be escaped when placing text inside HTML attributes like `<div title=\'...\'>`?', opts: ['Not needed', 'Single quotes break out of single-quoted HTML attributes allowing attribute-based XSS!', 'Breaks Lua', 'UTF-8 rule'], ans: 1, exp: 'Include `& < > " \'` across all HTML escaping tables cleanly.' },
            { q: 'What crucial check precedes `for i = 1, #a do d = d | (a:byte(i) ~ b:byte(i))` inside `ct_eq`?', opts: ['Nothing', '`if #a ~= #b then return false end` (if lengths differ, `b:byte(i)` would return `nil` crashing arithmetic `~` cleanly!)', 'Uppercase both', 'Sort bytes'], ans: 1, exp: 'Guard equal length cleanly (hashes/HMACs have fixed constant byte length anyway!).' }
          ]
        },
        {
          id: 'lua-functional-dispatch',
          title: 'Functional & Table-Driven Lua Architecture: Dispatch Tables, Iterators & Pure Reducers',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['O(1) Function Dispatch Tables replacing massive if/elseif ladders', 'Stateless for..in iterators (factory returning iter_fn, state, init_var)', 'Pure state transforms returning new tables cleanly', 'Clean decoupling of engine side-effects from game/business rules'],
          shortSummary: 'Build concise extensible Lua systems via O(1) function dispatch tables, zero-coroutine **stateless iterators**, and pure immutable state updates decoupled cleanly from I/O.',
          whyImportant: 'Notice `for k, v in ipairs(t) do` in Lua isn’t a magic special loop—it runs Lua’s clean **3-value Stateless Iterator Protocol (`iter_fn, invariant_state, init_val`)** allocating **ZERO** per-loop closures!!',
          realWorldUse: 'Zero-GC game entity iterators, Kong plugin handler dispatch tables, and testable pure game/billing reducers.',
          explanation: [
            '**Stateless Iterators**: return `(next_fn, state_tbl, 0)` where `next_fn(state_tbl, idx)` increments `idx + 1` and returns `(next_idx, val)` (or `nil` to stop)—zero heap allocations per loop!!',
            '**Table Dispatch**: store `local OPS = { add = function(a, b) return a + b end }` cleanly extending commands via table registration without modifying central `if/elseif` blocks.'
          ],
          howItWorks: 'Separating pure game/business logic (`step(state, ev)`) cleanly from Love2D/OpenResty/Redis callbacks makes unit tests run standalone under vanilla `lua` in milliseconds!',
          syntax: 'local OPS = { up = string.upper, lo = string.lower }\nlocal fn = OPS[cmd]; if fn then return fn(arg) end',
          keyRules: ['Prefer stateless 3-tuple iterators (`return step, arr, 0`) over closures in hot game/engine loops.', 'Use table dispatch maps cleanly over 10-branch `if/elseif` chains.', 'Keep pure business/domain rules separate from engine-specific `ngx.*` / `love.*` globals for instant offline testing.'],
          commonMistakes: ['Writing closures inside every custom iterator factory called 60x/sec when a stateless `(iter, tbl, 0)` avoids allocations completely!'],
          terminology: [{ term: 'Stateless Iterator Protocol', definition: 'Returning `(step_fn, state, start_idx)` to `for..in`, eliminating per-loop closure allocation in Lua.' }],
          code: 'local function step_even(t, i)\n  i = i + 2\n  if t[i] ~= nil then return i, t[i] end\nend\nlocal function even_indices(t) return step_even, t, 0 end\nlocal out = {}\nfor _, v in even_indices({ "a", "b", "c", "d" }) do out[#out + 1] = v end\nprint(table.concat(out, ","))',
          expectedOutput: 'b,d',
          lineByLine: [{ line: 'return step_even, t, 0', explanation: 'Reuses one static `step_even` function with ZERO closure allocations per iteration!' }],
          exercise: {
            title: 'Table-Driven Dispatch Router + Pure Transform',
            question: 'Create dispatch table `local CMD = { double = function(n) return n * 2 end, neg = function(n) return -n end }` and `local function run(op, n) local f = CMD[op]; return f and f(n) or "ERR" end`. Print `run("double", 7) .. " " .. run("bad", 3)` -> `"14 ERR"`.',
            requirements: ['Use O(1) dispatch table CMD and clean nil guard'],
            starterCode: 'local CMD = {\n  double = function(n) return n * 2 end,\n  neg    = function(n) return -n end,\n}\nlocal function run(op, n)\n  -- Look up CMD[op] returning f(n) else "ERR"\n  return "ERR"\nend\nprint(run("double", 7) .. " " .. run("bad", 3))',
            hint: 'local f = CMD[op]\nif f then return f(n) else return "ERR" end',
            testCases: [{ input: '(none)', expectedOutput: '14 ERR' }],
            solutionCode: 'local CMD = {\n  double = function(n) return n * 2 end,\n  neg    = function(n) return -n end,\n}\nlocal function run(op, n)\n  local f = CMD[op]\n  if f then return f(n) else return "ERR" end\nend\nprint(run("double", 7) .. " " .. run("bad", 3))',
            solutionExplanation: 'Notice avoiding ternary `f and f(n) or "ERR"` when handlers can return `false` or `nil` (`if f then` is 100% immune!).'
          },
          mcqs: [
            { q: 'Why does `local function my_ipairs(t) return step, t, 0 end` allocate ZERO closures per loop compared to returning `function() ... end`?', opts: ['Lua caches closures', '`for..in` takes `(step_fn, invariant_state, control_var)` directly passing `(t, i)` back into reusable `step` cleanly!', 'Uses coroutines', 'Table magic'], ans: 1, exp: 'Identical zero-allocation trick used by standard `ipairs` and `pairs` internally!' },
            { q: 'Wait—inside `run(op, n)`: why write `if f then return f(n) else return "ERR" end` instead of `return f and f(n) or "ERR"` if a command handler legitimately returns `false`?', opts: ['Faster', '`false or "ERR"` turns `false` silently into `"ERR"`! `if f then ...` preserves boolean `false` returns accurately!', 'Syntax error', 'Global leak'], ans: 1, exp: 'Always remember Lua’s `and/or` falsy trap!' },
            { q: 'What architecture advantage arrives by passing state into pure Lua functions `reduce(state, event)` without calling `ngx.var` or `love.graphics` inside?', opts: ['No C dependency', 'Entire game/gateway state machine runs directly under standard `lua` / `busted` unit tests in milliseconds!', 'Skips GC', 'Allows recursion'], ans: 1, exp: 'Decouple domain core cleanly from host engine APIs.' },
            { q: 'Notice Lua’s `ipairs` internal step: why does returning `nil` as the FIRST return value from `step_even(t, i)` cleanly terminate `for ... in`?', opts: ['Errors out', 'Lua’s generic `for` loop automatically ends cleanly the instant the step function’s 1st returned control variable is `nil`!', 'Breaks outer', 'Sets i = 0'], ans: 1, exp: 'Control variable turning `nil` cleanly marks end-of-iteration.' },
            { q: 'What guarantees `CMD[user_cmd]` stays safe against callers looking up `"tostring"` or inherited table keys unexpectedly?', opts: ['Plain tables inherit nothing!', 'Plain `{}` Lua tables have NO metatable/Object prototype (`{}.tostring == nil`)—unless you attach a metatable manually, lookups only hit exact keys in `CMD`!', 'Use rawget', 'Always safe even with metatable via `rawget(CMD, op)`!'], ans: 1, exp: 'Zero `Object.prototype` pollution bugs in plain Lua tables!' }
          ]
        },
        {
          id: 'lua-vars-scope-const',
          title: 'Variables (`local` vs `_G`), Lua 5.4 `<const>` Attributes & Upvalue Shadows',
          chapterTitle: 'Chapter 1: Lua 5.4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Lexical local shadowing cleanly inside blocks', 'Lua 5.4 <const> variable lock vs mutable table contents!', 'Global _G environment table inspection', 'Why avoid global variables for library state & perf'],
          shortSummary: 'Scope variables tightly using `local`, enforce constant bindings with Lua 5.4 `<const>`, and understand why `<const>` protects reassignment (NOT nested table properties!).',
          whyImportant: 'Notice **`local CFG <const> = { port = 80 }`**: reassigning `CFG = {}` raises a compile error cleanly, YET `CFG.port = 443` STILL succeeds unless protected with a `__newindex` read-only metatable!',
          realWorldUse: 'Clean OpenResty/Neovim constant configs, block-level lexical isolation (`do ... end`), and fast VM register locals.',
          explanation: [
            '**Lexical Blocks (`do ... end`)**: wrap temporary scratch state inside explicit `do local tmp = ... end` blocks so locals expire cleanly before subsequent code.',
            '**`<const>` Scope**: marks variables single-assignment at compile time (zero runtime cost!). Combine with `__newindex` proxy metatables whenever nested fields must stay read-only too.'
          ],
          howItWorks: 'Lua compiles `local` variables straight into fast numbered VM stack registers (`O(1)`), whereas globals hit hash table `_ENV`!',
          syntax: 'local MAX_RETRIES <const> = 3\ndo local tmp = 10; ... end',
          keyRules: ['Keep every helper, variable, and module table strictly `local`.', 'Use `do ... end` blocks to confine temporary setup variables cleanly.', 'Remember Lua 5.4 `<const>` prevents rebinding the variable name, NOT mutating fields inside its table.'],
          commonMistakes: ['Writing `local MAX <const> = { 1, 2 };` thinking `t[1] = 9` will fail cleanly (`table.insert(MAX, 3)` still mutates `{}` unless wrapped in a read-only proxy!).'],
          terminology: [{ term: 'Lua Register Local', definition: 'Lexical `local` binding mapped directly to a numbered VM register (`O(1)` instant slot without hash lookup).' }],
          code: 'local TAX <const> = 10\nlocal sum = 100\ndo\n  local sum = sum + TAX -- shadows outer sum cleanly\n  print("inner=" .. sum)\nend\nprint("outer=" .. sum)',
          expectedOutput: 'inner=110\nouter=100',
          lineByLine: [{ line: 'local sum = sum + TAX', explanation: 'Reads outer `sum` (`100`) on RHS BEFORE shadowing `local sum` cleanly inside `do..end`!' }],
          exercise: {
            title: 'Block-Scoped Shadow & `<const>` Verifier',
            question: 'Declare `local BASE <const> = 50`, create `local total = BASE`, then inside `do local total = total + 25; ... end` accumulate `res1 = total` (`75`), then outside `res2 = total` (`50`). Print `res1 .. ":" .. res2` -> `"75:50"`.',
            requirements: ['Use Lua 5.4 <const> and do...end block shadowing'],
            starterCode: 'local BASE <const> = 50\nlocal total = BASE\nlocal res1 = 0\ndo\n  local total = total + 25\n  res1 = total\nend\nprint(res1 .. ":" .. total)',
            hint: 'Confirm `do ... end` confines inner `local total` without touching outer `total` (`50`)!',
            testCases: [{ input: '(none)', expectedOutput: '75:50' }],
            solutionCode: 'local BASE <const> = 50\nlocal total = BASE\nlocal res1 = 0\ndo\n  local total = total + 25\n  res1 = total\nend\nprint(res1 .. ":" .. total)',
            solutionExplanation: '`local` variables follow strict lexical block boundaries leaving enclosing locals untouched.'
          },
          mcqs: [
            { q: 'What executes inside `local CFG <const> = { port = 80 }; CFG.port = 443; print(CFG.port)` in Lua 5.4?', opts: ['Compile error on CFG.port', 'Prints **`443`**! `<const>` forbids reassigning `CFG = ...`, NOT mutating keys inside the referenced table!', 'SyntaxError', 'Prints 80'], ans: 1, exp: 'Same behavior as JS `const` and Dart `final`—pair with `__newindex` proxy to freeze contents!' },
            { q: 'Why do `local` variables in Lua run noticeably faster than non-local variables inside loops?', opts: ['No GC', '`local`s live directly in numbered VM stack **registers**, skipping `_ENV` hash table string lookups!', 'Stored as ints only', 'JIT disables globals'], ans: 1, exp: 'Faster, safer, and cleaner all at once.' },
            { q: 'Inside `local x = 10; local x = x + 5`, why doesn’t the `x` on the right read uninitialized `nil`?', opts: ['Evaluates RHS first!', 'Lua evaluates the entire right-hand side (`10 + 5`) BEFORE introducing the new shadowing `local x` cleanly into scope!', 'Random', 'Throws error'], ans: 1, exp: 'Safe and idiomatic (`local x = tonumber(x) or 0`).' },
            { q: 'Wait—in Lua, what special global variable holds the global environment table inside a standard chunk?', opts: ['window', '`_G` (and lexical upvalue `_ENV` in Lua 5.2+!)', 'global', 'root'], ans: 1, exp: 'Modifying `_ENV` inside a function/file scopes what "globals" code inside that block sees!' },
            { q: 'What happens if you accidentally leave out `local` on a loop variable `i` inside `while` vs numeric `for i = 1, 5 do`?', opts: ['Both leak global', 'Numeric `for i = 1, 5 do` ALWAYS makes `i` implicitly `local` automatically; `i = 1; while i <= 5` leaks global unless declared `local i = 1`!', 'Both are local', 'While fails'], ans: 1, exp: 'Explicit `local` everywhere keeps `luacheck` 100% happy.' }
          ]
        },
        {
          id: 'lua-conditionals-guards',
          title: 'Conditionals (`if`/`elseif`/`else`) & Clean Multi-Clause Guard Idioms',
          chapterTitle: 'Chapter 1: Lua 5.4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['elseif one-word syntax + required then / end!', 'Precedence: not > and > or cleanly', 'Why flat guard returns eliminate nested pyramid hell', 'No built-in switch statement (table lookup vs elseif chain)'],
          shortSummary: 'Structure clean, shallow conditionals using Lua’s `if ... elseif ... else ... end`, respect `not > and > or` precedence, and replace long `elseif` chains with lookup tables.',
          whyImportant: 'Two quick Lua syntax checks: **`elseif` is ONE word** (with **`then`** after EVERY `if` and `elseif`!), and Lua intentionally has **no `switch` statement**—use **`if/elseif`** for ranges or **table dispatch `{ a = fnA }`** for exact key matching!',
          realWorldUse: 'Clean flat parameter guards, HTTP router dispatchers, and range tier classifiers.',
          explanation: [
            '**Exact Syntax**: every branch needs **`then`** (`if a > 0 then ... elseif a == 0 then ... else ... end`) and logical ops use English words **`and`**, **`or`**, **`not`**!',
            '**Operator Precedence**: `not` binds tightest, then `and`, then `or` (parenthesize complex combinations cleanly for readability!).'
          ],
          howItWorks: 'Replacing 8-branch `if cmd == "a" ... elseif cmd == "b"` with `local HANDLERS = { a = fnA, b = fnB }` runs in `O(1)` hash speed.',
          syntax: 'if score >= 90 then return "A"\nelseif score >= 75 then return "B"\nelse return "C" end',
          keyRules: ['Spell `elseif` as one word and remember `then` after both `if` and `elseif`.', 'Replace >3 string-equality `elseif` branches cleanly with an `O(1)` lookup table.', 'Put early guard returns first (`if bad then return ... end`) keeping nesting shallow.'],
          commonMistakes: ['Writing `else if` leaving an extra nested `if` needing TWO `end`s cleanly (`elseif` closes cleanly with ONE `end`!).', 'Forgetting `then` after `if` or `elseif`!'],
          terminology: [{ term: 'elseif vs else if', definition: 'Single-word `elseif` keeps one `end`; `else if` opens a nested inner block requiring a second closing `end`!' }],
          code: 'local function tier(n)\n  if n >= 90 then return "A"\n  elseif n >= 75 then return "B"\n  else return "F" end\nend\nprint(tier(95) .. tier(80) .. tier(40))',
          expectedOutput: 'ABF',
          lineByLine: [{ line: 'elseif n >= 75 then return "B"', explanation: 'Flat `elseif` chain shares a single closing `end` cleanly.' }],
          exercise: {
            title: 'Multi-Clause HTTP Status Classifier',
            question: 'Write `local function status_tag(code)` returning `"OK"` if `code >= 200 and code < 300`, `"CLIENT"` if `code >= 400 and code < 500`, `"SERVER"` if `code >= 500`, else `"OTHER"`. Print `status_tag(201) .. " " .. status_tag(404) .. " " .. status_tag(503)` -> `"OK CLIENT SERVER"`.',
            requirements: ['Use if / elseif / else cleanly without nested ifs'],
            starterCode: 'local function status_tag(code)\n  -- Classify 2xx, 4xx, 5xx, OTHER cleanly\n  return "OTHER"\nend\nprint(status_tag(201) .. " " .. status_tag(404) .. " " .. status_tag(503))',
            hint: 'if code >= 200 and code < 300 then return "OK"\nelseif code >= 400 and code < 500 then return "CLIENT"\nelseif code >= 500 then return "SERVER"\nelse return "OTHER" end',
            testCases: [{ input: '(none)', expectedOutput: 'OK CLIENT SERVER' }],
            solutionCode: 'local function status_tag(code)\n  if code >= 200 and code < 300 then return "OK"\n  elseif code >= 400 and code < 500 then return "CLIENT"\n  elseif code >= 500 then return "SERVER"\n  else return "OTHER" end\nend\nprint(status_tag(201) .. " " .. status_tag(404) .. " " .. status_tag(503))',
            solutionExplanation: 'Clean flat `elseif` arms require only one `end` and zero fallthrough `break` noise.'
          },
          mcqs: [
            { q: 'Why does `if a then x() else if b then y() end` fail to compile cleanly in Lua unless TWO `end`s close it?', opts: ['No else allowed', '`else if` starts a separate nested `if` inside `else`—always write single-word **`elseif b then`**!', 'Must use brackets', 'Missing return'], ans: 1, exp: 'Single-word `elseif` chains keep closing `end` balanced cleanly.' },
            { q: 'Which binds tighter in Lua precedence: `a or b and c`?', opts: ['Left-to-right (a or b) and c', '`and` binds tighter (`a or (b and c)`), just like Python/C `||` vs `&&`!', 'or tighter', 'SyntaxError'], ans: 1, exp: 'Parenthesize non-trivial `and`/`or` expressions anyway for effortless human reading.' },
            { q: 'Does standard Lua include a built-in `switch` / `case` statement?', opts: ['Yes, switch(x)', 'No! Lua intentionally uses `if/elseif` for ranges and O(1) table maps `{ key = fn }` for dispatch!', 'Only in 5.4', 'Only LuaJIT'], ans: 1, exp: 'Hash-table dispatch is both shorter and O(1)!' },
            { q: 'How do you negate a boolean condition cleanly in Lua (`not empty`)?', opts: ['!empty', '`not empty` (`!` is not an operator in Lua!)', '~empty', 'empty == false only'], ans: 1, exp: '`not x` returns strict boolean (`not 0 == false`, `not nil == true`).' },
            { q: 'Wait—check what `not 0` evaluates in Lua cleanly!', opts: ['true', '`false`! Because `0` is TRUTHY in Lua (`not` truthy = `false`)!', '0', 'Throws error'], ans: 1, exp: '`not (x == 0)` tests numeric zero accurately.' }
          ]
        },
        {
          id: 'lua-sets-queues-collections',
          title: 'Collection Algorithms: `Set` Tables, `O(1)` Two-Pointer FIFO Queue & Sorting Ties',
          chapterTitle: 'Chapter 2: Tables, Closures & Metatables',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['O(1) Set representation (`set[val] = true`) vs slow O(n) linear scan!', 'Fast O(1) Ring/Index FIFO Queue (head/tail index pointers instead of O(n) table.remove(q, 1)!!)', 'Multi-key table.sort with strict < weak ordering', 'Sparse-free compaction patterns'],
          shortSummary: 'Build fast **`O(1)` Sets (`set[val] = true`)** and **`O(1)` FIFO Queues** using dual `head`/`tail` integer cursors instead of `O(n)` `table.remove(q, 1)` shifts!',
          whyImportant: 'Calling **`table.remove(q, 1)`** inside a 50,000-element BFS queue shifts EVERY remaining item (**O(n^2) freeze!**)—a tiny 5-line `{ first = 1, last = 0 }` Lua Queue from *Programming in Lua* runs **`push`/`pop_left` in true `O(1)`**!!',
          realWorldUse: 'BFS pathfinding in Love2D/Roblox games, O(1) allowlist/denylist `Set` lookup tables, and sorted leaderboards.',
          explanation: [
            '**Sets**: store `local allowed = { go = true, lua = true }` or loop `set[item] = true`; membership tests run `O(1)` (`if allowed[x] then ...`)!',
            '**O(1) Two-Pointer FIFO Queue**: track `first = 1, last = 0`. Push right increments `last = last + 1; q[last] = v`; Pop left reads `v = q[first]; q[first] = nil; first = first + 1` (remembering to unlink `nil` so GC frees popped items cleanly!).'
          ],
          howItWorks: 'Notice checking `if first > last then return nil end` empties the queue cleanly (resetting `first = 1, last = 0` when drained keeps indices small too!).',
          syntax: 'q.last = q.last + 1; q[q.last] = val\nlocal v = q[q.first]; q[q.first] = nil; q.first = q.first + 1',
          keyRules: ['ALWAYS write `set[k] = true` hash Sets for repeated membership lookups instead of scanning arrays.', 'Use explicit `first`/`last` index pointers for high-throughput FIFO Queues (NEVER `table.remove(q, 1)` in loops!).', 'Always clear popped slots `q[first] = nil` cleanly so popped objects don’t stay pinned in memory!'],
          commonMistakes: ['Writing `table.remove(queue, 1)` inside BFS/work queues (`O(n)` shift every pop!).', 'Forgetting `q[first] = nil` when popping from custom index-cursor queues leaking huge popped tables forever!'],
          terminology: [{ term: 'Lua Dual-Cursor Deque', definition: 'Idiomatic Roberto Ierusalimschy queue storing `first`/`last` indices cleanly in 1 table for true O(1) push/pop without `table.remove` shifts.' }],
          code: 'local function new_q() return { first = 1, last = 0 } end\nlocal function push(q, v) q.last = q.last + 1; q[q.last] = v end\nlocal function pop(q)\n  if q.first > q.last then return nil end\n  local v = q[q.first]; q[q.first] = nil; q.first = q.first + 1\n  return v\nend\nlocal q = new_q(); push(q, "a"); push(q, "b"); pop(q); push(q, "c")\nprint(pop(q) .. "," .. pop(q))',
          expectedOutput: 'b,c',
          lineByLine: [{ line: 'local v = q[q.first]; q[q.first] = nil; q.first = q.first + 1', explanation: 'True O(1) dequeue that immediately drops slot reference for garbage collection cleanly!' }],
          exercise: {
            title: 'Multi-Key Strict-Weak Sort & O(1) Set Filter',
            question: 'Write `local allow = { pro = true, vip = true }`, filter `{ { n="z", p=10, r="pro" }, { n="a", p=20, r="vip" }, { n="bad", p=99, r="free" }, { n="b", p=20, r="pro" } }` keeping ONLY `allow[x.r]` entries, sort descending by `p` then ascending by `n` (`if a.p ~= b.p then return a.p > b.p end return a.n < b.n`), and print names CSV -> `"a,b,z"`.',
            requirements: ['Use O(1) Set lookup allow[x.r] and strict-weak table.sort comparator'],
            starterCode: 'local allow = { pro = true, vip = true }\nlocal rows = {\n  { n = "z", p = 10, r = "pro" },\n  { n = "a", p = 20, r = "vip" },\n  { n = "bad", p = 99, r = "free" },\n  { n = "b", p = 20, r = "pro" },\n}\n-- Filter by allow[r.r], sort (-p, +n), print comma-separated names\n',
            hint: 'local kept = {}\nfor _, x in ipairs(rows) do if allow[x.r] then kept[#kept + 1] = x end end\ntable.sort(kept, function(a, b) if a.p ~= b.p then return a.p > b.p end return a.n < b.n end)\nlocal names = {}\nfor _, x in ipairs(kept) do names[#names + 1] = x.n end\nprint(table.concat(names, ","))',
            testCases: [{ input: '(none)', expectedOutput: 'a,b,z' }],
            solutionCode: 'local allow = { pro = true, vip = true }\nlocal rows = {\n  { n = "z", p = 10, r = "pro" },\n  { n = "a", p = 20, r = "vip" },\n  { n = "bad", p = 99, r = "free" },\n  { n = "b", p = 20, r = "pro" },\n}\nlocal kept = {}\nfor _, x in ipairs(rows) do if allow[x.r] then kept[#kept + 1] = x end end\ntable.sort(kept, function(a, b)\n  if a.p ~= b.p then return a.p > b.p end\n  return a.n < b.n\nend)\nlocal names = {}\nfor _, x in ipairs(kept) do names[#names + 1] = x.n end\nprint(table.concat(names, ","))',
            solutionExplanation: 'Combines O(1) hash filtering with crash-free strict-weak tie-break sorting!'
          },
          mcqs: [
            { q: 'Why does `while #q > 0 do local x = table.remove(q, 1) ... end` stall on 50,000 BFS queue items in Lua?', opts: ['GC pauses', '`table.remove(q, 1)` shifts every remaining element `2..#q` down by one slot (`O(n)` per pop = `O(n^2)` total)! Use dual `first`/`last` cursors!', 'Lua forbids remove(1)', 'Allocates tables'], ans: 1, exp: 'Dual cursors cut BFS queue ops from `O(n^2)` straight to `O(n)`!' },
            { q: 'Inside `pop(q)`, why write `q[q.first] = nil` right after copying `local v = q[q.first]`?', opts: ['Required for ipairs', 'Unlinks the popped object so Lua’s Garbage Collector frees popped memory instead of pinning all historical items inside `q` forever!', 'Resets first to 1', 'Prevents nil holes'], ans: 1, exp: 'Leaving dead slots pinned causes subtle unbounded memory retention cleanly avoided by `= nil`.' },
            { q: 'What guarantees `table.sort(rows, cmp)` NEVER throws `"invalid order function for sorting"` on equal elements (`a.p == b.p`)?', opts: ['Returning true on equal', 'Strict weak ordering: `cmp(a, a)` MUST return **`false`** (use `a.n < b.n`, NEVER `<=`)!', 'Returning 0', 'Returning nil'], ans: 1, exp: 'Quicksort cleanly crashes loudly on non-irreflexive `<=`/`>=` comparators in Lua.' },
            { q: 'Notice converting a string array `{"a", "b"}` into an O(1) lookup Set `{ a = true, b = true }`: what edge value fails `set[k]` if someone wrote `set[k] = i`? Wait: nothing! What fails if someone wrote `set[k] = false`?', opts: ['No issue', '`if set[k]` would treat `false` as absent! Store `true` cleanly for ALL Set memberships!', 'Sets require numbers', 'Breaks pairs'], ans: 1, exp: '`set[item] = true` makes `if set[x]` clean, idiomatic, and O(1).' },
            { q: 'Wait—if `q.first` and `q.last` are used for years on a permanent daemon queue without resetting when empty, what happens cleanly when `q.first > q.last`?', opts: ['Crashes at 100k', 'If you add `if q.first > q.last then q.first, q.last = 1, 0 end`, empty queues neatly reset back to `1, 0` cleanly keeping indices bounded!', 'Loops backwards', 'Overflow at 2^31'], ans: 1, exp: '64-bit Lua ints take millennia to overflow, yet resetting cleanly when empty keeps debugging clean too!' }
          ]
        },
        {
          id: 'lua-prototype-inheritance',
          title: 'Prototype Inheritance Chains (`setmetatable(Sub, Base)`) & Weak Tables (`__mode`)',
          chapterTitle: 'Chapter 2: Tables, Closures & Metatables',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Multi-level prototype chains via setmetatable(Child, Parent)', 'Invoking super methods cleanly via Parent.fn(self, ...)', 'Weak Tables __mode = "k" / "v" / "kv" preventing cache leaks!', 'Encapsulation via local privacy / closure objects'],
          shortSummary: 'Build multi-tier Lua prototype hierarchies (`setmetatable(Child, Parent)`), invoke parent methods cleanly, and build memory-safe object caches using **`__mode` Weak Tables**.',
          whyImportant: 'Notice Lua includes built-in **Weak Tables** (`setmetatable({}, { __mode = "k" })`) right in core—equivalent to Java `WeakHashMap` / PHP `WeakMap`, freeing cached entries automatically once caller keys get garbage collected!!',
          realWorldUse: 'Memory-safe AST/sprite memoization caches (`__mode = "kv"`), clean OOP entity subclasses in games, and closure encapsulation.',
          explanation: [
            '**Inheritance**: `setmetatable(Sub, { __index = Base })` (or since `Base.__index = Base`, directly **`setmetatable(Sub, Base)`**!), and call parent methods explicitly with `Base.init(self, ...)`!',
            '**Weak Tables (`__mode`)**: `{ __mode = "k" }` holds weak keys (like Python `WeakKeyDictionary`), `"v"` holds weak values (resource caches!), and `"kv"` drops entries if EITHER key or value is unreferenced elsewhere!'
          ],
          howItWorks: 'Keep inheritance shallow (<= 1 level); for deep decoupling, prefer composition or clean module mixins.',
          syntax: 'local Sub = {}; Sub.__index = Sub; setmetatable(Sub, Base)\nlocal cache = setmetatable({}, { __mode = "kv" })',
          keyRules: ['Keep inheritance shallow (`Base -> Sub`); favor composition cleanly when behaviors diverge.', 'Pass `self` explicitly (`Base.save(self)`) when calling parent class methods inside subclasses.', 'Always use weak metatables (`__mode = "k"` / `"v"`) on long-lived object-keyed caches preventing GC retention leaks.'],
          commonMistakes: ['Writing `Base:method()` inside a Subclass override instead of `Base.method(self)` (colon passes `Base` itself as `self` instead of the subclass instance!!).'],
          terminology: [{ term: 'Weak Table (__mode)', definition: 'Metatable mode `"k"`, `"v"`, or `"kv"` letting Lua’s GC reclaim cached entries whose keys or values have no strong references.' }],
          code: 'local Base = {}; Base.__index = Base\nfunction Base.new(n) return setmetatable({ n = n }, Base) end\nfunction Base:tag() return "B:" .. self.n end\nlocal Sub = {}; Sub.__index = Sub; setmetatable(Sub, Base)\nfunction Sub.new(n) return setmetatable({ n = n }, Sub) end\nfunction Sub:tag() return "S[" .. Base.tag(self) .. "]" end\nprint(Sub.new("ok"):tag())',
          expectedOutput: 'S[B:ok]',
          lineByLine: [{ line: 'Base.tag(self)', explanation: 'Calls parent `Base` method explicitly passing subclass `self` cleanly (`:` would wrongly pass `Base`)!' }],
          exercise: {
            title: 'Subclass Override Calling Parent + Weak Cache',
            question: 'Create `Base` with `greet()` returning `"Hi " .. self.n` and `Sub` (`setmetatable(Sub, Base)`) overriding `greet()` returning `Base.greet(self) .. "!"`. Print `Sub.new("Lua"):greet()` -> `"Hi Lua!"`.',
            requirements: ['Inherit Base via setmetatable(Sub, Base) and invoke Base.greet(self) explicitly'],
            starterCode: 'local Base = {}; Base.__index = Base\nfunction Base.new(n) return setmetatable({ n = n }, Base) end\nfunction Base:greet() return "Hi " .. self.n end\nlocal Sub = {}; Sub.__index = Sub; setmetatable(Sub, Base)\nfunction Sub.new(n) return setmetatable({ n = n }, Sub) end\n-- Override Sub:greet() delegating to Base.greet(self)\nprint(Sub.new("Lua"):greet())',
            hint: 'function Sub:greet() return Base.greet(self) .. "!" end',
            testCases: [{ input: '(none)', expectedOutput: 'Hi Lua!' }],
            solutionCode: 'local Base = {}; Base.__index = Base\nfunction Base.new(n) return setmetatable({ n = n }, Base) end\nfunction Base:greet() return "Hi " .. self.n end\nlocal Sub = {}; Sub.__index = Sub; setmetatable(Sub, Base)\nfunction Sub.new(n) return setmetatable({ n = n }, Sub) end\nfunction Sub:greet() return Base.greet(self) .. "!" end\nprint(Sub.new("Lua"):greet())',
            solutionExplanation: 'Dot-calling `Base.greet(self)` binds `self` cleanly to the subclass instance inside parent code.'
          },
          mcqs: [
            { q: 'Inside subclass override `function Sub:save()`, why MUST super call use `Base.save(self)` instead of `Base:save()`?', opts: ['SyntaxError', '`Base:save()` passes **`Base` class** as `self` instead of your object instance—use `Base.save(self)` cleanly!', 'Calls infinitely', 'Slower lookup'], ans: 1, exp: 'Remember `:` always passes the expression to its LEFT as `self`!' },
            { q: 'What metatable setting builds a cache whose entries vanish automatically once an external object key gets garbage-collected?', opts: ['{ __gc = true }', '`{ __mode = "k" }` (weak keys—or `"v"` for weak values, `"kv"` for both!)', '{ __weak = true }', '{ __cache = "weak" }'], ans: 1, exp: 'Note primitive numbers/strings/booleans as weak keys stay strong unless values are objects; object/table/closure keys collect automatically!' },
            { q: 'Wait—in `local s = Sub.new("x"); print(s:baseOnlyMethod())`, how many `__index` lookups walk from `s` -> `Sub` -> `Base`?', opts: ['Throws NilError', 'Walks `getmetatable(s).__index` (`Sub`) -> `getmetatable(Sub).__index` (`Base`) cleanly finding `baseOnlyMethod`!', 'Copies Base methods into Sub', 'Calls __newindex'], ans: 1, exp: 'Arbitrary prototype chains share functions without copying!' },
            { q: 'Which Lua pattern gives **100% unbreakable private fields** even against callers doing `obj._secret`?', opts: ['local fields', '**Closure-based objects**: store private state in `local secret` inside `new()` returning a public methods table (`getmetatable`/`__index` bypass impossible)!', '_prefix convention', 'setmetatable(nil)'], ans: 1, exp: 'Closure objects trade slight per-instance allocation for strict un-peekable privacy cleanly.' },
            { q: 'Why keep Lua inheritance shallow (`<= 1` level) vs composing small helper tables cleanly?', opts: ['VM stack depth limit', 'Each `__index` hop adds hash lookup overhead in hot paths AND flat composition stays far simpler to reason about!', 'Only 1 metatable allowed', 'Lua 5.4 deprecates it'], ans: 1, exp: 'Composition beats deep OOP hierarchies in dynamic languages consistently.' }
          ]
        },
        {
          id: 'lua-varargs-select-unpack',
          title: 'Functional Combinators: `select`, `table.unpack`, Custom Reducers & Curried Builders',
          chapterTitle: 'Chapter 2: Tables, Closures & Metatables',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Zero-allocation select("#", ...) and select(i, ...) indexing', 'table.unpack(arr, start, finish) vs 5.1 global unpack!', 'Implementing concise map / filter / reduce helpers locally', 'Multi-return adjustments in parentheses (...)'],
          shortSummary: 'Build functional `map`/`filter`/`reduce` combinators locally in Lua, unpack arrays cleanly via `table.unpack`, and iterate varargs with zero table allocations via `select`.',
          whyImportant: 'Since Lua ships a tiny minimal stdlib (no built-in `table.map`), writing 4-line local `map`/`filter`/`reduce` AND knowing **`select("#", ...)`** (zero-allocation vararg counting!) & **`table.unpack`** (Lua 5.2+ move from global `unpack`) makes Lua code expressive!',
          realWorldUse: 'Functional data transforms, wrapper decorators forwarding multi-returns cleanly (`local function wrap(...) return fn(...) end`), and fast varargs.',
          explanation: [
            '**Zero-Allocation `select`**: `select("#", ...)` returns exact count of varargs (preserving `nil`s!); `select(i, ...)` slices starting at arg `i` without building any `{}` array!',
            '**`table.unpack(list, 1, n)`**: remember Lua 5.1 called global `unpack()`, whereas Lua 5.2+/5.4 moved it to **`table.unpack()`** (`table.unpack(t, 1, t.n)` safely preserves nil holes!!).'
          ],
          howItWorks: '`return f(...)` preserves ALL multiple return values cleanly from inner calls.',
          syntax: 'local function sum_args(...)\n  local s = 0; for i = 1, select("#", ...) do s = s + (select(i, ...) or 0) end\n  return s\nend',
          keyRules: ['Use `table.unpack(t, 1, t.n)` paired with `table.pack(...)` when wrapping calls containing `nil` arguments.', 'Keep local functional helpers (`map`, `filter`, `reduce`) simple, flat, and file-scoped rather than modifying global `table`.', 'Use `select("#", ...)` for exact vararg counts without allocating `{}` tables.'],
          commonMistakes: ['Calling global `unpack(t)` in Lua 5.4 (`attempt to call a nil value (global \'unpack\')`—moved cleanly into `table.unpack` since Lua 5.2!!).'],
          terminology: [
            { term: 'select("#", ...) vs select(k, ...)', definition: '`select("#", ...)` returns exact vararg count; `select(k, ...)` returns args from position `k` onward with zero heap allocation.' }
          ],
          code: 'local function map_t(xs, f)\n  local out = {}\n  for i = 1, #xs do out[i] = f(xs[i]) end\n  return out\nend\nlocal a, b, c = table.unpack(map_t({ 2, 3, 4 }, function(n) return n * 10 end))\nprint(a .. "," .. b .. "," .. c)',
          expectedOutput: '20,30,40',
          lineByLine: [{ line: 'table.unpack(map_t(...))', explanation: 'Uses Lua 5.4 standard `table.unpack` expanding sequence cleanly into multiple variables!' }],
          exercise: {
            title: 'Zero-Table `select` Sum + `table.pack`/`unpack` Forwarder',
            question: 'Write `local function fold_sum(...)` iterating `1, select("#", ...)` summing `(select(i, ...) or 0)` so `fold_sum(10, nil, 5, 15)` safely returns `30` without `nil` math crashes! Print `fold_sum(10, nil, 5, 15)`.',
            requirements: ['Use select("#", ...) and select(i, ...) cleanly handling nil args'],
            starterCode: 'local function fold_sum(...)\n  local s = 0\n  -- Loop i = 1, select("#", ...) adding (select(i, ...) or 0)\n  return s\nend\nprint(fold_sum(10, nil, 5, 15))',
            hint: 'for i = 1, select("#", ...) do s = s + (select(i, ...) or 0) end',
            testCases: [{ input: '(none)', expectedOutput: '30' }],
            solutionCode: 'local function fold_sum(...)\n  local s = 0\n  for i = 1, select("#", ...) do\n    s = s + (select(i, ...) or 0)\n  end\n  return s\nend\nprint(fold_sum(10, nil, 5, 15))',
            solutionExplanation: 'Remember assigning `local v = select(i, ...)` trims multi-returns from `select` straight down to element `i` cleanly!'
          },
          mcqs: [
            { q: 'Why does calling global `unpack(xs)` work in Roblox/LuaJIT (5.1) yet crash cleanly with `"attempt to call a nil value"` in PUC Lua 5.4?', opts: ['Deleted entirely', 'Moved cleanly into **`table.unpack(xs)`** starting in Lua 5.2!', 'Renamed to spread', 'Needs math lib'], ans: 1, exp: 'Portable polyfill when supporting 5.1 + 5.4: `local unpack = table.unpack or unpack`!' },
            { q: 'Notice `local v = (select(2, "a", "b", "c"))`: what does bare `select(2, "a", "b", "c")` return BEFORE assigning `local v`?', opts: ['Only "b"', 'Returns **BOTH `"b", "c"`** (the tail slice starting at arg 2!), trimmed to `"b"` solely by single-LHS assignment!', 'Table {"b","c"}', 'Count 2'], ans: 1, exp: 'Crucial `select(k, ...)` fact—don’t write `sum = sum + select(i, ...)`? Wait: `+` takes 1 operand cleanly so `select(i, ...)` trims to element `i` inside math!' },
            { q: 'Why pair `local args = table.pack(...); ... return table.unpack(args, 1, args.n)` inside async coroutine/delay wrappers?', opts: ['Faster sorting', 'Preserves interior/trailing `nil` arguments accurately cleanly using `args.n`!', 'Avoids global _G', 'Required by Lua 5.4'], ans: 1, exp: '`table.unpack(args)` WITHOUT `, 1, args.n` stops early on any `nil` hole!' },
            { q: 'Wait—notice `local function wrap(fn) return function(...) return fn(...) end end`: does `return fn(...)` trigger Proper Tail Call?', opts: ['No, varargs block PTC', 'YES! `return fn(...)` IS an unadorned tail call (`OP_TAILCALL`), reusing frame zero-stack cleanly!', 'Only 1 arg', 'Coroutines only'], ans: 1, exp: 'Tail forwarding decorators work smoothly even with varargs cleanly!' },
            { q: 'What happens if `table.unpack(big_array)` runs on a 20,000-element Lua array?', opts: ['Fast always', 'Hits `C stack overflow / too many results to unpack` (`~8000` VM stack ceiling)! Iterate large arrays directly with `for`/`ipairs`!', 'Converts to string', 'Reverses array'], ans: 1, exp: 'Reserve `table.unpack` strictly for small bounded tuples/args cleanly!' }
          ]
        },
        {
          id: 'lua-clean-architecture-patterns',
          title: 'Clean Architecture in Lua: State/Action Modules, Validation & Graceful Errors',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Module-level M.new(deps) over static module singletons', 'Nil + descriptive error tuple convention (return nil, "invalid_email")', 'Self-validating constructors checking invariants upfront', 'Separating game/HTTP IO from domain modules'],
          shortSummary: 'Architect scalable Lua projects with constructor factories `M.new(deps)`, idiomatic `(result, err)` tuple returns for domain rejections, and clean I/O decoupling.',
          whyImportant: 'Returning clean `(value, err)` multi-returns (never mixing thrown `error()` on routine validation!) lets callers write `local u, err = User.parse(raw); if not u then ... end` idiomatically!',
          realWorldUse: 'Clean OpenResty Nginx modules (`resty.*` style `res, err`), Neovim plugins, and modular Love2D game architectures.',
          explanation: [
            '**Idiomatic `res, err`**: return `(parsed_obj, nil)` on success and `(nil, "reason_code")` on expected domain failures—matching `io.open` and all OpenResty `resty.*` libraries!',
            '**`M.new(deps)` Factories**: avoid storing shared state directly on `M` itself when scaling beyond trivial scripts—instantiate clean per-instance objects via `M.new({ clock = ... })`!'
          ],
          howItWorks: 'Always validate invariants once inside `Email.parse(raw)` constructors returning `(nil, "bad_email")` early before downstream logic touches the value.',
          syntax: 'local function parse_email(s)\n  if type(s) ~= "string" or not s:find("@", 1, true) then return nil, "bad_email" end\n  return { val = s:lower() }, nil\nend',
          keyRules: ['Follow Lua’s standard `(value, err)` tuple convention for recoverable domain errors.', 'Keep module tables `M` stateless factories (`M.new(opts)`) for concurrent safety.', 'Validate domain invariants at construction rather than scattering duplicate checks downstream.'],
          commonMistakes: ['Returning ONLY `nil` without a descriptive second error string (`return nil` vs `return nil, "invalid_port"`) forcing callers to guess what failed!'],
          terminology: [{ term: 'Lua (res, err) Convention', definition: 'Returning `(value, nil)` on success and `(nil, err_reason)` on expected failure across stdlib and ecosystem APIs.' }],
          code: 'local function make_email(raw)\n  if type(raw) ~= "string" then return nil, "not_str" end\n  local s = (raw:gsub("^%s+", ""):gsub("%s+$", ""):lower())\n  if not s:find("@", 1, true) then return nil, "bad_email" end\n  return { val = s }, nil\nend\nlocal a = make_email("  Ada@Dev.IO ")\nlocal _, e = make_email("nope")\nprint(a.val .. " | " .. e)',
          expectedOutput: 'ada@dev.io | bad_email',
          lineByLine: [{ line: 'local _, e = make_email("nope")', explanation: 'Standard `(nil, "bad_email")` contract integrates cleanly with `assert(make_email(...))` too!' }],
          exercise: {
            title: 'Validated Constructor `(obj, err)` Contract',
            question: 'Write `local function make_cents(n)` checking `type(n) == "number" and n > 0`: return `{ v = n }, nil` else `nil, "must_be_pos"`. Test `make_cents(250)` and `make_cents(0)` printing `"250c | must_be_pos"`.',
            requirements: ['Return (table, nil) on success and (nil, "must_be_pos") on invalid input'],
            starterCode: 'local function make_cents(n)\n  -- Return { v = n }, nil if number > 0 else nil, "must_be_pos"\n  return nil, "must_be_pos"\nend\nlocal c = assert(make_cents(250))\nlocal _, err = make_cents(0)\nprint(c.v .. "c | " .. err)',
            hint: 'if type(n) == "number" and n > 0 then return { v = n }, nil end\nreturn nil, "must_be_pos"',
            testCases: [{ input: '(none)', expectedOutput: '250c | must_be_pos' }],
            solutionCode: 'local function make_cents(n)\n  if type(n) == "number" and n > 0 then return { v = n }, nil end\n  return nil, "must_be_pos"\nend\nlocal c = assert(make_cents(250))\nlocal _, err = make_cents(0)\nprint(c.v .. "c | " .. err)',
            solutionExplanation: 'Notice how built-in `assert(make_cents(250))` automatically works seamlessly with `(val, err)` functions!'
          },
          mcqs: [
            { q: 'Why does returning `return nil, "bad_input"` pair SO seamlessly with Lua’s built-in `assert(fn())`?!', opts: ['Special pcall rule', 'When `fn()` fails returning `(nil, "bad_input")`, `assert` passes `"bad_input"` automatically as the failure message AND returns `val` on success!', 'Skips GC', 'Faster multi-return'], ans: 1, exp: 'Every `io.*` and OpenResty `resty.*` library follows `(res, err)` for this exact reason!' },
            { q: 'Notice `assert(fn())` cleanly when `fn()` fails returning `false, "denied"`: does `assert` ALSO raise `"denied"` on `false`?', opts: ['Only nil', 'Yes! `assert` fails whenever the FIRST argument is `nil` OR `false`, forwarding the 2nd argument `"denied"` as error text!', 'Ignored on false', 'Needs pcall'], ans: 1, exp: 'Works cleanly for both `nil, err` and `false, err`!' },
            { q: 'Why keep module tables `local M = {}` stateless factories (`M.new()`) instead of putting state directly onto `M._cache`?', opts: ['No self arg', 'Prevents independent tests and concurrent Nginx/game contexts from bleeding stale shared module state!', 'Faster require', 'Required by Lua 5.4'], ans: 1, exp: 'Stateful module globals make isolated testing brittle.' },
            { q: 'How do you handle a legitimate `false` return vs failure cleanly if a function follows `(ok, val_or_err)`?', opts: ['Can’t represent false', 'Return **`(true, val)`** on success and **`(false, err)`** (or check `if err ~= nil`)!', 'Use table always', 'Use 0'], ans: 1, exp: 'Matches `pcall` cleanly when boolean `false` is a valid payload.' },
            { q: 'What lightweight convention checks unused second return values clearly cleanly for `luacheck`?', opts: ['var unused', '`local _, err = ...` (`_` tells readers and `luacheck` the first result is intentionally discarded)!', 'drop 1', 'select(2, ...)'], ans: 1, exp: 'Underscore `_` is universal Lua clarity.' }
          ]
        },
        {
          id: 'lua-string-buffer-patterns',
          title: 'Multi-Pattern Text Scanning (`gmatch`, Balanced Captures `%b()`, `gsub` Callbacks)',
          chapterTitle: 'Chapter 4: Ecosystem & Production Lua',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Balanced delimiter pattern %b() and %b{} (nested parens without full AST!)', 'Function callback inside s:gsub(pat, fn) templating!', 'Frontier pattern %f[%a] (word boundary without Perl \\b!)', 'Combining gmatch + capture groups cleanly'],
          shortSummary: 'Unlock Lua’s secret Pattern superpowers: **`%b()`** matching nested balanced parentheses, **`%f[set]`** zero-width frontier word boundaries, and callback **`gsub`** interpolation.',
          whyImportant: 'Two killer standard Lua features invisible to beginners: **`%b()`** matches **arbitrarily nested balanced parentheses `(a (b) c)`** in 4 characters, and **`%f[%w]`** gives whole-word boundaries cleanly (no `\\b` needed!!)!',
          realWorldUse: 'Safe `{{key}}` template expansion (`s:gsub("{{(%w+)}}", map)`), JSON/expression brace extraction (`%b{}`), and whole-word token matching (`%f[%a]`).',
          explanation: [
            '**Balanced `%bxy`**: `("%b()")` matches an opening `(` through its true matching nested closing `)`—even `foo(bar(1), 2)` matches `(bar(1), 2)` completely cleanly!',
            '**Callback / Table `gsub`**: `tpl:gsub("{{(%w+)}}", function(k) return ctx[k] or "" end)` interpolates templates safely in O(n) with zero `load`/`eval` code-injection risk!!'
          ],
          howItWorks: '**Frontier `%f[set]`** matches a zero-width boundary transitioning FROM outside `set` TO inside `set` (`%f[%a]lua%f[%A]` matches exact word `"lua"` without `"luajit"`!).',
          syntax: 'local block = ("fn(a(1), b)"):match("%b()")\nlocal txt = ("hi {{name}}"):gsub("{{(%w+)}}", { name = "Lua" })',
          keyRules: ['Use `%b()` / `%b{}` cleanly for matching nested paired delimiters in small parsers.', 'Use `tpl:gsub("{{(%w+)}}", ctx_table)` for zero-injection template formatting (never `load()` user templates!).', 'Use `%f[%w]...%f[%W]` for clean whole-word token boundaries without capturing extra edge spaces.'],
          commonMistakes: ['Writing `("%b")`: missing both open & close delimiters (`%b()` needs exact 2 chars: open + close)!'],
          terminology: [
            { term: 'Balanced Pattern %bxy', definition: 'Lua pattern item matching nested pairs starting with char `x` and balancing through its matching `y` (`%b()`, `%b{}`).' },
            { term: 'Frontier Pattern %f[set]', definition: 'Zero-width boundary matching transitions from non-`set` char into `set` char cleanly without consuming characters.' }
          ],
          code: 'local nest = ("call(a, (b + c), d)"):match("%b()")\nlocal tmpl = ("hi {{user}}!"):gsub("{{(%w+)}}", { user = "Ada" })\nprint(nest .. " | " .. tmpl)',
          expectedOutput: '(a, (b + c), d) | hi Ada!',
          lineByLine: [{ line: '("%b()")', explanation: 'Automatically tracks nesting depth matching outer `(...)` cleanly including inner `(b + c)`!' }],
          exercise: {
            title: 'Frontier Whole-Word Filter & Template Interpolator',
            question: 'Write `local function render(t, vars) return (t:gsub("{{([%w_]+)}}", function(k) return vars[k] or "" end)) end` and print `render("role={{r}},v={{v}}", { r = "pro" })` -> `"role=pro,v="`.',
            requirements: ['Use gsub callback safely defaulting missing keys to empty string ""'],
            starterCode: 'local function render(t, vars)\n  -- Replace {{key}} safely via gsub callback defaulting missing keys to ""\n  return ""\nend\nprint(render("role={{r}},v={{v}}", { r = "pro" }))',
            hint: 'return (t:gsub("{{([%w_]+)}}", function(k) return vars[k] or "" end))',
            testCases: [{ input: '(none)', expectedOutput: 'role=pro,v=' }],
            solutionCode: 'local function render(t, vars)\n  return (t:gsub("{{([%w_]+)}}", function(k) return vars[k] or "" end))\nend\nprint(render("role={{r}},v={{v}}", { r = "pro" }))',
            solutionExplanation: 'Template lookup cleanly ignores unknown placeholders instead of leaking `"{{v}}"` literals or executing code.'
          },
          mcqs: [
            { q: 'What does `("x={1,{2},3} y=4"):match("%b{}")` extract cleanly in Lua?', opts: ['{1,{2}', '`{1,{2},3}` (Lua’s `%b{}` balances arbitrary nested `{` and `}` automatically!)', 'SyntaxError', 'nil'], ans: 1, exp: 'Wait: `%b` works with ANY two characters (`%b[]`, `%b<>`, `%b""`)!' },
            { q: 'Why does `("hi {{user}}"):gsub("{{(%w+)}}", { user = "Ada" })` leave `"{{missing}}"` UNCHANGED whereas passing a `function(k) return map[k] or "" end` replaces it with `""`?', opts: ['Table crash', 'Table lookup `gsub` leaves unmatched keys (`nil`) literally in the string unless returned empty cleanly by a callback!', 'Loops forever', 'Drops spaces'], ans: 1, exp: 'Use callback whenever missing template placeholders should blank out cleanly (and note `false`/`nil` leaves match untouched too!).' },
            { q: 'How does Lua express a whole-word boundary matching `"go"` inside `"let go!"` without matching `"good"`?', opts: ['\\bgo\\b', '`"%f[%a]go%f[%A]"` (zero-width Frontier transitioning from non-letter into letter and out!)', '^go$', '(go)'], ans: 1, exp: '`%f[...]` gives exact zero-width boundaries without consuming surrounding spaces/punctuation!' },
            { q: 'Inside `s:gsub(pat, fn)`: what happens if `fn` returns a string containing `%` when passed directly vs what about replacement string `"a%1b"`?', opts: ['Both interpolate %1', 'When passing a **string** replacement (`s:gsub("x", user_str)`), literal `%1` in `user_str` causes `invalid capture index` crash unless escaped `user_str:gsub("%%", "%%%%")` or wrapped in a function `function() return user_str end`!', 'Both literal', 'Function throws'], ans: 1, exp: 'CRITICAL Lua security/bug tip: wrapping replacement in `function() return repl end` avoids `%` crash in `gsub` replacements!' },
            { q: 'CRITICAL CHECK ABOVE: why does `("hello X"):gsub("X", "100% done")` CRASH in Lua?!', opts: ['No % in X', '`gsub` interprets `% ` inside replacement strings (`"%1"` capture index -> `% d` = invalid capture index!)—ALWAYS write `("100%% done")` or return from a function!', 'Missing quotes', 'Works fine'], ans: 1, exp: 'Always escape `%` as `%%` in plain replacement strings or pass a function!' }
          ]
        },
        {
          id: 'lua-debugging-profiling',
          title: 'Debug Library (`debug.traceback`), `xpcall` & Hook Profiling',
          chapterTitle: 'Chapter 4: Debugging & Performance',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['xpcall(fn, debug.traceback) before unwinding', 'debug.getinfo function metadata', 'Sampling hooks (`debug.sethook`) & overhead', 'Sandboxed VM stripping of `debug`'],
          shortSummary: 'Capture full local stack frames cleanly before unwinding via **`xpcall(fn, debug.traceback)`**, inspect closures with `debug.getinfo`, and keep profiling hooks strictly out of production loops.',
          whyImportant: 'Once `pcall` fails, the inner call stack is already popped; passing `debug.traceback` to `xpcall` runs BEFORE unwinding so full line numbers and call frames survive!',
          realWorldUse: 'LuaJIT / Love2D crash reporters, Roblox/WoW frame-budget profilers, and Neovim plugin diagnostics.',
          explanation: [
            '**`xpcall` Before Unwind**: `xpcall(fn, handler)` invokes `handler(err)` directly inside the failing stack context before popping call frames, letting `debug.traceback(err, 2)` capture exact caller traces.',
            '**`debug` Discipline**: `debug.sethook` disables JIT traces and slows hot loops 10x+; always clear with `debug.sethook()` and never ship `debug.setlocal` in business logic.'
          ],
          howItWorks: '`debug.getinfo(fn, "nS")` queries VM prototype metadata (`.what == "Lua"` vs `"C"`) directly from closure headers.',
          syntax: 'local ok, err = xpcall(fn, debug.traceback)\nlocal info = debug.getinfo(1, "nSl")',
          keyRules: [
            'Call `debug.sethook()` with no arguments immediately after profiling finishes.',
            'Prefer `xpcall` over post-hoc error logging when deep stack traces matter.',
            'Expect hardened sandboxes to disable or omit the `debug` library.'
          ],
          commonMistakes: [
            'Leaving a line hook active inside hot loops, destroying LuaJIT performance.',
            'Expecting line metadata after stripping chunks cleanly with `luac -s`.'
          ],
          terminology: [
            { term: 'Pre-Unwind Handler', definition: 'Error callback passed to `xpcall` running while failing stack frames remain intact on the Lua stack.' }
          ],
          code: 'local function compute(n)\n  return n * 2\nend\n\nlocal info = debug.getinfo(compute, "nS")\nprint(info.what)\n\nlocal ok, msg = xpcall(function() error("boom", 2) end, function(e)\n  return "caught:" .. tostring(e)\nend)\nprint(ok, msg)',
          expectedOutput: 'Lua\nfalse\tcaught:boom',
          lineByLine: [
            { line: 'local info = debug.getinfo(compute, "nS")', explanation: 'Introspects closure metadata (`what` equals `"Lua"` vs `"C"`).' },
            { line: 'xpcall(function() error("boom", 2) end, handler)', explanation: 'Invokes message handler before stack unwind and returns `false`, formatted message.' }
          ],
          exercise: {
            title: 'Pre-Unwind `xpcall` Error Formatter',
            question: 'Call `xpcall(function() error("invalid", 0) end, function(e) return "caught:" .. e end)` and print both return values (`false\tcaught:invalid`).',
            requirements: ['Use `xpcall` with custom handler formatting `"caught:" .. e`'],
            starterCode: '-- Call xpcall and print ok, msg\n',
            hint: 'local ok, msg = xpcall(function() error("invalid", 0) end, function(e) return "caught:" .. e end)\nprint(ok, msg)',
            testCases: [{ input: '(none)', expectedOutput: 'false\tcaught:invalid' }],
            solutionCode: 'local ok, msg = xpcall(function() error("invalid", 0) end, function(e)\n  return "caught:" .. e\nend)\nprint(ok, msg)',
            solutionExplanation: 'Passing level `0` to `error` keeps the raw `"invalid"` string cleanly without source file/line prefixing.'
          },
          mcqs: [
            { q: 'Why pass `debug.traceback` to `xpcall` instead of calling it after `pcall` fails?', opts: ['Same result', '`xpcall` invokes the handler BEFORE the call stack unwinds so local frames and line numbers still exist', 'Faster loop', 'Only `xpcall` catches syntax errors'], ans: 1, exp: 'Once `pcall` returns, the inner call frames are already popped.' },
            { q: 'What does `debug.getinfo(print, "S").what` return?', opts: ['"Lua"', '"C" because `print` is registered from C', 'nil', 'number'], ans: 1, exp: 'C API closures report `.what == "C"`.' },
            { q: 'Why do sandboxed environments remove `debug`?', opts: ['Too slow to load', 'It can inspect/mutate private upvalues and locals across closures, breaking sandboxing', 'Deprecated in Lua 5.4', 'Only works on Linux'], ans: 1, exp: '`debug.getupvalue`/`setupvalue` can bypass lexical closure encapsulation.' },
            { q: 'How do you clear an active `debug.sethook` callback?', opts: ['`debug.sethook(false)`', '`debug.sethook()` with no arguments', '`debug.clear()`', 'Restart VM'], ans: 1, exp: 'Calling `debug.sethook()` with no arguments disables the hook.' },
            { q: 'What happens if you pass level `0` to `error("msg", 0)`?', opts: ['Adds 2 frames', 'Omits file/line prefix so `e` stays the raw error value `"msg"`', 'Crashes immediately', 'Ignored'], ans: 1, exp: 'Level `0` suppresses automatic source location prefixing.' }
          ]
        }
      ]
    },
    {
      id: 'lua-m5-projects',
      title: 'Module 5: Projects & Lua Engineering Interview Prep',
      description: 'Senior Lua/LuaJIT/OpenResty engineering interview prep plus Beginner, Intermediate, and Capstone Lua projects.',
      topics: [
        {
          id: 'lua-interview-prep',
          title: 'Top Lua Interview Questions (`local` vs Global, Table Holes, Truthiness, Proper Tail Calls, Metamethods)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['1-based dense arrays vs nil-hole #t behavior', '0 / "" truthy rule + and/or ternary trap', 'Metatables __index / rawset / __eq rules', 'Proper Tail Calls + sandbox load("t") + OpenResty locals'],
          shortSummary: 'Ace Lua systems, OpenResty, and game-scripting interviews covering Table internals, truthiness traps, Metatables, guaranteed Proper Tail Calls, and sandboxing.',
          whyImportant: 'Embedded & edge interviews focus sharply on Lua’s sharp edges: array holes, `0` truthiness, `and/or` ternary bugs, `local` isolation in Nginx, and `rawset` in metatables.',
          realWorldUse: 'Cloudflare/OpenResty edge engineering, Redis Lua architecture, Neovim/game engine interviews.',
          explanation: [
            '**Tables & Truthiness**: 1-based dense arrays break `#t` on `nil` holes; `0` and `""` are **truthy** (never `flags & MASK` without `~= 0`!); `cond and false or x` collapses to `x`!',
            '**Runtime & OOP**: `Class.__index = Class` + `rawset` in `__newindex`; guaranteed `OP_TAILCALL` ONLY on unadorned `return f(...)`; `load(s, n, "t", env)` blocks bytecode bombs.'
          ],
          howItWorks: 'Mastering Lua’s small cohesive design takes 1 afternoon and prevents 99% of embedded production bugs cleanly.',
          syntax: '-- Key rules: local | ~= 0 | table.concat | 1..#t | load("t")',
          keyRules: ['State clearly that ONLY `false` and `nil` are falsy in Lua.', 'Explain Proper Tail Call syntax requirement (`return fn(...)` unadorned).', 'Emphasize `local` discipline inside shared OpenResty Nginx workers.'],
          commonMistakes: ['Saying Lua uses 0-based arrays (`1`-based) or `^` for XOR (`~` is XOR; `^` is power!).'],
          terminology: [{ term: 'Array + Hash Dual Table', definition: 'Single Lua table architecture storing dense `1..n` ints in an array part and remaining keys in an open-addressed hash part.' }],
          code: 'local function lua_fact(k)\n  if k == "falsy" then return "nil_and_false_only"\n  elseif k == "xor" then return "tilde(~)"\n  else return "rawset" end\nend\nprint(lua_fact("falsy") .. " | " .. lua_fact("xor") .. " | " .. lua_fact("mm"))',
          expectedOutput: 'nil_and_false_only | tilde(~) | rawset',
          lineByLine: [{ line: 'if k == "falsy" then return "nil_and_false_only"', explanation: 'Recalls Lua’s clean core rule distinguishing it cleanly from C/Python/JS.' }],
          exercise: {
            title: 'Lua Idiom Selector',
            question: 'Write `local function pick(q)` returning `"table.concat"` for `"join_strings"`, `"~="` for `"not_equal"`, and `"select(\'#\', ...)"` for `"vararg_nils"`. Print results for all 3 separated by spaces.',
            requirements: ['Use clean local function and if/elseif chain'],
            starterCode: 'local function pick(q)\n  -- Return "table.concat", "~=", or "select(\'#\', ...)"\n  return ""\nend\nprint(pick("join_strings") .. " " .. pick("not_equal") .. " " .. pick("vararg_nils"))',
            hint: 'if q == "join_strings" then return "table.concat" elseif q == "not_equal" then return "~=" else return "select(\'#\', ...)" end',
            testCases: [{ input: '(none)', expectedOutput: "table.concat ~= select('#', ...)" }],
            solutionCode: 'local function pick(q)\n  if q == "join_strings" then return "table.concat"\n  elseif q == "not_equal" then return "~="\n  else return "select(\'#\', ...)" end\nend\nprint(pick("join_strings") .. " " .. pick("not_equal") .. " " .. pick("vararg_nils"))',
            solutionExplanation: 'Locks in O(n) string building, Lua inequality syntax, and nil-safe varargs counting cleanly.'
          },
          mcqs: [
            { q: 'Why does `local s = "x"; for i=1, 10000 do s = s .. "a" end` slow dramatically vs `table.concat`?', opts: ['Tables faster CPU', 'Immutable string interning copies growing strings every iteration (`O(n^2)`) vs `table.concat` linear `O(n)` join!', 'No GC', 'Lua 5.1 only'], ans: 1, exp: 'Use `table.concat` cleanly for multi-part string building.' },
            { q: 'Notice `for k, v in pairs(m)`: what guarantees output stability if tests check serialized output?', opts: ['pairs is always insertion ordered', 'Collecting keys, sorting via `table.sort(keys)`, and iterating `ipairs(keys)`!', 'ipairs(m)', 'table.concat(m)'], ans: 1, exp: 'Hash order in Lua varies across VM runs.' },
            { q: 'Why does `return (helper(n - 1))` break Proper Tail Call optimization in Lua?', opts: ['Syntax error', 'Outer parentheses force Lua to trim multi-returns after the call finishes—preventing stack-frame reuse (`OP_TAILCALL`)!', 'Stacks return twice', 'Slower print'], ans: 1, exp: 'Always write clean `return helper(n - 1)` without wrapping parens.' },
            { q: 'Wait—in Lua, does `a ^ b` compute bitwise XOR or floating-point exponentiation?', opts: ['Bitwise XOR', '**Exponentiation** (`2 ^ 3 == 8.0`)! Bitwise XOR uses `~` (`2 ~ 3 == 1`) cleanly in Lua 5.3+!', 'Integer division', 'Concat'], ans: 1, exp: 'Remember `//` = floor int div, `^` = power, `~` = bitwise XOR/NOT, `~=` = not-equal!' },
            { q: 'Why pass `mode = "t"` AND explicit `_ENV` table to `load(code, "mod", "t", env)` for user plugins?', opts: ['Faster load', 'Blocks raw bytecode exploits (`"b"`) AND isolates plugin code cleanly away from `os`/`io`/`debug`!', 'Adds local vars', 'Unicode fix'], ans: 1, exp: 'Core Lua sandbox best practice.' }
          ]
        },
        {
          id: 'lua-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Expense Ledger (`pairs` + `table.sort` + `string.format`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['Hash table sum initialization (totals[k] or 0) + c', 'Sorting keys deterministically (table.sort)', 'Exact Lua 5.3+ integer quotient (v // 100)', 'Zero-padded string.format("%s=$%d.%02d")'],
          shortSummary: 'Build a floating-point-free Expense Reporter accumulating integer cents in Lua tables, sorting keys via `table.sort`, and formatting `$X.YY` deterministically with `v // 100` & `string.format`.',
          whyImportant: 'Combines Lua’s clean `(totals[k] or 0) + c` aggregation, deterministic key sorting, and exact integer `//` currency arithmetic.',
          realWorldUse: 'Game economy audit summaries, OpenResty billing scripts, and CLI budget reports.',
          explanation: [
            'Sum rows cleanly via `totals[k] = (totals[k] or 0) + c` (safe because numbers are truthy—even `0`—and missing entries start `nil`!).',
            'Collect keys into a dense array `ks`, sort via `table.sort(ks)`, and print `string.format("%s=$%d.%02d", k, v // 100, v % 100)`!'
          ],
          howItWorks: 'Using Lua 5.3+ `//` floor division cleanly produces integer dollars matching `%d` without float truncation errors.',
          syntax: 'string.format("%s=$%d.%02d", k, v // 100, v % 100)',
          keyRules: ['Store money strictly in exact integers (cents), using `// 100` & `% 100`.', 'Sort map keys via `table.sort(ks)` before printing reports.', 'Format cents cleanly with `%02d` so `.05` keeps its leading zero.'],
          commonMistakes: ['Relying on unordered `pairs(totals)` order producing flaky test output across runs!', 'Writing `v / 100` (returns float `4.05` triggering `bad argument to format %d` or fractional drift!) instead of `v // 100`!'],
          terminology: [{ term: 'Lua Integer // Format Pair', definition: '`v // 100` yields exact integer quotient required cleanly by `string.format("%d.%02d")` in Lua 5.3+/5.4!' }],
          code: 'local rows = { { "api", 405 }, { "dev", 1505 }, { "dev", 495 } }\nlocal tot = {}\nfor _, r in ipairs(rows) do tot[r[1]] = (tot[r[1]] or 0) + r[2] end\nlocal ks = {}; for k in pairs(tot) do ks[#ks + 1] = k end; table.sort(ks)\nfor _, k in ipairs(ks) do\n  local v = tot[k]\n  print(string.format("%s=$%d.%02d", k, v // 100, v % 100))\nend',
          expectedOutput: 'api=$4.05\ndev=$20.00',
          lineByLine: [{ line: 'v // 100, v % 100', explanation: 'Exact integer math compatible cleanly with Lua 5.4 `string.format("%d.%02d")`!' }],
          exercise: {
            title: 'Single-Line Sorted Totals Builder with `table.concat`',
            question: 'Given `local rows = { { "b", 50 }, { "a", 125 }, { "b", 75 } }`, sum into `tot`, sort keys, push `string.format("%s:$%d.%02d", k, v // 100, v % 100)` into `out`, and `print(table.concat(out, ","))` -> `"a:$1.25,b:$1.25"`.',
            requirements: ['Use (tot[k] or 0), table.sort, v // 100, and table.concat'],
            starterCode: 'local rows = { { "b", 50 }, { "a", 125 }, { "b", 75 } }\nlocal tot = {}\n-- Aggregate rows, sort keys, format CSV via table.concat\n',
            hint: 'for _, r in ipairs(rows) do tot[r[1]] = (tot[r[1]] or 0) + r[2] end\nlocal ks = {}; for k in pairs(tot) do ks[#ks + 1] = k end; table.sort(ks)\nlocal out = {}; for _, k in ipairs(ks) do local v = tot[k]; out[#out + 1] = string.format("%s:$%d.%02d", k, v // 100, v % 100) end\nprint(table.concat(out, ","))',
            testCases: [{ input: '(none)', expectedOutput: 'a:$1.25,b:$1.25' }],
            solutionCode: 'local rows = { { "b", 50 }, { "a", 125 }, { "b", 75 } }\nlocal tot = {}\nfor _, r in ipairs(rows) do tot[r[1]] = (tot[r[1]] or 0) + r[2] end\nlocal ks = {}; for k in pairs(tot) do ks[#ks + 1] = k end; table.sort(ks)\nlocal out = {}\nfor _, k in ipairs(ks) do local v = tot[k]; out[#out + 1] = string.format("%s:$%d.%02d", k, v // 100, v % 100) end\nprint(table.concat(out, ","))',
            solutionExplanation: 'Clean 1-based dense arrays + deterministic sorted keys + integer currency formatting!'
          },
          mcqs: [
            { q: 'What runtime error happens in Lua 5.3/5.4 if `string.format("%d", 405 / 100)` passes float `4.05` instead of `405 // 100` (`4`)?', opts: ['Truncates to 4', 'Throws **`bad argument #2 to \'format\' (number has no integer representation)`**! ALWAYS pass integer `v // 100` into `%d`!', 'Prints 4.05', 'Returns nil'], ans: 1, exp: 'Strict `%d` integer check in Lua 5.3+ catches accidental float slips immediately!' },
            { q: 'Notice `tot[k] = (tot[k] or 0) + c`: why did `or 0` work cleanly here even though `or` breaks on booleans?', opts: ['Only works once', 'In Lua, numeric **`0` IS TRUTHY**, so `(0 or 0)` keeps `0`, while missing `nil` falls back cleanly to `0`!', 'Special table rule', 'Integer magic'], ans: 1, exp: 'Only `false` and `nil` trigger fallback on `or`.' },
            { q: 'Why collect keys into `local ks = {}` with `table.sort(ks)` cleanly before printing?', opts: ['ipairs works on tot directly', '`pairs(tot)` iterates hash entries in randomized VM order; `table.sort` ensures identical diffs every run!', 'Saves GC', 'Avoids string alloc'], ans: 1, exp: 'Hash randomization makes unsorted `pairs` order unstable across runs.' },
            { q: 'Notice `{ "api", 405 }`: which index holds `"api"` and which holds `405` in Lua?', opts: ['0 and 1', '`r[1]` = `"api"` and `r[2]` = `405` (1-based array indexing)!', 'r.key', '1 and 2? No 0!'], ans: 1, exp: 'Every literal sequence `{ a, b }` puts `a` at index `1` and `b` at index `2`.' },
            { q: 'Which format specifier pads `5` cents into `"05"` inside `string.format`?', opts: ['%2d', '`%02d`', '%.2d', '%d2'], ans: 1, exp: '`%02d` zero-pads cleanly matching C printf.' }
          ]
        },
        {
          id: 'lua-project-intermediate',
          title: 'Project 2 (Intermediate): Guarded Order Workflow State Machine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Immutable shallow state tables ({ tag, amt, code })', 'Pure step(state, event) transition guard rules', 'Blocking Draft -> Ship skips cleanly', 'Zero-side-effect pure transition checks'],
          shortSummary: 'Build a clean pure Order State Machine in Lua using immutable state tables (`{ tag = "draft", amt = 0 }`) and guarded `step(s, ev)` transitions.',
          whyImportant: 'Replaces scattered `order.status = ...` mutations in game/server loops with one deterministic transition function.',
          realWorldUse: 'Game quest/checkout state machines, OpenResty auth session states, and Redis workflow guards.',
          explanation: [
            'Keep `step(s, ev)` pure: validate `(s.tag == "draft" and ev.t == "pay" and (ev.amt or 0) > 0)` returning a fresh `{ tag = "paid", amt = ev.amt }` table cleanly!',
            'Return `s` unchanged cleanly whenever an illegal out-of-order transition (`draft -> ship`) fires.'
          ],
          howItWorks: 'Pure table snapshots preserve prior history safely without shared aliasing.',
          syntax: 'if s.tag == "draft" and ev.t == "pay" and (ev.amt or 0) > 0 then return { tag = "paid", amt = ev.amt } end',
          keyRules: ['Return fresh state tables cleanly rather than mutating input `s` in place.', 'Guard `(ev.amt or 0) > 0` safely against missing `nil` amounts.', 'Assert invalid transitions remain rejected cleanly.'],
          commonMistakes: ['Comparing `ev.amt > 0` when `ev.amt` might be `nil` (`attempt to compare number with nil` runtime crash!! Always write `(ev.amt or 0) > 0`!).'],
          terminology: [{ term: 'Nil-Safe Numeric Guard', definition: 'Checking `(val or 0) > 0` preventing Lua’s `"attempt to compare nil with number"` error cleanly!' }],
          code: 'local function step(s, ev)\n  if s.t == "draft" and ev.t == "pay" and (ev.a or 0) > 0 then\n    return { t = "paid", a = ev.a }\n  elseif s.t == "paid" and ev.t == "ship" then\n    return { t = "shipped", a = s.a, c = ev.c }\n  end\n  return s\nend\nlocal a = step(step({ t = "draft", a = 0 }, { t = "pay", a = 500 }), { t = "ship", c = "T9" })\nlocal b = step({ t = "draft", a = 0 }, { t = "ship", c = "X" })\nprint(a.t .. ":" .. a.c .. " " .. b.t)',
          expectedOutput: 'shipped:T9 draft',
          lineByLine: [{ line: 'elseif s.t == "paid" and ev.t == "ship" then', explanation: 'Enforces valid sequential state edges cleanly returning fresh immutable snapshot!' }],
          exercise: {
            title: 'Guarded Cancel State Reducer',
            question: 'Write `local function reduce(s, ev)` allowing `draft + pay(a > 0) -> { t="paid", a=ev.a }` AND `draft + cancel -> { t="cancelled", a=0 }`, while forbidding `paid + cancel` (stays `paid`!). Print `reduce({t="draft",a=0},{t="cancel"}).t .. " " .. reduce({t="paid",a=90},{t="cancel"}).t` -> `"cancelled paid"`.',
            requirements: ['Use immutable state return tables and nil-safe positive guard'],
            starterCode: 'local function reduce(s, ev)\n  -- Handle draft->paid(a>0), draft->cancelled, reject paid+cancel cleanly\n  return s\nend\nlocal s1 = reduce({ t = "draft", a = 0 }, { t = "cancel" })\nlocal s2 = reduce({ t = "paid", a = 90 }, { t = "cancel" })\nprint(s1.t .. " " .. s2.t)',
            hint: 'if s.t == "draft" and ev.t == "pay" and (ev.a or 0) > 0 then return { t = "paid", a = ev.a } elseif s.t == "draft" and ev.t == "cancel" then return { t = "cancelled", a = 0 } end\nreturn s',
            testCases: [{ input: '(none)', expectedOutput: 'cancelled paid' }],
            solutionCode: 'local function reduce(s, ev)\n  if s.t == "draft" and ev.t == "pay" and (ev.a or 0) > 0 then\n    return { t = "paid", a = ev.a }\n  elseif s.t == "draft" and ev.t == "cancel" then\n    return { t = "cancelled", a = 0 }\n  end\n  return s\nend\nlocal s1 = reduce({ t = "draft", a = 0 }, { t = "cancel" })\nlocal s2 = reduce({ t = "paid", a = 90 }, { t = "cancel" })\nprint(s1.t .. " " .. s2.t)',
            solutionExplanation: 'Centralized pure state reducer protects business workflow rules across retries.'
          },
          mcqs: [
            { q: 'What runtime crash hits `if ev.a > 0 then` whenever an event table lacks `a` (`ev.a == nil`) in Lua?', opts: ['Evaluates false', 'Throws **`attempt to compare number with nil`**! Always guard via `(ev.a or 0) > 0` or `ev.a ~= nil and ev.a > 0`!', 'Coerces to 0', 'Compiles warning'], ans: 1, exp: 'Lua forbids `<`/`>` comparisons between `nil` and `number`!' },
            { q: 'Why return `{ t = "paid", a = ev.a }` (new table) instead of `s.t = "paid"` in-place inside `reduce(s, ev)`?', opts: ['Smaller GC', 'Keeps prior snapshot `s` safe if caller inspects diffs (`if next_s ~= prev_s`) cleanly via reference comparison!', 'Only way in Lua 5.4', 'Allows holes'], ans: 1, exp: 'Cheap O(1) `next_s ~= prev_s` change detection works automatically when unchanged steps return `s`!' },
            { q: 'Notice that `return s` optimization when an invalid transition hits: what fast UI/log benefit does returning `s` directly grant?', opts: ['None', '`if new_state == old_state then` checks in **O(1)** whether state actually changed without deep table traversal!', 'Freezes table', 'Runs coroutine'], ans: 1, exp: 'Same-reference return makes no-op detection instantaneous!' },
            { q: 'Why forbid invalid skips (`draft -> ship`) inside the reducer function unconditionally?', opts: ['UI can’t disable buttons', 'Concurrent webhooks, stale clients, or retries can emit out-of-order events straight into engine logic!', 'Slow Lua', 'Memory rule'], ans: 1, exp: 'Domain reducer is the single authoritative invariant gate.' },
            { q: 'How can `reduce` safely report exact error reasons (`409`) back to an OpenResty HTTP controller?', opts: ['error() only', 'Return multi-value `(next_state, err_msg)` cleanly using Lua’s native register multi-return!', 'Globals', 'XML'], ans: 1, exp: '`(s, "cannot_cancel_paid")` carries rich rejection details with zero exception overhead.' }
          ]
        },
        {
          id: 'lua-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window API Rate Limiter (Metatable OOP + Queue Pruning)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Shared-metatable RateLimiter:allow(k, now_ms)', 'Dense sliding timestamp pruning without nil holes!', 'Injectable millisecond clock eliminating sleeps', 'HTTP 200 / 429 & Redis EVAL production parity'],
          shortSummary: 'Build a dense-array, metatable-OOP sliding-window **`RateLimiter`** preserving gap-free `1..N` timestamp tables, using injectable time for deterministic tests and matching Redis `EVAL` atomicity.',
          whyImportant: 'Notice naive `hits[i] = nil` pruning would punch **sparse `nil` holes** breaking `#hits`! Compacting active timestamps cleanly into a dense `kept = {}` array (`kept[#kept + 1] = t`) keeps `#kept` 100% bug-free!',
          realWorldUse: 'OpenResty Nginx throttling middleware, Redis Lua `ZSET` / bucket `EVAL` scripts, and game anti-spam limits.',
          explanation: [
            'On `allow(k, now_ms)`: iterate `ipairs(self.hits[k] or {})`, copy active timestamps `(now_ms - t) < self.win` into dense `kept = {}`. Check `#kept >= self.max` BEFORE pushing `now_ms`!',
            'Notice in multi-worker Nginx/OpenResty production clusters, back this exact interface cleanly using `ngx.shared.DICT` or atomic Redis Lua `EVAL` scripts!'
          ],
          howItWorks: 'Building a fresh dense `kept` array avoids BOTH `nil` holes AND slow `O(n)` `table.remove(hits, 1)` shifts per expired entry!',
          syntax: 'for _, t in ipairs(list) do if (now - t) < self.win then kept[#kept + 1] = t end end',
          keyRules: ['Keep active timestamp arrays 100% dense (build `kept = {}` cleanly rather than assigning `nil` holes!).', 'Append `now_ms` ONLY when admitted (`#kept < self.max`).', 'Delete empty key entries (`if #kept == 0 then self.hits[k] = nil end`) when cleaning stale clients.'],
          commonMistakes: ['Writing `hits[i] = nil` to expire timestamps creating sparse `nil` holes that corrupt `#hits` and `ipairs` cleanly!!', 'Appending denied retries into `kept` causing callers to remain locked out forever!'],
          terminology: [{ term: 'Dense Compaction Pruning', definition: 'Copying active window timestamps into a fresh `1..k` array avoiding Lua `nil` array holes completely.' }],
          code: 'local Limiter = {}; Limiter.__index = Limiter\nfunction Limiter.new(max_req, win_ms)\n  return setmetatable({ max = max_req, win = win_ms, hits = {} }, Limiter)\nend\nfunction Limiter:allow(k, now)\n  local kept = {}\n  for _, t in ipairs(self.hits[k] or {}) do\n    if (now - t) < self.win then kept[#kept + 1] = t end\n  end\n  if #kept >= self.max then self.hits[k] = kept; return false end\n  kept[#kept + 1] = now; self.hits[k] = kept\n  return true\nend\nlocal l = Limiter.new(2, 1000)\nlocal out = {}\nfor _, t in ipairs({ 100, 200, 300, 1200 }) do out[#out + 1] = tostring(l:allow("u1", t)) end\nprint(table.concat(out, " "))',
          expectedOutput: 'true true false true',
          lineByLine: [{ line: 'if (now - t) < self.win then kept[#kept + 1] = t end', explanation: 'Produces a guaranteed gap-free dense sequence so `#kept` stays 100% exact!' }],
          exercise: {
            title: 'Metatable `Quota:check` Returning `200`/`429`',
            question: 'Write `Quota` metatable class (`Quota.new(2, 500)`) method `Quota:check(k, now)` returning `429` if throttled else pushing `now` and returning `200`. Evaluate `"a"` across `{ 0, 100, 200, 600 }` printing `"200 200 429 200"`.',
            requirements: ['Use shared metatable Quota.__index = Quota and dense kept compaction'],
            starterCode: 'local Quota = {}; Quota.__index = Quota\nfunction Quota.new(max_req, win_ms)\n  return setmetatable({ max = max_req, win = win_ms, hits = {} }, Quota)\nend\nfunction Quota:check(k, now)\n  -- Prune active hits into dense kept; return 429 or push now & return 200\n  return 200\nend\nlocal q = Quota.new(2, 500)\nlocal out = {}\nfor _, t in ipairs({ 0, 100, 200, 600 }) do out[#out + 1] = q:check("a", t) end\nprint(table.concat(out, " "))',
            hint: 'local kept = {}\nfor _, t in ipairs(self.hits[k] or {}) do if (now - t) < self.win then kept[#kept + 1] = t end end\nif #kept >= self.max then self.hits[k] = kept; return 429 end\nkept[#kept + 1] = now; self.hits[k] = kept; return 200',
            testCases: [{ input: '(none)', expectedOutput: '200 200 429 200' }],
            solutionCode: 'local Quota = {}; Quota.__index = Quota\nfunction Quota.new(max_req, win_ms)\n  return setmetatable({ max = max_req, win = win_ms, hits = {} }, Quota)\nend\nfunction Quota:check(k, now)\n  local kept = {}\n  for _, t in ipairs(self.hits[k] or {}) do\n    if (now - t) < self.win then kept[#kept + 1] = t end\n  end\n  if #kept >= self.max then self.hits[k] = kept; return 429 end\n  kept[#kept + 1] = now; self.hits[k] = kept; return 200\nend\nlocal q = Quota.new(2, 500)\nlocal out = {}\nfor _, t in ipairs({ 0, 100, 200, 600 }) do out[#out + 1] = q:check("a", t) end\nprint(table.concat(out, " "))',
            solutionExplanation: 'Dense sequence pruning keeps `#kept` invariant exact with clean colon OOP syntax.'
          },
          mcqs: [
            { q: 'Why did `Quota:check` allocate a dense `kept = {}` table instead of setting expired slots to `hits[i] = nil` in place?', opts: ['Faster Lua 5.4', 'Setting `hits[i] = nil` creates sparse **array holes** breaking `#hits` length & stopping `ipairs` early!', 'Immutable requirement', 'Saves GC'], ans: 1, exp: 'Never punch `nil` holes into Lua arrays iterated via `#t` or `ipairs`!' },
            { q: 'Why does `self.hits[k] or {}` safely handle cold keys on a tenant’s first request?', opts: ['Modifies metatable', 'Missing `self.hits[k]` returns `nil` which `or {}` converts to an empty read-only table for `ipairs` cleanly!', 'Uses rawget', 'Locks key'], ans: 1, exp: 'And remember empty tables iterate 0 steps cleanly without storing unused keys!' },
            { q: 'When deployed across 8 OpenResty worker processes (or multiple pods), why does per-worker `self.hits` allow 8x traffic?', opts: ['Lua drops keys', 'Each Nginx worker runs an isolated Lua VM—use `ngx.shared.DICT` (single node) or atomic Redis `EVAL` (cluster)!', 'Slow ipairs', 'Coroutine yield'], ans: 1, exp: 'Keep rate-limiting state in shared memory / Redis across worker processes.' },
            { q: 'Notice `if #kept == 0 then` memory cleanup: what improves long-term OpenResty worker RAM when throttled keys go completely idle?', opts: ['Call collectgarbage() every request', 'Clear empty bucket (`self.hits[k] = nil`) cleanly when empty or sweep idle keys so bot scans don’t leak tables!', 'Freeze hits', 'Use <const>'], ans: 1, exp: 'Never call full `collectgarbage("collect")` per HTTP request (`stop-the-world` latency spike)—just unlink dead keys!' },
            { q: 'Notice defining `function Limiter:allow(k, now)` and invoking `l:allow("u1", 100)`: what implicit 1st parameter sits inside `allow`?', opts: ['Limiter class only', '`self` (the specific `l` instance table constructed by `Limiter.new`!)', '_G', 'nil'], ans: 1, exp: 'Colon syntax passes instance `l` automatically cleanly!' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'lua-proj-budget',
      title: 'Cents-Exact Lua Expense Ledger',
      difficulty: 'Beginner',
      overview: 'Aggregate financial line items cleanly in integer cents using Lua tables, deterministic key sorting (`table.sort`), `// 100`, and `string.format`.',
      objectives: ['Sort unordered pairs(tot) keys cleanly', 'Avoid float %d format errors via Lua 5.4 // floor division'],
      requiredConcepts: ['(tot[k] or 0)', 'table.sort', 'v // 100', 'string.format("%02d")'],
      steps: [
        'Accumulate 1-based tuple records `{ "api", 405 }` into `tot`.',
        'Extract keys into a dense list and run `table.sort(ks)` cleanly.',
        'Format dollars + zero-padded cents via `v // 100` and `v % 100`.'
      ],
      sourceCode: 'local r = { { "api", 405 }, { "dev", 1505 }, { "dev", 495 } }\nlocal t = {}\nfor _, x in ipairs(r) do t[x[1]] = (t[x[1]] or 0) + x[2] end\nlocal ks = {}; for k in pairs(t) do ks[#ks + 1] = k end; table.sort(ks)\nfor _, k in ipairs(ks) do local v = t[k]; print(string.format("%s=$%d.%02d", k, v // 100, v % 100)) end',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Demonstrates clean dense-table aggregation and deterministic reporting in Lua.',
      extensions: ['Stream CSV lines via Lua 5.4 `local f <close> = assert(io.open(...))`.', 'Encode sorted summaries cleanly via `table.concat`.'],
      languageLabel: 'Lua'
    },
    {
      id: 'lua-proj-fsm',
      title: 'Guarded Pure Order State Machine',
      difficulty: 'Intermediate',
      overview: 'Implement an immutable table-based workflow state machine (`draft -> paid -> shipped`) with nil-safe transition guards.',
      objectives: ['Guard nil payloads safely against numeric compare traps', 'Preserve immutable snapshots per step'],
      requiredConcepts: ['Immutable table return', 'Nil-safe (ev.a or 0) > 0', 'O(1) reference no-op check', 'if/elseif'],
      steps: [
        'Model order state cleanly as `{ t = "draft", a = 0 }`.',
        'Implement pure `step(s, ev)` blocking skips and non-positive amounts.',
        'Assert happy and blocked transitions under standalone `lua` tests.'
      ],
      sourceCode: 'local function step(s, e)\n  if s.t == "draft" and e.t == "pay" and (e.a or 0) > 0 then return { t = "paid", a = e.a }\n  elseif s.t == "paid" and e.t == "ship" then return { t = "shipped", a = s.a, c = e.c } end\n  return s\nend\nlocal a = step(step({ t = "draft", a = 0 }, { t = "pay", a = 500 }), { t = "ship", c = "T9" })\nlocal b = step({ t = "draft", a = 0 }, { t = "ship", c = "X" })\nprint(a.t .. ":" .. a.c .. " " .. b.t)',
      expectedResult: 'shipped:T9 draft',
      explanation: 'Pure state modeling ready directly for game logic, Redis scripts, and OpenResty flows.',
      extensions: ['Return `(next_s, err)` tuples for detailed HTTP 409 reasons.', 'Log transitions via structured callback hook.'],
      languageLabel: 'Lua'
    },
    {
      id: 'lua-proj-limiter',
      title: 'Metatable Sliding-Window Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Build a shared-metatable `RateLimiter` maintaining dense gap-free timestamp sequences with injectable clocks.',
      objectives: ['Avoid nil-hole bugs via dense array compaction', 'Keep methods shared on Metatable.__index'],
      requiredConcepts: ['__index prototype OOP', 'Colon : self method calls', 'Dense array pruning', 'Time injection'],
      steps: [
        'Attach shared methods cleanly via `Limiter.__index = Limiter`.',
        'Compact active timestamps `(now - t) < win` into a clean dense array.',
        'Back cleanly with Redis `EVAL` (`KEYS`/`ARGV`) in production clusters.'
      ],
      sourceCode: 'local L = {}; L.__index = L\nfunction L.new(m, w) return setmetatable({ m = m, w = w, h = {} }, L) end\nfunction L:ok(k, n)\n  local ks = {}; for _, t in ipairs(self.h[k] or {}) do if (n - t) < self.w then ks[#ks + 1] = t end end\n  if #ks >= self.m then self.h[k] = ks; return false end; ks[#ks + 1] = n; self.h[k] = ks; return true\nend\nlocal l = L.new(2, 1000); local o = {}\nfor _, t in ipairs({ 100, 200, 300, 1200 }) do o[#o + 1] = tostring(l:ok("u", t)) end\nprint(table.concat(o, " "))',
      expectedResult: 'true true false true',
      explanation: 'Dense sequence compaction ready for API gateway and anti-spam rate limiters.',
      extensions: ['Adapt logic cleanly into an atomic Redis `EVAL` script (`KEYS[1]`, `ARGV`).', 'Return remaining capacity + `Retry-After` seconds cleanly.'],
      languageLabel: 'Lua'
    }
  ]
};
