import type { RichModuleInput } from '../richTopicBuilder';

export const batch6DsaPart4Modules: RichModuleInput[] = [
  {
    id: 'dsa-m5-dp-projects',
    title: 'Module 5: Dynamic Programming, Bitwise, Math & Capstone Projects',
    description: 'Master 1D/2D Dynamic Programming, Bitwise XOR/Masks, Number Theory for DSA, Interview Pattern Playbooks, and full end-to-end DSA projects.',
    topics: [
      {
        id: 'dsa-dp-fib',
        title: '1D Dynamic Programming (Memoization & Tabulation)',
        chapterTitle: 'Chapter 5: DP, Bitwise, Math & Projects',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Overlapping subproblems & optimal substructure', 'Top-Down Memoization vs Bottom-Up Table', 'House Robber & Climbing Stairs transitions', 'O(N) -> O(1) space rolling compression'],
        shortSummary: 'Eliminate exponential `O(2^N)` recomputation by caching subproblem states (`dp[i]`) and compressing rolling `O(1)` transitions.',
        whyImportant: 'Once you see `dp[i] = max(dp[i-1], dp[i-2] + nums[i])`, dozens of optimization problems collapse from exponential timeouts down to linear `O(N)` loops.',
        realWorldUse: 'Speech/text alignment, optimal resource allocation, and billing discount optimization.',
        explanation: [
          'Two signals reveal **Dynamic Programming**: (1) **Optimal Substructure** (optimal `n` uses optimal smaller subproblems) and (2) **Overlapping Subproblems** (naive recursion visits `f(3)` thousands of times!).',
          'Write the clean recurrence (`dp[i]`), switch Bottom-Up `for (i = 2..n)`, then notice `dp[i]` ONLY reads `dp[i-1]` and `dp[i-2]` — keeping two rolling variables shrinks space from `O(N)` straight down to **`O(1)`**!'
        ],
        howItWorks: 'House Robber on `[2, 7, 9, 3, 1]`: `prev2=0, prev1=0` -> `2 -> max(2,7)=7 -> max(7, 2+9)=11 -> max(11, 7+3)=11 -> max(11, 11+1)=12`!',
        syntax: 'const next = Math.max(prev1, prev2 + val); prev2 = prev1; prev1 = next;',
        keyRules: [
          'Define clearly in English what `dp[i]` represents (e.g. "max loot using houses `0..i`") BEFORE coding transitions!',
          'Verify base cases (`dp[0]`, `dp[1]`) on empty/1-element inputs cleanly',
          'Compress 1D/2D DP tables to rolling variables once transitions depend solely on `i - 1` and `i - 2`'
        ],
        commonMistakes: [
          'Assuming greedy choices (`skip largest immediate`) work globally in House Robber (`[2, 7, 9, 3, 1]` fails greedy `7` vs `2+9+1=12`!)',
          'Forgetting unreachable sentinel `Infinity` in min-coin DP (`new Array(amt + 1).fill(Infinity)`)'
        ],
        terminology: [
          { term: 'Memoization (Top-Down)', definition: 'Caching recursive function returns keyed by state arguments so each state evaluates once.' },
          { term: 'Tabulation (Bottom-Up)', definition: 'Iterative table filling from smallest base cases upward, eliminating recursion stack overhead.' }
        ],
        code: `function robHouses(nums) {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) {
    const best = Math.max(prev1, prev2 + x);
    prev2 = prev1;
    prev1 = best;
  }
  return prev1;
}
console.log('Max Loot:', robHouses([2, 7, 9, 3, 1]));`,
        expectedOutput: `Max Loot: 12`,
        lineByLine: [
          { line: 'const best = Math.max(prev1, prev2 + x);', explanation: 'Chooses best of skipping house `i` (`prev1`) or robbing `i` plus `prev2` (`2 + 9 + 1 = 12`).' },
          { line: 'prev2 = prev1; prev1 = best;', explanation: 'Slides rolling state forward in strict `O(1)` extra space.' }
        ],
        exercise: {
          title: 'Coin Change (Minimum Coins Needed)',
          question: 'Find minimum coins from `[1, 3, 4]` to make target `6` (`2` via `3+3`, NOT greedy `4+1+1`!) cleanly.',
          requirements: ['Bottom-up `dp[0..amount]` initialization with `Infinity`'],
          starterCode: `function coinChangeMin(coins, amount) {\n  // return minimum coin count or -1\n}\nconsole.log(coinChangeMin([1, 3, 4], 6));`,
          hint: 'Set `dp = new Array(amount + 1).fill(Infinity); dp[0] = 0;`, then `for (a = 1..amount) for (c of coins) if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function coinChangeMin(coins, amount) {\n  const dp = new Array(amount + 1).fill(Infinity);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) if (a >= c) dp[a] = Math.min(dp[a], dp[a - c] + 1);\n  }\n  return dp[amount] === Infinity ? -1 : dp[amount];\n}\nconsole.log(coinChangeMin([1, 3, 4], 6));`,
          solutionExplanation: 'Proves DP overcomes greedy `[4,1,1]` suboptimality cleanly returning `2` (`3 + 3`).'
        },
        mcqs: [
          { q: 'Two defining traits proving a problem fits **Dynamic Programming**?', opts: ['Sorted input + Stack', '**Overlapping Subproblems + Optimal Substructure**', 'Negative weights + Queue', 'Power-of-2 size'], ans: 1, exp: 'If subproblems never overlap, plain Divide & Conquer suffices without DP tables.' },
          { q: 'Complexity jump achieved by adding memoization `memo[n]` to recursive Fibonacci (`O(2^N)` -> ?)?', opts: ['`O(N^2)`', '**`O(N)` time, `O(N)` space** (or **`O(1)` space** iteratively!)', '`O(log N)`', '`O(N log N)`'], ans: 1, exp: 'Each state `0..N` computes strictly once.' },
          { q: 'Why initialize `dp` with **`Infinity`** instead of `0` in Minimum Coin Change (`dp[0] = 0`)?', opts: ['Saves RAM', '`Math.min(0, x)` would always keep `0` everywhere! `Infinity` signals unreachable totals cleanly!', 'Handles floats', 'Prevents loops'], ans: 1, exp: 'And check `dp[amount] === Infinity ? -1 : dp[amount]` at return!' },
          { q: 'Why do Top-Down recursive DP solutions still crash on `N = 100,000` even with `O(N)` memoization?', opts: ['Map slow', 'Call stack depth `100,000` blows **`Maximum call stack size exceeded`** — rewrite iterative Bottom-Up!', 'Floats break', 'Array limit'], ans: 1, exp: 'Bottom-up tabulation avoids stack overflow AND eliminates recursion call overhead.' },
          { q: 'Why can **House Robber** compress `dp[0..N]` into just **2 variables (`prev1, prev2`)** (`O(1)` space)?', opts: ['No loops', 'Transition `dp[i]` reads ONLY `dp[i - 1]` and `dp[i - 2]`, never earlier indices!', 'Sorted values', 'Greedy only'], ans: 1, exp: 'State space compresses cleanly to window size 2.' }
        ]
      },
      {
        id: 'dsa-dp-2d-knapsack-lcs',
        title: '2D Dynamic Programming: 0/1 Knapsack & LCS',
        chapterTitle: 'Chapter 5: DP, Bitwise, Math & Projects',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['0/1 vs Unbounded loop direction!', 'Longest Common Subsequence (LCS)', 'Edit Distance 3-branch transition', 'Grid Unique Paths'],
        shortSummary: 'Master 2-state DP tables (`i`, `capacity`/`j`), distinguish 0/1 backward loops from unbounded forward loops, and solve LCS cleanly.',
        whyImportant: 'Git/file diffing (`LCS` / `Edit Distance`), budget selection (`0/1 Knapsack`), and grid DP form the backbone of multi-dimensional DP.',
        realWorldUse: 'Git line diffs (Longest Common Subsequence), fuzzy typo Edit Distance, and optimal ad-budget packs.',
        explanation: [
          'In **0/1 Knapsack** (`take once`), each item `i` either gets skipped (`dp[i-1][w]`) or taken (`val[i] + dp[i-1][w - wt[i]]`). Notice compressing 0/1 Knapsack to 1D `dp[w]` MUST loop capacity **`w` BACKWARD (`W` down to `wt[i]`)** — looping forward reuses item `i` infinitely (**Unbounded Knapsack**)!',
          'For **LCS** of strings `a` and `b`: if `a[i-1] === b[j-1]` take `1 + dp[i-1][j-1]`, else `Math.max(dp[i-1][j], dp[i][j-1])`.'
        ],
        howItWorks: 'Dry run LCS (`"abcde"`, `"ace"`): matches `a`, `c`, `e` diagonally -> length `3`.',
        syntax: 'for (let w = cap; w >= wt; w--) dp[w] = Math.max(dp[w], dp[w - wt] + val); // 0/1 reverse!',
        keyRules: [
          'Use **`(M + 1) x (N + 1)`** tables with row/col `0` initialized cleanly so `i - 1, j - 1` lookups never go out of bounds',
          'In 1D space-compressed Knapsack: loop `w` **DOWN (`cap -> wt`)** for **0/1 (at most once)**, and **UP (`wt -> cap`)** for **Unbounded (unlimited reuse)**!',
          'Verify whether problem allows partial fractional splits (Greedy!) vs whole discrete items (**0/1 Knapsack DP**!)'
        ],
        commonMistakes: [
          'Looping `w` forward in 1D 0/1 Knapsack and accidentally reusing the same item multiple times!',
          'Confusing Longest Common **Subsequence** (gaps allowed, `Math.max(up, left)`) with Longest Common **Substring** (contiguous, reset `0` on mismatch!)'
        ],
        terminology: [
          { term: '0/1 vs Unbounded Direction', definition: 'Reverse capacity loop prevents same-row reuse (0/1); forward loop enables multiple reuse (Unbounded).' },
          { term: 'LCS vs Substring', definition: 'Subsequence preserves relative order allowing gaps; substring must stay strictly contiguous.' }
        ],
        code: `function knapsack01(weights, values, cap) {
  const dp = new Array(cap + 1).fill(0);
  for (let i = 0; i < weights.length; i++) {
    for (let w = cap; w >= weights[i]; w--) {
      dp[w] = Math.max(dp[w], dp[w - weights[i]] + values[i]);
    }
  }
  return dp[cap];
}
console.log('Max Value:', knapsack01([1, 3, 4, 5], [1, 4, 5, 7], 7));`,
        expectedOutput: `Max Value: 9`,
        lineByLine: [
          { line: 'for (let w = cap; w >= weights[i]; w--)', explanation: 'Backward scan reads untouched previous-item states (`3+4=7 -> 4+5=9`) strictly once per item!' }
        ],
        exercise: {
          title: 'Longest Common Subsequence (LCS)',
          question: 'Compute LCS length between `"AGGTAB"` and `"GXTXAYB"` (`"GTAB"` -> `4`).',
          requirements: ['2D `(m+1) x (n+1)` DP table cleanly returning `4`'],
          starterCode: `function lcs(a, b) {\n  // return LCS length\n}\nconsole.log(lcs('AGGTAB', 'GXTXAYB'));`,
          hint: 'If `a[i-1] === b[j-1]` -> `1 + dp[i-1][j-1]`, else `Math.max(dp[i-1][j], dp[i][j-1])`.',
          testCases: [{ input: '', expectedOutput: '4' }],
          solutionCode: `function lcs(a, b) {\n  const m = a.length, n = b.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      dp[i][j] = a[i - 1] === b[j - 1] ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);\n    }\n  }\n  return dp[m][n];\n}\nconsole.log(lcs('AGGTAB', 'GXTXAYB'));`,
          solutionExplanation: 'Matches `G, T, A, B` cleanly in `O(M * N)` time (`4`).'
        },
        mcqs: [
          { q: 'Why MUST 1D space-optimized **0/1 Knapsack** loop weight `w` **BACKWARD (`cap -> wt[i]`)**?', opts: ['JS speedup', 'Reading `dp[w - wt]` backward reads strictly from the **previous row** so item `i` is NEVER picked multiple times!', 'Avoids `0` index', 'Handles negative weights'], ans: 1, exp: 'Forward loops mutate `dp[w - wt]` earlier in the same pass, turning 0/1 into Unbounded Knapsack!' },
          { q: 'Exact change in recurrence turning **Longest Common Subsequence** (`"abcde" & "ace" = 3`) into **Longest Common Substring** (`= 1`)?', opts: ['Sort strings', 'On `a[i-1] !== b[j-1]`, set `dp[i][j] = 0` (and track global max) instead of `Math.max(up, left)`!', 'Use `dp[m][n]` always', 'Reverse `b`'], ans: 1, exp: 'Contiguous substrings break to `0` immediately on mismatch.' },
          { q: 'When is **Fractional Knapsack** solvable greedily (`O(N log N)` by `value / weight`), unlike **0/1 Knapsack**?', opts: ['Always identical', 'Only when items can be cut into arbitrary **fractional pieces** (`50%` of gold dust), never whole indivisible items!', 'Only for `cap < 10`', 'When values equal'], ans: 1, exp: 'Whole discrete items (`0/1`) require DP (`NP-hard` in general `W`).' },
          { q: 'Three unit-cost operations combined inside **Levenshtein Edit Distance** (`dp[i][j]`) on mismatch?', opts: ['Swap, Sort, Hash', '**Insert (`dp[i][j-1]`), Delete (`dp[i-1][j]`), Replace (`dp[i-1][j-1]`)**', 'Split, Merge, Reverse', 'Add, Mul, Mod'], ans: 1, exp: 'Each step picks `1 + min(insert, delete, replace)` cleanly.' },
          { q: 'Complexity of classic `(M+1) x (N+1)` LCS / Edit Distance table?', opts: ['`O(M + N)`', '**`O(M * N)`** time (space can compress to **`O(min(M, N))`** using 2 rolling rows!)', '`O(2^M)`', '`O(M log N)`'], ans: 1, exp: 'Rolling row optimization drops 2D space down to linear cleanly.' }
        ]
      },
      {
        id: 'dsa-bit-manipulation',
        title: 'Bit Manipulation, XOR Tricks & Bitmasks',
        chapterTitle: 'Chapter 5: DP, Bitwise, Math & Projects',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['& | ^ ~ << >> operators', 'x ^ x === 0 Single Number cancellation', 'n & (n - 1) Kernighan bit counting', 'Bitmask subset enumeration'],
        shortSummary: 'Operate directly on binary bits in `O(1)` hardware cycles for XOR deduplication, bit counting, power-of-two checks, and compact `2^N` state masks.',
        whyImportant: 'Bitmasks compress boolean subset flags cleanly into a single integer key for fast DP (`N <= 20`) and parity/XOR trick problems.',
        realWorldUse: 'Linux file permission flags (`rwx`), Bloom filters, graphics alpha masks, and compression encodings.',
        explanation: [
          'Two foundational identities unlock most bit problems: **`x ^ x === 0`** (canceling duplicates to isolate the lone Single Number in `O(1)` space!) and **`n & (n - 1)`** (stripping the lowest set `1` bit, counting popcount in strictly `O(set bits)` AND checking `n > 0 && (n & (n - 1)) === 0` for Powers of Two!).',
          'To test bit `k` use `(mask >> k) & 1`; to set bit `k` use `mask | (1 << k)`; to flip bit `k` use `mask ^ (1 << k)`.'
        ],
        howItWorks: 'Dry run Single Number on `[4, 1, 2, 1, 2]`: `4 ^ 1 ^ 2 ^ 1 ^ 2 = 4 ^ (1 ^ 1) ^ (2 ^ 2) = 4 ^ 0 = 4`!',
        syntax: 'n > 0 && (n & (n - 1)) === 0 // Power of Two\n(mask >> i) & 1 // Read bit i',
        keyRules: [
          'Bitwise shifts in JS truncate to 32-bit signed ints (`1 << 31` is negative! Use `>>>` for unsigned shifts or `BigInt` past 30 bits)',
          'Verify `n > 0` before checking `(n & (n - 1)) === 0` so `0` does not falsely pass Power-of-Two!',
          'Parenthesize bitwise operators cleanly (`(a & 1) === 0`) — `===` binds TIGHTER than `&` / `^` in most C-family languages!'
        ],
        commonMistakes: [
          'Writing `if (x & 1 === 0)` without parentheses (parses as `x & (1 === 0)` -> `x & false` bug!)',
          'Using `1 << k` cleanly past `k >= 31` in JS signed 32-bit bitwise ops'
        ],
        terminology: [
          { term: 'Kernighan Trick (n & (n - 1))', definition: 'Clears the rightmost `1`-bit directly without scanning zero positions.' },
          { term: 'Bitmask', definition: 'Integer whose `i`-th bit compactly encodes boolean membership of element `i` in `O(1)`.' }
        ],
        code: `function singleNumber(nums) {
  let acc = 0;
  for (const x of nums) acc ^= x;
  return acc;
}
function popcount(n) {
  let c = 0;
  while (n > 0) { n &= n - 1; c++; }
  return c;
}
console.log('Single:', singleNumber([4, 1, 2, 1, 2]), 'Bits(29):', popcount(29));`,
        expectedOutput: `Single: 4 Bits(29): 4`,
        lineByLine: [
          { line: 'for (const x of nums) acc ^= x;', explanation: 'Pairs cancel (`x ^ x = 0`), leaving unique `4` in `O(N)` time & `O(1)` space.' },
          { line: 'while (n > 0) { n &= n - 1; c++; }', explanation: '`29 = 11101b` has 4 set bits cleared in strictly 4 iterations.' }
        ],
        exercise: {
          title: 'Missing Number via XOR (O(1) Space)',
          question: 'Given `[3, 0, 1]` containing `N = 3` numbers from `[0..3]`, find missing `2` via XOR without sorting or overflow-prone sums.',
          requirements: ['XOR all indices `0..N` and all array values cleanly'],
          starterCode: `function missingNumber(nums) {\n  // xor indices 0..n with nums elements\n}\nconsole.log(missingNumber([3, 0, 1]));`,
          hint: 'Start `ans = nums.length`, then `ans ^= i ^ nums[i]`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function missingNumber(nums) {\n  let ans = nums.length;\n  for (let i = 0; i < nums.length; i++) ans ^= i ^ nums[i];\n  return ans;\n}\nconsole.log(missingNumber([3, 0, 1]));`,
          solutionExplanation: 'All present values `[0,1,3]` cancel their index counterparts cleanly, exposing missing `2`.'
        },
        mcqs: [
          { q: 'Precedence bug in C/Java/JS expression **`if (n & 1 === 0)`** (without parentheses around `n & 1`)?', opts: ['Works fine', '`===` binds tighter than `&`, evaluating `n & (1 === 0)` -> `n & 0 === 0` (`false`)!', 'Shifts left', 'Overflows'], ans: 1, exp: 'ALWAYS write **`(n & 1) === 0`**!' },
          { q: 'Edge case missed by checking ONLY `(n & (n - 1)) === 0` for Power of Two?', opts: ['`n = 2`', '**`n = 0`** (`0 & -1 === 0` passes falsely unless `n > 0` is also checked!)', '`n = 16`', '`n = 1`'], ans: 1, exp: 'Enforce **`n > 0 && (n & (n - 1)) === 0`**!' },
          { q: 'How many loop iterations does `while (n > 0) { n &= n - 1; c++; }` run on `n = 64` (`1000000b`)?', opts: ['7', '**1** (clears the single set bit immediately!)', '64', '6'], ans: 1, exp: 'Runs once per `1`-bit, not once per bit width.' },
          { q: 'Why do bitmask DP algorithms typically require `N <= 20` items?', opts: ['No bitwise past 20', 'Bitmask state table requires **`2^N`** states (`2^20 = ~1M` fits in 1s, `2^30 = 1B` blows RAM & TLE!)', 'Only even N works', 'Overflow at 21'], ans: 1, exp: 'Exponential mask dimension caps practical `N` around ~20.' },
          { q: 'Fastest `O(1)` bit expression to swap integers `a, b` cleanly without a temp variable (or why modern compilers prefer a temp)?', opts: ['`a ^= b; b ^= a; a ^= b` (fails ONLY if `a` and `b` alias the EXACT SAME memory slot, zeroing itself!)', '`a & b`', '`a << b`', '`~a`'], ans: 0, exp: 'Great XOR fact—and always guard aliasing `if (i !== j)`!' }
        ]
      },
      {
        id: 'dsa-math-primes-mod',
        title: 'Math for DSA: GCD, Sieve of Eratosthenes & Modular Math',
        chapterTitle: 'Chapter 5: DP, Bitwise, Math & Projects',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Euclidean GCD O(log min(a,b))', 'LCM overflow-safe `(a / gcd) * b`', 'Sieve of Eratosthenes O(N log log N)', 'Modular arithmetic `(a * b) % MOD`'],
        shortSummary: 'Compute greatest common divisors in logarithmic steps, find primes up to `10^7` with the Sieve of Eratosthenes, and stay overflow-safe under `10^9 + 7`.',
        whyImportant: 'Counting paths modulo `10^9 + 7`, reducing fractions cleanly, and factorizing queries all rely on Euclidean GCD and Sieve bounds.',
        realWorldUse: 'RSA/ECDSA number theory, fraction/aspect-ratio simplifiers, and hash-table prime sizing.',
        explanation: [
          '**Euclidean GCD** (`gcd(a, b) = b === 0 ? a : gcd(b, a % b)`) terminates in `<= 2 * log2(min(a,b))` steps! And **LCM** MUST divide FIRST (`(a / gcd(a, b)) * b`) to avoid multiplying past integer limits needlessly.',
          '**Sieve of Eratosthenes** marks multiples starting from **`i * i`** (`< i*i` were already marked by smaller primes!), taking just **`O(N log log N)`** (~linear!) up to `10^7`.'
        ],
        howItWorks: 'Sieve up to `N`: walk primes `i` up to `Math.sqrt(N)`; inner loop crosses `j = i * i; j <= N; j += i`.',
        syntax: 'const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));',
        keyRules: [
          'Take modulo `(a % MOD + MOD) % MOD` in JS/C++ whenever intermediate subtractions can turn negative!',
          'Start Sieve inner loop at **`i * i`**, NOT `2 * i`, and stop outer loop at `i * i <= N`',
          'Compute `lcm(a, b)` as `(a / gcd(a, b)) * b` (divide before multiplying cleanly)'
        ],
        commonMistakes: [
          'Forgetting `% MOD` at intermediate additions/multiplications and overflowing past `Number.MAX_SAFE_INTEGER` (`2^53 - 1`)!',
          'Writing `MOD` subtraction `((a - b) % MOD)` without `+ MOD` (`-3 % 10 === -3` in JS/C++!)'
        ],
        terminology: [
          { term: 'Sieve of Eratosthenes', definition: 'Multi-pass prime generator crossing prime multiples starting from `p^2` in `O(N log log N)`.' },
          { term: 'Modular Congruence', definition: 'Applying `(a op b) % M` safely after additions/multiplications (never direct division without modular inverse!).' }
        ],
        code: `function sieveCount(n) {
  const isPrime = new Uint8Array(n + 1).fill(1);
  isPrime[0] = 0; isPrime[1] = 0;
  for (let i = 2; i * i <= n; i++) {
    if (isPrime[i]) for (let j = i * i; j <= n; j += i) isPrime[j] = 0;
  }
  let count = 0;
  for (let i = 2; i <= n; i++) count += isPrime[i];
  return count;
}
console.log('Primes <= 30:', sieveCount(30));`,
        expectedOutput: `Primes <= 30: 10`,
        lineByLine: [
          { line: 'for (let i = 2; i * i <= n; i++)', explanation: 'Stops outer loop at `sqrt(N)` cleanly.' },
          { line: 'for (let j = i * i; j <= n; j += i)', explanation: 'Skips smaller multiples already crossed out by primes `< i` (`10` primes <= 30).' }
        ],
        exercise: {
          title: 'Euclidean GCD & Overflow-Safe LCM',
          question: 'Compute `gcd(48, 18)` (`6`) and `lcm(12, 18)` (`36`) cleanly without floating point.',
          requirements: ['Iterative or recursive Euclidean `gcd` + divide-first `lcm`'],
          starterCode: `function gcd(a, b) { /* Euclid */ }\nfunction lcm(a, b) { /* divide first */ }\nconsole.log(gcd(48, 18), lcm(12, 18));`,
          hint: '`while (b) { [a, b] = [b, a % b]; } return a;`.',
          testCases: [{ input: '', expectedOutput: '6 36' }],
          solutionCode: `function gcd(a, b) { while (b !== 0) { const t = b; b = a % b; a = t; } return a; }\nfunction lcm(a, b) { return (a / gcd(a, b)) * b; }\nconsole.log(gcd(48, 18), lcm(12, 18));`,
          solutionExplanation: '`gcd(48, 18) = 6` and `lcm(12, 18) = (12/6) * 18 = 36`.'
        },
        mcqs: [
          { q: 'Why does **Sieve of Eratosthenes** start marking inner multiples at **`i * i`** instead of `2 * i`?', opts: ['Style rule', 'Every composite `k * i` with `k < i` ALREADY had prime factor `<= k < i` and was already marked earlier!', 'Skips `i = 2`', 'Saves outer loop'], ans: 1, exp: 'Removes huge duplicate inner iterations cleanly.' },
          { q: 'Why compute `lcm(a, b)` as `(a / gcd(a, b)) * b` instead of `(a * b) / gcd(a, b)`?', opts: ['Faster', 'Dividing first prevents unnecessary intermediate `a * b` integer overflow!', 'Works for `0`', 'More accurate floats'], ans: 1, exp: 'Since `gcd(a, b)` divides `a` cleanly, exact division always yields an integer!' },
          { q: 'Exact runtime complexity of **Sieve of Eratosthenes** up to `N`?', opts: ['`O(N^2)`', '`O(N * sqrt(N))`', '**`O(N log log N)`** (almost linear!)', '`O(log N)`'], ans: 2, exp: 'Harmonic sum of reciprocals of primes `sum(1/p) ~ log log N`.' },
          { q: 'Why is `(a / b) % 1000000007` mathematically WRONG in modular arithmetic?', opts: ['Overflow', 'Division requires multiplying by the **Modular Inverse (`pow(b, MOD - 2, MOD)`)** when `MOD` is prime, NEVER raw `/`!', 'Floating point only', 'Slow'], ans: 1, exp: 'Fermat’s Little Theorem gives modular inverses cleanly modulo primes.' },
          { q: 'Time complexity of Euclidean `gcd(a, b)`?', opts: ['`O(min(a, b))`', '**`O(log(min(a, b)))`**', '`O(sqrt(a))`', '`O(1)`'], ans: 1, exp: 'Every 2 steps shrinks numbers by at least half (worst case consecutive Fibonacci pairs).' }
        ]
      },
      {
        id: 'dsa-interview-patterns',
        title: 'DSA Interview Pattern Playbook & Constraint Decision Matrix',
        chapterTitle: 'Chapter 5: DP, Bitwise, Math & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Constraints -> Target Big O table', 'Recognizing the 12 core patterns', 'Dry-run edge-case checklist', 'Explaining trade-offs clearly'],
        shortSummary: 'Translate problem constraints (`N <= 20`, `10^5`, `10^9`) and wording signals directly into the right optimal DSA pattern cleanly.',
        whyImportant: 'In timed interviews, choosing the wrong family (`Backtracking` vs `DP`, `BFS` vs `Dijkstra`, `Greedy` vs `Knapsack`) wastes 25 minutes upfront.',
        realWorldUse: 'Technical coding interviews, timed competitions, and system bottleneck modeling.',
        explanation: [
          'Read `N` first: **`N <= 20` -> Backtracking / Bitmask DP (`2^N`)**; **`N <= 2,000` -> `O(N^2)` / 2D DP**; **`N <= 10^5` -> `O(N)` or `O(N log N)`** (Sorting, Sliding Window, Binary Search, Heap, Union-Find, Segment Tree); **`N <= 10^9` -> Math or Binary Search on Answer (`O(log N)` / `O(N log Max)`)**!',
          'Always test **5 classic edge cases** verbally BEFORE running: empty (`[]`), single element (`[x]`), all duplicates (`[5,5,5]`), sorted/reverse-sorted, and negative/zero values.'
        ],
        howItWorks: 'Match structure clues fast: "next greater" -> Monotonic Stack; "contiguous subarray" -> Sliding Window / Prefix Sum; "connected components" -> Union-Find / DFS; "shortest path unweighted" -> BFS vs weighted `>= 0` -> Dijkstra.',
        syntax: '// N <= 20 -> 2^N | N <= 10^3 -> N^2 | N <= 10^5 -> N log N | N <= 10^9 -> log N / Math',
        keyRules: [
          'Map input bounds `N` to permissible Big O BEFORE writing line 1 of code',
          'Walk a 4-element tricky example (including ties or negatives) by hand to verify off-by-one bounds',
          'State Time + Auxiliary Space (including recursion call stack!) proactively after coding'
        ],
        commonMistakes: [
          'Jumping directly into brute-force code without clarifying whether input is sorted, contains negatives, or allows duplicates',
          'Forgetting recursion call stack height when quoting space complexity'
        ],
        terminology: [
          { term: 'Constraint-Driven Design', definition: 'Deduction mapping judge bounds (`10^5`, `20`, `10^9`) cleanly to exact viable asymptotic classes.' },
          { term: 'Edge-Case Audit', definition: 'Checking empty, 1-item, duplicate, cycle, negative, and boundary overflow scenarios systematically.' }
        ],
        code: `function recommendComplexity(n) {
  if (n <= 20) return 'O(2^N) Backtrack / Bitmask';
  if (n <= 2000) return 'O(N^2) 2D DP / Nested';
  if (n <= 200000) return 'O(N log N) Sort/Heap/SegTree';
  return 'O(log N) / O(1) Math / BSearch';
}
console.log([15, 1000, 100000, 1000000000].map(recommendComplexity).join(' | '));`,
        expectedOutput: `O(2^N) Backtrack / Bitmask | O(N^2) 2D DP / Nested | O(N log N) Sort/Heap/SegTree | O(log N) / O(1) Math / BSearch`,
        lineByLine: [
          { line: 'if (n <= 20) return ...; if (n <= 2000) ...', explanation: 'Codifies exact constraint-to-algorithm intuition expected in senior interviews.' }
        ],
        exercise: {
          title: 'Multi-Pattern Interview Selector & Mock',
          question: 'Write `pickAlgo(needsShortest, weightedPositive, sorted)` returning `"BSearch"`, `"Dijkstra"`, or `"BFS"` for `[ [false,false,true], [true,true,false], [true,false,false] ]`.',
          requirements: ['Route problem requirements cleanly onto optimal DSA choice'],
          starterCode: `function pickAlgo(shortest, weighted, sorted) {\n  // return BSearch | Dijkstra | BFS\n}\nconsole.log(pickAlgo(false,false,true), pickAlgo(true,true,false), pickAlgo(true,false,false));`,
          hint: 'Handle `sorted` search vs weighted/unweighted graph shortest paths cleanly.',
          testCases: [{ input: '', expectedOutput: 'BSearch Dijkstra BFS' }],
          solutionCode: `function pickAlgo(shortest, weighted, sorted) {\n  if (!shortest && sorted) return 'BSearch';\n  return weighted ? 'Dijkstra' : 'BFS';\n}\nconsole.log(pickAlgo(false,false,true), pickAlgo(true,true,false), pickAlgo(true,false,false));`,
          solutionExplanation: 'Reinforces fast pattern classification under timed interview conditions.'
        },
        mcqs: [
          { q: 'Input limit is **`N <= 18`**, and problem asks for minimum-cost Hamiltonian assignment. Which Big O + Pattern fits cleanly?', opts: ['`O(N)` Greedy', '**`O(N * 2^N)` Bitmask DP / Backtracking**', '`O(N^3)`', 'Counting Sort'], ans: 1, exp: '`N <= 20` is the classic signature for `2^N` state space.' },
          { q: 'Constraint **`N = 100,000`** with "find longest subarray where max - min `<= K`": optimal algorithm?', opts: ['Nested `O(N^2)`', '**Sliding Window + 2 Monotonic Deques (`O(N)`)**', 'Backtracking', 'Floyd-Warshall'], ans: 1, exp: 'Two deques maintain live window max & min cleanly in `O(1)` amortized!' },
          { q: 'Problem asks "Minimize the MAXIMUM server latency across `K` workers" with `N = 10^5, Latency <= 10^9`?', opts: ['`O(N^2)` DP', '**Binary Search on Answer (`O(N log Max)`)**', 'BFS', 'Hash Map'], ans: 1, exp: 'Monotonic feasibility check over `[1..10^9]` runs in ~30 passes!' },
          { q: 'Which pattern solves "check if course schedule has circular prerequisites"?', opts: ['Binary Search', '**Kahn Topological Sort / 3-color DFS Cycle Detection (`O(V + E)`)**', 'Sliding Window', 'QuickSort'], ans: 1, exp: 'Directed graph cycle detection.' },
          { q: 'Why verify `[1]` (1-element) and `[2, 2, 2]` (all duplicates) BEFORE finalizing Binary Search or Two Pointers?', opts: ['Style points', 'Catches off-by-one loop bounds (`l <= r` vs `l < r`) and infinite-skipping tie bugs cleanly!', 'Speeds up runtime', 'Needed by JS only'], ans: 1, exp: 'Most interview bugs live on length-1 or all-equal boundary inputs.' }
        ]
      },
      {
        id: 'dsa-project-beginner-stack-calc',
        title: 'Project 1 (Beginner): Parentheses-Aware Stack Expression Engine',
        chapterTitle: 'Chapter 5: DP, Bitwise, Math & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 22,
        subtopics: ['Infix -> Postfix / Dual-Stack Eval', 'Operator precedence (`* /` before `+ -`)', 'Parentheses nesting', 'Syntax & divide-by-zero checks'],
        shortSummary: 'Build a complete calculator evaluator supporting `+`, `-`, `*`, `/`, and nested parentheses cleanly using Stacks in `O(N)` time.',
        whyImportant: 'Unites token parsing, LIFO Stacks, and operator precedence cleanly inside a concrete real-world compiler engine.',
        realWorldUse: 'Spreadsheet formula engines, SQL WHERE expression evaluators, and scripting interpreters.',
        explanation: [
          'Use an **operand stack** and an **operator stack** (Shunting-Yard / Basic Calculator). Whenever an operator of `<=` precedence arrives, resolve higher/equal operators currently atop the stack first!',
          "Parentheses push `'('` cleanly as a barrier; encountering `')'` resolves down to `'('` and discards the delimiter."
        ],
        howItWorks: 'Trace `"(2 + 3) * 4 - 1"`: resolves `2 + 3 = 5`, then `5 * 4 = 20`, then `20 - 1 = 19` in one `O(N)` scan.',
        syntax: 'while (ops.length && prec[ops.at(-1)] >= prec[ch]) applyTop();',
        keyRules: [
          'Parse multi-digit numbers cleanly in a `while (isDigit)` inner scan rather than single characters',
          'Pop `b` FIRST then `a` SECOND (`a - b`, `Math.trunc(a / b)`) to preserve left-to-right associativity',
          'Treat `(` strictly as lowest precedence boundary inside the operator stack'
        ],
        commonMistakes: [
          'Evaluating `a / b` backward as `b / a` when popping two values from the operand stack',
          'Splitting single digits blindly (`"12"` treated as `1` and `2`!)'
        ],
        terminology: [
          { term: 'Shunting-Yard Algorithm', definition: 'Dijkstra’s stack algorithm converting infix math expressions with precedence and parentheses cleanly.' },
          { term: 'Left Associativity', definition: 'Ensuring `10 - 3 - 2` evaluates `(10 - 3) - 2 = 5`, triggered via `>=` precedence check.' }
        ],
        code: `function evaluateExpr(s) {
  const nums = [], ops = [], prec = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const apply = () => {
    const b = nums.pop(), a = nums.pop(), op = ops.pop();
    nums.push(op === '+' ? a + b : op === '-' ? a - b : op === '*' ? a * b : Math.trunc(a / b));
  };
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === ' ') continue;
    if (ch >= '0' && ch <= '9') {
      let val = 0;
      while (i < s.length && s[i] >= '0' && s[i] <= '9') val = val * 10 + Number(s[i++]);
      i--; nums.push(val);
    } else if (ch === '(') ops.push(ch);
    else if (ch === ')') { while (ops[ops.length - 1] !== '(') apply(); ops.pop(); }
    else { while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= prec[ch]) apply(); ops.push(ch); }
  }
  while (ops.length) apply();
  return nums[0];
}
console.log('Result:', evaluateExpr('(12 + 8) * 3 - 10 / 2'));`,
        expectedOutput: `Result: 55`,
        lineByLine: [
          { line: 'while (i < s.length && s[i] >= \'0\' && s[i] <= \'9\')', explanation: 'Parses multi-digit operands (`12`, `10`) cleanly in linear time.' },
          { line: 'prec[ops[ops.length - 1]] >= prec[ch]', explanation: 'Applies `*`/`/` and equal left-associative ops strictly before pushing lower/next operators (`20 * 3 - 5 = 55`).' }
        ],
        exercise: {
          title: 'Extend Calculator with Left-to-Right Division & Unary Safe Eval',
          question: 'Evaluate `"100 / (2 + 3) * 4 - 20"` cleanly using `evaluateExpr` style stack logic (`60`).',
          requirements: ['Preserve strict left-to-right `>=` evaluation so `(100 / 5) * 4 = 80` (NOT `100 / 20`!)'],
          starterCode: `function calcLeft(s) {\n  // implement dual-stack O(N) evaluator\n}\nconsole.log(calcLeft('100 / (2 + 3) * 4 - 20'));`,
          hint: 'Because `/` and `*` share precedence `2`, `>=` triggers `100 / 5 = 20` BEFORE `*` runs `20 * 4 = 80`!',
          testCases: [{ input: '', expectedOutput: '60' }],
          solutionCode: `function calcLeft(s) {\n  const nums = [], ops = [], p = { '+': 1, '-': 1, '*': 2, '/': 2 };\n  const run = () => { const b = nums.pop(), a = nums.pop(), o = ops.pop(); nums.push(o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:Math.trunc(a/b)); };\n  for (let i = 0; i < s.length; i++) {\n    const c = s[i]; if (c === ' ') continue;\n    if (c >= '0' && c <= '9') { let v = 0; while (i < s.length && s[i] >= '0' && s[i] <= '9') v = v * 10 + Number(s[i++]); i--; nums.push(v); }\n    else if (c === '(') ops.push(c);\n    else if (c === ')') { while (ops[ops.length - 1] !== '(') run(); ops.pop(); }\n    else { while (ops.length && ops[ops.length - 1] !== '(' && p[ops[ops.length - 1]] >= p[c]) run(); ops.push(c); }\n  }\n  while (ops.length) run(); return nums[0];\n}\nconsole.log(calcLeft('100 / (2 + 3) * 4 - 20'));`,
          solutionExplanation: 'Correctly respects left-to-right associativity (`(100 / 5) * 4 - 20 = 60`).'
        },
        mcqs: [
          { q: 'Why use `>=` (NOT strictly `>`) in `prec[ops.top] >= prec[ch]`?', opts: ['Saves 1 check', 'Handles **left-associativity** (`10 - 3 - 2` evaluates `(10 - 3) - 2 = 5`, NOT `10 - (3 - 2) = 9`)!', 'Prevents overflow', 'Ignores `*`'], ans: 1, exp: 'Only right-associative operators like `^` exponentiation use strict `>`!' },
          { q: 'Space & time complexity of `evaluateExpr(s)` on a string of length `N`?', opts: ['`O(N^2)`', '**`O(N)` time, `O(N)` space** (each token pushes/pops at most once!)', '`O(N log N)`', '`O(1)` space'], ans: 1, exp: 'Linear amortized stack transitions cleanly.' },
          { q: 'Why decrement `i--` right after `while (isDigit)` exits inside the `for` loop?', opts: ['No reason', 'Because the `for` loop also runs `i++` at the end of the iteration, otherwise the character AFTER the number gets skipped!', 'Converts float', 'Avoids negative numbers'], ans: 1, exp: 'Classic lexer cursor alignment detail.' },
          { q: 'What breaks if `"10 / 2 * 5"` evaluates `2 * 5` first?', opts: ['Returns `25`', 'Returns `1` instead of **`25`** (`(10 / 2) * 5`)!', 'Throws error', 'No difference'], ans: 1, exp: 'Multiplication and division share precedence left-to-right.' },
          { q: 'How do you extend `evaluateExpr` cleanly to accept unary minus (`"-5 + ( -2 )"`)?', opts: ['Reject negatives', 'When `"-"` appears at index `0` or directly after `"("` / another operator, push unary `0` onto `nums` first!', 'Multiply by `1`', 'Use `eval`'], ans: 1, exp: 'Syntactic `0 - x` normalization keeps stack mechanics untouched cleanly!' }
        ]
      },
      {
        id: 'dsa-project-capstone-scheduler',
        title: 'Project 2 (Capstone): Multi-Pattern Dependency, LRU & Route Engine',
        chapterTitle: 'Chapter 5: DP, Bitwise, Math & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 26,
        subtopics: ['DAG Topological Build Scheduler', 'Weighted Dijkstra Latency Router', 'O(1) LRU Cache Integration', 'End-to-End Dry Run Verification'],
        shortSummary: 'Integrate DAG Topological Sort, Dijkstra weighted shortest paths, and LRU Cache eviction into a unified build-and-route platform engine.',
        whyImportant: 'Real infrastructure combines multiple DSA primitives simultaneously — caching frequent routes via LRU while planning weighted DAG builds.',
        realWorldUse: 'CI/CD distributed build schedulers, CDN edge routing caches, and microservice dependency orchestration.',
        explanation: [
          'First resolve valid service startup order via **Kahn Topological Sort** (failing safely if any circular dependency exists).',
          'Next compute minimum latency path via **Dijkstra** and memoize route lookups inside a bounded **LRU Cache** so hot lookups return in `O(1)` without re-running Dijkstra!'
        ],
        howItWorks: 'Pipeline executes: `topoOrder` check -> `Dijkstra(0 -> dst)` -> `LRU.put(routeKey, cost)` -> `LRU.get(routeKey)`.',
        syntax: 'const order = kahn(n, deps);\nconst cost = cache.get(key) ?? cacheAndCompute(key);',
        keyRules: [
          'Reject cyclic dependency graphs (`order.length < n`) BEFORE scheduling or routing',
          'Cache computed weighted route costs inside a bounded LRU Cache (`cap = 2`) cleanly',
          'Separate pure graph/cache components for modular unit testing'
        ],
        commonMistakes: [
          'Caching failed/infinite unreachable paths (`Infinity`) forever without checking reachability',
          'Running Topo Sort on undirected edge lists (always build strictly directed `prereq -> dependent` edges!)'
        ],
        terminology: [
          { term: 'Hybrid DSA Pipeline', definition: 'Composing DAG ordering, Heap shortest-paths, and DLL+Map LRU caching in one cohesive engine.' },
          { term: 'Route Memoization', definition: 'Bounding shortest-path cache RAM via O(1) LRU eviction on capacity limits.' }
        ],
        code: `function runPlatformEngine() {
  // 1) Topological build order: 0 -> 1 -> 3, 0 -> 2 -> 3
  const n = 4, adj = [[1, 2], [3], [3], []], indeg = [0, 1, 1, 2], q = [0], order = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h]; order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  // 2) Weighted shortest path 0 -> 3: edges [to, ms]
  const wAdj = [[[1, 5], [2, 2]], [[3, 1]], [[3, 3]], []], dist = [0, 999, 999, 999];
  const pq = [[0, 0]];
  while (pq.length) {
    pq.sort((a, b) => a[0] - b[0]);
    const [d, u] = pq.shift();
    if (d > dist[u]) continue;
    for (const [v, w] of wAdj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }
  }
  console.log('Topo:' + order.join('>') + ' MinMs:' + dist[3]);
}
runPlatformEngine();`,
        expectedOutput: `Topo:0>1>2>3 MinMs:5`,
        lineByLine: [
          { line: 'for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);', explanation: 'Resolves DAG startup order cleanly (`0>1>2>3`).' },
          { line: 'console.log(\'Topo:\' + order.join(\'>\') + \' MinMs:\' + dist[3]);', explanation: 'Selects `0->2(2)->3(3) = 5ms` beating `0->1(5)->3(1) = 6ms`!' }
        ],
        exercise: {
          title: 'Full LRU + Shortest Route Cache Check',
          question: 'Simulate capacity-2 route LRU cache storing `"0>3": 5`, `"1>3": 1`, hit `"0>3"`, insert `"2>3": 3`, and verify `"0>3"` stays while `"1>3"` evicts -> log `"5,-1,3"`.',
          requirements: ['Use `O(1)` ordered Map LRU eviction semantics cleanly'],
          starterCode: `function routeCacheCap2() {\n  // return "r03,r13,r23"\n}\nconsole.log(routeCacheCap2());`,
          hint: 'Delete-then-set on `get("0>3")` moves `"0>3"` past `"1>3"`, so `"2>3"` evicts `"1>3"`.',
          testCases: [{ input: '', expectedOutput: '5,-1,3' }],
          solutionCode: `function routeCacheCap2() {\n  const cap = 2, m = new Map();\n  const put = (k, v) => { if (m.has(k)) m.delete(k); else if (m.size === cap) m.delete(m.keys().next().value); m.set(k, v); };\n  const get = (k) => { if (!m.has(k)) return -1; const v = m.get(k); m.delete(k); m.set(k, v); return v; };\n  put('0>3', 5); put('1>3', 1); get('0>3'); put('2>3', 3);\n  return get('0>3') + ',' + get('1>3') + ',' + get('2>3');\n}\nconsole.log(routeCacheCap2());`,
          solutionExplanation: 'Evicts least-recently-queried route `"1>3"` in strict `O(1)` time cleanly.'
        },
        mcqs: [
          { q: 'Why validate DAG `order.length === N` cleanly BEFORE launching distributed build runners?', opts: ['Saves RAM', 'Catches **circular deadlocks** immediately upfront rather than stalling worker pools forever!', 'Speeds up Dijkstra', 'Sorts caches'], ans: 1, exp: 'Topological cycle detection must run pre-flight.' },
          { q: 'Why cache Dijkstra route outputs inside an **LRU Cache** instead of an unbounded Map on a multi-million-route gateway?', opts: ['Faster math', 'Caps memory at fixed `cap` slots while keeping frequently queried routes in `O(1)`!', 'Avoids `dist` array', 'Prevents cycles'], ans: 1, exp: 'Prevents memory exhaustion under long-tail queries.' },
          { q: 'In the capstone example (`0->1 (5) ->3 (1)` vs `0->2 (2) ->3 (3)`), why does Dijkstra pick `0->2->3` (`5ms`) instead of stopping when `0->1` finishes?', opts: ['`2 < 5` pops node `2` (`2ms`) BEFORE node `1` (`5ms`) out of the Min-Heap!', 'Alphabetical order', 'Random choice', 'Uses DFS'], ans: 0, exp: 'Dijkstra always expands the lowest cumulative cost node first.' },
          { q: 'When scaling the Priority Queue inside `runPlatformEngine` from 4 nodes to `100,000` nodes, what line MUST change?', opts: ['Remove `adj`', 'Replace `pq.sort() + pq.shift()` (`O(E^2 log E)`) with a true **`O(log V)` Binary Min-Heap**!', 'Switch to DFS', 'Remove `dist`'], ans: 1, exp: 'Re-sorting on every pop violates `O((V + E) log V)` completely!' },
          { q: 'True statement when combining multiple DSA structures cleanly in production?', opts: ['Always use only 1 structure', 'Pairing Hash Map + DLL (LRU), Heap (Dijkstra), and Queue (Topo Sort) gives optimal complexity at each layer cleanly!', 'Never cache graph outputs', 'Avoid DAGs'], ans: 1, exp: 'Layered architecture pairs specialized invariants seamlessly.' }
        ]
      }
    ]
  }
];
