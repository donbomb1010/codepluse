import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2RCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('R', 'simulated', [
    {
      id: 'r-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'R 4.x ecosystem & vector-first paradigm, RStudio/renv/testthat setup, assignment (<- vs =), atomic types & NA/NULL traps, Vectors & Data Frames, Strings, Conditionals (ifelse vs dplyr::if_else), and Vectorized Loops.',
      topics: [
        {
          id: 'r-intro-uses',
          title: 'Introduction to R 4.x, Vector-First Computing & Statistics/Data Science',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Everything is a Vector (no bare scalars! 42 is length-1 numeric vector)', 'R 4.1+ native pipe |> (`mtcars |> head(3)`) vs %>%', 'Copy-on-Modify value semantics in RAM', 'Tidyverse, ggplot2, Shiny, Quarto & Bioconductor ecosystems'],
          shortSummary: 'R is a vectorized statistical & data-engineering language powered by Copy-on-Modify semantics, native `|>` pipes, tidyverse transformations, `ggplot2`, and Shiny apps.',
          whyImportant: 'Once you realize **every scalar in R is already a length-1 Vector** and math applies element-wise natively (`c(1, 2, 3) * 10`), you stop writing slow explicit `for` loops!',
          realWorldUse: 'Biostatistics & clinical trials (FDA submissions), Tidyverse analytics, Quarto reports, and Shiny executive dashboards.',
          explanation: [
            '**Vectorization**: adding two 1-million-element vectors `a + b` runs straight inside optimized C/Fortran loops instead of interpreted loops.',
            '**Native Pipe `|>` (R 4.1+)**: chains operations left-to-right cleanly (`data |> subset(x > 0) |> head(5)`) with zero extra package imports (`magrittr`)!'
          ],
          howItWorks: 'R indexes vectors starting at **`1`** (`v[1]`—note `v[0]` returns an empty length-0 vector `numeric(0)`, NOT an error!!).',
          syntax: 'nums <- c(2, 4, 6)\nsums <- nums * 10 |> sum()\ncat(sums, "\\n")',
          keyRules: ['Assign variables cleanly with `<-` (idiomatic R style leaving `=` strictly for named function arguments!).', 'Remember R uses **1-based indexing** (`v[1]`, not `v[0]`).', 'Write vectorized expressions (`sum(x > 0)`) instead of manual `for` loops whenever operating across columns.'],
          commonMistakes: ['Writing `v[0]` thinking it reads the first element (`v[0]` silently returns `numeric(0)` / `character(0)` with ZERO error!!).', 'Calling `print(a, b)` expecting multiple prints (`cat(...)` prints concatenated formatted text cleanly, whereas `print()` takes 1 R object!).'],
          terminology: [
            { term: '1-Based Indexing & v[0] Trap', definition: 'Vectors start at index `1`; indexing `[0]` returns a silent zero-length vector of that type (`numeric(0)`).' },
            { term: 'Native Pipe (|>)', definition: 'Built-in R 4.1+ pipe feeding left-hand output cleanly into the first argument of the right-hand call.' }
          ],
          code: 'nums <- c(10, 20, 30)\ndoubled <- nums * 2\ncat(paste(doubled, collapse = ","), "n=", length(nums), "\\n", sep = "")',
          expectedOutput: '20,40,60n=3',
          lineByLine: [{ line: 'doubled <- nums * 2', explanation: 'Multiplies all 3 elements in vectorized C speed cleanly without a loop!' }],
          exercise: {
            title: 'Vectorized Native Pipe `|>` Greeting',
            question: 'Create `vals <- c(1, 2, 3, 4)`, filter evens via `vals[vals %% 2 == 0]`, pipe via `|> sum()`, and output `"EVENS:6"` via `cat("EVENS:", ans, "\\n", sep = "")`.',
            requirements: ['Use <- assignment, vectorized %% 2 == 0 mask, and R 4.1+ |> pipe'],
            starterCode: 'vals <- c(1, 2, 3, 4)\n# Filter evens, pipe into sum(), print "EVENS:6" cleanly\n',
            hint: 'ans <- vals[vals %% 2 == 0] |> sum()\ncat("EVENS:", ans, "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: 'EVENS:6' }],
            solutionCode: 'vals <- c(1, 2, 3, 4)\nans <- vals[vals %% 2 == 0] |> sum()\ncat("EVENS:", ans, "\\n", sep = "")',
            solutionExplanation: 'Logical subsetting `vals[mask]` + native `|>` pipe expresses transforms clearly without loops.'
          },
          mcqs: [
            { q: 'What returns `x <- c(10, 20, 30); x[0]` in R?', opts: ['10', 'Empty `numeric(0)` silently with NO error—ALWAYS index starting at `1` (`x[1] == 10`)!', 'Throws BoundsError', '30'], ans: 1, exp: 'Wait: negative indices `x[-1]` ALSO work totally differently from Python—`x[-1]` DROPS element 1 returning `c(20, 30)`!!' },
            { q: 'What does `x[-1]` return in R on `x <- c("a", "b", "c")` compared to Python `x[-1]`?!', opts: ['"c" (last element)', '**`c("b", "c")`**! Negative indices in R **EXCLUDE** elements at those positions!', 'Throws error', 'Empty vector'], ans: 1, exp: 'Use `tail(x, 1)` or `x[length(x)]` for the last element in R!' },
            { q: 'Notice idiomatic R style: why write `x <- 5` for variables and `=` strictly inside `round(x, digits = 2)`?', opts: ['Syntax error otherwise', 'Prevents subtle confusion—`f(x = 5)` passes named parameter `x`, whereas `f(x <- 5)` mutates outer variable `x` AND passes `5` positionally!!', 'Faster execution', 'Only RStudio'], ans: 1, exp: 'Never accidentally put `<-` inside function argument slots!' },
            { q: 'Which native operator shipped in **R 4.1+** eliminating the need to load `magrittr` just for piping?', opts: ['->', '`|>` (`x |> f()`)', '>>', '|'], ans: 1, exp: 'R 4.2+ even added `_` placeholder for right-hand slots (`data |> lm(y ~ x, data = _)`)!' },
            { q: 'Why does **`a + b`** produce `c(11, 22, 31, 42)` silently on `c(10, 20, 30, 40) + c(1, 2)`?!', opts: ['Zero padding', '**Vector Recycling**: R silently repeats shorter vectors to match longer lengths (warning ONLY when length isn’t a clean multiple!)!', 'Throws LengthError', 'Truncates to 2'], ans: 1, exp: 'Watch vector recycling carefully (`nrow`/length checks prevent accidental silent broadcasts!).' }
          ]
        },
        {
          id: 'r-rstudio-testthat',
          title: 'Project Setup (`renv`, `here`), Code Style (`styler`/`lintr`) & `testthat` Testing',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['renv.lock reproducible packages vs global library drift', 'NEVER setwd("C:/Users/me") — use here::here() + .Rproj!!', 'testthat expect_equal (float tolerance) vs expect_identical (strict type!)', 'lintr & styler automated hygiene'],
          shortSummary: 'Build reproducible R analytics & packages using **`renv.lock`**, project-relative paths (`here::here`), clean `lintr`/`styler` checks, and **`testthat`** expectations.',
          whyImportant: 'Jenny Bryan’s golden rule of R projects: **never hardcode `setwd("C:/Users/...")`** cleanly in scripts—opening `.Rproj` + **`here::here("data", "raw.csv")`** makes scripts run identically on Windows, macOS, Linux, and CI containers!!',
          realWorldUse: 'Reproducible Quarto research repos (`renv`), R CRAN packages (`devtools::test()`), and clinical CI pipelines.',
          explanation: [
            '**`renv`** snapshots exact CRAN/GitHub package versions cleanly in `renv.lock` (`renv::snapshot()` / `renv::restore()`)—essential so analytics reports still knit identically 2 years later!',
            'In **`testthat`**, `expect_equal(x, 0.3)` allows small floating-point tolerance (`~1.5e-8`), whereas **`expect_identical(1L, 1L)`** checks exact R storage class (`integer` vs `double`!).'
          ],
          howItWorks: 'Prefix `stopifnot(is.numeric(x), length(x) > 0)` inside helpers to fail loudly with crisp diagnostics before corrupt matrices propagate.',
          syntax: 'clamp_pct <- function(n) pmin(100L, pmax(0L, as.integer(n)))\nstopifnot(clamp_pct(-5) == 0L, clamp_pct(140) == 100L)',
          keyRules: ['Avoid `setwd()` and `rm(list = ls())` at script tops (use fresh R sessions + `here::here()`).', 'Snapshot package dependencies cleanly with `renv::snapshot()` for production/research projects.', 'Distinguish `testthat::expect_equal` (numeric tolerance) from `expect_identical` (exact `1L` vs `1.0`).'],
          commonMistakes: ['Writing `expect_identical(1, 1L)` failing because literal `1` in R defaults to **`double`**, NOT `integer` (`1L`!)!!', 'Hardcoding `setwd("D:/my_laptop/...")` breaking scripts for every collaborator!'],
          terminology: [
            { term: 'renv.lock', definition: 'JSON lockfile pinning exact R & CRAN package versions per project cleanly.' },
            { term: '1L vs 1 (Double Default)', definition: 'Numeric literals like `5` default to `double` in R; append `L` (`5L`) for true 32-bit `integer`.' }
          ],
          code: 'slug <- function(s) gsub(" ", "-", tolower(trimws(s)), fixed = TRUE)\nstopifnot(slug("Code Pulse") == "code-pulse")\ncat("TESTTHAT_OK:", slug("R Four"), "\\n", sep = "")',
          expectedOutput: 'TESTTHAT_OK:r-four',
          lineByLine: [{ line: 'stopifnot(slug("Code Pulse") == "code-pulse")', explanation: 'Core built-in precondition/assertion checking exact string slug cleanly!' }],
          exercise: {
            title: 'Vectorized Clamper & `stopifnot` Guard',
            question: 'Write `clamp_pct <- function(n) pmin(100L, pmax(0L, n))`, verify `stopifnot(identical(clamp_pct(-5L), 0L), identical(clamp_pct(140L), 100L))`, and print `"PASS:88"` via `cat("PASS:", clamp_pct(88L), "\\n", sep = "")`.',
            requirements: ['Use vectorized pmin/pmax, integer L suffixes, and stopifnot(identical(...))'],
            starterCode: 'clamp_pct <- function(n) n # Use pmin(100L, pmax(0L, n))\nstopifnot(identical(clamp_pct(-5L), 0L), identical(clamp_pct(140L), 100L))\ncat("PASS:", clamp_pct(88L), "\\n", sep = "")',
            hint: 'clamp_pct <- function(n) pmin(100L, pmax(0L, n))',
            testCases: [{ input: '(none)', expectedOutput: 'PASS:88' }],
            solutionCode: 'clamp_pct <- function(n) pmin(100L, pmax(0L, n))\nstopifnot(identical(clamp_pct(-5L), 0L), identical(clamp_pct(140L), 100L))\ncat("PASS:", clamp_pct(88L), "\\n", sep = "")',
            solutionExplanation: '`pmin`/`pmax` (parallel min/max) clamp entire vectors element-wise cleanly whereas `min`/`max` collapse to 1 scalar!'
          },
          mcqs: [
            { q: 'Why does `identical(5, 5L)` evaluate **`FALSE`** in R?!', opts: ['Rounding bug', 'Unadorned literal `5` is **64-bit `double`** (`typeof(5) == "double"`), whereas `5L` is 32-bit **`integer`**!', 'L means Long', 'Only in vectors'], ans: 1, exp: 'Important in Shiny/DB checks and `testthat::expect_identical`!' },
            { q: 'Compare `min(c(1, 200), 100)` vs `pmin(c(1, 200), 100)` when clamping an R vector cleanly into `[0, 100]`:', opts: ['Both return c(1, 100)', '`min()` returns ONE scalar (`1`), whereas parallel **`pmin()`** clamps element-wise returning **`c(1, 100)`**!', 'pmin is private', 'Throws length error'], ans: 1, exp: 'Use `pmin`/`pmax` for row-wise/element-wise clamping!' },
            { q: 'Why do modern R experts warn against putting `setwd("...")` & `rm(list = ls())` inside `.R` scripts?', opts: ['Removed in R 4', 'Hardcodes personal machine paths AND leaves loaded packages/options intact (`here::here()` + clean sessions are truly reproducible)!', 'Memory leak', 'Breaks pipes'], ans: 1, exp: 'Restart R (`Cmd/Ctrl+Shift+F10`) for clean sessions and use `here::here()`.' },
            { q: 'What package provides `renv.lock` isolated project dependencies matching Python `poetry.lock` or Rust `Cargo.lock`?', opts: ['packrat only', '`renv` (`renv::init()`, `renv::snapshot()`, `renv::restore()`)', 'devtools', 'CRANlock'], ans: 1, exp: '`renv` isolates package trees cleanly per repository.' },
            { q: 'When calling `gsub(" ", "-", s, fixed = TRUE)` cleanly in R, what does `fixed = TRUE` change?', opts: ['Locks string', 'Treats pattern strictly as a literal string (NO regex parsing—faster AND safer against `.`/`+` metacharacters!)', 'Case insensitive', 'Mutates s'], ans: 1, exp: 'Always add `fixed = TRUE` for literal substring replacements!' }
          ]
        },
        {
          id: 'r-vars-env',
          title: 'Variables (`<-`, `<<-` Danger!), Lexical Environments & R Scoping Rules',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['<- local assignment vs <<- super-assignment closure/global mutation', 'Copy-on-Modify sharing (`tracemem`) avoiding unneeded loops', 'Lexical lookup + dynamic masking pitfalls in attach()', 'NEVER call attach(df)!!'],
          shortSummary: 'Understand R’s **Copy-on-Modify** value semantics, use `<-` safely inside lexical scopes, reserve `<<-` solely for deliberate closure state, and ban dangerous `attach(df)`.',
          whyImportant: 'Top classic R horror bug: **`attach(my_df)`** dumps column names globally into R’s search path silently hiding matching variables and corrupting downstream notebooks! Access columns cleanly via **`df$col`** or **`dplyr`** verbs instead!!',
          realWorldUse: 'Clean Shiny `reactiveVal` closures, memory-safe `Copy-on-Modify` data frame transforms, and conflict-free notebooks.',
          explanation: [
            '**Copy-on-Modify**: assigning `y <- x` shares memory pointers (`O(1)`) until EITHER `x` or `y` modifies—at which point R copies lazily so functions NEVER unexpectedly mutate caller vectors!',
            '**`<<-` Super-Assignment**: searches parent enclosing environments (ideal inside encapsulated function closures like `make_counter()`), falling all the way to `.GlobalEnv` if missing—NEVER use `<<-` casually at top-level!'
          ],
          howItWorks: 'Because functions copy-on-modify, modifying a vector element inside `for (i in 1:n) v[i] <- ...` inside R when `v` has multiple references can trigger repeated copies (`O(n^2)`) unless pre-allocated cleanly!',
          syntax: 'make_counter <- function() {\n  n <- 0L\n  function() { n <<- n + 1L; n }\n}',
          keyRules: ['NEVER call `attach(df)` (`df$col` / `with()` / `dplyr` verbs stay unambiguous!).', 'Use `<-` for local bindings; restrict `<<-` strictly to encapsulated closure state factories.', 'Pre-allocate output vectors (`vector("numeric", n)`) before indexed loops instead of growing `res <- c(res, x)` (`O(n^2)`!).'],
          commonMistakes: ['Growing vectors inside a loop via `out <- c(out, val)` (re-allocates the ENTIRE vector on every step `O(n^2)`!! Pre-allocate `out <- numeric(N)` or use `lapply`!).', 'Writing `attach(iris)` shadowing existing global variables silently!'],
          terminology: [
            { term: 'Copy-on-Modify', definition: 'R semantic invariant ensuring values behave immutably across assignments/calls, copying memory lazily only upon modification.' }
          ],
          code: 'make_cnt <- function(start = 0L) {\n  n <- start\n  function() { n <<- n + 1L; n }\n}\nc1 <- make_cnt(10L)\ncat(c1(), c1(), "\\n")',
          expectedOutput: '11 12',
          lineByLine: [{ line: 'n <<- n + 1L; n', explanation: 'Updates parent closure frame `n` cleanly without leaking any global variable!' }],
          exercise: {
            title: 'Pre-Allocated Vector Loop & Encapsulated Counter',
            question: 'Pre-allocate `out <- integer(4)` cleanly (`vector("integer", 4)`), fill `for (i in seq_len(4)) out[i] <- i * 10L`, and print `paste(out, collapse = ",")` -> `"10,20,30,40"`.',
            requirements: ['Use integer(4) pre-allocation and seq_len(4) safe iteration'],
            starterCode: 'out <- integer(4)\n# Loop i in seq_len(4) storing i * 10L into out[i]\ncat(paste(out, collapse = ","), "\\n", sep = "")',
            hint: 'for (i in seq_len(4)) out[i] <- i * 10L',
            testCases: [{ input: '(none)', expectedOutput: '10,20,30,40' }],
            solutionCode: 'out <- integer(4)\nfor (i in seq_len(4)) out[i] <- i * 10L\ncat(paste(out, collapse = ","), "\\n", sep = "")',
            solutionExplanation: 'Pre-allocation eliminates `O(n^2)` reallocations AND `seq_len(n)` safely handles `n == 0` (unlike `1:0` which runs `[1, 0]` backwards!!).'
          },
          mcqs: [
            { q: 'Why does `seq_len(n)` crush `1:n` cleanly inside `for (i in seq_len(n))` when `n = 0`?!', opts: ['Faster C', '`1:0` evaluates to `c(1, 0)` running **TWICE backwards (`i=1, i=0`)**!! `seq_len(0)` returns empty `integer(0)` cleanly!', 'Syntax rule', 'Starts at 0'], ans: 1, exp: 'CRITICAL R loop rule: ALWAYS write `seq_len(n)` or `seq_along(vec)` instead of `1:length(vec)`!' },
            { q: 'What huge slowdown happens with `res <- c(); for (i in 1:50000) res <- c(res, i)` in R?', opts: ['No issue', 'Copies the growing vector on EVERY step (`O(n^2)` memory churn)—pre-allocate `res <- numeric(50000)` or vectorize `1:50000`!', 'Returns list', 'Overflow'], ans: 1, exp: 'Vectorize first (`res <- seq_len(50000)`), or pre-allocate fixed-size containers!' },
            { q: 'Why do experienced R engineers forbid `attach(df)` in all scripts & Shiny apps?', opts: ['Slower CPU', 'Pollutes the global search path with column names, causing unpredictable name shadowing bugs if columns match variable/function names!', 'Mutates df', 'Deprecated in R 4'], ans: 1, exp: 'Use `df$col` or `dplyr::mutate`/`filter` cleanly.' },
            { q: 'In `a <- c(1, 2, 3); b <- a; b[1] <- 99`, what sits inside `a[1]` afterward?', opts: ['99 (reference alias)', '**`1`!** Copy-on-Modify keeps `a` safely untouched when `b` mutates!', 'NA', 'Throws FrozenError'], ans: 1, exp: 'Value semantics isolate function callers completely by default.' },
            { q: 'When `x <<- 10` runs inside an inner closure WITHOUT any `x` in enclosing function scopes, where does `<<-` write `x`?', opts: ['Throws Error', 'Silently creates/overwrites `x` inside `.GlobalEnv`—ALWAYS initialize `x <- ...` inside the parent closure BEFORE writing `<<-`!', 'Ignored', 'Current frame'], ans: 1, exp: 'Pre-declaring `n <- 0` inside the factory confines `<<-` safely away from `.GlobalEnv`.' }
          ]
        },
        {
          id: 'r-types-coercion',
          title: 'Atomic Types (`logical` -> `integer` -> `double` -> `character`), `NA` Traps & Safe Checks',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Coercion hierarchy inside c(1, "a") -> character vector!', 'Why `x == NA` ALWAYS returns `NA`!! (ALWAYS use `is.na(x)`!)', 'NA (typed NA_integer_, NA_real_) vs NULL (length 0 absence!)', 'Suppress warnings safely when parsing numbers (`as.numeric` NA check)'],
          shortSummary: 'Avoid R’s #1 bug (`x == NA` evaluating to `NA` instead of `TRUE`—ALWAYS write **`is.na(x)`**!), understand **Atomic Coercion Hierarchy**, and distinguish `NA` from `NULL`.',
          whyImportant: 'Classic R shock: **`NA == NA` evaluates `NA` (NOT `TRUE`!)**, so `if (x == NA)` CRASHES `missing value where TRUE/FALSE needed`!! Also **`c(1, 2, "3")`** quietly turns `1` and `2` into STRINGS `"1", "2", "3"`!!',
          realWorldUse: 'Clean missing-data imputation (`sum(x, na.rm = TRUE)`), distinguishing empty `NULL` from missing value `NA`, and strict schema checks.',
          explanation: [
            '**`NA` Propagation**: any operation with unknown `NA` (`NA + 5`, `NA == 3`, `NA == NA`) produces **`NA`**! Always test with **`is.na(x)`** (`anyNA(vec)`) and pass `na.rm = TRUE` into aggregations (`mean(xs, na.rm = TRUE)`).',
            '**`NA` vs `NULL`**: **`NA`** means a missing element *inside* a vector (`length(NA) == 1`); **`NULL`** means **no object/empty** (`length(NULL) == 0`, `c(1, NULL, 2) == c(1, 2)`)!'
          ],
          howItWorks: 'Vectors in `c(...)` coerce all elements upward along `logical -> integer -> double -> character`—use `list(...)` when mixing types cleanly!',
          syntax: 'is.na(x); anyNA(vec); sum(c(1, NA, 3), na.rm = TRUE)\nidentical(NULL, NA) # FALSE',
          keyRules: ['ALWAYS write `is.na(x)` and `is.null(x)` — NEVER `x == NA` or `x == NULL` (`logical(0)` crash!).', 'Pass `na.rm = TRUE` consciously in `sum`, `mean`, `min`, `max` only after verifying whether missing rows should drop vs fail.', 'Use `list()` (not `c()`) whenever combining numbers, strings, and booleans without coercing numbers to characters!'],
          commonMistakes: ['Writing `if (val == NULL)` returning **`logical(0)`** crashing `if` (`argument is of length zero`)!', 'Writing `mean(col)` ignoring `NA`s returning `NA` across the entire summary table!'],
          terminology: [
            { term: 'NA vs NULL', definition: '`NA` is a typed length-1 missing placeholder inside vectors (`NA_real_`); `NULL` is an empty zero-length object (`is.null`).' }
          ],
          code: 'xs <- c(10, NA_real_, 20)\ncat(sum(xs, na.rm = TRUE), anyNA(xs), length(NULL), identical(NA == NA, NA), "\\n")',
          expectedOutput: '30 TRUE 0 TRUE',
          lineByLine: [{ line: 'identical(NA == NA, NA)', explanation: 'Proves `NA == NA` evaluates `NA` (NOT `TRUE`)—requiring `is.na()` always!' }],
          exercise: {
            title: '`NA` / `NULL` Safe Cleaner & Numeric Coercion Check',
            question: 'Write `clean_mean <- function(v) { ok <- v[!is.na(v)]; if (length(ok) == 0L) 0 else sum(ok) / length(ok) }`. Test `clean_mean(c(10, NA, 20))` (`15`) and `clean_mean(c(NA_real_))` (`0`), printing `"15 0"`.',
            requirements: ['Filter missing elements cleanly using !is.na(v) and guard length == 0'],
            starterCode: 'clean_mean <- function(v) {\n  # Filter !is.na(v), handle empty length 0 -> 0, else compute mean\n  0\n}\ncat(clean_mean(c(10, NA, 20)), clean_mean(c(NA_real_)), "\\n")',
            hint: 'ok <- v[!is.na(v)]\nif (length(ok) == 0L) 0 else sum(ok) / length(ok)',
            testCases: [{ input: '(none)', expectedOutput: '15 0' }],
            solutionCode: 'clean_mean <- function(v) {\n  ok <- v[!is.na(v)]\n  if (length(ok) == 0L) 0 else sum(ok) / length(ok)\n}\ncat(clean_mean(c(10, NA, 20)), clean_mean(c(NA_real_)), "\\n")',
            solutionExplanation: 'Notice avoiding built-in `mean(numeric(0))` which returns **`NaN`** instead of clean fallback `0`!'
          },
          mcqs: [
            { q: 'What error explodes when a script writes `if (df$age == NA)` or `if (x == NULL)`?', opts: ['Works fine', '`x == NA` returns `NA` AND `x == NULL` returns `logical(0)`—BOTH crash `if (...)`! Always write `is.na(x)` and `is.null(x)`!', 'Returns FALSE', 'Silent skip'], ans: 1, exp: 'Also avoid `==` with `NaN` (`is.nan(x)`).' },
            { q: 'What type does `c(TRUE, 5L, 2.5, "9")` convert EVERY element into?', opts: ['Mixed tuple list', '`character` (`c("TRUE", "5", "2.5", "9")`) because Atomic Vectors permit only 1 uniform type!', 'numeric', 'Throws TypeError'], ans: 1, exp: 'Use `list(TRUE, 5L, 2.5, "9")` when keeping distinct types intact.' },
            { q: 'Compare `length(NA)` vs `length(NULL)` in R:', opts: ['Both 0', '`length(NA) == 1` (occupies 1 missing slot in vectors!), whereas `length(NULL) == 0` (vanishes inside `c(1, NULL, 2)`)!', 'Both 1', 'NULL crashes'], ans: 1, exp: 'Remember `c(1, NA, 2)` has length 3; `c(1, NULL, 2)` has length 2!' },
            { q: 'Wait—what surprising value returns `mean(numeric(0))` in base R?!', opts: ['0', '`NaN` (`0 / 0`)! Guard empty numeric vectors explicitly (`if (length(ok) == 0L) 0`)!', 'NA', 'Error'], ans: 1, exp: 'Watch `min(numeric(0))` too (`Inf` with warning!). Always check `length == 0`!' },
            { q: 'When checking strict equality on floats (`0.1 + 0.2 == 0.3`), why use `all.equal(0.1 + 0.2, 0.3)` instead of `==`?', opts: ['No reason', '`==` returns `FALSE` due to binary IEEE float drift, whereas `all.equal` applies clean `~1.5e-8` numeric tolerance (`isTRUE(all.equal(...))`)!', 'Converts to integer', 'Ignores NA'], ans: 1, exp: 'Wrap `isTRUE(all.equal(a, b))` in `if` checks since `all.equal` returns a string diff description on mismatch (NOT `FALSE`!!).' }
          ]
        },
        {
          id: 'r-vectors-df',
          title: 'Vectors, Matrices & Base `data.frame` Creation, Subsetting (`drop = FALSE` Trap!)',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Named vectors & 2D data.frame columns (lists of equal-length vectors!)', 'CRITICAL Trap: df[, 1] silently drops 2D data.frame down to a 1D vector unless drop = FALSE!!', 'df[rows, cols] vs df[["col"]] vs df$col partial-matching hazard!', 'R 4.0+ stringsAsFactors = FALSE default'],
          shortSummary: 'Build & slice vectors and `data.frame`s cleanly—avoiding R’s notorious **`df[, "col"]` dimension drop (`drop = FALSE`)** and **`df$part` silent partial-matching** bugs!',
          whyImportant: 'TWO LEGENDARY BASE-R DATA FRAME TRAPS: (1) Subsetting **1 column** `df[, cols]` when `length(cols) == 1` **collapses your 2D table silently into a 1D vector** unless `drop = FALSE` (or `tibble`)! (2) **`df$na`** silently matches **`df$name`** via partial matching—use **`df[["na"]]`** in programmatic code!!',
          realWorldUse: 'Clean tabular data pipelines, matrix subsetting in statistics (`drop = FALSE`), and safe dynamic column lookup `df[[col_name]]`.',
          explanation: [
            '**`data.frame`** is internally a named `list` of equal-length column vectors! Safe exact single-column vector lookup uses **`df[["col"]]`** (NEVER partial-matching `df$col` inside functions!).',
            '**`drop = FALSE`**: `df[rows, selected_cols, drop = FALSE]` ALWAYS keeps a `data.frame` cleanly even if `length(selected_cols) == 1` (preventing downstream `nrow(sub)` returning **`NULL`**!!).'
          ],
          howItWorks: 'Since **R 4.0**, `data.frame(..., stringsAsFactors = FALSE)` is finally default—strings no longer turn into integer factors silently!',
          syntax: 'sub <- df[df$pts > 10, "name", drop = FALSE]\ncol_vec <- df[["pts"]]',
          keyRules: ['ALWAYS pass `drop = FALSE` when subsetting `df[, cols]` or matrices `mat[, idx]` with variable column lists!', 'Use `df[["col"]]` (exact) instead of `df$col` (dangerous partial prefix matching!) inside reusable functions.', 'Check `is.data.frame` / column presence cleanly before indexing dynamic columns.'],
          commonMistakes: ['Writing `sub <- df[, cols]; nrow(sub)` failing with `NULL` (`if (nrow(sub) > 0)` CRASHES!) whenever `cols` happens to hold only 1 column name!!', 'Writing `df$val` when column is `value` silently matching and returning wrong columns!'],
          terminology: [
            { term: 'drop = FALSE Dimension Guard', definition: 'Prevents `df[, 1]` or `mat[1, ]` from silently collapsing a 2D table/matrix into a 1D vector lacking `nrow`/`ncol`.' },
            { term: 'Partial Matching ($)', definition: 'Dangerous base-R `$` behavior matching `df$n` to `df$name` if exact `"n"` is absent—avoided completely by `df[["n"]]`.' }
          ],
          code: 'df <- data.frame(name = c("ada", "bob"), pts = c(20L, 10L))\nsub1 <- df[, "name", drop = FALSE]\nvec1 <- df[["pts"]]\ncat(nrow(sub1), is.data.frame(sub1), sum(vec1), "\\n")',
          expectedOutput: '2 TRUE 30',
          lineByLine: [{ line: 'sub1 <- df[, "name", drop = FALSE]', explanation: 'Preserves 2D `data.frame` shape (`nrow == 2`) instead of collapsing to 1D character vector!' }],
          exercise: {
            title: 'Dimension-Safe `data.frame` Filter & Exact Column Lookup',
            question: 'Create `df <- data.frame(id = c(1L, 2L, 3L), tag = c("go", "r", "go"), pts = c(10L, 25L, 15L))`. Filter `sub <- df[df[["tag"]] == "go", c("id", "pts"), drop = FALSE]` and print `nrow(sub)` + `sum(sub[["pts"]])` -> `"2 25"`.',
            requirements: ['Use exact [["col"]] indexing and drop = FALSE cleanly'],
            starterCode: 'df <- data.frame(id = c(1L, 2L, 3L), tag = c("go", "r", "go"), pts = c(10L, 25L, 15L))\n# Subset rows where tag == "go" keeping c("id", "pts") with drop = FALSE\n',
            hint: 'sub <- df[df[["tag"]] == "go", c("id", "pts"), drop = FALSE]\ncat(nrow(sub), sum(sub[["pts"]]), "\\n")',
            testCases: [{ input: '(none)', expectedOutput: '2 25' }],
            solutionCode: 'df <- data.frame(id = c(1L, 2L, 3L), tag = c("go", "r", "go"), pts = c(10L, 25L, 15L))\nsub <- df[df[["tag"]] == "go", c("id", "pts"), drop = FALSE]\ncat(nrow(sub), sum(sub[["pts"]]), "\\n")',
            solutionExplanation: 'Even if `"id"` were removed leaving 1 column, `drop = FALSE` keeps `nrow(sub)` safely intact!'
          },
          mcqs: [
            { q: 'Why does `sub <- df[, cols]; if (nrow(sub) > 0) ...` suddenly crash with `"argument is of length zero"` when `cols = "score"` (1 column)?', opts: ['Empty column', 'Base `data.frame` defaults `drop = TRUE`, collapsing a 1-column slice into a 1D vector whose `nrow()` is **`NULL`**! Fix with `drop = FALSE` or `tibble`!', 'Memory overflow', 'Needs list'], ans: 1, exp: 'Every `tibble` defaults `drop = FALSE` automatically cleanly fixing this classic base-R pitfall!' },
            { q: 'Notice `df <- data.frame(score = 10); df$sc`: what surprising value prints in default R?!', opts: ['Error', '`10`!! `$` silently partial-matches `"sc"` to `"score"`, creating silent bugs—write `df[["sc"]]` (strict) or set `options(warnPartialMatchDollar = TRUE)`!', 'NA', 'FALSE'], ans: 1, exp: 'Turn on `warnPartialMatchDollar = TRUE` AND always use `[[...]]` in functions!' },
            { q: 'Notice R’s `data.frame` internals: calling `length(df)` returns WHAT — number of ROWS or number of COLUMNS?!', opts: ['nrow(df)', '**Number of COLUMNS (`ncol(df)`)** because a `data.frame` is stored internally as a list of column vectors!', 'Total cells', 'Throws Error'], ans: 1, exp: 'Use explicit `nrow(df)` and `ncol(df)` for crystal-clear code!' },
            { q: 'What changed cleanly in **R 4.0** regarding `data.frame(name = c("a", "b"))`?', opts: ['No factors exist', '`stringsAsFactors = FALSE` finally became the default cleanly (R 3.x silently turned strings into integer factors!!)!', 'Became immutable', 'Converted to tibble'], ans: 1, exp: 'Huge relief upgrading legacy R scripts to R 4+.' },
            { q: 'Notice filtering `df[df$pts > 10, ]` when `df$pts` contains an **`NA`**: what sneakily appears inside the filtered rows?!', opts: ['Skipped automatically', 'R turns every `NA` row into an all-`NA` phantom row in `df`!! Use `which(df$pts > 10)` or `subset(df, pts > 10)` / `dplyr::filter`!', 'Throws Error', 'Drops all rows'], ans: 1, exp: 'CLASSIC base-R bug: `c(TRUE, NA)[c(1, 2)]` inserts `NA` rows unless wrapped in `which(...)` or `dplyr::filter`!' }
          ]
        },
        {
          id: 'r-strings-stringr',
          title: 'Strings, Vectorized Formatting (`sprintf`, `paste0`), `trimws` & Escaping Backslashes',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['paste(..., sep="") vs paste0(...) vs collapse="," vectorized joins!', 'sprintf("%s=$%d.%02d", k, d, c) vectorized C formatting', 'R 4.0+ Raw Strings r"(...)" avoiding backslash hell!', 'startsWith / endsWith / grepl(..., fixed = TRUE)'],
          shortSummary: 'Vectorize string assembly cleanly via `paste0(..., collapse = ",")`, format tables rapidly with **`sprintf`**, and write readable regex/Windows paths using **R 4.0+ raw strings `r"(...)"`**!',
          whyImportant: 'Confusing `sep` vs `collapse` inside `paste(c("a", "b"), sep = ",")` prints `"a" "b"` (vector of 2 strings, NOT `"a,b"`!!)—use **`collapse = ","`** to join one vector into a single string!',
          realWorldUse: 'Clean CSV/SQL string construction, `r"(\\d+)"` raw regex strings (R 4+), and vectorized chart labels (`sprintf`).',
          explanation: [
            '**`paste` `sep` vs `collapse`**: `sep` joins multiple separate vector arguments element-wise (`paste0(letters[1:2], 1:2)` -> `"a1", "b2"`); **`collapse`** collapses ONE vector into a single length-1 scalar string (`paste(xs, collapse = ",")`!).',
            '**R 4.0 Raw Strings**: `r"(\\d+\\.\\d+)"` (or `r"[C:\\path]"`) avoids writing quadruple backslashes cleanly!'
          ],
          howItWorks: '`startsWith(vec, "/api/")` and `grepl(pat, vec, fixed = TRUE)` operate in fast vectorized C without compiling full regexes.',
          syntax: 'joined <- paste(c("a", "b"), collapse = ",")\npat <- r"(\\d+\\.\\d+)"',
          keyRules: ['Use `collapse = ","` when collapsing a character vector into a single string.', 'Use R 4.0+ raw strings `r"(...)"` for backslashes and regular expressions.', 'Pass `fixed = TRUE` to `grep`/`grepl`/`sub`/`gsub` whenever matching plain substrings rather than regexes!'],
          commonMistakes: ['Writing `paste(c("a", "b", "c"), sep = ",")` expecting `"a,b,c"` (still returns length-3 vector `c("a", "b", "c")`—needs **`collapse = ","`**!!).'],
          terminology: [{ term: 'paste sep vs collapse', definition: '`sep` combines parallel vectors element-by-element; `collapse` folds elements of the output vector into ONE string.' }],
          code: 'tags <- paste0("v", 1:3)\ncsv <- paste(tags, collapse = "|")\nsafe_ok <- startsWith("/api/v1", "/api/")\ncat(csv, safe_ok, sprintf("$%d.%02d", 4L, 5L), "\\n")',
          expectedOutput: 'v1|v2|v3 TRUE $4.05',
          lineByLine: [{ line: 'paste(tags, collapse = "|")', explanation: 'Folds 3-element vector cleanly into single `"v1|v2|v3"` scalar string!' }],
          exercise: {
            title: 'Vectorized Label Format & Exact Substring Check',
            question: 'Given `ids <- c(1L, 7L, 12L)`, format zero-padded labels cleanly via `sprintf("u%02d", ids)`, collapse with `","`, and print `"u01,u07,u12"`.',
            requirements: ['Use vectorized sprintf("%02d") and paste(..., collapse = ",")'],
            starterCode: 'ids <- c(1L, 7L, 12L)\n# Format as "u01,u07,u12" in vectorized R cleanly\n',
            hint: 'cat(paste(sprintf("u%02d", ids), collapse = ","), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: 'u01,u07,u12' }],
            solutionCode: 'ids <- c(1L, 7L, 12L)\ncat(paste(sprintf("u%02d", ids), collapse = ","), "\\n", sep = "")',
            solutionExplanation: '`sprintf` applies format masks cleanly over entire vectors simultaneously in C!'
          },
          mcqs: [
            { q: 'Why does `paste(c("go", "r", "py"), sep = "-")` fail to return `"go-r-py"`?!', opts: ['Hyphen is magic', '`sep` separates multiple arguments—collapsing ONE vector into 1 string requires **`collapse = "-"`**!', 'Strings read-only', 'Needs paste0'], ans: 1, exp: '`paste(v, collapse = ",")` is R’s equivalent of `.join(",")`.' },
            { q: 'What bug hits `paste(c("a", NA_character_, "c"), collapse = ",")` cleanly in R?', opts: ['Drops NA', 'Turns `NA` silently into literal string **`"NA"`** (`"a,NA,c"`)! Wrap `stringr::str_c` (`NA` propagates safely) or filter `!is.na(x)` first!', 'Throws Error', 'Stops at NA'], ans: 1, exp: 'Base `paste` coerces `NA` into literal `"NA"` text — subtle data corruption bug if missed!' },
            { q: 'What R 4.0+ syntax lets you write Windows paths & regex `\\d+` without double-escaping backslashes?', opts: ['@"..."', '`r"(...)"` (e.g. `r"(\\d+\\.\\d+)"`)!', 'raw("...")', '`...`'], ans: 1, exp: 'Delimiters like `r"[...]"`, `r"{...}"`, `r"--(...)--"` avoid quote collisions too!' },
            { q: 'Compare `grepl(".", c("a.b", "axb"))` vs `grepl(".", c("a.b", "axb"), fixed = TRUE)`:', opts: ['Identical', 'First matches **BOTH** (`TRUE TRUE` because `.` is regex wildcard!), whereas `fixed = TRUE` matches ONLY literal dot (`TRUE FALSE`)!', 'Both false', 'Error'], ans: 1, exp: 'Always include `fixed = TRUE` for literal substring tests!' },
            { q: 'What does `nchar("café")` count vs Python/Lua byte count?', opts: ['Bytes', 'Character code points (`4`) cleanly by default (pass `type = "bytes"` explicitly when needing byte size `5`)!', 'UTF-16 units', 'Words'], ans: 1, exp: 'Note `nchar(NA)` returns `NA` (use `nzchar(s)` carefully because `nzchar(NA)` returns `TRUE`!!).' }
          ]
        },
        {
          id: 'r-conditionals-ifelse',
          title: 'Scalar `if`/`else` vs Vectorized `ifelse` & Strict `dplyr::if_else` / `case_when`',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Scalar if (length-1 boolean!) vs vectorized ifelse(cond_vec, yes, no)', 'R 4.2+ error on length > 1 inside scalar if (...)!', 'Classic base ifelse() traps (strips Date class & coerces mixed types!)', 'Type-strict dplyr::if_else & case_when'],
          shortSummary: 'Distinguish scalar **`if`/`else`** from vectorized **`ifelse(...)`**, understand why base `ifelse()` strips `Date` classes silently, and use strict **`dplyr::if_else`/`case_when`**.',
          whyImportant: 'NOTORIOUS BASE-R TRAP: **`ifelse(flag, Sys.Date(), Sys.Date() + 1)`** turns your `Date` objects into raw **integer numbers (`19800`)** stripping their `Date` class!! Always use **`dplyr::if_else`** or **`case_when`** for type-safe vectorized columns!',
          realWorldUse: 'Safe `dplyr::mutate(..., tier = case_when(...))` column transforms, conditional vector cleaning, and scalar checks.',
          explanation: [
            '**Scalar `if (cond)`**: strictly checks a length-1 `TRUE`/`FALSE` (`R 4.2+` cleanly throws an error if `length(cond) > 1`, preventing silent bugs!). Wait: NEVER write `if (x > 0 && y > 0)` with `&` vs `&&` cleanly: **`&&` / `||` scalar short-circuit**, **`&` / `|` vectorized**!',
            '**`ifelse` vs `dplyr::if_else`**: base `ifelse()` drops classes (`Date`/`factor`) and silently coerces types (`1` -> `"1"`); `dplyr::if_else()` enforces matching branch types and preserves classes & attributes cleanly!'
          ],
          howItWorks: '`switch(key, dev = 8080L, prod = 443L, 80L)` switches string keys cleanly in O(1) with a trailing unnamed default value.',
          syntax: 'label <- ifelse(scores >= 50, "PASS", "FAIL")\n# Note && scalar short-circuit vs & element-wise!',
          keyRules: ['Use `&&` / `||` ONLY inside scalar `if (...)` checks; use `&` / `|` ONLY for vectorized logical masks (`v > 0 & v < 10`).', 'Check `!is.na(x)` inside scalar `if` guards before comparing (`length(x) == 1 && !is.na(x) && x > 0`).', 'Prefer `dplyr::if_else` / `dplyr::case_when` over base `ifelse()` in data frames to protect `Date`/`factor` types.'],
          commonMistakes: ['Writing `df[df$a > 0 && df$b > 0, ]` (`&&` checks only row 1 or errors in R 4.2+—vectorized filter MUST use single **`&`**!!).', 'Putting `else` on a new line outside `{ ... }` braces at top level causing unexpected end-of-statement syntax errors!'],
          terminology: [
            { term: 'Scalar && vs Vectorized &', definition: '`&&`/`||` inspect strictly 1 scalar boolean with short-circuiting; `&`/`|` compute element-wise boolean vectors.' },
            { term: 'Base ifelse() Class Drop', definition: 'Base `ifelse()` strips `Date`/`POSIXct`/`factor` attributes—fixed cleanly by `dplyr::if_else()`.' }
          ],
          code: 'scores <- c(40, 85, 50)\nmask <- scores >= 50 & !is.na(scores)\ntags <- ifelse(mask, "PASS", "FAIL")\nmode_port <- switch("prod", dev = 3000L, prod = 443L, 80L)\ncat(paste(tags, collapse = ","), mode_port, "\\n")',
          expectedOutput: 'FAIL,PASS,PASS 443',
          lineByLine: [{ line: 'mask <- scores >= 50 & !is.na(scores)', explanation: 'Vectorized single `&` safely produces element-wise mask ignoring any `NA`!' }],
          exercise: {
            title: 'Switch Router & Vectorized Safe Grade Mask',
            question: 'Write `route_code <- function(env) switch(env, prod = 443L, qa = 8443L, 80L)` and `pass <- ifelse(c(90, 45, 70) >= 60 & c(TRUE, TRUE, FALSE), "Y", "N")`. Print `"443 80 Y,N,N"`.',
            requirements: ['Use base switch with fallback default and vectorized & single ampersand mask'],
            starterCode: 'route_code <- function(env) switch(env, prod = 443L, qa = 8443L, 80L)\npass <- ifelse(c(90, 45, 70) >= 60 & c(TRUE, TRUE, FALSE), "Y", "N")\ncat(route_code("prod"), route_code("other"), paste(pass, collapse = ","), "\\n")',
            hint: 'Notice switch(env, ..., default) cleanly handles unknown keys while & evaluates element-wise booleans!',
            testCases: [{ input: '(none)', expectedOutput: '443 80 Y,N,N' }],
            solutionCode: 'route_code <- function(env) switch(env, prod = 443L, qa = 8443L, 80L)\npass <- ifelse(c(90, 45, 70) >= 60 & c(TRUE, TRUE, FALSE), "Y", "N")\ncat(route_code("prod"), route_code("other"), paste(pass, collapse = ","), "\\n")',
            solutionExplanation: 'Remember in R `switch` with a string key: the final UNNAMED argument serves as the default value!'
          },
          mcqs: [
            { q: 'What breaks inside `df[df$pts > 10 && df$active, ]` vs `df[df$pts > 10 & df$active, ]`?', opts: ['Identical', 'Double `&&` is scalar-only (R 4.2+ throws an Error on vector length > 1!); vectorized masking MUST use single **`&`**!', 'Single & crashes', 'Needs dplyr'], ans: 1, exp: '`&` / `|` = vectorized columns; `&&` / `||` = single boolean `if (...)`!' },
            { q: 'Why does `ifelse(flag, as.Date("2026-01-01"), as.Date("2026-01-02"))` return numbers like `20454` in base R?!', opts: ['Epoch bug', 'Base `ifelse` strips S3 class attributes (`Date`, `factor`)! Use **`dplyr::if_else()`** to preserve classes & types cleanly!', 'Needs UTC', 'Wrong format'], ans: 1, exp: 'Classic trap cleanly avoided in Tidyverse pipelines.' },
            { q: 'In R `switch(code, "a" = 1, "b" = 2, 99)`, when does `99` return?', opts: ['Never, 3rd index', 'Whenever `code` matches neither `"a"` nor `"b"` cleanly (trailing unnamed arg is default fallback)!', 'Returns 3rd char', 'Errors'], ans: 1, exp: 'Beware: if `code` is an **integer** `2`, `switch(2, "a", "b")` indexes positionally and has NO fallback!' },
            { q: 'Why did R 4.2+ upgrade `if (c(TRUE, FALSE))` from a warning into a hard runtime ERROR?', opts: ['No reason', 'Old R silently evaluated ONLY element `1` and kept going—hiding broken vectorized/column conditions for years!', 'Multi-threading', 'Shiny fix'], ans: 1, exp: 'Now invalid multi-element `if` conditions fail immediately cleanly.' },
            { q: 'Notice in `if (x > 0) { "A" } \\n else { "B" }`: why does putting `else` on a NEW LINE at top-level REPL throw `unexpected \'else\'`?', opts: ['No newlines in R', 'Top-level parser finishes parsing `if (x > 0) { ... }` at newline when `else` isn’t on the same line as `}` — always write `} else {`!', 'Needs semicolon', 'Only inside functions'], ans: 1, exp: '`}` + `else` on the same line works cleanly both inside functions and top-level REPL!' }
          ]
        },
        {
          id: 'r-loops-vectorization',
          title: 'Loops (`for`, `next`/`break`, `seq_along`), `lapply`/`vapply` & Vectorization',
          chapterTitle: 'Chapter 1: R 4 Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['next (skip) and break (exit) loop control', 'seq_along(x) / seq_len(n) over unsafe 1:length(x)!!', 'Type-safe vapply(xs, fn, numeric(1)) vs untyped sapply!!', 'Vectorized rowSums / colMeans / ifelse beating explicit loops 50x'],
          shortSummary: 'Replace fragile `sapply` & `1:length(x)` loops cleanly with **`seq_along(x)`**, type-safe **`vapply`**, `next`/`break`, and vectorized primitives (`colMeans`, `cumsum`).',
          whyImportant: 'TWO CRITICAL R LOOP TRAPS: (1) **`1:length(empty)` runs `1, 0` (2 bugs on empty input!!)**—always write **`seq_along(xs)`**! (2) **`sapply()` unpredictably returns a `list` on empty input OR a `matrix` OR a `vector`**—in scripts/packages, ALWAYS use strict **`vapply(..., numeric(1))`** (`purrr::map_dbl`)!!',
          realWorldUse: 'Bug-free numeric pipelines (`vapply`, `purrr::map_dbl`), `colSums`/`cumsum`, and safe `seq_along` loops.',
          explanation: [
            '**`vapply` vs `sapply`**: `sapply` guesses the return shape (breaking callers silently when length changes to 0 or 2!). **`vapply(xs, fn, FUN.VALUE = integer(1))`** enforces return length + type guaranteeing deterministic output!',
            'Skip iterations with **`next`** (not `continue`) and exit loops cleanly via **`break`**.'
          ],
          howItWorks: 'Built-in C primitives (`rowSums`, `colMeans`, `cumsum`, `diff`) outperform manual nested R loops by 10–100x.',
          syntax: 'lens <- vapply(words, nchar, integer(1))\nfor (i in seq_along(xs)) { if (xs[i] < 0) next; ... }',
          keyRules: ['ALWAYS use `seq_along(x)` / `seq_len(n)` instead of `1:length(x)` / `1:n`.', 'Use `vapply(xs, fn, type(1))` (or `purrr::map_*`) instead of unpredictable `sapply` inside reusable functions.', 'Use `next` (not `continue`) to skip loop steps.'],
          commonMistakes: ['Writing `for (i in 1:nrow(df))` when `nrow(df) == 0` (runs `i = 1` then `i = 0` crashing on empty data frames!!).', 'Relying on `sapply(xs, fn)` inside pipelines (`list()` returned on `character(0)` crashing `+ 1` math downstream!).'],
          terminology: [{ term: 'vapply vs sapply', definition: '`vapply` requires an explicit template (`numeric(1)`) enforcing uniform output shape even on empty lists, unlike unpredictable `sapply`.' }],
          code: 'words <- c("go", "", "r", "lua")\nkept <- character(0)\nfor (w in words) {\n  if (w == "") next\n  kept <- c(kept, toupper(w))\n}\nlens <- vapply(c("ab", "cde"), nchar, integer(1))\ncat(paste(kept, collapse = ","), paste(lens, collapse = ":"), "\\n")',
          expectedOutput: 'GO,R,LUA 2:3',
          lineByLine: [{ line: 'vapply(c("ab", "cde"), nchar, integer(1))', explanation: 'Enforces exact 1 integer per element even if input vector were empty `character(0)`!' }],
          exercise: {
            title: 'Empty-Safe `vapply` & `seq_along` Filter',
            question: 'Compute `res <- vapply(character(0), nchar, integer(1))` (confirming `length(res) == 0L && is.integer(res)`) AND `xs <- c(2L, 5L, 8L); cs <- cumsum(xs)`. Print `"0 TRUE 2,7,15"`.',
            requirements: ['Use vapply with integer(1) prototype and vectorized cumsum'],
            starterCode: 'res <- vapply(character(0), nchar, integer(1))\ncs <- cumsum(c(2L, 5L, 8L))\ncat(length(res), is.integer(res), paste(cs, collapse = ","), "\\n")',
            hint: 'Notice vapply guarantees integer(0) cleanly on empty input while cumsum runs vectorized prefix sums!',
            testCases: [{ input: '(none)', expectedOutput: '0 TRUE 2,7,15' }],
            solutionCode: 'res <- vapply(character(0), nchar, integer(1))\ncs <- cumsum(c(2L, 5L, 8L))\ncat(length(res), is.integer(res), paste(cs, collapse = ","), "\\n")',
            solutionExplanation: 'Whereas `sapply(character(0), nchar)` returns `list()`, `vapply` reliably preserves exact `integer(0)` type.'
          },
          mcqs: [
            { q: 'Why does `for (i in 1:length(xs))` fail catastrophically when `xs = character(0)` in R?', opts: ['Infinite loop', '`1:0` produces **`c(1, 0)`**, running the loop body TWICE (`i = 1`, `i = 0`) on an EMPTY vector! Always write `seq_along(xs)`!', 'Returns NA', 'Syntax error'], ans: 1, exp: 'Every CRAN static check flags `1:length(...)` / `1:nrow(...)` immediately.' },
            { q: 'What dangerous bug makes `sapply(empty_list, nchar)` fail downstream math compared to `vapply(empty_list, nchar, integer(1))`?', opts: ['Loops slowly', '`sapply` silently drops to returning `list()` when input is empty—crashing numeric ops—whereas `vapply` guarantees **`integer(0)`**!', 'Throws Error', 'Returns matrix'], ans: 1, exp: 'In Tidyverse, `purrr::map_int()` gives the exact same strict safety cleanly!' },
            { q: 'Which keyword skips the rest of the current R loop body cleanly?', opts: ['continue', '`next` (`continue` throws a syntax/symbol error in R!)', 'skip', 'pass'], ans: 1, exp: '`next` + `break` control R loops cleanly.' },
            { q: 'When summing 50 numeric columns in a large `data.frame`, which runs fastest by far cleanly in base R?', opts: ['for col loop', '`colSums(num_df, na.rm = TRUE)` (C-level BLAS/vectorized sweep!)', 'sapply', 'Reduce'], ans: 1, exp: 'Built-in `colSums`/`rowSums`/`colMeans`/`rowMeans` crush explicit R loops cleanly.' },
            { q: 'Even inside `for (x in xs)`, what unexpected coercion strikes if `xs` is a `Date` vector in base R `for`?', opts: ['None', 'Wait: base `for (d in dates)` strips the `Date` class inside `d` (`numeric` epoch days!)—iterate `for (i in seq_along(dates)) { d <- dates[i] }` or `purrr::walk`!', 'Converts to POSIXlt', 'Strings'], ans: 1, exp: 'Obscure classic R gotcha cleanly bypassed by indexing `dates[i]`!' }
          ]
        }
      ]
    },
    {
      id: 'r-m2-core',
      title: 'Module 2: Functions, Factors, Tidyverse (`dplyr`/`ggplot2`), OOP & Errors',
      description: 'Functions & Non-Standard Evaluation, Lists & purrr, Factors (`r-vectors-factors`), Data Wrangling (`r-dplyr-verbs`), Recursion, OOP S3 vs R6, Error Handling (`tryCatch`), and `ggplot2` Grammar (`r-ggplot2-viz`).',
      topics: [
        {
          id: 'r-functions-nse',
          title: 'Functions, `...` Dots, Lazy Arguments & Tidy Evaluation (`{{ col }}`)',
          chapterTitle: 'Chapter 2: Functions, Lists & Data Manipulation',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Implicit last expression vs explicit return()', 'Lazy promise evaluation of R arguments (default params reference other params!)', 'Passing ... forwarding cleanly', 'Tidyverse embrace operator {{ var }} for dplyr functions!'],
          shortSummary: 'Write clean R functions harnessing lazy default expressions (`f(n, vec = numeric(n))`), `...` forwarding, explicit/implicit returns, and Tidyverse **`{{ col }}`** embracing.',
          whyImportant: 'When wrapping `dplyr::summarise(df, avg = mean(col))` inside your own helper `my_avg(df, col)`, passing bare column names FAILS (`object col not found`) unless embraced with **`{{ col }}`** (curly-curly)!!',
          realWorldUse: 'Custom `dplyr` / `ggplot2` wrapper functions (`{{ col }}`), reusable modeling helpers, and `...` argument forwarding.',
          explanation: [
            '**Default Arguments Are Lazy Promises**: `def_fn <- function(x, max_x = length(x))` evaluates `max_x` inside the function’s scope seamlessly cleanly!',
            '**`{{ var }}` (Embrace)**: inside `dplyr`/`ggplot2` wrapper functions (`summary_by <- function(df, grp, val) df |> group_by({{ grp }}) |> summarise(m = mean({{ val }}))`), `{{ col }}` forwards bare unquoted column names safely without `get()`/`eval()` bugs!'
          ],
          howItWorks: 'Prefix `invisible(x)` returns a value cleanly for pipes (`df |> log_shape() |> filter(...)`) WITHOUT spamming console output when assigned or chained!',
          syntax: 'log_n <- function(df) { cat("rows=", nrow(df), "\\n"); invisible(df) }',
          keyRules: ['Use `invisible(df)` on side-effect logging helpers so they drop cleanly inside `|>` pipelines!', 'Embrace bare column args cleanly via `{{ col }}` inside custom Tidyverse functions.', 'Avoid `eval(parse(text = ...))` dynamic string evaluation completely (`{{ }}` / `[[col]]` solve safely!).'],
          commonMistakes: ['Writing `f <- function(df, col) df |> dplyr::select(col)` failing when a column named `col` exists OR failing when `col` is bare unquoted without `{{ col }}`!', 'Using `return(x)` unnecessarily on every final line (`return()` actually incurs an extra call overhead in R—only use `return()` for early exits!).'],
          terminology: [
            { term: 'invisible(x)', definition: 'Returns `x` normally to assignments and `|>` pipes while suppressing auto-printing when called standalone.' },
            { term: 'Curly-Curly ({{ col }})', definition: 'rlang/tidyverse operator forwarding bare unquoted column variables safely into `dplyr` and `ggplot2` verbs.' }
          ],
          code: 'make_scaler <- function(factor = 2) {\n  function(x) x * factor\n}\npeek <- function(x) { cat("n=", length(x), "\\n", sep = ""); invisible(x) }\ndbl <- make_scaler(3)\nres <- c(2, 4) |> peek() |> dbl() |> sum()\ncat("sum=", res, "\\n", sep = "")',
          expectedOutput: 'n=2\nsum=18',
          lineByLine: [{ line: 'invisible(x)', explanation: 'Logs vector size inside the `|>` pipeline while forwarding `c(2, 4)` cleanly downstream!' }],
          exercise: {
            title: 'Pipe-Transparent `invisible` Audit Helper & Lazy Default',
            question: 'Write `clamp_v <- function(v, lo = 0, hi = max(v)) pmin(hi, pmax(lo, v))` harnessing lazy default `hi = max(v)`! Evaluate `clamp_v(c(-5, 3, 12))` (`0,3,12`) and `clamp_v(c(-5, 3, 12), hi = 10)` (`0,3,10`), printing `"0,3,12 | 0,3,10"`.',
            requirements: ['Use lazy default expression referencing earlier parameter v cleanly'],
            starterCode: 'clamp_v <- function(v, lo = 0, hi = max(v)) {\n  # Return pmin(hi, pmax(lo, v))\n  v\n}\ncat(paste(clamp_v(c(-5, 3, 12)), collapse = ","), "|", paste(clamp_v(c(-5, 3, 12), hi = 10), collapse = ","), "\\n")',
            hint: 'pmin(hi, pmax(lo, v))',
            testCases: [{ input: '(none)', expectedOutput: '0,3,12 | 0,3,10' }],
            solutionCode: 'clamp_v <- function(v, lo = 0, hi = max(v)) {\n  pmin(hi, pmax(lo, v))\n}\ncat(paste(clamp_v(c(-5, 3, 12)), collapse = ","), "|", paste(clamp_v(c(-5, 3, 12), hi = 10), collapse = ","), "\\n")',
            solutionExplanation: 'Lazy promises let `hi = max(v)` depend directly on `v` cleanly only when omitted!'
          },
          mcqs: [
            { q: 'Why does returning `invisible(df)` from `assert_valid <- function(df) { stopifnot(nrow(df) > 0); invisible(df) }` shine in R pipelines?', opts: ['Compresses df', 'Prints nothing at REPL when standalone AND passes `df` seamlessly down `df |> assert_valid() |> filter(...)`!', 'Freezes columns', 'Runs C++'], ans: 1, exp: 'Exact idiom used by `readr::write_csv(df, path)` too!' },
            { q: 'Notice `f <- function(a, b = stop("need b")) a * 2; f(5)`: does `stop("need b")` trigger?', opts: ['Yes, immediately', '**NO!** Function defaults are **Lazy Promises** evaluated ONLY if `b` is actually read inside the body!', 'Only in debug', 'Compile error'], ans: 1, exp: 'Wait: also watch out inside loop closure factories (`for (i in 1:3) fns[[i]] <- function() i`): call `force(i)` on captured params inside closure constructors if arg wasn’t evaluated yet!!' },
            { q: 'CRITICAL CLOSURE TRAP ABOVE: `make_fn <- function(k) function() k`: if caller invokes `make_fn(x); x <- 99` BEFORE evaluating `k`, use `force(k)` inside `make_fn` so `k` binds immediately cleanly!', opts: ['True!', 'Yes! **`force(arg)`** forces lazy promises inside closure factories before outer arguments mutate cleanly!', 'Not needed in R 4', 'Syntax error'], ans: 1, exp: 'R 3.2 fixed `lapply`/`for` capturing, while `force(arg)` remains essential inside custom closure factories.' },
            { q: 'When writing `my_summary <- function(df, group_col) df |> group_by(...)` in `dplyr`, how do you pass bare unquoted `group_col` cleanly?', opts: ['group_col directly', '`{{ group_col }}` (embrace operator cleanly interpolating unquoted data-mask symbols)!', 'eval(group_col)', 'df$group_col'], ans: 1, exp: 'Never touch slow brittle `eval(parse(text = ...))` hacks.' },
            { q: 'Why do experienced R coders omit `return(ans)` on the final line of a function except for early guards?', opts: ['Forbidden in Tidyverse', 'Every R function automatically returns its last expression, and `return()` adds slight unnecessary function-call dispatch overhead!', 'Drops attributes', 'Only RStudio'], ans: 1, exp: 'Use `return(...)` strictly for early-exit guard clauses cleanly.' }
          ]
        },
        {
          id: 'r-vectors-factors',
          title: 'Categorical `factor`s, `forcats` Reordering & Avoiding Numeric-Factor Traps!',
          chapterTitle: 'Chapter 2: Functions, Lists & Data Manipulation',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['factor levels ordering for plots & regression reference baselines!', 'CATASTROPHIC R TRAP: as.numeric(factor_var) returns level INDICES (1, 2, 3), NOT values ("10", "50")!!', 'Ordered vs unordered factors + unused level pruning (droplevels)', 'forcats (fct_reorder, fct_lump_n, fct_relevel)'],
          shortSummary: 'Control categorical bar-chart ordering and regression baselines via **`factor`s** and **`forcats`**, while NEVER falling for the notorious **`as.numeric(f)`** integer-code trap!',
          whyImportant: 'TOP FAMOUS R DATA BUG: converting **`factor(c("10", "50", "100"))`** straight via **`as.numeric(f)`** returns **`1, 3, 2`** (internal alphabetical level IDs!!) instead of `10, 50, 100`!! Always convert via **`as.numeric(as.character(f))`**!!',
          realWorldUse: 'Ordering bar charts cleanly (`forcats::fct_reorder`), regression reference levels (`fct_relevel`), and strict categorical validation.',
          explanation: [
            '**Safe Numeric Factor Conversion**: `as.numeric(as.character(f))` decodes label strings `"10", "50"` accurately rather than reading integer storage codes!',
            '**`forcats` Clarity**: `fct_relevel(tier, "free")` pins `"free"` cleanly as baseline #1 in `lm()` regressions; `fct_reorder(city, sales)` sorts ggplot bars cleanly by sales instead of A-Z!'
          ],
          howItWorks: 'Assigning an unknown string (`"platinum"`) directly into a factor column turns it silently into **`NA`** (with a warning) unless explicitly expanded via `fct_expand`!',
          syntax: 'vals <- as.numeric(as.character(factor(c("10", "50", "5"))))\nf <- factor(c("low", "high"), levels = c("low", "med", "high"))',
          keyRules: ['ALWAYS convert numeric factors cleanly with `as.numeric(as.character(f))` — NEVER raw `as.numeric(f)`.', 'Set explicit `levels = c(...)` order (never trust default alphabetical locale order across OSes!).', 'Use `forcats::fct_reorder` cleanly before plotting bar/box charts in `ggplot2`.'],
          commonMistakes: ['Calling `as.numeric(f)` on factor `"100", "20"` returning internal factor integer indices `1, 2` silently corrupting numeric models!!', 'Combining two factors with `c(f1, f2)` in R <4.1 turning levels into integer codes (`forcats::fct_c(f1, f2)` is safe!).'],
          terminology: [{ term: 'as.numeric(factor) Trap', definition: 'Because R stores factors as `integer` indices over a `levels` lookup table, bare `as.numeric(f)` returns level positions rather than parsed values!' }],
          code: 'f <- factor(c("100", "20", "5"))\nwrong <- as.numeric(f)\nright <- as.numeric(as.character(f))\ncat("wrong=", paste(wrong, collapse = ","), " right=", paste(right, collapse = ","), "\\n", sep = "")',
          expectedOutput: 'wrong=1,2,3 right=100,20,5',
          lineByLine: [{ line: 'as.numeric(as.character(f))', explanation: 'Extracts exact label strings (`"100","20","5"`) BEFORE parsing numbers accurately!' }],
          exercise: {
            title: 'Explicit-Level Factor Counter & Safe Un-Factoring',
            question: 'Construct `tiers <- factor(c("pro", "free", "pro"), levels = c("free", "pro", "vip"))`, count occurrences via `table(tiers)`, and print `paste(as.integer(table(tiers)), collapse = ",")` -> `"1,2,0"` (preserving zero-count `"vip"` cleanly!).',
            requirements: ['Specify explicit factor levels including empty "vip" category and tabulate with table()'],
            starterCode: 'tiers <- factor(c("pro", "free", "pro"), levels = c("free", "pro", "vip"))\ncnt <- table(tiers)\n# Output counts "1,2,0" cleanly preserving vip = 0!\n',
            hint: 'cat(paste(as.integer(cnt), collapse = ","), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: '1,2,0' }],
            solutionCode: 'tiers <- factor(c("pro", "free", "pro"), levels = c("free", "pro", "vip"))\ncnt <- table(tiers)\ncat(paste(as.integer(cnt), collapse = ","), "\\n", sep = "")',
            solutionExplanation: 'Explicit factor `levels` preserve expected categories with zero counts in tables and plots!'
          },
          mcqs: [
            { q: 'Why does `as.numeric(factor(c("50", "10", "5")))` return **`3, 1, 2`** instead of `50, 10, 5`?!', opts: ['Sorting bug', '`factor` stores integers `1, 2, 3` indexing alphabetical `levels` `c("10", "5", "50")`—ALWAYS write `as.numeric(as.character(f))`!', 'Memory wrap', 'Base-10 issue'], ans: 1, exp: 'Every seasoned R developer remembers `as.numeric(as.character(f))`.' },
            { q: 'Why pass explicit `levels = c("low", "med", "high")` instead of relying on default `factor(vec)`?', opts: ['No reason', 'Default sorts levels alphabetically (`"high", "low", "med"`) AND varies across system locales—explicit `levels` guarantees chart & model ordering!', 'Runs 10x faster', 'Required by R 4'], ans: 1, exp: 'Alphabetical `"High" -> "Low" -> "Medium"` ruins charts and clinical comparisons!' },
            { q: 'Wait—what happens when assigning an unseen value `"ultra"` into `tiers[1] <- "ultra"` on a `factor`?', opts: ['Adds "ultra" level automatically', 'Emits an `"invalid factor level, NA generated"` warning and stores **`NA`** cleanly (`fct_expand` must add new levels first)!', 'Throws Error', 'Converts to character'], ans: 1, exp: 'Strict closed levels act like runtime enums catching unexpected values!' },
            { q: 'After subsetting a factor vector down to 1 group (`sub <- tiers[tiers == "pro"]`), why do unused `"free"`, `"vip"` STILL show on plots unless stripped?', opts: ['Bug in table', 'Subsetting keeps all original `levels` attributes until **`droplevels(sub)`** (or `forcats::fct_drop`) trims unused levels!', 'Global cache', 'Only R 3'], ans: 1, exp: 'Call `droplevels()` when removing categories cleanly before summaries/legends.' },
            { q: 'Which Tidyverse `forcats` helper lumps 40 rare country tags cleanly into `"Other"` keeping ONLY top 5 categories before plotting?', opts: ['fct_top', '`forcats::fct_lump_n(country, n = 5)`', 'fct_slice', 'fct_drop'], ans: 1, exp: '`fct_lump_n` declutters crowded bar charts and regression dummies cleanly.' }
          ]
        },
        {
          id: 'r-lists-purrr',
          title: 'Nested `list`s (`[` vs `[[`), Safely Handling `NULL` Slots & `purrr` Functional Maps',
          chapterTitle: 'Chapter 2: Functions, Lists & Data Manipulation',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Train analogy: list[1] returns a 1-car train (sublist!), list[[1]] returns cargo INSIDE!', 'Named list[["key"]] & list$missing -> NULL safely!', 'Wait: setting lst[["k"]] <- NULL DELETES key `"k"` (`lst["k"] <- list(NULL)` stores NULL!)', 'Type-stable purrr::map_dbl / map_chr / possibly()'],
          shortSummary: 'Master R’s crucial **`list[i]` vs `list[[i]]`** train-car distinction, store or delete `NULL` entries cleanly without off-by-one bugs, and write type-stable **`purrr::map_*`** pipelines.',
          whyImportant: 'Hadley Wickham’s iconic Train Metaphor explains R’s biggest list headache cleanly: **`x[1]` returns a LIST containing 1 element** (1-car train), whereas **`x[[1]]`** (double brackets!) extracts the **ACTUAL element inside**!! Plus assigning `lst[["a"]] <- NULL` **DELETES `"a"`**!',
          realWorldUse: 'Parsing deeply nested API JSON lists (`purrr::pluck`), batch modeling per group (`purrr::map`), and fault-tolerant scraping (`purrr::possibly`).',
          explanation: [
            '**`[` vs `[[`**: write `lst[["host"]]` (double brackets) to pull the `"db"` string cleanly, and `lst[c("host", "port")]` (single brackets) to keep a smaller sub-`list`.',
            '**Deleting vs Setting `NULL`**: `lst$key <- NULL` **removes** `$key` completely! To store an explicit `NULL` value inside a slot, assign `lst["key"] <- list(NULL)`!'
          ],
          howItWorks: '`purrr::map_dbl`, `map_int`, `map_chr` guarantee exact output vector types just like strict `vapply` with cleaner syntax (`~ .x * 2`).',
          syntax: 'host <- cfg[["host"]] # "db"\nsub_cfg <- cfg[c("host", "port")] # list',
          keyRules: ['Use `[[k]]` to extract 1 item out of a `list`; use `[ks]` to keep a sublist.', 'Wrap error-prone per-element work inside `purrr::possibly(fn, otherwise = NA)` so 1 corrupt file doesn’t abort 1,000 items.', 'Remember `lst$k <- NULL` deletes `k`; use `lst["k"] <- list(NULL)` only if you actually want a `NULL` entry kept.'],
          commonMistakes: ['Writing `lst[1] + 5` failing (`non-numeric argument to binary operator`) because `lst[1]` is STILL a `list`, NOT the integer inside `lst[[1]]`!!'],
          terminology: [{ term: 'Single [ vs Double [[ Brackets', definition: '`x[i]` preserves container `list`; `x[[i]]` unwraps and extracts the single element contained at `i`.' }],
          code: 'cfg <- list(host = "api", port = 8080L, tags = list("v1", "v2"))\np1 <- cfg[["port"]]\np2 <- is.list(cfg["port"])\ncfg[["tags"]] <- NULL\ncat(p1, p2, length(cfg), "\\n")',
          expectedOutput: '8080 TRUE 2',
          lineByLine: [{ line: 'cfg[["tags"]] <- NULL', explanation: 'Removes `tags` cleanly dropping `length(cfg)` from `3` down to `2`!' }],
          exercise: {
            title: 'Type-Safe `[[` Extraction & Nested List Safe Pluck',
            question: 'Write `pluck_str <- function(lst, k1, k2, def = "none") { x <- lst[[k1]]; if (is.list(x) && !is.null(x[[k2]])) x[[k2]] else def }`. Test nested `list(user = list(role = "pro"))` and missing `list()` printing `"pro | none"`.',
            requirements: ['Use exact [[...]] double-bracket extraction safely checking is.list and !is.null'],
            starterCode: 'pluck_str <- function(lst, k1, k2, def = "none") {\n  # Safely extract lst[[k1]][[k2]] cleanly returning def on missing\n  def\n}\nd1 <- list(user = list(role = "pro"))\nd2 <- list()\ncat(pluck_str(d1, "user", "role"), "|", pluck_str(d2, "user", "role"), "\\n")',
            hint: 'x <- lst[[k1]]\nif (is.list(x) && !is.null(x[[k2]])) x[[k2]] else def',
            testCases: [{ input: '(none)', expectedOutput: 'pro | none' }],
            solutionCode: 'pluck_str <- function(lst, k1, k2, def = "none") {\n  x <- lst[[k1]]\n  if (is.list(x) && !is.null(x[[k2]])) x[[k2]] else def\n}\nd1 <- list(user = list(role = "pro"))\nd2 <- list()\ncat(pluck_str(d1, "user", "role"), "|", pluck_str(d2, "user", "role"), "\\n")',
            solutionExplanation: 'Remember in R trying `NULL[["role"]]` returns `NULL`, YET indexing non-list vector fails unless guarded cleanly (`is.list(x)` / `purrr::pluck`).'
          },
          mcqs: [
            { q: 'Using the Train Metaphor for `x <- list(a = 10, b = 20)`: what does `x[1]` vs `x[[1]]` return?', opts: ['Both 10', '`x[1]` returns a **1-element `list(a = 10)`** (1-car train); `x[[1]]` pulls out bare **`10`**!', 'x[[1]] errors', 'Both lists'], ans: 1, exp: 'Think: `[ ]` selects cars of the train; `[[ ]]` pulls out the cargo inside one car!' },
            { q: 'What happens to `lst <- list(a = 1, b = 2)` right after executing `lst[["a"]] <- NULL`?', opts: ['Sets a = NULL keeping length 2', '**DELETES `"a"` completely** (now `length(lst) == 1` cleanly—use `lst["a"] <- list(NULL)` to keep slot `"a"` as `NULL`)!', 'Throws Error', 'Changes b'], ans: 1, exp: 'Useful AND dangerous if deleting in a loop—use `lst["a"] <- list(NULL)` if slot keys must stay intact.' },
            { q: 'Which `purrr` helper replaces ugly `tryCatch` wrappers inside `map` loops returning default `NA` whenever 1 item fails?', opts: ['purrr::safe_map', '`purrr::possibly(fn, otherwise = NA)`!', 'purrr::try_all', 'purrr::catch'], ans: 1, exp: 'Keeps batch scraping/API workflows resilient cleanly.' },
            { q: 'Why pick `purrr::map_dbl(xs, mean)` over `lapply(xs, mean)` or `sapply(xs, mean)`?', opts: ['Runs on GPU', '`map_dbl` guarantees a strict **double vector** failing immediately if ANY item returns wrong type/length (`sapply` fails silently)!', 'Skips NAs', 'Faster C'], ans: 1, exp: '`map_dbl`, `map_int`, `map_chr`, `map_lgl` catch type surprises cleanly.' },
            { q: 'Notice JSON list-columns inside modern `tibble`s: how does `purrr::pluck(api, "users", 1, "name", .default = "anon")` handle missing keys?', opts: ['Crashes subscript out of bounds', 'Walks safely returning `.default = "anon"` on ANY missing/NULL hop cleanly without nested `if`s!', 'Creates keys', 'Returns list'], ans: 1, exp: '`purrr::pluck` is R’s clean equivalent to Ruby `dig`!' }
          ]
        },
        {
          id: 'r-dplyr-verbs',
          title: 'Tidyverse Data Wrangling (`dplyr`, `tidyr`): Pipes, Grouped Summaries, `across` & Safe Joins',
          chapterTitle: 'Chapter 2: Functions, Lists & Data Manipulation',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['filter, select, mutate, arrange, summarise, count', 'dplyr 1.1+ .by = col inline grouping (NO accidental leftover rowwise/grouped df traps!!)', 'across(where(is.numeric), ...) multi-column transforms', 'left_join(..., relationship = "many-to-one") catching Cartesian explosion bugs!!'],
          shortSummary: 'Transform tidy tables cleanly via `dplyr` verbs, prefer `.by = group` inline grouping (avoiding sticky `group_by` leaks!), scale columns with `across()`, and prevent duplicate explosions on joins via `relationship =`.',
          whyImportant: 'TWO SILENT ANALYTICS DISASTERS FIXED IN `dplyr 1.1+`: (1) `group_by(a)` leaves your dataframe grouped **silently affecting later `mutate`/`slice` calls** unless `.groups = "drop"` or **`.by = a`** is used! (2) Duplicate lookup keys in `left_join` silently **multiply rows (inflation bug!)** unless checked with **`relationship = "many-to-one"`**!!',
          realWorldUse: 'Production ETL analytics pipelines (`dplyr` + `dbplyr` compiling directly to SQL!), cohort reporting, and bug-free SQL-equivalent merges.',
          explanation: [
            '**`.by = category` (dplyr 1.1+)**: `df |> summarise(total = sum(cents), .by = category)` groups for THAT single verb and automatically ungroups cleanly afterward—zero forgotten `ungroup()` bugs!',
            '**`relationship = "many-to-one"` (dplyr 1.1+)**: passes inside `left_join(orders, users, by = "uid", relationship = "many-to-one")`—aborting immediately if `users` has duplicate `uid` keys instead of silently inflating revenue rows 2x!!'
          ],
          howItWorks: '`base::aggregate` and `merge` solve simple needs zero-dependency (`aggregate(pts ~ cat, df, sum)`), while `dplyr` compiles cleanly across local tibbles, DuckDB (`arrow`), and SQL via `dbplyr`!',
          syntax: 'df |> summarise(tot = sum(pts), .by = cat)\nleft_join(a, b, by = "id", relationship = "many-to-one")',
          keyRules: ['Prefer dplyr 1.1 `.by = ...` over sticky `group_by` (or pass `.groups = "drop"` always on `summarise`).', 'Specify `relationship = "many-to-one"` / `"one-to-one"` on `left_join`s so unexpected duplicate lookup keys NEVER silently inflate metrics!', 'Avoid `rowwise()` unless actually needed (remember to `ungroup()` immediately after `rowwise()`!).'],
          commonMistakes: ['Running `df |> group_by(cat) |> mutate(...)` then forgetting `ungroup()` before sorting/slicing rows across the whole dataset!', 'Joining two tables where lookup key duplicated silently multiplying transaction revenue sums cleanly by 2x!'],
          terminology: [
            { term: 'Inline .by Grouping', definition: 'dplyr 1.1+ per-verb grouping argument returning an ungrouped clean dataframe automatically.' },
            { term: 'Join Relationship Guard', definition: '`relationship = "many-to-one"` assertion aborting immediately if a lookup table contains unexpected duplicate join keys.' }
          ],
          code: 'df <- data.frame(cat = c("api", "dev", "dev"), cents = c(405L, 1505L, 495L))\nagg <- aggregate(cents ~ cat, data = df, FUN = sum)\nagg <- agg[order(agg$cat), ]\ncat(paste(agg$cat, agg$cents, sep = "=", collapse = " "), "\\n")',
          expectedOutput: 'api=405 dev=2000',
          lineByLine: [{ line: 'agg <- aggregate(cents ~ cat, data = df, FUN = sum)', explanation: 'Grouped base-R aggregation returning sorted category totals cleanly with zero external packages.' }],
          exercise: {
            title: 'Grouped Aggregation & Lookup Merge Verification',
            question: 'Given `orders <- data.frame(oid = 1:2, uid = c(10L, 20L))` and `users <- data.frame(uid = c(20L, 10L), name = c("Lin", "Ada"))`, check `!anyDuplicated(users$uid)`, merge via `m <- merge(orders, users, by = "uid"); m <- m[order(m$oid), ]`, and print `paste0(m$oid, ":", m$name, collapse = " ")` -> `"1:Ada 2:Lin"`.',
            requirements: ['Verify !anyDuplicated lookup uniqueness BEFORE merge and sort by oid'],
            starterCode: 'orders <- data.frame(oid = 1:2, uid = c(10L, 20L))\nusers <- data.frame(uid = c(20L, 10L), name = c("Lin", "Ada"))\nstopifnot(!anyDuplicated(users[["uid"]]))\n# Merge on uid, sort by oid, print "1:Ada 2:Lin"\n',
            hint: 'm <- merge(orders, users, by = "uid")\nm <- m[order(m[["oid"]]), ]\ncat(paste0(m[["oid"]], ":", m[["name"]], collapse = " "), "\\n")',
            testCases: [{ input: '(none)', expectedOutput: '1:Ada 2:Lin' }],
            solutionCode: 'orders <- data.frame(oid = 1:2, uid = c(10L, 20L))\nusers <- data.frame(uid = c(20L, 10L), name = c("Lin", "Ada"))\nstopifnot(!anyDuplicated(users[["uid"]]))\nm <- merge(orders, users, by = "uid")\nm <- m[order(m[["oid"]]), ]\ncat(paste0(m[["oid"]], ":", m[["name"]], collapse = " "), "\\n")',
            solutionExplanation: 'Checking `!anyDuplicated` + base `merge` mirrors `dplyr::left_join(..., relationship = "many-to-one")` zero-dep cleanly!'
          },
          mcqs: [
            { q: 'Why did `dplyr 1.1+` introduce `.by = category` right inside `mutate()` and `summarise()`?', opts: ['Faster C++ only', 'Replaces sticky `group_by`—automatically returning a clean **ungrouped** tibble so downstream verbs don’t silently misbehave!', 'Supports factors only', 'SQL required it'], ans: 1, exp: 'Forgetting `ungroup()` after `group_by(x, y)` is historically one of the top R bugs.' },
            { q: 'What silent data corruption stops dead when you add `relationship = "many-to-one"` inside `dplyr::left_join(orders, users, by = "uid")`?', opts: ['Sorts wrong', 'If `users` unexpectedly contains 2 rows for one `uid`, `dplyr` aborts immediately instead of silently doubling `orders` totals!', 'Converts types', 'Drops NAs'], ans: 1, exp: 'Every analytical join on lookup dimensions should state its expected cardinality explicitly!' },
            { q: 'How do you apply `mean(., na.rm = TRUE)` across ALL numeric columns inside `summarise()` without repeating every column name?', opts: ['summarise_all (superseded)', '`summarise(across(where(is.numeric), ~ mean(.x, na.rm = TRUE)))`!', 'lapply cols', 'apply(df, 2)'], ans: 1, exp: '`across()` works seamlessly inside `mutate` and `summarise` with tidyselect helpers (`starts_with`, `where`).' },
            { q: 'Warning on base `merge(a, b)` & `dplyr::left_join` when BOTH tables have `NA` inside the join key column:', opts: ['Never matches NAs', 'Base `merge` (`incomparables = NULL` default) AND old `dplyr` MATCHED `NA == NA` explosively (`M * N` rows!!)—pass **`na_matches = "never"`** in dplyr / `incomparables = NA` in `merge` cleanly!', 'Errors out', 'Ignores columns'], ans: 1, exp: 'HUGE real-world ETL shock: matching two missing-key `NA` rows multiplies garbage rows unless `na_matches = "never"`!' },
            { q: 'How does `tidyr::pivot_longer` / `pivot_wider` relate to tidy data?', opts: ['Plots bars', 'Reshapes wide report columns cleanly into 1 observation-per-row long form for `ggplot2` & `dplyr` (or back wide for tables)!', 'Drops duplicates', 'Compresses CSV'], ans: 1, exp: 'Tidy long tables unlock `ggplot2` aesthetics (`aes(color = metric)`) directly.' }
          ]
        },
        {
          id: 'r-recursion-memoization',
          title: 'Recursion, Stack Limits (`C stack usage`), `Recall` & Tail/DP Rewrites',
          chapterTitle: 'Chapter 2: Functions, Lists & Data Manipulation',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Recursion base cases & self-reference via Recall()', 'R default stack depth (`options("expressions" = 5000)`) — rewrite >1,000 deep iteratively!', 'Memoized environments/lists cleanly (no TCO in R!)', 'Vectorization replacing recursive loops cleanly'],
          shortSummary: 'Build safe recursive algorithms in R using explicit base cases, memoization (`env` or `list`), and `Recall()`, while converting deep >1,000-step chains into iterative loops (since R lacks TCO).',
          whyImportant: 'R executes **zero tail-call optimization** AND caps nested expression recursion tightly (`options("expressions") = 5000`, `C stack usage` limit)—deep linear recursion crashes fast unless converted to iteration or vectorized math!',
          realWorldUse: 'JSON/AST nested list trees (`rapply`), dynamic programming, and anonymous self-recursion via `Recall()`.',
          explanation: [
            '**`Recall(...)`**: calls the enclosing anonymous or renamed function recursively (`fact <- function(n) if (n <= 1) 1 else n * Recall(n - 1)`) cleanly without breaking if the variable gets renamed!',
            'Keep dynamic programming caches in mutable **R Environments (`new.env(hash = TRUE, parent = emptyenv())`)** rather than `list` copies (remember R `list`s copy-on-modify on every assignment—environments update in-place `O(1)`!!).'
          ],
          howItWorks: '`rapply(nested_list, fn, how = "unlist")` recursively applies functions across arbitrarily nested mixed lists safely cleanly in C.',
          syntax: 'memo <- new.env(hash = TRUE, parent = emptyenv())',
          keyRules: ['Use `new.env(parent = emptyenv())` (O(1) reference mutability) or pre-allocated numeric vectors for memo caches instead of growing `list`s!', 'Convert linear recursion > ~500 deep into iterative `while` / `for` or vectorized `Reduce`/`cumsum`.', 'Pass `Recall(...)` inside anonymous recursive helpers so variable renames can’t break self-calls.'],
          commonMistakes: ['Storing DP memo inside a `list` inside recursion expecting reference updates (`list` Copy-on-Modify isolates updates strictly to child frames!!).', 'Recursing 10,000 frames hitting `"evaluation nested too deeply: infinite recursion"`!'],
          terminology: [
            { term: 'O(1) Memo Environment', definition: 'Creating `new.env(hash = TRUE, parent = emptyenv())` provides fast hash lookup + reference mutability immune to list Copy-on-Modify.' }
          ],
          code: 'memo <- new.env(hash = TRUE, parent = emptyenv())\nfib <- function(n) {\n  if (n <= 1L) return(n)\n  k <- as.character(n)\n  if (exists(k, envir = memo, inherits = FALSE)) return(memo[[k]])\n  v <- fib(n - 1L) + fib(n - 2L)\n  memo[[k]] <- v\n  v\n}\ncat(fib(10L), "\\n")',
          expectedOutput: '55',
          lineByLine: [{ line: 'new.env(hash = TRUE, parent = emptyenv())', explanation: 'Reference-mutable hash environment avoids `list` Copy-on-Modify during recursion!' }],
          exercise: {
            title: 'Nested List Deep Numeric Sum via `Recall`',
            question: 'Write `deep_sum <- function(x) if (is.list(x)) sum(vapply(x, Recall, numeric(1))) else as.numeric(x)` summing `list(1, list(2, list(3, 4)), 5)` cleanly -> `15`. Print result.',
            requirements: ['Use Recall and vapply(..., numeric(1)) cleanly'],
            starterCode: 'deep_sum <- function(x) {\n  # Recurse via Recall inside vapply(..., numeric(1)) when is.list(x)\n  0\n}\ncat(deep_sum(list(1, list(2, list(3, 4)), 5)), "\\n")',
            hint: 'if (is.list(x)) sum(vapply(x, Recall, numeric(1))) else as.numeric(x)',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: 'deep_sum <- function(x) {\n  if (is.list(x)) sum(vapply(x, Recall, numeric(1))) else as.numeric(x)\n}\ncat(deep_sum(list(1, list(2, list(3, 4)), 5)), "\\n")',
            solutionExplanation: '`Recall` invokes the enclosing function cleanly regardless of external binding name!'
          },
          mcqs: [
            { q: 'Why did `fib` store cached subproblems in `new.env(parent = emptyenv())` instead of passing a `list()`?', opts: ['Environments allow integer keys directly', '`list` uses Copy-on-Modify value semantics so edits inside recursive child calls vanish cleanly on return—`environment` mutates by reference in O(1)!', 'Faster sort', 'Lists cap at 100'], ans: 1, exp: 'Remember `inherits = FALSE` cleanly when checking `exists(k, envir = memo, inherits = FALSE)`!' },
            { q: 'Why include `parent = emptyenv()` when creating an empty hash environment cache (`new.env(parent = emptyenv())`)?', opts: ['Mandatory syntax', 'Prevents accidental lookups leaking up into global variables like `"c"`, `"mean"`, or `"T"` (`exists("c", env)` returns TRUE if inherited!!)!', 'Smaller bytes', 'No GC needed'], ans: 1, exp: 'CRITICAL R hash-env trap: always set `parent = emptyenv()` and `inherits = FALSE`!' },
            { q: 'What crash halts a naive 8,000-level recursive function in R even if written in tail-call position?', opts: ['No crash, R does TCO', '`Error: evaluation nested too deeply: infinite recursion` (`options("expressions")` limit, ZERO tail-call elimination in R)!', 'Out of heap RAM', 'Returns NA'], ans: 1, exp: 'Rewrite >500-frame linear recursion cleanly as an iterative loop or vectorized expression.' },
            { q: 'How does R’s built-in `Recall(n - 1)` help cleanly inside recursive lambdas?', opts: ['Caches prior return value', 'Refers cleanly to the currently executing function itself even inside anonymous `function(n) ...` or after renaming!', 'Unwinds stack', 'Runs in C'], ans: 1, exp: 'Prevents breaking recursion if `fn2 <- fn; rm(fn)` happens!' },
            { q: 'Notice `rapply(tree, fn, how = "unlist")` in base R: what does it solve concisely?', opts: ['Sorts tables', 'Recursively visits every leaf element across arbitrarily nested lists and collects results flat cleanly!', 'Reads CSVs', 'Binds rows'], ans: 1, exp: 'Great built-in shortcut for tree transformations cleanly.' }
          ]
        },
        {
          id: 'r-s3-r6-oop',
          title: 'OOP in R: S3 Lightweight Generic Dispatch vs Encapsulated Stateful `R6` Classes',
          chapterTitle: 'Chapter 2: Functions, Lists & Data Manipulation',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['S3 class(x) <- "Class" + UseMethod("fn") generic dispatch (lm, print, summary)', 'Always verify inputs inside clean new_MyClass() validator!', 'Why base R OOP lacks reference mutation -> use R6 for stateful DB pools / APIs!', 'S3 fallback .default method cleanly'],
          shortSummary: 'Choose R’s universal lightweight **S3** generic dispatch (`UseMethod`) for statistical/model objects, or **R6** (`R6Class`) whenever encapsulated reference-mutable state (`conn$close()`) is genuinely needed.',
          whyImportant: 'Knowing **S3 vs R6**: statistical models (`lm`, `glm`) use functional immutable **S3** generics (`print.lm`, `predict.lm`), whereas live stateful resources (`DBI` connections, Shiny session managers, rate limiters!) require **R6** reference semantics!',
          realWorldUse: 'Writing `print.my_model()` & `predict.my_model()` S3 methods in tidyverse packages, R6 stateful `HttpClient` / Shiny stores.',
          explanation: [
            '**S3 OOP**: attach a string class tag (`structure(list(x = x), class = "tag")`) and define generic `fmt <- function(o, ...) UseMethod("fmt")` + `fmt.tag <- function(o, ...) ...` + `fmt.default`!',
            '**R6 OOP**: provides classic encapsulated `public`/`private` methods with **in-place reference mutability** (`$self` modifications don’t trigger full Copy-on-Modify clones!).'
          ],
          howItWorks: 'Always provide a constructor helper (`new_tag()`) enforcing invariant validation cleanly so callers don’t forge invalid `structure(...)` objects!',
          syntax: 'fmt <- function(x, ...) UseMethod("fmt")\nfmt.tag <- function(x, ...) paste0("#", x[["label"]])',
          keyRules: ['Follow tidy S3 naming strictly (`new_foo` constructor, `validate_foo` validator, `foo` helper).', 'Include a clear `fmt.default` error handler (`stop("Unsupported class", call. = FALSE)`) on custom generics.', 'Use `R6` (not ad-hoc environments) when you genuinely need mutable reference state with private encapsulation.'],
          commonMistakes: ['Naming an unrelated plain helper function with a dot like `plot.data()` (`UseMethod("plot")` treats `.data` as S3 dispatch method for class `"data"`!! Always name plain helpers cleanly with `snake_case`, reserving `.` for S3 methods!).'],
          terminology: [
            { term: 'S3 Dot Naming Rule', definition: 'In R, `generic.ClassName` defines S3 method dispatch—avoid dots inside non-S3 helper names (`my_plot`, NOT `plot.my`)!' }
          ],
          code: 'fmt <- function(x, ...) UseMethod("fmt")\nfmt.badge <- function(x, ...) paste0("#", tolower(x[["name"]]))\nfmt.default <- function(x, ...) "PLAIN"\nnew_badge <- function(name) structure(list(name = name), class = "badge")\ncat(fmt(new_badge("R4")), fmt(123), "\\n")',
          expectedOutput: '#r4 PLAIN',
          lineByLine: [{ line: 'UseMethod("fmt")', explanation: 'Dispatches automatically to `fmt.badge` for class `"badge"` and `fmt.default` otherwise cleanly!' }],
          exercise: {
            title: 'S3 Polymorphic `describe` Generic Dispatch',
            question: 'Create S3 generic `desc <- function(x, ...) UseMethod("desc")`, `desc.num_box <- function(x, ...) paste0("NUM:", x[["v"]])`, and `desc.default <- function(x, ...) "OTHER"`. Construct `b <- structure(list(v = 42L), class = "num_box")` and print `cat(desc(b), desc("raw"), "\\n")` -> `"NUM:42 OTHER"`.',
            requirements: ['Use UseMethod("desc"), desc.num_box, and desc.default cleanly'],
            starterCode: 'desc <- function(x, ...) UseMethod("desc")\n# Implement desc.num_box and desc.default\nb <- structure(list(v = 42L), class = "num_box")\ncat(desc(b), desc("raw"), "\\n")',
            hint: 'desc.num_box <- function(x, ...) paste0("NUM:", x[["v"]])\ndesc.default <- function(x, ...) "OTHER"',
            testCases: [{ input: '(none)', expectedOutput: 'NUM:42 OTHER' }],
            solutionCode: 'desc <- function(x, ...) UseMethod("desc")\ndesc.num_box <- function(x, ...) paste0("NUM:", x[["v"]])\ndesc.default <- function(x, ...) "OTHER"\nb <- structure(list(v = 42L), class = "num_box")\ncat(desc(b), desc("raw"), "\\n")',
            solutionExplanation: 'Clean extensible polymorphism powers `summary()`, `print()`, and `predict()` across the entire R ecosystem.'
          },
          mcqs: [
            { q: 'Why do R style guides advise `snake_case` (`clean_text`) instead of dots (`clean.text`) for ordinary helper functions?', opts: ['Syntax restriction', 'In R, dots signify **S3 method dispatch** (`generic.Class`)—writing `t.test.clean` looks like an S3 `t.test` method for class `"clean"`!', 'Breaks pipes', 'CRAN forbids _'], ans: 1, exp: 'Reserve `generic.ClassName` naming exclusively for real S3 methods!' },
            { q: 'When should an R engineer reach for `R6` (`R6::R6Class`) instead of S3 lists?', opts: ['For regression coefficients', 'When modeling **reference-mutable** stateful objects (connections, UI stores, rate limiters) needing `$private` encapsulation without Copy-on-Modify!', 'Always faster math', 'S3 lacks inheritance'], ans: 1, exp: 'Wait: R6 powers Shiny modules, Torch, and `httr2`/`processx` internally cleanly!' },
            { q: 'Notice calling `UseMethod("summary")` on `obj` whose class vector is `c("xgb", "model")`: how does inheritance work in S3?', opts: ['No inheritance', 'Walks `c("xgb", "model")` left-to-right trying `summary.xgb`, then `summary.model`, then `summary.default` (and `NextMethod()` delegates upward)!', 'Alphabetical', 'Throws error'], ans: 1, exp: 'Simple, transparent vector-based subclass dispatch.' },
            { q: 'Wait—what about **S4** vs **S7** (`new_class`) in R?', opts: ['S4 deleted', '**S4** adds formal strict slot validation used heavily in Bioconductor; **`S7`** is the modern R Consortium successor uniting S3 simplicity with S4 type safety!', 'Identical to R6', 'Only Python'], ans: 1, exp: 'Knowing S3 + R6 + S7 intuition completes modern R OOP mastery.' },
            { q: 'Inside `new_account <- function(cents) { stopifnot(is.integer(cents), cents >= 0L); structure(...) }`, why separate validator from low-level constructor?', opts: ['Slows creation', 'Follows *Advanced R* S3 best practice: fast internal `new_` + strict caller `validate_` preventing forged invalid objects cleanly!', 'Required by UseMethod', 'Avoids list'], ans: 1, exp: 'Clean separation keeps library constructors both fast and validated.' }
          ]
        },
        {
          id: 'r-errors-trycatch',
          title: 'Conditions & Error Handling (`tryCatch`, `withCallingHandlers`, `stop`, `rlang::abort`)',
          chapterTitle: 'Chapter 2: Functions, Lists & Data Manipulation',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['stop("msg", call. = FALSE) vs rlang::abort() clean errors', 'tryCatch(..., error = ..., finally = ...) unwinding handlers', 'why check !is.na / tryCatch carefully around warnings too!', 'Returning clean fallback or typed error objects'],
          shortSummary: 'Catch failures reliably with **`tryCatch`** + **`finally`** cleanup, convert subtle coercion warnings (`warning =`) when parsing matters, and signal clear errors cleanly via `stop(..., call. = FALSE)` / `rlang::abort`.',
          whyImportant: 'Notice **`as.numeric("abc")`** does NOT throw an error—it emits a **WARNING** and returns **`NA`**! Wrapping **`tryCatch(..., warning = ..., error = ...)`** lets critical parsers intercept BOTH silent coercion warnings and hard errors!!',
          realWorldUse: 'Bulletproof batch CSV/API pipelines (`tryCatch` + `finally = close(con)`), Shiny error alerts, and clean `rlang::abort` packages.',
          explanation: [
            '**`tryCatch(expr, error = function(e) ..., finally = ...)`**: handles thrown `stop()` errors and runs `finally` reliably on both success and failure (also consider `on.exit(close(con), add = TRUE)` inside functions!).',
            'Remember in functions opening resources (`file`, `DBI`), **`on.exit(cleanup(), add = TRUE)`** guarantees cleanup cleanly—just ALWAYS pass **`add = TRUE`** so registering a second `on.exit` doesn’t overwrite the first one!!'
          ],
          howItWorks: '`stop("msg", call. = FALSE)` hides cluttered internal call dumps while `conditionMessage(e)` reads error strings safely.',
          syntax: 'tryCatch(stop("boom"), error = function(e) paste0("ERR:", conditionMessage(e)))',
          keyRules: ['ALWAYS include `add = TRUE` inside **`on.exit(cleanup(), add = TRUE)`** (default `add = FALSE` overwrites prior cleanups silently!!).', 'Use `tryCatch` with explicit `error = function(e)` (never bare `try(..., silent = TRUE)` masking real bugs everywhere!).', 'Remember `as.numeric("abc")` triggers a `warning`, NOT an `error`—handle both `is.na` AND `warning =` where needed.'],
          commonMistakes: ['Writing two `on.exit(a()); on.exit(b())` lines WITHOUT `add = TRUE` causing `a()` to be SILENTLY DROPPED!!', 'Calling bare `try(risky())` without inspecting `inherits(res, "try-error")` cleanly!'],
          terminology: [
            { term: 'on.exit(..., add = TRUE) Rule', definition: 'Registers scoped exit cleanup cleanly; omitting `add = TRUE` overwrites any previously registered `on.exit` in that function!' }
          ],
          code: 'safe_div <- function(a, b) {\n  tryCatch({\n    if (b == 0) stop("div0", call. = FALSE)\n    a / b\n  }, error = function(e) paste0("ERR:", conditionMessage(e)))\n}\ncat(safe_div(20, 4), safe_div(20, 0), "\\n")',
          expectedOutput: '5 ERR:div0',
          lineByLine: [{ line: 'conditionMessage(e)', explanation: 'Extracts exact clean error message from condition object `e` reliably!' }],
          exercise: {
            title: 'Zero-Silent-Warning Strict Parser + `tryCatch` `finally`',
            question: 'Write `strict_int <- function(s) tryCatch({ as.integer(s) }, warning = function(w) -1L, error = function(e) -1L)`. Test `"42"` (`42`) and `"bad"` (`-1` because `as.integer("bad")` emits a warning caught cleanly!). Print `"42 -1"`.',
            requirements: ['Catch BOTH warning = and error = handlers in tryCatch cleanly'],
            starterCode: 'strict_int <- function(s) {\n  # Use tryCatch converting any warning or error on as.integer(s) to -1L\n  -1L\n}\ncat(strict_int("42"), strict_int("bad"), "\\n")',
            hint: 'tryCatch(as.integer(s), warning = function(w) -1L, error = function(e) -1L)',
            testCases: [{ input: '(none)', expectedOutput: '42 -1' }],
            solutionCode: 'strict_int <- function(s) {\n  tryCatch(as.integer(s), warning = function(w) -1L, error = function(e) -1L)\n}\ncat(strict_int("42"), strict_int("bad"), "\\n")',
            solutionExplanation: 'Intercepting `warning =` prevents `"NAs introduced by coercion"` from silently letting bad text slip downstream.'
          },
          mcqs: [
            { q: 'CRITICAL CLEANUP BUG: inside a function `f()`, if you write `on.exit(close(con)); ... on.exit(unlink(tmp))` WITHOUT `add = TRUE`, what happens on exit?!', opts: ['Both run', '`unlink(tmp)` OVERWRITES `close(con)`, leaking the open DB/file handle!! ALWAYS pass **`add = TRUE`**!', 'Throws Error', 'Runs reversed'], ans: 1, exp: 'R 3.5+ even added `after = FALSE` for LIFO cleanup ordering (`withr::defer` is even nicer cleanly!).' },
            { q: 'Why did `tryCatch(as.numeric("12px"), error = function(e) -1)` STILL return `NA` instead of `-1`?!', opts: ['tryCatch broken', '`as.numeric("12px")` emits a **`warning`**, NOT an `error`—add `warning = function(w) ...` or check regex first!', 'Returns 12', 'Needs inherits'], ans: 1, exp: 'R separates `message`, `warning`, and `error` cleanly in its condition system.' },
            { q: 'How do `withCallingHandlers` and `tryCatch` differ cleanly in advanced R condition handling?', opts: ['Identical', '`tryCatch` unwinds/aborts execution where `tryCatch` sits (like try/catch), whereas `withCallingHandlers` handles logs/warnings in-place and RESUMES cleanly!', 'withCallingHandlers catches errors without exiting', 'Both restart'], ans: 1, exp: '`withCallingHandlers` is ideal for logging/suppressing specific messages without interrupting calculations.' },
            { q: 'Why include `call. = FALSE` inside `stop("Port must be > 0", call. = FALSE)` (or use `rlang::abort`)?', opts: ['Skips stack completely', 'Prints clear readable message (`Error: Port must be > 0`) instead of confusing raw `Error in inner_helper(...) :` noise!', 'Faster runtime', 'Avoids catch'], ans: 1, exp: 'Clean error messages dramatically speed up debugging for notebook & Shiny users.' },
            { q: 'When capturing `res <- try(risky(), silent = TRUE)`, what MUST follow before using `res`?', opts: ['is.null(res)', '`if (inherits(res, "try-error")) ...` (bare `try()` wraps failure as a `"try-error"` string instead of `NULL` — `tryCatch` is clearer!)', 'is.na(res)', 'length(res) == 0'], ans: 1, exp: 'Prefer `tryCatch` over legacy `try(..., silent = TRUE)` everywhere cleanly.' }
          ]
        },
        {
          id: 'r-ggplot2-viz',
          title: 'Grammar of Graphics (`ggplot2`): Aesthetics (`aes`), Geoms, Facets & Clean Themes',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['3 core layers: Data + aes() Mapping + geom_*()', 'CRITICAL Trap: setting fixed color INSIDE vs OUTSIDE aes() (`aes(color = "blue")` = RED BUG!!)', 'Note + (plus) chains ggplot2 layers, NOT |> pipe!!', 'Faceting (facet_wrap), fct_reorder bars & accessible palettes (viridis)'],
          shortSummary: 'Build publication-grade visualizations with **`ggplot2`** (`data + aes + geom_*`), combine layers cleanly with **`+`**, sort bars with `fct_reorder`, and avoid the `aes(color = "blue")` red-bars trap!',
          whyImportant: 'TOP CLASSIC GGPLOT2 TRAP: writing **`geom_point(aes(color = "blue"))`** paints points **SALMON RED** and adds a weird `"blue"` legend!! Fixed visual colors ALWAYS go **OUTSIDE `aes()`** (`geom_point(color = "blue")`)—INSIDE `aes()` maps *data column variables*!!',
          realWorldUse: 'Scientific publication figures, executive dashboards, Quarto/R Markdown visual storytelling, and interactive Plotly wrappers.',
          explanation: [
            '**Mapping vs Setting**: variables (`aes(x = gdp, y = lifeExp, color = continent)`) belong INSIDE `aes()`; constant values (`color = "steelblue"`, `alpha = 0.7`, `size = 2`) go OUTSIDE `aes()`!',
            '**`+` Not `|>`**: you pipe data INTO `ggplot()` via `df |> ggplot(aes(...))`, then ADD ggplot layers strictly with **`+`** (`+ geom_col() + facet_wrap(~region) + theme_minimal()`).'
          ],
          howItWorks: '`coord_flip()` or mapping categorical labels directly onto `y = fct_reorder(label, val)` keeps long category text readable cleanly horizontally.',
          syntax: 'df |> ggplot(aes(x = val, y = reorder(cat, val))) + geom_col(fill = "#2563eb") + theme_minimal()',
          keyRules: ['Put variable-to-visual mappings inside `aes()`, and fixed constants (`color = "red"`) outside `aes()`.', 'Chain `ggplot2` layers strictly with `+`, NEVER `|>`.', 'Order categorical bar charts meaningfully (`reorder` / `fct_reorder`) and choose colorblind-safe palettes (`scale_fill_viridis_d()`).'],
          commonMistakes: ['Writing `df |> ggplot(aes(x, y)) |> geom_point()` using `|>` instead of `+` between layers (`geom_point` expects a ggplot object + layer addition via `+`, throwing cryptic errors on `|>`!!).', 'Writing `geom_col(aes(fill = "#2563eb"))` coloring bars orange-red with legend `"#2563eb"`!'],
          terminology: [{ term: 'Mapping vs Setting in ggplot2', definition: 'Inside `aes(...)` binds data columns to visual scales with legends; outside `aes(...)` sets constant visual properties.' }],
          code: '# Summary pre-check matching ggplot geom_col aggregation cleanly:\ndf <- data.frame(cat = c("dev", "api"), total = c(20.0, 4.05))\nord <- df[order(-df$total), ]\ncat(paste0(ord$cat, ":", sprintf("%.2f", ord$total), collapse = " | "), "\\n")',
          expectedOutput: 'dev:20.00 | api:4.05',
          lineByLine: [{ line: 'ord <- df[order(-df$total), ]', explanation: 'Orders categories descending cleanly matching `fct_reorder` bar-chart rank!' }],
          exercise: {
            title: 'Pre-Plot Sorted Label Table & Palette Validator',
            question: 'Given `bars <- data.frame(lang = c("C", "R", "Go"), n = c(15L, 40L, 25L))`, sort descending by `n` (`bars[order(-bars$n), ]`) and format axis labels `sprintf("%s (%d)", o$lang, o$n)`, joined by `" > "` -> `"R (40) > Go (25) > C (15)"`.',
            requirements: ['Sort dataframe descending and format clean ggplot axis labels'],
            starterCode: 'bars <- data.frame(lang = c("C", "R", "Go"), n = c(15L, 40L, 25L))\n# Sort descending by n and emit "R (40) > Go (25) > C (15)"\n',
            hint: 'o <- bars[order(-bars[["n"]]), ]\ncat(paste(sprintf("%s (%d)", o[["lang"]], o[["n"]]), collapse = " > "), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: 'R (40) > Go (25) > C (15)' }],
            solutionCode: 'bars <- data.frame(lang = c("C", "R", "Go"), n = c(15L, 40L, 25L))\no <- bars[order(-bars[["n"]]), ]\ncat(paste(sprintf("%s (%d)", o[["lang"]], o[["n"]]), collapse = " > "), "\\n", sep = "")',
            solutionExplanation: 'Preparing clean sorted label factors before `ggplot()` guarantees readable bars cleanly.'
          },
          mcqs: [
            { q: 'Why does `ggplot(df, aes(x, y)) + geom_point(aes(color = "blue"))` draw RED/SALMON dots instead of blue?!', opts: ['R color palette bug', 'Anything inside `aes()` is mapped as a **categorical data label `"blue"`** using ggplot’s default hue #1 (salmon)! Put `color = "blue"` OUTSIDE `aes()`!', 'Requires hex', 'Dark theme'], ans: 1, exp: 'Constant styling belongs outside `aes()`; variable mappings belong inside `aes()`!' },
            { q: 'What operator MUST separate layers (`ggplot(...)`, `geom_col()`, `theme_minimal()`) in `ggplot2` (even when piping `df |> ggplot(...)`)?', opts: ['%>%', '`+` (`df |> ggplot(...) + geom_col() + theme_minimal()`, NEVER `|>` between plot layers!)', '|>', ','], ans: 1, exp: 'Historical pre-pipe syntax keeps `+` for adding `ggplot2` ggproto layer objects.' },
            { q: 'Compare `geom_bar()` vs `geom_col()` cleanly:', opts: ['Identical', '`geom_bar()` counts occurrences automatically (`stat = "count"`, y computed); `geom_col()` plots **already-summarized `y` values** (`stat = "identity"`)!', 'geom_col is horizontal', 'geom_bar needs y'], ans: 1, exp: 'Stop writing `geom_bar(stat = "identity")`—simply write `geom_col()`!' },
            { q: 'Notice `ylim(0, 100)` vs `coord_cartesian(ylim = c(0, 100))` on trend lines & boxplots:', opts: ['Identical zoom', '`ylim()` **DROPS data points outside `[0, 100]` BEFORE computing medians/smoothers** (distorting statistics!!), whereas `coord_cartesian()` visually zooms cleanly without dropping points!', 'coord_cartesian crops data', 'ylim faster'], ans: 1, exp: 'CRITICAL statistics visualization rule: zoom charts strictly via `coord_cartesian()`!' },
            { q: 'Which palette family built right into `ggplot2` (`scale_color_viridis_d` / `_c`) protects readability across colorblindness & grayscale printouts?', opts: ['rainbow()', 'Viridis (`viridis` / `cividis` perceptually uniform scales)!', 'heat.colors', 'pastel default'], ans: 1, exp: 'Default rainbow palettes create false visual jumps and exclude ~8% color-vision-deficient readers.' }
          ]
        }
      ]
    },
    {
      id: 'r-m3-intermediate',
      title: 'Module 3: I/O (`readr`/Quarto), Dates (`lubridate`), Regex, JSON/DB/Stats & Speed',
      description: 'File I/O & Quarto (`r-readr-quarto`), Dates & Timezones, Regex & stringr, Packages & renv, JSON & httr2 APIs, DBI SQL Safety, Statistics & Modeling (`r-stats-modeling`), and Vectorized Speed (`data.table` / Rcpp).',
      topics: [
        {
          id: 'r-readr-quarto',
          title: 'Modern File I/O (`readr`, `arrow`/Parquet), Streaming & Reproducible Quarto Reports',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['readr::read_csv (fast, UTF-8, clean types, no row.names junk!) vs base read.csv', 'Explicit col_types avoiding silent phone/zip integer stripping (`"00501" -> 501`!)', 'Chunked read_csv_chunked for >RAM CSVs & Parquet (arrow)', 'Quarto (.qmd) parameterized reproducible reporting'],
          shortSummary: 'Ingest tabular files reliably via `readr::read_csv` with explicit `col_types` (protecting leading-zero ZIPs `"00501"`!), stream giant CSVs via chunks or Parquet, and publish reports in **Quarto**.',
          whyImportant: 'Classic silent CSV ingestion bug: `read_csv` guesses ZIP codes `"00501"` or ID `"007"` as integers turning them silently into `501` and `7`!! Specify **`col_types = cols(zip = col_character())`** AND remember base `write.csv(..., row.names = FALSE)` (default `TRUE` adds ugly unnamed `"1","2"` columns!!)!',
          realWorldUse: 'Automated Quarto PDF/HTML executive briefs, `arrow::read_parquet` multi-GB data science, and clean CSV ETL.',
          explanation: [
            '**`readr::read_csv` vs Base `read.csv`**: `readr` parses ~10x faster, enforces UTF-8 cleanly, omits weird `X1` column mangling (`name_repair`), and writes clean CSVs (`write_csv`) WITHOUT spurious numeric row-index columns!',
            '**`Quarto (.qmd)`**: unifies R, Python, and Julia prose + charts + tables smoothly into reproducible HTML, PDF, Revealjs slides, or interactive Dashboards (`params:` parameterization!).'
          ],
          howItWorks: 'Always store large intermediate analytics datasets in **Apache Parquet (`arrow::write_parquet`)** rather than multi-GB CSV text—preserving exact schemas (`integer`, `Date`, `factor`) at 5–10x smaller size and instant columnar reads!',
          syntax: 'df <- readr::read_csv(path, col_types = cols(id = col_character()))\n# Always write_csv (or row.names = FALSE in base write.csv!)',
          keyRules: ['Specify explicit `col_types` on critical CSV columns (ZIPs, IDs, Dates) rather than trusting heuristic type guessing.', 'Include `row.names = FALSE` if ever forced to use base `write.csv()` (or always prefer `readr::write_csv`!).', 'Keep large >500MB datasets in Parquet (`arrow`) or DuckDB rather than repeatedly parsing slow CSVs.'],
          commonMistakes: ['Calling `write.csv(df, "out.csv")` without `row.names = FALSE` shifting every column right on re-import (`...1` index column!!).', 'Calling `read_csv` on 10GB logs without `col_select` or `arrow::open_dataset` crashing RStudio RAM!'],
          terminology: [{ term: 'col_types Guard', definition: 'Explicit column schema inside `readr::read_csv` preventing leading-zero ID/ZIP truncation and locale date bugs.' }],
          code: 'csv_txt <- "id,cents\\n007,405\\n012,1505\\n"\ncon <- textConnection(csv_txt)\non.exit(close(con), add = TRUE)\ndf <- read.csv(con, colClasses = c(id = "character", cents = "integer"))\ncat(df[["id"]][1], sum(df[["cents"]]), "\\n")',
          expectedOutput: '007 1910',
          lineByLine: [{ line: 'colClasses = c(id = "character", cents = "integer")', explanation: 'Preserves leading zeros `"007"` strictly without integer stripping cleanly!' }],
          exercise: {
            title: 'Zero-Preserving CSV Parser & Clean Sum',
            question: 'Parse `txt <- "zip,amt\\n00501,100\\n02138,250\\n"` safely via `con <- textConnection(txt)` with `colClasses = c(zip = "character", amt = "integer")`, closing `con`, and printing `"00501:350"`.',
            requirements: ['Use textConnection, on.exit(close(con), add = TRUE), and explicit colClasses'],
            starterCode: 'load_zip <- function() {\n  txt <- "zip,amt\\n00501,100\\n02138,250\\n"\n  con <- textConnection(txt)\n  on.exit(close(con), add = TRUE)\n  # Read CSV keeping zip as character cleanly and print "00501:350"\n}\nload_zip()',
            hint: 'df <- read.csv(con, colClasses = c(zip = "character", amt = "integer"))\ncat(df[["zip"]][1], ":", sum(df[["amt"]]), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: '00501:350' }],
            solutionCode: 'load_zip <- function() {\n  txt <- "zip,amt\\n00501,100\\n02138,250\\n"\n  con <- textConnection(txt)\n  on.exit(close(con), add = TRUE)\n  df <- read.csv(con, colClasses = c(zip = "character", amt = "integer"))\n  cat(df[["zip"]][1], ":", sum(df[["amt"]]), "\\n", sep = "")\n}\nload_zip()',
            solutionExplanation: 'Without `colClasses = c(zip = "character")`, base `read.csv` and default `readr` silently turn `"00501"` into `501`!'
          },
          mcqs: [
            { q: 'Why does `read_csv("users.csv")` WITHOUT explicit `col_types` silently corrupt US ZIP code `"00501"` or SKU `"00042"`?', opts: ['UTF-8 bug', 'Guesses `"00501"` as an integer **`501`**, stripping all leading zeros permanently—set `col_types` explicitly!', 'Trims whitespace', 'Throws Error'], ans: 1, exp: 'Specify `col_types = cols(zip = col_character())` cleanly on every production CSV loader!' },
            { q: 'What ugly extra column appears every time you export with base `write.csv(df, "f.csv")` WITHOUT `row.names = FALSE`?', opts: ['Timestamp', 'Adds `"1","2","3"` unnamed row-number column (`X` / `...1`) breaking downstream tools—prefer `readr::write_csv` or `row.names = FALSE`!', 'NA header', 'Index column 0'], ans: 1, exp: '`readr::write_csv` never outputs spurious row numbers by default.' },
            { q: 'Wait—when sharing a clean 2GB analytical dataset between R and Python teams, which format beats `.rds` AND `.csv`?', opts: ['.RData workspace', '**Apache Parquet (`arrow::write_parquet`)**: compressed, schema-typed, zero-copy cross-language between R, Python/Polars, Spark, and DuckDB!', '.txt tab-delimited', '.xlsx'], ans: 1, exp: 'Notice `.RData` loads arbitrary untrusted named variables cleanly replaced by explicit single-object `saveRDS`/`readRDS` or Parquet!' },
            { q: 'Even for R-only binary objects, why prefer `saveRDS(model, "m.rds")` + `readRDS("m.rds")` over `save(model, file = "m.RData")` + `load(...)`?', opts: ['Smaller binary', '`load()` silently overwrites whatever existing global variable happens to share the saved name, whereas `m <- readRDS(...)` binds safely to YOUR chosen variable!', 'Text format', 'Handles lists'], ans: 1, exp: 'Never pollute notebooks blindly with `.RData` `load()`!' },
            { q: 'How does **Quarto** differ from legacy R Markdown cleanly for engineering & science teams?', opts: ['R-only', 'Single `.qmd` system supporting R, Python, Julia & Observable JS seamlessly natively out of the box without R package dependencies!', 'No PDF', 'Only slides'], ans: 1, exp: 'Quarto supports parameterized reports (`quarto render report.qmd -P year:2026`) natively.' }
          ]
        },
        {
          id: 'r-dates-lubridate',
          title: 'Dates & Timestamps (`Date`, `POSIXct`, UTC Discipline & `lubridate`)',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['as.Date("2026-04-09") & POSIXct (epoch seconds UTC!) vs POSIXlt list', 'DST trap: POSIXct + 86400 vs lubridate::days(1) / period vs duration!', 'tz = "UTC" everywhere in analytics until display (`with_tz`)', 'Vectorized sequence seq.Date(from, to, by = "day")'],
          shortSummary: 'Parse & compare calendar dates cleanly with `Date` / `POSIXct(..., tz = "UTC")`, distinguish fixed `ddays` durations from calendar `days` across DST (`lubridate`), and avoid locale-dependent parsing.',
          whyImportant: 'Classic hidden R bug: **`as.POSIXct("2026-03-08")`** defaults to **OS local timezone** (which varies between dev’s Windows laptop and Linux Docker server!) AND adding `86400` seconds shifts midnight cleanly across DST—ALWAYS pass **`tz = "UTC"`** cleanly!!',
          realWorldUse: 'Time-series Cohort joins (`floor_date(ts, "month")`), FDA clinical visit windows, and DST-proof UTC logging.',
          explanation: [
            '**`Date` vs `POSIXct`**: store calendar dates (`2026-05-01`, no clock!) as **`Date`** (days since 1970-01-01); store exact timestamps as **`POSIXct(..., tz = "UTC")`**!',
            '**`lubridate` Duration vs Period**: `ddays(1)` = exact `86400s` (physics duration); `days(1)` = human calendar day (`00:00 -> 00:00` cleanly skipping/keeping 23h/25h DST days!).'
          ],
          howItWorks: 'Note base `as.Date("04/09/2026")` throws errors or guesses wrong unless explicit format `"%m/%d/%Y"` (or `lubridate::mdy()`) is given!',
          syntax: 'd <- as.Date("2026-05-01")\nts <- as.POSIXct("2026-05-01 12:00:00", tz = "UTC")',
          keyRules: ['ALWAYS specify `tz = "UTC"` cleanly on backend `POSIXct` parsers (`lubridate::ymd_hms(..., tz = "UTC")`).', 'Use `Date` (not `POSIXct`) whenever hours/seconds don’t matter (eliminates DST bugs 100%!).', 'Pass explicit `format = "%Y-%m-%d"` (ISO-8601) when parsing strings across unknown OS locales.'],
          commonMistakes: ['Writing `as.POSIXct("2026-01-01 00:00:00")` omitting `tz = "UTC"` shifting timestamps silently across AWS vs laptop locales!!', 'Storing `POSIXlt` directly inside a base `data.frame` column cleanly (`POSIXlt` is a 9-element named list, causing bugs—always use `POSIXct` inside columns!).'],
          terminology: [
            { term: 'POSIXct vs POSIXlt', definition: '`POSIXct` stores compact calendar seconds vector ideal for `data.frame` columns; `POSIXlt` stores a bulky 9-component list.' }
          ],
          code: 'd1 <- as.Date("2026-02-28")\nd2 <- d1 + 1L\nts <- as.POSIXct("2026-02-28 00:00:00", tz = "UTC")\ncat(format(d2, "%Y-%m-%d"), attr(ts, "tzone"), "\\n")',
          expectedOutput: '2026-03-01 UTC',
          lineByLine: [{ line: 'as.POSIXct("2026-02-28 00:00:00", tz = "UTC")', explanation: 'Locks timestamp strictly in `"UTC"` identically regardless of server OS timezone!' }],
          exercise: {
            title: 'ISO Date Sequence & Explicit Month Format Parser',
            question: 'Create `days <- seq.Date(as.Date("2026-01-30"), by = "day", length.out = 3L)` spanning Jan->Feb boundary cleanly, format `"%m-%d"`, collapse with `","`, and print `"01-30,01-31,02-01"`.',
            requirements: ['Use as.Date and seq.Date(by = "day", length.out = 3L)'],
            starterCode: 'days <- seq.Date(as.Date("2026-01-30"), by = "day", length.out = 3L)\n# Format "%m-%d" and join with ","\n',
            hint: 'cat(paste(format(days, "%m-%d"), collapse = ","), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: '01-30,01-31,02-01' }],
            solutionCode: 'days <- seq.Date(as.Date("2026-01-30"), by = "day", length.out = 3L)\ncat(paste(format(days, "%m-%d"), collapse = ","), "\\n", sep = "")',
            solutionExplanation: '`seq.Date` handles variable month lengths & leap years effortlessly cleanly.'
          },
          mcqs: [
            { q: 'Why does `as.Date("2026-03-08") + 1` stay cleanly on midnight `"2026-03-09"`, whereas `as.POSIXct("2026-03-08 00:00:00") + 86400` in New York jumps to `01:00`?!', opts: ['Leap second', '`Date` stores whole integer days (DST-free!), whereas `POSIXct + 86400` adds literal physical seconds over a 23-hour DST transition day!', 'Missing format', 'POSIXlt needed'], ans: 1, exp: 'Use `Date` for daily dates and `tz = "UTC"` for `POSIXct` timestamps cleanly!' },
            { q: 'Between `POSIXct` and `POSIXlt`, which MUST sit inside `data.frame` / `tibble` columns?', opts: ['POSIXlt', '`POSIXct` (compact atomic double seconds vector—`POSIXlt` is a 9-element list causing indexing headaches!)', 'Date only', 'character'], ans: 1, exp: 'All `lubridate` and `readr` timestamp columns produce `POSIXct` cleanly.' },
            { q: 'Notice `lubridate::with_tz(ts_utc, "Asia/Kolkata")` vs `lubridate::force_tz(ts_utc, "Asia/Kolkata")`:', opts: ['Identical', '`with_tz` keeps the **exact instant** changing ONLY displayed timezone; `force_tz` keeps clock digits and **shifts the actual moment** (fixes wrong import labels)!', 'Both change moment', 'force_tz errors'], ans: 1, exp: 'Crucial distinction when fixing timezone-less CSV import strings!' },
            { q: 'What silent danger strikes `as.Date("01-02-2026")` without `format`?', opts: ['Always Jan 2', 'Base `as.Date` tries `"%Y-%m-%d"` then `"%Y/%m/%d"` and throws or parses wrong unless `"%m-%d-%Y"` / `lubridate::mdy()` is specified!', 'Parses mm-dd', 'Returns NULL'], ans: 1, exp: 'Always be explicit (`ymd`/`mdy`/`format = ...`) on date strings.' },
            { q: 'How does `lubridate::floor_date(dates, unit = "month")` make monthly cohort summaries trivial in `dplyr`?', opts: ['Drops day columns', 'Snaps every timestamp cleanly to the 1st of its month ready directly for `.by = month` aggregation!', 'Returns string', 'Requires base loop'], ans: 1, exp: 'Preserves sortable `Date`/`POSIXct` class natively cleanly for `ggplot2` time axes too!' }
          ]
        },
        {
          id: 'r-regex-stringr',
          title: 'Regex in R (`stringr` / PCRE `perl = TRUE`), Capture Extraction & Raw Strings',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['stringr consistency (str_detect, str_extract, str_match, str_replace_all)', 'Base regexec/regmatches boilerplate vs tidy stringr', 'Raw strings r"(...)" + PCRE (?<name>...) with perl = TRUE', 'NA-safe stringr vs base paste/grep pitfalls!'],
          shortSummary: 'Extract & validate structured text cleanly using vectorized `stringr` (`str_detect`, `str_match`) or base PCRE (`perl = TRUE`) with R 4.0 raw strings `r"(...)"` and explicit `NA` safety.',
          whyImportant: 'Compare **`grepl("v(\\d+)", c("v2", NA))`** (base R silently turns `NA` into **`FALSE`** hiding missing rows!!) with **`stringr::str_detect`** (**preserves `NA` cleanly** matching SQL/R data semantics!!)!',
          realWorldUse: 'Cleaning survey free-text, clinical ICD/NDC regex parsing (`str_match`), and vectorized ID extraction.',
          explanation: [
            '**Base PCRE vs `stringr`**: base regex defaults to old POSIX ERE (requiring `perl = TRUE` for `\\d` lookarounds!), whereas **`stringr`** uses consistent ICU regex everywhere, puts the vector FIRST (`str_detect(vec, pat)` pipes seamlessly!), AND preserves `NA` properly!',
            'Always wrap regex patterns cleanly inside **R 4.0+ `r"(...)"`** raw literals.'
          ],
          howItWorks: '`regexec(pat, s, perl = TRUE)` + `regmatches` extracts captured sub-groups cleanly in zero-dependency base R too!',
          syntax: 'm <- regmatches(txt, regexec(r"(^v(\\d+)\\.(\\d+)$)", txt, perl = TRUE))[[1]]',
          keyRules: ['Add `perl = TRUE` when using `\\d`, lookaheads, or named captures in base `grep`/`sub`/`regexec`.', 'Prefer `stringr` (`str_detect`, `str_match`) in pipelines for `|>` compatibility (`string` first!) and `NA` safety.', 'Use `r"(...)"` raw literals so regex `\\d` never turns into `\\\\d`.'],
          commonMistakes: ['Writing `grepl("...", vec)` expecting `NA` elements to stay `NA` (`grepl` returns `FALSE` for `NA`!).', 'Forgetting `perl = TRUE` on base R lookahead `(?=...)` regexes causing `"invalid regular expression"`!'],
          terminology: [
            { term: 'stringr NA Preservation', definition: '`stringr::str_detect(c("a", NA), ...)` outputs `c(TRUE, NA)` cleanly rather than converting `NA` into `FALSE` like base `grepl`.' }
          ],
          code: 'txt <- "v3.8"\nm <- regmatches(txt, regexec(r"(^v(\\d+)\\.(\\d+)$)", txt, perl = TRUE))[[1]]\ncat(paste0(m[2], ":", m[3]), grepl(r"(^[a-z0-9-]+$)", "r-4", perl = TRUE), "\\n")',
          expectedOutput: '3:8 TRUE',
          lineByLine: [{ line: 'regmatches(txt, regexec(r"(^v(\\d+)\\.(\\d+)$)", txt, perl = TRUE))[[1]]', explanation: 'Extracts full match `[1]` plus capture groups `[2]`, `[3]` cleanly using raw literal + `perl = TRUE`!' }],
          exercise: {
            title: 'Base PCRE Capture Extractor (`perl = TRUE`)',
            question: 'Given `line <- "/users/42"`, match `r"(^/users/(\\d+)$)"` with `regexec(..., perl = TRUE)` + `regmatches(...)`: if `length(cap) >= 2L` print `"UID:"` + `cap[2]` else `"404"`. Test `"/users/42"` printing `"UID:42"`.',
            requirements: ['Use raw string r"(...)", perl = TRUE, regexec, and regmatches'],
            starterCode: 'extract_uid <- function(s) {\n  cap <- regmatches(s, regexec(r"(^/users/(\\d+)$)", s, perl = TRUE))[[1]]\n  # Return "UID:" + cap[2] if length(cap) >= 2 else "404"\n  "404"\n}\ncat(extract_uid("/users/42"), "\\n")',
            hint: 'if (length(cap) >= 2L) paste0("UID:", cap[2]) else "404"',
            testCases: [{ input: '(none)', expectedOutput: 'UID:42' }],
            solutionCode: 'extract_uid <- function(s) {\n  cap <- regmatches(s, regexec(r"(^/users/(\\d+)$)", s, perl = TRUE))[[1]]\n  if (length(cap) >= 2L) paste0("UID:", cap[2]) else "404"\n}\ncat(extract_uid("/users/42"), "\\n")',
            solutionExplanation: 'Checking `length(cap) >= 2L` safely avoids `NA` indexing when regex fails (`character(0)`).'
          },
          mcqs: [
            { q: 'Why does `stringr::str_detect(vec, pat)` beat base `grepl(pat, vec)` inside `|>` pipelines and `mutate`?', opts: ['Faster C', 'Takes data FIRST for `|>`, preserves `NA` accurately instead of silently flipping `NA` to `FALSE`, AND uses uniform ICU regexes!', 'No perl flag', 'Both B and C!'], ans: 3, exp: 'Every `stringr::str_*` verb follows consistent `(string, pattern)` argument ordering.' },
            { q: 'What error hits base `grep("(?<=id=)\\d+", logs)` WITHOUT `perl = TRUE`?', opts: ['Returns 0', 'Fails with `"invalid regular expression"` because base TRE engine lacks lookbehinds unless `perl = TRUE`!', 'Slows down', 'Matches empty'], ans: 1, exp: 'Include `perl = TRUE` or use `stringr` whenever using modern PCRE assertions.' },
            { q: 'Notice base R **`^...$`** vs **`\\A...\\z`** under `perl = TRUE`: how do you reject trailing `"ok\\n"` cleanly?!', opts: ['^ok$', '`r"(\\A[a-z]+\\z)"` with `perl = TRUE` (because `$` matches before trailing `\\n` in PCRE too!!)', 'fixed = TRUE', 'nchar only'], ans: 1, exp: 'Same `\\A...\\z` anchor rule holds across Perl, Ruby, AND R `perl = TRUE`!' },
            { q: 'How do you replace matches using a named lookup map (`c("a" = "alpha")`) in `stringr::str_replace_all`?', opts: ['Not supported', 'Pass a named vector directly: `str_replace_all(text, c("&" = "&amp;", "<" = "&lt;"))` cleanly in 1 pass!', 'Loop manually', 'Use gsub twice'], ans: 1, exp: 'Clean 1-pass escaping without double-escaping collisions!' },
            { q: 'Why NEVER pass untrusted user search strings directly into `grepl(user_query, col)` without `fixed = TRUE`?', opts: ['Throws NA', 'Special chars (`"c++"`, `"foo("`) crash with invalid-regex error or cause catastrophic backtracking (`ReDoS`)!', 'Drops case', 'Returns NULL'], ans: 1, exp: 'Pass `fixed = TRUE` (or `stringr::fixed(user_query)`) for user search boxes.' }
          ]
        },
        {
          id: 'r-packages-renv',
          title: 'R Packages, Namespace Hygiene (`::`), `NAMESPACE` Exports & Conflicted Masks',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Why dplyr::filter masks stats::filter!! (conflicted package / :: explicit prefix)', 'Package devtools + roxygen2 (@export, @importFrom) over library() inside packages!', 'renv reproducible environments vs global user library', 'Using :: without polluting search path in helper scripts'],
          shortSummary: 'Eliminate R’s notorious namespace masking bugs (`dplyr::filter` vs `stats::filter`!) using **`pkg::fn`** calls, **`conflicted`**, and proper `roxygen2` `@export`/`@importFrom` package hygiene.',
          whyImportant: 'Top silent R error: loading `library(dplyr)` masks `stats::filter`, OR loading a later package masks `dplyr::select`—so **`select(df, x)` crashes cleanly with `"unused argument"`**!! Calling **`conflicted::conflicts_prefer(...)`** or explicit **`dplyr::select`** solves it forever!!',
          realWorldUse: 'CRAN/internal R packages (`devtools::check()`), Shiny production deploys, and zero-mask scripts (`::`).',
          explanation: [
            '**Explicit `pkg::fn` & `conflicted`**: `dplyr::filter`, `stats::lag`, `MASS::select` ALL collide on common verb names! Inside R packages, **NEVER call `library(...)`**—declare dependencies cleanly in `DESCRIPTION` + `@importFrom` / `pkg::fn`!',
            '**`roxygen2` Docs**: put `#\' @export` directly above public package functions and run `devtools::document()` to generate clean `.Rd` manuals + `NAMESPACE` automatically.'
          ],
          howItWorks: 'Loading **`conflicted`** turns masked function ambiguities into immediate clear errors prompting `conflicts_prefer(dplyr::filter)`.',
          syntax: '# Inside packages NEVER call library() — use explicit pkg::fn:\n# dplyr::filter(df, x > 0)',
          keyRules: ['NEVER put `library()` or `require()` inside an R package (`DESCRIPTION` + `::` / `@importFrom` instead!).', 'Use explicit `dplyr::select`, `dplyr::filter`, `stats::filter` (or `conflicted`) whenever packages collide.', 'Always document public package functions cleanly with `roxygen2` `@param`, `@return`, `@export`.'],
          commonMistakes: ['Putting `library(tidyverse)` inside package source code (fails `R CMD check` immediately!).', 'Wondering why `select(df, a, b)` suddenly breaks after calling `library(MASS)` (MASS masks `dplyr::select`!!).'],
          terminology: [{ term: 'Namespace Masking Bug', definition: 'Attaching `library(pkgB)` after `library(pkgA)` silently shadows shared names like `filter`, `lag`, and `select`.' }],
          code: 'env_safe <- local({\n  add <- function(a, b) a + b\n  list(add = add)\n})\ncat(env_safe[["add"]](10L, 20L), "\\n")',
          expectedOutput: '30',
          lineByLine: [{ line: 'local({ add <- ...; list(add = add) })', explanation: 'Demonstrates clean lexical module namespace isolating private helpers from `.GlobalEnv`!' }],
          exercise: {
            title: 'Explicit Namespace-Scoped Helper Registry (`local`)',
            question: 'Create `pkg <- local({ clamp <- function(n) pmin(100L, pmax(0L, n)); fmt <- function(n) paste0(clamp(n), "%"); list(fmt = fmt) })` cleanly hiding `clamp` privately inside `local`, and print `pkg[["fmt"]](130L)` -> `"100%"`.',
            requirements: ['Use local({...}) lexical encapsulation returning exported list(fmt = fmt)'],
            starterCode: 'pkg <- local({\n  clamp <- function(n) pmin(100L, pmax(0L, n))\n  # Return exported list(fmt = ...)\n})\ncat(pkg[["fmt"]](130L), "\\n")',
            hint: 'fmt <- function(n) paste0(clamp(n), "%")\nlist(fmt = fmt)',
            testCases: [{ input: '(none)', expectedOutput: '100%' }],
            solutionCode: 'pkg <- local({\n  clamp <- function(n) pmin(100L, pmax(0L, n))\n  fmt <- function(n) paste0(clamp(n), "%")\n  list(fmt = fmt)\n})\ncat(pkg[["fmt"]](130L), "\\n")',
            solutionExplanation: '`local({...})` works identically in R to a module/namespace hiding private helpers cleanly.'
          },
          mcqs: [
            { q: 'Why does `select(df, name)` suddenly crash cleanly AFTER running `library(MASS)` in a `dplyr` script?', opts: ['df invalid', '`MASS` exports its own `select` function masking `dplyr::select` silently—use `dplyr::select` or `conflicted`!', 'Corrupt memory', 'Needs tibble'], ans: 1, exp: 'Always verify package load order OR use `dplyr::` / `conflicted`!' },
            { q: 'What rule triggers an automatic `R CMD check` failure inside custom R package `R/*.R` files?', opts: ['Using <-', 'Calling **`library(pkg)`** or **`require(pkg)`** inside package code (declare imports in `DESCRIPTION` and use `pkg::fn` / `@importFrom`)!', 'Omitting return()', 'Long lines'], ans: 1, exp: '`library()` mutates the user’s global search path; packages must stay self-contained.' },
            { q: 'Notice `stats::filter` vs `dplyr::filter`: how does **`conflicted`** prevent silent masking bugs across scripts?', opts: ['Renames functions', 'Throws an immediate helpful error whenever ANY ambiguous masked symbol is called until disambiguated via `conflicts_prefer(...)`!', 'Auto-uses dplyr', 'Blocks attach'], ans: 1, exp: 'Turns silent masking disasters into instant clear diagnostics.' },
            { q: 'Which tag inside a `roxygen2` comment `//#\'` exposes a package function publicly inside `NAMESPACE`?', opts: ['//#\' @public', '`//#\' @export`', '//#\' @global', '//#\' @import'], ans: 1, exp: 'Running `devtools::document()` keeps `NAMESPACE` and `.Rd` manpages synced cleanly.' },
            { q: 'Compare `pkg::fn` (two colons) vs `pkg:::fn` (three colons) in R:', opts: ['Identical', '`::` calls **public exported** functions; `:::` accesses **internal unexported** package internals (`R CMD check` warns cleanly against `:::`)!', '::: calls C++', ':: is deprecated'], ans: 1, exp: 'Never depend on unstable internal `:::` APIs cleanly in production code.' }
          ]
        },
        {
          id: 'r-json-httr2-apis',
          title: 'JSON (`jsonlite`) Edge Cases & Modern REST APIs (`httr2` Retries & Rate Limits)',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['jsonlite::fromJSON simplifyVector vs preserve nested lists', 'jsonlite auto_unbox = TRUE trap (`toJSON(list(a = 1))` emits `{"a":[1]}` otherwise!!)', 'Modern httr2 (`req_timeout`, `req_retry`, `req_throttle`) over retired httr', 'Handling HTTP 4xx vs 5xx errors cleanly'],
          shortSummary: 'Avoid R’s famous JSON single-element array quirk (**`auto_unbox = TRUE`**!) in `jsonlite`, validate decoded shapes under `tryCatch`, and build resilient REST clients with **`httr2`**.',
          whyImportant: 'TOP R JSON SURPRISE: because every scalar `1` in R IS a vector of length 1, **`jsonlite::toJSON(list(port = 8080))`** outputs **`{"port":[8080]}`** (an ARRAY!) unless **`auto_unbox = TRUE`** (while protecting intentionally-1-item arrays with `I(list)`!)!!',
          realWorldUse: 'Plumber REST APIs (`auto_unbox = TRUE`), `httr2` OAuth/paginated ingestion pipelines, and JSON logging.',
          explanation: [
            '**`auto_unbox = TRUE`**: pass into `toJSON(payload, auto_unbox = TRUE)` so scalars encode cleanly as `8080`, `"ok"`, `true` rather than `[8080]`, `["ok"]`! Wrap intentionally 1-element JSON arrays with `I("tag")` (`AsIs`) or explicit lists.',
            '**`httr2` Pipeline**: supersedes old `httr` cleanly with pipeable `request(url) |> req_timeout(5) |> req_retry(max_tries = 3) |> req_perform()` handling `429 Retry-After` and 5xx automatically!'
          ],
          howItWorks: 'Always check HTTP errors (`req_perform` throws R error cleanly on 4xx/5xx in `httr2` by default, inspectable inside `tryCatch`).',
          syntax: 'toJSON(list(ok = TRUE, tags = c("a", "b")), auto_unbox = TRUE)\n# httr2: request(url) |> req_timeout(5) |> req_retry(max_tries = 3)',
          keyRules: ['Pass `auto_unbox = TRUE` to `jsonlite::toJSON` for standard JSON scalar encoding (wrap explicit 1-item arrays as `list` / `I()`).', 'Wrap `jsonlite::fromJSON` cleanly inside `tryCatch` against HTML error pages or broken payloads.', 'Use modern `httr2` (`req_timeout`, `req_retry`, `req_throttle`) instead of legacy `httr` / raw `readLines(url)`.'],
          commonMistakes: ['Serializing `{ "ok": true }` via `toJSON(list(ok = TRUE))` sending `{"ok":[true]}` breaking strict TypeScript/Go API consumers!!', 'Calling `fromJSON(url_directly)` without HTTP timeouts or error checks!'],
          terminology: [
            { term: 'auto_unbox = TRUE', definition: '`jsonlite::toJSON` option emitting length-1 R vectors as scalar JSON primitives instead of `[val]` 1-element arrays.' }
          ],
          code: 'classify_http <- function(code, attempt, max_tries) {\n  if (code >= 200L && code < 300L) "OK"\n  else if (attempt < max_tries && (code == 429L || code >= 500L)) "RETRY"\n  else "FAIL"\n}\ncat(classify_http(503L, 1L, 3L), classify_http(400L, 1L, 3L), classify_http(200L, 1L, 3L), "\\n")',
          expectedOutput: 'RETRY FAIL OK',
          lineByLine: [{ line: 'attempt < max_tries && (code == 429L || code >= 500L)', explanation: 'Retries only transient rate limits and server errors cleanly inside retry budget!' }],
          exercise: {
            title: 'JSON Scalar Serializer Helper & Backoff Clamp',
            question: 'Write `backoff_ms <- function(attempt) min(1600L, as.integer(100L * (2L ^ attempt)))` (`0->100, 2->400, 5->1600`) cleanly computing bounded exponential waits, and print values for `c(0L, 2L, 5L)` comma-separated -> `"100,400,1600"`.',
            requirements: ['Use vapply over c(0L, 2L, 5L) and bounded integer min() cleanly'],
            starterCode: 'backoff_ms <- function(attempt) {\n  # Return min(1600L, as.integer(100L * (2L ^ attempt)))\n  0L\n}\nvals <- vapply(c(0L, 2L, 5L), backoff_ms, integer(1))\ncat(paste(vals, collapse = ","), "\\n", sep = "")',
            hint: 'min(1600L, as.integer(100L * (2L ^ attempt)))',
            testCases: [{ input: '(none)', expectedOutput: '100,400,1600' }],
            solutionCode: 'backoff_ms <- function(attempt) {\n  min(1600L, as.integer(100L * (2L ^ attempt)))\n}\nvals <- vapply(c(0L, 2L, 5L), backoff_ms, integer(1))\ncat(paste(vals, collapse = ","), "\\n", sep = "")',
            solutionExplanation: 'Clamping exponential growth keeps retry schedules predictable across transient outages.'
          },
          mcqs: [
            { q: 'Why does `jsonlite::toJSON(list(status = "ok", code = 200))` produce `{"status":["ok"],"code":[200]}` unless `auto_unbox = TRUE` is passed?', opts: ['Bug in jsonlite', 'Because scalars in R are actually length-1 vectors—so `auto_unbox = TRUE` is required to serialize length-1 vectors as scalars!', 'Needs tibble', 'JSON standard requires arrays'], ans: 1, exp: 'Always pass `auto_unbox = TRUE` (and note `jsonlite::unbox(x)` works on single fields too!).' },
            { q: 'Under `auto_unbox = TRUE`, how do you force a length-1 list field like `tags = c("v1")` to STILL serialize as a JSON array `["v1"]`?', opts: ['Impossible', 'Wrap it with **`I(...)` (`I("v1")`)** or `list("v1")` so `toJSON` preserves array brackets!', 'Add space', 'Use character(1)'], ans: 1, exp: '`AsIs` `I()` protects single-item API array fields cleanly.' },
            { q: 'Why did the Tidyverse team replace `httr` cleanly with modern **`httr2`**?', opts: ['No SSL in httr', '`httr2` separates building `request()` objects from execution, adds built-in `req_retry`, `req_throttle`, OAuth, and clear 4xx/5xx error stops!', 'Faster JSON', 'Only Windows'], ans: 1, exp: 'Testable dry-runs (`req_dry_run`) make `httr2` clients easy to audit too.' },
            { q: 'Why NEVER load remote JSON directly via bare `jsonlite::fromJSON("https://api...")` in production code?', opts: ['No HTTPS', 'Provides zero timeout controls, retries, auth headers, or rate limits—fetch safely via `httr2` first, then `fromJSON` under `tryCatch`!', 'Slower RAM', 'Truncates ints'], ans: 1, exp: 'Separate HTTP transport resilience from JSON decoding cleanly.' },
            { q: 'Wait—what happens cleanly if `jsonlite::fromJSON(\'{"a": null}\')` decodes JSON `null` inside an R list?', opts: ['Converts to NA', 'Scalar `null` becomes **`NULL`**, while `null` inside a JSON vector `[1, null, 3]` converts cleanly to `c(1, NA, 3)`!', 'Throws Error', 'Drops array'], ans: 1, exp: '`fromJSON` handles both R missing representations idiomatically cleanly.' }
          ]
        },
        {
          id: 'r-dbi-sql-safety',
          title: 'Databases (`DBI`, `dbplyr`, DuckDB/SQLite): Parameterized Queries & SQL Injection Defense',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['NEVER paste0/glue("SELECT ... \'", x, "\'")!! Use DBI::sqlInterpolate / dbBind params!', 'Safe identifiers via DBI::dbQuoteIdentifier / explicit allowlists', 'dbplyr translating dplyr pipes directly into parameterized SQL', 'DBI::dbWithTransaction + on.exit(dbDisconnect, add = TRUE)'],
          shortSummary: 'Eliminate SQL injection completely in R Shiny & ETL apps using **`DBI` parameterized binds (`?` / `$1` / `dbBind`)**, allowlisted identifiers, **`dbWithTransaction`**, and lazy **`dbplyr`** pushdown.',
          whyImportant: 'Classic Shiny dashboard vulnerability: **`dbGetQuery(con, paste0("SELECT * FROM sales WHERE region = \'", input$reg, "\'"))`** exposes full **SQL Injection**!! Always bind parameters via **`params = list(input$reg)`** (or **`glue::glue_sql`** / **`dbplyr`**)!!',
          realWorldUse: 'Shiny Postgres/DuckDB dashboards (`pool` + `DBI`), `dbplyr` BigQuery/Snowflake pushdown, and transactional batch ETL.',
          explanation: [
            '**`DBI` Parameter Binding**: `DBI::dbGetQuery(con, "SELECT * FROM u WHERE role = ? AND active = ?", params = list(role, 1L))` (or `glue::glue_sql`) separates untrusted SQL values safely from syntax!',
            '**`DBI::dbWithTransaction(con, { ... })`**: commits atomically if code succeeds or cleanly rolls back ALL changes on any `stop()` error!'
          ],
          howItWorks: '`dbplyr` lets `dplyr` pipelines (`tbl(con, "orders") |> filter(amt > 100) |> collect()`) run aggregation inside DuckDB/Postgres BEFORE bringing reduced rows into R RAM!',
          syntax: 'DBI::dbGetQuery(con, "SELECT * FROM u WHERE role = ?", params = list(role))\n# Or glue::glue_sql("... WHERE id IN ({vals*})", .con = con)',
          keyRules: ['ALWAYS pass query values via `params = list(...)` (`dbBind`), `glue::glue_sql`, or `dbplyr`—NEVER `paste0`/`sprintf` SQL strings!', 'Disconnect handles safely via `on.exit(DBI::dbDisconnect(con), add = TRUE)` (or `pool::dbPool` inside Shiny apps!).', 'Allowlist user-supplied table/sort columns strictly against static choices (`dbQuoteIdentifier` alone isn’t enough if table shouldn’t be exposed!).'],
          commonMistakes: ['Opening a single shared global `DBI::dbConnect` across concurrent Shiny users (`pool::dbPool` handles concurrent connections & stale reconnects cleanly!).', 'Writing `collect()` BEFORE `filter()`/`summarise()` in `dbplyr`, pulling 50 million database rows into R RAM needlessly!!'],
          terminology: [{ term: 'dbplyr Filter-Before-Collect', definition: 'Keeping `filter`/`summarise`/`join` BEFORE `collect()` so SQL databases aggregate big data before transferring tiny results into R.' }],
          code: 'SORTS <- list(pts = "score DESC", az = "name ASC")\nsafe_sort <- function(k) if (!is.null(SORTS[[k]])) SORTS[[k]] else "id ASC"\ncat(safe_sort("pts"), "|", safe_sort("bad; DROP TABLE u"), "\\n")',
          expectedOutput: 'score DESC | id ASC',
          lineByLine: [{ line: 'if (!is.null(SORTS[[k]])) SORTS[[k]] else "id ASC"', explanation: 'Static allowlist blocks SQLi cleanly inside non-parameterizable `ORDER BY` slots!' }],
          exercise: {
            title: 'Allowlisted Column Selector & Safe Param Tuple Builder',
            question: 'Create `COLS <- list(uid = "id", email = "email")` and `build_q <- function(col, val) { c <- COLS[[col]]; if (is.null(c)) "BAD" else paste0("WHERE ", c, " = ?|", val) }`. Print `build_q("uid", "42")` and `build_q("1=1", "x")` -> `"WHERE id = ?|42 BAD"`.',
            requirements: ['Allowlist column identifier strictly via exact list[[k]] lookup'],
            starterCode: 'COLS <- list(uid = "id", email = "email")\nbuild_q <- function(col, val) {\n  # Look up COLS[[col]] returning "WHERE <col> = ?|<val>" else "BAD"\n  "BAD"\n}\ncat(build_q("uid", "42"), build_q("1=1", "x"), "\\n")',
            hint: 'c <- COLS[[col]]\nif (is.null(c)) "BAD" else paste0("WHERE ", c, " = ?|", val)',
            testCases: [{ input: '(none)', expectedOutput: 'WHERE id = ?|42 BAD' }],
            solutionCode: 'COLS <- list(uid = "id", email = "email")\nbuild_q <- function(col, val) {\n  c <- COLS[[col]]\n  if (is.null(c)) "BAD" else paste0("WHERE ", c, " = ?|", val)\n}\ncat(build_q("uid", "42"), build_q("1=1", "x"), "\\n")',
            solutionExplanation: 'Clean separation of `?` value binds and allowlisted SQL identifiers stops injection at the root.'
          },
          mcqs: [
            { q: 'Why does `glue::glue_sql("SELECT * FROM u WHERE id IN ({ids*})", .con = con)` crush manual `paste0` SQL building?', opts: ['Compresses strings', 'Safely quotes & parameterizes multi-value `IN (...)` expansions automatically using connection `con` rules!', 'Runs async', 'Skips Postgres'], ans: 1, exp: 'Remember BOTH `DBI::dbGetQuery(..., params = ...)` AND `glue_sql` protect against SQLi cleanly.' },
            { q: 'What kills performance in `tbl(con, "events") |> collect() |> filter(year == 2026) |> summarise(n = n())`?', opts: ['Syntax error', 'Calling **`collect()` BEFORE `filter()`** downloads the entire multi-GB table into R RAM instead of executing `WHERE`/`COUNT` inside DuckDB/Postgres!', 'Drops columns', 'No effect'], ans: 1, exp: 'Always keep `collect()` as the VERY LAST step after `summarise`/`filter`/`head`!' },
            { q: 'In a multi-user **Shiny** dashboard hitting PostgreSQL, why replace bare `DBI::dbConnect` with `pool::dbPool`?', opts: ['No SQL needed', '`pool` automatically manages concurrent connections, closes idle handles, and auto-reconnects dropped DB sessions cleanly!', 'Draws ggplot faster', 'Prevents NA'], ans: 1, exp: 'Single `dbConnect` objects fail or interleave across concurrent Shiny sessions.' },
            { q: 'Notice **`DuckDB`** in modern R analytics (`duckdb::duckdb()`): why is R + DuckDB + Parquet taking over big-data workflows?', opts: ['Replaces ggplot2', 'Queries 100GB local Parquet/CSV datasets out-of-core cleanly in vectorized C++ directly via `dplyr`/`DBI` with zero server setup!', 'Runs on browser', 'Only text files'], ans: 1, exp: 'Massive speedups cleanly on laptops without Spark clusters.' },
            { q: 'What guarantees `DBI::dbWithTransaction(con, { debit(); credit() })` leaves balances intact if `credit()` throws `stop()`?', opts: ['Auto-retries', '`dbWithTransaction` executes automatic SQL **`ROLLBACK`** cleanly before re-throwing the error!', 'Ignores debit', 'Writes log only'], ans: 1, exp: 'Zero half-committed transfer states cleanly.' }
          ]
        },
        {
          id: 'r-stats-modeling',
          title: 'Statistical Modeling (`lm`, `glm`, `t.test`), Formulas (`y ~ x`) & `broom::tidy` Output',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Wilkinson formula syntax (y ~ x1 + x2 + x1:x2, I(x^2)!) & factor dummies', 'lm() linear & glm(..., family = binomial()) logistic regression', 'CRITICAL Trap: forgetting newdata= in predict(mod, df) OR forgetting type="response" in logistic predict!', 'broom::tidy() / glance() clean tidy modeling tables'],
          shortSummary: 'Fit clean statistical models in R (`lm`, `glm`), interpret Wilkinson formulas safely (`I(x^2)`), extract tidy coefficient tibbles (`broom::tidy`), and avoid classic `predict()` pitfalls.',
          whyImportant: 'TWO CLASSIC R MODELING TRAPS: (1) Writing **`predict(logistic_glm, newdata = df)`** WITHOUT **`type = "response"`** returns **log-odds (`-infinity..+infinity`)**, NOT probabilities `0..1`!! (2) Writing `y ~ x^2` without **`I(x^2)`** does NOT square `x` (formula `^` means interaction expansion!!)!',
          realWorldUse: 'A/B hypothesis testing (`t.test`, `prop.test`), clinical logistic risk models (`glm`), regression diagnostics, and `tidymodels`.',
          explanation: [
            '**Formula Math `I(...)`**: inside `y ~ a + b`, `+`, `*`, and `^` mean model terms/interactions (`a * b == a + b + a:b`)—wrap raw arithmetic powers cleanly inside AsIs **`I(x^2)`**!',
            '**`predict()` Discipline**: ALWAYS pass explicit **`newdata = test_df`** (if omitted, R quietly predicts on the *training* data!) AND pass **`type = "response"`** on logistic `glm`s to get clean probabilities!'
          ],
          howItWorks: 'Extract coefficients cleanly into standard data frames via `coef(summary(fit))` or `broom::tidy(fit)` rather than copying console `summary()` prints manually!',
          syntax: 'fit <- lm(y ~ x + I(x^2), data = train)\npreds <- predict(fit, newdata = test)',
          keyRules: ['Wrap mathematical `+`/`*`/`^` transformations cleanly inside `I(...)` inside R formulas (or pre-compute in `dplyr::mutate`).', 'ALWAYS supply `newdata = ...` inside `predict()` (never rely on fallback training predictions!).', 'Pass `type = "response"` cleanly when extracting probabilities from `glm(..., family = binomial())`.'],
          commonMistakes: ['Writing `lm(y ~ x^2)` thinking it fits quadratic `x` squared (`(x)^2 == x` cleanly in R Wilkinson interaction algebra!! ALWAYS write **`I(x^2)`**!).', 'Evaluating logistic ROC/thresholds on raw `predict(glm_fit, df)` log-odds instead of `type = "response"` probabilities!'],
          terminology: [
            { term: 'Wilkinson Formula I(...) Escape', definition: 'Protects mathematical arithmetic (`I(x^2)`, `I(a + b)`) inside R formulas from being interpreted as interaction terms.' }
          ],
          code: 'train <- data.frame(x = c(1, 2, 3, 4), y = c(3, 5, 7, 9))\nfit <- lm(y ~ x, data = train)\np <- predict(fit, newdata = data.frame(x = 5))\ncat(sprintf("%.1f %.1f %.1f", coef(fit)[["(Intercept)"]], coef(fit)[["x"]], p), "\\n")',
          expectedOutput: '1.0 2.0 11.0',
          lineByLine: [{ line: 'predict(fit, newdata = data.frame(x = 5))', explanation: 'Predicts cleanly on explicit unseen `newdata` (`1 + 2 * 5 = 11.0`)!' }],
          exercise: {
            title: 'Exact Linear Fit & Explicit `newdata` Prediction',
            question: 'Fit `m <- lm(y ~ x + I(x^2), data = data.frame(x = 0:3, y = c(0, 1, 4, 9)))` using `I(x^2)` quadratic formula cleanly, predict at `newdata = data.frame(x = 4)`, and print `round(as.numeric(p), 2)` -> `16`.',
            requirements: ['Use lm() with explicit I(x^2) formula term and newdata = inside predict()'],
            starterCode: 'd <- data.frame(x = 0:3, y = c(0, 1, 4, 9))\n# Fit y ~ x + I(x^2) and predict cleanly for newdata = data.frame(x = 4)\n',
            hint: 'm <- lm(y ~ x + I(x^2), data = d)\np <- predict(m, newdata = data.frame(x = 4))\ncat(round(as.numeric(p), 2), "\\n")',
            testCases: [{ input: '(none)', expectedOutput: '16' }],
            solutionCode: 'd <- data.frame(x = 0:3, y = c(0, 1, 4, 9))\nm <- lm(y ~ x + I(x^2), data = d)\np <- predict(m, newdata = data.frame(x = 4))\ncat(round(as.numeric(p), 2), "\\n")',
            solutionExplanation: 'Notice omitting `I(...)` (`y ~ x^2`) would fit a straight line returning wrong prediction `13.6` instead of exact `16`!'
          },
          mcqs: [
            { q: 'Why does `lm(y ~ x^2, data = d)` fit ONLY a linear straight line instead of a parabola `x^2`?!', opts: ['No quadratic support', 'Inside R Wilkinson formulas, `^2` generates second-order **interactions** (which for 1 variable is just `x`!)—write **`y ~ I(x^2)`**!', 'Overflows integer', 'Needs glm'], ans: 1, exp: 'Massive classic statistics homework & production model bug solved by `I(...)`!' },
            { q: 'What bug ruins `p <- predict(logistic_glm, newdata = test_df)` when filtering users with `p > 0.8`?', opts: ['Returns class labels', 'Default `predict.glm` returns **log-odds (`link` scale)**, NOT `[0, 1]` probabilities—always pass **`type = "response"`**!', 'Drops rows with NA', 'Ignores factors'], ans: 1, exp: '`predict(..., type = "response")` converts log-odds cleanly via logistic sigmoid.' },
            { q: 'What silent disaster occurs if someone misspells `new_data = test` instead of **`newdata = test`** inside base `predict(fit, new_data = test)`?!', opts: ['Throws Unused Argument error', 'Because `predict()` accepts `...`, misspelled `new_data` is SILENTLY IGNORED and `predict()` predicts on **`train`**!!', 'Predicts NULL', 'Runs cross-validation'], ans: 1, exp: 'Always verify `length(preds) == nrow(test)` and check exact argument spelling `newdata =`!' },
            { q: 'Notice `set.seed(42)` before `sample()` / CV splits: why does reproducibility require setting a seed ONCE cleanly?', opts: ['Deterministic Mersenne-Twister PRNG makes CV splits, bootstrap CIs, and paper results 100% repeatable across machines!', 'Accelerates RNG', 'Required by lm()', 'Stops overfit'], ans: 1, exp: 'Never tune random seeds to cherry-pick favorable splits—keep one clean fixed constant!' },
            { q: 'Which tidy package converts clunky `summary(lm_fit)` list outputs directly into clean plot/merge-ready `tibble`s?', opts: ['ggstats', '`broom` (`broom::tidy()`, `broom::glance()`, `broom::augment()`)!', 'knitr', 'dplyr::tidy'], ans: 1, exp: '`broom` standardizes outputs cleanly across hundreds of CRAN modeling packages.' }
          ]
        },
        {
          id: 'r-performance-dt-rcpp',
          title: 'High-Performance R: Vectorization, Pre-Allocation, `data.table` & Bytecode/Rcpp',
          chapterTitle: 'Chapter 3: Modeling, Visualization & Ecosystem',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Measuring bottlenecks cleanly via profvis / bench::mark (never guess!)', 'Vectorization & matrix/C primitives beating loops 50x', 'data.table in-place reference updates (:=) for multi-million row speed', 'Rcpp C++ inner loops when vectorization can’t avoid sequential dependency'],
          shortSummary: 'Speed up R 10–100x cleanly by vectorizing formulas, pre-allocating containers, handling multi-GB tables in **`data.table`** (`:=` zero-copy!) or DuckDB, and profiling via `bench::mark`.',
          whyImportant: 'R’s default Copy-on-Modify clones big `data.frame`s on column edits if shared—while **`data.table` (`DT[, col := expr]`)** updates multi-million-row datasets **in-place with near-zero memory copies** cleanly!',
          realWorldUse: 'High-frequency financial/sensor ETL (`data.table`), custom C++ loops (`Rcpp`), and `bench::mark` regression checks.',
          explanation: [
            '**Three Rules of Fast R**: (1) Vectorize first (`cumsum`, `pmin`, matrix ops); (2) Pre-allocate before any loop (`numeric(N)`); (3) Use **`data.table`** / **DuckDB** when processing tens of millions of rows!',
            'Profile first with **`bench::mark()`** & **`profvis`**—beware classic beginner mistake benchmarking uncompiled one-liners without warmup or fair memory allocation checks!'
          ],
          howItWorks: 'Base `v <- double(n)` allocates contiguous RAM cleanly while built-in `rowSums`, `tabulate`, and `match` run straight inside C.',
          syntax: 'res <- double(length(xs)) # Pre-allocate!\n# Or vectorized C math: pmin(hi, pmax(lo, xs))',
          keyRules: ['Vectorize arithmetic, rolling/cumsum, and logical masks before optimizing loops.', 'Pre-allocate output vectors (`vector("double", n)`)—never grow vectors incrementally inside loops (`c(acc, x)`).', 'Remember `data.table` `DT[, x := 1]` mutates IN PLACE (`copy(DT)` first if callers retain original!).'],
          commonMistakes: ['Growing a `data.frame` row-by-row with `rbind(df, new_row)` inside a loop (`O(n^2)` catastrophic freeze—collect tiny frames into a `list` of rows, then combine ONCE with **`do.call(rbind, rows)`** or **`dplyr::bind_rows(rows)`**!!).'],
          terminology: [
            { term: 'rbind-in-Loop Trap', definition: 'Appending rows via `df <- rbind(df, r)` inside loops copies the entire table every iteration (`O(n^2)`); collect in a pre-allocated list and call `bind_rows` ONCE!' }
          ],
          code: 'rows <- lapply(1:3, function(i) data.frame(id = i, v = i * 10L))\ncombined <- do.call(rbind, rows)\ncat(nrow(combined), sum(combined[["v"]]), "\\n")',
          expectedOutput: '3 60',
          lineByLine: [{ line: 'do.call(rbind, rows)', explanation: 'Combines pre-built list of rows cleanly in a single fast step instead of O(n^2) `rbind` loops!' }],
          exercise: {
            title: 'Single-Pass Row Assembly & Vectorized Matrix Sum',
            question: 'Create `mat <- matrix(1:6, nrow = 2L, ncol = 3L)` (`1,3,5` on row 1 and `2,4,6` on row 2 in column-major order!) and compute fast C-level **`rowSums(mat)`** (`9` and `12`). Print `paste(rowSums(mat), collapse = ",")` -> `"9,12"`.',
            requirements: ['Use matrix + C-primitive rowSums cleanly remembering column-major layout'],
            starterCode: 'mat <- matrix(1:6, nrow = 2L, ncol = 3L)\n# Print rowSums(mat) collapsed with ","\n',
            hint: 'cat(paste(rowSums(mat), collapse = ","), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: '9,12' }],
            solutionCode: 'mat <- matrix(1:6, nrow = 2L, ncol = 3L)\ncat(paste(rowSums(mat), collapse = ","), "\\n", sep = "")',
            solutionExplanation: 'Remember R fills matrices **column-by-column** (`byrow = FALSE` default!), unlike C/NumPy row-major!'
          },
          mcqs: [
            { q: 'Why does `for (i in 1:10000) df <- rbind(df, new_row)` freeze scripts while `rows[[i]] <- new_row; bind_rows(rows)` finishes in 5ms?', opts: ['No reason', '`rbind` copies the ENTIRE growing `data.frame` on EVERY iteration (`O(n^2)`)—whereas pre-allocated `list` + single `bind_rows`/`rbindlist` runs in `O(n)`!', 'bind_rows runs C threads', 'Lists aren’t checked'], ans: 1, exp: 'Single biggest R data-frame ETL speed lesson!' },
            { q: 'Important Matrix surprise: what values sit in ROW 1 of `matrix(1:6, nrow = 2, ncol = 3)` in R vs NumPy?', opts: ['1, 2, 3', '**`1, 3, 5`**! R fills matrices **column-major** (matching Fortran/MATLAB) unless `byrow = TRUE` is passed!', '1, 4', 'SyntaxError'], ans: 1, exp: 'Pass `byrow = TRUE` explicitly whenever loading row-oriented literal tables!' },
            { q: 'When mutating a `data.table` inside a function (`dt[, z := x + 1]`), what surprise hits C/R Copy-on-Modify expectations?', opts: ['Copies dt safely', '`data.table` mutates `dt` **IN-PLACE by reference** (`:=`)! Call `dt2 <- copy(dt)` first if caller expects original unchanged!', 'Only adds column', 'Immutable error'], ans: 1, exp: 'In-place speed comes with explicit responsibility to `copy()` when immutability is wanted.' },
            { q: 'How can pure sequential loops that cannot vectorize (e.g. stateful MCMC / dynamic programming) reach C++ speed effortlessly in R?', opts: ['R compiler jit(3) only', '**`Rcpp`** (`Rcpp::cppFunction`) or **`cpp11`** compiling tiny C++ loops directly into callable R functions!', 'sapply', 'while loop'], ans: 1, exp: '`Rcpp` powers countless fast CRAN bioinformatics and quant libraries.' },
            { q: 'Wait—did modern R (`>= 3.5`) turn on Bytecode JIT compilation (`enableJIT(3)`) automatically?', opts: ['No, always interpreted', 'Yes! R compiles functions automatically on 2nd call to compact VM bytecode—AND vectorization/C primitives still dominate bottlenecks!', 'Only on Linux', 'Needs Rcpp'], ans: 1, exp: 'Profile with `profvis`/`bench::mark` before micro-tweaking bytecode.' }
          ]
        }
      ]
    },
    {
      id: 'r-m4-engineering',
      title: 'Module 4: Parallel Computing, Shiny, Testing, Clean Style & Security',
      description: 'Parallel R (`future`/`furrr`), Shiny Reactivity Fundamentals, Testing (`testthat` fakes & time injection), Clean Tidyverse Style (`lintr`), CLI Tooling (`Rscript`/optparse), Security & Input Validation, and `tidymodels` ML Hygiene.',
      topics: [
        {
          id: 'r-parallel-future',
          title: 'Parallel Computing (`parallel`, `future` / `furrr`), Seeds (`future.seed`) & Memory Rules',
          chapterTitle: 'Chapter 4: Production R & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Why avoid parallel::mclapply inside Windows OR RStudio GUI (forks unsafe!)', 'Unified cross-platform future::plan(multisession) + furrr::future_map', 'Statistical PRNG Safety: L’Ecuyer-CMRG parallel streams (`future.seed = TRUE`!!)', 'Passing large data cleanly avoiding serialization bloat'],
          shortSummary: 'Scale independent R simulations/bootstraps cleanly cross-platform with **`future` / `furrr`** (`plan(multisession)`), set parallel-safe L’Ecuyer RNG seeds (`future.seed = TRUE`), and avoid unsafe `mclapply` forks on Windows/GUIs.',
          whyImportant: 'Two sneaky parallel bugs in R: (1) `mclapply` ignores `mc.cores > 1` on **Windows** AND corrupts GUI threads in **RStudio**! (2) Running Monte Carlo simulations without **`future.seed = TRUE`** lets parallel workers accidentally draw **correlated/identical random numbers**!!',
          realWorldUse: 'Parallel bootstrap confidence intervals (`furrr::future_map`), `tidymodels` hyperparameter tuning, and multi-core file batch ETL.',
          explanation: [
            '**`future` + `furrr`**: write `future_map(items, fn, .options = furrr_options(seed = TRUE))` ONCE—works identically with `plan(sequential)` in tests and `plan(multisession, workers = 4)` on Windows/macOS/Linux!',
            '**Parallel PRNG Safety**: `seed = TRUE` automatically provisions statistically independent L’Ecuyer-CMRG sub-streams across every worker cleanly.'
          ],
          howItWorks: 'Always measure overhead first: spawning background `multisession` R workers costs ~1–2s + object serialization, so parallelize ONLY tasks taking > ~0.5s total.',
          syntax: '# future::plan(future::multisession, workers = 4)\n# furrr::future_map_dbl(1:10, sim, .options = furrr::furrr_options(seed = TRUE))',
          keyRules: ['Prefer `future` / `furrr` (`multisession`) over OS-specific `mclapply` forks.', 'ALWAYS enable `future.seed = TRUE` / `furrr_options(seed = TRUE)` whenever parallel workers generate random numbers.', 'Reset workers cleanly afterward via `plan(sequential)` (or `on.exit(plan(old_plan), add = TRUE)` inside helper functions!).'],
          commonMistakes: ['Capturing an open `DBI` SQLite/Postgres connection or C++ external pointer (`xgboost`/XML2) inside a `future` worker (`NULL` external pointer crash on child R processes!!).'],
          terminology: [
            { term: 'L’Ecuyer-CMRG Streams', definition: 'Cryptographically/statistically independent RNG sub-streams enabled by `future.seed = TRUE` preventing worker correlation.' }
          ],
          code: 'batch_calc <- function(chunks, fn) {\n  res <- lapply(chunks, fn)\n  unlist(res, use.names = FALSE)\n}\ncat(paste(batch_calc(list(1:2, 3:4), sum), collapse = ","), "\\n")',
          expectedOutput: '3,7',
          lineByLine: [{ line: 'unlist(res, use.names = FALSE)', explanation: 'Flattens batched worker results cleanly into one deterministic numeric vector!' }],
          exercise: {
            title: 'Worker Partition Chunker & Determinism Check',
            question: 'Split `vals <- 1:6` into `chunks <- split(vals, ceiling(seq_along(vals) / 2L))` (`c(1,2), c(3,4), c(5,6)`), compute per-chunk sum via `vapply(chunks, sum, integer(1))`, and print `"3,7,11"`.',
            requirements: ['Split cleanly into equal-size work chunks and collect deterministically with vapply'],
            starterCode: 'vals <- 1:6\nchunks <- split(vals, ceiling(seq_along(vals) / 2L))\n# Sum each chunk with vapply(..., integer(1)) and print "3,7,11"\n',
            hint: 'sums <- vapply(chunks, sum, integer(1))\ncat(paste(sums, collapse = ","), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: '3,7,11' }],
            solutionCode: 'vals <- 1:6\nchunks <- split(vals, ceiling(seq_along(vals) / 2L))\nsums <- vapply(chunks, sum, integer(1))\ncat(paste(sums, collapse = ","), "\\n", sep = "")',
            solutionExplanation: 'Chunking coarse work units minimizes IPC serialization overhead across parallel R workers cleanly!'
          },
          mcqs: [
            { q: 'Why does `parallel::mclapply(..., mc.cores = 4)` run ONLY on 1 core on Windows AND risk crashing RStudio GUI?', opts: ['Syntax bug', '`mclapply` uses POSIX `fork()`, unsupported on Windows AND unsafe inside multi-threaded GUIs—use `future::plan(multisession)` instead!', 'Max cores 2', 'Deprecated base'], ans: 1, exp: '`future` / `furrr` abstracts parallel backends cleanly cross-platform.' },
            { q: 'What silent statistical flaw happens in Monte Carlo bootstraps when omitting `seed = TRUE` in `future_lapply` / `furrr`?', opts: ['No randomness', 'Emits an RNG warning AND risks identical/overlapping random streams across workers—use **`seed = TRUE`** (L’Ecuyer-CMRG)!', 'Twice slower', 'Returns NA'], ans: 1, exp: '`future` warns automatically on RNG usage inside futures without `future.seed`!' },
            { q: 'What runtime crash (`external pointer is not valid`) occurs if you capture a live `DBI` Postgres connection inside a `future_map` worker?', opts: ['Locks table', 'C-level socket handles cannot serialize across separate OS `multisession` processes—connect inside each worker (or pass plain data/IDs)!', 'JSON fails', 'Slow disk'], ans: 1, exp: 'Never serialize `DBI`, `arrow` datasets, or `xgboost` raw external pointers across R workers.' },
            { q: 'Why split 100,000 tiny 1ms calculations into ~8 coarse chunks BEFORE calling `future_map`?', opts: ['Max 8 items in R', 'Dispatching 100,000 individual IPC future tasks spends minutes in serialization overhead instead of 10ms of math!', 'Requires factor', 'Stops GC'], ans: 1, exp: '`furrr` even chunks automatically cleanly (`furrr_options(scheduling = ...)`).' },
            { q: 'Inside a reusable package function switching `future::plan(multisession)`, what prevents leaving the caller’s global parallel plan changed afterward?', opts: ['Nothing', 'Save & restore: `old <- plan(multisession); on.exit(plan(old), add = TRUE)` (or let the caller configure `plan()`!)!', 'killWorkers()', 'detach(future)'], ans: 1, exp: 'Libraries should never overwrite user `plan()` settings globally without restoring!' }
          ]
        },
        {
          id: 'r-shiny-reactivity',
          title: 'Shiny Web Apps: Reactive Graph, `reactive()` vs `observeEvent()` & Modules (`NS`)',
          chapterTitle: 'Chapter 4: Production R & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Reactive Expressions (`reactive()` = cached pure computed value!) vs `observe()` side effects!', 'Preventing expensive recomputes with `bindEvent()` / `isolate()`', 'Shiny Modules (`moduleServer` + `NS(id)`) eliminating ID collisions!', 'Safe `req()` stopping partial missing-input errors gracefully'],
          shortSummary: 'Build fast, maintainable Shiny applications using pure cached **`reactive()`** nodes, **`bindEvent()`** triggers, **`req()`** missing-input guards, and isolated **Shiny Modules (`moduleServer` + `NS`)**.',
          whyImportant: 'Top beginner Shiny mistake: doing heavy filtering/API logic inside **`observe({ df <<- filter(...); })`** writing globals instead of returning a clean lazy cached **`filtered_df <- reactive({ req(input$cat); ... })`** shared safely across 5 charts!!',
          realWorldUse: 'Enterprise executive dashboards (`bslib` + `shiny`), clinical trial explorers, and interactive forecasting apps.',
          explanation: [
            '**`reactive()` vs `observe()`**: **`reactive()`** returns a **lazy cached value** computed ONLY when read AND upstream dependencies invalidate; **`observe()` / `bindEvent()`** executes **side effects** eagerly (DB write, modal alert, download)!',
            '**`req(input$col)`**: silently pauses reactive graphs cleanly (zero ugly red error text!) until required inputs hold valid truthy values; **Shiny Modules** (`NS(id)`) namespace UI + Server IDs cleanly for modular reuse!'
          ],
          howItWorks: 'Notice `bindCache(input$year, input$region)` caches computed plots & data across users/clicks cleanly in seconds!',
          syntax: '# UI: modUI <- function(id) { ns <- NS(id); selectInput(ns("x"), ...) }\n# Srv: modServer <- function(id) moduleServer(id, function(input, output, session) ...)',
          keyRules: ['Use `reactive()` for computed data/models and `observe() |> bindEvent(...)` strictly for side effects.', 'Guard missing inputs cleanly with `req(...)` rather than displaying red errors on startup.', 'Namespace reusable UI + server components inside **Shiny Modules** (`NS(id)` + `moduleServer`).'],
          commonMistakes: ['Putting shared mutable state OUTSIDE `server <- function(input, output, session)` (shares state across ALL connected users dangerously—put per-user state INSIDE `server`!!).', 'Recomputing identical heavy SQL/modeling code separately inside 3 `renderPlot` blocks instead of sharing one cached `reactive()`!'],
          terminology: [
            { term: 'reactive() vs observe()', definition: '`reactive()` computes a lazy cached output value cleanly; `observe()` triggers eager side effects without returning a value.' },
            { term: 'Shiny Module (NS)', definition: 'Self-contained UI + `moduleServer` pair prefixing IDs cleanly so modules can appear multiple times on one page without collisions.' }
          ],
          code: 'ns_id <- function(ns, id) paste0(ns, "-", id)\nreq_ok <- function(v) !is.null(v) && length(v) > 0L && any(nzchar(v))\ncat(ns_id("chart1", "select"), req_ok("abc"), req_ok(NULL), "\\n")',
          expectedOutput: 'chart1-select TRUE FALSE',
          lineByLine: [{ line: 'ns_id("chart1", "select")', explanation: 'Models Shiny `NS(id)` scoping preventing `"select"` collisions across multiple dashboard cards!' }],
          exercise: {
            title: 'Clean Reactive Cache Invalidator Simulator',
            question: 'Write a tiny R closure modeling `reactive()` lazy caching: store `dirty <- TRUE; cached <- NULL; calls <- 0L`: calling `read()` recomputes ONLY when `dirty` is `TRUE` (`calls <- calls + 1L; dirty <<- FALSE`), returning `cached`. Read twice (`calls=1`), call `invalidate()` (`dirty <<- TRUE`), read again (`calls=2`), printing `"1 2"`.',
            requirements: ['Use closure state with <<- to model lazy dirty-flag caching cleanly'],
            starterCode: 'make_reactive <- function(fn) {\n  dirty <- TRUE; cached <- NULL; calls <- 0L\n  list(\n    get = function() {\n      if (dirty) { cached <<- fn(); dirty <<- FALSE; calls <<- calls + 1L }\n      cached\n    },\n    invalidate = function() { dirty <<- TRUE },\n    count = function() calls\n  )\n}\nr <- make_reactive(function() 42L)\nignore <- r[["get"]]() ; ignore2 <- r[["get"]]() ; c1 <- r[["count"]]()\nr[["invalidate"]]() ; ignore3 <- r[["get"]]() ; c2 <- r[["count"]]()\ncat(c1, c2, "\\n")',
            hint: 'Notice lazy caching runs fn() once across repeated get() calls until invalidate() flips dirty!',
            testCases: [{ input: '(none)', expectedOutput: '1 2' }],
            solutionCode: 'make_reactive <- function(fn) {\n  dirty <- TRUE; cached <- NULL; calls <- 0L\n  list(\n    get = function() {\n      if (dirty) { cached <<- fn(); dirty <<- FALSE; calls <<- calls + 1L }\n      cached\n    },\n    invalidate = function() { dirty <<- TRUE },\n    count = function() calls\n  )\n}\nr <- make_reactive(function() 42L)\nignore <- r[["get"]]() ; ignore2 <- r[["get"]]() ; c1 <- r[["count"]]()\nr[["invalidate"]]() ; ignore3 <- r[["get"]]() ; c2 <- r[["count"]]()\ncat(c1, c2, "\\n")',
            solutionExplanation: 'Exactly how Shiny’s reactive graph avoids redundant recalculation across charts sharing one dataset!'
          },
          mcqs: [
            { q: 'Why does putting `user_df <- data.frame(...)` ABOVE `server <- function(input, output, session)` cause a privacy/multi-user bug in Shiny?!', opts: ['Shiny rejects globals', 'Variables outside `server()` share state globally across **EVERY concurrent visitor**—put user/session state strictly INSIDE `server()`!', 'Slower UI', 'Module NS clash'], ans: 1, exp: 'Objects outside `server()` belong solely to static shared read-only reference datasets!' },
            { q: 'Compare `reactive({ ... })` vs `observeEvent(input$go, { ... })`: which caches a return value for 4 plots cleanly?', opts: ['observeEvent', '`reactive()` (lazy cached value cleanly consumed by multiple `render*` outputs)!', 'reactiveValues', 'isolate'], ans: 1, exp: 'Reserve `observeEvent` / `observe() |> bindEvent()` strictly for side effects!' },
            { q: 'In Shiny UI + Server (`NS(id)`), what error silently breaks multi-card dashboards if you forget wrapping `"btn"` inside `ns("btn")` inside a Module?', opts: ['Syntax error', 'Two instances of the module emit identical `"btn"` HTML IDs—breaking JavaScript inputs and reacting unpredictably!', 'CRAN fail', 'R crashes'], ans: 1, exp: 'Wrap EVERY `inputId` and `outputId` in module UI functions with `ns(...)` (`moduleServer` handles it automatically on server!).' },
            { q: 'What clean Shiny helper halts downstream chart rendering gracefully (showing blank instead of red `Error: missing value`) when a filter starts unselected?', opts: ['stopifnot()', '`req(input$metric)`!', 'return(NULL)', 'tryCatch()'], ans: 1, exp: 'Remember `isTruthy` rules inside `req()`: `FALSE`, `NULL`, `""`, and `character(0)` all pause cleanly!' },
            { q: 'How do modern Shiny apps (`shiny >= 1.6`) cache expensive ggplot charts/queries automatically across identical user clicks?', opts: ['RData save', '`reactive(...) |> bindCache(input$x, input$y)`!', 'Sys.sleep', 'isolate'], ans: 1, exp: '`bindCache` supports even shared Redis caches across server processes!' }
          ]
        },
        {
          id: 'r-testing-fakes',
          title: 'Testing in R (`testthat` 3e, `withr::local_*`, Clock Injection & Pure Business Helpers)',
          chapterTitle: 'Chapter 4: Production R & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['testthat 3rd edition isolated tests + withr::local_envvar / local_tempdir()', 'Injecting Fakes & Clocks rather than brittle global mocks!', 'Extracting shiny / plumber core helpers cleanly into R/ for unit testing', 'Snapshot testing (expect_snapshot) cleanly'],
          shortSummary: 'Keep `testthat` suites fast and 100% isolated with **`withr::local_*`** auto-cleanup, dependency-injected clocks/stores, and pure business helpers extracted outside Shiny servers.',
          whyImportant: 'Notice `withr::local_envvar(MODE = "test")` or `withr::local_tempdir()` automatically cleans up **even if assertions fail midway** inside `test_that(...)`—never leave dirty env vars or temp files behind in global test sessions!!',
          realWorldUse: 'CRAN-passing `devtools::test()` suites, Shiny `testServer()`, and clean `testthat 3e` specs.',
          explanation: [
            '**`withr::local_*`**: `local_tempdir()`, `local_envvar()`, and `local_options()` tie cleanup automatically to the enclosing `test_that` frame cleanly with zero `tryCatch` cleanup boilerplate!',
            'Extract domain logic cleanly into plain R functions (`R/billing.R`) so 95% of tests run in milliseconds without launching Shiny browsers or DB servers!'
          ],
          howItWorks: 'Inject `now_fn = Sys.time` defaulting cleanly in prod while passing deterministic constants in unit tests.',
          syntax: '# test_that("expires cleanly", { withr::local_envvar(...); expect_identical(a, b) })',
          keyRules: ['Use `withr::local_*` (`local_tempdir`, `local_envvar`, `local_options`) for ALL temporary test setup.', 'Extract business rules out of Shiny/Plumber handlers into plain pure functions cleanly.', 'Prefer `expect_identical` for exact types (`1L`, `character(0)`) and `expect_equal` ONLY when numeric float tolerance is needed.'],
          commonMistakes: ['Calling `Sys.setenv(KEY = "test")` inside a test without restoring it afterward (poisoning all later tests!).'],
          terminology: [{ term: 'withr::local_* Scoping', definition: 'Registers automatic teardown (`on.exit` style) bound cleanly to the current `test_that()` frame.' }],
          code: 'is_expired <- function(exp_ms, now_fn = function() 0L) now_fn() >= exp_ms\nt <- 499L\nclk <- function() t\nbefore <- is_expired(500L, clk)\nt <- 500L\ncat(before, is_expired(500L, clk), "\\n")',
          expectedOutput: 'FALSE TRUE',
          lineByLine: [{ line: 'is_expired(500L, clk)', explanation: 'Clock closure tests exact expiry boundary cleanly without real delays!' }],
          exercise: {
            title: 'In-Memory Alert Recorder Fake & Assertion Verifier',
            question: 'Create `make_fake <- function() { log <- character(0); list(send = function(m) { log <<- c(log, m) }, read = function() log) }`. Send `"cpu:95"`, assert `identical(f$read(), "cpu:95")`, and print `"OK:"` + `f$read()` -> `"OK:cpu:95"`.',
            requirements: ['Build closure-backed Fake with send/read and verify via stopifnot(identical(...))'],
            starterCode: 'make_fake <- function() {\n  log <- character(0)\n  list(\n    send = function(m) { log <<- c(log, m) },\n    read = function() log\n  )\n}\nf <- make_fake()\n# Send "cpu:95", verify identical(f$read(), "cpu:95"), print OK:cpu:95\n',
            hint: 'f[["send"]]("cpu:95")\nstopifnot(identical(f[["read"]](), "cpu:95"))\ncat("OK:", f[["read"]](), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: 'OK:cpu:95' }],
            solutionCode: 'make_fake <- function() {\n  log <- character(0)\n  list(\n    send = function(m) { log <<- c(log, m) },\n    read = function() log\n  )\n}\nf <- make_fake()\nf[["send"]]("cpu:95")\nstopifnot(identical(f[["read"]](), "cpu:95"))\ncat("OK:", f[["read"]](), "\\n", sep = "")',
            solutionExplanation: 'Tiny self-contained Fakes test caller side-effects cleanly without mocking global packages.'
          },
          mcqs: [
            { q: 'Why does `withr::local_tempdir()` inside a `test_that()` block beat `dir <- tempdir()` + manual `unlink(dir)`?', opts: ['Faster SSD', '`local_tempdir()` creates a fresh unique directory AND deletes it automatically even if an assertion inside the test fails!', 'Shared across tests', 'Formats CSV'], ans: 1, exp: 'Notice also `tempdir()` alone returns the SINGLE shared session temp directory!' },
            { q: 'In `testthat`, compare `expect_equal(x, 1)` vs `expect_identical(x, 1L)` when `x = 1.0` (`double`):', opts: ['Both pass', '`expect_equal` PASSES (`1.0 == 1`), whereas **`expect_identical`** FAILS loudly catching `double` vs `integer` `1L` drift!', 'Both fail', 'expect_identical skips names'], ans: 1, exp: 'Use `expect_identical` when types & attributes matter cleanly.' },
            { q: 'How do Shiny engineers test reactive logic cleanly in milliseconds WITHOUT launching Selenium/Chromium (`shinytest2`) for every helper?', opts: ['Impossible without browser', 'Move domain helpers into pure `R/` functions (`expect_equal`) AND test server graphs directly in memory via **`shiny::testServer()`**!', 'Mock HTML strings', 'Run manual clicks'], ans: 1, exp: '`testServer()` tests `reactive` + `observe` flows right inside R in milliseconds!' },
            { q: 'What bug happens if a test calls `options(digits = 2)` globally without `withr::local_options(...)`?', opts: ['No effect', 'Changes global floating-point printing across EVERY subsequent test and session!', 'Syntax error', 'Resets CRAN'], ans: 1, exp: 'Never mutate global `options()`, `par()`, `Sys.setenv()`, or `plan()` in tests without `withr::local_*`!' },
            { q: 'Why test edge-case empty inputs (`numeric(0)`, `nrow(df) == 0`) specifically on R functions?', opts: ['No edge cases exist', 'Uncovers classic base-R bugs (`1:0` backwards loops, `mean(numeric(0)) -> NaN`, `sapply -> list()`, `drop = TRUE -> NULL`) immediately!', 'Faster CI', 'RStudio requirement'], ans: 1, exp: 'Empty vector & 1-row/1-column tests catch 80% of subtle R bugs!' }
          ]
        },
        {
          id: 'r-clean-tidyverse-style',
          title: 'Clean R Style Guide (`styler`, `lintr`), Guard Checks & Package Hygiene',
          chapterTitle: 'Chapter 4: Production R & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Tidyverse style: snake_case, <- assignment, explicit TRUE/FALSE (NEVER T / F!!)', 'Avoid <<- globals and attach()', 'Validate public boundaries explicitly (stopifnot / rlang::abort)', 'Check length == 1 && !is.na guards'],
          shortSummary: 'Eliminate sneaky R style bugs cleanly: ALWAYS spell **`TRUE`/`FALSE`** in full (never `T`/`F` which can be overwritten!!), enforce `lintr` checks, and validate boundaries explicitly.',
          whyImportant: 'NOTORIOUS R SHORTHAND BUG: **`T` and `F` are ordinary OVERWRITABLE VARIABLES (`T <- 0` runs cleanly!!)**—whereas **`TRUE` and `FALSE` are reserved language keywords**!! NEVER write `T` or `F`!!',
          realWorldUse: 'Tidyverse style compliance (`styler` / `lintr`), CRAN package gates, and production bio/fintech code.',
          explanation: [
            '**`TRUE` / `FALSE` Over `T` / `F`**: `read.csv(..., header = T)` BREAKS completely if someone loaded a column or variable named `T` (e.g. `T` = Temperature!)—`TRUE` and `FALSE` can NEVER be shadowed!',
            'Validate helper preconditions cleanly upfront (`if (!is.character(s) || length(s) != 1L || is.na(s))`) so weird vector inputs fail clearly at entry rather than mid-calculation!'
          ],
          howItWorks: 'Run `lintr::lint_dir()` in CI to catch `T`/`F`, `1:length(x)`, `= assignment`, and unused locals automatically.',
          syntax: 'is_valid_str <- function(s) is.character(s) && length(s) == 1L && !is.na(s)',
          keyRules: ['ALWAYS write `TRUE` and `FALSE` in full—NEVER `T` or `F`!', 'Validate scalar vs vector lengths (`length(x) == 1L && !is.na(x)`) cleanly at public helper boundaries.', 'Use explicit `snake_case` naming reserved without dots `.` (save `.` strictly for S3 methods!).'],
          commonMistakes: ['Writing `mean(x, na.rm = T)` in production code then breaking cleanly when a user variable `T <- FALSE` gets loaded!!'],
          terminology: [{ term: 'T / F Variable Shadow Trap', definition: '`T` and `F` are plain mutable global bindings (unlike reserved `TRUE`/`FALSE`), causing silent logic inversion if shadowed.' }],
          code: 'clean_tag <- function(s) {\n  if (!is.character(s) || length(s) != 1L || is.na(s)) return("NONE")\n  t <- tolower(trimws(s))\n  if (!nzchar(t)) "NONE" else t\n}\ncat(clean_tag("  PRO "), clean_tag(NA_character_), clean_tag(123), "\\n")',
          expectedOutput: 'pro NONE NONE',
          lineByLine: [{ line: '!is.character(s) || length(s) != 1L || is.na(s)', explanation: 'Rejects numeric vectors, multi-element vectors, and `NA` cleanly at boundary!' }],
          exercise: {
            title: 'Scalar String Contract Validator & Cleaner',
            question: 'Write `norm_code <- function(s) { if (!is.character(s) || length(s) != 1L || is.na(s)) return("BAD"); v <- toupper(trimws(s)); if (!nzchar(v)) "BAD" else v }`. Test `" ab "` -> `"AB"`, `""` -> `"BAD"`, `c("a", "b")` -> `"BAD"`, printing `"AB BAD BAD"`.',
            requirements: ['Check is.character, length == 1L, !is.na, and nzchar cleanly using TRUE/FALSE'],
            starterCode: 'norm_code <- function(s) {\n  # Enforce scalar non-NA non-empty character cleanly\n  "BAD"\n}\ncat(norm_code(" ab "), norm_code(""), norm_code(c("a", "b")), "\\n")',
            hint: 'if (!is.character(s) || length(s) != 1L || is.na(s)) return("BAD")\nv <- toupper(trimws(s))\nif (!nzchar(v)) "BAD" else v',
            testCases: [{ input: '(none)', expectedOutput: 'AB BAD BAD' }],
            solutionCode: 'norm_code <- function(s) {\n  if (!is.character(s) || length(s) != 1L || is.na(s)) return("BAD")\n  v <- toupper(trimws(s))\n  if (!nzchar(v)) "BAD" else v\n}\ncat(norm_code(" ab "), norm_code(""), norm_code(c("a", "b")), "\\n")',
            solutionExplanation: 'Guarding scalar contracts catches unexpected length-2 vectors early cleanly!'
          },
          mcqs: [
            { q: 'Why do CRAN checks & `lintr` immediately fail code containing `header = T` or `na.rm = F`?', opts: ['Deprecated syntax', '`T` and `F` are ordinary OVERWRITABLE VARIABLES (`T <- FALSE` works cleanly!) whereas `TRUE` / `FALSE` are unforgeable keywords!', 'Slow lookup', 'Only R 4'], ans: 1, exp: 'ALWAYS write full `TRUE` and `FALSE`!' },
            { q: 'Notice what happens in `if (nzchar(NA_character_)) "OK"` cleanly in R?!', opts: ['Returns FALSE', '**`nzchar(NA)` returns `TRUE`** (`nchar(NA) == NA`, yet `nzchar(NA)` historically evaluates `TRUE` unless `keepNA = TRUE`!)—ALWAYS check `!is.na(s) && nzchar(s)`!', 'Throws Error', 'Returns NA'], ans: 1, exp: 'SUBTLE base-R trap (`nzchar(NA_character_) == TRUE` unless passing `keepNA = TRUE`!). Always guard `!is.na(s)` first!' },
            { q: 'What lint check prevents `stats::filter` vs `dplyr::filter` errors silently hiding in shared R files?', opts: ['T_and_F_linter', '`object_usage_linter` / explicit `pkg::fn` namespace hygiene + `conflicted`!', 'assignment_linter', 'seq_linter'], ans: 1, exp: 'Clean CI linting pairs `styler` + `lintr` automatically.' },
            { q: 'Wait—why check `length(x) == 1L` on arguments passed into scalar `if (...)` guards?', opts: ['No reason', 'In R, `is.character(c("a", "b"))` returns `TRUE` (vectors!)—so forgetting `length == 1L` crashes `if` cleanly on multi-element inputs!', 'Saves heap', 'Converts numeric'], ans: 1, exp: 'Everything in R can be multi-element unless length is checked!' },
            { q: 'What tool auto-formats R scripts consistently matching the Tidyverse Style Guide (`<-`, spacing, indents)?', opts: ['perltidy', '`styler` (`styler::style_dir()`)!', 'formatR only', 'RStudio clean'], ans: 1, exp: '`styler` formats safely preserving comments cleanly.' }
          ]
        },
        {
          id: 'r-cli-rscript',
          title: 'R CLI Automation (`Rscript`, `commandArgs`, `stderr()` Logs & Clean Exit Status)',
          chapterTitle: 'Chapter 4: Production R & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Rscript --vanilla avoiding .Rprofile / .RData pollution!', 'commandArgs(trailingOnly = TRUE) clean CLI arg parsing', 'message() / cat(..., file = stderr()) vs cat() STDOUT pipes', 'quit(save = "no", status = code) clean exit'],
          shortSummary: 'Build deterministic CLI pipelines using **`Rscript --vanilla`**, parse flags via `commandArgs(trailingOnly = TRUE)` + `optparse`, write logs cleanly to `stderr()`, and pass `save = "no"` on exit.',
          whyImportant: 'Running plain `Rscript` loads local `.Rprofile` & `.RData` user clutter invisibly—ALWAYS run production batch jobs via **`Rscript --vanilla script.R`** cleanly so pipelines stay reproducible!!',
          realWorldUse: 'Linux cron R ETL jobs, Dockerized Nextflow/Snakemake bioinformatics R scripts, and CI pipelines.',
          explanation: [
            '**`Rscript --vanilla`**: skips user `~/.Rprofile`, site startup scripts, and `.RData` restoring—ensuring identical clean execution across laptops & servers!',
            'Send diagnostic warnings via `message(...)` or **`cat(..., file = stderr())`** leaving `STDOUT` clean for piped JSON/CSV; quit via **`quit(save = "no", status = 1L)`** so CI detects failures cleanly without dumping unwanted `.RData` files!'
          ],
          howItWorks: 'Always write testable `parse_cli(args)` taking `args = commandArgs(trailingOnly = TRUE)` so unit specs test CLI flag validation directly without spawning shells.',
          syntax: 'parse_cli <- function(args = commandArgs(trailingOnly = TRUE)) { ... }\n# Exit cleanly: quit(save = "no", status = 1L)',
          keyRules: ['Run batch & CI scripts with **`Rscript --vanilla`** for total reproducibility.', 'Write logs cleanly to `stderr()` (`message()` / `cat(..., file = stderr())`) preserving clean STDOUT.', 'Pass `save = "no"` to `quit(...)` avoiding leftover `.RData` files or prompt hangs.'],
          commonMistakes: ['Calling `quit()` without `save = "no"` in interactive/batch transitions or running production cron scripts without `--vanilla` picking up personal `.Rprofile` tweaks!'],
          terminology: [{ term: 'Rscript --vanilla', definition: 'Invokes R bypassing user `.Rprofile`, startup options, and workspace `.RData` restores cleanly.' }],
          code: 'parse_cli <- function(args) {\n  idx <- match("--workers", args)\n  w <- if (!is.na(idx) && idx < length(args)) suppressWarnings(as.integer(args[idx + 1L])) else 1L\n  if (is.na(w) || w < 1L) return(list(ok = FALSE, w = 1L))\n  list(ok = TRUE, w = w)\n}\na <- parse_cli(c("--workers", "4"))\nb <- parse_cli(c("--workers", "bad"))\ncat(a[["ok"]], a[["w"]], b[["ok"]], "\\n")',
          expectedOutput: 'TRUE 4 FALSE',
          lineByLine: [{ line: 'match("--workers", args)', explanation: 'Tests clean `args` array decoupled directly from `commandArgs(trailingOnly = TRUE)`!' }],
          exercise: {
            title: 'Pure `commandArgs` Flag Validator & Port Range Guard',
            question: 'Write `parse_port <- function(args) { i <- match("--port", args); if (is.na(i) || i >= length(args)) return(NA_integer_); p <- suppressWarnings(as.integer(args[i + 1L])); if (is.na(p) || p < 1L || p > 65535L) NA_integer_ else p }`. Print `parse_port(c("--port", "8080"))` and `parse_port(c("--port", "abc"))` -> `"8080 NA"`.',
            requirements: ['Parse simulated commandArgs cleanly checking bounds 1..65535'],
            starterCode: 'parse_port <- function(args) {\n  # Look up "--port", parse integer, require 1..65535 else NA_integer_\n  NA_integer_\n}\ncat(parse_port(c("--port", "8080")), parse_port(c("--port", "abc")), "\\n")',
            hint: 'i <- match("--port", args)\nif (is.na(i) || i >= length(args)) return(NA_integer_)\np <- suppressWarnings(as.integer(args[i + 1L]))\nif (is.na(p) || p < 1L || p > 65535L) NA_integer_ else p',
            testCases: [{ input: '(none)', expectedOutput: '8080 NA' }],
            solutionCode: 'parse_port <- function(args) {\n  i <- match("--port", args)\n  if (is.na(i) || i >= length(args)) return(NA_integer_)\n  p <- suppressWarnings(as.integer(args[i + 1L]))\n  if (is.na(p) || p < 1L || p > 65535L) NA_integer_ else p\n}\ncat(parse_port(c("--port", "8080")), parse_port(c("--port", "abc")), "\\n")',
            solutionExplanation: 'Isolated `args` parameter lets CLI validation pass `testthat` without spawning OS subprocesses.'
          },
          mcqs: [
            { q: 'Why prefix batch cron & CI calls with **`Rscript --vanilla script.R`** cleanly?', opts: ['Compiles C++', 'Skips local `~/.Rprofile` and `.RData` files so jobs never depend invisibly on user environment files!', 'Doubles RAM', 'Enables pipes'], ans: 1, exp: 'Every Docker/Nextflow production R entrypoint uses `--vanilla`.' },
            { q: 'Notice `commandArgs()` vs `commandArgs(trailingOnly = TRUE)`: what extra junk does omitting `trailingOnly = TRUE` return?', opts: ['Env vars', 'Internal R interpreter binary paths & `--slave`/`--no-restore` flags ahead of user arguments!', 'Only script name', 'Empty vector'], ans: 1, exp: 'ALWAYS set `trailingOnly = TRUE` cleanly when reading user CLI arguments!' },
            { q: 'Where does built-in `message("loading...")` write cleanly vs `cat("1,2\\n")`?', opts: ['Both STDOUT', '`message()` writes cleanly to **`stderr()`** keeping `STDOUT` pure machine-readable data for downstream pipes!', 'Discards output', 'Writes log file'], ans: 1, exp: 'Also notice `suppressMessages()` works automatically on `message()`.' },
            { q: 'When failing intentionally at the end of a batch R script, what prevents R from asking `"Save workspace image?"` or dumping `.RData`?', opts: ['stop() only', '`quit(save = "no", status = 1L)` (note `Rscript` defaults `--no-save`, yet `save = "no"` explicitly guarantees clean exit!)!', 'break()', 'exit(1)'], ans: 1, exp: 'Explicit `status = 1L` signals CI failure cleanly.' },
            { q: 'Why wrap `as.integer(user_arg)` inside `suppressWarnings(...)` ONLY when explicitly checking `is.na(p)` right on the very next line?', opts: ['Hides bugs', 'Turns noisy `"NAs introduced by coercion"` console noise into a clean testable `NA_integer_` check returning a friendly error message!', 'Makes float integer', 'Prevents crash'], ans: 1, exp: 'Never suppress warnings broadly—suppress ONLY on a single checked parser call.' }
          ]
        },
        {
          id: 'r-security-validation',
          title: 'R Security & Defensive Coding: CSV Formula Injection, Path Traversal & Unsafe `load`/`parse`',
          chapterTitle: 'Chapter 4: Production R & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['NEVER load(.RData) or readRDS() from untrusted internet users!!', 'NEVER eval(parse(text = input$expr)) in Shiny/Plumber!! (Arbitrary RCE!)', 'CSV Formula Injection (=CMD|..., +1, -1, @SUM) when exporting Excel CSVs!', 'Path validation (normalizePath(..., mustWork = FALSE)) & Secret Masking'],
          shortSummary: 'Eliminate R-specific security hazards cleanly: ban **`eval(parse(text = ...))`** & untrusted **`readRDS`/`load`**, neutralize **CSV Excel Formula Injection**, and block path escapes cleanly.',
          whyImportant: 'TWO UNIQUE R VULNERABILITIES: (1) Shiny apps using `eval(parse(text = input$col))` give visitors **full arbitrary R code execution** (`system("cat /etc/passwd")`)!! (2) Exporting CSV cells starting with **`=`, `+`, `-`, `@`** executes arbitrary formulas/commands inside users’ Microsoft Excel!!',
          realWorldUse: 'Secure enterprise Shiny dashboards, HIPAA/GDPR clinical CSV exporters, and safe Plumber APIs.',
          explanation: [
            '**No Dynamic String `eval(parse())`**: allowlist options via exact `df[[input$col]]` or `dplyr` `{{ }}` / `.data[[col]]` — NEVER evaluate raw user strings!',
            '**CSV Formula Neutralization**: prefix untrusted exported CSV cells starting with `=`, `+`, `-`, `@` cleanly with a leading tab or single quote (`"\'"`) before `write_csv`, and NEVER call `readRDS`/`load` on untrusted network uploads (deserialization can trigger arbitrary package hooks/code!).'
          ],
          howItWorks: '`normalizePath(file.path(base, rel), mustWork = FALSE)` resolves OS `..` segments cleanly before verifying prefix containment inside `base`!',
          syntax: 'if (grepl("^[=+@-]", cell)) paste0("\'", cell) else cell',
          keyRules: ['NEVER run `eval(parse(text = user_str))`—use `.data[[col]]` or static allowlists cleanly!', 'Neutralize leading `=`, `+`, `-`, `@` characters in untrusted text exported to Excel CSVs.', 'Do NOT deserialize untrusted `.rds` / `.RData` files (exchange untrusted data strictly via CSV, JSON, or Parquet!).'],
          commonMistakes: ['Using `eval(parse(text = paste0("df$", input$col)))` in Shiny (`df[[input$col]]` or `.data[[input$col]]` works cleanly with ZERO code injection!!).'],
          terminology: [{ term: '.data[[col]] vs eval(parse())', definition: 'Tidyverse `.data[[var]]` pronounces exact safe column lookup eliminating `eval(parse())` Shiny RCE vulnerabilities cleanly.' }],
          code: 'safe_csv_cell <- function(s) {\n  if (grepl(r"(^[=+@-])", s, perl = TRUE)) paste0("\'", s) else s\n}\ncat(safe_csv_cell("=HYPERLINK(...)"), safe_csv_cell("normal"), "\\n")',
          expectedOutput: '\'=HYPERLINK(...) normal',
          lineByLine: [{ line: 'if (grepl(r"(^[=+@-])", s, perl = TRUE)) paste0("\'", s)', explanation: 'Neutralizes dangerous Excel formula prefixes cleanly before CSV export!' }],
          exercise: {
            title: 'Allowlisted Safe URL Scheme & Secret Scrubbing',
            question: 'Write `safe_href <- function(u) if (grepl(r"(^https?://)", tolower(u), perl = TRUE)) u else "#"` AND `mask_tok <- function(s) if (nchar(s) > 4L) paste0("***", substr(s, nchar(s) - 1L, nchar(s))) else "***"`. Print `safe_href("https://r-project.org")` + `" "` + `safe_href("javascript:1")` + `" "` + `mask_tok("sec_99")` -> `"https://r-project.org # ***99"`.',
            requirements: ['Use grepl(^https?://) allowlist and substr masking cleanly'],
            starterCode: 'safe_href <- function(u) if (grepl(r"(^https?://)", tolower(u), perl = TRUE)) u else "#"\nmask_tok <- function(s) {\n  # Return "***" + last 2 chars if nchar(s) > 4 else "***"\n  "***"\n}\ncat(safe_href("https://r-project.org"), safe_href("javascript:1"), mask_tok("sec_99"), "\\n")',
            hint: 'if (nchar(s) > 4L) paste0("***", substr(s, nchar(s) - 1L, nchar(s))) else "***"',
            testCases: [{ input: '(none)', expectedOutput: 'https://r-project.org # ***99' }],
            solutionCode: 'safe_href <- function(u) if (grepl(r"(^https?://)", tolower(u), perl = TRUE)) u else "#"\nmask_tok <- function(s) {\n  if (nchar(s) > 4L) paste0("***", substr(s, nchar(s) - 1L, nchar(s))) else "***"\n}\ncat(safe_href("https://r-project.org"), safe_href("javascript:1"), mask_tok("sec_99"), "\\n")',
            solutionExplanation: 'Combines safe link scheme allowlisting with credential redaction cleanly.'
          },
          mcqs: [
            { q: 'How do you look up a user-chosen column name inside Shiny `dplyr::filter` WITHOUT vulnerable `eval(parse(text = ...))`?!', opts: ['attach(df)', 'Use tidyverse **`.data[[input$col]]`** (or base `df[[input$col]]` checked against `colnames(df)`!)!', 'get(input$col)', 'as.formula()'], ans: 1, exp: '`.data[[col]]` guarantees exact data-mask lookup with ZERO R expression evaluation!' },
            { q: 'Why neutralize leading `=`, `+`, `-`, `@` characters in user names/comments before exporting to `.csv` opened in Excel?', opts: ['CSV syntax error', 'Prevents **CSV Formula Injection** where Excel executes `=CMD|...` commands when analysts open exported spreadsheets!', 'Avoids numeric parse', 'Strips UTF-8'], ans: 1, exp: 'Essential enterprise safeguard for admin/CRM data exports.' },
            { q: 'Why NEVER pass untrusted binary uploads directly into `readRDS()` or `load()`?', opts: ['Slow RAM', '`.rds` / `.RData` deserialize arbitrary R expressions, active bindings, and package hooks (deserialization RCE!)—exchange untrusted files via CSV, JSON, or Parquet!', 'Only local paths', 'Version lock'], ans: 1, exp: 'Parquet and JSON carry pure data schemas safely with zero R eval.' },
            { q: 'Wait—check path sanitization carefully in R: what subtle cross-platform detail does `normalizePath(target, winslash = "/", mustWork = FALSE)` solve cleanly?', opts: ['Creates dirs', 'Resolves Windows/POSIX slashes consistently AND prevents erroring when checking a new upload target path that doesn’t exist yet!', 'Hashes filename', 'Deletes ..'], ans: 1, exp: 'Validate resolved path starts strictly with `paste0(base_norm, "/")`!' },
            { q: 'Also watch `system(paste("ls", user_arg))` in R: how do you invoke an external CLI safely WITHOUT `/bin/sh` shell command injection?', opts: ['system2() with args vector!', 'ALWAYS use **`system2(cmd, args = c(...))`** (passing separate argument vectors cleanly bypassing shell string interpolation!)', 'shell()', 'Always safe in system'], ans: 0, exp: '`system2("tool", args = c(flag, file))` separates command from arguments cleanly!' }
          ]
        },
        {
          id: 'r-tidymodels-ml-basics',
          title: 'Modern ML Hygiene (`tidymodels` / `rsample` Splits, Leakage-Free `recipes` & Metrics)',
          chapterTitle: 'Chapter 4: Production R & Engineering',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Train/Test Split FIRST (rsample::initial_split) preventing Data Leakage!', 'NEVER scale/impute BEFORE splitting train vs test (`recipes::prep` strictly on train!!)', 'Stratified splits for imbalanced targets (strata = label)', 'Classification vs Regression metrics (`yardstick`: RMSE, ROC-AUC)'],
          shortSummary: 'Prevent **Data Leakage** in predictive modeling cleanly: split train/test FIRST (`rsample`), compute imputation/normalization parameters ONLY on training data (`recipes`), and measure metrics via `yardstick`.',
          whyImportant: 'Top silent ML mistake across R & Python tutorials: calling `scale(df$x)` or `impute_median(df)` on the **WHOLE dataset BEFORE train/test splitting** leaks test-set mean/variance straight into training (**optimistic fake accuracy that collapses in production!!**)!',
          realWorldUse: 'Leakage-proof credit scoring, churn prediction (`tidymodels` workflows), and stratified clinical cross-validation.',
          explanation: [
            '**Zero-Leakage Pipeline (`tidymodels`)**: (1) Split `initial_split(df, strata = target)` FIRST; (2) Bundle preprocessing (`recipe` centering/scaling/imputation) + model (`parsnip`) inside one `workflow()`; (3) `fit(wf, train)` learns scalers ONLY from `train`, applying identical `train` params safely to `test`!',
            '**Evaluate Appropriately**: avoid accuracy traps on 99:1 imbalanced classes—inspect **ROC-AUC / PR-AUC / F1 (`yardstick`)** instead.'
          ],
          howItWorks: 'Notice `bake(prepped_recipe, new_data = test)` applies exact saved `train` means/SDs onto `test` automatically cleanly!',
          syntax: '# workflow() |> add_recipe(rec) |> add_model(spec) |> fit(data = train)',
          keyRules: ['ALWAYS perform train/test splitting BEFORE computing means, medians, scalers, PCA, or target encoding!', 'Include `strata = outcome` on imbalanced classification splits so rare classes stay proportional.', 'Bundle preprocessing + model in one pipeline (`tidymodels workflow`) so production inference reuses exact training transforms automatically.'],
          commonMistakes: ['Standardizing `x_scaled <- (x - mean(x)) / sd(x)` on full `df` before `train_idx` splitting (classic Data Leakage!).', 'Evaluating 1% fraud model purely on overall accuracy (`99%` dummy model predicting "always safe"!).'],
          terminology: [
            { term: 'Preprocessing Data Leakage', definition: 'Computing normalization/imputation stats across combined train + test data before splitting, artificially inflating offline validation scores.' }
          ],
          code: 'tr <- c(10, 20, 30); te <- c(50)\nmu <- mean(tr); sdev <- sd(tr)\nz_tr <- (tr - mu) / sdev; z_te <- (te - mu) / sdev\ncat(sprintf("tr_mean=%.1f te_z=%.2f", mean(z_tr), z_te), "\\n")',
          expectedOutput: 'tr_mean=0.0 te_z=3.00',
          lineByLine: [{ line: 'z_te <- (te - mu) / sdev', explanation: 'Scales `test` strictly using training-derived `mu` and `sdev` (zero test leakage!!).' }],
          exercise: {
            title: 'Leak-Free Train-Only Median Imputation',
            question: 'Write `fit_impute <- function(tr, te) { med <- median(tr[!is.na(tr)]); tr[is.na(tr)] <- med; te[is.na(te)] <- med; list(tr = tr, te = te, med = med) }`. Pass `tr = c(2, NA, 8, 4)` (sorted `2, 4, 8` -> median **`4`**!) and `te = c(100, NA)` (NOT included in median!). Print `r$med` and `r$te[2]` -> `"4 4"`.',
            requirements: ['Compute median strictly on non-NA train values and apply to both tr and te cleanly'],
            starterCode: 'fit_impute <- function(tr, te) {\n  # Compute median ONLY on non-NA tr, impute both tr & te, return list(tr, te, med)\n  list(tr = tr, te = te, med = 0)\n}\nr <- fit_impute(c(2, NA, 8, 4), c(100, NA))\ncat(r[["med"]], r[["te"]][2], "\\n")',
            hint: 'med <- median(tr[!is.na(tr)])\ntr[is.na(tr)] <- med\nte[is.na(te)] <- med\nlist(tr = tr, te = te, med = med)',
            testCases: [{ input: '(none)', expectedOutput: '4 4' }],
            solutionCode: 'fit_impute <- function(tr, te) {\n  med <- median(tr[!is.na(tr)])\n  tr[is.na(tr)] <- med\n  te[is.na(te)] <- med\n  list(tr = tr, te = te, med = med)\n}\nr <- fit_impute(c(2, NA, 8, 4), c(100, NA))\ncat(r[["med"]], r[["te"]][2], "\\n")',
            solutionExplanation: 'Even though `te` contains outlier `100`, keeping test statistics isolated guarantees zero leakage!'
          },
          mcqs: [
            { q: 'Why does computing `df$x <- scale(df$x)` BEFORE `rsample::initial_split(df)` invalidate evaluation scores?!', opts: ['Breaks factors', 'Mean & SD of test rows leak into training transforms (**Data Leakage**), inflating validation scores falsely!', 'Slower fit', 'Converts vector to matrix'], ans: 1, exp: 'Wait: `base::scale()` ALSO returns a 1-col matrix instead of a plain vector causing headaches—use `recipes::step_normalize` cleanly inside `workflow()`!' },
            { q: 'How does **`tidymodels::workflow()`** eliminate training-serving preprocessing skew in production R APIs?', opts: ['Saves CSV copies', 'Couples the `recipe` (imputers/encoders/scalers fitted ONLY on train) + model into ONE object applied identically during `predict(wf, new_data)`!', 'Skips CV', 'Hardcodes seeds'], ans: 1, exp: 'Impossible to forget scaling or dummy-encoding steps at prediction time.' },
            { q: 'When building a 5-fold CV split on a dataset where 98% are negative and 2% positive (`label`), what argument prevents empty positive folds?', opts: ['seed = 42', '`strata = label` (stratified sampling keeps 2% positive rate consistent across train/test/folds!)', 'prop = 0.8', 'breaks = 5'], ans: 1, exp: 'Stratified sampling stabilizes minority-class variance dramatically.' },
            { q: 'On that same 98% negative dataset, why is reporting `accuracy = 98%` misleading compared to `yardstick::roc_auc` / `pr_auc`?', opts: ['No difference', 'Predicting "all negative" scores 98% accuracy with zero predictive skill—`roc_auc`/`pr_auc` measures real ranking & minority sensitivity!', 'Accuracy drops NAs', 'Needs linear model'], ans: 1, exp: 'Always pair imbalance-aware metrics (`pr_auc` / F1) with calibration checks.' },
            { q: 'Wait—check that trap from Q1: what subtle R quirk occurs if you put **`base::scale(v)`** directly inside a `data.frame` column (`df$z <- scale(df$x)`)?', opts: ['Nothing', '`base::scale()` returns a **matrix with attributes** (`"scaled:center"`), breaking `dplyr`/JSON tools unless unwrapped via **`as.numeric(scale(v))`**!', 'Drops NAs', 'Throws Error'], ans: 1, exp: 'Another reason `recipes::step_normalize()` or explicit `(x - mu) / sd` is cleaner!' }
          ]
        }
      ]
    },
    {
      id: 'r-m5-projects',
      title: 'Module 5: Projects & R Engineering Interview Prep',
      description: 'Senior R Data Science & Engineering interview prep (`<-` vs `=`, `NA` rules, `df[,1]` drop trap, `vapply` vs `sapply`, Copy-on-Modify) plus Beginner, Intermediate, and Capstone R projects.',
      topics: [
        {
          id: 'r-interview-prep',
          title: 'Top R Interview Questions (`[[` vs `[`, `drop = FALSE`, `vapply`, `NA`/`NULL`, Vectorization)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Train [ vs [[ & NULL deletion', 'df[,1,drop=FALSE] + $ partial match + NA rows in df[cond,]', 'as.numeric(as.character(factor)) + T/F keyword trap', 'seq_along(x) vs 1:length(x) & vapply vs sapply'],
          shortSummary: 'Synthesize R’s essential production traps and engineering idioms cleanly: `[[` vs `[`, `drop = FALSE`, `vapply`, `NA` propagation, Copy-on-Modify, and vectorized computing.',
          whyImportant: 'Senior R roles (biotech, quant, data platforms, Shiny engineering) immediately probe whether you recognize R’s silent language edge cases cleanly.',
          realWorldUse: 'Principal/Senior Data Scientist & R Platform Engineer interviews and code reviews.',
          explanation: [
            '**Safety Pillars**: `[[` (no `$` partial match), `drop = FALSE` (keep 2D table!), `seq_along` (never `1:length`), `vapply` (never untyped `sapply`), `TRUE`/`FALSE` (never `T`/`F`), `is.na`/`is.null` (never `== NA`), `as.numeric(as.character(f))`!',
            '**Architecture**: vectorize -> pre-allocate -> `data.table`/DuckDB; `dplyr` 1.1+ `.by` + `relationship =`; Shiny `reactive()` + `req()` + Modules.'
          ],
          howItWorks: 'Knowing both Tidyverse ergonomics AND zero-dependency base-R invariants makes your R code fast, portable, and reliable.',
          syntax: '# Pillars: [[col]] | drop = FALSE | vapply | seq_along | TRUE/FALSE | is.na()',
          keyRules: ['State clearly how `NA` differs from `NULL` and why `x == NA` returns `NA`.', 'Explain `[1]` vs `[[1]]` and why `df[, 1]` drops dimensions unless `drop = FALSE`.', 'Show how `vapply` + `seq_along` prevent empty-input bugs in reusable libraries.'],
          commonMistakes: ['Claiming `sapply` always returns a vector (`sapply(list(), nchar)` returns `list()`!) or `1:0` returns empty (`c(1, 0)`!).'],
          terminology: [{ term: 'Empty-Input Safety', definition: 'Combining `seq_along(x)`, `vapply(..., type(1))`, and `length == 0L` guards so edge-case empty datasets never crash R pipelines.' }],
          code: 'r_fact <- function(k) switch(k,\n  factor_num = "as.numeric(as.character(f))",\n  empty_loop = "seq_along(x)",\n  keep_2d    = "drop = FALSE",\n  "vapply"\n)\ncat(r_fact("factor_num"), "|", r_fact("empty_loop"), "|", r_fact("keep_2d"), "\\n")',
          expectedOutput: 'as.numeric(as.character(f)) | seq_along(x) | drop = FALSE',
          lineByLine: [{ line: 'switch(k, factor_num = ..., "vapply")', explanation: 'Crisp string dispatch covering top 4 R engineering pitfalls cleanly.' }],
          exercise: {
            title: 'R Pitfall Fix Selector',
            question: 'Write `fix_r <- function(trap) switch(trap, empty_apply = "vapply", na_test = "is.na", zip_csv = "col_types", "drop = FALSE")`. Print outputs for `"empty_apply"`, `"na_test"`, `"zip_csv"` space-separated -> `"vapply is.na col_types"`.',
            requirements: ['Use clean base switch() matching R best practices'],
            starterCode: 'fix_r <- function(trap) "drop = FALSE"\ncat(fix_r("empty_apply"), fix_r("na_test"), fix_r("zip_csv"), "\\n")',
            hint: 'fix_r <- function(trap) switch(trap, empty_apply = "vapply", na_test = "is.na", zip_csv = "col_types", "drop = FALSE")',
            testCases: [{ input: '(none)', expectedOutput: 'vapply is.na col_types' }],
            solutionCode: 'fix_r <- function(trap) switch(trap, empty_apply = "vapply", na_test = "is.na", zip_csv = "col_types", "drop = FALSE")\ncat(fix_r("empty_apply"), fix_r("na_test"), fix_r("zip_csv"), "\\n")',
            solutionExplanation: 'Maps production R bugs immediately to their exact type-safe solutions.'
          },
          mcqs: [
            { q: 'Which two constructs together eliminate empty-vector bugs inside reusable R loop/map functions?', opts: ['1:length(x) and sapply', '`seq_along(x)` and `vapply(x, fn, type(1))`!', 'seq(1, n) and lapply', 'while and unlist'], ans: 1, exp: 'Both guarantee deterministic empty behavior (`integer(0)` etc.) cleanly!' },
            { q: 'Why does `sum(df[df$pts > 10, "cents"])` FAIL if `"pts"` has `NA`s unless `which()` or `!is.na()` is included?', opts: ['Drops all rows', 'Indexing by an `NA` mask inserts phantom `NA` rows turning `sum()` into **`NA`**!', 'Converts cents to character', 'Zero error'], ans: 1, exp: 'Wrap `[which(df$pts > 10), ...]` or pass `na.rm = TRUE` explicitly after cleaning!' },
            { q: 'What guarantees `mean(c(NA_real_))` returns `NA` cleanly vs `mean(numeric(0))`?', opts: ['Both return NA', '`mean(numeric(0))` returns **`NaN`**, whereas `mean(c(NA_real_), na.rm = TRUE)` ALSO collapses to `numeric(0)` returning **`NaN`**!! Guard `length(ok) == 0L`!', 'Both return 0', 'Error'], ans: 1, exp: 'Notice `mean(c(NA_real_), na.rm = TRUE)` quietly returns `NaN`—always check empty length after stripping `NA`s!' },
            { q: 'Which R type lets functions maintain fast `O(1)` mutable key-value state without Copy-on-Modify copies?', opts: ['named numeric vector', '`new.env(hash = TRUE, parent = emptyenv())` (or `R6` class!)', 'list()', 'data.frame'], ans: 1, exp: 'Reference semantics make hash maps, caches, and stateful connections fast cleanly.' },
            { q: 'Notice R’s `auto_unbox`: why did `jsonlite::toJSON(list(n = 5L))` emit `{"n":[5]}`?', opts: ['R vector length 1!', 'Because every R scalar IS a length-1 vector—pass `auto_unbox = TRUE` when encoding standard JSON payloads cleanly!', 'Integer rule', 'Deprecated'], ans: 1, exp: 'Crucial interoperability detail between R APIs and TypeScript/Go/mobile clients.' }
          ]
        },
        {
          id: 'r-project-beginner',
          title: 'Project 1 (Beginner): Cents-Exact Expense Aggregator (`aggregate` + `sprintf`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['Integer cents arithmetic (%/% quotient and %% modulo!)', 'Grouped aggregation cleanly sorted alphabetically', 'Zero-padded sprintf("$%d.%02d") formatting', 'Vectorized data.frame construction cleanly'],
          shortSummary: 'Build a floating-point-free Expense Reporter in pure R combining `aggregate()`, deterministic alphabetical key sorting, R’s integer division **`%/%`**, and vectorized `sprintf`.',
          whyImportant: 'Reinforces R’s exact integer operators (**`%/%`** = integer quotient, **`%%`** = modulo) and vectorized `sprintf` formatting with zero `Double` cent rounding errors!',
          realWorldUse: 'Clinical/accounting summary tables, Quarto expense reports, and deterministic ETL unit checks.',
          explanation: [
            'Compute category sums cleanly via `agg <- aggregate(cents ~ cat, df, sum)` sorted explicitly via `agg[order(agg[["cat"]]), , drop = FALSE]`.',
            'Split exact dollars and cents using R’s **`%/% 100L`** and **`%% 100L`** (`sprintf("%s=$%d.%02d", ...)`), formatted cleanly across the entire column in 1 vectorized call!'
          ],
          howItWorks: '`%/%` guarantees exact integer quotient cleanly matching `%d` inside `sprintf` without float conversion.',
          syntax: 'sprintf("%s=$%d.%02d", cat, c %/% 100L, c %% 100L)',
          keyRules: ['Keep financial metrics in exact integers (`L` ints), dividing via `%/%` and `%%`.', 'Sort grouped summary rows deterministically (`order(agg[["cat"]])`) before outputting reports.', 'Zero-pad remainder cents cleanly with `%02d`.'],
          commonMistakes: ['Writing `c / 100` instead of `c %/% 100L` crashing `sprintf("%d", 4.05)` with `"invalid format \'%d\'; use format %f"`!!'],
          terminology: [{ term: 'R Integer Division (%/% and %%)', definition: 'Infix integer quotient (`%/%`) and remainder (`%%`) operators matching `%d` formatting cleanly without floats.' }],
          code: 'df <- data.frame(cat = c("api", "dev", "dev"), cents = c(405L, 1505L, 495L))\nagg <- aggregate(cents ~ cat, data = df, FUN = sum)\nagg <- agg[order(agg[["cat"]]), , drop = FALSE]\nc <- agg[["cents"]]\nlines <- sprintf("%s=$%d.%02d", agg[["cat"]], c %/% 100L, c %% 100L)\ncat(paste(lines, collapse = "\\n"), "\\n", sep = "")',
          expectedOutput: 'api=$4.05\ndev=$20.00',
          lineByLine: [{ line: 'sprintf("%s=$%d.%02d", agg[["cat"]], c %/% 100L, c %% 100L)', explanation: 'Formats EVERY category row simultaneously in vectorized C using `%/%` exact quotient!' }],
          exercise: {
            title: 'Single-Line Vectorized Expense CSV Formatter',
            question: 'Aggregate `df <- data.frame(cat = c("b", "a", "b"), cents = c(50L, 125L, 75L))` via `aggregate(cents ~ cat, df, sum)`, sort `order(cat)`, format `"%s:$%d.%02d"` using `%/% 100L` and `%% 100L`, collapse with `","`, and print `"a:$1.25,b:$1.25"`.',
            requirements: ['Use aggregate, order, %/% 100L, %% 100L, and vectorized sprintf cleanly'],
            starterCode: 'df <- data.frame(cat = c("b", "a", "b"), cents = c(50L, 125L, 75L))\n# Aggregate, sort cat, format "%s:$%d.%02d", join(",")\n',
            hint: 'agg <- aggregate(cents ~ cat, data = df, FUN = sum)\nagg <- agg[order(agg[["cat"]]), , drop = FALSE]\nc <- agg[["cents"]]\ncat(paste(sprintf("%s:$%d.%02d", agg[["cat"]], c %/% 100L, c %% 100L), collapse = ","), "\\n", sep = "")',
            testCases: [{ input: '(none)', expectedOutput: 'a:$1.25,b:$1.25' }],
            solutionCode: 'df <- data.frame(cat = c("b", "a", "b"), cents = c(50L, 125L, 75L))\nagg <- aggregate(cents ~ cat, data = df, FUN = sum)\nagg <- agg[order(agg[["cat"]]), , drop = FALSE]\nc <- agg[["cents"]]\ncat(paste(sprintf("%s:$%d.%02d", agg[["cat"]], c %/% 100L, c %% 100L), collapse = ","), "\\n", sep = "")',
            solutionExplanation: 'No manual loops required—vectorized R formats entire columns cleanly in one pass.'
          },
          mcqs: [
            { q: 'What runtime error triggers in R if `sprintf("%d", 405L / 100L)` passes `/` instead of `%/%`?!', opts: ['Rounds to 4', 'Throws **`Error in sprintf("%d", 4.05): invalid format \'%d\'`** because `/` returns `double` `4.05`—use integer quotient **`%/%`**!', 'Prints 4.05', 'Converts to character'], ans: 1, exp: 'R enforces exact integer type match on `%d` cleanly!' },
            { q: 'Notice `agg[order(agg[["cat"]]), , drop = FALSE]`: why keep `drop = FALSE` here cleanly?', opts: ['No reason', 'If aggregated dataset ever happens to have 1 column or gets sliced later, `drop = FALSE` guarantees `agg` stays a 2D `data.frame`!', 'Faster sort', 'Handles NAs'], ans: 1, exp: 'Also watch `order(..., na.last = TRUE)` vs `dplyr::arrange` cleanly on messy inputs!' },
            { q: 'What happens to `c(5L, 100L)` formatting WITHOUT `%02d` (`$%d.%d`)?', opts: ['Prints $0.05', 'Prints `$0.5` instead of `$0.05` missing the tens-place zero!', 'Error', 'Prints $0.50'], ans: 1, exp: '`%02d` pads single digits to two decimals accurately.' },
            { q: 'Notice in `sprintf("%s=$%d.%02d", cat_vec, c %/% 100L, c %% 100L)`: why did 1 single `sprintf` call format ALL rows at once?', opts: ['C loop fallback', 'Every core base-R formatting & math function (`sprintf`, `%/%`, `%%`, `paste`) is **vectorized natively**!', 'Uses purrr', 'Coerces to matrix'], ans: 1, exp: 'Vectorized execution skips R interpreter loops across rows completely.' },
            { q: 'If one category has `cents = NA_integer_` in `aggregate(cents ~ cat, df, sum)` by default, what happens cleanly unless `na.action = na.omit` or pre-filtered?', opts: ['Counts as 0', 'Default `aggregate` omits `NA` rows (`na.action = na.omit`)—check `!is.na()` explicitly if missing rows must fail loudly instead!', 'Sum becomes NA', 'Errors out'], ans: 1, exp: 'Explicit `stopifnot(!anyNA(...))` catches silent dropped rows early cleanly.' }
          ]
        },
        {
          id: 'r-project-intermediate',
          title: 'Project 2 (Intermediate): Immutable Value-List Order State Machine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Named list state snapshot { tag, amt, code }', 'Pure step(s, ev) reducer blocking invalid skips cleanly', 'Scalar non-NA positive guards (!is.null && > 0)', 'Zero-side-effect testthat unit verification'],
          shortSummary: 'Implement a clean pure Order Workflow state machine (`draft -> paid -> shipped`) in R using immutable named `list` snapshots and explicit transition guards.',
          whyImportant: 'Applies R’s Copy-on-Modify value semantics cleanly to workflow modeling—keeping historical snapshots intact without mutating globals.',
          realWorldUse: 'Clinical patient-visit state transitions, Shiny checkout workflows, and audit-log reducers.',
          explanation: [
            'Model state cleanly via `list(t = "draft", a = 0L, c = "")`. Inside pure `step(s, ev)`, return fresh `list(...)` only when exact source state, event type, and positive non-NA guards hold!',
            'Illegal jumps (`draft + ship`) cleanly fall back returning unchanged `s` without corrupting data.'
          ],
          howItWorks: '`identical(next_s, prev_s)` checks whether a transition actually fired in O(1)/instant structure check.',
          syntax: 'if (s[["t"]] == "draft" && ev[["t"]] == "pay" && !is.null(ev[["a"]]) && ev[["a"]] > 0L) ...',
          keyRules: ['Access list keys safely via `[[...]]` avoiding `$` partial matches.', 'Guard optional amounts with `!is.null(x) && !is.na(x) && x > 0L` preventing zero-length `logical(0)` errors in `if`!', 'Verify both happy chains and blocked illegal transitions.'],
          commonMistakes: ['Writing `if (ev[["a"]] > 0L)` when `ev[["a"]]` is `NULL` (`NULL > 0L` returns `logical(0)` crashing `if` with `argument is of length zero`!!).'],
          terminology: [{ term: 'NULL-Safe Scalar Guard', definition: 'Checking `!is.null(x) && length(x) == 1L && !is.na(x) && x > 0L` so missing keys never return `logical(0)` to `if (...)`.' }],
          code: 'step <- function(s, ev) {\n  if (s[["t"]] == "draft" && ev[["t"]] == "pay" && !is.null(ev[["a"]]) && ev[["a"]] > 0L) {\n    return(list(t = "paid", a = ev[["a"]], c = ""))\n  }\n  if (s[["t"]] == "paid" && ev[["t"]] == "ship") {\n    return(list(t = "shipped", a = s[["a"]], c = ev[["c"]]))\n  }\n  s\n}\na <- step(step(list(t = "draft", a = 0L, c = ""), list(t = "pay", a = 500L)), list(t = "ship", c = "T9"))\nb <- step(list(t = "draft", a = 0L, c = ""), list(t = "ship", c = "X"))\ncat(paste0(a[["t"]], ":", a[["c"]], " ", b[["t"]]), "\\n")',
          expectedOutput: 'shipped:T9 draft',
          lineByLine: [{ line: '!is.null(ev[["a"]]) && ev[["a"]] > 0L', explanation: 'Short-circuit `&&` guards `NULL` safely so `if` never receives `logical(0)`!' }],
          exercise: {
            title: 'Order Cancel Guard State Machine',
            question: 'Write `reduce <- function(s, ev)` handling `draft + pay(a > 0) -> paid`, AND `draft + cancel -> cancelled` while forbidding `paid + cancel` (stays `paid`). Test `reduce(list(t="draft",a=0L), list(t="cancel"))` and `reduce(list(t="paid",a=90L), list(t="cancel"))` printing `"cancelled paid"`.',
            requirements: ['Use exact [[...]] list lookups and scalar && short-circuit guards'],
            starterCode: 'reduce <- function(s, ev) {\n  # Handle draft->paid(a>0), draft->cancelled, keep paid untouched on cancel\n  s\n}\ns1 <- reduce(list(t = "draft", a = 0L), list(t = "cancel"))\ns2 <- reduce(list(t = "paid", a = 90L), list(t = "cancel"))\ncat(s1[["t"]], s2[["t"]], "\\n")',
            hint: 'if (s[["t"]] == "draft" && ev[["t"]] == "pay" && !is.null(ev[["a"]]) && ev[["a"]] > 0L) return(list(t = "paid", a = ev[["a"]]))\nif (s[["t"]] == "draft" && ev[["t"]] == "cancel") return(list(t = "cancelled", a = 0L))\ns',
            testCases: [{ input: '(none)', expectedOutput: 'cancelled paid' }],
            solutionCode: 'reduce <- function(s, ev) {\n  if (s[["t"]] == "draft" && ev[["t"]] == "pay" && !is.null(ev[["a"]]) && ev[["a"]] > 0L) {\n    return(list(t = "paid", a = ev[["a"]]))\n  }\n  if (s[["t"]] == "draft" && ev[["t"]] == "cancel") {\n    return(list(t = "cancelled", a = 0L))\n  }\n  s\n}\ns1 <- reduce(list(t = "draft", a = 0L), list(t = "cancel"))\ns2 <- reduce(list(t = "paid", a = 90L), list(t = "cancel"))\ncat(s1[["t"]], s2[["t"]], "\\n")',
            solutionExplanation: 'Returns cleanly structured immutable states safe for `testthat` `expect_identical` assertions.'
          },
          mcqs: [
            { q: 'What R runtime error occurs if `ev[["a"]]` is missing (`NULL`) inside `if (ev[["a"]] > 0L)` WITHOUT `!is.null(ev[["a"]]) &&` first?', opts: ['Evaluates FALSE', 'Because `NULL > 0L` returns **`logical(0)`**, `if (...)` crashes with **`Error: argument is of length zero`**!', 'Coerces NULL to 0', 'Returns NA'], ans: 1, exp: 'Scalar short-circuit `!is.null(x) && length(x) == 1L && !is.na(x)` protects every `if` check cleanly.' },
            { q: 'Why write `s[["t"]]` cleanly instead of `s$t` inside generic reusable R reducers?', opts: ['Faster C', 'Disables `$` partial-prefix matching (`s$t` silently matches `s$timestamp` if `t` were ever missing!!)!', 'Allows NAs', 'Required for R 4'], ans: 1, exp: '`[[...]]` guarantees exact key lookups cleanly everywhere.' },
            { q: 'Suppose you replay a log `evs` of 10 order events (`draft -> pay -> ship`) cleanly through `step`: which base-R higher-order function folds them in 1 line?', opts: ['vapply', '`Reduce(step, evs, init = initial_state)`!', 'aggregate', 'sweep'], ans: 1, exp: '`Reduce(f, list_of_events, init = state0)` models event sourcing in pure R!' },
            { q: 'Notice in `reduce`: why forbid `paid -> cancelled` inside the pure reducer regardless of UI buttons?', opts: ['No UI in R', 'API calls, replays, or background Shiny events can bypass frontend button states!', 'Saves RAM', 'R6 requirement'], ans: 1, exp: 'Enforce state invariants strictly in domain logic.' },
            { q: 'What guarantees `expect_identical(step(paid, cancel), paid)` works cleanly?', opts: ['Reference only', 'Returns original unchanged `paid` list matching both exact structure and integer types (`0L`, `"paid"`)!', 'Ignores order', 'Converts NA'], ans: 1, exp: 'Immutability makes unit test assertions crystal clear.' }
          ]
        },
        {
          id: 'r-project-capstone',
          title: 'Project 3 (Capstone): Sliding-Window API Rate Limiter (Reference Environment + Vector Pruning)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['O(1) reference Environment store (new.env(parent = emptyenv())) avoiding Copy-on-Modify!', 'Vectorized active-hit pruning (`hits[(now - hits) < win]`)!', 'Injectable clock now_ms testing', 'HTTP 200 / 429 & Plumber API parity'],
          shortSummary: 'Engineer a sliding-window API Rate Limiter in pure R using a mutable **Hash Environment (`new.env`)** for `O(1)` per-key state + **vectorized timestamp pruning (`hits[(now - hits) < win]`)**.',
          whyImportant: 'Showcase two signature R mechanisms together cleanly: an **Environment** (escaping Copy-on-Modify cleanly for stateful services like Shiny/Plumber!) AND 1-line **vectorized masking** (`kept <- cur[(now - cur) < win]`) eliminating loops completely!!',
          realWorldUse: 'Plumber REST gateway rate-limiting filters, Shiny expensive-compute throttling, and stateful R caches.',
          explanation: [
            'Store per-client integer/numeric timestamp vectors inside `hits_env <- new.env(hash = TRUE, parent = emptyenv())`.',
            'On `allow(k, now_ms)`: read `cur <- if (exists(k, hits_env, inherits = FALSE)) hits_env[[k]] else numeric(0)`, filter cleanly in C via **`kept <- cur[(now_ms - cur) < win_ms]`**, check `length(kept) >= max_req`, and update `hits_env[[k]] <- c(kept, now_ms)` ONLY when admitted!'
          ],
          howItWorks: 'Notice `rm(list = k, envir = hits_env)` removes idle empty keys (`length(kept) == 0`) preventing unbounded memory growth cleanly.',
          syntax: 'kept <- cur[(now_ms - cur) < win_ms]',
          keyRules: ['Use `new.env(hash = TRUE, parent = emptyenv())` + `inherits = FALSE` for clean mutable lookup state.', 'Filter active window timestamps cleanly using vectorized mask `(now_ms - cur) < win_ms`.', 'Never append blocked retries into `kept` so callers recover cleanly once window slides!'],
          commonMistakes: ['Using a plain `list()` inside a stateful closure without `<<-`, OR forgetting `inherits = FALSE` in `exists(k, envir = hits, inherits = FALSE)` matching R base symbol names like `"c"` or `"df"`!!'],
          terminology: [{ term: 'inherits = FALSE Guard', definition: 'Mandatory `exists(..., inherits = FALSE)` flag ensuring cache lookups for keys like `"t"` or `"c"` never leak to base R functions.' }],
          code: 'make_limiter <- function(max_req, win_ms) {\n  hits <- new.env(hash = TRUE, parent = emptyenv())\n  list(\n    allow = function(k, now_ms) {\n      cur <- if (exists(k, envir = hits, inherits = FALSE)) hits[[k]] else numeric(0)\n      kept <- cur[(now_ms - cur) < win_ms]\n      if (length(kept) >= max_req) { hits[[k]] <- kept; return(FALSE) }\n      hits[[k]] <- c(kept, now_ms)\n      TRUE\n    }\n  )\n}\nlim <- make_limiter(2L, 1000)\nout <- vapply(c(100, 200, 300, 1200), function(t) lim[["allow"]]("u1", t), logical(1))\ncat(paste(out, collapse = " "), "\\n")',
          expectedOutput: 'TRUE TRUE FALSE TRUE',
          lineByLine: [{ line: 'kept <- cur[(now_ms - cur) < win_ms]', explanation: 'Vectorized boolean mask prunes ALL stale timestamps simultaneously cleanly in C!' }],
          exercise: {
            title: 'HTTP `200L`/`429L` Vector-Masked Quota Limiter',
            question: 'Write `make_quota <- function(max_req, win_ms)` method `check(k, now)` returning `429L` if `length(kept) >= max_req` else recording `now` and returning `200L`. Evaluate `(2L, 500)` across `c(0, 100, 200, 600)` via `vapply(..., integer(1))` printing `"200 200 429 200"`.',
            requirements: ['Use new.env(parent = emptyenv()), inherits = FALSE, and vectorized timestamp filtering'],
            starterCode: 'make_quota <- function(max_req, win_ms) {\n  hits <- new.env(hash = TRUE, parent = emptyenv())\n  list(\n    check = function(k, now) {\n      # Filter cur[(now - cur) < win_ms], return 429L or append now and return 200L\n      200L\n    }\n  )\n}\nq <- make_quota(2L, 500)\nout <- vapply(c(0, 100, 200, 600), function(t) q[["check"]]("a", t), integer(1))\ncat(paste(out, collapse = " "), "\\n")',
            hint: 'cur <- if (exists(k, envir = hits, inherits = FALSE)) hits[[k]] else numeric(0)\nkept <- cur[(now - cur) < win_ms]\nif (length(kept) >= max_req) { hits[[k]] <- kept; return(429L) }\nhits[[k]] <- c(kept, now); 200L',
            testCases: [{ input: '(none)', expectedOutput: '200 200 429 200' }],
            solutionCode: 'make_quota <- function(max_req, win_ms) {\n  hits <- new.env(hash = TRUE, parent = emptyenv())\n  list(\n    check = function(k, now) {\n      cur <- if (exists(k, envir = hits, inherits = FALSE)) hits[[k]] else numeric(0)\n      kept <- cur[(now - cur) < win_ms]\n      if (length(kept) >= max_req) { hits[[k]] <- kept; return(429L) }\n      hits[[k]] <- c(kept, now)\n      200L\n    }\n  )\n}\nq <- make_quota(2L, 500)\nout <- vapply(c(0, 100, 200, 600), function(t) q[["check"]]("a", t), integer(1))\ncat(paste(out, collapse = " "), "\\n")',
            solutionExplanation: 'Reference hash environment + C-vectorized timestamp filtering delivers clean stateful throttling!'
          },
          mcqs: [
            { q: 'Why pass BOTH `parent = emptyenv()` on `new.env` AND `inherits = FALSE` on `exists(k, envir = hits, inherits = FALSE)`?', opts: ['Syntax error otherwise', 'Guarantees lookups for keys like `"c"`, `"data"`, or `"list"` NEVER resolve accidentally up into base R environments!', 'Faster vector masking', 'Converts NA'], ans: 1, exp: 'Defense in depth: even when `parent = emptyenv()`, explicit `inherits = FALSE` documents strict non-parent lookup cleanly.' },
            { q: 'Notice `kept <- cur[(now_ms - cur) < win_ms]`: what happens safely when `cur` is empty `numeric(0)`?', opts: ['Throws NA error', '`now_ms - numeric(0)` cleanly returns `numeric(0)`, producing `kept = numeric(0)` (`length == 0L`) with zero branching!', 'Crash', 'Returns NULL'], ans: 1, exp: 'Vectorized empty propagation eliminates `if (length > 0)` edge branches cleanly.' },
            { q: 'Why did `make_limiter` store `hits` inside a `new.env` instead of a regular `list()`?', opts: ['Lists don’t allow strings', 'Environments mutate in-place by reference (`O(1)` hash updates!) avoiding `<<-` copying an entire huge global `list` of thousands of user keys on every request!', 'R 4 removed lists', 'Supports integers only'], ans: 1, exp: '`new.env` (or `R6`) prevents copying 10,000 other tenants’ entries on every API call!' },
            { q: 'When scaling a Plumber R HTTP API across 4 load-balanced worker containers, what replaces per-process `hits` `new.env`?', opts: ['local file .RData', 'Shared Redis (`redux` sorted sets) coordinating quotas cleanly across all worker containers!', 'Global matrix', 'bindCache'], ans: 1, exp: 'Same clean `allow(k, now)` API wraps Redis atomically across containers.' },
            { q: 'Notice cleaning idle empty keys (`rm(list = k, envir = hits)` when `length(kept) == 0L`): what happens if key `"bad"` is NOT currently in `hits` when `rm()` runs?', opts: ['Ignored', '`rm()` emits a warning unless guarded by `if (exists(k, envir = hits, inherits = FALSE))` cleanly!', 'Crashes', 'Deletes all keys'], ans: 1, exp: 'Verify existence cleanly (or `suppressWarnings`) when pruning idle hash entries.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'r-proj-budget',
      title: 'Cents-Exact R Expense Reporter',
      difficulty: 'Beginner',
      overview: 'Aggregate financial line items cleanly in integer cents via `aggregate()`, sorted categories, R’s `%/%` quotient, and vectorized `sprintf`.',
      objectives: ['Use aggregate() + order() deterministic grouping', 'Avoid float %d format errors via %/% and %%'],
      requiredConcepts: ['data.frame', 'aggregate', '%/% and %%', 'Vectorized sprintf'],
      steps: [
        'Construct typed `data.frame` holding exact `L` integer cents.',
        'Aggregate per category via `aggregate(cents ~ cat, df, sum)` sorted cleanly.',
        'Format dollars and zero-padded pennies in one vectorized `sprintf` call.'
      ],
      sourceCode: 'df <- data.frame(cat = c("api", "dev", "dev"), cents = c(405L, 1505L, 495L))\na <- aggregate(cents ~ cat, df, sum); a <- a[order(a[["cat"]]), , drop = FALSE]\nc <- a[["cents"]]; cat(paste(sprintf("%s=$%d.%02d", a[["cat"]], c %/% 100L, c %% 100L), collapse = "\\n"), "\\n", sep = "")',
      expectedResult: 'api=$4.05\ndev=$20.00',
      explanation: 'Eliminates rounding bugs and explicit loops cleanly using idiomatic vectorized R.',
      extensions: ['Export formatted summaries safely via `readr::write_csv`.', 'Visualize category totals via ordered `ggplot2` horizontal `geom_col()`.'],
      languageLabel: 'R'
    },
    {
      id: 'r-proj-fsm',
      title: 'Immutable Copy-on-Modify Order Workflow',
      difficulty: 'Intermediate',
      overview: 'Build a pure order transition reducer (`draft -> paid -> shipped`) using immutable R named `list`s and `NULL`/`NA`-safe guards.',
      objectives: ['Guard NULL inputs cleanly against length-zero errors', 'Preserve historical state snapshots via value semantics'],
      requiredConcepts: ['[[...]] exact lookup', '!is.null && !is.na', 'Pure reducer', 'Reduce() replay'],
      steps: [
        'Represent state cleanly as `list(t = "draft", a = 0L, c = "")`.',
        'Implement pure `step(s, ev)` rejecting invalid skips & non-positive amounts.',
        'Replay event streams cleanly via base `Reduce(step, events, init = s0)`.'
      ],
      sourceCode: 'step <- function(s, e) {\n  if (s[["t"]] == "draft" && e[["t"]] == "pay" && !is.null(e[["a"]]) && e[["a"]] > 0L) return(list(t = "paid", a = e[["a"]], c = ""))\n  if (s[["t"]] == "paid" && e[["t"]] == "ship") return(list(t = "shipped", a = s[["a"]], c = e[["c"]]))\n  s\n}\na <- step(step(list(t = "draft", a = 0L, c = ""), list(t = "pay", a = 500L)), list(t = "ship", c = "T9"))\nb <- step(list(t = "draft", a = 0L, c = ""), list(t = "ship", c = "X"))\ncat(paste0(a[["t"]], ":", a[["c"]], " ", b[["t"]]), "\\n")',
      expectedResult: 'shipped:T9 draft',
      explanation: 'Pure state modeling ready directly for Shiny reactive workflows and audit logs.',
      extensions: ['Test transition matrix completely via `testthat::expect_identical()`.', 'Wrap cleanly inside Shiny reactive session store.'],
      languageLabel: 'R'
    },
    {
      id: 'r-proj-limiter',
      title: 'Environment + Vector-Masked Rate Limiter',
      difficulty: 'Advanced',
      overview: 'Engineer an `O(1)` reference-environment sliding-window limiter pruning expired timestamps via single-pass R vectorized masking.',
      objectives: ['Store per-client timestamps in emptyenv()-parented Environment', 'Filter active window via vectorized (now - hits) < win mask'],
      requiredConcepts: ['new.env(parent = emptyenv())', 'inherits = FALSE', 'Vectorized masking', 'vapply verification'],
      steps: [
        'Initialize a hash Environment avoiding list Copy-on-Modify cloning.',
        'Prune expired hits in C via `cur[(now - cur) < win]`.',
        'Verify boundary transitions via deterministic `vapply` checks.'
      ],
      sourceCode: 'mk <- function(m, w) {\n  h <- new.env(hash = TRUE, parent = emptyenv())\n  function(k, n) { c0 <- if (exists(k, h, inherits = FALSE)) h[[k]] else numeric(0); kp <- c0[(n - c0) < w]; if (length(kp) >= m) { h[[k]] <- kp; return(FALSE) }; h[[k]] <- c(kp, n); TRUE }\n}\nf <- mk(2L, 1000); cat(paste(vapply(c(100, 200, 300, 1200), function(t) f("u", t), logical(1)), collapse = " "), "\\n")',
      expectedResult: 'TRUE TRUE FALSE TRUE',
      explanation: 'Idiomatic high-speed R pattern ready for Plumber APIs and Shiny compute throttling.',
      extensions: ['Adapt to Redis sorted sets cleanly via `redux` across multiple Plumber workers.', 'Emit structured HTTP 429 JSON via `toJSON(..., auto_unbox = TRUE)`.'],
      languageLabel: 'R'
    }
  ]
};
