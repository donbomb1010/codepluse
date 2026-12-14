import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2RustCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('Rust', 'simulated', [
    {
      id: 'rust-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Rust memory-safety philosophy, Cargo toolchain, syntax & expressions, variables & shadowing, primitive types, explicit casting, console I/O, operators, and String vs &str.',
      topics: [
        {
          id: 'rust-intro-uses',
          title: 'Introduction to Rust, Zero-Cost Abstractions & Memory Safety',
          chapterTitle: 'Chapter 1: Rust Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Memory safety without garbage collection', 'Zero-cost abstractions', 'OS kernels, browsers & CLI tools', 'Rust Edition 2021/2024'],
          shortSummary: 'Rust delivers C/C++ native speed while eliminating use-after-free, null dereference, and data-race bugs at compile time—without a GC.',
          whyImportant: '70% of critical CVEs in large C/C++ codebases stem from memory safety bugs that Rust’s compiler rejects statically before binaries ever run.',
          realWorldUse: 'Linux kernel drivers, Firefox Stylo, Cloudflare Pingora proxy, ripgrep/uv/Turbopack, and WebAssembly.',
          explanation: [
            'Traditional languages pick either manual memory (`C/C++`: fast, risky) or garbage collection (`Go/Java`: safe, GC pauses). Rust achieves **compile-time ownership checking** freeing allocations deterministically at scope exit!',
            'High-level iterators (`vec.iter().filter(...).sum()`) compile down into raw loop assembly identical to hand-written C.'
          ],
          howItWorks: 'The `rustc` borrow checker verifies single ownership and exclusive mutability before LLVM emits native machine code.',
          syntax: 'fn main() { println!("Rust Safety Ready"); }',
          keyRules: ['Rust tracks memory ownership statically at compile time with zero runtime GC.', 'Use `mut` explicitly whenever a binding or reference mutates.', 'Compiler diagnostics tell you the exact borrow/lifetime fix—read every note carefully.'],
          commonMistakes: ['Fighting `rustc` with `unsafe` blocks prematurely before modeling ownership cleanly.', 'Forgetting `!` on macro invocations (`println("hi")` fails; macros end in `!`: `println!("hi")`).'],
          terminology: [
            { term: 'Borrow Checker', definition: 'Compile-time analyzer enforcing single mutable or multiple shared references without runtime GC.' },
            { term: 'Zero-Cost Abstraction', definition: 'Ergonomic iterators/generics compiled down to machine instructions with zero extra runtime overhead.' }
          ],
          code: 'fn main() {\n    let items = [10, 20, 30];\n    let sum: i32 = items.iter().sum();\n    println!("Sum={}", sum);\n}',
          expectedOutput: 'Sum=60',
          lineByLine: [{ line: 'items.iter().sum()', explanation: 'Zero-cost iterator compiled directly to tight scalar addition loop.' }],
          exercise: {
            title: 'Zero-Cost Array Product',
            question: 'Write a Rust `main()` computing the product of `[2, 3, 5]` via `.iter().product::<i32>()` and printing `"Prod=30"`.',
            requirements: ['Use println! macro and iterator .product()'],
            starterCode: 'fn main() {\n    let nums = [2, 3, 5];\n    // Compute product via iter().product::<i32>() and print Prod=30\n}',
            hint: 'let p: i32 = nums.iter().product(); println!("Prod={}", p);',
            testCases: [{ input: '(none)', expectedOutput: 'Prod=30' }],
            solutionCode: 'fn main() {\n    let nums = [2, 3, 5];\n    let p: i32 = nums.iter().product();\n    println!("Prod={}", p);\n}',
            solutionExplanation: 'Generic `product::<i32>()` infers clean native multiplication with zero bounds-check waste.'
          },
          mcqs: [
            { q: 'How does Rust guarantee absence of use-after-free and double-free bugs without a garbage collector?', opts: ['Reference counting on every type', 'Compile-time ownership and borrow-checker drop lifetimes (`Drop` inserted automatically by `rustc`)', 'Sandboxed VM', 'Runtime null traps'], ans: 1, exp: 'Compiler inserts deterministic drops strictly when owners exit scope.' },
            { q: 'Why does `println("hi")` fail to compile unless written `println!("hi")`?', opts: ['No strings in Rust', '`println!` is a compile-time macro expanding variable argument checks (denoted by trailing `!`)', 'Missing semicolon', 'Needs std::'], ans: 1, exp: 'All Rust macros end in `!` cleanly distinguishing macro expansion from function calls.' },
            { q: 'Are there `null` pointers in safe Rust?', opts: ['Yes, NULL everywhere', 'No—absent values use explicit `Option<T>` (`Some(v)` / `None`) enforced by compiler!', 'Only nil slices', 'Only references'], ans: 1, exp: 'You cannot accidentally dereference a `None` without handling the branch!' },
            { q: 'Which compiler backend optimizes Rust IR into native CPU instructions?', opts: ['V8 JIT', 'LLVM', 'JVM Hotspot', 'GCC runtime GC'], ans: 1, exp: '`rustc` lowers MIR into LLVM IR for aggressive optimizations.' },
            { q: 'What guarantee applies to high-level Rust iterator chains like `.iter().filter().map().sum()`?', opts: ['Allocates temporary vectors per step', 'Zero-cost abstraction fused into a single tight machine loop without intermediate allocations', 'Requires heap GC', 'Runs interpreted'], ans: 1, exp: 'Unlike naive eager chains, Rust iterators are lazy and fuse cleanly.' }
          ]
        },
        {
          id: 'rust-setup-cargo',
          title: 'Cargo Toolchain (`cargo build`, `check`, `clippy`, `fmt`) & Crates',
          chapterTitle: 'Chapter 1: Rust Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Cargo.toml & Cargo.lock', 'cargo check speed vs cargo build', 'cargo clippy & rustfmt', 'Release --release optimizations'],
          shortSummary: 'Scaffold projects cleanly with `cargo new`, iterate rapidly via `cargo check`, and catch non-idiomatic patterns early with `cargo clippy`.',
          whyImportant: 'Running `cargo build` WITHOUT `--release` runs debug unoptimized code (~10–50x slower!)—always benchmark/ship with `--release`!',
          realWorldUse: 'Reproducible `Cargo.lock` builds, CI `cargo clippy -- -D warnings`, and crates.io library ecosystems.',
          explanation: [
            'Cargo handles dependency resolution (`Cargo.toml`), reproducible builds (`Cargo.lock`), unit/doc tests (`cargo test`), formatting (`cargo fmt`), and expert linting (`cargo clippy`).',
            'Use **`cargo check`** during rapid edits (skips LLVM codegen!) and remember **`cargo run --release`** when timing performance!'
          ],
          howItWorks: '`Cargo.toml` specifies SemVer ranges while `Cargo.lock` pins exact dependency revisions cleanly.',
          syntax: '// Run fast typecheck -> lint -> release binary:\n// cargo check && cargo clippy && cargo test && cargo build --release',
          keyRules: ['Run `cargo clippy` routinely to learn idiomatic Rust patterns automatically.', 'Always pass `--release` when benchmarking performance (debug builds enable overflow checks & disable LLVM inlining!).', 'Commit `Cargo.lock` for binary executables so team builds remain identical.'],
          commonMistakes: ['Benchmarking a Rust algorithm using plain `cargo run` (debug build) and thinking Rust is slow!', 'Ignoring `cargo clippy` hints about `.clone()` overuse or needless borrows.'],
          terminology: [
            { term: 'cargo check', definition: 'Type-checks and borrow-checks the entire crate rapidly without producing a slow machine binary.' },
            { term: 'cargo clippy', definition: 'Official Rust linter offering 600+ correctness, performance, and idiom suggestions.' }
          ],
          code: 'fn main() {\n    let crate_ver = env!("CARGO_PKG_VERSION", "0.1.0");\n    println!("Cargo v{}", crate_ver);\n}',
          expectedOutput: 'Cargo v0.1.0',
          lineByLine: [{ line: 'env!("CARGO_PKG_VERSION", ...)', explanation: 'Reads Cargo metadata at compile time cleanly when built via Cargo.' }],
          exercise: {
            title: 'Compile-Time Constant Greeting Banner',
            question: 'Declare constant `APP_NAME: &str = "CodePulse"` and `MAJOR: u32 = 2` and print `"CodePulse-v2"`.',
            requirements: ['Use typed const declarations cleanly'],
            starterCode: 'const APP_NAME: &str = "CodePulse";\nconst MAJOR: u32 = 2;\nfn main() {\n    // Print CodePulse-v2\n}',
            hint: 'println!("{}-v{}", APP_NAME, MAJOR);',
            testCases: [{ input: '(none)', expectedOutput: 'CodePulse-v2' }],
            solutionCode: 'const APP_NAME: &str = "CodePulse";\nconst MAJOR: u32 = 2;\nfn main() {\n    println!("{}-v{}", APP_NAME, MAJOR);\n}',
            solutionExplanation: 'Package `const` bindings inline at compile time cleanly.'
          },
          mcqs: [
            { q: 'Why do benchmarks run under plain `cargo run` execute up to 30x slower than `cargo run --release`?', opts: ['Debug prints everything', 'Debug profile disables optimizations (`opt-level = 0`) and adds runtime integer overflow checks!', 'Runs in emulator', 'Cargo downloads crates'], ans: 1, exp: 'Always benchmark and deploy with `--release`.' },
            { q: 'Which command verifies compile/borrow correctness fastest while coding without generating executables?', opts: ['cargo build', 'cargo check', 'cargo doc', 'cargo run'], ans: 1, exp: '`cargo check` skips expensive LLVM binary codegen.' },
            { q: 'Which official tool warns about unnecessary `.clone()`, bad range loops, and complex lifetimes?', opts: ['cargo fmt', 'cargo clippy', 'cargo lock', 'rustc --strict'], ans: 1, exp: '`cargo clippy` is indispensable for mastering idiomatic Rust.' },
            { q: 'Why keep `Cargo.lock` checked into Git for application binaries?', opts: ['Faster disk IO', 'Ensures every developer and CI server builds exact reproducible dependency versions!', 'Cargo requires it to run', 'Hides secrets'], ans: 1, exp: 'Binaries commit `Cargo.lock`; reusable libraries traditionally test against fresh ranges.' },
            { q: 'Where are unit tests idiomatic inside a single Rust file `src/lib.rs`?', opts: ['Only separate /tests', 'Inside `#[cfg(test)] mod tests { ... }` right at the bottom of the module file!', 'Inside main.rs only', 'Cargo.toml'], ans: 1, exp: '`#[cfg(test)]` strips test code cleanly from release builds while giving tests access to private helpers.' }
          ]
        },
        {
          id: 'rust-hello',
          title: 'Syntax, Expressions vs Statements & Comments (`///` Rustdoc)',
          chapterTitle: 'Chapter 1: Rust Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Expression-oriented blocks { ... }', 'Implicit tail return (NO trailing ;)', 'Statements ending in ;', 'Rustdoc /// executable doc tests!'],
          shortSummary: 'Write idiomatic expression-based Rust—where omitting the final semicolon in `{ ... }` returns the block value cleanly!',
          whyImportant: 'Adding one stray `;` onto the final return line inside `fn add(a: i32, b: i32) -> i32 { a + b; }` turns the return type into `()` Unit, failing compilation!',
          realWorldUse: 'Concise conditional `let status = if ok { 200 } else { 400 };`, `///` doc-tests verified by `cargo test`.',
          explanation: [
            'Nearly everything in Rust—`if/else`, `match`, and `{ ... }` blocks—is an **expression** yielding a value!',
            'Placing `;` at the end turns an expression into a **statement** evaluating to `()` (Unit). Leave off `;` on the last line of a function or `if` block to return its value!'
          ],
          howItWorks: '`cargo test` actually compiles and executes code fences inside `///` Rustdoc comments automatically!',
          syntax: 'fn score(ok: bool) -> i32 {\n    if ok { 100 } else { 0 } // no semicolon!\n}',
          keyRules: ['Omit the trailing semicolon on tail-return expressions inside functions and `if`/`match` arms.', 'Write explicit `;` after every `let` statement.', 'Document public APIs with `///` doc comments (tested by `cargo test`!).'],
          commonMistakes: ['Putting `a + b;` with a semicolon as the last line of `fn add(...) -> i32` (expected `i32`, found `()`!).', 'Mixing types across `if { 1 } else { "err" }` branches (both must evaluate to identical type!).'],
          terminology: [
            { term: 'Unit Type ()', definition: 'Zero-sized empty tuple type returned by statements and void-like functions.' },
            { term: 'Tail Expression', definition: 'Final expression in a block omitting `;` whose value becomes the block’s result.' }
          ],
          code: 'fn max_pair(a: i32, b: i32) -> i32 {\n    if a > b { a } else { b }\n}\nfn main() {\n    let banner = {\n        let tag = "Rust";\n        format!("{}:{}", tag, max_pair(7, 12))\n    };\n    println!("{}", banner);\n}',
          expectedOutput: 'Rust:12',
          lineByLine: [
            { line: 'if a > b { a } else { b }', explanation: 'Expression-oriented `if` directly returns `i32` cleanly without `return`.' },
            { line: 'format!("{}:{}", tag, max_pair(7, 12))', explanation: 'Block evaluates cleanly to formatted String because final line omits `;`.' }
          ],
          exercise: {
            title: 'Expression-Block Greeting Builder',
            question: 'Assign `let msg = { let base = 10; base * 5 };` (no semicolon after `base * 5`) inside `main()` and print `"Val=50"`.',
            requirements: ['Use expression block tail value without return keyword'],
            starterCode: 'fn main() {\n    let msg = {\n        let base = 10;\n        // Tail expression base * 5\n    };\n    println!("Val={}", msg);\n}',
            hint: 'base * 5',
            testCases: [{ input: '(none)', expectedOutput: 'Val=50' }],
            solutionCode: 'fn main() {\n    let msg = {\n        let base = 10;\n        base * 5\n    };\n    println!("Val={}", msg);\n}',
            solutionExplanation: 'Omitting the trailing semicolon makes `base * 5` evaluate directly into `msg`.'
          },
          mcqs: [
            { q: 'Why does `fn double(x: i32) -> i32 { x * 2; }` fail to compile?', opts: ['Missing mut', 'The trailing `;` turns `x * 2` into a statement returning `()` instead of `i32`!', 'Wrong operator', 'Overflow'], ans: 1, exp: 'Remove `;` on tail return expressions (`x * 2`).' },
            { q: 'What happens if an expression `let x = if flag { 10 } else { "no" };` compiles?', opts: ['Creates Union', 'Compile error: `if` and `else` arms have incompatible types (`{integer}` vs `&str`)', 'Evaluates string', 'Creates Option'], ans: 1, exp: 'All branches of an `if` expression must return the exact same type.' },
            { q: 'What special capability do Rust `///` doc-comments possess when running `cargo test`?', opts: ['HTML generation only', '`cargo test` compiles and executes every Rust code example block inside `///` docs automatically!', 'Spell checks English', 'Strips comments'], ans: 1, exp: 'Documentation examples stay permanently synced with passing code.' },
            { q: 'What type does `let v = println!("hi");` bind to `v`?', opts: ['bool', 'usize', '() (the empty Unit type)', '&str'], ans: 2, exp: '`println!` prints to stdout and returns `()`.' },
            { q: 'When is explicit `return val;` idiomatic inside Rust functions?', opts: ['Always on final line', 'For early returns inside guard clauses (`if !ok { return Err(...); }`); prefer bare tail expressions at the end!', 'Never allowed', 'Only inside main'], ans: 1, exp: 'Idiomatic Rust reserves `return` for early exits and omits it on final return expressions.' }
          ]
        },
        {
          id: 'rust-variables-mut',
          title: 'Variables (`let` Immutability Default), `mut`, `const` & Shadowing',
          chapterTitle: 'Chapter 1: Rust Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Immutable by default `let`', 'Explicit `let mut`', 'Type-changing shadowing (`let x = x.len()`)', '`const` vs `static`'],
          shortSummary: 'Leverage Rust’s immutable-by-default bindings (`let`), opt into mutability cleanly (`mut`), and use shadowing to transform parsed types smoothly.',
          whyImportant: 'Shadowing `let port = port.trim().parse::<u16>()?;` reuses clean variable names cleanly while changing types—WITHOUT mutating existing bindings!',
          realWorldUse: 'Parsing validated inputs (`raw` string -> trimmed `&str` -> parsed `u16`), `const` lookup configs.',
          explanation: [
            'In Rust, `let x = 5;` is **immutable**—you must opt into mutation (`let mut count = 0;`). This stops accidental mutations instantly while signaling mutability clearly to readers.',
            '**Shadowing** (`let x = "42"; let x: i32 = x.parse().unwrap();`) creates a fresh scoped binding that can even change types, whereas `let mut x = ...` keeps the exact original type!'
          ],
          howItWorks: '`const MAX_CONN: usize = 64;` is evaluated at compile time with mandatory explicit type annotations.',
          syntax: 'let raw = "  7 ";\nlet raw: i32 = raw.trim().parse().unwrap();',
          keyRules: ['Keep variables immutable (`let`) unless mutation is genuinely required (`let mut`).', 'Prefix intentionally unused variables with `_` (`let _unused = 1`) cleanly.', 'ALWAYS specify explicit types on `const` and `static` (`const MAX: usize = 100;`).'],
          commonMistakes: ['Writing `let mut s = "42"; s = s.len();` trying to change a `mut` variable’s type (compile error—use shadowing `let s = s.len();`!).', 'Omitting the explicit type annotation on `const LIMIT = 10;` (`const` requires explicit `: usize`).'],
          terminology: [
            { term: 'Shadowing', definition: 'Rebinding the same identifier via a fresh `let` statement, safely transforming immutability or type cleanly.' },
            { term: 'Immutable-by-Default', definition: 'Rust binding rule forbidding reassignment without explicit `let mut`.' }
          ],
          code: 'const BONUS: i32 = 5;\nfn main() {\n    let mut total = 10;\n    total += BONUS;\n    let total = total.to_string();\n    println!("str={}", total);\n}',
          expectedOutput: 'str=15',
          lineByLine: [
            { line: 'let mut total = 10;', explanation: 'Allows arithmetic `+= BONUS` cleanly.' },
            { line: 'let total = total.to_string();', explanation: 'Shadows `total` into an immutable `String` cleanly.' }
          ],
          exercise: {
            title: 'Shadowing Parse Pipeline',
            question: 'Start with `let val = " 25 ";`, shadow it trimmed and parsed as `i32`, mutate/add `5` (or double via new `let val = val * 2`), and print `"50"`.',
            requirements: ['Transform string -> i32 via shadowing rather than separate val_str / val_num names'],
            starterCode: 'fn main() {\n    let val = " 25 ";\n    // Shadow val to trimmed i32, double it, and print\n    _ = val;\n}',
            hint: 'let val: i32 = val.trim().parse().unwrap(); let val = val * 2; println!("{}", val);',
            testCases: [{ input: '(none)', expectedOutput: '50' }],
            solutionCode: 'fn main() {\n    let val = " 25 ";\n    let val: i32 = val.trim().parse().unwrap();\n    let val = val * 2;\n    println!("{}", val);\n}',
            solutionExplanation: 'Shadowing reuses `val` across transformations while keeping every step immutable.'
          },
          mcqs: [
            { q: 'How does Rust shadowing (`let x = x.len();`) differ from `let mut x`?', opts: ['Identical', 'Shadowing binds a brand-new variable (can change type AND ends up immutable!), while `mut` alters existing memory slot of fixed type', 'Mutates heap', 'Allows globals'], ans: 1, exp: 'Only shadowing supports cleanly switching `&str` -> `usize` with one variable name.' },
            { q: 'Why does `const MAX = 100;` fail to compile without `: usize` or `: i32`?', opts: ['No global constants', 'Rust requires explicit `: Type` annotations on every `const` and `static` declaration', 'Must be mut', 'Upper case error'], ans: 1, exp: '`const` and `static` never infer types.' },
            { q: 'What happens if `let x = 5; x = 6;` runs without `mut`?', opts: ['Warning only', 'Compile error: cannot assign twice to immutable variable `x`', 'Shadows automatically', 'Runtime panic'], ans: 1, exp: 'Immutability is strictly enforced at compile time.' },
            { q: 'Does `let _ = drop_me()` vs `let _x = drop_me()` drop the temporary at the EXACT same moment?', opts: ['Identical', 'NO—`let _` drops IMMEDIATELY (never binds!), whereas `let _x` keeps the value alive until end of scope (critical for MutexGuard!!)', 'Deletes both later', 'Only ints differ'], ans: 1, exp: 'Never write `let _ = mutex.lock()`—immediately unlocks before the critical section even starts!' },
            { q: 'When is `static` preferred over `const`?', opts: ['Every numeric constant', 'When needing ONE fixed shared memory address (or `OnceLock`/`Atomic`) across the entire program', 'Loop indices', 'Local counters'], ans: 1, exp: '`const` inlines values everywhere used; `static` occupies one fixed address.' }
          ]
        },
        {
          id: 'rust-data-types-casting',
          title: 'Primitive Types (`i32`, `usize`, `f64`, `char`), Tuple/Array & `as` Casts',
          chapterTitle: 'Chapter 1: Rust Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Sized integers & pointer-sized usize', '4-byte Unicode `char`', 'Overflow checking (debug panic vs release wrap!)', 'Explicit `as` & safe `try_from`'],
          shortSummary: 'Choose safe Rust numeric widths (`usize` for indexing), beware `as` silent truncation, and prefer checked/fallible `try_into()` conversions.',
          whyImportant: 'Using `val as u8` silently truncates `300 -> 44` without warning—`u8::try_from(300)` returns clean `Err` preventing hidden integer truncation CVEs!',
          realWorldUse: 'Safe array indexing (`usize`), binary serialization (`try_from`), and overflow-safe financial math (`checked_add`).',
          explanation: [
            'Use **`usize`** for ALL slice/Vec indices (`arr[idx]` refuses signed `i32` indices cleanly!) and `i64`/`f64` for domain values. Notice a Rust **`char`** is ALWAYS a 4-byte Unicode Scalar Value (so emojis fit cleanly in `char`!).',
            'Important trap: `val as u16` NEVER fails—it silently wraps/truncates large numbers! Use **`TryFrom` / `try_into()`** (`u8::try_from(n)`) and **`checked_add`** / **`saturating_add`** when overflow matters!'
          ],
          howItWorks: 'Debug builds panic loudly on integer overflow; Release builds wrap two’s complement unless `.checked_*` or `.saturating_*` is used.',
          syntax: 'let safe = u8::try_from(200); // Ok(200)\nlet idx: usize = 1;',
          keyRules: ['Index slices/vectors with `usize` (never mix `i32` and `usize` without converting).', 'Use `Target::try_from(val)` instead of lossy `val as u8` whenever bounds matter.', 'Use `.checked_add()` / `.saturating_sub()` instead of risking wrapping overflow on money/sizes.'],
          commonMistakes: ['Writing `arr[i]` where `i: i32` (compile error: slice indices are of type `usize`!).', 'Silent precision loss from `300i32 as u8` (`44`!).'],
          terminology: [
            { term: 'usize / isize', definition: 'Pointer-width integer (64 bits on x64) mandated for slice lengths and indexing.' },
            { term: 'TryFrom / try_into', definition: 'Fallible conversion trait returning `Result` on truncation/negative mismatch instead of silent loss.' }
          ],
          code: 'fn main() {\n    let small = u8::try_from(250).is_ok();\n    let trunc = 300_i32 as u8;\n    let ch: char = \'🚀\';\n    println!("{} {} {}", small, trunc, ch);\n}',
          expectedOutput: 'true 44 🚀',
          lineByLine: [
            { line: 'u8::try_from(250)', explanation: 'Safely validates `0..=255` fit before converting.' },
            { line: '300_i32 as u8', explanation: 'Demonstrates dangerous silent modular wrap (`300 % 256 = 44`).' }
          ],
          exercise: {
            title: 'Overflow-Safe Saturating & Fallible Conversion',
            question: 'Clamp subtraction `5u32.saturating_sub(12)` cleanly to `0` and check `u8::try_from(300).is_err()` -> print `"0 true"`.',
            requirements: ['Use saturating_sub and u8::try_from'],
            starterCode: 'fn main() {\n    // Compute 5u32.saturating_sub(12) and u8::try_from(300).is_err()\n}',
            hint: 'println!("{} {}", 5u32.saturating_sub(12), u8::try_from(300).is_err());',
            testCases: [{ input: '(none)', expectedOutput: '0 true' }],
            solutionCode: 'fn main() {\n    println!("{} {}", 5u32.saturating_sub(12), u8::try_from(300).is_err());\n}',
            solutionExplanation: '`saturating_sub` prevents unsigned underflow panic while `try_from` catches out-of-range casts.'
          },
          mcqs: [
            { q: 'Why does `let idx: i32 = 1; println!("{}", arr[idx]);` fail to compile in Rust?', opts: ['Out of bounds', 'Slice/Vec indices MUST be `usize`, never signed `i32` (preventing accidental negative indexing)!', 'Needs clone', 'Array fixed size'], ans: 1, exp: 'Convert carefully via `usize::try_from(idx)` when indices arrive from user/math inputs.' },
            { q: 'What happens if `let x: u8 = 0; let y = x - 1;` executes in debug mode vs release mode?', opts: ['Always -1', 'Panics loudly in debug; wraps silently to `255` in release—always use `checked_sub` or `saturating_sub`!', 'Compile error', 'Clamps to 0'], ans: 1, exp: 'Use checked/saturating arithmetic wherever underflow/overflow can occur.' },
            { q: 'How wide is a Rust `char` (`let c = \'a\';`), unlike C `char` (1 byte)?', opts: ['1 byte', '2 bytes UTF-16', '4 bytes (32-bit Unicode Scalar Value supporting emojis cleanly!)', 'Variable'], ans: 2, exp: 'Every `char` holds any Unicode scalar code point in fixed 4 bytes.' },
            { q: 'Why avoid `let b = count as u8;` on unbounded external values?', opts: ['Slower CPU', '`as` truncates silently (`256 as u8 == 0`!); prefer `u8::try_from(count)` checking `Result`!', 'Only signed', 'Clippy forbids always'], ans: 1, exp: 'Fallible `TryFrom` catches integer truncation bugs reliably.' },
            { q: 'What does `let t = (42, "ok"); t.1` evaluate to?', opts: ['42', '"ok" (tuple dot-index field access!)', 'Compile error', 't[1]'], ans: 1, exp: 'Tuples access fixed positions with `.0`, `.1` or destructuring `let (a, b) = t;`.' }
          ]
        },
        {
          id: 'rust-io-operators',
          title: 'Console I/O (`std::io`), Operators & Precedence Rules',
          chapterTitle: 'Chapter 1: Rust Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['BufRead lines & stdin().read_line', 'Debug `{:?}` vs Display `{}`', 'No ++ / -- or ternary ?: operators', 'Range expressions 0..5 vs 0..=5'],
          shortSummary: 'Read stdin lines efficiently via buffered `BufRead`, inspect any type via `{:?}` Debug formatting, and follow Rust’s clean operator grammar.',
          whyImportant: 'Always lock `io::stdin().lock()` inside loops reading many lines—re-locking `io::stdin()` per line degrades CLI ingestion dramatically!',
          realWorldUse: 'Fast CLI pipes (`grep`-like tools), `{:#?}` struct debugging, and inclusive range matching (`0..=100`).',
          explanation: [
            'Print user-facing output via `{}` (`Display`) and developer debug structures via `{:?}` or pretty `{:#?}` (derived on custom structs with `#[derive(Debug)]`!).',
            'Note Rust omits `++`, `--`, and ternary `?:` cleanly (`let v = if cond { a } else { b };`), and distinguishes half-open `0..5` (`0..4`) from inclusive **`0..=5`** (`0..5`).'
          ],
          howItWorks: '`io::stdin().lock()` holds the stdin mutex once across an entire streaming loop.',
          syntax: 'println!("inclusive={:?}", (1..=3).collect::<Vec<_>>());',
          keyRules: ['Use `io::stdin().lock().lines()` cleanly in multi-line CLI readers.', 'Remember `a..b` excludes `b`, while `a..=b` includes `b`.', 'Remember Rust forbids `++`/`--`—write `i += 1`.'],
          commonMistakes: ['Writing `for i in 1..10` expecting `10` to be visited (`1..=10` includes `10`!).', 'Forgetting `.trim()` on strings read via `read_line(&mut buf)` (`read_line` keeps the trailing `\\n`!).'],
          terminology: [
            { term: 'Half-Open vs Inclusive Range', definition: '`0..n` covers `0` to `n-1`; `0..=n` covers `0` through `n` inclusively.' },
            { term: 'Debug Formatter {:?}', definition: 'Developer formatting output enabled via `#[derive(Debug)]` (also usable via `dbg!(expr)`).' }
          ],
          code: 'fn main() {\n    let vals: Vec<i32> = (1..=4).collect();\n    let parity = if vals.len() % 2 == 0 { "even" } else { "odd" };\n    println!("{:?} {}", vals, parity);\n}',
          expectedOutput: '[1, 2, 3, 4] even',
          lineByLine: [{ line: '(1..=4).collect()', explanation: 'Inclusive range yields `[1, 2, 3, 4]` cleanly.' }],
          exercise: {
            title: 'Inclusive Range & Read-Line Trimmer',
            question: 'Trim simulated stdin line `let line = " 42\\n";`, parse `i32`, and sum inclusive range `1..=n` using `.sum::<i32>()` -> wait for `n=5`, print `"15"`.',
            requirements: ['Trim trailing newline before parse and use inclusive range 1..=n'],
            starterCode: 'fn main() {\n    let line = " 5\\n";\n    // Trim, parse to i32, sum 1..=n\n    _ = line;\n}',
            hint: 'let n: i32 = line.trim().parse().unwrap(); let s: i32 = (1..=n).sum(); println!("{}", s);',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: 'fn main() {\n    let line = " 5\\n";\n    let n: i32 = line.trim().parse().unwrap();\n    let s: i32 = (1..=n).sum();\n    println!("{}", s);\n}',
            solutionExplanation: '`.trim()` strips `\\n` left by `stdin().read_line()`, allowing `.parse()` to succeed cleanly.'
          },
          mcqs: [
            { q: 'Why does `"42\\n".parse::<i32>()` FAIL after `io::stdin().read_line(&mut s)` unless trimmed?', opts: ['Wrong int size', '`read_line` retains the trailing newline `\\n` inside `s`—always call `.trim()` first!', 'Needs mut', 'UTF-8 BOM'], ans: 1, exp: '`.trim()` strips whitespace and line endings cleanly.' },
            { q: 'Which macro prints file, line number, expression source, and debug value while returning ownership directly inline (`let x = dbg!(y + 1);`)?', opts: ['println!', 'dbg!', 'eprintln!', 'trace!'], ans: 1, exp: '`dbg!(expr)` writes debug output cleanly to stderr and passes the value through!' },
            { q: 'What numbers does `for x in 1..5` iterate cleanly?', opts: ['1, 2, 3, 4, 5', '1, 2, 3, 4 (5 excluded; write `1..=5` to include 5)', '0, 1, 2, 3, 4', 'Compile error'], ans: 1, exp: '`..` is exclusive upper bound; `..=` is inclusive.' },
            { q: 'Which expression picks values cleanly inline in Rust (`x > 0 ? 1 : -1`)?', opts: ['x > 0 ? 1 : -1', 'if x > 0 { 1 } else { -1 }', 'x > 0 ?? 1 : -1', 'ternary!(...)'], ans: 1, exp: 'Rust `if/else` is already an expression cleanly replacing `?:`.' },
            { q: 'What happens if a struct omits `#[derive(Debug)]` and you write `println!("{:?}", item)`?', opts: ['Prints memory address', 'Compile error: `Item` doesn\'t implement `std::fmt::Debug`', 'Prints empty {}', 'Panics'], ans: 1, exp: 'Opt into `#[derive(Debug)]` cleanly on domain structs.' }
          ]
        },
        {
          id: 'rust-strings-slices',
          title: 'Owned `String` vs Borrowed `&str` Slices & UTF-8 Text',
          chapterTitle: 'Chapter 1: Rust Foundations',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Heap String vs borrowed &str view', 'Why s[0] fails compilation in Rust (UTF-8 safety!)', '.chars(), .bytes() & .split_once()', 'Accept &str in read-only functions'],
          shortSummary: 'Distinguish growable `String` from borrowed `&str` views, avoid UTF-8 slice panics, and accept `&str` cleanly in parameters.',
          whyImportant: 'Taking `name: &str` instead of `name: String` accepts BOTH `&String` and string literals `"hi"` with ZERO unnecessary heap clones!',
          realWorldUse: 'Zero-copy parsers (`split_once`), API string helpers, and Unicode-safe text processing.',
          explanation: [
            'Memorize the big rule: **`String`** is an owned, heap-allocated, growable UTF-8 buffer; **`&str`** is an immutable borrowed UTF-8 view! Always accept **`&str`** (NOT `&String`) in functions that only read text.',
            'Because UTF-8 characters span 1–4 bytes, indexing `s[0]` does not even compile! Iterate Unicode characters via `s.chars()`, count via `.chars().count()`, or parse pairs via `.split_once("=")`!'
          ],
          howItWorks: 'Deref coercion lets `&String` automatically pass directly where `&str` is expected.',
          syntax: 'fn greet(s: &str) { if let Some((k, v)) = s.split_once(\'=\') { ... } }',
          keyRules: ['Accept `&str` (never `&String`) on read-only string function parameters.', 'NEVER slice `&s[0..1]` blindly on arbitrary user text—it PANICS if index 1 lands inside a multi-byte emoji!', 'Use `s.chars()` or `s.split_once(delim)` for safe UTF-8 splitting.'],
          commonMistakes: ['Writing `fn parse(s: &String)` forcing callers holding `"literal"` to allocate a temporary `.to_string()`!', 'Slicing arbitrary user text `&input[..4]` crashing on non-ASCII inputs.'],
          terminology: [
            { term: 'Deref Coercion (&String -> &str)', definition: 'Automatic compiler conversion allowing `&String` references to pass cleanly into `&str` functions.' },
            { term: 'split_once()', definition: 'Zero-allocation method splitting `&str` at first delimiter into `Option<(&str, &str)>`.' }
          ],
          code: 'fn format_kv(line: &str) -> String {\n    match line.split_once(\'=\') {\n        Some((k, v)) => format!("{}->{}", k.trim(), v.trim()),\n        None => "invalid".to_string(),\n    }\n}\nfn main() {\n    let owned = String::from("mode=fast=1");\n    println!("{}", format_kv(&owned));\n}',
          expectedOutput: 'mode->fast=1',
          lineByLine: [{ line: 'fn format_kv(line: &str)', explanation: 'Accepts `&owned` cleanly via zero-cost deref coercion.' }],
          exercise: {
            title: 'Zero-Copy Prefix & UTF-8 Char Counter',
            question: 'Write `count_chars(s: &str) -> usize` returning `s.trim_start_matches("v2_").chars().count()`, call on `"v2_rust🚀"`, and print `"5"`.',
            requirements: ['Use &str parameter, trim_start_matches or strip_prefix, and .chars().count()'],
            starterCode: 'fn count_chars(s: &str) -> usize {\n    // Strip exact prefix "v2_" via strip_prefix and return .chars().count()\n    0\n}\nfn main() { println!("{}", count_chars("v2_rust🚀")); }',
            hint: 's.strip_prefix("v2_").unwrap_or(s).chars().count()',
            testCases: [{ input: '(none)', expectedOutput: '5' }],
            solutionCode: 'fn count_chars(s: &str) -> usize {\n    s.strip_prefix("v2_").unwrap_or(s).chars().count()\n}\nfn main() { println!("{}", count_chars("v2_rust🚀")); }',
            solutionExplanation: '`strip_prefix` removes exact prefix safely (`trim_start_matches` strips sets!), and `.chars().count()` counts `"rust🚀"` as 5 chars.'
          },
          mcqs: [
            { q: 'Why write `fn log_tag(tag: &str)` instead of `fn log_tag(tag: &String)` or `tag: String`?', opts: ['Faster sorting', 'Accepts string literals `"dev"` AND borrowed `&String` with zero heap clone or ownership move!', 'Supports null', 'Required by println!'], ans: 1, exp: '`&str` is strictly more flexible than `&String` in function parameters.' },
            { q: 'Why does `let ch = "hello"[0];` FAIL to compile in Rust?', opts: ['Missing mut', 'UTF-8 characters vary from 1–4 bytes, so byte indexing could silently return invalid half-characters!', 'Use get(0)', 'Only Vec allows []'], ans: 1, exp: 'Use `.chars().nth(0)` or `.bytes().nth(0)` explicitly.' },
            { q: 'What happens at runtime if `let s = "🚀go"; let bad = &s[0..2];` executes?', opts: ['Prints 🚀', 'Runtime PANIC: byte index 2 is not a char boundary (it splits the 4-byte emoji mid-sequence!)', 'Compile error', 'Pads spaces'], ans: 1, exp: 'Only slice byte offsets obtained from `.char_indices()` or `.split_once()`!' },
            { q: 'Why prefer `s.strip_prefix("http://")` over `s.trim_start_matches("http://")`?', opts: ['Faster', '`trim_start_matches("http://")` strips individual chars from that set corrupting domains, whereas `strip_prefix` removes the exact literal prefix!', 'Returns &String', 'UTF-16 support'], ans: 1, exp: 'Exact prefix stripping prevents single-character stripping bugs.' },
            { q: 'What does `let mut s = String::from("hi"); s.push_str("!");` allocate on the heap?', opts: ['Always clones', 'Reuses `s`’s buffer or grows amortized capacity in place cleanly (`push_str`)', 'Static memory', 'Panics on grow'], ans: 1, exp: 'Mutating an owned `String` appends efficiently in amortized O(1).' }
          ]
        },
        {
          id: 'rust-conditionals',
          title: 'Conditionals (`if`/`else`), `if let`, `let-else` & Early Guards',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['if / else if / else expressions', 'Concise `if let Some(x)`', 'Rust 1.65 `let-else` early guard!', 'Match vs if chains'],
          shortSummary: 'Flatten nested Option/Result unwrapping cleanly using `if let` and Rust 1.65+ `let Some(x) = opt else { return; }` guard statements.',
          whyImportant: '`let-else` eliminates 4-level indented `match` / `if let` pyramids cleanly by binding happy-path variables straight in outer scope!',
          realWorldUse: 'Validating optional config values, parsing CLI args, and flattening early returns.',
          explanation: [
            'When you only care about ONE variant (`Some(val)` or `Ok(data)`), `if let Some(v) = opt { ... }` avoids verbose empty `None => {}` match arms.',
            'Even cleaner in Rust 1.65+: **`let Some(val) = opt else { return "missing"; };`** binds `val` directly into the surrounding function scope!'
          ],
          howItWorks: 'The `else` block of `let-else` MUST diverge (`return`, `break`, `continue`, or `panic!`).',
          syntax: 'let Some(v) = opt else {\n    return 0;\n};\n// v is unwrapped here flatly!',
          keyRules: ['Prefer `let ... else { return ...; }` (Rust 1.65+) for guard unwrapping without rightward drift.', 'Use `if let` whenever handling a single variant and ignoring others intentionally.', 'Keep condition expressions explicitly boolean (never `if count`).'],
          commonMistakes: ['Returning a regular non-diverging value inside `let ... else { 0 }` (must diverge via `return 0;`!).', 'Neglecting `else` when multiple enum variants carry distinct requirements (use exhaustive `match`!).'],
          terminology: [{ term: 'let-else Statement', definition: 'Rust 1.65+ refutable pattern binding unwrapping values flatly while forcing diverging early exit on mismatch.' }],
          code: 'fn double_first(nums: &[i32]) -> i32 {\n    let Some(&head) = nums.first() else {\n        return 0;\n    };\n    head * 2\n}\nfn main() { println!("{} {}", double_first(&[7, 9]), double_first(&[])); }',
          expectedOutput: '14 0',
          lineByLine: [{ line: 'let Some(&head) = nums.first() else { return 0; };', explanation: 'Unwraps `&i32` straight into local `head` with zero nested pyramid!' }],
          exercise: {
            title: 'Flat Parsing with let-else Guard',
            question: 'Write `parse_positive(raw: &str) -> i32` using `let Ok(n) = raw.trim().parse::<i32>() else { return -1; };`, also guard `n > 0` else `-1`, and print `parse_positive("12"), parse_positive("-3")`.',
            requirements: ['Use Rust 1.65 let-else flat guard unwrapping'],
            starterCode: 'fn parse_positive(raw: &str) -> i32 {\n    // Use let Ok(n) = ... else { return -1; }\n    -1\n}\nfn main() { println!("{} {}", parse_positive("12"), parse_positive("-3")); }',
            hint: 'let Ok(n) = raw.trim().parse::<i32>() else { return -1; }; if n > 0 { n } else { -1 }',
            testCases: [{ input: '(none)', expectedOutput: '12 -1' }],
            solutionCode: 'fn parse_positive(raw: &str) -> i32 {\n    let Ok(n) = raw.trim().parse::<i32>() else {\n        return -1;\n    };\n    if n > 0 { n } else { -1 }\n}\nfn main() { println!("{} {}", parse_positive("12"), parse_positive("-3")); }',
            solutionExplanation: '`let-else` handles parse failure flatly in one readable top guard.'
          },
          mcqs: [
            { q: 'What MUST the `else { ... }` block of `let Some(x) = opt else { ... };` always do?', opts: ['Evaluate to x', 'Diverge—execute `return`, `break`, `continue`, or `panic!` so `x` is guaranteed valid afterward!', 'Print log', 'Be empty'], ans: 1, exp: 'Diverging `else` proves to `rustc` that execution only continues past `;` when `x` bound successfully.' },
            { q: 'When is `match x` strictly superior to `if let` on custom enums?', opts: ['Never', 'When you want the compiler to force an update everywhere if a NEW enum variant is added later!', 'Only numbers', 'Faster code'], ans: 1, exp: '`match` guarantees exhaustiveness across enum evolution.' },
            { q: 'What happens if you write `if items.len() { ... }` in Rust?', opts: ['Runs when non-empty', 'Compile error: expected `bool`, found `usize`—write `if !items.is_empty()`', 'Always true', 'Panics'], ans: 1, exp: 'Use idiomatic `.is_empty()` cleanly!' },
            { q: 'Which clippy check prefers `!v.is_empty()` over `v.len() > 0`?', opts: ['len_zero', 'bool_assert', 'option_map', 'empty_loop'], ans: 0, exp: '`len_zero` highlights clearer `.is_empty()` checks.' },
            { q: 'What does `let Some(v) = opt` fail to do WITHOUT `else` or `if let`?', opts: ['No problem', 'Refutable pattern error—`let` alone only accepts irrefutable patterns matching 100% of cases!', 'Runtime panic', 'Moves heap'], ans: 1, exp: '`opt` could be `None`, requiring `if let`, `let-else`, or `match`.' }
          ]
        },
        {
          id: 'rust-loops',
          title: 'Loops (`loop`, `while`, `for` & `while let` With Labelled Breaks)',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Unconditional loop returning values (`break val;`)', 'for item in iter vs &iter vs &mut iter', 'while & while let pop()', 'Loop labels \'outer'],
          shortSummary: 'Return values directly from `loop` expressions (`break res`), preserve ownership via `for x in &vec`, and pop cleanly via `while let`.',
          whyImportant: 'Writing `for x in my_vec` CONSUMES `my_vec` by value (moving it so later uses fail!) unless you borrow via **`for x in &my_vec`** (or `.iter()`)!',
          realWorldUse: 'Draining stacks (`while let Some(top) = stack.pop()`), retry loops returning `break val`, and matrix search.',
          explanation: [
            'Critical ownership rule for loops: `for x in vec` MOVES `vec` cleanly out of scope! Write **`for x in &vec`** to read elements without consuming `vec`, or **`for x in &mut vec`** (`*x += 1`) to mutate in place!',
            'Unique Rust perk: `let res = loop { ... break found; };` lets unconditional `loop`s return values directly via `break expr;`!'
          ],
          howItWorks: '`while let Some(item) = stack.pop()` pulls items cleanly until the container returns `None`.',
          syntax: 'for x in &mut nums { *x *= 2; }\nlet val = loop { break 42; };',
          keyRules: ['Borrow via `for x in &collection` whenever you still need `collection` after the loop!', 'Use `break value;` inside `loop` to return retry outcomes cleanly without mutable sentinel placeholders.', 'Use `\'outer: loop` labels to break out of nested matrix loops cleanly.'],
          commonMistakes: ['Writing `for item in items { ... } println!("{}", items.len());` (compile error: `borrow of moved value: items`!).', 'Iterating `0..vec.len()` to index manually when `for (i, item) in items.iter().enumerate()` removes bounds checks!'],
          terminology: [{ term: 'Consuming IntoIterator', definition: '`for x in vec` moves elements out of `vec`, whereas `for x in &vec` borrows immutably.' }],
          code: 'fn main() {\n    let mut nums = vec![1, 2, 3];\n    for x in &mut nums { *x += 10; }\n    let first_over_11 = loop {\n        if let Some(&v) = nums.get(1) { break v; }\n        break 0;\n    };\n    println!("{:?} {}", nums, first_over_11);\n}',
          expectedOutput: '[11, 12, 13] 12',
          lineByLine: [{ line: 'for x in &mut nums { *x += 10; }', explanation: 'Mutable borrow updates vector elements in place while retaining `nums` ownership.' }],
          exercise: {
            title: 'Stack Drain via while let + Loop Value Return',
            question: 'Pop integers cleanly from `let mut st = vec![2, 4, 6]` using `while let Some(v) = st.pop()`, sum them (`12`), and verify `st.is_empty()` -> print `"12 true"`.',
            requirements: ['Use while let Some(v) = st.pop()'],
            starterCode: 'fn main() {\n    let mut st = vec![2, 4, 6];\n    let mut sum = 0;\n    // Drain via while let Some(v) = st.pop()\n    println!("{} {}", sum, st.is_empty());\n}',
            hint: 'while let Some(v) = st.pop() { sum += v; }',
            testCases: [{ input: '(none)', expectedOutput: '12 true' }],
            solutionCode: 'fn main() {\n    let mut st = vec![2, 4, 6];\n    let mut sum = 0;\n    while let Some(v) = st.pop() {\n        sum += v;\n    }\n    println!("{} {}", sum, st.is_empty());\n}',
            solutionExplanation: '`while let` avoids separate `is_empty()` checks and `.unwrap()` calls cleanly.'
          },
          mcqs: [
            { q: 'Why does `let v = vec![1, 2]; for x in v { println!("{}", x); } println!("{}", v.len());` fail compilation?', opts: ['Mut required', '`for x in v` consumes/moves `v` via `into_iter()`—use `for x in &v` instead!', 'Print bug', 'Len consumes'], ans: 1, exp: 'Borrow with `&v` or `&mut v` to preserve ownership past the loop.' },
            { q: 'What syntax returns a value cleanly out of an unconditional `loop { ... }` without mutable outer vars?', opts: ['return val;', 'break val;', 'yield val;', 'exit val;'], ans: 1, exp: '`break expr;` turns `loop` into a clean expression (note: only `loop`, NOT `while`/`for`!).' },
            { q: 'What happens if you accidentally put `break val;` inside a `while` or `for` loop?', opts: ['Returns val cleanly', 'Compile error (`break` with value works ONLY in `loop`, because `while`/`for` might exit naturally after 0 iterations!)', 'Returns Option', 'Panics'], ans: 1, exp: '`while`/`for` cannot guarantee executing the break path.' },
            { q: 'Which idiom pairs index AND element cleanly without indexing bounds risk (`vec[i]`)?', opts: ['for i in 0..vec.len()', 'for (i, item) in vec.iter().enumerate()', 'while i < vec.len()', 'vec.pairs()'], ans: 1, exp: 'Iterating `.iter().enumerate()` skips per-access bounds panics cleanly.' },
            { q: 'How do Rust loop labels start syntactically?', opts: ['outer:', '\'outer: (leading single apostrophe like `\'outer: for ...`)', '#outer:', '@outer'], ans: 1, exp: 'Labels use apostrophe prefix: `\'outer: loop { break \'outer; }`.' }
          ]
        },
        {
          id: 'rust-functions-closures',
          title: 'Functions, Diverging `!`, Closures (`Fn`/`FnMut`/`FnOnce`) & Recursion',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Implicit tail return', 'Closures |x| x + 1 & `move` keyword', 'Fn vs FnMut vs FnOnce traits', 'Recursion stack awareness'],
          shortSummary: 'Capture outer environment safely in Rust closures (`FnOnce`, `FnMut`, `Fn`), spawn threads with `move ||`, and keep recursion bounded.',
          whyImportant: 'When spawning OS threads (`std::thread::spawn(move || ...)`), closures MUST use `move` so captured values outlive the spawning stack frame safely!',
          realWorldUse: 'Thread closures (`move ||`), iterator `.map(|x| ...)`, custom callbacks, and recursion.',
          explanation: [
            'Rust infers closure parameter/return types automatically from usage (`|x| x * 2`), automatically choosing the minimal capture mode: immutable borrow (**`Fn`**), mutable borrow (**`FnMut`**), or taking ownership (**`FnOnce`**).',
            'Prefix **`move |...|`** whenever a closure outlives its parent scope (threads, returned `Box<dyn Fn>` callbacks) so captured values move directly inside the closure!'
          ],
          howItWorks: 'Every `Fn` implements `FnMut`, and every `FnMut` implements `FnOnce`.',
          syntax: 'let offset = 10;\nlet add = move |x: i32| x + offset;',
          keyRules: ['Keep closure bodies short and annotate types only when inference needs disambiguation.', 'Use `move ||` when returning closures from functions or spawning `thread::spawn`.', 'Convert arbitrarily deep tail recursion into explicit loops (Rust does not guarantee TCO).'],
          commonMistakes: ['Returning a plain closure `|x| x + local` referencing a dropped stack variable without `move` (`closure may outlive the current function`!).', 'Recursing deeply (> ~10k frames) cleanly avoidable via loops.'],
          terminology: [{ term: 'Fn / FnMut / FnOnce', definition: 'Three Rust closure traits ordered by shared borrow (`Fn`), mutable borrow (`FnMut`), and consumed ownership (`FnOnce`).' }],
          code: 'fn make_adder(base: i32) -> impl Fn(i32) -> i32 {\n    move |x| base + x\n}\nfn main() {\n    let plus5 = make_adder(5);\n    println!("{} {}", plus5(3), plus5(10));\n}',
          expectedOutput: '8 15',
          lineByLine: [{ line: 'move |x| base + x', explanation: 'Moves `base` cleanly inside returned closure so it stays valid after `make_adder` returns.' }],
          exercise: {
            title: 'Move Closure Multiplier Factory',
            question: 'Write `make_mul(k: i32) -> impl Fn(i32) -> i32` capturing `k` via `move`, apply `[1, 2, 3].map(mul)` cleanly, and print `"[3, 6, 9]"` for `k=3`.',
            requirements: ['Use impl Fn(i32) -> i32 and move keyword'],
            starterCode: 'fn make_mul(k: i32) -> impl Fn(i32) -> i32 {\n    // Return move closure multiplying by k\n    move |x| x\n}\nfn main() {\n    let mul3 = make_mul(3);\n    let res: Vec<i32> = [1, 2, 3].into_iter().map(mul3).collect();\n    println!("{:?}", res);\n}',
            hint: 'move |x| x * k',
            testCases: [{ input: '(none)', expectedOutput: '[3, 6, 9]' }],
            solutionCode: 'fn make_mul(k: i32) -> impl Fn(i32) -> i32 {\n    move |x| x * k\n}\nfn main() {\n    let mul3 = make_mul(3);\n    let res: Vec<i32> = [1, 2, 3].into_iter().map(mul3).collect();\n    println!("{:?}", res);\n}',
            solutionExplanation: 'Returning `impl Fn` avoids heap boxing while `move` preserves `k` safely inside the returned closure.'
          },
          mcqs: [
            { q: 'Why does returning `|x| x + factor` from `fn make(factor: i32) -> impl Fn(i32) -> i32` require `move`?', opts: ['Compile performance', 'Without `move`, the closure tries to borrow `factor` from `make`’s stack frame, which vanishes when `make` returns!', 'Syntax requirement', 'Avoids mut'], ans: 1, exp: '`move` transfers `factor` cleanly inside the returned closure.' },
            { q: 'Which closure trait fits an event callback that runs MULTIPLE times without mutating anything?', opts: ['FnOnce', 'Fn', 'FnMut only', 'Send'], ans: 1, exp: '`Fn` requires only shared immutable borrows and can run repeatedly even concurrently.' },
            { q: 'When is a closure automatically downgraded to `FnOnce` (callable at most ONE time)?', opts: ['Never', 'When its body moves/consumes a non-`Copy` captured value (like calling `drop(owned_vec)`)!', 'When taking i32', 'When using `move` on Copy ints'], ans: 1, exp: 'Consuming an owned captured value leaves nothing for a second call.' },
            { q: 'Does adding `move` automatically force a closure copying `let n: i32 = 5` to become `FnOnce`?', opts: ['Yes, move = FnOnce', 'No—if the body only reads `n`, it STILL implements `Fn` cleanly even after `move`!', 'Compile error', 'Only Strings'], ans: 1, exp: '`move` governs capture-time transfer, while body usage governs `Fn`/`FnMut`/`FnOnce`!' },
            { q: 'What return type `!` denotes a diverging function (`fn fail(msg: &str) -> ! { panic!("{}", msg); }`)?', opts: ['Void pointer', 'Never type—signals the function NEVER returns normally cleanly fitting inside any `match`/`else` arm!', 'Boolean NOT', 'Null'], ans: 1, exp: 'The never type `!` coerces seamlessly into any expected branch type (`let-else` requires it!).' }
          ]
        }
      ]
    },
    {
      id: 'rust-m2-core',
      title: 'Module 2: Ownership, Borrowing, Structs, Enums & Collections',
      description: 'Ownership & move semantics, borrowing & slices, lifetimes, Vec/HashSet/HashMap collections, structs/methods, and enums/pattern matching.',
      topics: [
        {
          id: 'rust-ownership',
          title: 'Ownership, Move Semantics (`Copy` vs Move) & Borrow Checker Rules',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Three laws of ownership', 'Move vs Copy semantics', 'Shared `&T` vs exclusive `&mut T`', 'Drop RAII deterministic cleanup'],
          shortSummary: 'Internalize Rust’s core rules: single owner per value, move vs `Copy`, and any number of `&T` readers OR one single `&mut T` writer.',
          whyImportant: 'Every non-trivial Rust compiler error comes down to these 3 rules—mastering borrowing instead of panic-cloning makes Rust feel effortless!',
          realWorldUse: 'Zero-GC deterministic memory/socket management, thread-safe APIs, and slice-based parsing.',
          explanation: [
            'The three Ownership axioms: (1) each heap value has ONE owner; (2) assigning/passing non-`Copy` values (`String`, `Vec`) **moves** ownership; (3) when the owner leaves scope, `Drop` runs deterministically!',
            'To share without moving, pass references (**borrows**): at any single point you may have EITHER any number of immutable borrows `&T` OR **exactly ONE** mutable borrow `&mut T`—never both simultaneously (`NLL` ends borrows automatically at their last line of use!).'
          ],
          howItWorks: 'Non-Lexical Lifetimes (NLL) release shared borrows immediately after their last read so `&mut` right below compiles cleanly!',
          syntax: 'fn len_view(s: &String) -> usize { s.len() }\nfn append_bang(s: &mut String) { s.push(\'!\'); }',
          keyRules: ['Prefer borrowing (`&T` / `&str` / `&[T]`) cleanly over scattered `.clone()` bandaids.', 'Keep `&mut T` scopes tight and distinct from simultaneous `&T` reads.', 'Derive `Copy, Clone` on tiny stack structs containing solely `Copy` fields (no `String`/`Vec`).'],
          commonMistakes: ['Holding a shared `let r = &v[0];` across `v.push(4);` and then printing `r` afterward (`push` may reallocate heap invalidating `r`!).', 'Deriving `Copy` on a struct that holds a heap `String` (forbidden!).'],
          terminology: [
            { term: 'Borrowing (&T / &mut T)', definition: 'Temporary read or exclusive write access granted cleanly without transferring ownership.' },
            { term: 'Non-Lexical Lifetimes (NLL)', definition: 'Compiler rule ending borrows at their final use rather than waiting for closing `}`.' }
          ],
          code: 'fn append_tag(s: &mut String, tag: &str) {\n    s.push_str(tag);\n}\nfn main() {\n    let mut name = String::from("Code");\n    append_tag(&mut name, "Pulse");\n    println!("{}", name);\n}',
          expectedOutput: 'CodePulse',
          lineByLine: [{ line: 'append_tag(&mut name, "Pulse");', explanation: 'Grants exclusive mutable borrow temporarily and leaves `name` owned by `main`.' }],
          exercise: {
            title: 'Borrow-Preserving Summary Helper',
            question: 'Write `count_above(nums: &[i32], min: i32) -> usize` borrowing `&nums` cleanly so `main` can call it TWICE (`min = 5` and `min = 10`) on `vec![3, 7, 12, 5]` without `.clone()` -> print `"3 1"`.',
            requirements: ['Borrow via &[i32] without consuming Vec'],
            starterCode: 'fn count_above(nums: &[i32], min: i32) -> usize {\n    // Count >= min borrowing slice\n    0\n}\nfn main() {\n    let v = vec![3, 7, 12, 5];\n    println!("{} {}", count_above(&v, 5), count_above(&v, 10));\n}',
            hint: 'nums.iter().filter(|&&x| x >= min).count()',
            testCases: [{ input: '(none)', expectedOutput: '3 1' }],
            solutionCode: 'fn count_above(nums: &[i32], min: i32) -> usize {\n    nums.iter().filter(|&&x| x >= min).count()\n}\nfn main() {\n    let v = vec![3, 7, 12, 5];\n    println!("{} {}", count_above(&v, 5), count_above(&v, 10));\n}',
            solutionExplanation: 'Accepting slice borrow `&[i32]` allows reusing `v` repeatedly without clones or moves.'
          },
          mcqs: [
            { q: 'Why does `let first = &v[0]; v.push(99); println!("{}", first);` fail the borrow checker?!', opts: ['Syntax bug', 'Calling `v.push` takes `&mut v` and could reallocate heap memory, dangling pointer `first`!', 'first must be mut', 'Out of bounds'], ans: 1, exp: 'Rust literally prevented a classic C++ `std::vector` iterator-invalidation use-after-free bug at compile time!' },
            { q: 'Why can a struct `{ x: i32, y: i32 }` derive `Copy`, whereas `{ name: String, y: i32 }` CANNOT?', opts: ['String is too big', '`String` owns heap memory needing custom `Drop`; duplicating raw bytes would double-free on scope exit!', 'Enums only', 'Needs lifetimes'], ans: 1, exp: 'Bitwise `Copy` forbids any type containing a `Drop` destructor.' },
            { q: 'At any moment for a single value `x`, which borrow combination is VALID?', opts: ['Two simultaneous `&mut x` borrows', 'Any number of immutable `&x` borrows, OR ONE exclusive `&mut x` borrow', 'One `&x` + one `&mut x` reading/writing simultaneously', 'Zero borrows only'], ans: 1, exp: 'Shared read OR exclusive write prevents data races and pointer aliasing bugs.' },
            { q: 'What happens if `let a = String::from("hi"); let b = a;` is followed by `println!("{}", a);`?', opts: ['Prints hi', 'Compile error: `borrow of moved value: a` (`String` moved into `b`!)', 'Both own it', 'Copies silently'], ans: 1, exp: 'Pass `&a` if `a` should stay usable, or `.clone()` explicitly if two independent copies are needed.' },
            { q: 'When does Rust’s `Drop::drop(&mut self)` automatically clean up a heap `File` or `MutexGuard`?', opts: ['Random GC cycle', 'Deterministically the exact line its single owner leaves scope!', 'Program exit only', 'Caller calls free()'], ans: 1, exp: 'RAII deterministic destruction frees files, memory, and locks cleanly on normal or panic unwinds.' }
          ]
        },
        {
          id: 'rust-lifetimes',
          title: 'Lifetimes (`\'a`), Elision Rules & Returning Borrowed References',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Why lifetimes exist', 'Compiler elision rules (3 rules)', 'Struct holding `&\'a str` vs owned `String`', '`\'static` literals & bounds'],
          shortSummary: 'Understand how lifetime annotations (`\'a`) tie output reference validity cleanly to inputs without changing runtime lifetime duration.',
          whyImportant: 'Beginner trap: putting `&\'a str` fields inside every domain struct drags lifetime `<\'a>` generics everywhere—keep domain structs owning `String` and use `&str` inside parsers!',
          realWorldUse: 'Zero-copy parsers returning `&\'a str` slices into input buffers, and clean struct ownership boundaries.',
          explanation: [
            'Lifetimes NEVER change how long a value lives—they simply tell `rustc` which input borrow an output reference is tied to (`fn pick<\'a>(x: &\'a str, y: &\'a str) -> &\'a str`).',
            'In 90% of functions, Rust applies **Lifetime Elision** automatically (`fn trim_tag(s: &str) -> &str`). Store owned `String` inside everyday domain structs (`struct User { name: String }`) unless optimizing a zero-copy parser!'
          ],
          howItWorks: 'If a function takes `&self` and returns `&str`, elision ties the return reference lifetime automatically to `&self`.',
          syntax: 'fn longest<\'a>(a: &\'a str, b: &\'a str) -> &\'a str {\n    if a.len() >= b.len() { a } else { b }\n}',
          keyRules: ['Do NOT change runtime object scope thinking `\'a` extends memory—`\'a` strictly verifies existing scopes.', 'Prefer owned fields (`String`, `Vec<T>`) in domain models to avoid lifetime virality.', 'Remember string literals (`"hello"`) automatically have `\'static` lifetime compiled into read-only binary data.'],
          commonMistakes: ['Returning `&local_string` from a function (`cannot return reference to temporary value` -> return owned `String`!).', 'Slapping `&\'static` when `\'a` generic or owned `String` was meant.'],
          terminology: [
            { term: 'Lifetime Elision', definition: 'Compiler inference automatically filling obvious input->output reference lifetimes in common signatures.' },
            { term: '\'static Lifetime', definition: 'Reference guaranteed valid for the entire program binary lifetime (or trait bound `T: \'static` meaning `T` owns all its data with no short borrows!).' }
          ],
          code: 'fn longer<\'a>(a: &\'a str, b: &\'a str) -> &\'a str {\n    if a.len() >= b.len() { a } else { b }\n}\nfn main() {\n    let res = longer("rust", "ownership");\n    println!("{}", res);\n}',
          expectedOutput: 'ownership',
          lineByLine: [{ line: 'fn longer<\'a>(a: &\'a str, b: &\'a str) -> &\'a str', explanation: 'Documents that output reference remains valid as long as BOTH inputs stay alive.' }],
          exercise: {
            title: 'Zero-Copy Borrowed Window Picker',
            question: 'Write `first_word(s: &str) -> &str` (elided lifetime!) returning slice up to first space (or whole `s`), print `"CodePulse"` on `"CodePulse Rust"` -> verify zero copies!',
            requirements: ['Return &str slice bound by input elision lifetime'],
            starterCode: 'fn first_word(s: &str) -> &str {\n    // Return borrowed slice up to first space using split_once or bytes\n    s\n}\nfn main() { println!("{}", first_word("CodePulse Rust")); }',
            hint: 's.split_once(\' \').map(|(a, _)| a).unwrap_or(s)',
            testCases: [{ input: '(none)', expectedOutput: 'CodePulse' }],
            solutionCode: 'fn first_word(s: &str) -> &str {\n    s.split_once(\' \').map(|(a, _)| a).unwrap_or(s)\n}\nfn main() { println!("{}", first_word("CodePulse Rust")); }',
            solutionExplanation: 'Rust elision automatically links the output `&str` lifetime to input `s` with zero heap allocations.'
          },
          mcqs: [
            { q: 'Why does `fn make_tag() -> &str { let s = String::from("ok"); &s }` fail to compile?', opts: ['Needs \'static', '`s` drops when `make_tag` exits, so returning `&s` would create a dangling pointer—return owned `String`!', 'Too short', 'Needs mut'], ans: 1, exp: 'Return owned `String` when constructing new text inside a function.' },
            { q: 'When `std::thread::spawn` requires `F: \'static`, does that mean you can ONLY send global constants to threads?', opts: ['Yes', 'No—`T: \'static` means `T` contains NO short borrowed references (owned `String`/`Vec` moved into thread IS `\'static`!)', 'Only integers', 'Only Arc'], ans: 1, exp: 'Owned data satisfies `T: \'static` cleanly!' },
            { q: 'Why do `fn first(s: &str) -> &str` signatures compile without writing `<\'a>` explicitly?', opts: ['Special str syntax', 'Lifetime elision rule #2 assigns the single input reference lifetime automatically to the return reference!', 'Always static', 'Unsafe coercion'], ans: 1, exp: 'One input reference automatically sets the output lifetime cleanly.' },
            { q: 'When should a `struct` hold `&\'a str` fields instead of `String`?', opts: ['Always in models', 'Strictly inside short-lived parsers/views slicing an existing caller buffer without heap allocations', 'Never allowed', 'Only enums'], ans: 1, exp: 'Keep persistent entities owning `String` cleanly.' },
            { q: 'Does adding `\'a` change when Rust drops a variable at runtime?', opts: ['Yes, delays drop', 'No—lifetimes are purely descriptive verification annotations checked before codegen!', 'Moves to heap', 'Uses RC'], ans: 1, exp: 'Lifetimes never change runtime execution or Drop timing.' }
          ]
        },
        {
          id: 'rust-vec-slices',
          title: '`Vec<T>`, Arrays `[T; N]`, Slices `&[T]` & Capacity Management',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['vec! macro & Vec::with_capacity', 'Safe .get(i) vs panicking v[i]', 'Slice views &[T] & windows(n)', '.retain() in-place filtering'],
          shortSummary: 'Grow and process dynamic `Vec<T>` arrays efficiently using `.with_capacity`, non-panicking `.get()`, `.retain()`, and `&[T]` slice windows.',
          whyImportant: 'Indexing `v[idx]` panics the thread on out-of-bounds input—using `.get(idx)` returns `Option<&T>` forcing safe bounds handling!',
          realWorldUse: 'Sliding windows (`slice.windows(3)`), filtered dynamic buffers (`.retain`), and stack/queue buffers.',
          explanation: [
            'Preallocate via `Vec::with_capacity(n)` when expected length is known, read arbitrary indices safely with **`v.get(i)`** returning `Option<&T>`, and delete elements cleanly in one pass with **`v.retain(|&x| x > 0)`** (zero index-shift bugs!).',
            'Use `.windows(k)` and `.chunks(k)` on `&[T]` slices cleanly for sliding windows and batching.'
          ],
          howItWorks: 'Accepting `&[T]` parameters accepts `&Vec<T>`, arrays `&[T; N]`, and slice views transparently.',
          syntax: 'v.retain(|&x| x % 2 == 0);\nlet safe = v.get(10).copied().unwrap_or(0);',
          keyRules: ['Accept `&[T]` (never `&Vec<T>`) on functions reading elements cleanly.', 'Use `.get(idx)` whenever `idx` is unchecked rather than panicking `v[idx]`.', 'Use `.retain(...)` instead of manual index-removal loops.'],
          commonMistakes: ['Writing `fn sum(v: &Vec<i32>)` instead of `&[i32]`.', 'Calling `v[0]` directly on a potentially empty Vec instead of `.first()`.'],
          terminology: [{ term: 'Slice Deref (&Vec<T> -> &[T])', definition: 'Automatic borrowing conversion allowing `&Vec<T>` and `&[T; N]` to share slice APIs seamlessly.' }],
          code: 'fn main() {\n    let mut nums = vec![1, -2, 3, -4, 5];\n    nums.retain(|&x| x > 0);\n    let safe = nums.get(10).copied().unwrap_or(-1);\n    println!("{:?} {}", nums, safe);\n}',
          expectedOutput: '[1, 3, 5] -1',
          lineByLine: [{ line: 'nums.retain(|&x| x > 0);', explanation: 'Filters out negatives cleanly in place in linear O(n) time.' }],
          exercise: {
            title: 'Safe Slice Bounds & Sliding Pair Sums',
            question: 'Given `let v = [10, 20, 35];`, sum adjacent 2-element windows via `v.windows(2).map(|w| w[0] + w[1]).collect::<Vec<_>>()` and safely fetch index 5 with `.get(5).copied().unwrap_or(0)` -> print `"[30, 55] 0"`.',
            requirements: ['Use .windows(2) and safe .get(5)'],
            starterCode: 'fn main() {\n    let v = [10, 20, 35];\n    // Compute adjacent window sums and safe index 5 lookup\n    _ = v;\n}',
            hint: 'let sums: Vec<i32> = v.windows(2).map(|w| w[0] + w[1]).collect(); println!("{:?} {}", sums, v.get(5).copied().unwrap_or(0));',
            testCases: [{ input: '(none)', expectedOutput: '[30, 55] 0' }],
            solutionCode: 'fn main() {\n    let v = [10, 20, 35];\n    let sums: Vec<i32> = v.windows(2).map(|w| w[0] + w[1]).collect();\n    println!("{:?} {}", sums, v.get(5).copied().unwrap_or(0));\n}',
            solutionExplanation: '`.windows(2)` eliminates off-by-one `i + 1` bounds arithmetic while `.get()` prevents index panics.'
          },
          mcqs: [
            { q: 'Why does `fn avg(xs: &[f64])` beat `fn avg(xs: &Vec<f64>)`?', opts: ['Faster float', 'Accepts `&Vec<f64>`, fixed arrays `&[f64; 4]`, AND subslices `&v[1..3]` identically via deref coercion!', 'Mutates elements', 'No bounds checks'], ans: 1, exp: 'Idiomatic Rust takes slice `&[T]` on read-only sequence inputs.' },
            { q: 'How does `v.get(idx)` behave vs `v[idx]` when `idx >= v.len()`?', opts: ['Both panic', '`v.get(idx)` safely returns `None` (`Option<&T>`) whereas `v[idx]` panics!', 'Returns 0', 'Wrap-around index'], ans: 1, exp: 'Use `.get()` cleanly wherever untrusted/computed indices could exceed bounds.' },
            { q: 'What method removes matching elements in place without invalidating indices or shifting backward inside loops?', opts: ['v.remove_each()', 'v.retain(|x| keep(x))', 'for i in 0..v.len() { v.remove(i); }', 'v.drain()'], ans: 1, exp: '`Vec::retain` compacts elements cleanly in one O(n) pass.' },
            { q: 'How do you iterate overlapping 3-element sliding windows cleanly over a slice `s`?', opts: ['s.chunks(3)', 's.windows(3)', 's.step_by(3)', 's.split(3)'], ans: 1, exp: '`chunks` yields disjoint blocks; `windows` yields overlapping sliding slices!' },
            { q: 'When `v.pop()` executes on an empty `Vec<i32>`, what does it return?', opts: ['Panics', '0', 'None (`Option<T>`)', 'Err'], ans: 2, exp: 'Pop returns `Option<T>` safely preventing underflow bugs.' }
          ]
        },
        {
          id: 'rust-maps-sets-collections',
          title: '`HashMap`, `HashSet`, `VecDeque` & Entry API (`.entry().or_insert()`)',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['HashMap Entry API (zero double-hash!)', 'HashSet | & ^ operations', 'VecDeque O(1) FIFO queue', 'BTreeMap deterministic key order'],
          shortSummary: 'Count and group cleanly in a single hash lookup using Rust’s `entry(k).or_insert(0)` API, and pick `BTreeMap` or `VecDeque` when needed.',
          whyImportant: 'Calling `if !map.contains_key(&k) { map.insert(k, 0); }` hashes the key TWICE—`.entry(k).or_insert(0)` hashes ONCE and returns a mutable ref cleanly!',
          realWorldUse: 'Frequency counters (`entry().and_modify().or_insert()`), BFS queues (`VecDeque`), and sorted reports (`BTreeMap`).',
          explanation: [
            'Rust’s **`HashMap::entry(k)`** API inserts default values cleanly in a single hash lookup: **`*counts.entry(word).or_insert(0) += 1;`**. Use `.or_insert_with(|| expensive())` if computing defaults lazily!',
            'Notice `HashMap` uses SipHash 1-3 (hash-DoS resistant) in randomized order—use **`BTreeMap`** whenever deterministic sorted key order matters, and **`VecDeque`** (`.pop_front()`) for O(1) queues.'
          ],
          howItWorks: '`HashSet` supports union (`|`), intersection (`&`), and difference (`-`) directly between sets.',
          syntax: 'let mut freq = BTreeMap::new();\nfor w in words { *freq.entry(w).or_insert(0) += 1; }',
          keyRules: ['Prefer `*map.entry(k).or_insert(0) += 1` over check-then-insert double lookups.', 'Use `.or_insert_with(|| ...)` when default construction allocates memory.', 'Pick `BTreeMap` for sorted deterministic iteration; `VecDeque` for FIFO queues.'],
          commonMistakes: ['Calling `map.entry(k).or_insert(Vec::new())` (works, yet `or_default()` or `or_insert_with` avoids allocation on cache hits cleanly!).', 'Using `vec.remove(0)` on huge queues (`O(n)` instead of `VecDeque::pop_front()` `O(1)`!).'],
          terminology: [{ term: 'Entry API', definition: 'Single-hash mutable slot view (`Occupied` / `Vacant`) avoiding double lookup and borrow conflicts.' }],
          code: 'use std::collections::BTreeMap;\nfn main() {\n    let mut counts = BTreeMap::new();\n    for w in ["rust", "go", "rust", "ts"] {\n        *counts.entry(w).or_insert(0) += 1;\n    }\n    println!("{:?}", counts);\n}',
          expectedOutput: '{"go": 1, "rust": 2, "ts": 1}',
          lineByLine: [{ line: '*counts.entry(w).or_insert(0) += 1;', explanation: 'Single-lookup upsert incrementing count via mutable `&mut i32` cleanly.' }],
          exercise: {
            title: 'Ordered Word Histogram with BTreeMap + Entry API',
            question: 'Group frequencies of `["c", "a", "c", "b", "a", "c"]` into `BTreeMap<&str, i32>` using `.entry(w).or_insert(0)` and print formatted `"a:2,b:1,c:3"`.',
            requirements: ['Use BTreeMap and .entry().or_insert(0)'],
            starterCode: 'use std::collections::BTreeMap;\nfn main() {\n    let words = ["c", "a", "c", "b", "a", "c"];\n    let mut map = BTreeMap::new();\n    // Count using entry().or_insert(0) and print comma-joined k:v\n    _ = words; _ = &mut map;\n}',
            hint: 'for w in words { *map.entry(w).or_insert(0) += 1; } let out: Vec<String> = map.iter().map(|(k, v)| format!("{}:{}", k, v)).collect(); println!("{}", out.join(","));',
            testCases: [{ input: '(none)', expectedOutput: 'a:2,b:1,c:3' }],
            solutionCode: 'use std::collections::BTreeMap;\nfn main() {\n    let words = ["c", "a", "c", "b", "a", "c"];\n    let mut map = BTreeMap::new();\n    for w in words {\n        *map.entry(w).or_insert(0) += 1;\n    }\n    let out: Vec<String> = map.iter().map(|(k, v)| format!("{}:{}", k, v)).collect();\n    println!("{}", out.join(","));\n}',
            solutionExplanation: 'BTreeMap orders keys alphabetically automatically while Entry API eliminates redundant lookups.'
          },
          mcqs: [
            { q: 'Why does `*map.entry(key).or_insert(0) += 1;` beat checking `if map.contains_key(&key)` followed by `map.insert(...)`?', opts: ['Smaller binary', 'Performs only ONE hash lookup AND satisfies the borrow checker cleanly!', 'Sorts map', 'Avoids Hash trait'], ans: 1, exp: 'Entry API eliminates redundant hashing cleanly.' },
            { q: 'Why use `map.entry(k).or_insert_with(|| expensive_vec())` rather than `.or_insert(expensive_vec())`?', opts: ['Same behavior', 'Arguments to `.or_insert(val)` ALWAYS evaluate eagerly even when the key already exists!', 'Faster compile', 'Allows None'], ans: 1, exp: '`.or_insert_with(closure)` skips evaluating defaults on cache hits.' },
            { q: 'When should `std::collections::BTreeMap` replace `HashMap`?', opts: ['Always', 'When you need deterministically sorted keys or fast range queries (`map.range("a".."m")`)', 'O(1) constant always', 'For thread safety'], ans: 1, exp: 'BTreeMap stores keys sorted in O(log n) while HashMap randomizes iteration order.' },
            { q: 'What protection does Rust’s default `HashMap` Hasher (`RandomState` / SipHash) provide out of the box?', opts: ['Encryption', 'Defends against algorithmic HashDoS collisions by randomizing per-process hash seeds!', 'Zero collisions', 'Persistence'], ans: 1, exp: 'Randomized seeds protect web servers from crafted collision attacks.' },
            { q: 'Which standard FIFO collection provides `O(1)` `.push_back()` and `.pop_front()` cleanly?', opts: ['Vec', 'VecDeque', 'BTreeSet', 'LinkedList'], ans: 1, exp: '`VecDeque` ring buffer beats both `Vec::remove(0)` (`O(n)`) and `LinkedList` cache misses.' }
          ]
        },
        {
          id: 'rust-structs-methods',
          title: 'Structs, Associated `new()`, `impl` Methods (`&self`/`&mut self`) & Encapsulation',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Struct definitions & field init shorthand', 'pub module privacy boundaries', 'Associated fn new() vs &self / &mut self', '#[derive(Debug, Clone, PartialEq)]'],
          shortSummary: 'Model data with strongly typed Rust `struct`s, derive traits cleanly (`Debug`, `PartialEq`), and enforce privacy via module encapsulation.',
          whyImportant: 'Notice Rust methods take explicit receiver forms: `&self` (read), `&mut self` (mutate), or bare `self` (consume/transform owner cleanly—ideal for Builder patterns!).',
          realWorldUse: 'State machines, HTTP Request Builders (consuming `self`), and privacy-enforced domain entities.',
          explanation: [
            'Inside a Rust module `mod bank`, fields are **private by default** outside the module (`pub` opts in explicitly)—preventing external code from bypassing `Account::deposit` invariants!',
            'Methods taking bare `self` (instead of `&self`) consume the struct completely on conversion (zero accidental reuse after `.into_bytes()` or `.build()`!).'
          ],
          howItWorks: 'Deriving `#[derive(Debug, Clone, PartialEq, Eq)]` synthesizes standard comparison and printing implementations automatically.',
          syntax: '#[derive(Debug, PartialEq)]\nstruct Rect { w: u32, h: u32 }\nimpl Rect { fn area(&self) -> u32 { self.w * self.h } }',
          keyRules: ['Keep struct invariant fields private (`pub` only on validated constructors/accessors).', 'Use `self` receivers deliberately when transforming/closing a resource (`conn.close(self)`).', 'Derive standard traits (`Debug`, `Clone`, `PartialEq`) where sensible on public types.'],
          commonMistakes: ['Attempting `rect.area()` when `area(self)` took bare `self` instead of `&self` (calling `area()` a second time fails "use of moved value"!).', 'Making every struct field `pub` breaking invariants later.'],
          terminology: [{ term: 'Consuming Method (self)', definition: 'Method signature taking ownership (`fn build(self)`) so callers cannot reuse stale builders afterward.' }],
          code: '#[derive(Debug, PartialEq)]\nstruct Boxed { val: i32 }\nimpl Boxed {\n    fn new(val: i32) -> Self { Self { val } }\n    fn add(&mut self, n: i32) { self.val += n; }\n}\nfn main() {\n    let mut b = Boxed::new(10);\n    b.add(5);\n    println!("{:?} {}", b, b == Boxed::new(15));\n}',
          expectedOutput: 'Boxed { val: 15 } true',
          lineByLine: [{ line: 'fn new(val: i32) -> Self', explanation: 'Associated constructor (no `self` param) returning alias `Self`.' }],
          exercise: {
            title: 'Consuming & Mutable Wallet Struct',
            question: 'Create `struct Purse { cents: u32 }` with `new(c: u32) -> Self`, `add(&mut self, d: u32)`, and consuming `finish(self) -> u32`. Start at `100`, add `50`, consume via `.finish()`, and print `"150"`.',
            requirements: ['Use Self constructor, &mut self mutator, and consuming self finalizer'],
            starterCode: 'struct Purse { cents: u32 }\nimpl Purse {\n    // Implement new, add(&mut self), and finish(self) -> u32\n}\nfn main() {\n    // Create, add 50, call finish(), and print\n}',
            hint: 'fn new(cents: u32) -> Self { Self { cents } }\nfn add(&mut self, d: u32) { self.cents += d; }\nfn finish(self) -> u32 { self.cents }',
            testCases: [{ input: '(none)', expectedOutput: '150' }],
            solutionCode: 'struct Purse { cents: u32 }\nimpl Purse {\n    fn new(cents: u32) -> Self { Self { cents } }\n    fn add(&mut self, d: u32) { self.cents += d; }\n    fn finish(self) -> u32 { self.cents }\n}\nfn main() {\n    let mut p = Purse::new(100);\n    p.add(50);\n    println!("{}", p.finish());\n}',
            solutionExplanation: 'Consuming `finish(self)` releases the purse cleanly once finalized.'
          },
          mcqs: [
            { q: 'What happens if a method is declared `fn total(self) -> i32` instead of `fn total(&self) -> i32`?', opts: ['Same behavior', 'Calling `x.total()` MOVES ownership of `x`, preventing subsequent `x.total()` calls!', 'Compile warning', 'Mutates x'], ans: 1, exp: 'Read-only methods almost always take `&self`.' },
            { q: 'Inside `mod auth { pub struct User { name: String } }`, why can external modules NOT write `User { name: "a".into() }`?', opts: ['No constructor keyword', 'Struct fields inside modules are private by default unless marked `pub name: String`—provide `User::new(...)`!', 'Strings are private', 'Must derive Default'], ans: 1, exp: 'Private struct fields guarantee callers construct instances solely through validated `new()` constructors.' },
            { q: 'What does `Self` (capital S) refer to inside `impl Account { ... }`?', opts: ['Instance value', 'Type alias for `Account` itself cleanly avoiding repetition', 'Superclass', 'Module root'], ans: 1, exp: '`Self` refers to the implementing type; `self` is the receiver parameter.' },
            { q: 'When are structs automatically allowed to compare via `a == b`?', opts: ['Always by bytes', 'Only when `#[derive(PartialEq)]` (or manual `PartialEq` impl) exists on the struct', 'Only Copy structs', 'Never'], ans: 1, exp: 'Rust opts into equality explicitly via traits.' },
            { q: 'What is `..Default::default()` struct update syntax useful for?', opts: ['Deep cloning', 'Filling remaining optional fields with defaults: `Cfg { port: 9000, ..Default::default() }`', 'Merging maps', 'Freeing heap'], ans: 1, exp: 'Cleanly overrides specific configuration defaults when `#[derive(Default)]` is enabled.' }
          ]
        },
        {
          id: 'rust-enums-match',
          title: 'Algebraic Enums, `Option<T>` / `Result<T, E>` & Exhaustive `match`',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Rich data-carrying enum variants', 'Exhaustive match safety', 'Option combinators (map, unwrap_or)', 'Avoiding blind .unwrap() in prod'],
          shortSummary: 'Model domain variants safely using algebraic `enum`s holding typed payloads and verify every state exhaustively with `match`.',
          whyImportant: 'Unlike C/Java integer enums, Rust enums carry arbitrary per-variant data (`Ip::V4(u8, u8, u8, u8) | Ip::V6(String)`) AND eliminate null pointers completely via `Option<T>`!',
          realWorldUse: 'State machines, AST expressions, `Option<T>`, and network command dispatchers.',
          explanation: [
            'Every `match` expression MUST cover 100% of variants exhaustively—if you add a new variant later, `rustc` points directly to every `match` needing updates!',
            'Prefer **`?`**, **`unwrap_or(default)`**, **`unwrap_or_else(|| ...)`**, or **`match`/`let-else`** over bare `.unwrap()` in production code so unexpected `None`/`Err` never crashes servers.'
          ],
          howItWorks: 'Match guards (`Some(n) if n > 0`) refine variant matching cleanly.',
          syntax: 'enum Msg { Quit, Text(String) }\nmatch m { Msg::Quit => ..., Msg::Text(s) => ... }',
          keyRules: ['Avoid `.unwrap()` outside quick prototypes and tests (use `.expect("clear invariant")` ONLY when statically guaranteed).', 'Avoid noisy wildcard `_ =>` when matching small domain enums so new variants trigger helpful compiler checks.', 'Use `.unwrap_or_else(|| compute())` instead of eager `.unwrap_or(compute())` for expensive fallbacks.'],
          commonMistakes: ['Calling `opt.unwrap()` on user-provided values crashing servers in prod.', 'Using `_ =>` catchall blindly and missing new enum variants later.'],
          terminology: [{ term: 'Algebraic Data Type (Enum)', definition: 'Sum type whose variants can each store distinct typed payloads cleanly in tagged union memory.' }],
          code: 'enum Shape { Circle(f64), Rect(f64, f64) }\nfn area(s: &Shape) -> f64 {\n    match s {\n        Shape::Circle(r) => 3.0 * r * r,\n        Shape::Rect(w, h) => w * h,\n    }\n}\nfn main() { println!("{} {}", area(&Shape::Circle(2.0)), area(&Shape::Rect(4.0, 5.0))); }',
          expectedOutput: '12 20',
          lineByLine: [{ line: 'Shape::Rect(w, h) => w * h', explanation: 'Destructures tuple payload inside variant directly via match.' }],
          exercise: {
            title: 'Payment Variant Processor',
            question: 'Define `enum Pay { Cash(i32), Card(i32, i32) }` returning net cents (`Cash(a) => a`, `Card(a, fee) => a - fee`) for `Pay::Card(500, 15)` and `Pay::Cash(200)` -> print `"485 200"`.',
            requirements: ['Use data-carrying Rust enum and exhaustive match'],
            starterCode: 'enum Pay { Cash(i32), Card(i32, i32) }\nfn net(p: Pay) -> i32 {\n    // Exhaustive match returning net cents\n    0\n}\nfn main() { println!("{} {}", net(Pay::Card(500, 15)), net(Pay::Cash(200))); }',
            hint: 'match p { Pay::Cash(a) => a, Pay::Card(a, fee) => a - fee }',
            testCases: [{ input: '(none)', expectedOutput: '485 200' }],
            solutionCode: 'enum Pay { Cash(i32), Card(i32, i32) }\nfn net(p: Pay) -> i32 {\n    match p {\n        Pay::Cash(a) => a,\n        Pay::Card(a, fee) => a - fee,\n    }\n}\nfn main() { println!("{} {}", net(Pay::Card(500, 15)), net(Pay::Cash(200))); }',
            solutionExplanation: 'Tagged enums bundle variant-specific fields without wasted structs or nullable booleans.'
          },
          mcqs: [
            { q: 'Why does Clippy warn on `opt.unwrap_or(build_default())` when `build_default()` allocates a `String` or `Vec`?', opts: ['Syntax bug', 'Eager `.unwrap_or(...)` runs `build_default()` EVEN WHEN `opt` IS `Some(...)`—use `.unwrap_or_else(|| build_default())`!', 'Panics on None', 'Borrows mut'], ans: 1, exp: 'Lazy closure `.unwrap_or_else` executes only on `None`/`Err`.' },
            { q: 'What size in bytes is `Option<NonNull<u8>>` or `Option<&i32>` on 64-bit platforms thanks to Rust’s niche optimization?', opts: ['16 bytes', '8 bytes (compiler reuses the impossible `0` null bit-pattern for `None`!)', '24 bytes', '1 byte'], ans: 1, exp: 'Null-pointer optimization makes `Option<&T>` zero memory overhead compared to raw pointers!' },
            { q: 'When `match val { Some(s) => s, None => ... }` binds `s` from an owned `Option<String>`, what happens to `val`?', opts: ['Cloned automatically', 'Value `s` is MOVED out of `val` cleanly (or write `match &val` to borrow `&String` instead!)', 'Mutated', 'Panics'], ans: 1, exp: 'Matching `&opt` binds `s: &String` preserving ownership.' },
            { q: 'What happens if you add a 3rd variant `Event::Timeout` to an enum and have a `match` lacking `_`?', opts: ['Ignores Timeout', 'Compiler halts cleanly listing every un-updated `match` expression across the codebase!', 'Runtime panic', 'Defaults first arm'], ans: 1, exp: 'Exhaustiveness checking prevents silent unhandled-state regressions.' },
            { q: 'What does `opt.as_ref()` do before calling `.map(|s| s.len())` on `opt: Option<String>`?', opts: ['Clones String', 'Converts `&Option<String>` into `Option<&String>` cleanly without moving/consuming `opt`!', 'Turns into Result', 'Panics'], ans: 1, exp: '`.as_ref()` borrows inner `Option` / `Result` values non-destructively.' }
          ]
        },
        {
          id: 'rust-pattern-matching-guards',
          title: 'Pattern Matching (`match`), Guards, Ranges & `@` Bindings',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Match guards (`if x > 0`)', 'Destructuring structs & tuples cleanly', '@ at-bindings (`n @ 1..=10`)', 'Ignoring fields with `..`'],
          shortSummary: 'Destructure deep structs, tuples, and slices simultaneously inside `match` while binding tested ranges cleanly via `@`.',
          whyImportant: '`@` bindings let you match inclusive ranges (`code @ 200..=299`) AND bind `code` simultaneously for error/success logging cleanly!',
          realWorldUse: 'Protocol frame decoders, AST rewriting, and HTTP status range routing.',
          explanation: [
            'Inside `match`, combine OR patterns (`200 | 201`), range patterns (`400..=499`), struct destructuring (`Point { x, y: 0 }`), `..` ignore tails, and **`val @ pattern`** capture bindings!',
            'Add runtime `if` match guards (`Some(n) if n % 2 == 0 => ...`) when pattern shapes alone cannot express dynamic predicates.'
          ],
          howItWorks: 'Patterns test left-to-right; match guards evaluate cleanly on bound variables without moving unguarded fields unnecessarily.',
          syntax: 'match code {\n    c @ 200..=299 => format!("OK({})", c),\n    c @ 400..=499 => format!("CLIENT({})", c),\n    _ => "ERR".into(),\n}',
          keyRules: ['Use `c @ lo..=hi` to capture the matched range value directly.', 'Use `{ field, .. }` to ignore irrelevant struct fields without listing every property.', 'Remember match guards prevent exhaustiveness inference for complex expressions so keep fallback arms clear.'],
          commonMistakes: ['Writing `..= 10` missing a numeric pattern vs slice rest `..` (`[first, .., last]`).', 'Moving a non-Copy field out inside a destructured arm before a guard rejects it!'],
          terminology: [{ term: '@ Subpattern Binding', definition: 'Captures the matched value directly into a variable while testing its shape or range.' }],
          code: 'fn status_tag(code: u16) -> String {\n    match code {\n        c @ 200..=299 => format!("OK:{}", c),\n        c @ 400..=499 => format!("CLI:{}", c),\n        _ => "OTHER".into(),\n    }\n}\nfn main() { println!("{} {}", status_tag(204), status_tag(404)); }',
          expectedOutput: 'OK:204 CLI:404',
          lineByLine: [{ line: 'c @ 200..=299', explanation: 'Tests inclusive HTTP range and binds exact status number into `c`.' }],
          exercise: {
            title: 'Slice & Struct @ Pattern Matcher',
            question: 'Match `slice` `&[10, 20, 30, 40]` with `[first, .., last] => first + last` (or `[only] => *only`, `[] => 0`) -> print `"50"`.',
            requirements: ['Use Rust slice pattern `[first, .., last]` cleanly'],
            starterCode: 'fn edge_sum(s: &[i32]) -> i32 {\n    match s {\n        // Handle [first, .., last], [single], and []\n        _ => 0,\n    }\n}\nfn main() { println!("{}", edge_sum(&[10, 20, 30, 40])); }',
            hint: '[first, .., last] => first + last, [single] => *single, [] => 0',
            testCases: [{ input: '(none)', expectedOutput: '50' }],
            solutionCode: 'fn edge_sum(s: &[i32]) -> i32 {\n    match s {\n        [first, .., last] => first + last,\n        [single] => *single,\n        [] => 0,\n    }\n}\nfn main() { println!("{}", edge_sum(&[10, 20, 30, 40])); }',
            solutionExplanation: 'Rust slice patterns eliminate `s.is_empty()` + `s[s.len() - 1]` indexing completely!'
          },
          mcqs: [
            { q: 'What does `x @ 1..=5` inside a `match num` arm do?', opts: ['Syntax error', 'Matches `1..=5` inclusively AND binds the exact matched integer into variable `x`!', 'Loops 1 to 5', 'Mutates num'], ans: 1, exp: '`@` binds values cleanly alongside pattern tests.' },
            { q: 'Which slice pattern matches ANY slice having at least 2 elements extracting first and last cleanly?', opts: ['[a, *, b]', '[first, .., last]', '[head | tail]', '(a, b)'], ans: 1, exp: '`..` matches zero or more middle elements cleanly inside `[...]` slice patterns!' },
            { q: 'In `match point { Point { x, y: 0 } => ... }`, what condition triggers that arm?', opts: ['Any point', 'Points lying directly on the x-axis (`y == 0`), binding `x` directly!', 'Compile error', 'Only (0, 0)'], ans: 1, exp: 'Struct literal patterns match exact literal subfields while binding remaining fields cleanly.' },
            { q: 'Why write `Point { x, .. }` rather than listing 6 unused `y: _, z: _, ...` fields?', opts: ['Mutates fields', '`..` ignores all remaining fields cleanly keeping code resilient when new struct fields arrive!', 'Faster RAM', 'Only tuples'], ans: 1, exp: '`..` skips uninspected struct fields clearly.' },
            { q: 'How does `matches!(val, Some(x) if x > 10)` work cleanly in Rust expressions?', opts: ['Returns Option', 'Standard macro evaluating directly to `bool` (`true` / `false`) without verbose `match` boilerplate!', 'Panics on mismatch', 'Macro for Vec'], ans: 1, exp: '`matches!` checks complex patterns concisely inside `if` and `assert!` calls.' }
          ]
        },
        {
          id: 'rust-recursion-memo',
          title: 'Recursion, Stack Overflow Safety & `HashMap` Memoization',
          chapterTitle: 'Chapter 2: Control Flow & Ownership',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Mutable &mut HashMap memo cache', 'Base cases before branching', 'Avoiding exponential recomputation', 'When loops beat deep recursion'],
          shortSummary: 'Cache overlapping recursive subproblems safely in Rust using explicit `&mut HashMap<K, V>` arguments without global mutable state.',
          whyImportant: 'Global mutable caches are unsafe in Rust without `Mutex`/`OnceLock`—passing `memo: &mut HashMap<u32, u64>` explicitly keeps recursive DP pure, thread-safe, and fast!',
          realWorldUse: 'Dynamic programming algorithms, tree/AST traversal, and dependency graph resolution.',
          explanation: [
            'Because Rust discourages unsafe globals, pass `&mut HashMap` explicitly into recursive helpers (`fn climb(n: u32, memo: &mut HashMap<u32, u64>) -> u64`).',
            'Always compute base cases upfront cleanly and avoid unbounded recursion depth (> ~10,000 frames) by converting linear chains into explicit `Vec` stacks or loops!'
          ],
          howItWorks: 'Check `if let Some(&v) = memo.get(&n) { return v; }` at function entry before branching.',
          syntax: 'if let Some(&hit) = memo.get(&n) { return hit; }',
          keyRules: ['Pass `&mut HashMap` memo tables explicitly as parameters rather than static globals.', 'Check cache hits via `if let Some(&v) = memo.get(&k)` cleanly.', 'Use iterative `Vec` workstacks when input depth can exceed thousands of levels (e.g. untrusted ASTs).'],
          commonMistakes: ['Holding `&memo` borrow while calling `memo.insert(...)` later (`get().copied()` immediately drops the shared borrow!).', 'Recursing deeply on untrusted user trees risking thread stack overflow.'],
          terminology: [{ term: 'Explicit Context Passing', definition: 'Passing `&mut HashMap` cleanly through recursion without global locks.' }],
          code: 'use std::collections::HashMap;\nfn fib(n: u32, memo: &mut HashMap<u32, u64>) -> u64 {\n    if n <= 1 { return n as u64; }\n    if let Some(&v) = memo.get(&n) { return v; }\n    let ans = fib(n - 1, memo) + fib(n - 2, memo);\n    memo.insert(n, ans);\n    ans\n}\nfn main() {\n    let mut m = HashMap::new();\n    println!("{}", fib(12, &mut m));\n}',
          expectedOutput: '144',
          lineByLine: [{ line: 'if let Some(&v) = memo.get(&n)', explanation: 'Copies `u64` out immediately so shared borrow ends before recursive `&mut memo` calls!' }],
          exercise: {
            title: 'Memoized Coin Ways / Steps Counter',
            question: 'Write `ways(n: i32, memo: &mut HashMap<i32, i32>) -> i32` counting 1-or-2 step climbs (`n == 0 -> 1`, `n < 0 -> 0`), print `ways(6, &mut HashMap::new())` -> `"13"`.',
            requirements: ['Use explicit &mut HashMap memoization'],
            starterCode: 'use std::collections::HashMap;\nfn ways(n: i32, memo: &mut HashMap<i32, i32>) -> i32 {\n    // Base cases n == 0 -> 1, n < 0 -> 0; memoize ways(n-1) + ways(n-2)\n    0\n}\nfn main() {\n    let mut m = HashMap::new();\n    println!("{}", ways(6, &mut m));\n}',
            hint: 'if n == 0 { return 1; } if n < 0 { return 0; } if let Some(&v) = memo.get(&n) { return v; } let r = ways(n-1, memo) + ways(n-2, memo); memo.insert(n, r); r',
            testCases: [{ input: '(none)', expectedOutput: '13' }],
            solutionCode: 'use std::collections::HashMap;\nfn ways(n: i32, memo: &mut HashMap<i32, i32>) -> i32 {\n    if n == 0 { return 1; }\n    if n < 0 { return 0; }\n    if let Some(&v) = memo.get(&n) { return v; }\n    let res = ways(n - 1, memo) + ways(n - 2, memo);\n    memo.insert(n, res);\n    res\n}\nfn main() {\n    let mut m = HashMap::new();\n    println!("{}", ways(6, &mut m));\n}',
            solutionExplanation: 'Explicit `&mut HashMap` memoization avoids overlapping subtree recomputation in O(n).'
          },
          mcqs: [
            { q: 'Why does `if let Some(&v) = memo.get(&n)` compile cleanly alongside `memo.insert(n, ans)` right below?', opts: ['Unsafe ignore', 'Copying `&v` releases the immutable borrow on `memo` immediately before any recursive `&mut memo` borrow!', 'Uses RefCell', 'HashMap is Copy'], ans: 1, exp: 'Copy types drop references right away under NLL.' },
            { q: 'Does `rustc` / LLVM guarantee Tail-Call Elimination (TCE) across debug and release builds?', opts: ['Yes everywhere', 'No—debug builds preserve stack frames for stack traces, so use explicit `loop`/`while` for > 10k depth!', 'Only generics', 'Always fails'], ans: 1, exp: 'Use loops for arbitrarily deep iterations cleanly.' },
            { q: 'What happens if recursive parsing enters an untrusted deeply nested JSON `[[[[... 50,000 times` in Rust?', opts: ['No problem', 'Stack overflow aborts the process (`serde_json` caps recursion depth explicitly at 128 by default!)', 'Auto heap spills', 'Returns None'], ans: 1, exp: 'Track `depth_limit` parameters inside parsers defending against malicious deeply nested payloads!' },
            { q: 'Why pass `&mut HashMap` explicitly instead of keeping `static mut MEMO` globally?', opts: ['Faster hash', '`static mut` is `unsafe` and causes data races across concurrent tests running in parallel!', 'Needs Cargo flag', 'Globals forbidden'], ans: 1, exp: '`cargo test` executes unit tests concurrently across threads!' },
            { q: 'Which std collection helper initializes `Vec::with_capacity` for bottom-up iterative DP cleanest?', opts: ['vec![0; n + 1]', 'Box::new', 'HashMap::from', 'String::new'], ans: 0, exp: 'Bottom-up `vec![0; n + 1]` turns memoized recursion into cache-friendly sequential loops.' }
          ]
        }
      ]
    },
    {
      id: 'rust-m3-intermediate',
      title: 'Module 3: Error Propagation (`?`), Traits, Generics, Modules & File I/O',
      description: 'Result & ? operator propagation, Traits & generics, smart pointers (Box/Rc/Arc/RefCell), Cargo modules & visibility, and streaming File/Path I/O.',
      topics: [
        {
          id: 'rust-result-prod',
          title: 'Recoverable Errors (`Result<T, E>`), `?` Propagation & `thiserror` / `anyhow`',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['`?` operator early error return', 'Custom enum AppError + From', 'thiserror (libs) vs anyhow (bins)', 'panic! vs Result boundary'],
          shortSummary: 'Propagate errors cleanly in one character using `?`, design typed `enum` error types for libraries (`thiserror`), and keep `panic!` strictly for unrecoverable bugs.',
          whyImportant: 'Eliminating `unwrap()` in favor of `?` turns unexpected input crashes into clean, testable, callers-decide `Result<T, E>` values!',
          realWorldUse: 'Library error enums (`thiserror`), binary CLI apps (`anyhow::Result`), and HTTP handlers returning `Err` gracefully.',
          explanation: [
            'Applying **`?`** after a `Result`/`Option` expression unwraps `Ok(v)` directly—or returns `Err(From::from(e))` immediately upward to the caller!',
            'Use **`thiserror`** for libraries exposing structured matchable error variants, and **`anyhow::Result`** inside `main()`/services needing fast rich `.context("...")` stacks.'
          ],
          howItWorks: '`?` converts underlying errors cleanly whenever the target error implements `From<SourceErr>`.',
          syntax: 'fn parse_port(s: &str) -> Result<u16, String> {\n    s.trim().parse::<u16>().map_err(|e| format!("bad port: {}", e))\n}',
          keyRules: ['Use `?` and `Result<T, E>` for every expected failure (bad input, missing files, network timeout).', 'Reserve `panic!` / `.expect()` strictly for violated internal invariants that cannot happen from user inputs.', 'Add `.map_err(...)` or `context(...)` so errors say WHAT failed and WHY.'],
          commonMistakes: ['Calling `.unwrap()` on `std::fs::read_to_string` or HTTP reads inside production code.', 'Using `?` returning `Result` inside `fn main()` without updating signature `fn main() -> Result<(), Box<dyn Error>>`!'],
          terminology: [
            { term: '? Operator', definition: 'Concise early-return operator extracting `Ok`/`Some` or converting+returning `Err`/`None`.' },
            { term: 'thiserror vs anyhow', definition: 'Crates for typed library error enums (`thiserror`) vs ergonomic application error propagation (`anyhow`).' }
          ],
          code: 'fn double_parse(s: &str) -> Result<i32, String> {\n    let n: i32 = s.trim().parse().map_err(|_| "nan".to_string())?;\n    Ok(n * 2)\n}\nfn main() { println!("{:?} {:?}", double_parse("11"), double_parse("x")); }',
          expectedOutput: 'Ok(22) Err("nan")',
          lineByLine: [{ line: 'let n: i32 = s.trim().parse().map_err(...)?;', explanation: 'Maps `ParseIntError` into `String` and propagates cleanly on failure.' }],
          exercise: {
            title: 'Chained ? Operator Error Converter',
            question: 'Write `sum_pair(a: &str, b: &str) -> Result<i32, String>` parsing both with `.map_err(|_| "parse".to_string())?` and returning `Ok(x + y)` -> print `sum_pair("4", "9")` and `sum_pair("4", "bad")` (`"Ok(13) Err(\\"parse\\")"`).',
            requirements: ['Propagate errors cleanly with ? operator'],
            starterCode: 'fn sum_pair(a: &str, b: &str) -> Result<i32, String> {\n    // Parse a and b using ? and return Ok(x + y)\n    Err("todo".to_string())\n}\nfn main() { println!("{:?} {:?}", sum_pair("4", "9"), sum_pair("4", "bad")); }',
            hint: 'let x: i32 = a.parse().map_err(|_| "parse".to_string())?; let y: i32 = b.parse().map_err(|_| "parse".to_string())?; Ok(x + y)',
            testCases: [{ input: '(none)', expectedOutput: 'Ok(13) Err("parse")' }],
            solutionCode: 'fn sum_pair(a: &str, b: &str) -> Result<i32, String> {\n    let x: i32 = a.parse().map_err(|_| "parse".to_string())?;\n    let y: i32 = b.parse().map_err(|_| "parse".to_string())?;\n    Ok(x + y)\n}\nfn main() { println!("{:?} {:?}", sum_pair("4", "9"), sum_pair("4", "bad")); }',
            solutionExplanation: 'Two chained `?` propagations exit early immediately if either parse fails.'
          },
          mcqs: [
            { q: 'What allows `fn main() -> Result<(), Box<dyn std::error::Error>>` to use `?` directly on mixed `io::Error` and `ParseIntError` calls?', opts: ['Special main rule', 'Both implement `std::error::Error`, so `From` converts both cleanly into `Box<dyn Error>`!', 'Ignored at exit', 'Macro expansion'], ans: 1, exp: '`Box<dyn Error>` (or `anyhow::Error`) absorbs any standard `Error` cleanly via `From`.' },
            { q: 'Why does `let res = a.parse()?` inside a function returning `Option<i32>` fail unless converted?', opts: ['No ? on Option', '`?` cannot automatically mix `Result` error types directly into an `Option` return—call `.ok()?` first!', 'Slow compile', 'Needs Copy'], ans: 1, exp: '`result.ok()?` turns `Err` cleanly into `None` matching an `Option` return.' },
            { q: 'When is `thiserror` chosen over `anyhow` in the Rust ecosystem?', opts: ['Inside CLI binaries', 'Inside reusable libraries where callers want to `match` specific structured error enum variants!', 'Never', 'WebAssembly only'], ans: 1, exp: 'Libraries export structured `thiserror` enums; apps consume them with `anyhow`.' },
            { q: 'What happens if a thread panics with `.unwrap()` while holding a locked `std::sync::Mutex`?', opts: ['Unlocks silently cleanly', 'Poisons the mutex (`LockResult::Err(PoisonError)`), warning other threads of partially mutated state!', 'Terminates OS', 'No impact'], ans: 1, exp: 'Mutex poisoning safeguards corrupted invariants during unwinding panics.' },
            { q: 'Which combinator extracts `Ok(v)` OR converts `Err(e)` directly into a fallback in one line?', opts: ['.unwrap()', '.unwrap_or_else(|e| fallback(e))', '.expect()', '.ok()'], ans: 1, exp: 'Receives the error cleanly inside fallback closure.' }
          ]
        },
        {
          id: 'rust-iterators-traits',
          title: 'Traits (`trait` / `impl`), Generics, Static vs Dynamic (`dyn`) Dispatch & Iterators',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['trait definitions & blanket impls', 'impl Trait vs <T: Trait> vs dyn Trait', 'Orphan rule cleanly handled', 'Iterator adapters & collect::<Vec<_>>()'],
          shortSummary: 'Compose zero-cost polymorphic behaviors with Rust `trait`s, static monomorphized generics, and dynamic `Box<dyn Trait>` heterogeneous collections.',
          whyImportant: 'Remember the **Orphan Rule**: you can implement an external trait ONLY on your own local type, or your own trait on an external type—NEVER external-on-external directly!',
          realWorldUse: 'Pluggable serializers (`Serialize`), heterogeneous plugin lists (`Vec<Box<dyn Plugin>>`), and custom iterators.',
          explanation: [
            'Static generics (`fn run<T: Handler>(h: &T)` or `impl Handler`) generate specialized machine code per concrete type (**monomorphization** = zero vtable overhead!). Dynamic dispatch (**`&dyn Handler`** / **`Box<dyn Handler>`**) uses a runtime vtable letting heterogeneous values sit together in ONE `Vec<Box<dyn Handler>>`!',
            'Watch the **Orphan Rule**: wrap external types in a zero-cost Newtype struct `struct Wrapper(Vec<i32>);` if you need to implement an external trait like `Display` on `Vec`.'
          ],
          howItWorks: 'Notice `.collect()` builds Vecs, Strings, HashMaps, or even `Result<Vec<T>, E>` automatically via `FromIterator`!',
          syntax: 'trait Area { fn area(&self) -> f64; }\nfn print_area(s: &impl Area) { println!("{}", s.area()); }',
          keyRules: ['Default to generics/`impl Trait` for fast static dispatch; use `dyn Trait` when heterogeneous collections or compile-time reduction matter.', 'Remember the Orphan Rule—use Newtype wrappers (`struct Wrap(ForeignType)`) when bridging external types and traits.', 'Remember `Iterator` adapters (`.map`, `.filter`) do ZERO work until consumed by `.collect()`, `.sum()`, or `for`!'],
          commonMistakes: ['Writing `vec.iter().map(|x| save(x));` without calling `.collect()` / `.for_each()` (iterator stays lazy and NEVER runs!!).', 'Returning two different concrete types from `-> impl Trait` branches (requires `Box<dyn Trait>` instead!).'],
          terminology: [
            { term: 'Monomorphization', definition: 'Compile-time generation of separate optimized function copies per concrete generic type.' },
            { term: 'Orphan Rule', definition: 'Coherence rule ensuring either the trait OR the implementing type lives in the local crate.' }
          ],
          code: 'trait Area { fn area(&self) -> i32; }\nstruct Sq(i32);\nimpl Area for Sq { fn area(&self) -> i32 { self.0 * self.0 } }\nfn show(s: &dyn Area) { println!("{}", s.area()); }\nfn main() { show(&Sq(6)); }',
          expectedOutput: '36',
          lineByLine: [{ line: 'fn show(s: &dyn Area)', explanation: 'Uses dynamic vtable dispatch accepting any `Area` implementor homogeneously.' }],
          exercise: {
            title: 'Polymorphic Heterogeneous Trait Collection',
            question: 'Define `trait Score { fn pts(&self) -> i32; }`, implement for `struct Bonus(i32)` (`self.0 * 2`) and `struct Flat(i32)` (`self.0`), put both inside `Vec<Box<dyn Score>>`, sum `.pts()`, and print (`Bonus(10)` + `Flat(5)` = `"25"`).',
            requirements: ['Use Box<dyn Score> heterogeneous vector'],
            starterCode: 'trait Score { fn pts(&self) -> i32; }\nstruct Bonus(i32);\nstruct Flat(i32);\n// Implement Score for Bonus and Flat, store in Vec<Box<dyn Score>>, sum pts()\nfn main() {}',
            hint: 'let items: Vec<Box<dyn Score>> = vec![Box::new(Bonus(10)), Box::new(Flat(5))]; let total: i32 = items.iter().map(|x| x.pts()).sum();',
            testCases: [{ input: '(none)', expectedOutput: '25' }],
            solutionCode: 'trait Score { fn pts(&self) -> i32; }\nstruct Bonus(i32);\nstruct Flat(i32);\nimpl Score for Bonus { fn pts(&self) -> i32 { self.0 * 2 } }\nimpl Score for Flat { fn pts(&self) -> i32 { self.0 } }\nfn main() {\n    let items: Vec<Box<dyn Score>> = vec![Box::new(Bonus(10)), Box::new(Flat(5))];\n    let total: i32 = items.iter().map(|i| i.pts()).sum();\n    println!("{}", total);\n}',
            solutionExplanation: '`Box<dyn Score>` unifies different concrete sizes behind trait-object fat pointers cleanly.'
          },
          mcqs: [
            { q: 'Why does `v.iter().map(|x| println!("{}", x));` print NOTHING until `.for_each` or `.collect()` runs?', opts: ['Syntax bug', 'Rust iterators are strictly LAZY state machines doing zero work until a consuming adapter pulls values!', 'Missing mut', 'Needs move'], ans: 1, exp: 'Unused lazy iterators generate a helpful `must_use` compiler warning.' },
            { q: 'Why can `fn make(flag: bool) -> impl Display` NOT return `"str"` in one `if` arm and `42` in `else`?', opts: ['No Display on int', '`impl Trait` represents ONE fixed concrete hidden type (`-> Box<dyn Display>` handles heterogeneous returns!)', 'Needs lifetimes', 'Compiler bug'], ans: 1, exp: 'Use `Box<dyn Trait>` when branches return distinct types.' },
            { q: 'Which Rust rule blocks writing `impl Display for Vec<String>` directly inside your crate?', opts: ['Borrow checker', 'The Orphan Rule (neither `Display` nor `Vec` belongs to your crate—wrap `Vec` in a local Newtype struct first!)', 'Sized rule', 'Static dispatch'], ans: 1, exp: 'Newtype `struct Wrapper(Vec<String>);` avoids orphan-rule conflicts with zero runtime overhead.' },
            { q: 'Wait—can a slice of Results `[Ok(1), Ok(2)]` collect straight into `Result<Vec<i32>, E>`?!', opts: ['No', 'Yes! `.into_iter().collect::<Result<Vec<_>, _>>()` short-circuits cleanly on the first `Err`!', 'Only Strings', 'Requires macro'], ans: 1, exp: '`Result` implements `FromIterator` natively enabling concise fallible pipelines.' },
            { q: 'What constraint requires a trait NOT to return `Self` or have generic methods (`trait Bad { fn id<T>(&self); }`) if used as `dyn Trait`?', opts: ['Copy', 'Dyn compatibility (formerly Object Safety)', 'Send', 'Sized'], ans: 1, exp: 'Virtual dispatch tables require known fixed method signatures without generic instantiation at runtime.' }
          ]
        },
        {
          id: 'rust-smart-pointers',
          title: 'Smart Pointers (`Box<T>`, `Rc<T>`, `Arc<T>`, `RefCell<T>`, `Cow<str>`)',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['Recursive types with Box<T>', 'Rc<T> vs thread-safe Arc<T>', 'Interior mutability RefCell<T> runtime check', 'Clone-on-Write Cow<\'a, str>'],
          shortSummary: 'Build recursive AST trees with `Box<T>`, share immutable configs across threads using `Arc<T>`, and minimize copies with `Cow<str>`.',
          whyImportant: 'Defining `enum Node { Cons(i32, Node) }` has INFINITE size unless wrapped in **`Box<Node>`**, and `Rc<T>` fails compilation across threads forcing safe **`Arc<T>`**!',
          realWorldUse: 'Compiler AST nodes (`Box`), shared app state (`Arc<Config>`), and zero-copy regex sanitization (`Cow<str>`).',
          explanation: [
            'Pick the right pointer cleanly: **`Box<T>`** (single owner on heap, fixed pointer size for recursive trees), **`Rc<T>`** (single-thread multi-owner refcounting), **`Arc<T>`** (atomic thread-safe multi-owner refcounting), and **`Cow<str>`** (zero allocation when untouched, allocates only on edit!).',
            'Watch out: `RefCell<T>` moves borrow checks from compile-time to **runtime**—holding two `.borrow_mut()` calls simultaneously PANICS immediately!'
          ],
          howItWorks: 'Always break `Rc`/`Arc` parent-child cycles using `Weak<T>` pointers (`Rc::downgrade`) so reference counts reach 0 cleanly!',
          syntax: 'enum List { Cons(i32, Box<List>), Nil }\nlet shared = std::sync::Arc::new(42);',
          keyRules: ['Use `Arc::clone(&x)` explicitly rather than `x.clone()` so readers know a cheap atomic increment occurred, not a deep copy.', 'Never hold `RefCell::borrow_mut()` across nested calls on the same cell (panics at runtime).', 'Break parent/child reference cycles cleanly with `Weak<T>`.'],
          commonMistakes: ['Using `Rc<T>` inside `thread::spawn` (compiler blocks it because `Rc` is NOT `Send`/`Sync`—use `Arc<T>`!).', 'Overusing `Rc<RefCell<T>>` everywhere instead of simple flat indices/ownership cleanly.'],
          terminology: [
            { term: 'Arc<T> vs Rc<T>', definition: 'Atomic Reference Counting (`Arc`, safe across threads) vs single-threaded fast `Rc`.' },
            { term: 'Cow (Clone on Write)', definition: 'Smart enum (`Borrowed(&\'a str)` | `Owned(String)`) avoiding allocations unless mutation actually occurs.' }
          ],
          code: 'use std::sync::Arc;\nenum Tree { Leaf(i32), Node(Box<Tree>, Box<Tree>) }\nfn sum(t: &Tree) -> i32 {\n    match t {\n        Tree::Leaf(v) => *v,\n        Tree::Node(l, r) => sum(l) + sum(r),\n    }\n}\nfn main() {\n    let tr = Arc::new(Tree::Node(Box::new(Tree::Leaf(4)), Box::new(Tree::Leaf(6))));\n    println!("{}", sum(&tr));\n}',
          expectedOutput: '10',
          lineByLine: [{ line: 'Tree::Node(Box::new(...), Box::new(...))', explanation: 'Uses fixed-size `Box` indirection allowing recursive enum sizes at compile time.' }],
          exercise: {
            title: 'Zero-Copy Clone-on-Write (Cow<str>) Sanitizer',
            question: 'Write `clean_dash(s: &str) -> Cow<\'_, str>`: if `!s.contains(\'_\')` return `Cow::Borrowed(s)` (zero alloc!), else `Cow::Owned(s.replace(\'_\', "-"))`. Print both outputs and `.is_owned()` -> `"clean false / a-b true"`.',
            requirements: ['Use std::borrow::Cow avoiding allocation on clean input'],
            starterCode: 'use std::borrow::Cow;\nfn clean_dash(s: &str) -> Cow<\'_, str> {\n    // Borrow if no \'_\', else Owned replace\n    Cow::Borrowed(s)\n}\nfn main() {\n    let a = clean_dash("clean");\n    let b = clean_dash("a_b");\n    println!("{} {} / {} {}", a, matches!(a, Cow::Owned(_)), b, matches!(b, Cow::Owned(_)));\n}',
            hint: 'if !s.contains(\'_\') { Cow::Borrowed(s) } else { Cow::Owned(s.replace(\'_\', "-")) }',
            testCases: [{ input: '(none)', expectedOutput: 'clean false / a-b true' }],
            solutionCode: 'use std::borrow::Cow;\nfn clean_dash(s: &str) -> Cow<\'_, str> {\n    if !s.contains(\'_\') {\n        Cow::Borrowed(s)\n    } else {\n        Cow::Owned(s.replace(\'_\', "-"))\n    }\n}\nfn main() {\n    let a = clean_dash("clean");\n    let b = clean_dash("a_b");\n    println!("{} {} / {} {}", a, matches!(a, Cow::Owned(_)), b, matches!(b, Cow::Owned(_)));\n}',
            solutionExplanation: '`Cow` skips heap allocations completely along the common clean-input path.'
          },
          mcqs: [
            { q: 'Why does `enum Node { Val(i32, Node), Empty }` fail compilation without `Box<Node>`?', opts: ['No recursion in enums', 'Recursive direct containment requires infinite stack size—`Box<Node>` fixes indirection to 1 pointer width!', 'Needs Clone', 'Missing mut'], ans: 1, exp: '`Box<T>` breaks infinite recursive type size cleanly.' },
            { q: 'Why does Rust refuse to send `Rc<Vec<i32>>` across threads via `thread::spawn`?', opts: ['Rc is immutable', '`Rc` uses non-atomic reference counters (data race if bumped from two threads!)—use `Arc<Vec<i32>>`!', 'Box required', 'Vec not Copy'], ans: 1, exp: 'Thread-safety traits `Send` + `Sync` prevent `Rc` races at compile time.' },
            { q: 'What happens if two `.borrow_mut()` guards stay active simultaneously on the same `RefCell<T>`?', opts: ['Compile error', 'Runtime PANIC (`already borrowed: BorrowMutError`)!', 'Waits lock', 'Undefined behavior'], ans: 1, exp: '`RefCell` enforces Rust borrow rules dynamically at runtime.' },
            { q: 'How do you prevent cyclic `Rc<RefCell<Node>>` memory leaks cleanly?', opts: ['Explicit drop()', 'Store backward/parent links as `Weak<RefCell<Node>>` (`Rc::downgrade`) rather than strong `Rc` cycles!', 'Box everywhere', 'GC flush'], ans: 1, exp: '`Weak` does not increment strong refcount, breaking reference loops.' },
            { q: 'Why pair `Arc<Mutex<State>>` instead of `Arc<State>` when threads need to MUTATE shared state?', opts: ['Compile speed', '`Arc<T>` grants shared `&T` access only; interior `Mutex` provides safe cross-thread `&mut State` exclusivity!', 'Memory reduction', 'Avoids unwrap'], ans: 1, exp: '`Arc` handles shared ownership; `Mutex` handles synchronized mutation.' }
          ]
        },
        {
          id: 'rust-modules-files',
          title: 'Modules (`mod`, `pub(crate)`), Workspaces & Safe File/Path I/O',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['mod hierarchy & pub(crate)', 'lib.rs + main.rs clean split', 'std::fs::File, BufReader & Path', 'Cross-platform PathBuf'],
          shortSummary: 'Organize Rust crates cleanly across `lib.rs` and `mod` modules with `pub(crate)`, and read/write files safely using `Path` and buffered I/O.',
          whyImportant: 'Splitting core logic into `src/lib.rs` (imported cleanly by `src/main.rs` and `/tests/*.rs`!) enables seamless integration testing without duplicating modules!',
          realWorldUse: 'Multi-crate Cargo workspaces, buffered log ingestion (`BufReader`), and safe OS path handling (`PathBuf`).',
          explanation: [
            'Modern Rust organizes modules directly via `mod auth;` matching `src/auth.rs` + `src/auth/tokens.rs` (no legacy `mod.rs` boilerplate needed!). Expose internal crate helpers cleanly via `pub(crate)` rather than wide `pub`.',
            'When reading/writing disk files, use **`BufReader`/`BufWriter`** for streams and **`std::path::Path` / `PathBuf`** (`dir.join("cfg.toml")`) instead of naive string `/` concatenation!'
          ],
          howItWorks: 'Always call `writer.flush()?` (or check explicit flush errors) when ensuring buffered file writes hit OS storage safely.',
          syntax: 'use std::path::Path;\nlet p = Path::new("/etc").join("app.toml");',
          keyRules: ['Put testable domain logic inside `src/lib.rs` and keep `src/main.rs` thin.', 'Use `pub(crate)` for cross-module internal helpers hidden from public downstream crate consumers.', 'Validate untrusted path joins cleanly (reject `..` or absolute overrides on `Path::join`).'],
          commonMistakes: ['Passing user input `"/etc/passwd"` into `base_dir.join(user_input)`—WAIT: in Rust, `Path::join("/abs")` REPLACES `base_dir` completely!!', 'Repeating `mod` declarations manually across sibling files instead of hierarchical `use crate::...`.'],
          terminology: [{ term: 'Path::join Absolute Override Trap', definition: 'In Rust `Path::new("/var").join("/etc/passwd")` silently discards `"/var"` and returns `"/etc/passwd"`!' }],
          code: 'use std::path::Path;\nfn safe_subpath(file: &str) -> Option<String> {\n    if file.starts_with(\'/\') || file.contains("..") { return None; }\n    Some(Path::new("uploads").join(file).to_string_lossy().into_owned())\n}\nfn main() { println!("{:?} {:?}", safe_subpath("pic.png"), safe_subpath("/etc/shadow")); }',
          expectedOutput: 'Some("uploads/pic.png") None',
          lineByLine: [{ line: 'if file.starts_with(\'/\') || file.contains("..")', explanation: 'Blocks both directory traversal and Rust `Path::join` absolute override trap.' }],
          exercise: {
            title: 'Path Traversal & Absolute Override Guard',
            question: 'Write `join_safe(root: &str, child: &str) -> Result<String, &\'static str>` rejecting empty, leading `/`, leading `\\`, or `..` segments cleanly, returning `Ok(format!("{}/{}", root, child))` on `"data"` + `"log.txt"`.',
            requirements: ['Guard Path::join traps cleanly before constructing output'],
            starterCode: 'fn join_safe(root: &str, child: &str) -> Result<String, &\'static str> {\n    // Reject invalid child paths and format root/child\n    Err("todo")\n}\nfn main() { println!("{:?} {:?}", join_safe("data", "log.txt"), join_safe("data", "/etc/passwd")); }',
            hint: 'if child.is_empty() || child.starts_with(\'/\') || child.starts_with(\'\\\\\') || child.contains("..") { return Err("bad"); } Ok(format!("{}/{}", root, child))',
            testCases: [{ input: '(none)', expectedOutput: 'Ok("data/log.txt") Err("bad")' }],
            solutionCode: 'fn join_safe(root: &str, child: &str) -> Result<String, &\'static str> {\n    if child.is_empty() || child.starts_with(\'/\') || child.starts_with(\'\\\\\') || child.contains("..") {\n        return Err("bad");\n    }\n    Ok(format!("{}/{}", root, child))\n}\nfn main() { println!("{:?} {:?}", join_safe("data", "log.txt"), join_safe("data", "/etc/passwd")); }',
            solutionExplanation: 'Prevents `Path::join` from silently jumping to OS root when attacker sends a leading slash.'
          },
          mcqs: [
            { q: 'What surprising security bug happens when calling `Path::new("/srv/data").join("/etc/passwd")` in Rust?', opts: ['Appends "/srv/data/etc/passwd"', 'Because `/etc/passwd` is absolute, `Path::join` REPLACES `/srv/data` completely returning `"/etc/passwd"`!', 'Returns Err', 'Strips leading slash'], ans: 1, exp: 'Check `Path::new(input).components()` allowing ONLY `Component::Normal` before joining!' },
            { q: 'How do integration tests in `/tests/api_test.rs` import functions from your project cleanly?', opts: ['Import main.rs', 'Put core code inside `src/lib.rs` (since binaries in `main.rs` cannot be imported by `/tests`!) cleanly', 'Duplicate mod declarations', 'No integration tests allowed'], ans: 1, exp: 'Expose testable crate APIs via `src/lib.rs` and keep `src/main.rs` minimal.' },
            { q: 'What visibility qualifier shares a helper across modules inside YOUR crate ONLY while hiding it from external crates?', opts: ['pub', 'pub(crate)', 'pub(super)', 'private'], ans: 1, exp: '`pub(crate)` limits visibility cleanly to your current package.' },
            { q: 'Why wrap `File::open` in `std::io::BufReader::new(file)` before calling `.lines()`?', opts: ['Syntax error without it', 'Batches 8KB OS reads rather than triggering a syscall per character/line!', 'Auto-decompresses', 'Avoids UTF-8'], ans: 1, exp: 'Buffered readers avoid tiny unbuffered OS read calls.' },
            { q: 'What error happens if a non-UTF-8 binary path returns from `path.to_str()`?', opts: ['Panics', 'Returns `None` safely (or `.to_string_lossy()` substitutes replacement characters without panicking!)', 'Truncates', 'Converts ASCII'], ans: 1, exp: 'OS paths (`OsStr`) are not guaranteed UTF-8; use `Path` methods directly without converting to `&str` when possible.' }
          ]
        },
        {
          id: 'rust-operator-overloading',
          title: 'Operator Overloading (`std::ops::Add`), `Display` & `From`/`Into` Traits',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Implementing std::ops::Add / Eq', 'fmt::Display clean string printing', 'Implement From<A> for B (get Into free!)', 'Newtype safety pattern'],
          shortSummary: 'Implement clean standard conversions (`From` / `Into`), custom formatting (`Display`), and mathematical operators (`std::ops::Add`) idiomatically.',
          whyImportant: 'Implementing `From<A> for B` gives you `Into<B>` AND `?` error-conversion compatibility automatically—standard Rust ergonomics!',
          realWorldUse: 'Vector math crates (`glam`), error wrapping (`From`), and ergonomic API inputs (`impl Into<String>`).',
          explanation: [
            'Never implement `Into` directly—always implement **`From<Source> for Target`**, because the standard library provides a blanket `Into` implementation automatically for every `From`!',
            'Teach custom structs `v1 + v2` by implementing `std::ops::Add` (`type Output = Self;`), and implement `std::fmt::Display` to unlock BOTH `{}` printing AND `.to_string()` for free!'
          ],
          howItWorks: 'Implementing `Display` automatically supplies a blanket `ToString` implementation.',
          syntax: 'impl std::ops::Add for Vec2 { type Output = Self; fn add(self, o: Self) -> Self { ... } }',
          keyRules: ['Implement `From<A> for B` (never manual `Into`).', 'Implement `Display` rather than manual `.to_string()` methods so `{}` format strings AND `ToString` both work.', 'Only overload `+`/`-`/`*` where standard math semantics make intuitive sense (never abuse `+` for unrelated side effects).'],
          commonMistakes: ['Implementing `Display` AND manually writing an inherent `to_string()` method (triggers trait conflict/clippy warnings!).', 'Implementing `Into` directly instead of `From`.'],
          terminology: [{ term: 'Blanket Implementation', definition: 'Stdlib trait rule automatically supplying `Into` for every `From` and `ToString` for every `Display`.' }],
          code: 'use std::fmt;\nuse std::ops::Add;\n#[derive(Clone, Copy)]\nstruct Pt(i32, i32);\nimpl Add for Pt { type Output = Self; fn add(self, o: Self) -> Self { Pt(self.0 + o.0, self.1 + o.1) } }\nimpl fmt::Display for Pt { fn fmt(&self, f: &mut fmt::Formatter<\'_>) -> fmt::Result { write!(f, "({},{})", self.0, self.1) } }\nfn main() { println!("{}", Pt(2, 3) + Pt(4, 1)); }',
          expectedOutput: '(6,4)',
          lineByLine: [{ line: 'impl Add for Pt', explanation: 'Enables `+` operator cleanly returning summed value type `Pt`.' }],
          exercise: {
            title: 'From Conversion & Display Pair Formatter',
            question: 'Implement `From<(i32, i32)> for Span` and `fmt::Display` printing `"<lo>..<hi>"`, convert `let s: Span = (10, 25).into()`, and print `"10..25"`.',
            requirements: ['Implement From<(i32, i32)> so .into() works automatically'],
            starterCode: 'use std::fmt;\nstruct Span { lo: i32, hi: i32 }\n// Implement From<(i32, i32)> and fmt::Display for Span\nfn main() {\n    let s: Span = (10, 25).into();\n    println!("{}", s);\n}',
            hint: 'impl From<(i32, i32)> for Span { fn from((lo, hi): (i32, i32)) -> Self { Self { lo, hi } } }\nimpl fmt::Display for Span { fn fmt(&self, f: &mut fmt::Formatter<\'_>) -> fmt::Result { write!(f, "{}..{}", self.lo, self.hi) } }',
            testCases: [{ input: '(none)', expectedOutput: '10..25' }],
            solutionCode: 'use std::fmt;\nstruct Span { lo: i32, hi: i32 }\nimpl From<(i32, i32)> for Span {\n    fn from((lo, hi): (i32, i32)) -> Self { Self { lo, hi } }\n}\nimpl fmt::Display for Span {\n    fn fmt(&self, f: &mut fmt::Formatter<\'_>) -> fmt::Result { write!(f, "{}..{}", self.lo, self.hi) }\n}\nfn main() {\n    let s: Span = (10, 25).into();\n    println!("{}", s);\n}',
            solutionExplanation: '`From` provides `.into()` cleanly and `Display` enables `{}` formatting directly.'
          },
          mcqs: [
            { q: 'Why do Rust docs instruct: ALWAYS implement `From<A> for B`, rather than implementing `Into<B> for A`?', opts: ['Into is deprecated', 'Implementing `From` grants BOTH `B::from(a)` AND `a.into()` via stdlib’s blanket `Into` impl (plus `?` compatibility)!', 'Faster codegen', 'Only strings'], ans: 1, exp: '`From` implies `Into` automatically, never the reverse.' },
            { q: 'What extra trait does `impl std::fmt::Display for MyType` unlock automatically for free?', opts: ['Debug', 'ToString (`x.to_string()` works natively cleanly!)', 'Clone', 'PartialEq'], ans: 1, exp: '`impl<T: Display> ToString for T` comes built into `alloc`/`std`.' },
            { q: 'Why avoid `fn push(self, ...)` naming vs implementing `Deref` carelessly to fake C++-style OOP inheritance?', opts: ['No classes in Rust', '`Deref` is designed strictly for smart pointers (`Box`, `Arc`, `String`), NOT mimicking class inheritance!', 'Compile panic', 'Slows hash'], ans: 1, exp: 'Use composition or traits rather than `Deref` inheritance tricks.' },
            { q: 'Wait—can `impl Add<&Vec2> for &Vec2` overload `a + b` on REFERENCES too so non-`Copy` types aren’t consumed by `+`?', opts: ['No, owned only', 'Yes! Implementing `Add` on `&T` lets callers write `&a + &b` cleanly without moving `a` or `b`!', 'Needs unsafe', 'Macros only'], ans: 1, exp: 'BigInt/Matrix crates implement `Add` on both `T` and `&T`.' },
            { q: 'How does `impl Into<String>` parameter accept BOTH `"literal"` AND `owned_string` cleanly?', opts: ['Both convert to `String` via `.into()`, cloning `&str` only when borrowed!', 'Borrows zero copy', 'Fails on &str', 'Needs Cow'], ans: 0, exp: 'Use `impl Into<String>` when storing an owned `String`; use `&str` when only reading!' }
          ]
        },
        {
          id: 'rust-iterators-combinators',
          title: 'Advanced Iterators (`filter_map`, `flat_map`, `zip`, `partition`, `fold`)',
          chapterTitle: 'Chapter 3: Structs, Enums, Generics & Errors',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['filter_map Option unpacking', 'flat_map nested flattening', 'partition split Vecs in 1 pass', 'Custom Iterator impl'],
          shortSummary: 'Compose zero-allocation iterator pipelines with `filter_map`, `flat_map`, `zip`, `partition`, and `fold` matching C-loop efficiency.',
          whyImportant: '`filter_map` parses and drops failures in one fused loop, while `partition` splits matches and non-matches cleanly in a single pass!',
          realWorldUse: 'CSV batch cleaning (`filter_map`), splitting valid vs invalid records (`partition`), and custom stream generators.',
          explanation: [
            'Replace two-pass `.map(|s| s.parse()).filter(|r| r.is_ok()).map(|r| r.unwrap())` chains cleanly with **`.filter_map(|s| s.parse::<i32>().ok())`**!',
            'Use **`.partition(|&x| x >= 0)`** to split elements into `(positives, negatives)` in ONE single traversal, and implement `trait Iterator { type Item; fn next(&mut self) -> Option<Self::Item>; }` when creating lazy stateful generators.'
          ],
          howItWorks: 'Every iterator adapter consumes the inner iterator lazily on `.next()` without allocating intermediate buffers.',
          syntax: 'let (ok, bad): (Vec<i32>, Vec<i32>) = nums.into_iter().partition(|&x| x >= 0);',
          keyRules: ['Use `.filter_map()` over `.filter().map()` whenever parsing/mapping can return `Option`.', 'Use `.fold(init, |acc, x| ...)` for empty-safe reductions (unlike `.reduce()` which returns `Option`).', 'Write `.take(n)` before consuming any infinite custom `Iterator`.'],
          commonMistakes: ['Calling `[1, 2].iter()` expecting owned `i32` items (`iter()` yields `&i32`; `.copied()` or `.into_iter()` yields owned `i32`!).', 'Forgetting `.collect::<Vec<_>>()` type hint when collecting generic containers.'],
          terminology: [{ term: 'filter_map', definition: 'Single-pass iterator adapter filtering out `None` while unwrapping `Some(v)` cleanly.' }],
          code: 'fn main() {\n    let tokens = ["4", "err", "11", "-2"];\n    let (pos, neg): (Vec<i32>, Vec<i32>) = tokens\n        .iter()\n        .filter_map(|s| s.parse::<i32>().ok())\n        .partition(|&n| n > 0);\n    println!("{:?} {:?}", pos, neg);\n}',
          expectedOutput: '[4, 11] [-2]',
          lineByLine: [{ line: '.filter_map(|s| s.parse::<i32>().ok())', explanation: 'Parses cleanly dropping `"err"` without panicking.' }, { line: '.partition(|&n| n > 0)', explanation: 'Splits positive vs non-positive lists in one linear traversal.' }],
          exercise: {
            title: 'Zip & Fold Weighted Dot-Product Pipeline',
            question: 'Pair `weights = [2, 3, 5]` with `vals = [10, 4, 2]` via `.iter().zip()`, compute sum of products (`20 + 12 + 10 = 42`) cleanly with `.map(|(w, v)| w * v).sum::<i32>()`, and print `"42"`.',
            requirements: ['Use iter().zip() and .sum() cleanly with zero index subscripts'],
            starterCode: 'fn main() {\n    let w = [2, 3, 5];\n    let v = [10, 4, 2];\n    // Compute zip dot product and print\n    _ = (w, v);\n}',
            hint: 'let dot: i32 = w.iter().zip(v.iter()).map(|(a, b)| a * b).sum(); println!("{}", dot);',
            testCases: [{ input: '(none)', expectedOutput: '42' }],
            solutionCode: 'fn main() {\n    let w = [2, 3, 5];\n    let v = [10, 4, 2];\n    let dot: i32 = w.iter().zip(v.iter()).map(|(a, b)| a * b).sum();\n    println!("{}", dot);\n}',
            solutionExplanation: '`.zip()` pairs equal positions cleanly and terminates at the shorter array with zero bounds checks.'
          },
          mcqs: [
            { q: 'Which single adapter cleanly replaces `.map(|s| parse(s)).filter(|o| o.is_some()).map(|o| o.unwrap())`?', opts: ['flat_map', 'filter_map', 'partition', 'scan'], ans: 1, exp: '`filter_map` drops `None` and yields `T` directly from `Some(T)`.' },
            { q: 'How does `[10, 20].iter()` item type differ from `[10, 20].into_iter()`?', opts: ['Identical', '`.iter()` yields `&i32` borrows; `.into_iter()` (or `.iter().copied()`) yields owned `i32` values!', 'iter returns mut', 'into_iter panics'], ans: 1, exp: 'Remember `.iter()` = `&T`, `.iter_mut()` = `&mut T`, `.into_iter()` = `T`.' },
            { q: 'When arrays `a` (len 5) and `b` (len 3) are zipped via `a.iter().zip(b.iter())`, what happens?', opts: ['Panics on mismatch', 'Stops cleanly after 3 pairs (the shorter iterator length!)', 'Pads None', 'Wraps b'], ans: 1, exp: '`.zip()` always halts at the shorter sequence safely.' },
            { q: 'Which helper splits an iterator into `(matching_vec, non_matching_vec)` cleanly in ONE pass?', opts: ['split_at', 'partition', 'chunks', 'group_by'], ans: 1, exp: '`partition` routes items straight into two target collections cleanly.' },
            { q: 'What allows `Vec<Vec<i32>>` flattening in one clean iterator chain?', opts: ['map().flatten() or `.flat_map(|v| ...)`', 'merge()', 'concat_all()', 'zip()'], ans: 0, exp: '`flat_map` maps each element to an inner iterator and yields flattened items cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'rust-m4-advanced',
      title: 'Module 4: Concurrency, Async/Tokio, Databases, HTTP/JSON & Testing',
      description: 'Send/Sync & fearless concurrency (threads, channels, Arc<Mutex>), async/await & Tokio basics, SQLx parameterized DBs, Reqwest/Serde JSON APIs, cargo test/fuzz/Miri, and clean Rust best practices.',
      topics: [
        {
          id: 'rust-concurrency-threads',
          title: 'Fearless Concurrency (`thread::spawn`, `Send`/`Sync`, Channels & `Arc<Mutex>`)',
          chapterTitle: 'Chapter 4: Concurrency, Ecosystem & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['Data-race freedom via Send & Sync', 'mpsc::channel message passing', 'Arc<Mutex<T>> shared state', 'std::thread::scope (borrowed threads!)'],
          shortSummary: 'Eliminate data races statically via `Send`/`Sync`, spawn zero-lifetime borrowed threads with `thread::scope`, and coordinate via `mpsc` channels or `Arc<Mutex>`.',
          whyImportant: 'Rust makes data races **impossible in safe code**: forgetting synchronization around shared mutations literally refuses to compile!',
          realWorldUse: 'CPU-parallel pipelines (Rayon), worker queues (`mpsc`), and concurrent in-memory state (`Arc<Mutex>`).',
          explanation: [
            'Two auto-traits enforce thread safety: **`Send`** (safe to transfer ownership across threads) and **`Sync`** (safe to share `&T` across threads).',
            'Rust 1.63 added **`std::thread::scope`** letting spawned threads borrow local stack slices directly WITHOUT needing `Arc` or `\'static` because `.scope(...)` joins every thread automatically before returning!'
          ],
          howItWorks: 'Always drop `MutexGuard` ASAP (in tight blocks `{ let mut g = mu.lock().unwrap(); ... }`) and NEVER hold a std `MutexGuard` across `.await` points!',
          syntax: 'std::thread::scope(|s| { s.spawn(|| println!("{}", &local)); });',
          keyRules: ['Use `thread::scope` cleanly when threads borrow stack data within one function.', 'Use `mpsc` channels for streaming work and `Arc<Mutex<T>>` for short shared state locks.', 'Keep Mutex locks tiny and drop guards before blocking I/O or `.await`!'],
          commonMistakes: ['Holding an unlocked/poisoned guard across long work or locking two mutexes in opposite orders (`A -> B` vs `B -> A` deadlock!).', 'Trying `thread::spawn` borrowing locals directly without `thread::scope` or `move` + `Arc`.'],
          terminology: [
            { term: 'Send & Sync', definition: 'Compiler auto-traits proving cross-thread ownership moves (`Send`) and shared borrows (`Sync`) are race-free.' },
            { term: 'std::thread::scope', definition: 'Rust 1.63 scoped threading ensuring child threads join cleanly before stack locals go out of scope.' }
          ],
          code: 'use std::sync::{Arc, Mutex};\nuse std::thread;\nfn main() {\n    let counter = Arc::new(Mutex::new(0));\n    let handles: Vec<_> = (0..4).map(|_| {\n        let c = Arc::clone(&counter);\n        thread::spawn(move || { *c.lock().unwrap() += 1; })\n    }).collect();\n    for h in handles { h.join().unwrap(); }\n    println!("{}", *counter.lock().unwrap());\n}',
          expectedOutput: '4',
          lineByLine: [{ line: 'let c = Arc::clone(&counter);', explanation: 'Increments atomic refcount cleanly per spawned worker thread.' }],
          exercise: {
            title: 'Scoped Stack-Borrowing Parallel Thread Sum',
            question: 'Use `std::thread::scope` to sum first half `[1, 2]` and second half `[3, 4]` on two scoped threads via `let (a, b) = nums.split_at(2);`, join handles inside scope, and print `"10"`.',
            requirements: ['Use std::thread::scope without Arc or cloning'],
            starterCode: 'use std::thread;\nfn main() {\n    let nums = [1, 2, 3, 4];\n    let (a, b) = nums.split_at(2);\n    // Use thread::scope to sum a and b concurrently and print total\n    _ = (a, b);\n}',
            hint: 'let total = thread::scope(|s| { let h1 = s.spawn(|| a.iter().sum::<i32>()); let h2 = s.spawn(|| b.iter().sum::<i32>()); h1.join().unwrap() + h2.join().unwrap() });',
            testCases: [{ input: '(none)', expectedOutput: '10' }],
            solutionCode: 'use std::thread;\nfn main() {\n    let nums = [1, 2, 3, 4];\n    let (a, b) = nums.split_at(2);\n    let total = thread::scope(|s| {\n        let h1 = s.spawn(|| a.iter().sum::<i32>());\n        let h2 = s.spawn(|| b.iter().sum::<i32>());\n        h1.join().unwrap() + h2.join().unwrap()\n    });\n    println!("{}", total);\n}',
            solutionExplanation: '`thread::scope` safely borrows stack slices `a` and `b` directly across threads.'
          },
          mcqs: [
            { q: 'Why does `std::thread::scope` eliminate needing `Arc` when threads only borrow read-only slices for one call?', opts: ['Uses unsafe', 'Compiler guarantees every scoped thread joins cleanly BEFORE `thread::scope` exits and drops local stack frames!', 'Copies slices', 'Runs single-threaded'], ans: 1, exp: 'Scoped join bounds guarantee references never dangle.' },
            { q: 'Why can `std::sync::Mutex` still DEADLOCK in safe Rust?', opts: ['No deadlock possible in Rust', 'Borrow checker stops data races, NOT logic deadlocks from inconsistent lock ordering or re-locking in the same thread!', 'Fails compile', 'Only Rc'], ans: 1, exp: 'Acquire multiple locks strictly in one consistent global order and keep critical sections tiny!' },
            { q: 'What happens if you try sending a raw `std::rc::Rc<i32>` across `thread::spawn`?', opts: ['Succeeds with atomic copy', 'Compile error: `Rc<i32> cannot be sent between threads safely` (`!Send`)', 'Runtime panic', 'Leak only'], ans: 1, exp: '`!Send` rejects non-atomic refcounting at compile time.' },
            { q: 'Which parallel iterator crate converts `.iter()` into automatic multi-core work-stealing with `.par_iter()`?', opts: ['serde', 'rayon', 'tokio', 'clippy'], ans: 1, exp: '`rayon` makes CPU-bound data parallelism trivial cleanly.' },
            { q: 'What signals channel closure in `std::sync::mpsc::channel()` when iterating `for msg in rx`?', opts: ['rx.close()', 'Dropping all `Sender` (`tx`) clones automatically closes the channel cleanly!', 'Panic', 'tx.send(None)'], ans: 1, exp: 'Once all senders drop, `rx.recv()` returns `Err` ending `for msg in rx`.' }
          ]
        },
        {
          id: 'rust-async-tokio',
          title: 'Async Rust (`async`/`await`, `Future`, Tokio & Select Cancellation)',
          chapterTitle: 'Chapter 4: Concurrency, Ecosystem & Testing',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Zero-cost lazy Future polling', 'Tokio #[tokio::main] & join! / select!', 'Blocking task pitfall spawn_blocking!', 'Never hold std::Mutex across .await'],
          shortSummary: 'Run massive I/O concurrency safely on Tokio using non-blocking `.await`, `join!`, `select!`, and `spawn_blocking` for CPU/sync code.',
          whyImportant: 'Calling `std::thread::sleep` or heavy synchronous CPU loops inside an `async fn` STARVES Tokio’s executor threads for ALL concurrent requests!',
          realWorldUse: 'High-throughput Axum/Actix-web REST/gRPC backends, WebSocket gateways, and concurrent crawlers.',
          explanation: [
            'Unlike JS Promises (eager on creation), Rust `Future`s are **lazy** state machines doing zero work until polled via `.await` or `tokio::spawn`.',
            'Golden async rules: (1) NEVER call blocking `std::thread::sleep`/`std::fs` in async tasks—use `tokio::time::sleep` or `tokio::task::spawn_blocking`, and (2) NEVER hold a `std::sync::MutexGuard` across `.await` (`Send` check flags it!).'
          ],
          howItWorks: 'Tokio schedules lightweight async tasks cleanly across a fixed pool of worker threads.',
          syntax: '// Join concurrently without sequential waits:\n// let (u, o) = tokio::join!(fetch_user(), fetch_orders());',
          keyRules: ['Keep `std::sync::MutexGuard` scopes tight and drop BEFORE any `.await`!', 'Offload heavy CPU hashing/image compression or sync FFI libraries via `tokio::task::spawn_blocking`.', 'Use `tokio::join!` for concurrent independent futures rather than sequential `a().await; b().await;`.'],
          commonMistakes: ['Calling `std::thread::sleep(Duration::from_secs(1))` inside async Tokio route handlers stalling every connection!', 'Ignoring cancellation safety when racing futures inside `tokio::select!`.'],
          terminology: [
            { term: 'Executor Starvation', definition: 'Blocking an async worker thread synchronously so hundreds of ready tasks cannot be polled.' },
            { term: 'Lazy Future', definition: 'Rust state machine executing nothing until awaited or spawned onto a runtime.' }
          ],
          code: 'fn select_scheduler(is_cpu_heavy: bool) -> &\'static str {\n    if is_cpu_heavy { "tokio::task::spawn_blocking / rayon" } else { "async_await_tokio" }\n}\nfn main() { println!("{} | {}", select_scheduler(false), select_scheduler(true)); }',
          expectedOutput: 'async_await_tokio | tokio::task::spawn_blocking / rayon',
          lineByLine: [{ line: 'if is_cpu_heavy', explanation: 'Documents clean split between async non-blocking I/O and CPU offload pools.' }],
          exercise: {
            title: 'Async Task Strategy Classifier',
            question: 'Write `async_rule(kind: &str) -> &\'static str`: `"sleep"` -> `"tokio::time::sleep"`, `"cpu"` -> `"spawn_blocking"`, `"parallel"` -> `"tokio::join!"`. Print all 3 joined cleanly with `" | "`.',
            requirements: ['Map standard Tokio patterns cleanly using exhaustive/guarded match'],
            starterCode: 'fn async_rule(kind: &str) -> &\'static str {\n    // Return tokio::time::sleep, spawn_blocking, or tokio::join!\n    ""\n}\nfn main() {\n    println!("{} | {} | {}", async_rule("sleep"), async_rule("cpu"), async_rule("parallel"));\n}',
            hint: 'match kind { "sleep" => "tokio::time::sleep", "cpu" => "spawn_blocking", _ => "tokio::join!" }',
            testCases: [{ input: '(none)', expectedOutput: 'tokio::time::sleep | spawn_blocking | tokio::join!' }],
            solutionCode: 'fn async_rule(kind: &str) -> &\'static str {\n    match kind {\n        "sleep" => "tokio::time::sleep",\n        "cpu" => "spawn_blocking",\n        _ => "tokio::join!",\n    }\n}\nfn main() {\n    println!("{} | {} | {}", async_rule("sleep"), async_rule("cpu"), async_rule("parallel"));\n}',
            solutionExplanation: 'Distinguishes async timers, blocking offloads, and concurrent join cleanly.'
          },
          mcqs: [
            { q: 'What happens if `let fut = send_email();` runs in Rust WITHOUT `.await` or `tokio::spawn(fut)`?', opts: ['Email sends in background', 'ZERO code executes—Rust `Future`s are lazy and emit a `must_use` warning unless awaited/spawned!', 'Panics', 'Blocks main'], ans: 1, exp: 'Futures do nothing until polled by an executor.' },
            { q: 'Why MUST you NEVER call `std::thread::sleep(secs)` inside a Tokio `async fn`?', opts: ['Compile error', 'Pauses the ENTIRE OS worker thread blocking dozens of other concurrent async tasks on that thread!', 'Drops memory', 'Fails Send'], ans: 1, exp: 'Use `tokio::time::sleep` (yields back cleanly to executor).' },
            { q: 'What happens if you keep a `std::sync::MutexGuard` alive across an `.await` inside a `tokio::spawn` task?', opts: ['Works silently', 'Compile error (`MutexGuard is not Send`) protecting you from single-thread deadlock across executor threads!', 'Auto-unlocks cleanly', 'Runs faster'], ans: 1, exp: 'Drop `std::sync::MutexGuard` before `.await` or use `tokio::sync::Mutex` only when locking across I/O!' },
            { q: 'How do you run `fetch_a().await` and `fetch_b().await` simultaneously cleanly in Rust async?', opts: ['Call a().await; b().await;', 'tokio::join!(fetch_a(), fetch_b())', 'thread::spawn(fetch_a)', 'Vec::collect'], ans: 1, exp: '`tokio::join!` drives multiple futures concurrently in the same task.' },
            { q: 'Why use `tokio::task::spawn_blocking` for bcrypt password hashing inside an Axum web server?', opts: ['Async syntax sugar', 'Moves CPU-heavy ~100ms work onto Tokio’s dedicated blocking pool so HTTP I/O workers stay responsive!', 'Saves RAM', 'Encrypts TLS'], ans: 1, exp: 'Keep async runtime threads free strictly for fast non-blocking I/O polling.' }
          ]
        },
        {
          id: 'rust-serde-http-db',
          title: 'Serde JSON, Reqwest HTTP Clients & Parameterized SQL (`sqlx`)',
          chapterTitle: 'Chapter 4: Concurrency, Ecosystem & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['serde Serialize / Deserialize macros', 'reqwest timeout & error_for_status()', 'sqlx compile-time checked SQL queries', 'Parameterized SQL safety'],
          shortSummary: 'Deserialize validated typed JSON cleanly via `serde`, enforce HTTP error/timeout checks with `reqwest`, and run SQL-injection-free queries with `sqlx`.',
          whyImportant: '`sqlx::query!` validates SQL table/column types against a real DB schema AT COMPILE TIME, and `reqwest` needs `.error_for_status()` just like JS `fetch`!',
          realWorldUse: 'Axum + SQLx Postgres backends, typed REST microservices, and CLI JSON parsers.',
          explanation: [
            '`#[derive(Serialize, Deserialize)]` on `serde` turns typed Rust structs/enums seamlessly into JSON with zero reflection overhead—rejecting missing/wrong-type fields cleanly with informative errors!',
            'Like Go `http.Client` and JS `fetch`, **`reqwest`** resolves 404/500 responses unless `.error_for_status()?` is called, AND configure a client timeout (`Client::builder().timeout(...)`).'
          ],
          howItWorks: 'Always reuse ONE `reqwest::Client` (pools keep-alive TLS sockets!) and ONE `sqlx::PgPool` across app requests.',
          syntax: '// Reuse reqwest::Client + check error_for_status() + use sqlx bind($1)',
          keyRules: ['Reuse ONE `reqwest::Client` across requests (never construct `Client::new()` inside loops).', 'Call `.error_for_status()?` on HTTP responses before decoding `.json::<Dto>().await?`.', 'Bind user values via `.bind(val)` / `sqlx::query!`—never `format!` inputs into SQL!'],
          commonMistakes: ['Calling `reqwest::get(url)` repeatedly in loops (re-creates TLS pool every call with zero timeout!).', 'Formatting `format!("SELECT * FROM u WHERE name = \'{}\'", name)` enabling SQL injection!'],
          terminology: [
            { term: 'serde Derive', definition: 'Zero-overhead compile-time serialization/deserialization trait codegen (`serde_json`).' },
            { term: 'sqlx Compile-Time SQL Check', definition: 'Verifies SQL query syntax and column types against Postgres/SQLite schema during `cargo check`.' }
          ],
          code: 'fn build_bound_sql(filter_active: bool) -> &\'static str {\n    if filter_active {\n        "SELECT id, email FROM users WHERE active = $1"\n    } else {\n        "SELECT id, email FROM users"\n    }\n}\nfn main() { println!("{}", build_bound_sql(true)); }',
          expectedOutput: 'SELECT id, email FROM users WHERE active = $1',
          lineByLine: [{ line: 'WHERE active = $1', explanation: 'Uses explicit parameterized placeholder `$1` separating data from SQL grammar.' }],
          exercise: {
            title: 'Parameterized Query & DTO Rule Validator',
            question: 'Write `check_http_status(code: u16) -> Result<&\'static str, String>` returning `Ok("JSON_READY")` for `200..=299` else `Err(format!("HTTP_{}", code))` (mirroring `error_for_status()`). Print calls for `201` and `404`.',
            requirements: ['Check 200..=299 status range explicitly before decoding body'],
            starterCode: 'fn check_http_status(code: u16) -> Result<&\'static str, String> {\n    // Return Ok("JSON_READY") for 200..=299 else Err HTTP_<code>\n    Err("todo".to_string())\n}\nfn main() { println!("{:?} {:?}", check_http_status(201), check_http_status(404)); }',
            hint: 'if (200..=299).contains(&code) { Ok("JSON_READY") } else { Err(format!("HTTP_{}", code)) }',
            testCases: [{ input: '(none)', expectedOutput: 'Ok("JSON_READY") Err("HTTP_404")' }],
            solutionCode: 'fn check_http_status(code: u16) -> Result<&\'static str, String> {\n    if (200..=299).contains(&code) {\n        Ok("JSON_READY")\n    } else {\n        Err(format!("HTTP_{}", code))\n    }\n}\nfn main() { println!("{:?} {:?}", check_http_status(201), check_http_status(404)); }',
            solutionExplanation: 'Range check `(200..=299).contains(&code)` prevents attempting JSON decode on HTML error responses.'
          },
          mcqs: [
            { q: 'Why does `serde_json::from_str::<Config>(raw)` protect against missing fields vs loose dynamic JSON?', opts: ['Faster disk read', 'Fails cleanly with a descriptive field-level `Err` whenever a required field is absent or mistyped!', 'Ignores syntax errors', 'Auto-retries'], ans: 1, exp: '`serde` enforces schema invariants strictly on decode.' },
            { q: 'Why share ONE `reqwest::Client` in `AppState` rather than calling `reqwest::get(url)` in each handler?', opts: ['Fewer imports', '`Client` maintains connection pooling and TLS session reuse PLUS configurable global timeouts!', 'Required by serde', 'Avoids async'], ans: 1, exp: 'Reuse one configured `reqwest::Client` across the app lifetime.' },
            { q: 'What `serde` attribute silently ignores mismatched/unknown extra JSON fields cleanly OR rejects them strictly?', opts: ['#[serde(strict)]', '`#[serde(deny_unknown_fields)]` rejects unexpected attacker fields strictly!', '#[serde(flatten)]', '#[serde(skip)]'], ans: 1, exp: 'Default accepts extra fields; `deny_unknown_fields` makes JSON contracts strict.' },
            { q: 'How does `sqlx::query!("SELECT id FROM users WHERE email = $1", email)` differ from string `format!`?', opts: ['No difference', 'Uses database bind parameters preventing SQL injection AND checks column types at compile time!', 'Runs faster locally only', 'Skips transactions'], ans: 1, exp: 'Never interpolate variables directly into SQL query text.' },
            { q: 'What happens in `serde_json` if a struct field is `port: u16` with `#[serde(default = "default_port")]`?', opts: ['Always uses 0', 'Calls `default_port()` cleanly whenever `"port"` is omitted from incoming JSON!', 'Compile error', 'Requires Option'], ans: 1, exp: '`serde(default = "...")` makes optional config schemas crisp and non-nullable.' }
          ]
        },
        {
          id: 'rust-dates-regex',
          title: 'Time (`std::time`, `chrono`/`jiff`) & Safe Linear-Time `regex` Crate',
          chapterTitle: 'Chapter 4: Concurrency, Ecosystem & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['SystemTime vs monotonic Instant', 'Duration::from_millis explicit constructors', 'OnceLock compiled Regex caching', 'ReDoS-free linear-time regex crate'],
          shortSummary: 'Benchmark reliably using monotonic `Instant`, construct explicit `Duration`s cleanly, and cache `Regex` inside `std::sync::OnceLock`.',
          whyImportant: 'Notice `SystemTime::now()` can jump backward on NTP sync (`duration_since` returns `Result`!), whereas `Instant::now()` is strictly monotonic for timing elapsed work!',
          realWorldUse: 'Request latency metrics (`Instant::elapsed()`), regex log extractors (`OnceLock<Regex>`), and timeouts.',
          explanation: [
            'Use **`std::time::Instant`** for elapsed durations/timeouts (never jumps backward!) and **`std::time::SystemTime`** (or `chrono` / `jiff` / `time` crates) only for calendar wall-clock timestamps.',
            'Like Go, Rust’s `regex` crate implements finite automata guaranteeing **linear `O(n)` time immune to ReDoS**, and caches cleanly inside `std::sync::OnceLock` (Rust 1.70+) instead of third-party `lazy_static`!'
          ],
          howItWorks: '`OnceLock::get_or_init(|| ...)` initializes static values thread-safely once without external crates.',
          syntax: 'use std::time::{Duration, Instant};\nlet start = Instant::now();\nlet timeout = Duration::from_secs(5);',
          keyRules: ['Use `Instant` (monotonic) for elapsed measurements and deadlines—NOT `SystemTime`!', 'Use standard `OnceLock` (1.70+) to cache heavy static objects like `Regex::new(...)` once.', 'Use explicit `Duration::from_millis(250)` / `Duration::from_secs(5)` constructors.'],
          commonMistakes: ['Calling `Regex::new(pat)` inside a loop over 10,000 log lines.', 'Using `SystemTime::now()` to benchmark elapsed latencies instead of `Instant::now()`.'],
          terminology: [{ term: 'Instant vs SystemTime', definition: 'Monotonic steady clock for intervals vs OS wall clock subject to NTP adjustments.' }],
          code: 'use std::time::Duration;\nfn main() {\n    let d = Duration::from_millis(1500);\n    println!("ms={} secs={:.1}", d.as_millis(), d.as_secs_f64());\n}',
          expectedOutput: 'ms=1500 secs=1.5',
          lineByLine: [{ line: 'Duration::from_millis(1500)', explanation: 'Creates explicit 1.5s unit-safe duration cleanly.' }],
          exercise: {
            title: 'Duration Formatter & Monotonic Elapsed Delta',
            question: 'Compute `Duration::from_secs(2) + Duration::from_millis(500)` and check `.as_millis()` -> print `"2500ms"`.',
            requirements: ['Add explicit unit Duration values safely'],
            starterCode: 'use std::time::Duration;\nfn main() {\n    // Add 2s + 500ms and print <total>ms\n}',
            hint: 'let d = Duration::from_secs(2) + Duration::from_millis(500); println!("{}ms", d.as_millis());',
            testCases: [{ input: '(none)', expectedOutput: '2500ms' }],
            solutionCode: 'use std::time::Duration;\nfn main() {\n    let d = Duration::from_secs(2) + Duration::from_millis(500);\n    println!("{}ms", d.as_millis());\n}',
            solutionExplanation: 'Rust `Duration` overloads `+` cleanly preventing millisecond vs second unit mixups.'
          },
          mcqs: [
            { q: 'Why does measuring elapsed latency with `SystemTime::now()` return a `Result` on `.duration_since(earlier)`?', opts: ['No clocks in std', 'OS wall clocks can jump BACKWARD (NTP sync/DST adjustments)—always use monotonic `Instant::now()` for timings!', 'Requires unsafe', 'Precision loss'], ans: 1, exp: '`Instant` guarantees non-decreasing monotonic elapsed times.' },
            { q: 'Which standard library container (Rust 1.70+) replaces `lazy_static!` for caching a compiled `Regex` cleanly?', opts: ['std::cell::RefCell', 'std::sync::OnceLock (or `LazyLock` in Rust 1.80!)', 'std::rc::Rc', 'const Regex'], ans: 1, exp: '`OnceLock` / `LazyLock` eliminate external singleton crates cleanly.' },
            { q: 'Does Rust’s official `regex` crate support exponential-backtracking ReDoS vulnerabilities cleanly?', opts: ['Yes, freezes CPU on (a+)+', 'No—Rust `regex` uses finite-automata NFA matching strictly linear in input length (O(n))!', 'Limits to 10 chars', 'Requires timeout'], ans: 1, exp: 'Finite automata guarantee worst-case O(n) execution.' },
            { q: 'What happens if `Duration::from_secs(1).checked_sub(Duration::from_secs(5))` executes?', opts: ['Panics', 'Returns `None` cleanly instead of underflowing unsigned seconds (`Duration` cannot be negative!)', 'Returns -4', 'Clamps to 0'], ans: 1, exp: '`std::time::Duration` is unsigned—use `.checked_sub` or `.saturating_sub`!' },
            { q: 'Which modern date/timezone ecosystem crates handle IANA timezones & ISO-8601 cleanly in Rust?', opts: ['std::date', 'jiff / chrono / time', 'libc::time only', 'serde_date'], ans: 1, exp: 'Keep `std::time` for intervals/timestamps and `jiff`/`chrono`/`time` for calendars & zones.' }
          ]
        },
        {
          id: 'rust-traits-testing',
          title: 'Unit Testing (`cargo test`), Miri/Clippy, Benchmarks & Clean Idioms',
          chapterTitle: 'Chapter 4: Concurrency, Ecosystem & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['#[test] & #[should_panic]', 'assert_eq! rich failure diffs', 'Result tests (`fn test_ok() -> Result<(), E>`)', 'Clean idiomatic Rust checklist'],
          shortSummary: 'Verify invariants with `#[test]`, `#[should_panic(expected = "...")]`, `Result`-returning tests, Clippy, and idiomatic clean Rust rules.',
          whyImportant: 'Writing `fn parses() -> Result<(), Box<dyn Error>>` inside `#[test]` lets tests use `?` cleanly without littered `.unwrap()` noise!',
          realWorldUse: 'CI `cargo test --workspace`, property-based testing (`proptest`), and `cargo-miri` UB verification on `unsafe` blocks.',
          explanation: [
            'Rust builds unit tests directly alongside modules via `#[cfg(test)] mod tests { use super::*; #[test] fn ... {} }`, giving tests access to internal helpers while excluding test code completely from release builds.',
            'When asserting expected panics, always specify `#[should_panic(expected = "specific msg")]` so unrelated panics never falsely pass the test!'
          ],
          howItWorks: 'Integration tests inside `tests/*.rs` compile as separate external crates testing solely public crate APIs.',
          syntax: '#[cfg(test)]\nmod tests {\n    #[test] fn checks() { assert_eq!(2 + 2, 4); }\n}',
          keyRules: ['Add `expected = "..."` to `#[should_panic]` so only the intended panic passes.', 'Keep `cargo clippy --all-targets -- -D warnings` green cleanly.', 'Keep public crate APIs minimal, well-documented (`///`), and `.unwrap()`-free.'],
          commonMistakes: ['Writing bare `#[should_panic]` without `expected =` (passes even on an accidental wrong panic!).', 'Using `.clone()` reflexively everywhere instead of thinking about `&str` / `&[T]` borrows cleanly.'],
          terminology: [{ term: '#[cfg(test)]', definition: 'Conditional compilation attribute excluding test modules cleanly from non-test production builds.' }],
          code: 'fn clamp_score(n: i32) -> i32 { n.clamp(0, 100) }\nfn main() {\n    assert_eq!(clamp_score(-5), 0);\n    assert_eq!(clamp_score(120), 100);\n    println!("passed clamp checks: {}", clamp_score(88));\n}',
          expectedOutput: 'passed clamp checks: 88',
          lineByLine: [{ line: 'n.clamp(0, 100)', explanation: 'Built-in `Ord::clamp` method cleanly enforces bounds in one call.' }],
          exercise: {
            title: 'Assertion & Built-In Clamp Verification',
            question: 'Write `normalize_pct(p: i32) -> i32` using `p.clamp(0, 100)`, assert `-10 -> 0` and `150 -> 100` via `assert_eq!`, and print `normalize_pct(72)` (`"OK:72"`).',
            requirements: ['Use standard .clamp(0, 100) and assert_eq!'],
            starterCode: 'fn normalize_pct(p: i32) -> i32 {\n    // Use p.clamp(0, 100)\n    p\n}\nfn main() {\n    assert_eq!(normalize_pct(-10), 0);\n    assert_eq!(normalize_pct(150), 100);\n    println!("OK:{}", normalize_pct(72));\n}',
            hint: 'p.clamp(0, 100)',
            testCases: [{ input: '(none)', expectedOutput: 'OK:72' }],
            solutionCode: 'fn normalize_pct(p: i32) -> i32 {\n    p.clamp(0, 100)\n}\nfn main() {\n    assert_eq!(normalize_pct(-10), 0);\n    assert_eq!(normalize_pct(150), 100);\n    println!("OK:{}", normalize_pct(72));\n}',
            solutionExplanation: 'Standard library `.clamp()` removes error-prone nested `min(max(...))` boilerplate cleanly.'
          },
          mcqs: [
            { q: 'Why ALWAYS pass `expected = "..."` inside `#[should_panic(expected = "...")]`?', opts: ['Required syntax', 'Without `expected`, ANY panic (like an unexpected index-out-of-bounds bug earlier in setup!) falsely passes the test!', 'Faster run', 'Prints diff'], ans: 1, exp: 'Always match the specific panic substring.' },
            { q: 'What allows unit tests inside `src/lib.rs` to test non-`pub` private helper functions?', opts: ['unsafe flag', 'Placing `#[cfg(test)] mod tests { use super::*; ... }` as a child module inside the same file!', 'pub(test)', 'Feature flag'], ans: 1, exp: 'Child modules in Rust can inspect private items of their parent module cleanly.' },
            { q: 'Which tool interprets `unsafe` Rust code checking strictly for Undefined Behavior, stacked borrows, and leaks?', opts: ['rustfmt', 'Miri (`cargo +nightly miri test`)', 'cargo check', 'tarpaulin'], ans: 1, exp: 'Miri catches subtle UB inside unsafe/FFI code reliably.' },
            { q: 'Can `#[test] fn load() -> Result<(), std::io::Error>` use `?` inside test bodies?', opts: ['No, only returns ()', 'Yes! Failing `Err` automatically fails the test cleanly while printing the error!', 'Only nightly', 'Slows cargo test'], ans: 1, exp: 'Returning `Result` keeps test setup free from `.unwrap()` clutter.' },
            { q: 'Which Cargo flag runs ignored long integration tests marked `#[ignore]`?', opts: ['--all', '-- --ignored (or `-- --include-ignored`)', '--force', '--full'], ans: 1, exp: 'Double dash passes flags straight to the test harness binary.' }
          ]
        },
        {
          id: 'rust-cli-env-args',
          title: 'CLI Arguments (`std::env::args`), `clap` Patterns & Environment Config',
          chapterTitle: 'Chapter 4: Concurrency, Ecosystem & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['std::env::args vs args_os', 'clap derive Parser ergonomics', 'std::env::var safe reads', 'Clean non-zero exit codes'],
          shortSummary: 'Build fast native CLI tools reading OS env vars safely (`env::var`), parsing flags cleanly (`clap`), and exiting via `ExitCode`.',
          whyImportant: 'Notice `std::env::args()` PANICS if non-UTF-8 file paths arrive from OS arguments—use `args_os()` or `clap` which handles OS strings safely!',
          realWorldUse: 'Fast developer CLIs (`ripgrep`, `bat`, `fd`, `uv`) and DevOps utilities.',
          explanation: [
            'Skip the first program-path entry in `std::env::args().skip(1)`, or reach for **`clap`** (`#[derive(Parser)]`) for production subcommands, typed flags, and `--help` output.',
            'Return `std::process::ExitCode` cleanly from `main()` instead of calling `std::process::exit(1)` mid-function (calling `process::exit` SKIPS running destructors `Drop` on open files/buffers!!).'
          ],
          howItWorks: '`env::var("PORT")` returns `Result<String, VarError>` cleanly without crashing if unset.',
          syntax: 'let port: u16 = std::env::var("PORT").ok().and_then(|s| s.parse().ok()).unwrap_or(8080);',
          keyRules: ['Avoid `std::process::exit()` inside library/helper code—it skips `Drop` destructors and `BufWriter` flushes!', 'Use `args_os()` or `clap` if arbitrary OS filenames might not be strict UTF-8.', 'Default missing env configs cleanly or fail fast at boot before accepting traffic.'],
          commonMistakes: ['Calling `std::process::exit(1)` before flushing `BufWriter`/temp-file RAII guards (`ExitCode::FAILURE` returned from `main()` drops everything cleanly!).'],
          terminology: [{ term: 'process::exit vs ExitCode', definition: '`ExitCode` returns cleanly from `main()` running all `Drop` destructors, unlike `exit()` which terminates immediately.' }],
          code: 'fn parse_cli_port(args: &[&str]) -> u16 {\n    args.windows(2)\n        .find(|w| w[0] == "--port")\n        .and_then(|w| w[1].parse::<u16>().ok())\n        .unwrap_or(8080)\n}\nfn main() { println!("{} {}", parse_cli_port(&["app", "--port", "9090"]), parse_cli_port(&["app"])); }',
          expectedOutput: '9090 8080',
          lineByLine: [{ line: '.windows(2).find(|w| w[0] == "--port")', explanation: 'Matches flag + value pair cleanly without out-of-bounds panics.' }],
          exercise: {
            title: 'Env Override & Safe Flag Extractor',
            question: 'Write `resolve_workers(env_val: Option<&str>) -> u32` parsing positive `1..=64` cleanly (else `4`), and print calls for `Some("16")` and `Some("0")` -> `"16 4"`.',
            requirements: ['Clamp or validate positive bounds cleanly with fallback'],
            starterCode: 'fn resolve_workers(env_val: Option<&str>) -> u32 {\n    // Parse u32 in 1..=64 else 4\n    4\n}\nfn main() { println!("{} {}", resolve_workers(Some("16")), resolve_workers(Some("0"))); }',
            hint: 'env_val.and_then(|s| s.trim().parse::<u32>().ok()).filter(|&n| (1..=64).contains(&n)).unwrap_or(4)',
            testCases: [{ input: '(none)', expectedOutput: '16 4' }],
            solutionCode: 'fn resolve_workers(env_val: Option<&str>) -> u32 {\n    env_val\n        .and_then(|s| s.trim().parse::<u32>().ok())\n        .filter(|&n| (1..=64).contains(&n))\n        .unwrap_or(4)\n}\nfn main() { println!("{} {}", resolve_workers(Some("16")), resolve_workers(Some("0"))); }',
            solutionExplanation: 'Clean Option pipeline validates syntax and domain range without any unwrap risk.'
          },
          mcqs: [
            { q: 'Why does returning `ExitCode::FAILURE` from `main()` beat calling `std::process::exit(1)` inside helpers?', opts: ['Shorter code', '`process::exit` halts immediately WITHOUT running `Drop` destructors (leaving buffered files un-flushed or temp files orphaned)!', 'Faster compile', 'Async rule'], ans: 1, exp: 'Bubble `Result` / `ExitCode` back to `main` so RAII cleanups run normally.' },
            { q: 'What edge case panics inside `std::env::args()` if an OS shell passes weird non-UTF-8 file bytes?', opts: ['Missing args', '`std::env::args()` panics on non-UTF-8 OS arguments—use `std::env::args_os()` (`OsString`) cleanly!', 'Length limit', 'Windows only'], ans: 1, exp: '`args_os()` safely preserves non-UTF-8 OS file paths.' },
            { q: 'Which crate dominates ergonomic CLI parsing (`--port`, `--verbose`, subcommands, `--help`) in Rust?', opts: ['serde', 'clap (with `#[derive(Parser)]`)', 'tokio', 'chrono'], ans: 1, exp: '`clap` derives typed CLI argument parsers cleanly at compile time.' },
            { q: 'Why test CLI argument logic by passing `args: impl Iterator<Item = String>` / `&[&str]` rather than reading `env::args()` directly everywhere?', opts: ['No reason', 'Decouples CLI flag parsing cleanly so unit tests pass mock argv slices without spawning subprocesses!', 'Skips Clap', 'Faster startup'], ans: 1, exp: 'Injectable inputs make CLI behavior trivially unit-testable.' },
            { q: 'Where should production Rust services log diagnostic warnings/errors vs piped JSON data?', opts: ['Both stdout', 'Errors/logs to `stderr` (`eprintln!` / tracing), primary output payload to `stdout` (`println!`)!', 'Files only', 'Ignore errors'], ans: 1, exp: 'Separating stdout data from stderr diagnostics preserves UNIX pipeline composability (`app | jq`).' }
          ]
        },
        {
          id: 'rust-clean-code-idioms',
          title: 'Idiomatic Clean Rust Best Practices & Performance Mindset',
          chapterTitle: 'Chapter 4: Concurrency, Ecosystem & Testing',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Newtype type-safety pattern', 'Accept &str / &[T] over &String / &Vec<T>', 'Avoid unnecessary .clone() & String allocs', 'Clean Result + clippy hygiene'],
          shortSummary: 'Write clean, zero-nonsense Rust using Newtypes, slice borrows (`&str`/`&[T]`), `Option`/`Result` combinators, and thoughtful ownership instead of `.clone()` reflex habits.',
          whyImportant: 'Idiomatic Rust reads cleanly AND runs blazingly fast naturally when you choose borrowed parameters and small domain enums/newtypes first!',
          realWorldUse: 'Crate API design reviews, refactoring `.clone()`-heavy prototypes, and safe financial/systems libraries.',
          explanation: [
            'Clean Rust rules of thumb: (1) accept `&str` and `&[T]` in read-only functions; (2) wrap raw integers/strings representing distinct domain concepts into zero-cost **Newtypes** (`struct UserId(u64);`); (3) keep functions returning `Result` rather than calling `.unwrap()`; (4) check `cargo clippy` routinely.',
            'Remember: **compile correctness FIRST**, then profile real bottlenecks (`cargo bench` / `flamegraph`) rather than introducing cryptic `unsafe` lifetimes prematurely!'
          ],
          howItWorks: 'Zero-sized Newtype structs (`#[repr(transparent)] struct Seconds(u64);`) compile down identically to bare `u64` with full type safety!',
          syntax: 'struct Meters(u32);\nfn step_distance(m: Meters) -> u32 { m.0 * 2 }',
          keyRules: ['Wrap domain IDs/units in single-field Newtype structs.', 'Borrow `&str` / `&[T]` rather than `&String` / `&Vec<T>`.', 'Eliminate production `.unwrap()`s in favor of `?`, `let-else`, and `unwrap_or_else`.'],
          commonMistakes: ['Sprinkling `.clone()` everywhere until performance drops instead of borrowing `&T`.', 'Writing `unsafe` pointer code to shave 2ns before even running `cargo build --release` benchmarks!'],
          terminology: [{ term: 'Newtype Idiom', definition: 'Single-field tuple struct (`struct Miles(f64);`) enforcing distinct static units at zero runtime memory cost.' }],
          code: 'struct UserId(u32);\nstruct OrderId(u32);\nfn load_order(u: UserId, o: OrderId) -> String {\n    format!("u={} o={}", u.0, o.0)\n}\nfn main() { println!("{}", load_order(UserId(1), OrderId(99))); }',
          expectedOutput: 'u=1 o=99',
          lineByLine: [{ line: 'fn load_order(u: UserId, o: OrderId)', explanation: 'Prevents swapping `OrderId` and `UserId` integers completely at compile time!' }],
          exercise: {
            title: 'Zero-Cost Newtype Unit Guard',
            question: 'Create `struct Cents(i32);` and `struct TaxPct(i32);`, implement `total_with_tax(c: Cents, tax: TaxPct) -> i32` computing `c.0 + (c.0 * tax.0) / 100`, and print result for `Cents(200), TaxPct(10)` -> `"220"`.',
            requirements: ['Use two distinct tuple Newtype structs'],
            starterCode: 'struct Cents(i32);\nstruct TaxPct(i32);\n// Write total_with_tax(c: Cents, tax: TaxPct) -> i32\nfn main() { /* println!("{}", total_with_tax(Cents(200), TaxPct(10))); */ }',
            hint: 'fn total_with_tax(c: Cents, tax: TaxPct) -> i32 { c.0 + (c.0 * tax.0) / 100 }',
            testCases: [{ input: '(none)', expectedOutput: '220' }],
            solutionCode: 'struct Cents(i32);\nstruct TaxPct(i32);\nfn total_with_tax(c: Cents, tax: TaxPct) -> i32 {\n    c.0 + (c.0 * tax.0) / 100\n}\nfn main() { println!("{}", total_with_tax(Cents(200), TaxPct(10))); }',
            solutionExplanation: 'Newtypes keep price cents and percentage points statically distinct with zero heap overhead.'
          },
          mcqs: [
            { q: 'What runtime memory cost does `struct UserId(u64);` add compared to plain `u64`?', opts: ['8 bytes vtable', 'ZERO bytes—Newtype wrappers erase to raw `u64` in compiled instructions while preventing ID swaps!', '16 bytes heap', '4 bytes tag'], ans: 1, exp: 'Single-field wrappers add zero memory overhead.' },
            { q: 'When should you write `.clone()` cleanly without guilt vs refactoring to borrows?', opts: ['Never clone', 'Fine at small configuration boundaries or thread ownership handoffs; refactor to `&str`/`&[T]` inside tight loops or large data buffers!', 'Clone everything always', 'Only primitives'], ans: 1, exp: 'Correctness and clean readability come first; profile before micro-tuning.' },
            { q: 'What Clippy suggestion replaces `if let Some(x) = opt { Some(f(x)) } else { None }` cleanly?', opts: ['opt.unwrap()', 'opt.map(f)', 'opt.and_then()', 'opt.ok()'], ans: 1, exp: '`.map()` expresses `Option` transformations idiomatically in 1 line.' },
            { q: 'Why derive `#[must_use]` on important functions returning `Result` or builder values?', opts: ['Faster build', 'Warns callers immediately if they accidentally discard the return value silently!', 'Avoids Drop', 'Public export'], ans: 1, exp: '`Result` already carries `#[must_use]` natively in Rust stdlib!' },
            { q: 'What command enforces 100% uniform Rust community code formatting across every file?', opts: ['cargo check', 'cargo fmt (or `cargo fmt --check` in CI)', 'cargo clean', 'clippy --fix'], ans: 1, exp: '`rustfmt` ends formatting debates completely.' }
          ]
        }
      ]
    },
    {
      id: 'rust-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Senior Rust systems interview prep plus Beginner, Intermediate, and Capstone Rust engineering projects.',
      topics: [
        {
          id: 'rust-interview-prep',
          title: 'Top Rust Systems Interview Questions (Ownership, Lifetimes, Dispatch, Interior Mutability)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Borrow checker vs runtime RefCell', 'Static monomorphization vs dyn vtables', 'Pin & async Send bounds', 'Zero-cost RAII & Drop'],
          shortSummary: 'Articulate Rust’s ownership invariants, `impl` vs `dyn`, `Send`/`Sync`, and smart-pointer trade-offs crisply in systems interviews.',
          whyImportant: 'Rust interviews distinguish engineers who merely fight `.clone()` compiler errors from architects designing clean zero-copy lifetimes and `Send`-safe async services.',
          realWorldUse: 'Systems engineering interviews and crate architecture reviews.',
          explanation: [
            'Know exact trade-offs: **`impl Trait` / generics** trade slight compile size for maximum inlined zero-vtable runtime speed, whereas **`dyn Trait`** minimizes monomorphized code bloat and enables heterogeneous lists.',
            'Remember interior mutability tiers: **`Cell<T>`** (zero-cost for `Copy` values, single-thread), **`RefCell<T>`** (runtime borrow panic, single-thread), **`Mutex<T>` / `RwLock<T>`** (multi-thread safe blocking), and **`Atomic*`** (lock-free hardware ops).'
          ],
          howItWorks: 'Always reach for owned structures + slice borrows FIRST before introducing lifetimes or `RefCell` complexity.',
          syntax: '// Interior Mutability: Cell (Copy, 1-thread) | RefCell (1-thread) | Mutex / Atomic (multi-thread)',
          keyRules: ['State clearly why `Rc` fails across threads (`!Send`) while `Arc` succeeds (`Send + Sync`).', 'Explain zero-cost RAII `Drop` deterministically freeing files/locks vs Go/Java GC.', 'Contrast monomorphized `impl Trait` vs vtable-backed `dyn Trait`.'],
          commonMistakes: ['Claiming Rust prevents deadlocks or logic leaks (`Rc` cycles CAN leak memory and `Mutex` CAN deadlock in 100% safe Rust!).'],
          terminology: [
            { term: 'Interior Mutability', definition: 'Mutating inner state safely through a shared `&T` reference via controlled `Cell`/`RefCell`/`Mutex` wrappers.' }
          ],
          code: 'fn pick_cell(thread_safe: bool, is_copy_int: bool) -> &\'static str {\n    if thread_safe && is_copy_int { "AtomicI32" }\n    else if thread_safe { "Mutex<T>" }\n    else if is_copy_int { "Cell<T>" }\n    else { "RefCell<T>" }\n}\nfn main() { println!("{} | {}", pick_cell(true, true), pick_cell(false, false)); }',
          expectedOutput: 'AtomicI32 | RefCell<T>',
          lineByLine: [{ line: 'if thread_safe && is_copy_int { "AtomicI32" }', explanation: 'Matches optimal Rust interior-mutability container to thread/type constraints.' }],
          exercise: {
            title: 'Rust Memory-Model Diagnostic Classifier',
            question: 'Write `guarantee(feature: &str) -> &\'static str`: `"borrow"` -> `"no_data_races"`, `"option"` -> `"no_null_deref"`, `"drop"` -> `"deterministic_raii"`. Print all 3 separated by `" | "`.',
            requirements: ['Map core Rust safety pillars cleanly'],
            starterCode: 'fn guarantee(f: &str) -> &\'static str {\n    // Map borrow, option, drop\n    ""\n}\nfn main() {\n    println!("{} | {} | {}", guarantee("borrow"), guarantee("option"), guarantee("drop"));\n}',
            hint: 'match f { "borrow" => "no_data_races", "option" => "no_null_deref", _ => "deterministic_raii" }',
            testCases: [{ input: '(none)', expectedOutput: 'no_data_races | no_null_deref | deterministic_raii' }],
            solutionCode: 'fn guarantee(f: &str) -> &\'static str {\n    match f {\n        "borrow" => "no_data_races",\n        "option" => "no_null_deref",\n        _ => "deterministic_raii",\n    }\n}\nfn main() {\n    println!("{} | {} | {}", guarantee("borrow"), guarantee("option"), guarantee("drop"));\n}',
            solutionExplanation: 'Distinguishes what Rust guarantees statically from runtime logic invariants like deadlocks.'
          },
          mcqs: [
            { q: 'Wait—can 100% safe Rust (with zero `unsafe` blocks) ever leak memory?', opts: ['No, impossible', 'YES—`Rc`/`Arc` reference cycles and `std::mem::forget(val)` are both safe in Rust (leaking memory is NOT memory-unsafe UB)!', 'Only Strings', 'Only FFI'], ans: 1, exp: 'Memory safety forbids dangling pointers/races; leaking objects cleanly is safe in Rust (`Weak` avoids `Rc` cycles).' },
            { q: 'Which single-threaded interior mutability container has ZERO runtime borrow-panic overhead for `Copy` ints/bools?', opts: ['Mutex', 'std::cell::Cell<T>', 'RefCell<T>', 'Box<T>'], ans: 1, exp: '`Cell<T>` copies small values in and out cleanly with zero tracking flags.' },
            { q: 'Why does monomorphized `<T: Writer>` outperform `&dyn Writer` in ultra-hot loops?', opts: ['Less RAM always', 'Static dispatch enables compiler function inlining and omits pointer indirection through vtables!', 'Avoids heap', 'Thread safe'], ans: 1, exp: 'Inlining unlocks further LLVM loop optimizations cleanly.' },
            { q: 'What is a "fat pointer" in Rust (`&[i32]`, `&str`, `&dyn Trait`)?', opts: ['Slow allocator', '2-word pointer pairing data address + slice length (or vtable pointer for `dyn Trait`)!', '64-bit integer', 'Atomic ref'], ans: 1, exp: 'Rust stores slice lengths and vtables directly inside fat references.' },
            { q: 'Why does `Pin<Box<Future>>` exist under the hood of async Rust?', opts: ['Faster mutex', 'Guarantees self-referential async state-machine futures never relocate in memory across `.await` suspension!', 'Thread local', 'Allocates stack'], ans: 1, exp: 'Local borrows held across `.await` rely on stable memory addresses.' }
          ]
        },
        {
          id: 'rust-project-beginner',
          title: 'Project 1 (Beginner): Integer-Cents Budget Ledger & `BTreeMap` Reporter',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 12,
          subtopics: ['Parse amount strings safely', 'i64 minor-unit cents arithmetic', 'BTreeMap Entry aggregation', 'Deterministic report formatting'],
          shortSummary: 'Build a zero-panicking CLI budget aggregator storing amounts in `i64` cents and grouping totals alphabetically via `BTreeMap`.',
          whyImportant: 'Practises safe Result parsing, integer cents precision, Entry API, and zero-unwrap discipline.',
          realWorldUse: 'CLI expense summaries, billing reconcilers, and telemetry reports.',
          explanation: [
            'Parse decimal `"12.50"` cleanly without `f64` drift by splitting integer dollars and 2-digit cents, summing `i64` cents inside a `BTreeMap`.',
            'Because `BTreeMap` stores keys sorted, generated reports stay 100% deterministic across runs.'
          ],
          howItWorks: 'Combines `.entry(cat).or_insert(0)` with `$dollars.cents` modulus formatting.',
          syntax: 'println!("${}.{:02}", total / 100, (total % 100).abs());',
          keyRules: ['Avoid `f64` floats for money—use integer `i64` cents.', 'Handle invalid rows cleanly with `Result` rather than `.unwrap()`.', 'Format fractional cents cleanly with `{:02}` zero-padding.'],
          commonMistakes: ['Formatting `-105` cents naively printing `$-1.-5` instead of handling sign separately!'],
          terminology: [{ term: 'Sorted Aggregation', definition: 'Collecting keyed totals in `BTreeMap` for automatic deterministic sorted reports.' }],
          code: 'use std::collections::BTreeMap;\nfn main() {\n    let tx = [("food", 1250), ("books", 2000), ("food", 750)];\n    let mut totals = BTreeMap::new();\n    for (k, c) in tx { *totals.entry(k).or_insert(0) += c; }\n    for (k, c) in totals { println!("{}=${}.{:02}", k, c / 100, c % 100); }\n}',
          expectedOutput: 'books=$20.00\nfood=$20.00',
          lineByLine: [{ line: '*totals.entry(k).or_insert(0) += c;', explanation: 'Aggregates repeated category `"food"` cleanly in single lookup.' }],
          exercise: {
            title: 'Category Cents Summary Report',
            question: 'Aggregate `[("cloud", 1500), ("api", 405), ("cloud", 500)]` into `BTreeMap<&str, i32>`, format `"api=$4.05 cloud=$20.00"` cleanly onto one line.',
            requirements: ['Use BTreeMap Entry API and {:02} cents formatting'],
            starterCode: 'use std::collections::BTreeMap;\nfn main() {\n    let entries = [("cloud", 1500), ("api", 405), ("cloud", 500)];\n    let mut map = BTreeMap::new();\n    // Aggregate and print "api=$4.05 cloud=$20.00"\n    _ = entries; _ = &mut map;\n}',
            hint: 'for (k, c) in entries { *map.entry(k).or_insert(0) += c; } ... format!("{}={}.{:02}", ...)',
            testCases: [{ input: '(none)', expectedOutput: 'api=$4.05 cloud=$20.00' }],
            solutionCode: 'use std::collections::BTreeMap;\nfn main() {\n    let entries = [("cloud", 1500), ("api", 405), ("cloud", 500)];\n    let mut map = BTreeMap::new();\n    for (k, c) in entries { *map.entry(k).or_insert(0) += c; }\n    let out: Vec<String> = map.iter().map(|(k, c)| format!("{}=${}.{:02}", k, c / 100, c % 100)).collect();\n    println!("{}", out.join(" "));\n}',
            solutionExplanation: 'Combines sorted `BTreeMap`, `Entry`, and zero-padded cent remainder formatting cleanly.'
          },
          mcqs: [
            { q: 'Why does `println!("${}.{:02}", cents / 100, cents % 100)` produce `$-1.-5` when `cents = -105` unless sign is extracted first?', opts: ['Format bug', 'Integer `%` in Rust keeps the dividend’s negative sign (`-105 % 100 == -5`)!', 'Needs f64', 'Overflow'], ans: 1, exp: 'Extract `let sign = if c < 0 { "-" } else { "" }` and format `c.abs()` cleanly!' },
            { q: 'Why pick `BTreeMap` over `HashMap` here?', opts: ['Smaller keys', 'Guarantees alphabetical key order (`api` before `cloud`) deterministically with zero extra `.sort()` step!', 'Thread safe', 'Faster hash'], ans: 1, exp: 'Sorted traversal keeps CLI outputs cleanly ordered.' },
            { q: 'Why use `i64` instead of `u64` when ledgers include refunds or debits?', opts: ['u64 slower', '`u64` cannot represent negative net balances without underflow panics!', 'Needs Copy', 'HashMap rule'], ans: 1, exp: 'Signed `i64` represents debits and negative deltas cleanly.' },
            { q: 'Which format specifier pads `5` to `"05"` cleanly in Rust `format!`?', opts: ['%02d', '{:02}', '{:.2}', '{02}'], ans: 1, exp: '`{:02}` pads integers with leading zeroes cleanly.' },
            { q: 'What guarantees safe bounds when adding large transaction amounts in Rust financial crates?', opts: ['as i64', 'checked_add() / checked_mul() catching overflow cleanly as None!', 'wrapping_add', 'unchecked'], ans: 1, exp: 'Checked arithmetic never silently wraps client balances.' }
          ]
        },
        {
          id: 'rust-project-intermediate',
          title: 'Project 2 (Intermediate): Zero-Copy Log Line Parser & Statistics Engine',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 14,
          subtopics: ['Zero-copy `&\'a str` parsed struct', '`Option` / `Result` line validation', 'Borrowing `&[&str]` input slices', 'Structured histogram output'],
          shortSummary: 'Parse structured `LEVEL|service|ms` log lines cleanly with zero string heap allocations using borrowed `&\'a str` views and `split_once`.',
          whyImportant: 'Zero-copy slicing parses gigabytes of structured logs using near-zero heap allocations.',
          realWorldUse: 'Telemetry agents, high-speed CLI log analyzers (`ripgrep`-style), and binary/CSV decoders.',
          explanation: [
            'Define `struct LogEntry<\'a> { level: &\'a str, svc: &\'a str, ms: u32 }` borrowing slices straight out of the caller’s log line via two `.split_once(\'|\')?` calls!',
            'Count valid entries, skip malformed lines safely without panicking, and compute max/average latency cleanly.'
          ],
          howItWorks: 'Elision binds `LogEntry<\'a>` cleanly to the input `&\'a str` slice lifetime.',
          syntax: 'let (lvl, rest) = line.split_once(\'|\')?;\nlet (svc, ms_s) = rest.split_once(\'|\')?;',
          keyRules: ['Return `Option<LogEntry<\'_>>` cleanly so malformed lines skip without panicking.', 'Borrow slices via `.split_once(\'|\')` instead of allocating temporary `Vec<&str>` via `.split().collect()`.', 'Handle empty valid-log divisions cleanly (`count == 0`).'],
          commonMistakes: ['Allocating `line.split(\'|\').collect::<Vec<_>>()` on millions of log lines when two `.split_once()` calls allocate zero heap memory!', 'Dividing total latency by `0` when all lines were invalid.'],
          terminology: [{ term: 'Zero-Copy Parsing', definition: 'Structuring parser outputs from borrowed slices pointing straight into caller input memory.' }],
          code: 'struct Entry<\'a> { lvl: &\'a str, ms: u32 }\nfn parse_log(line: &str) -> Option<Entry<\'_>> {\n    let (lvl, rest) = line.split_once(\'|\')?;\n    let (_, ms_s) = rest.split_once(\'|\')?;\n    let ms = ms_s.trim().parse::<u32>().ok()?;\n    Some(Entry { lvl, ms })\n}\nfn main() {\n    let rows = ["INFO|auth|12", "BAD_LINE", "ERR|db|48"];\n    let mut errs = 0; let mut max_ms = 0;\n    for r in rows { if let Some(e) = parse_log(r) { if e.lvl == "ERR" { errs += 1; } max_ms = max_ms.max(e.ms); } }\n    println!("errs={} max={}", errs, max_ms);\n}',
          expectedOutput: 'errs=1 max=48',
          lineByLine: [{ line: 'let (lvl, rest) = line.split_once(\'|\')?;', explanation: 'Extracts level zero-copy and exits cleanly as `None` if separator absent.' }],
          exercise: {
            title: 'Zero-Copy CSV Latency Parser',
            question: 'Write `parse_ms(line: &str) -> Option<(&str, u32)>` splitting `"svc:ms"` via `.split_once(\':\')?`, parse `u32`, run over `["api:25", "bad", "pay:80"]`, sum valid ms (`105`), and print `"ok=2 total=105"`.',
            requirements: ['Use split_once and Option ? propagation with zero Vec allocations'],
            starterCode: 'fn parse_ms(line: &str) -> Option<(&str, u32)> {\n    // Use split_once(\':\')? and .parse::<u32>().ok()?\n    None\n}\nfn main() {\n    let lines = ["api:25", "bad", "pay:80"];\n    // Count valid lines, sum ms, print ok=X total=Y\n    _ = lines;\n}',
            hint: 'let (svc, ms_s) = line.split_once(\':\')?; Some((svc, ms_s.trim().parse().ok()?))',
            testCases: [{ input: '(none)', expectedOutput: 'ok=2 total=105' }],
            solutionCode: 'fn parse_ms(line: &str) -> Option<(&str, u32)> {\n    let (svc, ms_s) = line.split_once(\':\')?;\n    let ms = ms_s.trim().parse::<u32>().ok()?;\n    Some((svc, ms))\n}\nfn main() {\n    let lines = ["api:25", "bad", "pay:80"];\n    let (mut ok, mut total) = (0, 0);\n    for l in lines {\n        if let Some((_, ms)) = parse_ms(l) {\n            ok += 1;\n            total += ms;\n        }\n    }\n    println!("ok={} total={}", ok, total);\n}',
            solutionExplanation: 'Two `?` steps parse each line into a zero-copy tuple and skip malformed records safely.'
          },
          mcqs: [
            { q: 'Why does two `.split_once(\'|\')` calls run significantly faster in tight parsers than `line.split(\'|\').collect::<Vec<_>>()`?', opts: ['No UTF-8 validation', '`.split_once()` allocates ZERO heap `Vec` buffers per log line!', 'Skips bounds check', 'Uses rayon'], ans: 1, exp: 'Avoiding millions of small `Vec` heap allocations cuts CPU/allocator time drastically.' },
            { q: 'What does `Result::ok()` return when converting `parse::<u32>()` inside a function returning `Option<...>`?', opts: ['Boolean', 'Converts `Ok(v)` -> `Some(v)` and `Err(_)` -> `None`, allowing clean `?` chaining!', 'Panics on Err', 'Returns Result'], ans: 1, exp: '`.ok()?` bridges `Result` cleanly into `Option`-returning functions.' },
            { q: 'What happens to `Entry<\'a>` if the backing `String` buffer it borrowed is dropped?', opts: ['Dangling pointer crash', 'Compiler prevents creating/holding `Entry` past the buffer’s drop point statically!', 'Copies automatically', 'Turns into String'], ans: 1, exp: 'Lifetimes guarantee zero use-after-free cleanly.' },
            { q: 'How do you read gigabyte log files line-by-line in Rust without allocating a new `String` per line?', opts: ['fs::read_to_string', 'Reuse ONE `let mut buf = String::new();` with `reader.read_line(&mut buf)` calling `buf.clear()` each step!', 'Vec::with_capacity', 'Box::new'], ans: 1, exp: '`buf.clear()` retains heap capacity across lines cleanly.' },
            { q: 'How do you protect against integer division by zero when computing average latency on 0 valid lines?', opts: ['Returns NaN automatically', 'Check `if ok > 0 { total / ok } else { 0 }` (integer `/ 0` PANICS in Rust!)', 'Returns 0 automatically', 'Option wrap'], ans: 1, exp: 'Integer division by zero always panics in Rust—guard `count > 0` first.' }
          ]
        },
        {
          id: 'rust-project-capstone',
          title: 'Project 3 (Capstone): Thread-Safe Generic LRU Cache (`Arc<Mutex<...>>`)',
          chapterTitle: 'Chapter 5: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 16,
          subtopics: ['Bounded capacity HashMap + VecDeque', 'Arc<Mutex<Inner>> multi-thread wrapper', 'Explicit lock scoping (drop guard early)', 'Safe key eviction'],
          shortSummary: 'Combine generics, ownership, `Arc<Mutex<...>>`, and `VecDeque` capacity bounding into a thread-safe Cache service free of data races.',
          whyImportant: 'Showcases safe shared mutable state in Rust without pointer cycles or dangling references.',
          realWorldUse: 'In-memory microservice caches, API rate limiters, and session lookup stores.',
          explanation: [
            'Instead of building tricky unsafe doubly-linked lists with raw pointers in Rust (very hard with borrow checker!), use clean index slots or a `VecDeque<K>` + `HashMap<K, V>` bounded by `capacity`!',
            'Wrap inside `Arc<Mutex<CacheInner<K, V>>>`, keeping lock critical sections strictly synchronous and freeing the guard immediately when returning cloned/copied values.'
          ],
          howItWorks: 'Checking `capacity == 0` upfront prevents storing entries into un-capped structures.',
          syntax: 'let mut guard = self.inner.lock().unwrap(); // critical section scoped',
          keyRules: ['Keep lock critical sections small inside `{ let mut g = mu.lock()... }`.', 'Use index/slot/VecDeque structures in safe Rust rather than `unsafe` linked lists.', 'Clone `Arc::clone(&cache)` explicitly across worker threads.'],
          commonMistakes: ['Writing an `unsafe` raw-pointer doubly linked list before checking whether safe `VecDeque`/arena indexing works cleanly.', 'Holding a `MutexGuard` while invoking external callbacks or blocking I/O.'],
          terminology: [{ term: 'Arena / Index-Based Eviction', definition: 'Idiomatic safe-Rust pattern replacing raw pointer linked lists with `VecDeque` or integer vector indices.' }],
          code: 'use std::collections::{HashMap, VecDeque};\nuse std::sync::{Arc, Mutex};\nstruct BoundedCache { cap: usize, map: HashMap<String, i32>, order: VecDeque<String> }\nimpl BoundedCache {\n    fn new(cap: usize) -> Self { Self { cap, map: HashMap::new(), order: VecDeque::new() } }\n    fn put(&mut self, k: &str, v: i32) {\n        if self.cap == 0 { return; }\n        if !self.map.contains_key(k) {\n            if self.map.len() >= self.cap {\n                if let Some(old) = self.order.pop_front() { self.map.remove(&old); }\n            }\n            self.order.push_back(k.to_string());\n        }\n        self.map.insert(k.to_string(), v);\n    }\n}\nfn main() {\n    let c = Arc::new(Mutex::new(BoundedCache::new(2)));\n    { let mut g = c.lock().unwrap(); g.put("a", 1); g.put("b", 2); g.put("c", 3); }\n    let g = c.lock().unwrap();\n    println!("has_a={} has_c={}", g.map.contains_key("a"), g.map.contains_key("c"));\n}',
          expectedOutput: 'has_a=false has_c=true',
          lineByLine: [{ line: 'if let Some(old) = self.order.pop_front()', explanation: 'Evicts oldest inserted key safely in O(1) when full.' }],
          exercise: {
            title: 'Thread-Safe Bounded Store Verification',
            question: 'Insert keys `"x"->10`, `"y"->20`, `"z"->30` across 2-capacity FIFO `Cache` wrapped in `Arc<Mutex<...>>` (evicting `"x"` cleanly), and print `"len=2 x=None z=Some(30)"`.',
            requirements: ['Use Arc<Mutex<...>> and VecDeque capacity eviction without unsafe'],
            starterCode: 'use std::collections::{HashMap, VecDeque};\nuse std::sync::{Arc, Mutex};\nstruct Cache { cap: usize, map: HashMap<&\'static str, i32>, q: VecDeque<&\'static str> }\nimpl Cache {\n    fn new(cap: usize) -> Self { Self { cap, map: HashMap::new(), q: VecDeque::new() } }\n    fn put(&mut self, k: &\'static str, v: i32) {\n        // Evict oldest via q.pop_front() when full, insert k->v\n        _ = (k, v);\n    }\n}\nfn main() {\n    let c = Arc::new(Mutex::new(Cache::new(2)));\n    // Put x=10, y=20, z=30 and print len, map.get("x"), map.get("z")\n    _ = c;\n}',
            hint: 'if !self.map.contains_key(k) { if self.map.len() >= self.cap { if let Some(old) = self.q.pop_front() { self.map.remove(old); } } self.q.push_back(k); } self.map.insert(k, v);',
            testCases: [{ input: '(none)', expectedOutput: 'len=2 x=None z=Some(30)' }],
            solutionCode: 'use std::collections::{HashMap, VecDeque};\nuse std::sync::{Arc, Mutex};\nstruct Cache { cap: usize, map: HashMap<&\'static str, i32>, q: VecDeque<&\'static str> }\nimpl Cache {\n    fn new(cap: usize) -> Self { Self { cap, map: HashMap::new(), q: VecDeque::new() } }\n    fn put(&mut self, k: &\'static str, v: i32) {\n        if self.cap == 0 { return; }\n        if !self.map.contains_key(k) {\n            if self.map.len() >= self.cap {\n                if let Some(old) = self.q.pop_front() { self.map.remove(old); }\n            }\n            self.q.push_back(k);\n        }\n        self.map.insert(k, v);\n    }\n}\nfn main() {\n    let c = Arc::new(Mutex::new(Cache::new(2)));\n    { let mut g = c.lock().unwrap(); g.put("x", 10); g.put("y", 20); g.put("z", 30); }\n    let g = c.lock().unwrap();\n    println!("len={} x={:?} z={:?}", g.map.len(), g.map.get("x"), g.map.get("z"));\n}',
            solutionExplanation: 'Safe Rust combines `Arc<Mutex>`, `HashMap`, and `VecDeque` cleanly with zero `unsafe` pointers.'
          },
          mcqs: [
            { q: 'Why do experienced Rust engineers favor `Vec` index arenas or `VecDeque` over raw `*mut Node` doubly linked lists?', opts: ['Linked lists cannot store generics', 'Self-referential mutable pointers violate single-mut-borrow invariants unless wrapped cleanly in safe indices (`usize`)!', 'Faster compile only', 'No Drop support'], ans: 1, exp: 'Safe index/VecDeque designs avoid complex `unsafe` invariants cleanly.' },
            { q: 'What ensures the `MutexGuard` acquired by `let mut g = cache.lock().unwrap()` unlocks before heavy downstream logic?', opts: ['g.unlock() method only', 'Wrap the short mutation inside `{ let mut g = ...; }` scope block OR call `drop(g)` explicitly!', 'Wait 1ms', 'Arc decrements'], ans: 1, exp: 'Scoping drops `MutexGuard` deterministically at `}`.' },
            { q: 'Why check `if self.cap == 0 { return; }` before checking eviction in `Cache::put`?', opts: ['Avoids divide by 0', 'Otherwise `0 >= 0` sees an empty queue `pop_front() -> None` and inserts into a zero-cap cache!', 'Faster lookup', 'Clippy rule'], ans: 1, exp: 'Always validate zero/boundary capacity early.' },
            { q: 'If multiple threads read cached keys 99% of the time and write 1%, what std lock can replace `Mutex`?', opts: ['Cell', 'std::sync::RwLock (allows concurrent shared `.read()` locks simultaneously!)', 'RefCell', 'OnceLock'], ans: 1, exp: '`RwLock` scales read-heavy workloads cleanly (note starvation rules on OS).' },
            { q: 'What guarantees calling `.get("a")` returns `Option<V>` safely WITHOUT keeping the Mutex locked externally?', opts: ['Return `&V` directly', 'Clone `V` while holding the lock (`g.map.get(k).cloned()`) so caller owns an independent copy after unlock!', 'Use unsafe pointer', 'Leak guard'], ans: 1, exp: 'MutexGuards cannot return borrowed `&V` references outliving the guard itself.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'rust-proj-ledger',
      title: 'Cents-Safe CLI Budget Reporter',
      difficulty: 'Beginner',
      overview: 'Aggregate financial entries in integer `i64` cents inside a deterministic `BTreeMap` using Rust’s single-hash Entry API.',
      objectives: ['Avoid float rounding errors', 'Group keys deterministically via BTreeMap'],
      requiredConcepts: ['BTreeMap', 'entry().or_insert()', 'Integer cents', '{:02} formatting'],
      steps: [
        'Parse signed amounts cleanly into integer cents.',
        'Aggregate categories via `*totals.entry(cat).or_insert(0) += cents`.',
        'Print deterministically sorted `$dollars.cents` rows.'
      ],
      sourceCode: 'use std::collections::BTreeMap;\nfn main() {\n    let mut m = BTreeMap::new();\n    for (k, v) in [("food", 1250), ("books", 2000), ("food", 750)] { *m.entry(k).or_insert(0) += v; }\n    for (k, v) in m { println!("{}=${}.{:02}", k, v / 100, v % 100); }\n}',
      expectedResult: 'books=$20.00\nfood=$20.00',
      explanation: 'Idiomatic safe Rust aggregation with zero panicking unwraps.',
      extensions: ['Stream CSV lines via `io::stdin().lock().lines()`.', 'Export summary using `serde_json`.'],
      languageLabel: 'Rust'
    },
    {
      id: 'rust-proj-log-parser',
      title: 'Zero-Copy Structured Log Parser',
      difficulty: 'Intermediate',
      overview: 'Parse structured log lines into borrowed `LogEntry<\'a>` structs using `split_once` with zero temporary heap allocations.',
      objectives: ['Use zero-copy &str slicing cleanly', 'Handle malformed lines gracefully via Option ?'],
      requiredConcepts: ['Lifetimes <\'a>', 'split_once', 'Option ?', 'Zero-copy slicing'],
      steps: [
        'Define `struct Entry<\'a>` holding borrowed `&\'a str` fields.',
        'Parse lines via `split_once` and `.parse::<u32>().ok()?`.',
        'Aggregate latency metrics skipping invalid inputs cleanly.'
      ],
      sourceCode: 'fn parse(l: &str) -> Option<(&str, u32)> { let (s, m) = l.split_once(\':\')?; Some((s, m.parse().ok()?)) }\nfn main() {\n    let mut total = 0; let mut ok = 0;\n    for r in ["api:25", "bad", "db:80"] { if let Some((_, ms)) = parse(r) { ok += 1; total += ms; } }\n    println!("ok={} total={}", ok, total);\n}',
      expectedResult: 'ok=2 total=105',
      explanation: 'Demonstrates Rust’s signature zero-copy parsing performance without sacrificing safety.',
      extensions: ['Compute p95 percentile latency.', 'Stream multi-GB files reusing a single line `String` buffer.'],
      languageLabel: 'Rust'
    },
    {
      id: 'rust-proj-arc-cache',
      title: 'Thread-Safe Generic Bounded Cache',
      difficulty: 'Advanced',
      overview: 'Build a concurrency-safe capacity-bounded cache backed by `Arc<Mutex<...>>` and `VecDeque` eviction in 100% safe Rust.',
      objectives: ['Enforce data-race freedom statically via Arc<Mutex>', 'Keep lock scopes tight and safe'],
      requiredConcepts: ['Arc<Mutex<T>>', 'VecDeque eviction', 'HashMap', 'Scoped MutexGuards'],
      steps: [
        'Wrap `HashMap` + `VecDeque` inside an interior cache state struct.',
        'Guard mutations with `Arc<Mutex<...>>` and handle zero capacity safely.',
        'Release lock guards cleanly before returning owned snapshots.'
      ],
      sourceCode: 'use std::collections::{HashMap, VecDeque};\nuse std::sync::{Arc, Mutex};\nfn main() {\n    let cache = Arc::new(Mutex::new((HashMap::<&str, i32>::new(), VecDeque::<&str>::new())));\n    { let mut g = cache.lock().unwrap(); for (k, v) in [("x", 1), ("y", 2), ("z", 3)] { if g.0.len() >= 2 { if let Some(o) = g.1.pop_front() { g.0.remove(o); } } g.1.push_back(k); g.0.insert(k, v); } }\n    println!("len={} has_z={}", cache.lock().unwrap().0.len(), cache.lock().unwrap().0.contains_key("z"));\n}',
      expectedResult: 'len=2 has_z=true',
      explanation: 'Safe Rust guarantees multi-thread soundness cleanly with zero `unsafe` blocks.',
      extensions: ['Upgrade to `RwLock` for read-heavy lookups.', 'Promote keys on read for full LRU ordering.'],
      languageLabel: 'Rust'
    }
  ]
};
