import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'alg-m1-asymptotics-recurrences',
    title: 'Module 1: Asymptotic Bounds, Master Theorem & Recurrence Proofs',
    description: 'Master O, Omega, and Theta tight bounds, recursion tree proofs, Master Theorem cases, and amortized potential analysis.',
    topics: [
      {
        id: 'alg-complexity-master',
        title: 'Asymptotics (O, Omega, Theta) & Master Theorem Cases',
        chapterTitle: 'Chapter 1: Complexity & Recurrences',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Big O upper vs Omega lower vs Theta tight', 'T(n) = aT(n/b) + f(n)', 'Comparing log-work vs leaf-work vs root-work', 'Harmonic & geometric series sums'],
        shortSummary: 'Analyze divide-and-conquer recurrences systematically using Big O, Omega, Theta bounds and the three Master Theorem regimes.',
        whyImportant: 'Knowing WHY `T(n) = 4T(n/2) + n` runs in `O(n^2)` whereas `2T(n/2) + n` runs in `O(n log n)` lets you design faster split formulas.',
        realWorldUse: 'Karatsuba multiplication (`3T(n/2)+n = O(n^1.58)`), Strassen matrix math, and query planner cost estimators.',
        explanation: [
          'Compare work at leaves `n^(log_b a)` vs combine cost `f(n)`: **Case 1 (Leaves dominate)** -> `Theta(n^(log_b a))`; **Case 2 (Balanced across levels)** -> `Theta(n^(log_b a) * log n)`; **Case 3 (Root dominates)** -> `Theta(f(n))`.',
          'Note: `O` gives upper bound only (strictly `10n` is technically `O(n^2)` too!), whereas **`Theta`** gives BOTH upper AND lower tight bounds!'
        ],
        howItWorks: 'Karatsuba drops 4 multiplications down to 3 (`log2(3) ~ 1.585`), slicing `O(n^2)` down to `O(n^1.585)` cleanly!',
        syntax: 'T(n) = a * T(n / b) + Theta(n^d) -> compare d vs log_b(a)',
        keyRules: ['Check `c_crit = log_b(a)` against exponent `d` of `f(n)`', 'Use `Theta` when tight best/worst/exact growth matches', 'Remember harmonic series `1 + 1/2 + ... + 1/n = Theta(log n)`'],
        commonMistakes: ['Applying Master Theorem blindly when subproblem sizes shrink linearly `T(n - 1)` instead of fractionally `T(n / b)`', 'Confusing `O(N)` upper bound with worst-case always meaning `Theta(N)`'],
        terminology: [
          { term: 'Theta Bound', definition: 'Tight asymptotic growth bounded simultaneously above (`O`) and below (`Omega`).' },
          { term: 'Critical Exponent', definition: '`log_b(a)` measuring exponential leaf branching rate in `T(n) = aT(n/b) + f(n)`.' }
        ],
        code: `function masterCase(a, b, d) {
  const crit = Math.log(a) / Math.log(b);
  if (Math.abs(crit - d) < 1e-6) return 'Case2: Theta(n^' + d + ' log n)';
  return crit > d ? 'Case1: Theta(n^' + crit.toFixed(2) + ')' : 'Case3: Theta(n^' + d + ')';
}
console.log(masterCase(2, 2, 1), '|', masterCase(4, 2, 1));`,
        expectedOutput: `Case2: Theta(n^1 log n) | Case1: Theta(n^2.00)`,
        lineByLine: [{ line: 'const crit = Math.log(a) / Math.log(b);', explanation: 'Computes `log_b(a)` directly comparing leaf growth vs root work `n^d`.' }],
        exercise: {
          title: 'Solve Divide-and-Conquer Recurrence Bounds',
          question: 'Evaluate `T(n) = 3T(n/2) + n` (`Karatsuba`) via `masterCase(3, 2, 1)` logging `"Case1: Theta(n^1.58)"`.',
          requirements: ['Compute `Math.log(3)/Math.log(2)` cleanly to 2 decimals (`1.58`)'],
          starterCode: `function solveRec(a, b, d) {\n  // return Theta class\n}\nconsole.log(solveRec(3, 2, 1));`,
          hint: 'Use `crit.toFixed(2)` when `crit > d`.',
          testCases: [{ input: '', expectedOutput: 'Case1: Theta(n^1.58)' }],
          solutionCode: `function solveRec(a, b, d) {\n  const c = Math.log(a) / Math.log(b);\n  if (Math.abs(c - d) < 1e-6) return 'Case2: Theta(n^' + d + ' log n)';\n  return c > d ? 'Case1: Theta(n^' + c.toFixed(2) + ')' : 'Case3: Theta(n^' + d + ')';\n}\nconsole.log(solveRec(3, 2, 1));`,
          solutionExplanation: 'Lowering subcalls from 4 to 3 cuts complexity from `n^2` down to `n^1.58`.'
        },
        mcqs: [
          { q: 'Exact solution to recurrence `T(n) = T(n - 1) + n` (Insertion/Selection outer loop)?', opts: ['`Theta(n log n)`', '**`Theta(n^2)`** (Master Theorem does NOT apply — sum `1+2+...+n`!)', '`Theta(log n)`', '`Theta(2^n)`'], ans: 1, exp: 'Subtractive recurrences require series summation or Akra-Bazzi.' },
          { q: 'Which Master Theorem regime matches `T(n) = 2T(n/2) + n` (Merge Sort)?', opts: ['Case 1 (Leaves win)', '**Case 2 (`d === log2(2) = 1` -> `Theta(n log n)`)**', 'Case 3 (Root wins)', 'Invalid'], ans: 1, exp: 'Equal `O(n)` work occurs at every tree depth `log n` times.' },
          { q: 'Formal difference between **Big O (`f(n) = O(n^2)`)** and **Big Theta (`f(n) = Theta(n^2)`)**?', opts: ['No difference', '`O` is strictly an upper bound (`f(n) = n` IS `O(n^2)`); **`Theta`** bounds growth tightly from BOTH above AND below!', '`Theta` only counts space', '`O` only applies to sorted arrays'], ans: 1, exp: 'Always state tight `Theta` when lower and upper asymptotic rates match.' },
          { q: 'Solution for `T(n) = 8T(n/2) + n^2` (naive Strassen before optimization)?', opts: ['`Theta(n^2)`', '`Theta(n^2 log n)`', '**`Theta(n^3)`** (`log2(8) = 3 > 2`)', '`Theta(n^4)`'], ans: 2, exp: 'Cutting `8 -> 7` calls in Strassen drops `n^3` to `n^2.81`.' },
          { q: 'Harmonic loop `for (i = 1..n) for (j = i; j <= n; j += i)` (Sieve / divisor counting) runs in what tight time?', opts: ['`Theta(n^2)`', '**`Theta(n log n)`** (`n * (1 + 1/2 + 1/3 + ... + 1/n)`)!', '`Theta(n)`', '`Theta(n sqrt(n))`'], ans: 1, exp: 'Divisor sum harmonic series converges to `n ln n` cleanly!' }
        ]
      },
      {
        id: 'alg-loop-invariants',
        title: 'Loop Invariants & Mathematical Correctness Proofs',
        chapterTitle: 'Chapter 1: Complexity & Recurrences',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Initialization, Maintenance & Termination', 'Proving Binary Search correctness', 'Off-by-one bug prevention', 'Termination variants'],
        shortSummary: 'Prove algorithms bug-free using Loop Invariants (`Initialization -> Maintenance -> Termination`) instead of trial-and-error.',
        whyImportant: 'Off-by-one bugs vanish immediately when every loop clearly maintains one explicit invariant before and after each iteration.',
        realWorldUse: 'Safety-critical compilers, formal verification (TLA+/Dafny), and zero-bug Binary Search bounds.',
        explanation: [
          'A **Loop Invariant** has 3 phases: (1) **Initialization**: true BEFORE iteration 1; (2) **Maintenance**: staying true AFTER every body execution; (3) **Termination**: combining with loop-exit condition proves exact output correctness!',
          'Example Binary Search invariant: *"If `target` exists anywhere in `arr`, it MUST sit inside `[l..r]`."* Maintenance shifts `l = m + 1` only when `arr[m] < target` — guaranteed safe!'
        ],
        howItWorks: 'Measure a strictly decreasing **Termination Variant** (e.g. `r - l`) each step to prove the loop CANNOT spin forever.',
        syntax: '// Invariant: answer lies within [lo, hi] | Termination variant: (hi - lo) shrinks >= 1/step',
        keyRules: ['Write the `[l, r]` vs `[l, r)` interval invariant explicitly before coding loops', 'Ensure every branch strictly shrinks the termination distance', 'Verify empty (`n = 0`) initialization holds trivially'],
        commonMistakes: ['Changing loop exit condition (`l < r` vs `l <= r`) independently of `r = m` vs `r = m - 1` maintenance updates!', 'Leaving `m` stagnant in `[l, r]` so `r - l` stops shrinking'],
        terminology: [
          { term: 'Loop Invariant', definition: 'Predicate holding identically before the loop, after every step, and at exit.' },
          { term: 'Loop Variant (Rank Function)', definition: 'Non-negative integer quantity (`r - l`) strictly decreasing each pass guaranteeing termination.' }
        ],
        code: `// Invariant: prefix[0..i-1] holds running sum; variant: n - i decreases by 1
function sumProof(arr) {
  let acc = 0; // Init: sum of empty prefix [] === 0
  for (let i = 0; i < arr.length; i++) acc += arr[i];
  return acc; // Term: i === arr.length -> full sum
}
console.log('Sum:', sumProof([4, 8, 12]));`,
        expectedOutput: `Sum: 24`,
        lineByLine: [{ line: 'let acc = 0;', explanation: 'Satisfies base Initialization invariant over empty `arr[0..-1]` slice.' }],
        exercise: {
          title: 'Half-Open Interval `[l, r)` Binary Lower Bound',
          question: 'Implement half-open `[l, r)` invariant lower-bound on `[10, 20, 20, 30]` finding first `>= 20` -> log `1`.',
          requirements: ['Maintain invariant: `all indices < l` are `< target`, `all indices >= r` are `>= target`'],
          starterCode: `function lowerHalfOpen(a, x) {\n  // init l = 0, r = a.length; loop l < r\n}\nconsole.log(lowerHalfOpen([10, 20, 20, 30], 20));`,
          hint: 'When `a[m] < x`, set `l = m + 1`; else `r = m`. On `l === r`, every index `>= r` is `>= x`!',
          testCases: [{ input: '', expectedOutput: '1' }],
          solutionCode: `function lowerHalfOpen(a, x) {\n  let l = 0, r = a.length;\n  while (l < r) { const m = (l + r) >> 1; if (a[m] < x) l = m + 1; else r = m; }\n  return l;\n}\nconsole.log(lowerHalfOpen([10, 20, 20, 30], 20));`,
          solutionExplanation: 'Because `r - l >= 1` ensures `l <= m < r`, both `l = m + 1` and `r = m` strictly shrink `[l, r)`!'
        },
        mcqs: [
          { q: 'Three mandatory proof steps proving an algorithm correct via a **Loop Invariant**?', opts: ['Input, Process, Output', '**Initialization, Maintenance, Termination**', 'Init, Sort, Free', 'Base, Recurse, Pop'], ans: 1, exp: 'Base + inductive step + termination goal.' },
          { q: 'Why does half-open Binary Search `while (l < r)` with `m = (l + r) >> 1`, `l = m + 1`, `r = m` ALWAYS terminate?', opts: ['Random luck', 'Since `l < r`, `m` rounds down STRICTLY `< r`, so BOTH `l = m + 1` and `r = m` strictly shrink `r - l` by `>= 1`!', 'Arrays small', 'Skips ties'], ans: 1, exp: 'Rank function `r - l` strictly drops down to `0` (`l === r`).' },
          { q: 'Invariant broken if `Insertion Sort` skips `i = 0` vs `i = 1` vs starts `j = i`?', opts: ['No problem', 'At start of pass `i`, `arr[0..i-1]` MUST already be sorted; starting at `i = 1` satisfies initialization (`arr[0..0]` 1-element slice is trivially sorted)!', 'Always fails on 2 elements', 'Skips `arr[0]`'], ans: 1, exp: '1-element prefix is trivially sorted.' },
          { q: 'What quantity guarantees **Euclidean `gcd(a, b)`** terminates even without explicit loop limits?', opts: ['`a + b`', '**`b` is a strictly decreasing non-negative integer (`a % b < b`)** reaching `0`!', '`a * b`', 'Parity of `a`'], ans: 1, exp: 'Natural number well-ordering forces termination.' },
          { q: 'Useful invariant check to write inside `assert` tests while debugging tricky partitions?', opts: ['Check memory size', 'Verify **all elements `< lo` are `< pivot` and all `> hi` are `> pivot`** right inside the loop!', 'Print time', 'Disable tests'], ans: 1, exp: 'Self-checking invariants immediately expose off-by-one flips.' }
        ]
      },
      {
        id: 'alg-amortized-analysis',
        title: 'Amortized Complexity: Aggregate, Accounting & Potential Methods',
        chapterTitle: 'Chapter 1: Complexity & Recurrences',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Worst-case vs Average-case vs Amortized', 'Aggregate total-cost / N', 'Accounting prepaid credits', 'Binary Counter increment O(1) proof'],
        shortSummary: 'Distinguish **Average-Case** (probabilistic inputs!) from **Amortized** (worst-case deterministic sequence guarantee!) using Binary Counter & Multi-Pop proofs.',
        whyImportant: 'Calling QuickSort "amortized O(N log N)" is a common interview mistake — QuickSort is **expected/average** `O(N log N)` (probabilistic), whereas Union-Find & Dynamic Vector push are **Amortized** (worst-case over ANY input sequence)!',
        realWorldUse: 'Real-time runtime budgets, Union-Find proofs, Monotonic Stack `O(N)` bounds, and Splay Trees.',
        explanation: [
          '**Amortized `O(1)`** guarantees EVERY **sequence** of `M` adversarial operations costs `<= M * c` total even if ONE rare operation costs `O(N)`. **Average-case** assumes random input distribution (adversarial input can break QuickSort!).',
          'Classic **Binary Counter**: incrementing `0..2^k` flips bit `0` every step (`N`), bit `1` every `2` steps (`N/2`), bit `2` every `4` (`N/4`) -> total flips `< 2N` -> strictly **`O(1)` amortized** per increment!'
        ],
        howItWorks: 'Accounting method charges `2` coins per `0 -> 1` flip: 1 coin pays to set `1`, 1 coin sits on that bit cleanly paying its future `1 -> 0` reset later!',
        syntax: '// Accounting: 2 credits per push / bit-set -> zero negative bank balance ever!',
        keyRules: ['NEVER confuse **Randomized Average-Case** (QuickSort) with **Deterministic Amortized** (`vector.push_back`, `DSU`)!', 'Keep Accounting credit balance `>= 0` across ALL possible operations', 'Notice worst-case SINGLE call latency in amortized structures can still spike unless de-amortized'],
        commonMistakes: ['Saying "Hash Map is O(1) amortized for lookups too" (`lookup` is `O(1)` *expected average* under uniform hashes, whereas resize is amortized!)'],
        terminology: [
          { term: 'Aggregate Method', definition: 'Bounding total cost `T(N)` of N consecutive worst-case steps directly and dividing `T(N) / N`.' },
          { term: 'Accounting Method', definition: 'Assigning artificial higher prepaid prices to cheap operations so stored credit pays rare expensive resets.' }
        ],
        code: `function countBinaryFlips(steps) {
  let bits = 0, flips = 0;
  for (let s = 0; s < steps; s++) {
    let i = 0;
    while ((bits >> i) & 1) { bits &= ~(1 << i); flips++; i++; }
    bits |= 1 << i; flips++;
  }
  return { steps, flips, avgPerStep: Number((flips / steps).toFixed(2)) };
}
console.log(JSON.stringify(countBinaryFlips(16)));`,
        expectedOutput: `{"steps":16,"flips":31,"avgPerStep":1.94}`,
        lineByLine: [{ line: 'while ((bits >> i) & 1) { bits &= ~(1 << i); flips++; i++; }', explanation: '16 increments cause strictly 31 bit flips (`< 2 * 16`) = **1.94 flips/op (`O(1)` amortized)**!' }],
        exercise: {
          title: 'Multi-Pop Stack Aggregate Bound',
          question: 'Execute `push` 5 times, `multiPop(3)`, `push` 2 times, `multiPop(4)` counting total primitive ops (`<= 2 * pushes`) -> `"Pushes:7 Ops:14"`.',
          requirements: ['Track exact push count + pop count proving `Ops <= 2 * Pushes`'],
          starterCode: `function multiPopTrace() {\n  // return "Pushes:" + pushes + " Ops:" + ops\n}\nconsole.log(multiPopTrace());`,
          hint: 'Only popped items that were previously pushed can pop -> total ops = `7 pushes + 7 pops = 14`.',
          testCases: [{ input: '', expectedOutput: 'Pushes:7 Ops:14' }],
          solutionCode: `function multiPopTrace() {\n  const st = []; let pushes = 0, ops = 0;\n  const push = (x) => { st.push(x); pushes++; ops++; };\n  const mpop = (k) => { while (k-- > 0 && st.length) { st.pop(); ops++; } };\n  [1,2,3,4,5].forEach(push); mpop(3); [6,7].forEach(push); mpop(4);\n  return 'Pushes:' + pushes + ' Ops:' + ops;\n}\nconsole.log(multiPopTrace());`,
          solutionExplanation: 'Aggregate method proves arbitrary `multiPop(k)` mixes still average `<= 2` ops per operation (`O(1)` amortized).'
        },
        mcqs: [
          { q: 'Sharp distinction between **Amortized `O(1)`** vs **Average-Case `O(1)`**?', opts: ['No difference', '**Amortized** guarantees total sequence cost <= `c * N` on **ANY** adversarial input sequence; **Average-Case** assumes random/probabilistic inputs!', 'Average-case is faster', 'Amortized needs RNG'], ans: 1, exp: 'Amortized is a worst-case sequence guarantee!' },
          { q: 'Why do `N` increments on a Binary Counter flip strictly `< 2N` total bits even though `01111 -> 10000` flips all bits?', opts: ['Even steps skip bit 0', 'You can only flip a `1` back to `0` ONCE for every time it was previously flipped `0 -> 1`!', 'Mod 2 cancels', 'CPU caches bits'], ans: 1, exp: 'Every `1 -> 0` reset was pre-paid by its earlier `0 -> 1` set!' },
          { q: 'Wait: why is deterministic `vector.push()` **amortized O(1)** yet still risky inside a 60fps audio/robotics hard real-time loop?', opts: ['Not `O(1)`', 'A single individual resize step (`1M -> 2M`) takes `O(N)` milliseconds all at once, blowing single-frame deadlines!', 'Fails on floats', 'Never shrinks'], ans: 1, exp: 'Pre-allocate or double-buffer in hard real-time loops.' },
          { q: 'Total cost of `N` operations mixing `push(x)` and `multiPop(k)` on a stack?', opts: ['`O(N * K)` (`O(N^2)`)', '**`O(N)`** (`<= 2N` total pushes+pops because items cannot pop more times than pushed!)', '`O(N log N)`', '`O(log N)`'], ans: 1, exp: 'Aggregate amortized proof.' },
          { q: 'In Potential Method `c_hat_i = c_i + Phi(D_i) - Phi(D_{i-1})`, what invariant MUST potential function `Phi` keep?', opts: ['`Phi < 0`', '**`Phi(D_n) >= Phi(D_0)`** (so sum of amortized costs validly upper-bounds true sum!)', '`Phi === 100`', 'Exponential `Phi`'], ans: 1, exp: 'Starts at `Phi(D_0) = 0` and stays non-negative cleanly.' }
        ]
      },
      {
        id: 'alg-randomized-lasvegas',
        title: 'Randomized Algorithms: Las Vegas vs Monte Carlo',
        chapterTitle: 'Chapter 1: Complexity & Recurrences',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Las Vegas (always right, random time)', 'Monte Carlo (fixed time, tiny error prob)', 'Fisher-Yates uniform shuffle', 'Reservoir Sampling O(1) stream pick'],
        shortSummary: 'Contrast always-correct **Las Vegas** algorithms (Randomized QuickSort) with bounded-error **Monte Carlo** tests (Miller-Rabin) and exact **Reservoir Sampling**.',
        whyImportant: 'Shuffling decks naively (`i = 0..n-1` swap random `0..n-1`) biases permutations (`N^N` != divisible by `N!`) — **Fisher-Yates** avoids subtle bias!',
        realWorldUse: 'Uniform A/B bucketing, Miller-Rabin RSA prime checks, uniform log stream sampling (`Reservoir Sampling`), and Randomized QuickSelect.',
        explanation: [
          '**Las Vegas** ALWAYS outputs the exact right answer (`QuickSort` with random pivot — only runtime varies!). **Monte Carlo** finishes in deterministic bounded time with tiny probability of error (`Miller-Rabin` primality `< 4^-40` after 40 rounds!).',
          '**Fisher-Yates Shuffle** walks `i` from `n - 1` down to `1`, picking uniform `j` in **`[0 .. i]`** -> `n!` equally likely permutations! **Reservoir Sampling** picks 1 item uniformly from an unknown-length stream in `O(1)` space by keeping `i`-th item with probability **`1 / i`**.'
        ],
        howItWorks: 'Why `1 / i` Reservoir Sampling works: item `k` survives all future steps with prob `(1/k) * (k/(k+1)) * ... * ((n-1)/n) = 1 / n` identically for EVERY `k`!',
        syntax: 'for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }',
        keyRules: ['Use **Fisher-Yates** picking `j` inside `[0..i]`, NEVER `[0..n-1]`!', 'Keep `Reservoir Sampling` probability strictly `1 / i` (`count` seen so far) for exact uniform stream picks', 'Distinguish **Las Vegas** (0% wrong) vs **Monte Carlo** (`2^-k` wrong)'],
        commonMistakes: ['Writing `a.sort(() => Math.random() - 0.5)` to shuffle arrays (not uniform & non-transitive sort breaks engine invariants!)', 'Shuffling with `[0..n-1]` swaps (`N^N` outcomes cannot divide evenly into `N!`!)'],
        terminology: [
          { term: 'Las Vegas vs Monte Carlo', definition: 'Random runtime with exact output (`Las Vegas`) vs deterministic runtime with tiny bounded error (`Monte Carlo`).' },
          { term: 'Reservoir Sampling', definition: 'Single-pass `O(1)`-RAM algorithm picking `K` uniform random items from a stream of unknown total length.' }
        ],
        code: `// Deterministic mock verifying Reservoir telescoping probability 1/N across N=4
const n = 4;
const probOfItem2 = (1 / 2) * (2 / 3) * (3 / 4);
console.log('Uniform 1/N:', probOfItem2 === 1 / n, 'Val:', probOfItem2);`,
        expectedOutput: `Uniform 1/N: true Val: 0.25`,
        lineByLine: [{ line: 'const probOfItem2 = (1 / 2) * (2 / 3) * (3 / 4);', explanation: 'Telescoping product cancels `2, 3` leaving strictly `1 / 4 = 0.25` for EVERY stream item!' }],
        exercise: {
          title: 'Fisher-Yates Uniform Permutation Count Check',
          question: 'Verify `N! = 24` evenly divides `4^4 = 256` (`false` -> biased!) using `256 % 24 !== 0` cleanly -> log `"NaiveBiased: true"`.',
          requirements: ['Demonstrate mathematical divisibility proof for Fisher-Yates vs naive swaps'],
          starterCode: `const n4Factorial = 24, naiveOutcomes = 4 ** 4;\n// verify naiveOutcomes % n4Factorial !== 0`,
          hint: '`256 % 24 = 16 != 0` proves `N^N` swaps can NEVER map uniformly onto `N!` permutations.',
          testCases: [{ input: '', expectedOutput: 'NaiveBiased: true' }],
          solutionCode: `const n4Factorial = 24, naiveOutcomes = 4 ** 4;\nconsole.log('NaiveBiased:', naiveOutcomes % n4Factorial !== 0);`,
          solutionExplanation: 'Pigeonhole principle proves naive `[0..n-1]` swapping forces unequal outcome frequencies!'
        },
        mcqs: [
          { q: 'Mathematical flaw in shuffling an array by looping `i = 0..n-1` and swapping `i` with random `j in [0..n-1]`?', opts: ['Slow code', '`n^n` equally-likely swap paths CANNOT divide evenly into `n!` permutations (`27` paths into `6`!), making outputs biased!', 'Misses index `0`', 'Infinite loop'], ans: 1, exp: 'Fisher-Yates `[0..i]` generates strictly `n * (n-1) * ... * 1 = n!` paths cleanly!' },
          { q: 'Why NEVER shuffle JS/Python arrays via `arr.sort(() => Math.random() - 0.5)`?', opts: ['Invalid syntax', 'Violates strict weak ordering in Timsort/V8, producing strongly **biased distributions** and risking sorter weirdness!', 'Changes length', 'Sorts descending'], ans: 1, exp: 'Always write an explicit `O(N)` Fisher-Yates loop.' },
          { q: 'Classify **Randomized QuickSort** vs **Miller-Rabin Primality Check (`40 rounds`)**?', opts: ['Both Monte Carlo', '**QuickSort = Las Vegas** (always exact sort, random time); **Miller-Rabin = Monte Carlo** (fast bounded time, `< 4^-40` error)', 'Both Las Vegas', 'Opposite'], ans: 1, exp: 'Classic theoretical CS distinction.' },
          { q: 'At step `i` (`1`-indexed) in **Reservoir Sampling** of size `K = 1` over an unknown stream, exact replacement probability?', opts: ['`0.5` always', '**`1 / i`** (`Math.random() < 1 / i`)', '`1 / (i * i)`', '`0.1`'], ans: 1, exp: 'Telescopes cleanly to `1 / N` for every element regardless of stream length `N`.' },
          { q: 'For **Reservoir Sampling** keeping `K = 5` uniform samples out of an infinite stream, pick `i`-th item (`i > 5`) with probability?', opts: ['`1 / i`', '**`K / i` (`5 / i`)**, replacing a uniform random index `0..K-1`!', '`1 / K`', '`5 / N`'], ans: 1, exp: 'Generalizes `K = 1` cleanly in strictly `O(K)` memory.' }
        ]
      }
    ]
  },
  {
    id: 'alg-m2-greedy-backtrack',
    title: 'Module 2: Greedy Exchange Arguments & Backtracking Pruning',
    description: 'Prove greedy correctness via Exchange Arguments & Stays-Ahead proofs, master Backtracking, Branch & Bound, and Interval scheduling.',
    topics: [
      {
        id: 'alg-greedy-intervals',
        title: 'Greedy Exchange Proofs, Interval Partitioning & Huffman Coding',
        chapterTitle: 'Chapter 2: Greedy & Backtracking',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Greedy Stays-Ahead & Exchange proof', 'Meeting Rooms II (Min-Heap / Sweep)', 'Huffman optimal prefix-free encoding', 'Gas Station circular greedy'],
        shortSummary: 'Prove greedy algorithms airtight using Exchange Arguments and tackle **Meeting Rooms II** + **Huffman prefix codes**.',
        whyImportant: 'Unproven greedy guesses silently fail tricky edge cases — an Exchange Proof confirms no optimal answer can beat your greedy choice.',
        realWorldUse: 'Gzip/Deflate Huffman compression trees, airport runway/conference room scheduling (`Meeting Rooms II`), and task schedulers.',
        explanation: [
          'Two tools prove greedy solutions right: (1) **Stays Ahead** (at step `k`, greedy finishes `<=` any optimal alternative) and (2) **Exchange Argument** (swapping an optimal solution’s choice for the greedy choice never worsens cost!).',
          'In **Meeting Rooms II** (minimum simultaneous rooms needed): sort meetings by `start`, track end times in a **Min-Heap** (or sort separate `starts[]` and `ends[]` two-pointer sweep!) — reuse the earliest-ending room whenever `start >= earliestEnd`!'
        ],
        howItWorks: 'Sweep-line trick for Meeting Rooms II: sort `starts` and `ends` separately -> whenever `starts[i] < ends[j]`, allocate room (`rooms++`, `i++`); else reuse freed room (`j++`, `i++`).',
        syntax: 'if (starts[i] < ends[j]) rooms++; else j++; i++;',
        keyRules: ['Use Exchange Arguments before trusting greedy heuristics in interviews', 'Track **peak overlap depth** (sweep line or Min-Heap of ends) for Meeting Rooms II', 'Never confuse Max Non-Overlapping Meetings (`sort by end`) with Min Rooms Needed (`sort starts & ends`)'],
        commonMistakes: ['Assuming `Gas Station` needs `O(N^2)` simulation (`O(N)` reset: if `totalGas >= totalCost`, unique valid start exists right after cumulative tank dips `< 0`!)', 'Sorting only by `end` for Meeting Rooms II'],
        terminology: [
          { term: 'Exchange Argument', definition: 'Proof showing transforming any optimal solution toward the greedy choice never degrades optimality.' },
          { term: 'Prefix-Free Code', definition: 'Huffman binary tree property guaranteeing no codeword is a prefix of another, enabling unambiguous decoding.' }
        ],
        code: `function minMeetingRooms(intervals) {
  const starts = intervals.map((x) => x[0]).sort((a, b) => a - b);
  const ends = intervals.map((x) => x[1]).sort((a, b) => a - b);
  let rooms = 0, e = 0;
  for (let s = 0; s < starts.length; s++) {
    if (starts[s] < ends[e]) rooms++;
    else e++;
  }
  return rooms;
}
console.log('MinRooms:', minMeetingRooms([[0, 30], [5, 10], [15, 20]]));`,
        expectedOutput: `MinRooms: 2`,
        lineByLine: [{ line: 'if (starts[s] < ends[e]) rooms++; else e++;', explanation: 'Meeting `[5,10]` opens before `[0,30]` ends -> `2` rooms; `[15,20]` reuses `[5,10]`’s freed room cleanly!' }],
        exercise: {
          title: 'Circular Gas Station Starting Index (O(N))',
          question: 'Find unique starting gas station index (`3`) for `gas = [1, 2, 3, 4, 5], cost = [3, 4, 5, 1, 2]` in one `O(N)` pass.',
          requirements: ['Track `totalSurplus` and `tank`; reset `start = i + 1` whenever `tank < 0`'],
          starterCode: `function canCompleteCircuit(gas, cost) {\n  // return start index or -1\n}\nconsole.log(canCompleteCircuit([1,2,3,4,5], [3,4,5,1,2]));`,
          hint: 'If `total >= 0`, `start` succeeds uniquely (no need to wrap around and re-verify!).',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `function canCompleteCircuit(gas, cost) {\n  let total = 0, tank = 0, start = 0;\n  for (let i = 0; i < gas.length; i++) {\n    const diff = gas[i] - cost[i]; total += diff; tank += diff;\n    if (tank < 0) { start = i + 1; tank = 0; }\n  }\n  return total >= 0 ? start : -1;\n}\nconsole.log(canCompleteCircuit([1,2,3,4,5], [3,4,5,1,2]));`,
          solutionExplanation: 'If starting at `start` fails at `i`, NO station between `[start..i]` can succeed either, skipping straight to `i + 1`!'
        },
        mcqs: [
          { q: 'Exact property making **Huffman Codes** (`10`, `0`, `110`) decodable without delimiter commas between symbols?', opts: ['Alphabetical sort', '**Prefix-free leaf property** (all encoded symbols sit strictly at tree leaves, never prefixes of longer codes)!', 'Fixed 8-bit width', 'Checksum parity'], ans: 1, exp: 'Every bit prefix walks uniquely down to a leaf.' },
          { q: 'Why does skipping directly to `start = i + 1` in `Gas Station` work whenever `tank` drops `< 0` at `i`?', opts: ['Heuristics only', 'If you arrived at `k` (`start < k <= i`) with `>= 0` leftover fuel and STILL failed at `i`, starting empty at `k` has even LESS fuel so it MUST fail at or before `i`!', 'Needs sorting', 'Only works for `N = 5`'], ans: 1, exp: 'Greedy Exchange cuts `O(N^2)` simulation down to single `O(N)` sweep!' },
          { q: 'Optimal time complexity of **Meeting Rooms II** (`N` intervals)?', opts: ['`O(N)`', '**`O(N log N)`** (sorting starts & ends or Min-Heap of end times)', '`O(N^2)`', '`O(log N)`'], ans: 1, exp: 'Sweep after sorting runs linearly.' },
          { q: 'In **Fractional Knapsack** vs **Activity Selection**, why does sorting by `value / weight` descending ALWAYS win Fractional Knapsack?', opts: ['Random luck', 'Since continuous slices fit any remaining weight, every extra kilogram earns strictly maximum marginal value (`Exchange Argument`)!', 'Negative weights allowed', 'Works for 0/1 too'], ans: 1, exp: 'Divisibility removes packing-gap boundary penalties.' },
          { q: 'How does **Task Scheduler with Cooldown `n`** (`["A","A","A","B","B","B"], n = 2`) avoid explicit heap simulation in `O(N)`?', opts: ['Random schedule', 'Count max frequency `fMax` (`3`) and how many tasks tie `fMax` (`countMax = 2`) -> `Math.max(tasks.length, (fMax - 1) * (n + 1) + countMax)`!', 'Dynamic Programming', 'Union-Find'], ans: 1, exp: 'Fills `(fMax - 1)` frame slots of width `n + 1` cleanly.' }
        ]
      },
      {
        id: 'alg-backtracking',
        title: 'Backtracking & Branch-and-Bound Pruning',
        chapterTitle: 'Chapter 2: Greedy & Backtracking',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Branch-and-Bound cost pruning', 'N-Queens column/diagonal O(1) Sets', 'Word Search 2D backtracking', 'Symmetry breaking'],
        shortSummary: 'Trim massive exponential search trees cleanly using O(1) conflict bitsets and **Branch-and-Bound** cost upper bounds.',
        whyImportant: 'Unpruned search explores billions of hopeless branches; `O(1)` diagonal sets and optimistic bounds slash runtimes by orders of magnitude.',
        realWorldUse: 'SAT/SMT solvers, Travelling Salesperson branch-and-bound, Sudoku/N-Queens constraint engines.',
        explanation: [
          'In **N-Queens**, check attacks in **`O(1)`** (no board scans!): track `cols`, main diagonals **`r - c`**, and anti-diagonals **`r + c`** in boolean arrays/bitmasks!',
          '**Branch & Bound** tracks `bestCostSoFar`: at any partial node whose `currentCost + optimisticLowerBound >= bestCostSoFar`, prune that ENTIRE subtree immediately!'
        ],
        howItWorks: 'All cells sharing a `\\` diagonal satisfy constant `row - col`; all cells on a `/` diagonal satisfy constant `row + col`!',
        syntax: 'if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;',
        keyRules: ['Track diagonals via `r - c` and `r + c` cleanly in `O(1)`', 'Maintain strictly optimistic (underestimating for min) lower bounds in Branch & Bound', 'Sort candidates first so bounds prune early!'],
        commonMistakes: ['Scanning upward through the whole 2D chess matrix per queen placement (`O(N)` instead of `O(1)`)', 'Prune-checking `>= best` with an overestimating lower bound (accidentally dropping true optimum!)'],
        terminology: [
          { term: 'Branch & Bound', definition: 'DFS/BFS exploration discarding partial branches whose optimistic best completion cannot beat incumbent `best`.' },
          { term: 'Diagonal Invariants (r-c, r+c)', definition: 'Exact integer identifiers grouping chessboard diagonals in `O(1)` checks.' }
        ],
        code: `function countNQueens(n) {
  let ways = 0;
  const cols = new Set(), d1 = new Set(), d2 = new Set();
  function place(r) {
    if (r === n) { ways++; return; }
    for (let c = 0; c < n; c++) {
      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;
      cols.add(c); d1.add(r - c); d2.add(r + c);
      place(r + 1);
      cols.delete(c); d1.delete(r - c); d2.delete(r + c);
    }
  }
  place(0);
  return ways;
}
console.log('4-Queens:', countNQueens(4), '8-Queens:', countNQueens(8));`,
        expectedOutput: `4-Queens: 2 8-Queens: 92`,
        lineByLine: [{ line: 'if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;', explanation: 'Checks all vertical and both diagonal attack lines in constant `O(1)` time!' }],
        exercise: {
          title: 'Generate Valid Balanced Parentheses Count (Catalan)',
          question: 'Generate and count valid `N = 3` balanced parentheses pairs (`open < n`, `close < open`) -> `5` (`"((()))","(()())","(())()","()(())","()()()"`).',
          requirements: ['Prune invalid prefixes immediately via `close < open` invariant'],
          starterCode: `function genParens(n) {\n  // count valid combinations cleanly\n}\nconsole.log(genParens(3));`,
          hint: 'Only append `(` if `open < n`, and `)` if `close < open`.',
          testCases: [{ input: '', expectedOutput: '5' }],
          solutionCode: `function genParens(n) {\n  let cnt = 0;\n  const dfs = (o, c) => { if (o === n && c === n) { cnt++; return; } if (o < n) dfs(o + 1, c); if (c < o) dfs(o, c + 1); };\n  dfs(0, 0);\n  return cnt;\n}\nconsole.log(genParens(3));`,
          solutionExplanation: 'Produces exact Catalan count (`C_3 = 5`) pruning all unmatched closing branches early.'
        },
        mcqs: [
          { q: 'Exact `O(1)` invariant identifying every cell on the same `\\` diagonal as `(r, c)` in N-Queens?', opts: ['`r * c`', '**`r - c`** (and **`r + c`** identifies every `/` anti-diagonal!)', '`r / c`', '`r ^ c`'], ans: 1, exp: 'Incrementing both `r` and `c` by `+1` leaves `(r - c)` constant!' },
          { q: 'What MUST hold true for a Branch-and-Bound lower bound `lb(node)` on a minimization problem?', opts: ['Always overestimate `>= trueCost`', '**Never exceed the true cheapest completion (`lb(node) <= trueMinCost`)**, ensuring valid optima are never pruned!', 'Equal `0` always', 'Random'], ans: 1, exp: 'Admissible lower bounds preserve 100% exact optimality.' },
          { q: 'Why does `Generate Parentheses(n = 4)` generate ONLY `14` leaves instead of exploring all `2^8 = 256` bitstrings?', opts: ['Uses DP', 'Local constraint pruning (`open <= n` and `close <= open`) drops 95% of invalid branches immediately!', 'Loops linearly', 'Deduplicates strings'], ans: 1, exp: 'Matches the n-th Catalan number `C_n` cleanly.' },
          { q: 'Bug if **Word Search** on a 2D grid marks `board[r][c] = "#"` before recursing and forgets to restore `board[r][c] = origChar` afterward?', opts: ['No issue', 'Future branches & starting cells fail falsely thinking those cells were permanently erased!', 'Stack overflow', 'Duplicates answers'], ans: 1, exp: 'Backtracking state mutations MUST restore cleanly after recursion returns.' },
          { q: 'Cleanest symmetry-breaking optimization for **N-Queens** counting (`8-Queens`) cutting DFS work nearly in half?', opts: ['Skip odd columns', 'Search only columns `0 .. floor(N / 2) - 1` on row `0` and multiply by `2` (handling center column separately when `N` is odd)!', 'Skip row `N - 1`', 'Use QuickSort'], ans: 1, exp: 'Horizontal board reflection doubles symmetric placements.' }
        ]
      },
      {
        id: 'alg-dnc-closest-pair',
        title: 'Divide & Conquer: QuickSelect & Closest Pair Geometry',
        chapterTitle: 'Chapter 2: Greedy & Backtracking',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Randomized QuickSelect O(N)', 'Median-of-Medians guaranteed O(N)', 'Closest Pair of Points O(N log N)', '7-neighbor strip bounding proof'],
        shortSummary: 'Explore how QuickSelect finds k-th statistics in `O(N)` and why Closest Pair of Points only checks 7 strip neighbors in `O(N log N)`.',
        whyImportant: 'Demonstrates classic geometric Divide & Conquer pruning beyond basic sorting.',
        realWorldUse: 'Computational geometry collision bounds, fast median percentile sizing (`p50`/`p95`), and graphics.',
        explanation: [
          '**Randomized QuickSelect** runs partition (`O(N)`), inspects pivot rank `p`, and recurses strictly into ONE side (`T(n) = T(n/2) + n = Theta(N)` expected!).',
          'In **2D Closest Pair of Points**, split sorted `x` coordinates into halves (`d = min(d_L, d_R)`). Points inside the middle `2*d` strip sorted by `y` can contain at most **7 points within a `d x 2d` box**, proving strip scan runs strictly in **`O(N)` per merge -> `O(N log N)` total**!'
        ],
        howItWorks: 'Geometry proof: any two points inside one half ALREADY exceed distance `d`, packing at most 8 corner points across two `d x d` squares!',
        syntax: 'while (pivotIdx !== targetIdx) { narrow lo or hi in O(N) expected }',
        keyRules: ['Sort strip points cleanly without re-sorting `O(N log N)` per level (pass pre-sorted `y` lists) for strict `O(N log N)` Closest Pair', 'Randomize QuickSelect pivots to avoid `O(N^2)` sorted inputs', 'Compare **squared distances** (`dx^2 + dy^2`) to avoid slow/lossy `Math.sqrt` inside loops!'],
        commonMistakes: ['Re-calling `.sort()` on strip inside every level (`O(N log^2 N)` instead of `O(N log N)`)', 'Using deterministic `hi` pivot inside QuickSelect on sorted telemetry streams'],
        terminology: [
          { term: 'Squared Distance', definition: 'Comparing `dx*dx + dy*dy` monotonically in integer arithmetic without floating-point `sqrt` precision/cost.' },
          { term: 'Median of Medians (BFPRT)', definition: 'Deterministic pivot algorithm grouping into 5s guaranteeing strict worst-case `O(N)` QuickSelect.' }
        ],
        code: `function quickSelect(arr, kIdx) {
  const a = [...arr];
  let lo = 0, hi = a.length - 1;
  while (lo <= hi) {
    const p = lo + Math.floor(Math.random() * (hi - lo + 1));
    [a[p], a[hi]] = [a[hi], a[p]];
    let i = lo;
    for (let j = lo; j < hi; j++) if (a[j] <= a[hi]) { [a[i], a[j]] = [a[j], a[i]]; i++; }
    [a[i], a[hi]] = [a[hi], a[i]];
    if (i === kIdx) return a[i];
    if (i < kIdx) lo = i + 1; else hi = i - 1;
  }
  return -1;
}
console.log('Median:', quickSelect([40, 10, 30, 50, 20], 2));`,
        expectedOutput: `Median: 30`,
        lineByLine: [{ line: 'if (i === kIdx) return a[i]; if (i < kIdx) lo = i + 1; else hi = i - 1;', explanation: 'Recurses iteratively on ONE half only -> `O(N)` average (`Median = 30`).' }],
        exercise: {
          title: 'Closest Squared Euclidean Pair in 2D',
          question: 'Find minimum squared distance between points `[[0,0],[3,4],[1,1],[10,10]]` (`[0,0]` to `[1,1]` -> `2`).',
          requirements: ['Compute exact squared distance `dx*dx + dy*dy` cleanly'],
          starterCode: `function minDistSq(pts) {\n  // return minimum dx*dx + dy*dy across distinct pairs\n}\nconsole.log(minDistSq([[0,0],[3,4],[1,1],[10,10]]));`,
          hint: 'Minimum pair is `[0,0]` and `[1,1]` -> `1^2 + 1^2 = 2`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function minDistSq(pts) {\n  let best = Infinity;\n  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {\n    const dx = pts[i][0] - pts[j][0], dy = pts[i][1] - pts[j][1];\n    const d = dx * dx + dy * dy; if (d < best) best = d;\n  }\n  return best;\n}\nconsole.log(minDistSq([[0,0],[3,4],[1,1],[10,10]]));`,
          solutionExplanation: 'Exact integer squared distance avoids `Math.sqrt` rounding safely.'
        },
        mcqs: [
          { q: 'Why does **Randomized QuickSelect** achieve **`O(N)` expected time** while **QuickSort** takes `O(N log N)`?', opts: ['Uses Heap', 'QuickSelect discards the irrelevant half every partition (`N + N/2 + N/4 + ... < 2N`), whereas QuickSort recurses into BOTH halves!', 'Skips swaps', 'Uses `Set`'], ans: 1, exp: 'Halving a single side yields a geometric sum converging to `2N`.' },
          { q: 'In 2D Closest Pair Divide & Conquer, maximum strip points within vertical span `d` (`dy < d`) you ever need to check per point?', opts: ['`O(N)` all points', '**At most ~7 points** (packed inside two adjacent `d x d` half-boxes!)', '2 points', '`sqrt(N)` points'], ans: 1, exp: 'Proves the middle strip merge runs linearly `O(N)`!' },
          { q: 'Why compare **`dx^2 + dy^2`** instead of `Math.hypot(dx, dy)` inside geometric inner loops?', opts: ['Loops faster without sqrt + prevents float rounding ties on exact coordinates!', 'Allows negative distance', 'Reduces dimensions', 'Needed by Maps'], ans: 0, exp: '`x^2` preserves strict monotonicity for non-negative distances.' },
          { q: 'Which famous deterministic algorithm guarantees **`O(N)` WORST-CASE** QuickSelect using 5-element group medians?', opts: ['Counting Select', '**Median-of-Medians (`BFPRT`)**', 'TimSelect', 'AVL Select'], ans: 1, exp: 'Guarantees `>= 30%` discard per step even on adversarial inputs.' },
          { q: 'Does **QuickSelect** leave the rest of the array completely sorted around index `k`?', opts: ['Yes, fully sorted', '**No — only guarantees elements `[0..k-1] <= a[k] <= [k+1..n-1]` (unordered within left/right halves)!**', 'Sorts left half only', 'Sorts right half only'], ans: 1, exp: 'Partial partition avoids unnecessary sorting work.' }
        ]
      }
    ]
  },
  {
    id: 'alg-m3-dynamic-prog',
    title: 'Module 3: Dynamic Programming Deep Dive & State Optimization',
    description: 'Master DAG interpretation of DP, 2D Knapsack/Edit Distance, LIS O(N log N) patience sorting, and Interval/Tree DP patterns.',
    topics: [
      {
        id: 'alg-dp-2d',
        title: 'Dynamic Programming as Longest Paths in Subproblem DAGs',
        chapterTitle: 'Chapter 3: Dynamic Programming Proofs',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Topological ordering of DP states', '2D Edit Distance transitions', 'State compression to O(min(M,N))', 'Reconstructing chosen decisions'],
        shortSummary: 'View every DP table as a **Topological Order over an Acyclic Subproblem Graph** and reconstruct exact chosen paths back from tables.',
        whyImportant: 'Once you confirm dependencies form a **DAG** (no circular state references!), valid iteration order is guaranteed cleanly.',
        realWorldUse: 'Spellcheck Levenshtein Edit Distance, DNA sequence alignment, and financial portfolio scheduling.',
        explanation: [
          'If state `A` depends on `B` and `B` depends on `A`, memoization hits an **infinite cycle** (`use Graph Shortest Path instead of DP!`). Valid DP requires a **DAG** where topological evaluation (`for` loops!) runs cleanly from sinks upward.',
          'To print the **actual solution** (not just optimal score!), store a `choice` / `parent` pointer or backtrack diagonally through the finished `dp[][]` grid.'
        ],
        howItWorks: 'Edit Distance (`"horse" -> "ros"`): match moves diagonally with `+0`; mismatch tries `1 + min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1])` -> `3`.',
        syntax: 'dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);',
        keyRules: ['Verify state dependency graph has **zero cycles** before writing DP', 'Initialize row `0` and column `0` base costs cleanly (e.g. `dp[i][0] = i`, `dp[0][j] = j` in Edit Distance)', 'Reconstruct chosen items/edits by tracing backward from `dp[m][n]`'],
        commonMistakes: ['Leaving `dp[i][0] = 0` instead of `i` in Edit Distance (`horse -> ""` takes 5 deletes, NOT 0!)', 'Cyclic state transitions (`dist[u] = min(dist[v] + w)`) in undirected graphs treated as naive DP'],
        terminology: [
          { term: 'Subproblem DAG', definition: 'Directed Acyclic Graph where vertices are DP states and edges point to prerequisite sub-states.' },
          { term: 'Decision Backtracking', definition: 'Walking backward from `dp[m][n]` checking which branch produced the winning transition to emit actual moves.' }
        ],
        code: `function editDistance(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
    }
  }
  return dp[m][n];
}
console.log('Edit(horse, ros):', editDistance('horse', 'ros'));`,
        expectedOutput: `Edit(horse, ros): 3`,
        lineByLine: [{ line: 'for (let i = 0; i <= m; i++) dp[i][0] = i;', explanation: 'Deleting `i` chars cleanly matches empty string `""` in `i` ops.' }],
        exercise: {
          title: 'Grid Unique Paths with Obstacles',
          question: 'Count paths top-left -> bottom-right in 3x3 grid `[[0,0,0],[0,1,0],[0,0,0]]` (center `(1,1)` blocked!) -> `2`.',
          requirements: ['Set `dp[r][c] = 0` cleanly whenever `grid[r][c] === 1`'],
          starterCode: `function uniquePathsBlocked(g) {\n  // return path count bottom-right\n}\nconsole.log(uniquePathsBlocked([[0,0,0],[0,1,0],[0,0,0]]));`,
          hint: 'Compress to 1D row: `if (g[r][c] === 1) dp[c] = 0; else if (c > 0) dp[c] += dp[c - 1];`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function uniquePathsBlocked(g) {\n  const R = g.length, C = g[0].length, dp = new Array(C).fill(0);\n  dp[0] = g[0][0] === 0 ? 1 : 0;\n  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) {\n    if (g[r][c] === 1) dp[c] = 0;\n    else if (c > 0) dp[c] += dp[c - 1];\n  }\n  return dp[C - 1];\n}\nconsole.log(uniquePathsBlocked([[0,0,0],[0,1,0],[0,0,0]]));`,
          solutionExplanation: 'Computes paths around obstacle in `O(R * C)` time and only `O(C)` memory.'
        },
        mcqs: [
          { q: 'Fundamental requirement distinguishing problems solvable by **Dynamic Programming** from **Shortest Path in general Cyclic Graphs**?', opts: ['Non-negative weights', 'DP state transitions MUST form a **DAG (zero cycles!)** so topological evaluation completes cleanly!', 'Integers only', 'Sorted edges'], ans: 1, exp: 'Shortest path in cyclic graphs requires Bellman-Ford / Dijkstra, not simple DP.' },
          { q: 'Bug if **Levenshtein Edit Distance** skips `dp[i][0] = i` and leaves row/col `0` initialized to all `0`?', opts: ['Crashes', 'Transforming `"abcdef"` into empty `""` falsely reports cost **`0`** instead of **`6`** deletions!', 'Doubles cost', 'Breaks matches'], ans: 1, exp: 'Base boundary cases encode converting to/from empty prefixes.' },
          { q: 'How can 2D Edit Distance / LCS cut space from `O(M * N)` down to **`O(min(M, N))`**?', opts: ['Drop rows', 'Compute using ONLY **2 rolling 1D rows** (`prev` and `cur`) since row `i` reads only `i - 1` (put shorter string as columns)!', 'Use Binary Search', 'Sort strings'], ans: 1, exp: 'Note: if reconstructing the actual edit steps, you need the full table or Hirschberg’s D&C.' },
          { q: 'If `grid[0][0] === 1` (start cell itself is blocked!) in Unique Paths, what should return immediately?', opts: ['`1`', '**`0`**', '`-1`', '`Infinity`'], ans: 1, exp: 'Always verify obstacle status on both `(0, 0)` and `(R-1, C-1)`!' },
          { q: 'Why does `dp[r][c] = dp[r-1][c] + dp[r][c-1]` fail if the robot may move in ALL 4 directions (`up/left` too)?', opts: ['Too slow', 'Adds **cycles** into the state transition graph — needs BFS / Dijkstra / backtracking instead of 1-pass DP!', 'Wrong base case', 'Integer overflow'], ans: 1, exp: 'Restricted right/down moves guarantee a strict DAG!' }
        ]
      },
      {
        id: 'alg-dp-lis-patience',
        title: 'Longest Increasing Subsequence: O(N^2) DP vs O(N log N) Patience',
        chapterTitle: 'Chapter 3: Dynamic Programming Proofs',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Classic O(N^2) DP recurrence', 'Patience Sorting tails[] invariant', 'O(N log N) Binary Search replacement', 'Strict vs Non-decreasing bounds'],
        shortSummary: 'Upgrade classic Longest Increasing Subsequence (LIS) from `O(N^2)` DP down to blazing **`O(N log N)`** using Patience Sorting + Binary Search.',
        whyImportant: 'When `N = 100,000`, `O(N^2)` LIS times out (`10^10` ops) while Binary Search Patience `tails[]` finishes in ~20 ms!',
        realWorldUse: 'Version diff optimization, Russian Doll Envelopes 2D sorting, and chain scheduling.',
        explanation: [
          'Maintain `tails[k]` = **smallest possible ending value** of any increasing subsequence of length `k + 1`. Because `tails` stays **strictly sorted**, Binary Search finds the leftmost element `>= x` in `O(log N)` and replaces it (leaving a better smaller tail for future numbers!) or appends if `x` beats all!',
          'Note carefully: `tails` itself is **NOT necessarily a valid subsequence**, only `tails.length` gives exact optimal LIS length!'
        ],
        howItWorks: 'Dry run `[10, 9, 2, 5, 3, 7]`: `[10] -> [9] -> [2] -> [2, 5] -> [2, 3] -> [2, 3, 7]` (`length = 3`!).',
        syntax: '// Strictly increasing: first index with tails[m] >= x\n// Non-decreasing: first index with tails[m] > x',
        keyRules: ['Keep `tails` strictly increasing using lower-bound (`>= x`) for Strictly Increasing Subsequence', 'Switch to upper-bound (`> x`) cleanly if equal values (`[2, 2, 2]`) are allowed (`non-decreasing`)', 'Remember `tails.length` gives exact length; reconstruct elements via `parent[]` pointers if sequence items are needed'],
        commonMistakes: ['Returning `tails` directly assuming its contents form a valid subsequence (e.g. `[2, 5, 1]` leaves `tails = [1, 5]`, wrong order `[1,5]` instead of `[2,5]`!)', 'Sorting by `(w asc, h asc)` instead of `(w asc, h DESC)` in Russian Doll Envelopes!'],
        terminology: [
          { term: 'Patience Tails Array', definition: 'Monotonically sorted array where `tails[k]` tracks minimum ending value for a length-`k+1` LIS.' },
          { term: '2D Dominance (Envelopes)', definition: 'Sorting widths ASC and heights DESC so equal-width envelopes cannot nest inside each other during 1D height LIS.' }
        ],
        code: `function lengthOfLIS(nums) {
  const tails = [];
  for (const x of nums) {
    let l = 0, r = tails.length;
    while (l < r) { const m = (l + r) >> 1; if (tails[m] < x) l = m + 1; else r = m; }
    tails[l] = x;
  }
  return tails.length;
}
console.log('LIS:', lengthOfLIS([10, 9, 2, 5, 3, 7, 101, 18]));`,
        expectedOutput: `LIS: 4`,
        lineByLine: [{ line: 'if (tails[m] < x) l = m + 1; else r = m; tails[l] = x;', explanation: 'Replaces leftmost element `>= x` in `O(log N)` keeping tail values as small as possible (`[2,3,7,18]`, length `4`).' }],
        exercise: {
          title: '2D Russian Doll Envelopes LIS',
          question: 'Sort `[[5,4],[6,4],[6,7],[2,3]]` cleanly (`w` ASC, `h` DESC) and compute 1D `lengthOfLIS(heights)` -> `3`.',
          requirements: ['Break `w === w` ties by **height descending** so `6,4` and `6,7` cannot both match!'],
          starterCode: `function maxEnvelopes(env) {\n  // sort w ASC, h DESC, then run LIS on h\n}\nconsole.log(maxEnvelopes([[5,4],[6,4],[6,7],[2,3]]));`,
          hint: '`env.sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1])`, then standard LIS on `h`.',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `function maxEnvelopes(env) {\n  env.sort((a, b) => (a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1]));\n  const t = [];\n  for (const [, h] of env) { let l = 0, r = t.length; while (l < r) { const m = (l + r) >> 1; if (t[m] < h) l = m + 1; else r = m; } t[l] = h; }\n  return t.length;\n}\nconsole.log(maxEnvelopes([[5,4],[6,4],[6,7],[2,3]]));`,
          solutionExplanation: 'Descending height sort on equal width stops `[6,4] -> [6,7]` illegal equal-width nesting cleanly.'
        },
        mcqs: [
          { q: 'Runtime speedup upgrading LIS from classic nested DP to **Patience Binary Search (`tails[]`)** for `N = 100,000`?', opts: ['`O(N^2)` to `O(N)`', '**`O(N^2)` to `O(N log N)`**', '`O(2^N)` to `O(N^2)`', 'Same speed'], ans: 1, exp: 'Turns TLE `10^10` into sub-20ms `O(N log N)`.' },
          { q: 'Why CANNOT you return `tails` directly as an actual valid Longest Increasing Subsequence on `[3, 5, 1]`?', opts: ['Sorted descending', '`1` overwrites `3` cleanly (`tails = [1, 5]`), yet `1` appeared AFTER `5` in input — **only `tails.length` (`2`) is guaranteed exact!**', 'Drops duplicates', 'Missing `0`'], ans: 1, exp: 'Use `pos[]` + `prev[]` parent links to reconstruct the real items!' },
          { q: 'How do you tweak the Binary Search condition for **Longest Non-Decreasing** (`[2, 2, 3]` -> `3`)?', opts: ['Keep `tails[m] < x`', 'Switch strictly `<` to **`tails[m] <= x`** (`upper_bound`) so duplicates extend rather than overwrite!', 'Reverse array', 'Multiply by -1'], ans: 1, exp: 'Upper-bound places equal values strictly past earlier equals.' },
          { q: 'Why MUST **Russian Doll Envelopes** break width ties `a[0] === b[0]` by sorting **Height DESCENDING (`b[1] - a[1]`)**?', opts: ['Faster sort', 'Prevents 1D height LIS from nesting two envelopes sharing the EXACT SAME width (`[6, 4]` into `[6, 7]`)!', 'Smaller `tails`', 'Avoids negatives'], ans: 1, exp: 'Great trick reducing 2D strictly-increasing LIS to 1D LIS!' },
          { q: 'In `tails`, why does replacing `tails[l] = x` (`x <= oldTail`) NEVER break length `l + 1`?', opts: ['Array resizes', 'Any future number beating `oldTail` ALSO beats smaller `x`, strictly improving future extensibility!', 'Random replacement', 'Only holds for positive ints'], ans: 1, exp: 'Greedy invariant preserving minimal valid tails.' }
        ]
      },
      {
        id: 'alg-dp-interval-tree',
        title: 'Interval DP & Tree DP (Matrix Chain, Rerooting & House Robber III)',
        chapterTitle: 'Chapter 3: Dynamic Programming Proofs',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Length-increasing Interval DP loops', 'Splitting k in [i..j]', 'Post-Order Tree DP tuples', 'Two-pass Rerooting DP intuition'],
        shortSummary: 'Handle subproblems spanning `[i..j]` ranges (**Interval DP**) and hierarchical parent-child pairs (**Tree DP**).',
        whyImportant: 'Optimal Matrix/Polygon triangulation and Tree-based `take/skip` DP (`House Robber III`) appear frequently in advanced interviews.',
        realWorldUse: 'SQL Join-Order query planners (DP over relation subsets / chains!) and optimal AST / network tree optimization.',
        explanation: [
          '**Interval DP** computes `dp[i][j]` over contiguous slice `[i..j]` by looping strictly by **increasing length `len = 2..N`** so every smaller split `[i..k]` and `[k+1..j]` finishes beforehand!',
          '**Tree DP** (`House Robber III`) returns a 2-tuple `[withRoot, withoutRoot]` cleanly from each child in Post-Order: `withRoot = val + L[1] + R[1]`, `withoutRoot = Math.max(L[0], L[1]) + Math.max(R[0], R[1])`!'
        ],
        howItWorks: 'Matrix Chain `dp[i][j] = min_k(dp[i][k] + dp[k+1][j] + dims[i]*dims[k+1]*dims[j+1])` runs in `O(N^3)` instead of Catalan `O(4^N)`.',
        syntax: 'for (let len = 2; len <= n; len++) for (let i = 0; i + len - 1 < n; i++) { const j = i + len - 1; ... }',
        keyRules: ['Loop outer **length `len`** upward in Interval DP — NEVER loop naive `i = 0..n, j = i..n` if reading longer sub-intervals!', 'Return `[take, skip]` tuples in bottom-up Tree DP to compute choices cleanly in one `O(N)` walk', 'Check base length-1 intervals (`dp[i][i] = 0` or palindrome `true`) upfront'],
        commonMistakes: ['Writing naive `for (i = 0..n) for (j = i..n)` when `dp[i][j]` depends on `dp[i+1][j]` (not yet computed! Always loop `len` or `i` downward!)', 'Mixing up whether `skip` in Tree DP FORCES children to be taken (it allows `Math.max(take, skip)` on children!)'],
        terminology: [
          { term: 'Interval DP', definition: 'DP indexing `[left, right]` sub-segments ordered by increasing interval width `len = 1..N`.' },
          { term: 'Tree DP State Tuple', definition: 'Post-Order return pair `[incNode, excNode]` avoiding parent-child neighbor conflicts.' }
        ],
        code: `function robTree(node) {
  function dfs(n) {
    if (!n) return [0, 0];
    const [lTake, lSkip] = dfs(n.l), [rTake, rSkip] = dfs(n.r);
    return [n.v + lSkip + rSkip, Math.max(lTake, lSkip) + Math.max(rTake, rSkip)];
  }
  return Math.max(...dfs(node));
}
const root = { v: 3, l: { v: 2, r: { v: 3 } }, r: { v: 3, r: { v: 1 } } };
console.log('RobTreeMax:', robTree(root));`,
        expectedOutput: `RobTreeMax: 7`,
        lineByLine: [{ line: 'return [n.v + lSkip + rSkip, Math.max(lTake, lSkip) + Math.max(rTake, rSkip)];', explanation: 'If parent `n` is taken, children MUST skip; if `n` skips, children freely pick best (`3 + 3 + 1 = 7`)!' }],
        exercise: {
          title: 'Matrix Chain Multiplication Minimum Ops',
          question: 'Given matrix dimensions `[10, 30, 5, 60]` (`3` matrices: `10x30`, `30x5`, `5x60`), find min scalar multiplications (`4500`).',
          requirements: ['Interval DP looping `len = 2..n` and split `k` cleanly'],
          starterCode: `function matrixChain(d) {\n  // return min ops for matrices d.length - 1\n}\nconsole.log(matrixChain([10, 30, 5, 60]));`,
          hint: '`(A*B)*C` costs `10*30*5 + 10*5*60 = 1500 + 3000 = 4500`, beating `A*(B*C) = 27000`!',
          testCases: [{ input: '', expectedOutput: '4500' }],
          solutionCode: `function matrixChain(d) {\n  const n = d.length - 1, dp = Array.from({ length: n }, () => new Array(n).fill(0));\n  for (let len = 2; len <= n; len++) {\n    for (let i = 0; i <= n - len; i++) {\n      const j = i + len - 1; dp[i][j] = Infinity;\n      for (let k = i; k < j; k++) dp[i][j] = Math.min(dp[i][j], dp[i][k] + dp[k + 1][j] + d[i] * d[k + 1] * d[j + 1]);\n    }\n  }\n  return dp[0][n - 1];\n}\nconsole.log(matrixChain([10, 30, 5, 60]));`,
          solutionExplanation: 'Computes optimal parenthesization cleanly in `O(N^3)`.'
        },
        mcqs: [
          { q: 'Why MUST **Interval DP** (`Matrix Chain`, `Burst Balloons`) loop outer index by increasing interval **`len = 2..N`** instead of naive `i = 0..N`?', opts: ['Cleaner print', 'Evaluating `[i..j]` requires BOTH sub-intervals `[i..k]` and `[k+1..j]` (`dp[i+1][j]`!) to already be filled!', 'Avoids `0` index', 'Reduces to `O(N)`'], ans: 1, exp: 'Sorting loops by interval length honors topological DAG order!' },
          { q: 'Bug in **House Robber III (`Tree DP`)** if skipping parent `n` returns `nSkip = lTake + rTake` instead of **`Math.max(lTake, lSkip) + Math.max(rTake, rSkip)`**?', opts: ['No difference', 'Sometimes skipping a parent AND ALSO skipping one weak child pays MORE than forcing both children taken (`[4 -> 1 -> 2 -> 3]`: best picks `4` and `3`, skipping two middle nodes in a row)!', 'Crashes on null', 'Sorts nodes'], ans: 1, exp: 'Skipping parent leaves children *unconstrained*, never forcing them!' },
          { q: 'Time complexity of **Matrix Chain Multiplication / Burst Balloons** on `N` items via Interval DP?', opts: ['`O(N^2)`', '**`O(N^3)`** (`O(N^2)` states x `O(N)` split `k` loop)', '`O(N log N)`', '`O(2^N)`'], ans: 1, exp: 'Manageable up to `N ~ 300–500`.' },
          { q: 'Time & Space complexity of Post-Order **Tree DP** over `N` nodes?', opts: ['`O(N^2)`', '**`O(N)` time, `O(H)` call-stack space**', '`O(N log N)`', '`O(1)` space'], ans: 1, exp: 'Every node returns its state tuple once.' },
          { q: 'Real-world database component literally using **Interval / Subset DP** daily (`Selinger System R` optimizer)?', opts: ['WAL logger', '**SQL Query Join-Order Planner** choosing cheapest multi-table join tree!', 'Page checksum', 'Network socket'], ans: 1, exp: 'Choosing `(A join B) join C` vs `A join (B join C)` mirrors Matrix Chain cost minimization!' }
        ]
      }
    ]
  },
  {
    id: 'alg-m4-graphs-strings-np',
    title: 'Module 4: Shortest Paths, MST Cut Property, String Matching & NP-Completeness',
    description: 'Master Dijkstra, Bellman-Ford, Floyd-Warshall, Prim/Kruskal Cut Property, KMP & Rabin-Karp string algorithms, and P vs NP reductions.',
    topics: [
      {
        id: 'alg-greedy-dijkstra',
        title: 'Dijkstra & Bellman-Ford: Shortest Paths Theory & Negative Cycles',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Greedy non-negative edge invariant', 'Bellman-Ford V-1 passes & V-th cycle detection', '0-1 BFS Deque O(V+E)', 'SPFA worst-case caveat'],
        shortSummary: 'Contrast greedy Dijkstra (`>= 0` weights), Bellman-Ford (`V-1` passes handling negative edges & cycles), and `O(V + E)` **0-1 BFS**.',
        whyImportant: 'Choosing the exact shortest-path algorithm per edge constraint (`0/1`, `>= 0`, negative, all-pairs) prevents TLEs and subtle wrong answers.',
        realWorldUse: 'Currency arbitrage cycle detection (`Bellman-Ford`), network link routing, and maze zero-cost teleporters (`0-1 BFS`).',
        explanation: [
          '**Bellman-Ford** runs `V - 1` full passes relaxing EVERY edge (`O(V * E)`). If a **V-th pass** STILL shrinks any `dist[v]`, a **negative-weight cycle** is reachable!',
          'When weights are strictly `{0, 1}` (free vs cost-1 step), **0-1 BFS** with a **Deque** pushes `0`-weight edges to `front` and `1`-weight edges to `back`, solving shortest path in linear **`O(V + E)`** without a `log V` Heap!'
        ],
        howItWorks: 'Arbitrage FX loop: converting `USD -> EUR -> GBP -> USD` > `1.0` maps via `-Math.log(rate)` into a **negative-weight cycle** detected directly by Bellman-Ford!',
        syntax: '// Bellman-Ford: repeat (V - 1) times relaxing all E edges; V-th drop => Negative Cycle!',
        keyRules: ['Pick **BFS** for uniform `1`, **0-1 BFS Deque** for `{0, 1}`, **Dijkstra** for `>= 0`, **Bellman-Ford** for negative weights/cycles', 'Check `dist[u] !== Infinity` before relaxing `(u, v, w)` in Bellman-Ford!', 'Note Dijkstra’s greedy correctness breaks strictly whenever negative edges exist'],
        commonMistakes: ['Relaxing unreachable `Infinity + (-5)` edges in Bellman-Ford (turning unreachable nodes finite! Guard `if (dist[u] !== Infinity)`!)', 'Using BFS on `{0, 1}` weighted grids instead of 0-1 Deque BFS'],
        terminology: [
          { term: '0-1 BFS', definition: 'Linear `O(V + E)` shortest path using a Deque: `0`-weight pushes front, `1`-weight pushes back.' },
          { term: 'Negative Cycle Detection', definition: 'Checking whether a V-th Bellman-Ford edge pass still decreases any vertex distance.' }
        ],
        code: `function bellmanFord(n, edges, src) {
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  for (let i = 0; i < n - 1; i++) {
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  const hasNegCycle = edges.some(([u, v, w]) => dist[u] !== Infinity && dist[u] + w < dist[v]);
  return { dist, hasNegCycle };
}
console.log(JSON.stringify(bellmanFord(3, [[0,1,4],[1,2,-2],[2,0,-3]], 0)));`,
        expectedOutput: `{"dist":[-2,3,1],"hasNegCycle":true}`,
        lineByLine: [{ line: 'const hasNegCycle = edges.some(([u, v, w]) => dist[u] !== Infinity && dist[u] + w < dist[v]);', explanation: 'Cycle `0->1->2->0` sums `4 - 2 - 3 = -1` -> drops again on V-th check (`hasNegCycle: true`)!' }],
        exercise: {
          title: 'Run 0-1 BFS Deque on Mixed 0/1 Edges',
          question: 'Find shortest cost `0 -> 3` across directed edges `[[0,1,1],[0,2,0],[2,3,0],[1,3,1]]` -> `0` (`0->2->3`).',
          requirements: ['Use Deque push-front on weight `0`, push-back on weight `1` (`O(V + E)`)'],
          starterCode: `function zeroOneBFS(n, edges, src, dst) {\n  // deque: weight 0 unshift / head--, weight 1 push\n}\nconsole.log(zeroOneBFS(4, [[0,1,1],[0,2,0],[2,3,0],[1,3,1]], 0, 3));`,
          hint: 'Always push `0`-cost neighbors to the front and `1`-cost neighbors to the back.',
          testCases: [{ input: '', expectedOutput: '0' }],
          solutionCode: `function zeroOneBFS(n, edges, src, dst) {\n  const adj = Array.from({ length: n }, () => []), dist = new Array(n).fill(Infinity), dq = [src];\n  for (const [u, v, w] of edges) adj[u].push([v, w]);\n  dist[src] = 0;\n  while (dq.length) {\n    const u = dq.shift();\n    for (const [v, w] of adj[u]) if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; if (w === 0) dq.unshift(v); else dq.push(v); }\n  }\n  return dist[dst];\n}\nconsole.log(zeroOneBFS(4, [[0,1,1],[0,2,0],[2,3,0],[1,3,1]], 0, 3));`,
          solutionExplanation: 'Prioritizes free `0`-weight edges instantaneously (`0->2->3 = 0`) without heap sorting.'
        },
        mcqs: [
          { q: 'Guard needed on `if (dist[u] + w < dist[v])` inside **Bellman-Ford**?', opts: ['No guard needed', '**`dist[u] !== Infinity`** (prevents an unreachable vertex `Infinity - 10` from relaxing unrelated vertices!)', '`w >= 0`', '`v > u`'], ans: 1, exp: 'Only vertices actually reachable from `src` relax!' },
          { q: 'How many edges can ANY simple cycle-free shortest path in a `V`-vertex graph ever cross?', opts: ['`V`', '**At most `V - 1` edges** (hence Bellman-Ford needs strictly `V - 1` iterations)!', '`E`', '`V^2`'], ans: 1, exp: 'Crossing `>= V` edges implies repeating a vertex -> cycle!' },
          { q: 'Fastest asymptotic shortest-path algorithm when edge weights are strictly **`{0, 1}`**?', opts: ['Floyd-Warshall `O(V^3)`', '**0-1 BFS Deque (`O(V + E)`!)**', 'Bellman-Ford `O(V*E)`', 'Dijkstra `O((V+E) log V)`'], ans: 1, exp: 'Deque pushes keep frontier sorted monotonically (`0` / `1`) in `O(1)`!' },
          { q: 'How does finance detect **currency arbitrage cycles** (`product(rates) > 1.0`) using Bellman-Ford?', opts: ['Multiply weights directly', 'Set edge weight **`w = -Math.log(rate)`** so product `> 1` turns into sum **`< 0` (negative cycle!)**!', 'Sort rates', 'Use DFS'], ans: 1, exp: 'Logs turn multiplicative arbitrage cleanly into additive negative weights!' },
          { q: 'Complexity of **Floyd-Warshall** computing ALL-Pairs shortest paths (`V <= 400`) cleanly?', opts: ['`O(V^2)`', '**`O(V^3)` time, `O(V^2)` space** (looping intermediate pivot `k` strictly as the OUTERMOST loop!)', '`O(V * E)`', '`O(V log V)`'], ans: 1, exp: 'Remember: intermediate vertex `k` MUST be outermost loop (`for k -> for i -> for j`)!' }
        ]
      },
      {
        id: 'alg-mst-prims',
        title: 'Minimum Spanning Trees: Cut Property, Prim & Kruskal',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['MST Cut Property theorem', 'Kruskal sorted edges + Union-Find O(E log E)', 'Prim Priority Queue O((V+E) log V)', 'Dense vs Sparse MST choice'],
        shortSummary: 'Prove MST optimality via the **Cut Property** and implement both **Kruskal** (`O(E log E)` sparse) and **Prim** (`O(V^2)` / Heap dense).',
        whyImportant: 'Explains why BOTH Kruskal (global cheapest edge avoiding cycles) and Prim (cheapest boundary expansion) always converge to identical MST total weights!',
        realWorldUse: 'Fiber-optic layout wiring, cluster minimum-latency spanning topologies, and Euclidean clustering (`Single-Linkage`).',
        explanation: [
          '**The Cut Property**: Split vertices into ANY partition `(S, V - S)`. The **cheapest edge crossing that cut MUST belong to the Minimum Spanning Tree** (provided unique weights; tie-safe otherwise)!',
          'Both algorithms exploit this directly: **Kruskal** grows components sorted by weight via **Union-Find** (best for **Sparse** edge lists); **Prim** grows one vertex cloud `S` via a **Min-Heap** (beats Kruskal on **Dense** `E ~ V^2` matrices!).'
        ],
        howItWorks: 'Kruskal stops early as soon as `edgesUsed === V - 1` (`spanning tree complete!`); if `edgesUsed < V - 1` at the end, graph is disconnected!',
        syntax: 'edges.sort((a, b) => a[2] - b[2]); for (const [u, v, w] of edges) if (dsu.union(u, v)) total += w;',
        keyRules: ['Verify `edgesUsed === V - 1` after Kruskal/Prim to detect disconnected graphs safely', 'Pick **Kruskal** for sparse graphs (`O(E log E)`) and **Prim** for dense complete graphs (`O(V^2)` matrix without heap)', 'Remember MST edges are UNDIRECTED'],
        commonMistakes: ['Running Kruskal on directed graphs expecting a Minimum Directed Arborescence (`Edmonds algorithm` needed instead!)', 'Forgetting `V - 1` edge count early exit check when checking connectivity'],
        terminology: [
          { term: 'Cut Property', definition: 'Theorem proving the lightest edge bridging any two disjoint vertex partitions is safe for MST inclusion.' },
          { term: 'Spanning Tree', definition: 'Connected acyclic subgraph spanning ALL `V` vertices using strictly `V - 1` edges.' }
        ],
        code: `function kruskalMST(n, edges) {
  edges.sort((a, b) => a[2] - b[2]);
  const p = Array.from({ length: n }, (_, i) => i);
  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));
  let cost = 0, used = 0;
  for (const [u, v, w] of edges) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) { p[rv] = ru; cost += w; if (++used === n - 1) break; }
  }
  return used === n - 1 ? cost : -1;
}
console.log('MST Cost:', kruskalMST(4, [[0,1,10],[0,2,6],[0,3,5],[1,3,15],[2,3,4]]));`,
        expectedOutput: `MST Cost: 19`,
        lineByLine: [{ line: 'if (ru !== rv) { p[rv] = ru; cost += w; if (++used === n - 1) break; }', explanation: 'Picks `[2,3,4]`, `[0,3,5]`, `[0,1,10]` (`4 + 5 + 10 = 19`), skipping `[0,2,6]` cycle cleanly!' }],
        exercise: {
          title: 'Prim Min-Heap MST Builder',
          question: 'Implement Prim’s algorithm from node `0` on `4` nodes `[[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]]` returning min cost `6` (`1 + 2 + 3`).',
          requirements: ['Use `visited` set + cheapest crossing edge frontier'],
          starterCode: `function primMST(n, edges) {\n  // grow visited set via cheapest boundary edge\n}\nconsole.log(primMST(4, [[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]]));`,
          hint: 'Start at `0` (`cost = 0, visited = {0}`); each step push `[w, nb]` and pop min unvisited.',
          testCases: [{ input: '', expectedOutput: '6' }],
          solutionCode: `function primMST(n, edges) {\n  const adj = Array.from({ length: n }, () => []);\n  for (const [u, v, w] of edges) { adj[u].push([w, v]); adj[v].push([w, u]); }\n  const vis = new Uint8Array(n), pq = [[0, 0]]; let cost = 0, cnt = 0;\n  while (pq.length && cnt < n) {\n    pq.sort((a, b) => a[0] - b[0]);\n    const [w, u] = pq.shift();\n    if (vis[u]) continue;\n    vis[u] = 1; cost += w; cnt++;\n    for (const [nw, v] of adj[u]) if (!vis[v]) pq.push([nw, v]);\n  }\n  return cnt === n ? cost : -1;\n}\nconsole.log(primMST(4, [[0,1,1],[0,2,4],[1,2,2],[1,3,5],[2,3,3]]));`,
          solutionExplanation: 'Expands `0 -(1)-> 1 -(2)-> 2 -(3)-> 3` via Cut Property giving total cost `6`.'
        },
        mcqs: [
          { q: 'Fundamental theorem proving BOTH **Kruskal** and **Prim** always produce optimal Minimum Spanning Trees?', opts: ['Master Theorem', '**The Cut Property** (cheapest edge across any `(S, V-S)` partition safely joins MST!)', 'Cook-Levin Theorem', 'Handshake Lemma'], ans: 1, exp: 'Both algorithms exclusively pick cheapest cut-crossing edges.' },
          { q: 'Edge count of ANY spanning tree connecting `V = 500` cities?', opts: ['`500`', '**`499` (`V - 1`)**', '`1,000`', '`250`'], ans: 1, exp: 'Adding 1 more edge (`V` edges) MUST close a cycle.' },
          { q: 'Between **Kruskal** and **Prim (Array/Adjacency Matrix)** on a **complete dense graph** (`V = 2,000, E = 2,000,000`), which runs faster?', opts: ['Kruskal sorting 2M edges (`O(E log E)`)', '**Prim (`O(V^2)` without a heap)** touching `4M` cells vs sorting `2M` edges cleanly!', 'Identical', 'Bellman-Ford'], ans: 1, exp: 'Prim `O(V^2)` beats Kruskal `O(E log E)` when `E ~ V^2`!' },
          { q: 'Does a Minimum Spanning Tree ALSO guarantee the shortest path from vertex `0` to vertex `u`?', opts: ['Yes always', '**No!** MST minimizes **TOTAL edge sum**, whereas Dijkstra minimizes **root-to-each-node path sums**!', 'Only on unweighted graphs', 'Only in Prim'], ans: 1, exp: 'Triangle `(0-1:3, 0-2:3, 1-2:2)`: MST skips `(0-2)` for total `5`, giving path `0->1->2 = 5` instead of direct `3`!' },
          { q: 'How do you compute a **Maximum Spanning Tree** trivially with Kruskal without changing the algorithm logic?', opts: ['Use DFS', '**Sort edges DESCENDING** by weight (or negate weights `-w`)!', 'Invert Union-Find', 'Add `100`'], ans: 1, exp: 'Heaviest cut-crossing edges maximize total spanning weight.' }
        ]
      },
      {
        id: 'alg-kmp-rabinkarp',
        title: 'Linear String Matching: KMP Prefix Function & Rabin-Karp Hashing',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Naive O(N*M) backtracking cost', 'KMP LPS Longest Proper Prefix-Suffix', 'Guaranteed O(N + M) KMP scan', 'Rabin-Karp Rolling Hash collision verification'],
        shortSummary: 'Eliminate quadratic text backtracking in substring matching using **KMP LPS fallback tables (`O(N + M)`)** and **Rabin-Karp Rolling Hashes**.',
        whyImportant: 'Repeated patterns like `"aaaa...ab"` force naive string searches to re-scan `N*M` characters cleanly avoided by KMP and Rolling Hashes.',
        realWorldUse: 'Plagiarism detectors (`Rabin-Karp` multi-pattern), `grep`/IDE find engines, and DNA sequence alignment.',
        explanation: [
          '**KMP (`Knuth-Morris-Pratt`)** precomputes `lps[i]` (longest proper prefix of `pat[0..i]` that is ALSO a suffix). On mismatch at `j > 0`, jump **`j = lps[j - 1]`** without EVER stepping text pointer `i` backward (`O(N + M)` worst-case guaranteed!).',
          '**Rabin-Karp** computes a sliding polynomial **Rolling Hash** modulo a large prime `P` (`O(1)` shift per character) — on hash equality, ALWAYS verify exact character equality (`===`) to guard against hash collisions!'
        ],
        howItWorks: 'Dry run KMP `pat = "ABABC"`: `lps = [0, 0, 1, 2, 0]`. Matching `"ABAB"` then hitting mismatch at `C` hops `j = lps[3] = 2` (`"AB"` stays matched!).',
        syntax: 'while (j > 0 && pat[i] !== pat[j]) j = lps[j - 1];',
        keyRules: ['KMP text cursor `i` NEVER decrements — guarantees `O(N + M)` worst case', 'ALWAYS verify characters explicitly on Rabin-Karp hash hits (avoid collision false positives!)', 'Use two moduli (**Double Hashing**) in competitions to crush birthday-paradox collision risk'],
        commonMistakes: ['Using an `if` instead of `while (j > 0 && ...)` during KMP fallback (misses multi-hop prefix fallbacks!)', 'Trusting single 32-bit hash equality blindly without exact string verification in Rabin-Karp'],
        terminology: [
          { term: 'LPS (Failure Function)', definition: 'Array storing longest proper prefix-suffix length per pattern index enabling zero-backtrack skips.' },
          { term: 'Rolling Hash', definition: 'Sliding window hash updating outgoing & incoming character in `O(1)` time.' }
        ],
        code: `function kmpSearch(text, pat) {
  const lps = new Array(pat.length).fill(0);
  for (let i = 1, len = 0; i < pat.length; ) {
    if (pat[i] === pat[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  const hits = [];
  for (let i = 0, j = 0; i < text.length; ) {
    if (text[i] === pat[j]) { i++; j++; if (j === pat.length) { hits.push(i - j); j = lps[j - 1]; } }
    else if (j > 0) j = lps[j - 1];
    else i++;
  }
  return hits;
}
console.log('Hits:', kmpSearch('ababcabcabababd', 'ababd').join(','));`,
        expectedOutput: `Hits: 10`,
        lineByLine: [{ line: 'else if (j > 0) j = lps[j - 1]; else i++;', explanation: 'Text index `i` strictly moves forward (`0..N-1`), matching `ababd` at index `10` in `O(N + M)`!' }],
        exercise: {
          title: 'Compute KMP LPS Table Only',
          question: 'Build and print KMP `lps` array for `"aabaaac"` (`"0,1,0,1,2,2,0"`).',
          requirements: ['Use `while`/`len = lps[len - 1]` multi-step fallback cleanly!'],
          starterCode: `function buildLPS(p) {\n  // return LPS array\n}\nconsole.log(buildLPS('aabaaac').join(','));`,
          hint: 'Notice at `p[5] = "a"`, `len` falls back from `2 -> 1` cleanly where `a === a` gives `lps[5] = 2`!',
          testCases: [{ input: '', expectedOutput: '0,1,0,1,2,2,0' }],
          solutionCode: `function buildLPS(p) {\n  const lps = new Array(p.length).fill(0);\n  for (let i = 1, len = 0; i < p.length; ) {\n    if (p[i] === p[len]) lps[i++] = ++len;\n    else if (len > 0) len = lps[len - 1];\n    else lps[i++] = 0;\n  }\n  return lps;\n}\nconsole.log(buildLPS('aabaaac').join(','));`,
          solutionExplanation: 'Computes exact failure fallback jumps in `O(M)` time.'
        },
        mcqs: [
          { q: 'Bug in KMP if you write `if (j > 0) j = lps[j - 1]; i++;` (advancing `i++` simultaneously on mismatch fallback)?', opts: ['No issue', 'You skip comparing `text[i]` against the new fallback `pat[j]`! Only advance `i++` when `j === 0` fails!', 'Sorts `lps`', 'Slows runtime'], ans: 1, exp: 'Fallback `j = lps[j - 1]` MUST re-compare the exact same `text[i]`!' },
          { q: 'Worst-case vs Expected runtime of **Rabin-Karp** (`N` text, `M` pattern)?', opts: ['`O(N + M)` worst always', '**`O(N + M)` expected**, `O(N * M)` theoretical worst-case if hashes collide at every offset & trigger verification!', '`O(log N)`', '`O(N^2)` expected'], ans: 1, exp: 'KMP guarantees `O(N + M)` worst-case deterministically; Rabin-Karp shines on **2D/multi-pattern** hashing!' },
          { q: 'Why MUST Rabin-Karp compare characters (`text.slice(i, i + m) === pat`) on hash match?', opts: ['JS syntax rule', 'Distinct strings can collide to the exact same modulo hash (**spurious hit**)!', 'Clears memory', 'Faster math'], ans: 1, exp: 'Rolling hash filters out 99.9999% of non-matches, exact check guarantees 100% accuracy.' },
          { q: 'In `"aabaaac"`, why does `lps[5]` equal `2` (NOT `0`) even after `"aab"` fails `"aaa"`?', opts: ['Random value', '`len` stepped back `2 -> lps[1] = 1`, matching `p[1]("a") === p[5]("a")`, forming suffix `"aa"` of length `2`!', 'Off by one', 'Length of string'], ans: 1, exp: 'Iterative fallback handles overlapping borders cleanly.' },
          { q: 'Smartest KMP application checking if string `b` is a cyclic rotation of `a` (`"abcde"` -> `"cdeab"`) in `O(N)`?', opts: ['Sort characters', 'Verify **`a.length === b.length`** AND **`(a + a)` contains `b`** using KMP!', 'Use Trie', 'BFS rotations'], ans: 1, exp: 'Every rotation of `a` sits contiguously inside `a + a`!' }
        ]
      },
      {
        id: 'alg-p-np-reductions',
        title: 'Complexity Classes: P, NP, NP-Complete & Approximation Strategy',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['P (polynomial solve) vs NP (polynomial verify)', 'NP-Hard & NP-Complete reductions (SAT -> 3-SAT -> Clique/VC)', 'Pseudo-polynomial (0/1 Knapsack W)', 'Heuristics & 2-Approximation algorithms'],
        shortSummary: 'Understand `P`, `NP`, `NP-Complete`, why 0/1 Knapsack `O(N*W)` is pseudo-polynomial, and how engineers solve NP-hard problems in practice.',
        whyImportant: 'Saves teams from burning weeks trying to invent an impossible exact `O(N^2)` solution for TSP, Graph Coloring, or Bin Packing!',
        realWorldUse: 'Delivery truck routing (`TSP` 2-opt/Christofides), cloud container bin packing, and compiler register allocation (`Graph Coloring`).',
        explanation: [
          '**`P`**: problems solvable in polynomial time (`O(N^k)`). **`NP`**: problems whose candidate solution can be **VERIFIED** in polynomial time (every `P` is inside `NP`!).',
          '**`NP-Complete`** (`SAT`, `3-SAT`, `Travelling Salesperson Decision`, `Vertex Cover`, `Subset Sum`) sits at the intersection of `NP` and `NP-Hard`: if ANY NP-Complete problem ever gets a polynomial solver, ALL `NP` problems collapse into `P`! Note **`0/1 Knapsack O(N * W)`** is **pseudo-polynomial** because `W` is exponential in the bit-length (`log2 W`) of input capacity `W`!'
        ],
        howItWorks: 'Practical engineering playbook for NP-Complete tasks: (1) Exact DP/Backtrack if `N <= 20`, (2) Approximation (`Vertex Cover` greedy 2-approx picking both endpoints of maximal matching!), (3) ILP/SAT solvers (`Z3`, `OR-Tools`), (4) Local heuristics.',
        syntax: '// Vertex Cover 2-Approximation: pick any uncovered edge (u, v) -> add BOTH u & v to cover!',
        keyRules: ['Verify whether small `N` or small weights permit exact DP / Meet-in-the-Middle before switching to heuristics', 'Remember **2-Approximation** (`<= 2x OPT`) for unweighted Vertex Cover by pairing unmatched edges', 'Distinguish **Shortest Simple Path** (Euler = `P`, Shortest unweighted = `P`) from **Longest Simple Path** (`NP-Complete`!)'],
        commonMistakes: ['Saying "NP means Non-Polynomial" (`NP` stands for **Nondeterministic Polynomial** time!)', 'Thinking `O(N * W)` Knapsack solves P = NP (`W` is numeric value, exponential in `log2 W` input bits!)'],
        terminology: [
          { term: 'Pseudo-Polynomial', definition: 'Runtime polynomial in the numeric *magnitude* (`W`) rather than the bit-length (`log W`) encoding `W`.' },
          { term: 'Polynomial Reduction (A <=p B)', definition: 'Converting any instance of A into B in poly-time, proving B is at least as hard as A.' }
        ],
        code: `// 2-Approximation Vertex Cover: covers all edges in O(V+E) guaranteed <= 2 * OPT
function approxVertexCover(edges) {
  const cover = new Set();
  for (const [u, v] of edges) {
    if (!cover.has(u) && !cover.has(v)) { cover.add(u); cover.add(v); }
  }
  return cover.size;
}
console.log('ApproxVC:', approxVertexCover([[0,1],[1,2],[2,3],[3,4]]));`,
        expectedOutput: `ApproxVC: 4`,
        lineByLine: [{ line: 'if (!cover.has(u) && !cover.has(v)) { cover.add(u); cover.add(v); }', explanation: 'Every picked edge `(u, v)` shares no endpoints with others, so `OPT` needs `>= 1` per edge -> taking both guarantees `<= 2 * OPT`!' }],
        exercise: {
          title: 'Verify Polynomial-Time Certificate for 3-SAT (NP Verifier)',
          question: 'Verify boolean assignment `{x1:true, x2:false, x3:true}` against 3-SAT CNF `[(x1 || !x2 || x3), (!x1 || x2 || x3)]` in linear time (`true`).',
          requirements: ['Check every clause has >= 1 true literal in `O(clauses)`'],
          starterCode: `function verify3SAT(assign, clauses) {\n  // return true iff every clause evaluates true\n}\nconsole.log(verify3SAT({ x1: true, x2: false, x3: true }, [['x1','!x2','x3'], ['!x1','x2','x3']]));`,
          hint: 'For `!v`, invert `assign[v.slice(1)]`.',
          testCases: [{ input: '', expectedOutput: 'true' }],
          solutionCode: `function verify3SAT(assign, clauses) {\n  const evalLit = (l) => l.startsWith('!') ? !assign[l.slice(1)] : Boolean(assign[l]);\n  return clauses.every((c) => c.some(evalLit));\n}\nconsole.log(verify3SAT({ x1: true, x2: false, x3: true }, [['x1','!x2','x3'], ['!x1','x2','x3']]));`,
          solutionExplanation: 'Finding an assignment is NP-Complete, yet **verifying** a candidate takes deterministic linear time (`NP`).'
        },
        mcqs: [
          { q: 'What does **"NP"** stand for in Complexity Theory (NOT "Non-Polynomial"!)?', opts: ['Negative Polynomial', '**Nondeterministic Polynomial time** (candidate solutions are VERIFIABLE in polynomial time!)', 'Numeric Proof', 'Nested Problem'], ans: 1, exp: 'Every `P` problem automatically sits inside `NP` too.' },
          { q: 'Why does `O(N * W)` Dynamic Programming for **0/1 Knapsack** NOT imply `P = NP`?', opts: ['Approximation only', '`W` can equal `2^100` (encoded in only `100` input bits), so `O(N * W)` is **exponential in bit-length** (**Pseudo-Polynomial**)!', 'Only works on strings', 'Ignores values'], ans: 1, exp: 'True polynomial runs in `O(poly(N, log W))`.' },
          { q: 'Notice TWO seemingly similar graph problems where ONE is in `P` and the OTHER is **`NP-Complete`**?', opts: ['BFS vs DFS', '**Shortest Simple Path (`P`) vs Longest Simple Path (`NP-Complete`)** (or `2-SAT` in `P` vs `3-SAT` `NP-Complete`)!', 'QuickSort vs MergeSort', 'Min-Heap vs Max-Heap'], ans: 1, exp: 'Negative cycles/longest simple path reduces directly from Hamiltonian Path!' },
          { q: 'What does a polynomial-time reduction **`3-SAT <=p CLIQUE`** prove?', opts: ['`3-SAT` is harder than `CLIQUE`', '**`CLIQUE` is at least as hard as `3-SAT`** (if `CLIQUE` is easy, `3-SAT` becomes easy too)!', 'Both are in `P`', '`CLIQUE` takes `O(1)`'], ans: 1, exp: 'Always reduce **FROM known hard problem -> TO target problem**!' },
          { q: 'Exact **approximation guarantee** of picking BOTH endpoints `(u, v)` of uncovered edges for **Vertex Cover**?', opts: ['Exact optimal', '**`2-Approximation`** (`cover.size <= 2 * OPT` ALWAYS in `O(V + E)`!)', '`O(N)` factor worse', 'Fails on trees'], ans: 1, exp: 'Note: `Min-Cost Set Cover` generalizes worse (`ln N`), while Metric TSP allows `1.5x` Christofides!' }
        ]
      },
      {
        id: 'alg-two-pointers-sliding',
        title: 'Two Pointers & Sliding Window Formal Correctness',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Monotonicity requirement proof', 'Why left never steps backward', 'Subarrays with at most K distinct (`exact(K) = atMost(K) - atMost(K-1)`)', '3Sum O(N^2) deduplication'],
        shortSummary: 'Prove mathematically why Two Pointers / Sliding Window collapses `O(N^2)` scans to `O(N)` and decompose **`exact(K)`** into `atMost(K) - atMost(K-1)`.',
        whyImportant: 'Counting subarrays with **EXACTLY `K` distinct elements** cannot be done by 1 simple window cleanly — yet **`atMost(K) - atMost(K - 1)`** solves it cleanly in `O(N)`!',
        realWorldUse: 'Rate-limiting burst counts, stream analytics windows, and multi-condition sequence pairing.',
        explanation: [
          "For monotonic predicates (`if [l..r] is invalid, [l..r+1] is ALSO invalid`), advancing `l` never skips valid optimal substrings inside `[l'..r]` for earlier `r`.",
          'Exact distinct subarrays trick: a single window shrinks unpredictably on exact `=== K`, whereas `countAtMost(K)` adds **`r - l + 1`** new valid subarrays ending at `r` -> **`atMost(K) - atMost(K - 1)`** gives exact `=== K` cleanly in linear `O(N)`!'
        ],
        howItWorks: 'Every index `r` ending a valid `<= K` window `[l..r]` contributes `(r - l + 1)` valid suffixes: `[r]`, `[r-1..r]`, ..., `[l..r]`.',
        syntax: 'exactK(nums, k) = atMost(nums, k) - atMost(nums, k - 1);',
        keyRules: ['Verify predicate monotonicity before using Sliding Window', 'Decompose `exact(K)` cleanly via `atMost(K) - atMost(K - 1)`', 'Skip duplicate `a[i] === a[i-1]` in sorted `3Sum` without skipping valid repeated elements within one tuple!'],
        commonMistakes: ['Attempting direct 1-window shrinking on "Exactly K Distinct"', 'Skipping duplicates inside `3Sum` BEFORE processing the first occurrence (`i === 0` or `l === i + 1`)'],
        terminology: [
          { term: 'AtMost Decomposition', definition: 'Subtracting `atMost(K - 1)` from `atMost(K)` to count exact-`K` monotonic windows in `O(N)`.' },
          { term: '3Sum Deduplication', definition: 'Advancing sorted pointers past adjacent duplicates cleanly after matching/anchor assignment.' }
        ],
        code: `function atMostK(nums, k) {
  const freq = new Map();
  let l = 0, total = 0;
  for (let r = 0; r < nums.length; r++) {
    freq.set(nums[r], (freq.get(nums[r]) || 0) + 1);
    while (freq.size > k) {
      const c = freq.get(nums[l]) - 1;
      if (c === 0) freq.delete(nums[l]); else freq.set(nums[l], c);
      l++;
    }
    total += r - l + 1;
  }
  return total;
}
console.log('Exact2:', atMostK([1, 2, 1, 2, 3], 2) - atMostK([1, 2, 1, 2, 3], 1));`,
        expectedOutput: `Exact2: 7`,
        lineByLine: [{ line: 'total += r - l + 1;', explanation: 'Adds all valid subarrays ending at `r` with `<= K` distinct elements (`12 - 5 = 7` exact-2 subarrays!).' }],
        exercise: {
          title: 'Two Pointers Container With Most Water',
          question: 'Compute maximum area between vertical lines `[1, 8, 6, 2, 5, 4, 8, 3, 7]` (`49`) moving the shorter pointer inward in `O(N)`.',
          requirements: ['Move `height[l] < height[r] ? l++ : r--` cleanly'],
          starterCode: `function maxWater(h) {\n  // greedy two pointers from [0, n-1]\n}\nconsole.log(maxWater([1, 8, 6, 2, 5, 4, 8, 3, 7]));`,
          hint: 'Moving the taller wall can ONLY shrink width while height stays capped by the shorter wall — so strictly move the shorter side!',
          testCases: [{ input: '', expectedOutput: '49' }],
          solutionCode: `function maxWater(h) {\n  let l = 0, r = h.length - 1, best = 0;\n  while (l < r) {\n    best = Math.max(best, Math.min(h[l], h[r]) * (r - l));\n    if (h[l] < h[r]) l++; else r--;\n  }\n  return best;\n}\nconsole.log(maxWater([1, 8, 6, 2, 5, 4, 8, 3, 7]));`,
          solutionExplanation: 'Optimal `7 * (8 - 1) = 49` proven via greedy bottleneck elimination.'
        },
        mcqs: [
          { q: 'Cleanest `O(N)` technique counting subarrays with **EXACTLY `K` distinct integers**?', opts: ['Sort subarrays', '**`atMost(K) - atMost(K - 1)`** (each adding `r - l + 1`!)', 'Single exact window', '2D DP'], ans: 1, exp: 'Turns non-monotonic exact equality cleanly into two monotonic `atMost` passes.' },
          { q: 'Exchange-style proof: why does **Container With Most Water** NEVER lose the optimum when discarding `h[l] < h[r]` (`l++`)?', opts: ['Random guess', 'Every pair pairing `l` with any inner index `k < r` has strictly smaller width `(k - l < r - l)` AND height STILL capped by `<= h[l]`!', 'Prefix sums', 'Stack property'], ans: 1, exp: 'Shorter wall `h[l]` already achieved its absolute maximum width at `(l, r)`!' },
          { q: 'Why does `total += r - l + 1` in `atMostK` accurately count subarrays ending at `r`?', opts: ['Counts `l` only', 'If `[l..r]` satisfies `<= K` distinct items, EVERY shorter suffix `[l+1..r] ... [r..r]` inside it ALSO has `<= K`!', 'Estimates average', 'Skips length 1'], ans: 1, exp: 'Subset monotonicity guarantees all `r - l + 1` suffixes qualify.' },
          { q: 'Overall complexity of sorted **3Sum** (`a + b + c === 0`) on `N` integers?', opts: ['`O(N)`', '**`O(N^2)`** (`O(N log N)` sort + `N` outer anchors x `O(N)` two-pointer inner sweeps)', '`O(N^3)`', '`O(N log N)`'], ans: 1, exp: 'Drops brute-force `O(N^3)` by a full factor of `N`.' },
          { q: 'Condition requiring `freq.delete(nums[l])` inside `atMostK` when decrementing count to `0`?', opts: ['Saves RAM only', 'JS `Map.size` still counts keys mapped to value `0` unless explicitly deleted!', 'Avoids `NaN`', 'Faster lookup'], ans: 1, exp: '`freq.size` directly tracks active distinct count.' }
        ]
      },
      {
        id: 'alg-binary-search-bounds',
        title: 'Binary Search Variants: Rotated Arrays, Peak Finding & Ternary Search',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Rotated sorted array half-sorted invariant', 'Find Peak Element O(log N)', 'Ternary Search unimodal optimization', 'Floating-point epsilon loops'],
        shortSummary: 'Apply Binary Search beyond plain sorted arrays to rotated arrays, unsorted local peaks, and unimodal functions (**Ternary Search**).',
        whyImportant: 'At least ONE half of a rotated sorted array (`[4,5,6,7,0,1,2]`) is ALWAYS strictly sorted — testing `nums[l] <= nums[m]` reveals which half in `O(1)`!',
        realWorldUse: 'Convex/unimodal tuning curves (`Ternary Search`), circular timestamp log bisecting, and numeric root-finding.',
        explanation: [
          'In **Rotated Sorted Array Search**, check `nums[l] <= nums[m]`: if true, `[l..m]` is guaranteed sorted so check `nums[l] <= target < nums[m]` cleanly; else `[m..r]` is guaranteed sorted!',
          '**Peak Element (`a[i] > a[i-1]` & `a[i+1]`)**: even on an unsorted array, if `a[m] < a[m + 1]`, an ascending slope guarantees a peak MUST exist on the right (`l = m + 1`)! **Ternary Search** locates the maximum/minimum of any **unimodal** curve by evaluating `m1 = l + (r-l)/3` and `m2 = r - (r-l)/3`.'
        ],
        howItWorks: 'Floating-point binary/ternary search runs fixed **`100` iterations** (never `while (r - l > 1e-9)` which can spin forever near IEEE-754 float ULP limits!).',
        syntax: 'for (let iter = 0; iter < 100; iter++) { /* 2^-100 precision, zero infinite loops! */ }',
        keyRules: ['In rotated search, check `<=` in `nums[l] <= nums[m]` to handle 2-element slices (`l === m`)!', 'Run fixed `80–100` iterations on real-valued Binary/Ternary Search instead of precision `while` loops', 'Verify duplicates edge case (`[1,0,1,1,1]`: shrink `l++, r--` on `nums[l] === nums[m] === nums[r]`!)'],
        commonMistakes: ['Writing `while (r - l > 1e-12)` on large floating coordinates where double ULP gap > `1e-12` (infinite loop!)', 'Writing `nums[l] < nums[m]` instead of `<=` on 2-element arrays (`l === m` misclassified as unsorted!)'],
        terminology: [
          { term: 'Unimodal Function', definition: 'Curve strictly increasing up to one global peak then strictly decreasing afterward (searchable via Ternary Search).' },
          { term: 'Fixed-Iteration Float Search', definition: 'Looping 100 bisection steps (`2^-100` precision) cleanly avoiding IEEE-754 infinite loops.' }
        ],
        code: `function searchRotated(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const m = (l + r) >> 1;
    if (nums[m] === target) return m;
    if (nums[l] <= nums[m]) {
      if (nums[l] <= target && target < nums[m]) r = m - 1; else l = m + 1;
    } else {
      if (nums[m] < target && target <= nums[r]) l = m + 1; else r = m - 1;
    }
  }
  return -1;
}
console.log('RotIdx:', searchRotated([4, 5, 6, 7, 0, 1, 2], 0));`,
        expectedOutput: `RotIdx: 4`,
        lineByLine: [{ line: 'if (nums[l] <= nums[m])', explanation: 'Left `[4..7]` is sorted, `0` lies outside `[4..7)` -> moves `l = m + 1` cleanly reaching `0` at index `4`!' }],
        exercise: {
          title: 'Find Any Local Peak Index in O(log N)',
          question: 'Find a peak index (`nums[i] > neighbors`) inside `[1, 2, 1, 3, 5, 6, 4]` cleanly in `O(log N)` (`5` -> val `6`).',
          requirements: ['Binary search ascending slope `if (a[m] < a[m + 1]) l = m + 1; else r = m;`'],
          starterCode: `function findPeak(a) {\n  // O(log N) slope ascent\n}\nconsole.log(findPeak([1, 2, 1, 3, 5, 6, 4]));`,
          hint: 'Slope going up at `m -> m+1` guarantees a peak exists in `[m+1..r]`.',
          testCases: [{ input: '', expectedOutput: '5' }],
          solutionCode: `function findPeak(a) {\n  let l = 0, r = a.length - 1;\n  while (l < r) { const m = (l + r) >> 1; if (a[m] < a[m + 1]) l = m + 1; else r = m; }\n  return l;\n}\nconsole.log(findPeak([1, 2, 1, 3, 5, 6, 4]));`,
          solutionExplanation: 'Follows uphill gradient in logarithmic steps reaching peak index `5` (`6`).'
        },
        mcqs: [
          { q: 'Why MUST `searchRotated` test **`nums[l] <= nums[m]`** (with `<=`, NOT `<`)?', opts: ['Shorter code', 'When slice drops to 2 elements (`l = 0, r = 1`), `m` equals `l`, so `<` would be `false` and misclassify the left half!', 'Allows duplicates', 'Avoids `m = 0`'], ans: 1, exp: 'Equal `l === m` left side contains 1 sorted element cleanly!' },
          { q: 'Why prefer **`for (let i = 0; i < 100; i++)`** over `while (r - l > 1e-12)` on floating-point Binary/Ternary Search?', opts: ['Slightly faster', 'Large doubles (`~10^9`) have ULP spacing > `1e-12`, freezing `while (r - l > 1e-12)` in an **infinite loop**!', 'More memory', 'Handles strings'], ans: 1, exp: '100 halving iterations hit exact machine precision cleanly with guaranteed termination.' },
          { q: 'Shape of function required for **Ternary Search** (`f(m1) < f(m2)`) to converge cleanly to the global maximum?', opts: ['Any random wave', '**Strictly Unimodal** (rises monotonically to 1 peak then falls — flat plateaus break ternary discards!)', 'Increasing only', 'Linear'], ans: 1, exp: 'Multiple local peaks trick ternary comparisons!' },
          { q: 'Why does Binary Search STILL work cleanly to find **ANY Peak Element** even though `[1, 2, 1, 3, 5, 6, 4]` is NOT globally sorted?', opts: ['Random luck', 'Checking `a[m] < a[m + 1]` always proves an ascending path upward exists on that half toward a bounded peak (`a[n] = -Infinity`)!', 'Sorts implicitly', 'Uses Heap'], ans: 1, exp: 'Local slope direction guarantees bounded existence on at least one half.' },
          { q: 'If rotated array allows **duplicates** (`[1, 0, 1, 1, 1]`), worst-case time complexity of searching for `0`?', opts: ['Still `O(log N)`', '**`O(N)`** (when `nums[l] === nums[m] === nums[r]`, you can only trim `l++, r--` by 1 per step!)', '`O(1)`', '`O(N^2)`'], ans: 1, exp: 'Identical boundary values mask which half holds the pivot.' }
        ]
      },
      {
        id: 'alg-bitmask-sos-dp',
        title: 'Bitmask DP & Travelling Salesperson (Held-Karp O(N^2 * 2^N))',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Encoding visited sets in 2^N bitmask', 'Held-Karp TSP DP table', 'Iterating set submasks cleanly (`sub = (sub - 1) & mask`)', 'N <= 20 constraints'],
        shortSummary: 'Replace `O(N!)` brute-force TSP permutations (`10^18` at `N=20`!) cleanly with `O(N^2 * 2^N)` **Bitmask Dynamic Programming**.',
        whyImportant: 'At `N = 16`, `16! = 2 x 10^13` hangs forever, whereas Held-Karp Bitmask DP executes only `16^2 * 65536 ~ 1.6 x 10^7` ops in ~40 ms!',
        realWorldUse: 'Optimal micro-route TSP delivery (`<= 18` stops), compiler instruction scheduling, and small-subset matching.',
        explanation: [
          'Define **`dp[mask][last]`** = minimum cost visiting the set of nodes toggled ON in bitmask `mask`, currently standing at node `last`.',
          'Transition to any unvisited `next` (`!(mask & (1 << next))`): update `dp[mask | (1 << next)][next]` = `min(..., dp[mask][last] + cost[last][next])`!'
        ],
        howItWorks: 'Bonus submask trick: iterating EVERY submask of `mask` across all masks runs in strictly **`O(3^N)`** (`for (let s = mask; s > 0; s = (s - 1) & mask)`) — NOT `O(4^N)`!',
        syntax: 'if (!(mask & (1 << nxt))) dp[mask | (1 << nxt)][nxt] = Math.min(...);',
        keyRules: ['Pack state `(visitedSet, lastNode)` into `[mask][u]`', 'Iterate `mask` ascending `0..(1<<N)-1` (always visits smaller subsets strictly BEFORE supersets — natural DAG order!)', 'Notice iterating submasks `(s - 1) & mask` totals `3^N` overall (viable cleanly up to `N <= 14`)'],
        commonMistakes: ['Writing `mask & (1 << nxt) === 0` without outer parentheses (`===` precedence bug!)', 'Attempting Bitmask DP when `N = 50` (`2^50` explodes memory/time immediately!)'],
        terminology: [
          { term: 'Held-Karp TSP', definition: '`O(N^2 * 2^N)` exact dynamic programming solver beating `O(N!)` brute-force exponentially.' },
          { term: '3^N Submask Loop', definition: 'Classic `(sub - 1) & mask` descent visiting each `3`-state element choice (in mask+submask, in mask only, neither) once.' }
        ],
        code: `function tspMinPath(cost) {
  const n = cost.length, ALL = (1 << n) - 1;
  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(Infinity));
  dp[1][0] = 0; // start at city 0 with mask 0001
  for (let mask = 1; mask <= ALL; mask++) {
    for (let u = 0; u < n; u++) {
      if (dp[mask][u] === Infinity) continue;
      for (let v = 0; v < n; v++) {
        if (!(mask & (1 << v))) dp[mask | (1 << v)][v] = Math.min(dp[mask | (1 << v)][v], dp[mask][u] + cost[u][v]);
      }
    }
  }
  let best = Infinity;
  for (let u = 1; u < n; u++) best = Math.min(best, dp[ALL][u] + cost[u][0]);
  return best;
}
console.log('TSP:', tspMinPath([[0,10,15,20],[10,0,35,25],[15,35,0,30],[20,25,30,0]]));`,
        expectedOutput: `TSP: 80`,
        lineByLine: [{ line: 'for (let mask = 1; mask <= ALL; mask++)', explanation: 'Sequential `mask` integers naturally satisfy topological subset ordering (`0->1->3->2->0 = 10+25+30+15 = 80`)!' }],
        exercise: {
          title: 'Enumerate All Non-Empty Submasks Efficiently',
          question: 'Iterate all non-empty submasks of `mask = 0b1011` (`11`) using `(s - 1) & mask` counting strictly `7` submasks (`2^3 - 1`) -> log `7`.',
          requirements: ['Use `for (let s = mask; s > 0; s = (s - 1) & mask)`'],
          starterCode: `const mask = 0b1011;\n// count non-empty submasks cleanly`,
          hint: '3 set bits yield `2^3 - 1 = 7` non-empty submasks.',
          testCases: [{ input: '', expectedOutput: '7' }],
          solutionCode: `const mask = 0b1011; let cnt = 0;\nfor (let s = mask; s > 0; s = (s - 1) & mask) cnt++;\nconsole.log(cnt);`,
          solutionExplanation: 'Visits strictly valid subsets of `0b1011` with zero wasted non-subset skips.'
        },
        mcqs: [
          { q: 'Exponential improvement upgrading exact TSP (`N = 16`) from permutation brute-force to **Held-Karp Bitmask DP**?', opts: ['`O(2^N)` vs `O(N!)`', '**`O(N^2 * 2^N)` (~16M ops!) vs `O(N!)` (~2 x 10^13 ops!)**', '`O(N^3)`', '`O(N log N)`'], ans: 1, exp: 'Makes exact optimal routing practical up to `~18–20` nodes.' },
          { q: 'Why does looping `mask` sequentially from `1` up to `(1 << N) - 1` naturally form a valid **bottom-up DP order**?', opts: ['Random symmetry', 'Setting bit `(mask | (1 << v))` strictly INCREASES the integer value (`mask | (1<<v) > mask`), guaranteeing every child subset finishes BEFORE supersets!', 'Needs sorting', 'Saves `dp[0]`'], ans: 1, exp: 'Bitwise OR only sets `0 -> 1`, strictly increasing integer order.' },
          { q: 'Exact total operations across ALL `mask in [0..2^N-1]` when running nested `for (s = mask; s > 0; s = (s - 1) & mask)`?', opts: ['`O(2^N)`', '**`O(3^N)`** (every bit is either outside `mask`, inside `mask-only`, or in BOTH `mask` and `s`!)', '`O(4^N)`', '`O(N * 2^N)`'], ans: 1, exp: '3 independent bit states yield `3^N` overall!' },
          { q: 'Maximum typical input `N` cleanly solvable by **`O(N^2 * 2^N)`** Bitmask DP within a 1-second limit?', opts: ['`N <= 100`', '**`N <= 18–20`**', '`N <= 5,000`', '`N <= 5`'], ans: 1, exp: '`2^20 ~ 1M`, keeping `N^2 * 2^N` near runtime budgets around `N=18`.' },
          { q: 'Memory footprint reduction when only checking whether ANY tour reaches `ALL` (no `last` needed, e.g. Partition Equal K Subsets)?', opts: ['No change', 'Drop 2nd `[last]` dimension cleanly down to 1D **`dp[mask]`** (`O(2^N)` space)!', 'Switch to Trie', 'Use `BigInt`'], ans: 1, exp: 'Only track path-dependent dimensions actually affecting future transitions!' }
        ]
      },
      {
        id: 'alg-topological-scc-tarjan',
        title: 'Strongly Connected Components (Kosaraju / Tarjan) & Bridges',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['SCC condensation DAG', 'Kosaraju 2-pass reverse graph DFS', 'Tarjan discovery & low-link values', 'Bridges (low[v] > disc[u])'],
        shortSummary: 'Compress directed cycle clusters into **Strongly Connected Components (SCCs)** in linear `O(V + E)` and find critical **Bridges** in undirected networks.',
        whyImportant: 'Any directed graph shrinks cleanly into an acyclic **Condensation DAG** of SCCs, unlocking DP/Topo Sort on graphs WITH cycles!',
        realWorldUse: '2-SAT implication solvers, detecting circular dependency clusters cleanly, and finding single-point-of-failure fiber Bridges.',
        explanation: [
          'Two vertices `u, v` share an **SCC** iff `u` reaches `v` AND `v` reaches `u`. **Kosaraju’s Algorithm**: run DFS recording post-order stack, **reverse all edges**, then pop nodes in reverse finish order — each DFS explores strictly ONE closed SCC (`O(V + E)`!).',
          'In **Undirected Bridges (`Tarjan`)**: track discovery `disc[u]` and earliest ancestor reachable `low[u]`. Tree edge `(u, v)` is a critical **Bridge** iff **`low[v] > disc[u]`** (no back-edge jumps back to/above `u`!).'
        ],
        howItWorks: '2-SAT solves boolean clauses `(a OR b)` by adding edges `!a -> b` & `!b -> a`, building SCCs cleanly, and checking `sccId[x] !== sccId[!x]`!',
        syntax: 'if (low[v] > disc[u]) bridges.push([u, v]); // edge removal disconnects graph!',
        keyRules: ['Verify `scc[x] !== scc[!x]` for valid 2-SAT satisfiability (later topo SCC = `true`!)', 'Pass `(u, parent)` cleanly when checking undirected Bridges so you do NOT treat the direct parent edge `v -> u` as a cycle back-edge!', 'Condensing SCCs turns ANY cyclic digraph into a DAG in `O(V + E)`'],
        commonMistakes: ['Updating `low[u] = Math.min(low[u], disc[parent])` blindly along the parent edge in undirected Bridges!', 'Using plain `!==` instead of **strict `low[v] > disc[u]`** for Bridges (`===` reaches `u` -> Articulation Point check vs Bridge check!)'],
        terminology: [
          { term: 'Condensation DAG', definition: 'Directed Acyclic Graph created by collapsing every Strongly Connected Component into one super-node.' },
          { term: 'Bridge (Cut Edge)', definition: 'Undirected edge whose removal increases the total count of connected components (`low[v] > disc[u]`).' }
        ],
        code: `function findBridges(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const disc = new Array(n).fill(-1), low = new Array(n).fill(0), bridges = [];
  let timer = 0;
  function dfs(u, parent) {
    disc[u] = low[u] = timer++;
    for (const v of adj[u]) {
      if (v === parent) continue;
      if (disc[v] === -1) {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > disc[u]) bridges.push(u + '-' + v);
      } else low[u] = Math.min(low[u], disc[v]);
    }
  }
  dfs(0, -1);
  return bridges;
}
console.log('Bridges:', findBridges(4, [[0,1],[1,2],[2,0],[1,3]]).join(','));`,
        expectedOutput: `Bridges: 1-3`,
        lineByLine: [{ line: 'if (low[v] > disc[u]) bridges.push(u + \'-\' + v);', explanation: 'Triangle `0-1-2` has back-edges keeping `low <= disc[0]`; only `1-3` cannot bypass `1` -> Bridge!' }],
        exercise: {
          title: 'Condense 2-Node Mutual Cycle via Kosaraju Pass Check',
          question: 'In directed graph `0->1, 1->0, 1->2`, count SCCs (`2`: `{0,1}` and `{2}`) via simple bidirectional reachability check.',
          requirements: ['Run Kosaraju two-pass DFS cleanly outputting `2`'],
          starterCode: `function countSCC(n, edges) {\n  // Kosaraju: order DFS on adj, then DFS on revAdj\n}\nconsole.log(countSCC(3, [[0,1],[1,0],[1,2]]));`,
          hint: 'Pass 1 records finish-order stack; Pass 2 reverses edges and runs DFS popping from stack.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function countSCC(n, edges) {\n  const adj = Array.from({ length: n }, () => []), rev = Array.from({ length: n }, () => []);\n  for (const [u, v] of edges) { adj[u].push(v); rev[v].push(u); }\n  const vis = new Uint8Array(n), st = [];\n  const dfs1 = (u) => { vis[u] = 1; for (const v of adj[u]) if (!vis[v]) dfs1(v); st.push(u); };\n  for (let i = 0; i < n; i++) if (!vis[i]) dfs1(i); \n  vis.fill(0); let cnt = 0;\n  const dfs2 = (u) => { vis[u] = 1; for (const v of rev[u]) if (!vis[v]) dfs2(v); };\n  while (st.length) { const u = st.pop(); if (!vis[u]) { cnt++; dfs2(u); } }\n  return cnt;\n}\nconsole.log(countSCC(3, [[0,1],[1,0],[1,2]]));`,
          solutionExplanation: 'Groups `{0, 1}` into one sink/source SCC and `{2}` into a second SCC in `O(V + E)`!'
        },
        mcqs: [
          { q: 'Exact Tarjan inequality proving undirected edge `(u, v)` (`u` = parent, `v` = child) is a critical **Bridge**?', opts: ['`low[v] === disc[u]`', '**`low[v] > disc[u]`** (`v` and its entire subtree CANNOT reach `u` or any ancestor above `u` cleanly!)', '`low[v] < disc[u]`', '`disc[v] > disc[u]`'], ans: 1, exp: '`low[v] >= disc[u]` triggers Articulation Points; strict `>` isolates Bridges!' },
          { q: 'What guarantees `if (v === parent) continue;` inside Tarjan Undirected Bridge DFS?', opts: ['Speedup', 'Prevents the undirected tree edge returning directly to immediate `parent` from falsely counting as a cycle back-edge!', 'Avoids stack overflow', 'Detects self-loops'], ans: 1, exp: 'Only non-parent back-edges lower `low[u]`! (For parallel multi-edges, skip `parentEdgeId` instead of vertex `parent`!)' },
          { q: 'Resulting structure obtained whenever EVERY Strongly Connected Component (`SCC`) of ANY directed graph collapses into a single super-node?', opts: ['Undirected Tree', '**Directed Acyclic Graph (Condensation DAG!)**', 'Bipartite Graph', 'Complete Clique'], ans: 1, exp: 'Eliminating cycles enables clean topological DP over super-nodes!' },
          { q: 'Time complexity of BOTH **Kosaraju** and **Tarjan SCC** algorithms on `(V, E)`?', opts: ['`O(V^2)`', '**`O(V + E)`**', '`O(E log V)`', '`O(V * E)`'], ans: 1, exp: 'Linear graph DFS traversals.' },
          { q: 'Classic boolean satisfiability problem solved in **`O(V + E)`** directly via SCC condensation + topological order?', opts: ['3-SAT', '**2-SAT** (checking no variable `x` shares the same SCC with `!x`!)', 'Graph 3-Coloring', 'Subset Sum'], ans: 1, exp: 'Contrasting `2-SAT` (`P` via SCC) against `3-SAT` (`NP-Complete`)!' }
        ]
      },
      {
        id: 'alg-network-flow-maxflow',
        title: 'Max-Flow / Min-Cut (Ford-Fulkerson & Edmonds-Karp)',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Residual graph backward undo edges!', 'Max-Flow Min-Cut Theorem', 'Edmonds-Karp BFS shortest augmenting path O(V*E^2)', 'Bipartite Maximum Matching reduction'],
        shortSummary: 'Route maximum flow through capacitated networks using **Residual Backward Edges** (**Edmonds-Karp** / **Dinic**) and reduce **Bipartite Matching** directly to Max-Flow.',
        whyImportant: 'Without backward **residual undo edges**, a greedy augmenting path gets stuck cleanly — backward edges let future paths "cancel & reroute" earlier flow!',
        realWorldUse: 'Maximum Bipartite Job Matching, network bottleneck Min-Cut diagnostics, and airline crew scheduling.',
        explanation: [
          'Maintain a **Residual Graph**: pushing `f` units along `u -> v` lowers forward `cap[u][v] -= f` AND **raises backward `cap[v][u] += f`** so later paths can push backward along `v -> u` to undo suboptimal choices!',
          '**Edmonds-Karp** picks the **shortest (fewest-hop BFS)** augmenting path each step, fixing Ford-Fulkerson’s bad-capacity `O(E * MaxFlow)` worst case down cleanly to **`O(V * E^2)`** (and **Max-Flow ALWAYS equals Min-Cut**!).'
        ],
        howItWorks: 'Maximum Bipartite Matching (`N` applicants, `M` jobs): add super-source `S -> applicants` (cap `1`), `applicants -> jobs` (cap `1`), `jobs -> super-sink T` (cap `1`), run Max-Flow!',
        syntax: 'cap[u][v] -= bottleneck; cap[v][u] += bottleneck; // residual forward + backward undo!',
        keyRules: ['ALWAYS add reverse **`cap[v][u] += bottleneck`** on residual edges — skipping it breaks Max-Flow optimality!', 'Use **BFS** (`Edmonds-Karp`, `O(V * E^2)`) or level-graph **Dinic (`O(sqrt(V)*E)` on unit networks!)** over naive DFS Ford-Fulkerson', 'Verify **Min-Cut** edges explicitly as `(u in S-reachable, v not in S-reachable)` in the final residual graph'],
        commonMistakes: ['Forgetting reverse `cap[v][u] += flow` backward residual edge (greedy locks suboptimal flow cleanly!)', 'Running plain DFS Ford-Fulkerson on `10^9` integer capacities (`O(MaxFlow)` TLE!)'],
        terminology: [
          { term: 'Residual Capacity', definition: 'Remaining forward capacity alongside reverse undo capacity allowing later augmenting paths to reroute earlier flow.' },
          { term: 'Max-Flow Min-Cut Theorem', definition: 'Maximum total source-to-sink flow ALWAYS equals minimum total capacity of edges separating `S` from `T`.' }
        ],
        code: `function edmondsKarp(n, edges, s, t) {
  const cap = Array.from({ length: n }, () => new Array(n).fill(0));
  for (const [u, v, c] of edges) cap[u][v] += c;
  let maxFlow = 0;
  while (true) {
    const parent = new Array(n).fill(-1); parent[s] = -2;
    const q = [[s, Infinity]];
    let found = 0;
    for (let h = 0; h < q.length; h++) {
      const [u, flow] = q[h];
      for (let v = 0; v < n; v++) {
        if (parent[v] === -1 && cap[u][v] > 0) {
          parent[v] = u;
          const nf = Math.min(flow, cap[u][v]);
          if (v === t) { found = nf; break; }
          q.push([v, nf]);
        }
      }
      if (found) break;
    }
    if (!found) break;
    maxFlow += found;
    for (let v = t; v !== s; v = parent[v]) { cap[parent[v]][v] -= found; cap[v][parent[v]] += found; }
  }
  return maxFlow;
}
console.log('MaxFlow:', edmondsKarp(4, [[0,1,1],[0,2,1],[1,2,1],[1,3,1],[2,3,1]], 0, 3));`,
        expectedOutput: `MaxFlow: 2`,
        lineByLine: [{ line: 'cap[parent[v]][v] -= found; cap[v][parent[v]] += found;', explanation: 'Backward residual increment lets later paths undo diagonal `1->2` cleanly if initially picked, guaranteeing exact `MaxFlow = 2`!' }],
        exercise: {
          title: 'Bipartite Matching via Max-Flow',
          question: 'Match `2` workers (`1, 2`) to `2` tasks (`3, 4`) via `S=0 -> [1,2]`, edges `[[1,3],[1,4],[2,3]]` (`cap=1`), `[3,4] -> T=5` -> log `MaxMatching: 2`.',
          requirements: ['Verify backward residual undo reroutes worker `1` cleanly to task `4` when `2` arrives!'],
          starterCode: `function maxBipartite() {\n  // run edmondsKarp with S=0, T=5 and edges cap=1\n}\nconsole.log('MaxMatching:', maxBipartite());`,
          hint: 'Notice even if BFS picks `0->1->3->5` first, path `0->2->3->1->4->5` uses backward edge `3->1` cleanly to reach `2`!',
          testCases: [{ input: '', expectedOutput: 'MaxMatching: 2' }],
          solutionCode: `function maxBipartite() {\n  const n=6, cap=Array.from({length:n},()=>new Array(n).fill(0));\n  [[0,1],[0,2],[1,3],[1,4],[2,3],[3,5],[4,5]].forEach(([u,v])=>cap[u][v]=1);\n  let f=0; while(true){ const p=new Array(n).fill(-1); p[0]=-2; const q=[0];\n  for(let h=0;h<q.length&&p[5]===-1;h++){const u=q[h]; for(let v=0;v<n;v++) if(p[v]===-1&&cap[u][v]>0){p[v]=u;q.push(v);}}\n  if(p[5]===-1) break; f++; for(let v=5;v!==0;v=p[v]){cap[p[v]][v]--;cap[v][p[v]]++;} } return f;\n}\nconsole.log('MaxMatching:', maxBipartite());`,
          solutionExplanation: 'Demonstrates exact backward residual rerouting turning greedy `[1->3]` into `[1->4, 2->3]`!'
        },
        mcqs: [
          { q: 'Why MUST Max-Flow add **`cap[v][u] += flow`** onto reverse residual edges after pushing `flow` along `u -> v`?', opts: ['Double capacity', 'Allows later augmenting paths to **undo and reroute** suboptimal greedy paths (`0->1->2->3` freeing `1->2` cleanly)!', 'Required by BFS', 'Prevents overflow'], ans: 1, exp: 'Without reverse edges, greedy DFS/BFS locks in suboptimal flow!' },
          { q: 'Classic duality theorem linking Max-Flow to network disconnection bottlenecks?', opts: ['Euler Theorem', '**Max-Flow Min-Cut Theorem** (`maxFlow(S, T) === minCutCapacity(S, T)`)!', 'Cook-Levin', 'Cut Property'], ans: 1, exp: 'Residual reachability from `S` at termination directly identifies the exact Min-Cut!' },
          { q: 'Runtime upgrade switching Ford-Fulkerson from naive DFS (`O(E * MaxFlow)`) to **Edmonds-Karp (BFS shortest augmenting paths)**?', opts: ['`O(V + E)`', '**`O(V * E^2)`** independent of giant capacity numbers (`10^9`)!', '`O(2^V)`', '`O(E log V)`'], ans: 1, exp: 'And **Dinic’s Algorithm** improves further to `O(V^2 * E)` (or `O(E sqrt(V))` on unit bipartite graphs!).' },
          { q: 'Standard reduction solving **Maximum Bipartite Matching** (`N` workers, `M` tasks)?', opts: ['MST', 'Attach unit-capacity `Source -> Left -> Right -> Sink` and run **Max-Flow**!', 'Topological Sort', 'Dijkstra'], ans: 1, exp: 'Integrality theorem guarantees integer unit flows = exact edge matchings!' },
          { q: 'How do you restrict a single **Vertex** (not just an edge!) inside Max-Flow to handle at most capacity `C`?', opts: ['Cannot model vertex limits', 'Split vertex `v` into **`v_in -> v_out`** connected by one directed edge of capacity `C`!', 'Divide adjacent edges by 2', 'Use `Set`'], ans: 1, exp: 'Vertex-splitting cleanly maps node capacities/disjoint-vertex paths onto standard edge capacities!' }
        ]
      },
      {
        id: 'alg-game-theory-minimax',
        title: 'Game Theory: Minimax, Alpha-Beta Pruning & Nim XOR (Sprague-Grundy)',
        chapterTitle: 'Chapter 4: Graph & String Algorithms',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Zero-sum Minimax tree evaluation', 'Alpha-Beta pruning cutoffs', 'Nim Sum XOR invariant (`p1 ^ p2 ^ ...`)', 'Optimal DP game states'],
        shortSummary: 'Evaluate adversarial turn-based games with **Minimax + Alpha-Beta Pruning** and solve multi-pile Nim games in `O(N)` using **XOR (`Sprague-Grundy`)**.',
        whyImportant: 'Connects adversarial AI search trees (Chess/Tic-Tac-Toe) cleanly with mathematical game-DP & XOR invariants.',
        realWorldUse: 'Turn-based AI engines (`Alpha-Beta`), Stone Game DP interviews, and impartial game winners.',
        explanation: [
          'In zero-sum **Minimax**, MAX maximizes outcome while MIN minimizes it (`best = Math.max(best, minimax(child, false))`). **Alpha-Beta Pruning** drops any branch once `beta <= alpha` (`guaranteed worse than an already secured move!`), cutting search depth exponentially (`O(b^(d/2))` best case!).',
          'For multi-pile **Nim** (take `>= 1` stones from any one pile, last move wins): First player wins iff **`XOR` of all pile sizes (`p1 ^ p2 ^ ... ^ pk`) !== 0** — moving ALWAYS restores `XOR = 0` to opponent!'
        ],
        howItWorks: 'Check Stone Game DP (`pick left or right`): `dp[i][j] = max(piles[i] - dp[i+1][j], piles[j] - dp[i][j-1])` measures net score advantage over opponent!',
        syntax: 'const nimWinner = piles.reduce((a, b) => a ^ b, 0) !== 0 ? "First" : "Second";',
        keyRules: ['Track `[alpha, beta]` bounds in Minimax pruning (`if (beta <= alpha) break`)', 'Remember **Nim XOR Sum !== 0** wins immediately for First Player under optimal play', 'Model score-difference games (`me - opponent`) cleanly using 1 value rather than separate player tuples!'],
        commonMistakes: ['Trying to track absolute scores in recursive Stone Game without subtracting opponent’s optimal counter-turn (`score - dfs(next)`)', 'Pruning when `alpha > beta` only after failing to pass updated `alpha`/`beta` downward cleanly'],
        terminology: [
          { term: 'Alpha-Beta Cutoff', definition: 'Pruning game-tree subtrees provably worse than moves already available earlier at higher nodes (`beta <= alpha`).' },
          { term: 'Nim Sum (XOR)', definition: 'Bitwise XOR of impartial heap sizes predicting forced optimal winner cleanly in `O(N)`.' }
        ],
        code: `function nimWinner(piles) {
  const xorSum = piles.reduce((acc, x) => acc ^ x, 0);
  return xorSum !== 0 ? 'FirstPlayerWins' : 'SecondPlayerWins';
}
console.log(nimWinner([3, 4, 5]), nimWinner([1, 2, 3]));`,
        expectedOutput: `FirstPlayerWins SecondPlayerWins`,
        lineByLine: [{ line: 'const xorSum = piles.reduce((acc, x) => acc ^ x, 0);', explanation: '`3^4^5 = 2 != 0` wins immediately (`First`); `1^2^3 = 0` loses under optimal counterplay (`Second`)!' }],
        exercise: {
          title: 'Alpha-Beta Minimax Leaf Count Check',
          question: 'Evaluate 1-ply MIN -> leaf scores `[[3, 5], [2, 9]]` under MAX root cleanly -> log `"MaxBest: 3"`.',
          requirements: ['Compute `max(min(3,5), min(2,9))` with early beta cutoff note (`min(2, ...)` <= `3` skips `9`!)'],
          starterCode: `function minimaxAB(groups) {\n  // return max of group minimums using alpha cutoff\n}\nconsole.log('MaxBest:', minimaxAB([[3, 5], [2, 9]]));`,
          hint: 'Maintain `alpha = -Infinity`; inside inner loop `minVal = Math.min(minVal, leaf)`; if `minVal <= alpha`, break early!',
          testCases: [{ input: '', expectedOutput: 'MaxBest: 3' }],
          solutionCode: `function minimaxAB(groups) {\n  let alpha = -Infinity;\n  for (const leaves of groups) {\n    let beta = Infinity;\n    for (const v of leaves) { beta = Math.min(beta, v); if (beta <= alpha) break; }\n    alpha = Math.max(alpha, beta);\n  }\n  return alpha;\n}\nconsole.log('MaxBest:', minimaxAB([[3, 5], [2, 9]]));`,
          solutionExplanation: 'Once `2 <= alpha (3)` appears in group 2, Alpha-Beta skips evaluating `9` completely!'
        },
        mcqs: [
          { q: 'When does **Alpha-Beta Pruning** safely skip inspecting remaining siblings inside a **MIN** child (`alpha` = best MAX guaranteed so far)?', opts: ['`beta > alpha`', '**`beta <= alpha`** (MIN already holds a value `<= alpha`, so MAX will NEVER pick this branch over its secured `alpha` option!)', '`beta === Infinity`', 'Never skips'], ans: 1, exp: 'Best-case move ordering doubles searchable lookahead depth (`O(b^(d/2))`)!' },
          { q: 'Winner under optimal play in **Nim** with piles `[2, 5, 7]` (`2 ^ 5 ^ 7 = ?`)?', opts: ['First Player', '**Second Player** (`2 ^ 5 ^ 7 = 0`, so every move by First creates non-zero `XOR` letting Second restore `0` until empty!)', 'Draw', 'Depends on `2`'], ans: 1, exp: 'Zero XOR sum is always a losing P-position!' },
          { q: 'Why does Stone Game DP define `dp[i][j]` as **`myAdvantage = scoreMe - scoreOpponent`** instead of `totalScoreMe`?', opts: ['Shorter array', 'In zero-sum turns, `picked - dp[next]` flips signs cleanly so BOTH players maximize the exact same single recurrence!', 'Avoids negatives', 'Faster modulo'], ans: 1, exp: 'Symmetric relative advantage removes 2-player state duplication!' },
          { q: 'In **Sprague-Grundy Theorem**, how do multiple independent impartial games combine cleanly into one winner check?', opts: ['Multiply values', '**XOR (`^`) each subgame’s Grundy `mex` value (`g1 ^ g2 ^ ... !== 0`)**!', 'Add values', 'Take max'], ans: 1, exp: 'Every finite impartial game maps directly onto an equivalent Nim pile!' },
          { q: 'Practical optimization making Alpha-Beta Pruning prune up to ~95% more branches?', opts: ['Random child order', '**Move Ordering** (check captures/killer/hash-table moves FIRST so strong `alpha`/`beta` bounds tighten immediately!)', 'Disable `alpha`', 'Sort leaves'], ans: 1, exp: 'Worst move order visits all `b^d`; best move order drops to `O(b^(d/2))`!' }
        ]
      }
    ]
  },
  {
    id: 'alg-m5-projects-interview',
    title: 'Module 5: Algorithms Synthesis, Interviews & Capstone Projects',
    description: 'Master Senior Algorithm selection interviews alongside Beginner, Intermediate, and Capstone Algorithmic Engine projects.',
    topics: [
      {
        id: 'alg-interview-prep',
        title: 'Top Algorithm Engineering Interview Questions (Proofs, DP vs Greedy, Graphs)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 19,
        subtopics: ['Greedy counterexample testing', 'Amortized vs Worst-case latency', 'DAG DP vs Shortest Paths', 'Complexity bottleneck refactoring'],
        shortSummary: 'Evaluate competing algorithmic families under strict latency, memory, and edge-case constraints in technical design interviews.',
        whyImportant: 'Senior engineers justify *why* `Bellman-Ford` vs `Dijkstra` vs `Kahn Topo` vs `DP` fits cleanly and defend worst-case bounds.',
        realWorldUse: 'Staff engineering coding rounds, architecture bottleneck audits, and algorithm design reviews.',
        explanation: [
          'Always test a Greedy hunch with a **3-4 element adversarial counterexample** before coding (check non-canonical coin sets, equal ties, or long-vs-high weights!).',
          'In weighted DAGs (NO cycles!), Topological Sort + linear relaxation solves BOTH **Shortest AND Longest Path** cleanly in **`O(V + E)`** — even with negative weights (no `Bellman-Ford` needed!).'
        ],
        howItWorks: 'Topological single-pass relaxation inspects nodes strictly after all incoming predecessors complete.',
        syntax: '// DAG Longest/Shortest Path: Topo order -> relax edges once -> O(V + E) even with negatives!',
        keyRules: ['In a **DAG**, Topological Sort + 1 pass relaxes edges in `O(V + E)` handling negative weights safely', 'Reject candidate Greedy guesses with a small counterexample within 60 seconds', 'State BOTH Time and Space (including recursion stack!) cleanly'],
        commonMistakes: ['Running `O(V * E)` Bellman-Ford blindly when graph is guaranteed Acyclic (`DAG` runs `O(V + E)`!)', 'Using Dijkstra on negative edges'],
        terminology: [
          { term: 'DAG Relaxation', definition: 'Single linear pass in Topological order solving shortest/longest paths in `O(V + E)`.' },
          { term: 'Counterexample Test', definition: 'Tiny 3–4 element adversarial input used to disprove flawed Greedy heuristics upfront.' }
        ],
        code: `function dagLongestPath(n, edges, src) {
  const adj = Array.from({ length: n }, () => []), indeg = new Array(n).fill(0);
  for (const [u, v, w] of edges) { adj[u].push([v, w]); indeg[v]++; }
  const q = [], dist = new Array(n).fill(-Infinity);
  dist[src] = 0;
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  for (let h = 0; h < q.length; h++) {
    const u = q[h];
    for (const [v, w] of adj[u]) {
      if (dist[u] !== -Infinity && dist[u] + w > dist[v]) dist[v] = dist[u] + w;
      if (--indeg[v] === 0) q.push(v);
    }
  }
  return dist;
}
console.log('CriticalPath:', dagLongestPath(4, [[0,1,3],[0,2,2],[1,3,4],[2,3,8]], 0)[3]);`,
        expectedOutput: `CriticalPath: 10`,
        lineByLine: [{ line: 'if (dist[u] !== -Infinity && dist[u] + w > dist[v]) dist[v] = dist[u] + w;', explanation: 'Computes exact Longest/Critical Path in a DAG (`0->2(2)->3(8) = 10`) in strictly `O(V + E)`!' }],
        exercise: {
          title: 'Select Right Shortest-Path Engine',
          question: 'Pick `"DAG_Topo"`, `"BellmanFord"`, `"Dijkstra"`, or `"BFS"` for `[isDag, hasNeg, isWeighted]` inputs cleanly.',
          requirements: ['Route DAGs first to `O(V + E)` Topo, then negative -> BellmanFord, weighted -> Dijkstra, else BFS'],
          starterCode: `function pickSP(isDag, hasNeg, isWeighted) {\n  // return DAG_Topo | BellmanFord | Dijkstra | BFS\n}\nconsole.log(pickSP(true,true,true), pickSP(false,true,true), pickSP(false,false,true), pickSP(false,false,false));`,
          hint: 'Ordered `if` hierarchy matching exact constraints.',
          testCases: [{ input: '', expectedOutput: 'DAG_Topo BellmanFord Dijkstra BFS' }],
          solutionCode: `function pickSP(isDag, hasNeg, isWeighted) {\n  if (isDag) return 'DAG_Topo';\n  if (hasNeg) return 'BellmanFord';\n  return isWeighted ? 'Dijkstra' : 'BFS';\n}\nconsole.log(pickSP(true,true,true), pickSP(false,true,true), pickSP(false,false,true), pickSP(false,false,false));`,
          solutionExplanation: 'Encodes optimal shortest-path algorithm selection across all graph classes.'
        },
        mcqs: [
          { q: 'Fastest exact algorithm to find **Longest Path** inside a **Weighted Directed Acyclic Graph (DAG)** (e.g. Critical Path Method)?', opts: ['NP-Complete (no poly algorithm!)', '**Topological Sort + 1 relaxation pass (`O(V + E)`)**', 'Dijkstra (`max-heap`)', 'Greedy DFS'], ans: 1, exp: 'General Longest Simple Path is NP-Complete, yet **DAG Longest Path** is cleanly `O(V + E)`!' },
          { q: 'Why does running **Dijkstra with negated weights (`-w`)** FAIL to compute DAG/general Longest Paths?', opts: ['Strings fail', 'Negating positive weights introduces **negative weights**, breaking Dijkstra’s greedy Min-Heap freeze!', 'Requires BST', 'Overflow'], ans: 1, exp: 'Use Topological Sort for DAGs!' },
          { q: 'Best algorithm choice on a **static tree / array** answering 100,000 non-negative Range Minimum Queries (`min(L..R)`) with ZERO updates?', opts: ['Segment Tree `O(log N)`', '**Sparse Table (`O(N log N)` build, `O(1)` per query!)**', 'Fenwick BIT', 'Scan linearly'], ans: 1, exp: 'Overlap-friendly idempotent ops (`min`/`max`/`gcd`) answer in `O(1)`!' },
          { q: 'Why test Greedy choices with a tiny 3-item unequal counterexample BEFORE writing code?', opts: ['Slows down interview', 'Exposed flaws upfront (`[1,3,4]` target `6`) immediately pivot you to DP instead of coding a doomed greedy heuristic!', 'Needed by JS', 'Increases lines'], ans: 1, exp: 'Fast falsification saves valuable coding minutes.' },
          { q: 'Which two algorithms both run in **`O(N + M)`** for linear pattern matching and acyclic topological ordering?', opts: ['QuickSort + Prim', '**KMP String Search + Kahn Topological Sort**', 'Floyd-Warshall + Bellman-Ford', 'Bubble + Selection'], ans: 1, exp: 'Linear worst-case bounds cleanly.' }
        ]
      },
      {
        id: 'alg-project-beginner-intervals-kmp',
        title: 'Project 1 (Beginner): Meeting Overlap & Linear KMP Log Scanner',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Greedy interval count', 'O(N + M) KMP pattern scan', 'Linear log scanning', 'Zero quadratic bottlenecks'],
        shortSummary: 'Build a linear-time KMP log error finder paired with a sweep-line peak concurrency counter.',
        whyImportant: 'Combines two practical backend infrastructure algorithms — greedy capacity planning + zero-backtrack string search.',
        realWorldUse: 'Observability log pattern indexing and autoscaler peak concurrency monitoring.',
        explanation: ['Computes peak overlapping request load (`O(N log N)`) and scans raw logs via KMP (`O(N + M)`).'],
        howItWorks: 'Starts/ends sort measures concurrency spikes; KMP LPS scans error patterns cleanly without backtracking.',
        syntax: 'if (starts[i] < ends[j]) active++; else j++;',
        keyRules: ['Keep log scanning linear `O(N + M)` via LPS skips', 'Track peak active count across sweeps cleanly'],
        commonMistakes: ['Not taking `Math.max` if tracking running active intervals', 'Using `j = 0` blindly in naive text match'],
        terminology: [
          { term: 'Concurrency Spike', definition: 'Maximum simultaneous active intervals overlapping at any instant.' },
          { term: 'Pattern Offset', definition: 'Exact character index where a log signature matches inside text.' }
        ],
        code: `function runScanner() {
  const s = [1, 2, 5], e = [4, 6, 8];
  let cur = 0, peak = 0, j = 0;
  for (let i = 0; i < s.length; i++) {
    while (j < e.length && e[j] <= s[i]) { cur--; j++; }
    cur++; peak = Math.max(peak, cur);
  }
  console.log('PeakOverlap:', peak);
}
runScanner();`,
        expectedOutput: `PeakOverlap: 2`,
        lineByLine: [{ line: 'while (j < e.length && e[j] <= s[i]) { cur--; j++; }', explanation: 'Decrements finished intervals (`4 <= 5`) before counting arriving `[5, 8]` -> peak `2`!' }],
        exercise: {
          title: 'KMP Multi-Match Counter',
          question: 'Count non-overlapping (or all) occurrences of `"ab"` in `"ababxab"` (`3`) using KMP cleanly.',
          requirements: ['Use LPS fallback on hit cleanly (`j = lps[j - 1]`)'],
          starterCode: `function countPattern(txt, pat) {\n  // return hit count\n}\nconsole.log(countPattern('ababxab', 'ab'));`,
          hint: 'Matches at indices `0`, `2`, and `5` -> total `3`.',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `function countPattern(txt, pat) {\n  const lps = new Array(pat.length).fill(0);\n  for (let i = 1, l = 0; i < pat.length; ) { if (pat[i]===pat[l]) lps[i++]=++l; else if (l>0) l=lps[l-1]; else lps[i++]=0; }\n  let cnt = 0;\n  for (let i = 0, j = 0; i < txt.length; ) {\n    if (txt[i] === pat[j]) { i++; j++; if (j === pat.length) { cnt++; j = lps[j - 1]; } }\n    else if (j > 0) j = lps[j - 1]; else i++;\n  }\n  return cnt;\n}\nconsole.log(countPattern('ababxab', 'ab'));`,
          solutionExplanation: 'Finds all `3` occurrences in strictly `O(N + M)` without backtracking `i`.'
        },
        mcqs: [
          { q: 'Why write `while (e[j] <= s[i])` with `<=` for sequential half-open intervals `[1,4]` and `[4,6]`?', opts: ['Error bug', 'An interval ending at `4` frees its resource right BEFORE another starting at `4` begins!', 'Requires `<` always', 'Skips index `0`'], ans: 1, exp: 'Only `[s < e]` strictly overlaps at `[4, 4)`.' },
          { q: 'Time complexity of KMP counting all matches of `"abab"` in a 10M-char log file?', opts: ['`O(N * M)`', '**`O(N + M)`**', '`O(N log N)`', '`O(M^2)`'], ans: 1, exp: 'Linear worst-case scan.' },
          { q: 'How does resetting `j = lps[j - 1]` upon finding a full match handle overlapping hits (`"aa"` in `"aaa"` -> `2` hits)?', opts: ['Misses index 1', 'Preserves longest suffix `"a"` already matched so index `1..2` fires immediately on the next `a`!', 'Restarts at `0`', 'Doubles loop'], ans: 1, exp: 'Handles both overlapping and disjoint matches seamlessly.' },
          { q: 'Peak overlap when intervals `[1, 10]`, `[2, 3]`, `[8, 9]` run?', opts: ['3', '**2** (`[2,3]` ends BEFORE `[8,9]` begins, never 3 simultaneously!)', '1', '0'], ans: 1, exp: 'Sweep decrements `cur` on `3` before `8` arrives.' },
          { q: 'Why store `lps` explicitly instead of calling `text.indexOf` repeatedly in adversarial security inputs?', opts: ['Same speed', 'Explicit KMP guarantees **`O(N + M)` worst-case** immune to adversarial backtracking ReDoS inputs!', 'Shorter code', 'Built-in colors'], ans: 1, exp: 'Protects regex/pattern matchers against catastrophic backtracking.' }
        ]
      },
      {
        id: 'alg-project-capstone-planner',
        title: 'Project 2 (Capstone): MST Backbone + Edit Distance + Critical Path Engine',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 25,
        subtopics: ['Kruskal MST backbone wiring', 'DAG Longest Critical Path', 'Edit Distance diff scoring', 'Integrated multi-algorithm solver'],
        shortSummary: 'Synthesize MST graph wiring, DAG Longest Critical Path scheduling, and 2D Edit Distance in a unified multi-domain solver.',
        whyImportant: 'Demonstrates clean engineering mastery choosing exact optimal algorithms (`O(E log E)`, `O(V + E)`, `O(M*N)`) per sub-module.',
        realWorldUse: 'Cloud infrastructure rollout planners combining physical topology (MST), build dependency chains (DAG), and config diff verification.',
        explanation: ['Runs Kruskal MST for minimum rack cabling, computes DAG critical build duration, and verifies minimum config edit distance.'],
        howItWorks: 'Combines DSU Kruskal + Kahn DAG DP + rolling/2D Levenshtein Edit Distance cleanly.',
        syntax: '// Backbone MST + Critical DAG + Edit Diff pipeline',
        keyRules: ['Verify `used === n - 1` cleanly for MST', 'Verify `dist[u] !== -Infinity` in DAG Longest Path', 'Initialize `dp[i][0] = i` cleanly in Edit Distance'],
        commonMistakes: ['Mixing shortest-path logic with MST edge picking', 'Omission of empty-string base costs in Edit Distance'],
        terminology: [
          { term: 'Critical Path', definition: 'Longest weighted dependency chain inside a DAG determining minimum possible total project time.' },
          { term: 'Multi-Paradigm Solver', definition: 'Combining Greedy+DSU (MST), Graph DP (Critical Path), and Matrix DP (Edit Distance).' }
        ],
        code: `function runAlgoSuite() {
  // 1) Kruskal MST 4 nodes: [0,1,1],[1,2,2],[2,3,3],[0,3,9] -> 6
  const p = [0, 1, 2, 3], f = (x) => (p[x] === x ? x : (p[x] = f(p[x])));
  const edges = [[0,1,1],[1,2,2],[2,3,3],[0,3,9]].sort((a,b) => a[2]-b[2]);
  let mst = 0; for (const [u,v,w] of edges) { const ru=f(u), rv=f(v); if (ru!==rv) { p[rv]=ru; mst+=w; } }
  // 2) Edit distance 'cat' -> 'cut' = 1
  const a = 'cat', b = 'cut', dp = Array.from({length:4}, (_,i) => Array.from({length:4}, (_,j) => i===0?j:j===0?i:0));
  for (let i = 1; i <= 3; i++) for (let j = 1; j <= 3; j++) dp[i][j] = a[i-1]===b[j-1]?dp[i-1][j-1]:1+Math.min(dp[i-1][j],dp[i][j-1],dp[i-1][j-1]);
  console.log('MST:' + mst + ' Edit:' + dp[3][3]);
}
runAlgoSuite();`,
        expectedOutput: `MST:6 Edit:1`,
        lineByLine: [{ line: 'console.log(\'MST:\' + mst + \' Edit:\' + dp[3][3]);', explanation: 'Computes MST total `6` and minimal edit distance `1` cleanly.' }],
        exercise: {
          title: 'Combined LIS + MST Summary Check',
          question: 'Compute `lengthOfLIS([3, 1, 4, 2, 5])` (`3`) alongside `kruskalMST(3, [[0,1,2],[1,2,3],[0,2,10]])` (`5`) -> `"LIS:3 MST:5"`.',
          requirements: ['Run O(N log N) LIS and DSU Kruskal cleanly'],
          starterCode: `function suiteCheck() {\n  // return "LIS:X MST:Y"\n}\nconsole.log(suiteCheck());`,
          hint: 'LIS of `[3,1,4,2,5]` is `3` (`[1,2,5]`), MST of 3 nodes (`2+3`) is `5`.',
          testCases: [{ input: '', expectedOutput: 'LIS:3 MST:5' }],
          solutionCode: `function suiteCheck() {\n  const t = []; for (const x of [3,1,4,2,5]) { let l=0,r=t.length; while(l<r){const m=(l+r)>>1; if(t[m]<x)l=m+1;else r=m;} t[l]=x; }\n  const p=[0,1,2], f=(x)=>p[x]===x?x:(p[x]=f(p[x]));\n  const es=[[0,1,2],[1,2,3],[0,2,10]].sort((a,b)=>a[2]-b[2]); let mst=0;\n  for (const [u,v,w] of es) { const ru=f(u),rv=f(v); if(ru!==rv){p[rv]=ru;mst+=w;} }\n  return 'LIS:' + t.length + ' MST:' + mst;\n}\nconsole.log(suiteCheck());`,
          solutionExplanation: 'Executes Patience O(N log N) LIS + Kruskal O(E log E) MST cleanly in one pass.'
        },
        mcqs: [
          { q: 'Why does the Critical Path of a DAG build schedule use **MAX** (`dist[u] + w > dist[v]`) instead of MIN?', opts: ['Error bug', 'Downstream node `v` CANNOT start until its **slowest bottleneck prerequisite** completes!', 'MST prefers min', 'Uses less RAM'], ans: 1, exp: 'Minimum total project completion time equals longest path weight!' },
          { q: 'Which invariant keeps **Kruskal’s MST** correct when choosing `(u, v)` in ascending order?', opts: ['Longest edge wins', 'Any edge connecting two distinct components is the lightest edge across that cut -> **Cut Property**!', 'DFS post-order', 'DP recurrence'], ans: 1, exp: 'Cut Property proves every greedy Kruskal pick belongs to an optimal MST.' },
          { q: 'Worst-case Big O of `dp` Edit Distance vs Patience `LIS` on `N = 10,000`?', opts: ['Both `O(N log N)`', 'Edit Distance = **`O(N^2)` (~100M ops)**; Patience LIS = **`O(N log N)` (~130k ops)**!', 'Both `O(N)`', 'Both `O(N^3)`'], ans: 1, exp: 'Know concrete scaling limits for `N = 10,000`.' },
          { q: 'What guarantees Kruskal stops safely early once **`edgesUsed === V - 1`**?', opts: ['Loops faster only', 'Any `V`-vertex connected tree has strictly `V - 1` edges — scanning leftover heavier edges cannot improve weight!', 'Sort invalidates later edges', 'Avoids `find`'], ans: 1, exp: 'Early break cuts scanning remaining sorted edges cleanly.' },
          { q: 'Best algorithm class when an exact NP-Complete logistics problem only has **`N = 16` delivery stops**?', opts: ['Random guessing', '**Bitmask DP (`O(N^2 * 2^N)`)** / Branch & Bound yielding 100% optimal tour cleanly in milliseconds!', 'Counting Sort', 'Bellman-Ford'], ans: 1, exp: 'Held-Karp Bitmask DP solves exact TSP smoothly up to `N ~ 20`!' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'algorithms-proj-1',
    title: 'Multi-Stage Algorithm Benchmarker & Graph Solver',
    difficulty: 'Intermediate',
    overview: 'Implement Greedy Interval scheduling, Bellman-Ford negative cycle verification, and O(N log N) Patience LIS cleanly.',
    objectives: ['Choose right algorithm family per input graph/sequence', 'Verify edge-relaxation & Patience invariants cleanly'],
    requiredConcepts: ['Interval Sweep', 'Bellman-Ford', 'Patience LIS'],
    steps: ['Sort intervals for concurrency peaks', 'Run Bellman-Ford negative cycle verification', 'Compute O(N log N) LIS length'],
    sourceCode: `function lisLen(nums) {\n  const t = [];\n  for (const x of nums) { let l = 0, r = t.length; while (l < r) { const m = (l + r) >> 1; if (t[m] < x) l = m + 1; else r = m; } t[l] = x; }\n  return t.length;\n}\nconsole.log('LIS:', lisLen([10, 9, 2, 5, 3, 7, 101, 18]));`,
    expectedResult: 'LIS: 4',
    explanation: 'Demonstrates `O(N log N)` Patience Sorting tail maintenance cleanly.',
    extensions: ['Track parent indices to reconstruct actual LIS items', 'Pair with Kahn DAG Critical Path solver'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'alg-proj-log-scanner',
    title: 'KMP O(N + M) Log Matcher & Concurrency Peak',
    difficulty: 'Beginner',
    overview: 'Scan raw text logs without backtracking using KMP LPS failure tables alongside sorted start/end concurrency sweeps.',
    objectives: ['Precompute exact LPS array in `O(M)`', 'Match occurrences without moving text index backward'],
    requiredConcepts: ['KMP LPS', 'Sweep Line Concurrency', 'Worst-Case Linear Time'],
    steps: ['Construct LPS fallback jumps', 'Scan input stream linearly', 'Count peak interval overlap'],
    sourceCode: `function kmpCount(txt, pat) {\n  const lps = new Array(pat.length).fill(0);\n  for (let i = 1, l = 0; i < pat.length; ) { if (pat[i] === pat[l]) lps[i++] = ++l; else if (l > 0) l = lps[l - 1]; else lps[i++] = 0; }\n  let c = 0;\n  for (let i = 0, j = 0; i < txt.length; ) { if (txt[i] === pat[j]) { i++; j++; if (j === pat.length) { c++; j = lps[j - 1]; } } else if (j > 0) j = lps[j - 1]; else i++; }\n  return c;\n}\nconsole.log(kmpCount('ababxab', 'ab'));`,
    expectedResult: '3',
    explanation: 'Zero quadratic backtracking even against adversarial repetitive text inputs.',
    extensions: ['Extend with Aho-Corasick for multi-pattern scanning', 'Pair with Rabin-Karp rolling verification'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'alg-proj-mst-dp-suite',
    title: 'Kruskal MST & 2D Edit Distance Engine',
    difficulty: 'Advanced',
    overview: 'Combine DSU Kruskal MST optimization with Levenshtein Edit Distance in one deterministic suite.',
    objectives: ['Find minimum spanning network cost cleanly', 'Compute minimum edit steps with exact boundary base rows'],
    requiredConcepts: ['MST Cut Property', 'Union-Find', '2D Edit Distance'],
    steps: ['Sort graph edges ascending', 'Merge distinct sets via DSU', 'Run `(M+1) x (N+1)` Edit Distance table'],
    sourceCode: `const p = [0, 1, 2, 3], f = (x) => (p[x] === x ? x : (p[x] = f(p[x])));\nconst edges = [[0,1,1],[1,2,2],[2,3,3],[0,3,9]].sort((a,b) => a[2]-b[2]);\nlet mst = 0; for (const [u,v,w] of edges) { const ru=f(u), rv=f(v); if (ru!==rv) { p[rv]=ru; mst+=w; } }\nconsole.log('MST:', mst);`,
    expectedResult: 'MST: 6',
    explanation: 'Applies Cut Property edge selection cleanly across spanning components.',
    extensions: ['Reconstruct exact edits from `dp` table backward', 'Add `V - 1` disconnected graph guard'],
    languageLabel: 'JavaScript'
  }
];

export const batch6AlgorithmsCourse = {
  modules,
  projects
};
