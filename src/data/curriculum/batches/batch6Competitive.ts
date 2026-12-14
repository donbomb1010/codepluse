import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

export const batch6CompetitiveCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'cp-m1-number-theory',
      title: 'Module 1: Modular Arithmetic, Sieve & Fast Exponentiation',
      description: 'Master competitive number theory foundations: modular inverse tricks, Sieve of Eratosthenes variants, Extended GCD, and binary exponentiation.',
      topics: [
        {
          id: 'cp-fast-pow',
          title: 'Binary Exponentiation & Safe Modular Multiplication',
          chapterTitle: 'Modular Exponentiation `(a^b) % M`',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['Squaring Bit Decomposition', '10^9 + 7 Prime Modulo Rules', 'Negative Modulo Normalization', 'BigInt 64-Bit Overflow Safety'],
          shortSummary: 'Compute `(base^exp) % MOD` cleanly in `O(log exp)` steps using binary squaring while preventing overflow on large products.',
          whyImportant: 'Computing `2^1000000000 % 1000000007` directly overflows instantly; binary exponentiation completes in just 30 loop steps.',
          realWorldUse: 'RSA cryptography, Fermat modular inverses, and recurrence matrix exponentiation (`O(k^3 log N)`).',
          explanation: [
            'Repeatedly halving exponent `e` while squaring `base = (base * base) % mod` multiplies `res = (res * base) % mod` strictly on odd/set exponent bits -> `O(log e)`.',
            'Watch JavaScript/C++ overflow: multiplying two `10^9` remainders reaches `10^18` — exceeding JS 53-bit `Number.MAX_SAFE_INTEGER` (`9 * 10^15`)! Always use `BigInt` (`1000000007n`) inside modular multiplications cleanly.'
          ],
          howItWorks: 'Express exponent in binary bits, square base mod `M` per bit shift, multiply into accumulator when `(exp & 1n) === 1n`, and normalize negatives via `((x % M) + M) % M`.',
          syntax: '((a % M) + M) % M // Always normalize negative subtractions under modulo!',
          keyRules: [
            'In JS, ALWAYS wrap large `(a * b) % 1000000007` arithmetic in `BigInt` because `10^18 > Number.MAX_SAFE_INTEGER` silently corrupts low digits!',
            'Normalize modular subtraction `(a - b + MOD) % MOD` so remainders never go negative.',
            'Handle `mod === 1` returning `0n` explicitly at function start.'
          ],
          commonMistakes: [
            'Multiplying `(1000000000 * 1000000000) % 1000000007` in normal JS IEEE-754 floats — loses precision quietly!'
          ],
          terminology: [
            { term: 'Binary Exponentiation', definition: 'O(log exp) modular power algorithm scanning exponent bits via repeated squaring.' },
            { term: 'Modulo Overflow Guard', definition: 'Using 64-bit integer / `BigInt` intermediates before reducing `% MOD` so `10^9 * 10^9` stays exact.' },
            { term: 'Positive Residue Normalization', definition: 'Computing `((x % M) + M) % M` to guarantee non-negative remainder inside `[0, M-1]`.' }
          ],
          code: `function modPow(base, exp, mod = 1000000007n) {
  let b = ((BigInt(base) % mod) + mod) % mod, e = BigInt(exp), res = 1n;
  if (mod === 1n) return 0n;
  while (e > 0n) {
    if (e & 1n) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return res;
}
console.log(modPow(2, 100, 1000000007n).toString());`,
          expectedOutput: `976371285`,
          lineByLine: [
            { line: 'if (e & 1n) res = (res * b) % mod;', explanation: 'Multiplies current power of two into `res` safely under BigInt exact arithmetic.' },
            { line: 'b = (b * b) % mod; e >>= 1n;', explanation: 'Squares base cleanly and halves exponent in O(log E) time.' }
          ],
          exercise: {
            title: 'Normalized Modular Difference',
            question: 'Write `modSub(a, b, mod = 1000000007)` returning exact non-negative `(a - b) mod M` even when `a < b` (`modSub(3, 10, 1000000007) -> 1000000000`).',
            requirements: ['Guarantee positive remainder inside `[0, mod - 1]`'],
            starterCode: `function modSub(a, b, mod = 1000000007) {
  // Return canonical positive remainder
}
console.log(modSub(3, 10, 1000000007), modSub(15, 5, 7));`,
            hint: 'Return `(((a - b) % mod) + mod) % mod`.',
            testCases: [
              { input: '', expectedOutput: '1000000000 3' }
            ],
            solutionCode: `function modSub(a, b, mod = 1000000007) {
  return (((a - b) % mod) + mod) % mod;
}
console.log(modSub(3, 10, 1000000007), modSub(15, 5, 7));`,
            solutionExplanation: 'Prevents negative array index crashes when indexing frequency tables modulo M.'
          },
          mcqs: [
            { q: 'Why does `(999999999 * 999999999) % 1000000007` fail silently in plain JavaScript `Number` unless using `BigInt`?', opts: ['Division fails', '`10^18` exceeds `Number.MAX_SAFE_INTEGER` (~`9 * 10^15`), rounding away the crucial last digits!', 'Modulo ignores odd numbers', 'JS only allows mod 10'], ans: 1, exp: 'Exact integer precision stops past 53 mantissa bits.' },
            { q: 'Approximately how many loop steps does `modPow(3, 10^9, 10^9+7)` execute?', opts: ['10^9', '10^5', '~30 steps (`ceil(log2(10^9))`)', '1000'], ans: 2, exp: 'Halving the exponent finishes billion-th powers instantaneously.' },
            { q: 'In JavaScript/C++, `(3 - 10) % 1000000007` produces `-7`. Canonical non-negative fix:', opts: ['Multiply by -1 -> `7`', '`(((a - b) % M) + M) % M` -> `1000000000`', 'Add `1`', 'Square it'], ans: 1, exp: 'Positive wrap preserves congruent modular arithmetic cleanly.' },
            { q: 'Edge case return of `(5^0) % 1`:', opts: ['`1`', '`0` (anything modulo 1 is `0`!)', 'Undefined', '5'], ans: 1, exp: 'Guard `if (mod === 1) return 0` before setting `res = 1`.' },
            { q: 'Matrix exponentiation accelerates linear recurrences like `Fib(10^18)` from `O(N)` down to:', opts: ['O(1)', 'O(log N) (`k^3 log N` for size-k transition matrix)', 'O(N log N)', 'O(sqrt N)'], ans: 1, exp: 'Binary squaring applies identically to matrix multiplication.' }
          ]
        },
        {
          id: 'cp-sieve-gcd',
          title: 'Sieve of Eratosthenes, SPF Factorization & Euclidean GCD',
          chapterTitle: 'Primes, Shortest Prime Factor & Extended GCD',
          difficulty: 'Beginner',
          estimatedMinutes: 18,
          subtopics: ['O(N log log N) Sieve', 'Smallest Prime Factor (SPF)', 'Factoring in O(log X)', 'GCD * LCM Identity'],
          shortSummary: 'Generate primes cleanly in `O(N log log N)`, factorize thousands of integers in `O(log X)` via Smallest Prime Factor tables, and avoid overflow in `LCM(a, b)`.',
          whyImportant: 'Factoring `10^5` queries individually in `O(sqrt(X))` causes TLE, while a precomputed `SPF[]` table factors EVERY query in ~20 steps!',
          realWorldUse: 'Fast prime factorization, coprime array splitting, and modular denominator solving.',
          explanation: [
            '**Sieve of Eratosthenes** starts crossing multiples of `p` strictly from `p * p` (`i = p*p; i <= N; i += p`) because smaller multiples `2p, 3p...` were already crossed by smaller primes -> `O(N log log N)`.',
            'Storing **Smallest Prime Factor (`spf[x]`)** instead of just booleans lets you factorize ANY number `x <= N` down to `1` by dividing `x /= spf[x]` repeatedly in `<= log2(x)` operations!'
          ],
          howItWorks: 'Mark primes cleanly from `2` up to `sqrt(N)`, store first prime factor per composite in `spf[]`, and always write LCM cleanly as `(a / gcd(a, b)) * b` (divide BEFORE multiply!).',
          syntax: 'lcm(a, b) = (a / gcd(a, b)) * b  // Divide first to prevent overflow!',
          keyRules: [
            'Always compute `lcm(a, b)` as `(a / gcd(a, b)) * b` so intermediate products never overflow needlessly.',
            'Start inner Sieve marking strictly at `p * p` rather than `2 * p`.',
            'Never repeat `O(sqrt(X))` trial division inside queries when max `X <= 10^6` fits an `SPF` array easily.'
          ],
          commonMistakes: [
            'Writing `(a * b) / gcd(a, b)` overflowing `a * b` unnecessarily when `(a / gcd) * b` stayed completely in bounds!'
          ],
          terminology: [
            { term: 'Sieve of Eratosthenes', definition: 'O(N log log N) algorithm crossing composite multiples from `p^2` upwards.' },
            { term: 'Smallest Prime Factor (SPF)', definition: 'Lookup table holding the smallest prime divisor of every `x <= MAXN` enabling O(log X) factorization.' },
            { term: 'Euclidean GCD', definition: 'Sub-logarithmic `gcd(a, b) = gcd(b, a % b)` converging in `O(log min(a, b))` divisions.' }
          ],
          code: `function buildSpfAndFactor(limit, target) {
  const spf = Array.from({ length: limit + 1 }, (_, i) => i);
  for (let p = 2; p * p <= limit; p++) {
    if (spf[p] === p) {
      for (let m = p * p; m <= limit; m += p) {
        if (spf[m] === m) spf[m] = p;
      }
    }
  }
  const factors = [];
  let x = target;
  while (x > 1) { factors.push(spf[x]); x = Math.floor(x / spf[x]); }
  return factors;
}
console.log(buildSpfAndFactor(100, 84).join('*'));`,
          expectedOutput: `2*2*3*7`,
          lineByLine: [
            { line: 'if (spf[m] === m) spf[m] = p;', explanation: 'Locks in the *smallest* untouched prime factor per composite `m`.' },
            { line: 'while (x > 1) { factors.push(spf[x]); x = Math.floor(x / spf[x]); }', explanation: 'Factors `target` cleanly in strictly `O(log target)` steps.' }
          ],
          exercise: {
            title: 'Overflow-Safe GCD & LCM',
            question: 'Implement `gcd(a, b)` and `safeLcm(a, b)` computing `(a / gcd(a, b)) * b` (`gcd(48, 18) -> 6, lcm -> 144`).',
            requirements: ['Divide by GCD prior to multiplication'],
            starterCode: `function gcd(a, b) { /* Euclidean GCD */ }
function safeLcm(a, b) { /* (a / gcd) * b */ }
console.log(gcd(48, 18), safeLcm(48, 18));`,
            hint: 'Keep `while (b !== 0) { const t = a % b; a = b; b = t; } return a;`.',
            testCases: [
              { input: '', expectedOutput: '6 144' }
            ],
            solutionCode: `function gcd(a, b) {
  while (b !== 0) { const t = a % b; a = b; b = t; }
  return a;
}
function safeLcm(a, b) {
  return (a / gcd(a, b)) * b;
}
console.log(gcd(48, 18), safeLcm(48, 18));`,
            solutionExplanation: 'Halves intermediate magnitude before multiplying while preserving exact integer math.'
          },
          mcqs: [
            { q: 'Why does Sieve of Eratosthenes start the inner composite marking loop at `p * p` instead of `2 * p`?', opts: ['Skips primes', 'Every composite `k * p` with `k < p` already had a smaller prime factor and was crossed out earlier!', 'Avoids 2', 'Saves bytes'], ans: 1, exp: 'Cuts redundant inner markings sharply yielding `O(N log log N)`.' },
            { q: 'When factoring `100,000` numbers up to `10^6`, why does precomputed `SPF` crush `sqrt(X)` trial division?', opts: ['No divisions needed', '`SPF` divides strictly once per prime factor (`<= 20` ops) vs up to `1,000` steps per number', 'Skips even numbers', 'Caches strings'], ans: 1, exp: 'Precomputation converts O(Q sqrt X) into O(N log log N + Q log X).' },
            { q: 'Safe formula avoiding premature integer overflow in `LCM(a, b)`:', opts: ['`(a * b) % gcd(a, b)`', '`(a / gcd(a, b)) * b`', '`a + b`', '`a * b * gcd(a, b)`'], ans: 1, exp: 'Dividing cleanly before multiplying guards bit width.' },
            { q: 'Time complexity of Euclidean `gcd(a, b)`:', opts: ['O(a)', 'O(log min(a, b))', 'O(sqrt a)', 'O(N^2)'], ans: 1, exp: 'Fibonacci inputs represent worst case, still strictly logarithmic.' },
            { q: 'Checking primality of ONE single huge number `X = 10^12`:', opts: ['Allocate `10^12` Sieve array (OOM!)', 'Trial divide `2..sqrt(X)` (`<= 10^6` steps) or Miller-Rabin', 'Sort digits', 'Use BFS'], ans: 1, exp: 'Sieving `10^12` explodes RAM; single `sqrt(X)` or deterministic Miller-Rabin handles it cleanly.' }
          ]
        },
        {
          id: 'cp-ncr-fermat',
          title: 'Combinatorics, Modular Inverse & nCr mod 10^9+7',
          chapterTitle: 'Fermat Little Theorem & Precomputed Factorials',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Why Division Breaks Under Modulo', 'Fermat Inverse `a^(M-2) mod M`', 'Precomputed `fact[]` & `invFact[]`', 'Stars and Bars Counting'],
          shortSummary: 'Compute `nCr % 1000000007` in `O(1)` per query via precomputed `fact[]`, Fermat’s Little Theorem modular inverses `invFact[]`, and Stars & Bars.',
          whyImportant: 'Modulo arithmetic NEVER divides directly (`(a / b) % M != (a%M)/(b%M)`). Combinatorics queries rely completely on multiplying by modular inverse `b^(M-2) % M`!',
          realWorldUse: 'Counting valid lattice grids, string permutations with repeats, and contest combinatorics modulo primes.',
          explanation: [
            'Because division isn’t preserved directly under modulo, we multiply by `b^-1 (mod P)`. By **Fermat’s Little Theorem**, whenever `P` is prime (`10^9 + 7`) and `b % P !== 0`, **`b^(P - 2) ≡ b^-1 (mod P)`**.',
            'Precomputing `fact[0..N]` in forward pass and **ONE** `modPow(fact[N], P - 2)` followed by backward `invFact[i] = invFact[i+1] * (i+1) % P` computes ALL factorials + inverses in `O(N)` instead of calling `modPow` per query!'
          ],
          howItWorks: 'Build `fact[N]` forward, compute `invFact[N]` via Fermat inverse once, walk backward multiplying `(i + 1n)`, and answer `nCr(n, r)` in `O(1)` lookups.',
          syntax: 'nCr(n, r) = fact[n] * invFact[r] % P * invFact[n - r] % P',
          keyRules: [
            'Fermat’s Little Theorem `a^(M-2) % M` works ONLY when `M` is **PRIME** (use Extended Euclidean GCD for non-prime moduli).',
            'Guard `if (r < 0 || r > n) return 0n;` cleanly before indexing `invFact`.',
            'Stars and Bars counts ways to place `N` identical balls into `K` bins cleanly via `C(N + K - 1, K - 1)`.'
          ],
          commonMistakes: [
            'Applying `a^(M-2) % M` when modulus is composite (`M = 1000000000` or `998244352` — completely wrong!).'
          ],
          terminology: [
            { term: 'Modular Inverse', definition: 'Integer `x` satisfying `(a * x) ≡ 1 (mod M)`, replacing division neatly with multiplication by `x`.' },
            { term: 'Fermat’s Little Theorem', definition: 'For prime `P` and `gcd(a, P) = 1`, `a^(P-1) ≡ 1 (mod P)` giving `inv(a) = a^(P-2) % P`.' },
            { term: 'Stars and Bars', definition: 'Bijection counting `k`-tuples summing to `n` (`C(n + k - 1, k - 1)` non-negative).' }
          ],
          code: `const MOD = 1000000007n;
function modPowN(b, e) {
  let res = 1n; b %= MOD;
  while (e > 0n) { if (e & 1n) res = (res * b) % MOD; b = (b * b) % MOD; e >>= 1n; }
  return res;
}
function createComb(maxN) {
  const fact = new Array(maxN + 1).fill(1n), inv = new Array(maxN + 1).fill(1n);
  for (let i = 1; i <= maxN; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
  inv[maxN] = modPowN(fact[maxN], MOD - 2n);
  for (let i = maxN - 1; i >= 0; i--) inv[i] = (inv[i + 1] * BigInt(i + 1)) % MOD;
  return (n, r) => (r < 0 || r > n) ? 0n : (((fact[n] * inv[r]) % MOD) * inv[n - r]) % MOD;
}
const nCr = createComb(20);
console.log(nCr(10, 3).toString(), nCr(20, 10).toString());`,
          expectedOutput: `120 184756`,
          lineByLine: [
            { line: 'inv[maxN] = modPowN(fact[maxN], MOD - 2n);', explanation: 'Pays `modPow` cost strictly ONCE at `maxN`, then walks down multiplying `(i+1)` in O(1) per element!' }
          ],
          exercise: {
            title: 'Stars and Bars Multi-Grid Counter',
            question: 'Using Pascal/Fermat `nCr`, compute number of distinct paths from top-left `(0,0)` to `(3,4)` on a grid (`right 4, down 3` -> `C(7, 3) = 35`).',
            requirements: ['Model grid moves cleanly as `C(R + C, R)`'],
            starterCode: `function gridPaths(r, c) {
  // Compute C(r + c, r) cleanly using BigInt loop
}
console.log(gridPaths(3, 4).toString());`,
            hint: 'For small exact `nCr(n, k)` without table: loop `i = 1..k`: `res = res * BigInt(n - k + i) / BigInt(i)`.',
            testCases: [
              { input: '', expectedOutput: '35' }
            ],
            solutionCode: `function gridPaths(r, c) {
  const n = r + c, k = Math.min(r, c);
  let res = 1n;
  for (let i = 1; i <= k; i++) res = (res * BigInt(n - k + i)) / BigInt(i);
  return res;
}
console.log(gridPaths(3, 4).toString());`,
            solutionExplanation: 'Exact `r` down moves plus `c` right moves map bijectively onto `C(r+c, r)`.'
          },
          mcqs: [
            { q: 'Why does `(20 / 4) % 7` NOT equal `((20 % 7) / (4 % 7)) % 7` (`6 / 4 = 1.5`)?', opts: ['Division never distributes over modulo; multiply by modular inverse `4^(P-2) % P` instead', '7 is too small', '20 is even', 'JS float rounding'], ans: 0, exp: 'Integers lack division closure unless multiplying by modular inverse.' },
            { q: 'Critical requirement before using `b^(M - 2) % M` for modular inverse:', opts: ['`b` is even', '`M` MUST be prime and `b` not divisible by `M`', '`M` is a power of 2', '`b < 10`'], ans: 1, exp: 'Composite moduli break Fermat Little Theorem (use Extended Euclidean `exgcd` instead).' },
            { q: 'Why precompute `invFact[N] = inv(fact[N])` once and loop `i = N-1..0` multiplying `(i+1)` backwards?', opts: ['Uses less RAM', 'Drops inverse table construction from `O(N log MOD)` down to strictly `O(N)`!', 'Avoids BigInt', 'Handles negative `r`'], ans: 1, exp: '`1 / i! = (1 / (i+1)!) * (i+1)` computes every `invFact` with one multiply.' },
            { q: 'By Stars and Bars, how many ways distribute `5` identical coins among `3` distinct kids (0 allowed)?', opts: ['`C(5, 3) = 10`', '`C(5 + 3 - 1, 3 - 1) = C(7, 2) = 21`', '`3^5`', '`5!`'], ans: 1, exp: 'Insert `k - 1` dividers into `n + k - 1` positions.' },
            { q: 'Safe output of `nCr(5, 8)` (`r > n`):', opts: ['Negative integer', '`0` ways', 'Infinity', '`1`'], ans: 1, exp: 'Picking more items than available is impossible (`0`).' }
          ]
        },
        {
          id: 'cp-diff-sweep',
          title: 'Difference Arrays, 2D Prefix Sums & Coordinate Compression',
          chapterTitle: 'Range Updates in O(1) & Huge Coordinate Compression',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['`diff[L]+=V, diff[R+1]-=V`', '2D Submatrix Inclusion-Exclusion', 'Coordinate Compression `10^9 -> N`'],
          shortSummary: 'Process `10^5` range-addition updates cleanly in `O(N + Q)` via Difference Arrays, query 2D submatrices in `O(1)`, and compress `10^9` coordinates to dense indices.',
          whyImportant: 'Adding `+5` across `[L..R]` repeated `10^5` times takes `O(Q * N)` naively; Difference Arrays execute every range increment in `O(1)` before one final prefix sweep!',
          realWorldUse: 'High-rate range delta telemetry, event timelines with coordinates up to `10^9`, and fast heatmaps.',
          explanation: [
            'A **Difference Array** records only boundary slope jumps: to add `val` across `[L, R]`, do `diff[L] += val` and `diff[R + 1] -= val` (`O(1)`!), then take one final cumulative prefix sum at the end (`O(N)`).',
            'When coordinates run up to `10^9` across `N = 10^5` points, **Coordinate Compression** sorts unique coordinates `[x1, x2...]` and maps each onto dense `0..M-1` ranks so Prefix Sums, Fenwick Trees, and Segment Trees fit tiny memory!'
          ],
          howItWorks: 'Allocate `diff` of size `N + 1` so `R + 1` never writes past array boundaries, process all batch `[L, R, val]` deltas cleanly, then sweep `cur += diff[i]`.',
          syntax: 'Range [L..R] += val -> diff[L] += val; diff[R + 1] -= val;\n2D Sum [r1..r2][c1..c2] = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]',
          keyRules: [
            'Size Difference Array to `N + 1` cleanly so updating up to last element `R = N - 1` (`diff[N] -= val`) is safe.',
            'Difference Arrays work best when ALL batch updates precede queries (for interleaved updates + queries, use Fenwick/Segment Trees).',
            'Deduplicate sorted unique array (`[...new Set(vals)].sort((a, b) => a - b)`) before binary-searching ranks during Coordinate Compression.'
          ],
          commonMistakes: [
            'Subtracting `diff[R]` instead of `diff[R + 1]` on inclusive `[L, R]` range additions — shortchanging `R`!'
          ],
          terminology: [
            { term: 'Difference Array', definition: 'O(1) range-update delta table reconstructed into final array via single O(N) prefix accumulation.' },
            { term: 'Coordinate Compression', definition: 'Mapping sparse huge coordinate values (`<= 10^9`) onto compact sorted dense indices (`0..N-1`).' },
            { term: '2D Prefix Inclusion-Exclusion', definition: 'Adding back double-subtracted top-left corner rectangle `P[r1][c1]` during `O(1)` submatrix queries.' }
          ],
          code: `function applyRangeUpdates(n, updates) {
  const diff = new Array(n + 1).fill(0);
  for (const [l, r, v] of updates) { diff[l] += v; diff[r + 1] -= v; }
  const out = new Array(n);
  let run = 0;
  for (let i = 0; i < n; i++) { run += diff[i]; out[i] = run; }
  return out;
}
console.log(applyRangeUpdates(5, [[1, 3, 2], [2, 4, 3], [0, 2, -2]]).join(','));`,
          expectedOutput: `-2,0,3,5,3`,
          lineByLine: [
            { line: 'diff[l] += v; diff[r + 1] -= v;', explanation: 'Marks entry and post-exit boundary offsets cleanly in O(1) per batch range update.' }
          ],
          exercise: {
            title: 'Coordinate Rank Compressor',
            question: 'Compress sparse `[1000000, -50, 1000000, 42]` into dense 0-based order `[2, 0, 2, 1]`.',
            requirements: ['Deduplicate, sort ascending numerically, map indices cleanly'],
            starterCode: `function compressCoords(nums) {
  // Map unique sorted coordinates onto 0..U-1 indices
}
console.log(compressCoords([1000000, -50, 1000000, 42]).join(','));`,
            hint: 'Sort `[...new Set(nums)].sort((a, b) => a - b)` cleanly (never omit numeric comparator in JS!), then map rank index.',
            testCases: [
              { input: '', expectedOutput: '2,0,2,1' }
            ],
            solutionCode: `function compressCoords(nums) {
  const uniq = [...new Set(nums)].sort((a, b) => a - b);
  const rank = new Map(uniq.map((v, i) => [v, i]));
  return nums.map(x => rank.get(x));
}
console.log(compressCoords([1000000, -50, 1000000, 42]).join(','));`,
            solutionExplanation: 'Preserves exact inequality order while compressing huge values into compact array indices.'
          },
          mcqs: [
            { q: 'Why allocate `N + 1` slots for a Difference Array over `[0..N-1]`?', opts: ['Avoids odd arrays', 'Inclusive updates ending at `R = N - 1` subtract cleanly at `diff[R + 1] = diff[N]` without bounds checks', 'Halves queries', 'Faster sort'], ans: 1, exp: 'Cleanly avoids conditional bounds branching.' },
            { q: 'Why pass `(a, b) => a - b` ALWAYS when sorting numbers for Coordinate Compression in JavaScript?', opts: ['No effect', 'Default `Array.sort()` sorts lexicographically (`"10" < "2"` and `"-5" < "-50"` breaks completely!)', 'Slows BigInt', 'Deletes zeros'], ans: 1, exp: 'JavaScript string-sorts arrays by default without explicit numeric comparator.' },
            { q: 'In 2D Prefix Matrix `P` (1-indexed), why ADD `+ P[r1][c1]` back inside `sum = P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]`?', opts: ['Rounding fix', 'Subtracting both top and left rectangles removed the shared top-left overlap `P[r1][c1]` TWICE!', 'Always positive', 'Diagonal sum'], ans: 1, exp: 'Classic 2D inclusion-exclusion restoration.' },
            { q: 'When MUST you upgrade from a Difference Array to a Fenwick/Segment Tree?', opts: ['Range adds only', 'When point/range READ queries interleave live BETWEEN range updates rather than batch-first', 'For negative values', 'Always'], ans: 1, exp: 'Difference array reconstruction costs `O(N)` per read if interleaved.' },
            { q: 'What problem does Coordinate Compression solve cleanly for Sweep-Line / Fenwick Trees?', opts: ['Removes cycles', 'Maps coordinates up to `10^9` or negatives cleanly down to dense `[0..N-1]` array indices', 'Fixes modulo overflow', 'Encodes strings'], ans: 1, exp: 'Allows fixed-array Fenwick/Segment queries on sparse `10^9` spans.' }
          ]
        },
        {
          id: 'cp-string-hashing-kmp',
          title: 'Prefix Function (KMP), Z-Algorithm & Rolling String Hashing',
          chapterTitle: 'O(N) Pattern Matching & Double Rolling Hash',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['KMP LPS Border Fallback', 'O(N + M) Substring Match', 'Polynomial Rolling Hash', 'Anti-Hack Double Modulo Hashing'],
          shortSummary: 'Match patterns, detect string periods, and compare substrings in `O(1)` cleanly using KMP prefix borders and collision-resistant double rolling hashes.',
          whyImportant: 'Naive `text.indexOf` hacks or substring slicing inside nested loops run `O(N * M)`; KMP and Rolling Hashing finish in linear `O(N)` time.',
          realWorldUse: 'Fast DNA/log pattern search, plagiarism fingerprinting, and longest duplicate substring search.',
          explanation: [
            '**KMP (Knuth-Morris-Pratt)** builds the Longest Prefix-Suffix (`lps[i]`) table for pattern `P` so mismatches jump safely back along already-matched borders (`j = lps[j - 1]`) without EVER backing up text pointer `i`!',
            '**Rolling Hash (Rabin-Karp)** treats strings as base-`B` polynomials modulo prime `M`, computing ANY substring hash `[L..R]` in **`O(1)`** from precomputed prefixes (`H[R+1] - H[L]*pow[R-L+1]`). Competitive contests pair **two distinct `(Base, Mod)` pairs** (`Double Hash`) so adversarial collision hacks fail.'
          ],
          howItWorks: 'Build KMP `lps` table in `O(M)` using identical two-pointer border fallback; build rolling hash prefix + power tables cleanly in `BigInt` modulo `10^9+7` and `10^9+9`.',
          syntax: 'KMP mismatch loop: while (len > 0 && pat[i] !== pat[len]) len = lps[len - 1];',
          keyRules: [
            'Use a prime base strictly larger than alphabet (`31` or `131` for ASCII) and map characters to non-zero `1..26` (`"a" -> 1`, NOT `0` so `"a"` vs `"aa"` differ!).',
            'Use two independent large prime moduli (`10^9+7`, `10^9+9`) in competitive environments against single-mod birthday-paradox collisions.',
            'Notice cool KMP fact: smallest repeating string period divides `n` whenever `n % (n - lps[n - 1]) === 0 && lps[n - 1] > 0`!'
          ],
          commonMistakes: [
            'Encoding `"a" -> 0` in rolling hash so `"a"` (`0`), `"aa"` (`0`), and `"aaa"` (`0`) hash identically to `0`!'
          ],
          terminology: [
            { term: 'LPS / Prefix Border', definition: 'Length of longest proper prefix of `s[0..i]` that simultaneously matches a suffix of `s[0..i]`.' },
            { term: 'Double Rolling Hash', definition: 'Comparing pairs `(h1, h2)` modulo two distinct primes to drop hash collision risk near `10^-18`.' },
            { term: 'Substring Hash Slice', definition: 'Extracting `hash(L..R)` in `O(1)` via `(H[R+1] - H[L] * basePow[len]) % MOD`.' }
          ],
          code: `function kmpSearchAll(text, pat) {
  const n = text.length, m = pat.length, lps = new Array(m).fill(0);
  for (let i = 1, len = 0; i < m; ) {
    if (pat[i] === pat[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  const hits = [];
  for (let i = 0, j = 0; i < n; ) {
    if (text[i] === pat[j]) { i++; j++; if (j === m) { hits.push(i - m); j = lps[j - 1]; } }
    else if (j > 0) j = lps[j - 1];
    else i++;
  }
  return hits;
}
console.log(kmpSearchAll('ababcabcabababd', 'ababd').join(','), kmpSearchAll('aaaaa', 'aa').join(','));`,
          expectedOutput: `10 0,1,2,3`,
          lineByLine: [
            { line: 'if (j === m) { hits.push(i - m); j = lps[j - 1]; }', explanation: 'Finds overlapping matches like `"aa"` inside `"aaaaa"` cleanly in linear time without backtracking `i`.' }
          ],
          exercise: {
            title: 'KMP Minimum Repeating Period Check',
            question: 'Return `true` if string `s` is composed entirely by repeating a smaller non-empty substring (`"ababab" -> true`, `"aba" -> false`).',
            requirements: ['Use KMP `lps` table property `l > 0 && n % (n - l) === 0`'],
            starterCode: `function repeatedSubstring(s) {
  // Compute lps[] cleanly and test n % (n - lps[n - 1]) === 0
}
console.log(repeatedSubstring('ababab'), repeatedSubstring('aba'));`,
            hint: 'Compute `lps`, check `const last = lps[s.length - 1]; return last > 0 && s.length % (s.length - last) === 0;`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function repeatedSubstring(s) {
  const n = s.length, lps = new Array(n).fill(0);
  for (let i = 1, len = 0; i < n; ) {
    if (s[i] === s[len]) lps[i++] = ++len;
    else if (len > 0) len = lps[len - 1];
    else lps[i++] = 0;
  }
  const last = lps[n - 1];
  return last > 0 && n % (n - last) === 0;
}
console.log(repeatedSubstring('ababab'), repeatedSubstring('aba'));`,
            solutionExplanation: 'In `"ababab"`, border `lps = 4` leaves cycle length `6 - 4 = 2` cleanly dividing `6`!'
          },
          mcqs: [
            { q: 'Why map `"a" -> 1` (`charCode - 96`) instead of `"a" -> 0` in Polynomial Rolling Hashes?', opts: ['Faster multiplication', 'Encoding `"a" = 0` hashes `"a"`, `"aa"`, and `"aaa"` identically to `0`, causing trivial collisions!', 'Required by ASCII', 'Prevents overflow'], ans: 1, exp: 'Every leading digit must stay non-zero (`>= 1`).' },
            { q: 'Why use Double Hashing (`(h1, h2)` mod `10^9+7` and `10^9+9`) in competitive contests?', opts: ['Required for JS BigInt', 'A single 32-bit prime hits Birthday Paradox collisions cleanly around `~65,000` strings (`sqrt(10^9)`)!', 'Doubles string length', 'Needed by KMP'], ans: 1, exp: 'Two primes expand effective modulus to `~10^18`, beating collision tests cleanly.' },
            { q: 'Time complexity of building KMP `lps` + scanning text length `N` and pattern `M`:', opts: ['O(N * M)', 'O(N + M)', 'O(N log M)', 'O(M^2)'], ans: 1, exp: 'Text pointer `i` strictly advances monotonically; border resets decrease potential linearly.' },
            { q: 'With KMP `lps` on `"abcabc"` (`n=6`), `lps[5]` equals `3`. Does a smaller repeating unit exist?', opts: ['No', 'Yes — unit length `n - lps[n-1] = 3` divides `6`, so `"abc"` repeats twice!', 'Only for odd n', 'Requires Trie'], ans: 1, exp: 'Whenever `l > 0 && n % (n - l) === 0`, the period repeats cleanly.' },
            { q: 'Why compute `h(L..R) = ((H[R+1] - H[L] * pow[len]) % MOD + MOD) % MOD`?', opts: ['Prefix hashes skip loops', 'Normalizing `+ MOD` ensures shifted differences never go negative before comparison', 'Eliminates multiplication', 'Sorts suffixes'], ans: 1, exp: 'Gives exact `O(1)` substring equality testing cleanly.' }
          ]
        }
      ]
    },
    {
      id: 'cp-m2-trees-graphs',
      title: 'Module 2: Tree LCA, Euler Tour, Tarjan & Shortest Paths',
      description: 'Master Binary Lifting LCA, Euler-tour subtree flattening for segment queries, Tarjan Bridges/SCCs, and 0-1 BFS.',
      topics: [
        {
          id: 'cp-tree-lca',
          title: 'Binary Lifting LCA & Tree Distance Queries',
          chapterTitle: 'O(log N) LCA With Binary Lifting Jumps',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['2^k Jump Parent Table', 'Depth Equalization', 'Parallel Upward Lift', 'Path Distance Formula'],
          shortSummary: 'Precompute `up[node][k]` (`2^k`-th ancestor) in `O(N log N)` so Lowest Common Ancestor (`LCA(u, v)`) and tree distances answer in strict `O(log N)`.',
          whyImportant: 'Walking step-by-step up a skewed 10^5-node tree per query takes `O(N * Q)`; powers-of-two jumping answers 100,000 queries in milliseconds!',
          realWorldUse: 'Computing shortest paths on static networks, phylogenetic trees, and commit ancestry diffs.',
          explanation: [
            '**Binary Lifting** stores `up[v][k] = 2^k-th ancestor of v`, built cleanly via `up[v][k] = up[up[v][k-1]][k-1]`.',
            'To find `LCA(u, v)`: first jump the deeper node up by `depth[u] - depth[v]` bit jumps until equal depth. If `u === v` return `u`! Else iterate `k` descending from `LOG-1..0`, lifting BOTH whenever `up[u][k] !== up[v][k]`, stopping directly 1 step below their LCA (`up[u][0]`)!'
          ],
          howItWorks: 'Run 1 DFS setting `depth[v]` and `up[v][0]`, fill dynamic `k = 1..LOG-1` ancestors, equalize depth via bit shifts, and compute distance via `depth[u] + depth[v] - 2 * depth[lca]`.',
          syntax: 'up[v][k] = up[ up[v][k - 1] ][k - 1]\ndist(u, v) = depth[u] + depth[v] - 2 * depth[lca(u, v)]',
          keyRules: [
            'Check `if (u === v) return u;` immediately AFTER equalizing depths before parallel jumping!',
            'Always loop `k` from **largest power DOWN to `0`** so greedy jumps never overshoot LCA.',
            'Handle root parent (`up[root][0] = root` or `-1` guarded cleanly).'
          ],
          commonMistakes: [
            'Forgetting `if (u === v) return u;` after equalizing depth when `u` happens to be an ancestor of `v`!'
          ],
          terminology: [
            { term: 'Binary Lifting', definition: 'Precomputing `2^k`-step ancestor tables to climb trees in `O(log N)` discrete bit leaps.' },
            { term: 'Tree Distance Identity', definition: 'Formula `depth[u] + depth[v] - 2 * depth[LCA(u, v)]` measuring edge length between nodes in O(log N).' },
            { term: 'LCA (Lowest Common Ancestor)', definition: 'Deepest tree vertex serving simultaneously as an ancestor of both `u` and `v`.' }
          ],
          code: `function createLca(n, edges, root = 0) {
  const LOG = 6;
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const depth = new Array(n).fill(0);
  const up = Array.from({ length: n }, () => new Array(LOG).fill(root));
  const dfs = (u, p) => {
    up[u][0] = p;
    for (let k = 1; k < LOG; k++) up[u][k] = up[up[u][k - 1]][k - 1];
    for (const v of adj[u]) if (v !== p) { depth[v] = depth[u] + 1; dfs(v, u); }
  };
  dfs(root, root);
  return function lca(u, v) {
    if (depth[u] < depth[v]) [u, v] = [v, u];
    let diff = depth[u] - depth[v];
    for (let k = 0; k < LOG; k++) if ((diff >> k) & 1) u = up[u][k];
    if (u === v) return u;
    for (let k = LOG - 1; k >= 0; k--) if (up[u][k] !== up[v][k]) { u = up[u][k]; v = up[v][k]; }
    return up[u][0];
  };
}
const lca = createLca(6, [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5]]);
console.log(lca(3, 4), lca(3, 5), lca(1, 4));`,
          expectedOutput: `1 0 1`,
          lineByLine: [
            { line: 'for (let k = 1; k < LOG; k++) up[u][k] = up[up[u][k - 1]][k - 1];', explanation: 'Computes `2^k`-th ancestor cleanly from two `2^(k-1)` jumps while unwinding top-down.' },
            { line: 'if (u === v) return u;', explanation: 'Handles ancestor-descendant pairs cleanly right after depth equalization.' }
          ],
          exercise: {
            title: 'Tree Edge Distance Calculator',
            question: 'Using `depth[]` and `lca(u, v)`, compute edge distance `depth[u] + depth[v] - 2 * depth[lca]` cleanly between nodes `3` and `5` (`4`).',
            requirements: ['Apply `depth[u] + depth[v] - 2 * depth[lca]` identity'],
            starterCode: `function treeDist(depth, lcaVal, u, v) {
  // Return exact number of tree edges connecting u and v
}
console.log(treeDist([0, 1, 1, 2, 2, 2], 0, 3, 5));`,
            hint: 'Return `depth[u] + depth[v] - 2 * depth[lcaVal]`.',
            testCases: [
              { input: '', expectedOutput: '4' }
            ],
            solutionCode: `function treeDist(depth, lcaVal, u, v) {
  return depth[u] + depth[v] - 2 * depth[lcaVal];
}
console.log(treeDist([0, 1, 1, 2, 2, 2], 0, 3, 5));`,
            solutionExplanation: 'Subtracts shared root-to-LCA prefix twice cleanly leaving strictly the connecting path.'
          },
          mcqs: [
            { q: 'Why jump `k` strictly from `LOG - 1` DOWN to `0` when lifting both `u` and `v` toward `LCA`?', opts: ['Saves RAM', 'Every integer steps cleanly via MSB-first greedy binary decomposition directly to 1 step below LCA', 'Prevents 0 division', 'Handles negative depths'], ans: 1, exp: 'Ascending `k` fails to cover exact binary jump offsets like `5 = 4 + 1`.' },
            { q: 'What happens if you omit `if (u === v) return u;` after equalizing depths when `u` IS already `v`’s ancestor?', opts: ['Returns `v`', 'Next loop jumps to `up[u][0]` returning the PARENT of their true LCA wrongly!', 'Infinite loop', 'Division error'], ans: 1, exp: 'Must exit immediately when equalization already landed on the shared ancestor.' },
            { q: 'Formula for shortest edge distance between weighted/unweighted tree vertices `u` and `v`:', opts: ['`depth[u] + depth[v]`', '`depth[u] + depth[v] - 2 * depth[LCA(u, v)]`', '`abs(depth[u] - depth[v])`', '`depth[LCA]`'], ans: 1, exp: 'Sums path down to `u` and `v` minus doubled shared trunk.' },
            { q: 'Preprocessing memory & query time complexity of Binary Lifting LCA on `N = 10^5` vertices:', opts: ['`O(N^2)`', '`O(N log N)` memory/precompute and `O(log N)` per query', '`O(N)` per query', '`O(1)` precompute'], ans: 1, exp: '`LOG ~ 17–20` columns keep memory small and queries fast.' },
            { q: 'Which invariant relation populates `up[u][k]` safely inside DFS?', opts: ['`up[u][k] = up[u][k-1] + 1`', '`up[u][k] = up[ up[u][k - 1] ][k - 1]` (`2^(k-1)` twice equals `2^k`)', '`up[u][0] * 2`', 'Leaf only'], ans: 1, exp: 'Two consecutive `2^(k-1)` jumps reach `2^k`!' }
          ]
        },
        {
          id: 'cp-euler-tour-subtree',
          title: 'Euler Tour Tree Flattening for Subtree Range Queries',
          chapterTitle: 'Tin / Tout Subtree Ranges in Contiguous Arrays',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['DFS Discovery (`tin`) & Exit (`tout`)', 'Flattening Subtrees to `[tin[u]..tout[u]]`', 'Pair With Fenwick / Segment Tree', 'LCA vs Subtree Intervals'],
          shortSummary: 'Flatten arbitrary trees into contiguous DFS entry/exit ranges `[tin[u], tout[u]]` so subtree sums and subtree updates execute directly inside fast Fenwick or Segment arrays.',
          whyImportant: 'Walking entire subtrees per update takes `O(N * Q)`; flattening trees into linear arrays drops subtree sums/updates down to `O(log N)`!',
          realWorldUse: 'Fast org-chart budget rollups, DOM subtree visibility queries, and competitive tree range queries.',
          explanation: [
            'Assign each tree node `u` an entry counter `tin[u] = ++timer` when DFS enters, and `tout[u] = timer` right before DFS exits after visiting all descendants.',
            'Every single descendant `x` of `u` strictly enters and exits inside **`tin[u] <= tin[x] <= tout[u]`**! That turns any nested subtree into one contiguous array interval `[tin[u]..tout[u]]` ready for Prefix Sums, Fenwick Trees, or Lazy Segment Trees.'
          ],
          howItWorks: 'Maintain single counter `timer`, increment strictly on entry (keeping exact `N` positions `0..N-1`!), map `flat[tin[u]] = val[u]`, and record `tout[u] = timer` at exit.',
          syntax: 'tin[u] = timer++;\nfor (v of adj[u]) dfs(v);\ntout[u] = timer - 1;\n// u is ancestor of x  <=>  tin[u] <= tin[x] && tout[x] <= tout[u]',
          keyRules: [
            'Only increment `timer` on node **entry** (not exit) when flattening strictly into length-`N` Segment/Fenwick arrays (`subtreeSize = tout[u] - tin[u] + 1`).',
            'Use exact half-open `[tin, tout)` or inclusive `[tin, tout]` consistently across queries.',
            '`u` is an ancestor of `v` in `O(1)` strictly iff `tin[u] <= tin[v] && tout[v] <= tout[u]`!'
          ],
          commonMistakes: [
            'Incrementing `timer` at BOTH entry AND exit when you only want an `N`-length point array (creates `2N` gaps).'
          ],
          terminology: [
            { term: 'Euler Tour (`tin`/`tout`)', definition: 'DFS numbering mapping every node’s complete subtree cleanly onto contiguous slice `[tin[u], tout[u]]`.' },
            { term: 'O(1) Ancestry Test', definition: 'Interval containment check `tin[u] <= tin[v] && tout[v] <= tout[u]` after one DFS.' }
          ],
          code: `function flattenTree(n, edges, vals) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const tin = new Array(n), tout = new Array(n), flat = new Array(n);
  let timer = 0;
  const dfs = (u, p) => {
    tin[u] = timer++;
    flat[tin[u]] = vals[u];
    for (const v of adj[u]) if (v !== p) dfs(v, u);
    tout[u] = timer - 1;
  };
  dfs(0, -1);
  const subSum = u => flat.slice(tin[u], tout[u] + 1).reduce((a, b) => a + b, 0);
  return { tin, tout, subSumNode1: subSum(1) };
}
console.log(JSON.stringify(flattenTree(5, [[0, 1], [0, 2], [1, 3], [1, 4]], [10, 5, 20, 3, 7])));`,
          expectedOutput: `{"tin":[0,1,4,2,3],"tout":[4,3,4,2,3],"subSumNode1":15}`,
          lineByLine: [
            { line: 'flat[tin[u]] = vals[u];', explanation: 'Places node `1` (5), `3` (3), and `4` (7) contiguously at flat slots `[1..3]`, yielding subtree sum `15`.' }
          ],
          exercise: {
            title: 'O(1) Subtree Ancestry Checker',
            question: 'Write `isAncestor(u, v, tin, tout)` returning `true` iff `tin[u] <= tin[v] && tout[v] <= tout[u]`.',
            requirements: ['Answer tree ancestry queries in constant O(1) time'],
            starterCode: `function isAncestor(u, v, tin, tout) {
  // Return boolean using tin/tout intervals
}
console.log(isAncestor(1, 4, [0,1,4,2,3], [4,3,4,2,3]), isAncestor(2, 4, [0,1,4,2,3], [4,3,4,2,3]));`,
            hint: 'Return `tin[u] <= tin[v] && tout[v] <= tout[u]`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function isAncestor(u, v, tin, tout) {
  return tin[u] <= tin[v] && tout[v] <= tout[u];
}
console.log(isAncestor(1, 4, [0,1,4,2,3], [4,3,4,2,3]), isAncestor(2, 4, [0,1,4,2,3], [4,3,4,2,3]));`,
            solutionExplanation: 'Interval nesting verifies hierarchical ancestry instantly without parent pointers.'
          },
          mcqs: [
            { q: 'With entry-only Euler Tour (`timer` increments strictly once per node visit), what slice covers node `u` and ALL its descendants?', opts: ['Even indices only', '`[tin[u] .. tout[u]]` contiguously inside the flat array', 'Strictly `tin[u]`', '`[0..tin[u]]`'], ans: 1, exp: 'All descendants enter and finish strictly inside `u`’s timer window.' },
            { q: 'How do you check in `O(1)` time whether `u` is an ancestor of `v` using `tin/tout`?', opts: ['Run BFS every time', '`tin[u] <= tin[v] && tout[v] <= tout[u]`', 'Compare values', 'Invert depth'], ans: 1, exp: 'Parent DFS spans enclose every descendant interval strictly.' },
            { q: 'Once flattened via Euler Tour, updating `val[u]` and querying total subtree sum of `v` in `O(log N)` uses:', opts: ['Bubble Sort', 'A 1D Fenwick Tree or Segment Tree built over `flat[0..N-1]`', 'Linked List', 'Hash map'], ans: 1, exp: 'Subtree sum transforms directly into `rangeSum(tin[v], tout[v])`!' },
            { q: 'Exact node count (size) of subtree rooted at `u` from inclusive `[tin[u], tout[u]]`:', opts: ['`tout[u] - tin[u]`', '`tout[u] - tin[u] + 1`', '`tout[u] + tin[u]`', '`tin[u]`'], ans: 1, exp: 'Length of inclusive interval `[a..b]` equals `b - a + 1`.' },
            { q: 'What breaks if you increment `timer` BOTH on node entry and exit in a Fenwick Tree subtree sum?', opts: ['No change', 'Adds gaps/double positions; you must either keep entry-only `N` slots or zero out exit slots cleanly', 'Fails recursion', 'Sorts leaves'], ans: 1, exp: 'Entry-only stays strictly compact in `N` elements for subtree sums.' }
          ]
        },
        {
          id: 'cp-shortest-paths-01bfs',
          title: '0-1 BFS, Multi-Edge Graphs & Negative-Cycle Bellman-Ford',
          chapterTitle: '0-1 BFS Deques & Shortest Path Variants',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['0-1 Weighted Edges in O(V+E)', 'Push Front (0) vs Back (1)', 'Why Dijkstra Fails Negatives', 'Detecting Negative Cycles'],
          shortSummary: 'Beat `O(E log V)` Dijkstra cleanly on `{0, 1}`-weight graphs using a double-ended queue (`0-1 BFS`), and know when Bellman-Ford / SPFA is mandatory.',
          whyImportant: 'Graphs where free actions cost `0` and flips cost `1` solve in strict linear `O(V + E)` using a simple Deque instead of a priority queue heap!',
          realWorldUse: 'Minimum pipe rotations / free express lanes on grids (`0` free move, `1` turn cost).',
          explanation: [
            '**0-1 BFS**: when edge weights take strictly `0` or `1`, replace Dijkstra’s heap with a **Deque**! Relaxing a `0`-weight edge pushes `v` onto the **FRONT** (`unshift`); relaxing a `1`-weight edge pushes `v` onto the **BACK** (`push`), keeping the deque monotonically sorted across at most two adjacent distance tiers!',
            'Remember: Dijkstra locks `dist[u]` assuming all future edges add `>= 0`. Any negative edge breaks that invariant cleanly — use Bellman-Ford (`V - 1` rounds) to handle negatives and detect negative cycles on pass `V`!'
          ],
          howItWorks: 'Check `nd = dist[u] + w < dist[v]`; if `w === 0` insert at front so current distance band completes first, else append at back.',
          syntax: 'if (dist[u] + w < dist[v]) {\n  dist[v] = dist[u] + w;\n  w === 0 ? dq.unshift(v) : dq.push(v);\n}',
          keyRules: [
            '0-1 BFS runs in linear `O(V + E)` ONLY when weights equal strictly `{0, 1}`.',
            'Dijkstra fails silently on negative-weight edges — even if no negative cycle exists!',
            'Bellman-Ford detects reachable negative cycles when round `V` still strictly relaxes an edge.'
          ],
          commonMistakes: [
            'Running Dijkstra carelessly on graphs with negative edges — greedy finality marks nodes prematurely!'
          ],
          terminology: [
            { term: '0-1 BFS', definition: 'Linear `O(V + E)` shortest path using a deque: `unshift` on weight `0`, `push` on weight `1`.' },
            { term: 'Negative Cycle', definition: 'Directed loop whose summed edge weights are `< 0`, reducing shortest paths toward `-Infinity`.' }
          ],
          code: `function zeroOneBfs(n, adj, src = 0) {
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  const dq = [src];
  while (dq.length) {
    const u = dq.shift();
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        if (w === 0) dq.unshift(v);
        else dq.push(v);
      }
    }
  }
  return dist;
}
console.log(zeroOneBfs(4, [[[1, 1], [2, 0]], [[3, 0]], [[1, 0], [3, 1]], []]).join(','));`,
          expectedOutput: `0,0,0,0`,
          lineByLine: [
            { line: 'if (w === 0) dq.unshift(v); else dq.push(v);', explanation: 'Pushes zero-cost hops onto the front (`0 -> 2 -> 1 -> 3`) keeping free distances ahead of cost-1 hops!' }
          ],
          exercise: {
            title: 'Bellman-Ford Negative Cycle Detector',
            question: 'Given `n = 3, edges = [[0, 1, 1], [1, 2, -2], [2, 0, -1]]`, detect whether a reachable negative cycle exists (`true`).',
            requirements: ['Run V-1 relaxations, then test V-th round for strict decrease'],
            starterCode: `function hasNegCycle(n, edges, src = 0) {
  // Return true if round N still relaxes any edge
}
console.log(hasNegCycle(3, [[0, 1, 1], [1, 2, -2], [2, 0, -1]]), hasNegCycle(3, [[0, 1, 2], [1, 2, -1]]));`,
            hint: 'Relax `n - 1` passes; on pass `n`, return `true` if any `dist[u] !== Infinity && dist[u] + w < dist[v]`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function hasNegCycle(n, edges, src = 0) {
  const dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  for (let i = 0; i < n; i++) {
    let changed = false;
    for (const [u, v, w] of edges) {
      if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        changed = true;
      }
    }
    if (i === n - 1 && changed) return true;
  }
  return false;
}
console.log(hasNegCycle(3, [[0, 1, 1], [1, 2, -2], [2, 0, -1]]), hasNegCycle(3, [[0, 1, 2], [1, 2, -1]]));`,
            solutionExplanation: 'Simple paths use at most `V-1` edges; any improvement on step `V` proves a cycle.'
          },
          mcqs: [
            { q: 'Why does pushing `w === 0` neighbors onto the FRONT and `w === 1` onto the BACK of a deque mimic a priority queue?', opts: ['Sorts weights descending', 'Maintains non-decreasing distances `[d, d, ..., d+1, d+1]` continuously in `O(1)` per edge', 'Uses less bits', 'Skips edges'], ans: 1, exp: 'Deque holds strictly at most two consecutive distance levels.' },
            { q: 'What breaks standard Dijkstra on `0 -> 2 (cost 2)` and `0 -> 1 (cost 5) -> 2 (cost -4)`?', opts: ['Heap error', 'Node `2` gets popped and marked finalized early at cost `2`, missing the `5 + (-4) = 1` shorter negative-edge route!', 'Queue cycles', 'Modulo zero'], ans: 1, exp: 'Negative weights violate greedy permanent popping.' },
            { q: 'Why run Bellman-Ford strictly `V - 1` outer passes?', opts: ['Cache limit', 'Any shortest cycle-free path on `V` vertices traverses at most `V - 1` edges', 'Random choice', 'Prime boundary'], ans: 1, exp: 'Every vertex needs at most `V - 1` relaxations unless a negative cycle exists.' },
            { q: 'In Bellman-Ford, if a disconnected negative cycle sits unreachable from `src = 0`, why check `dist[u] !== Infinity`?', opts: ['Saves float conversion', 'Prevents `Infinity + (-5) === Infinity` edge artifacts and tests strictly reachable paths from `src`', 'Avoids loops', 'Sorts nodes'], ans: 1, exp: 'Only finite reachable predecessors can improve target nodes.' },
            { q: 'Runtime gain switching from Heap Dijkstra to 0-1 BFS on a 1M-cell `{0,1}` grid:', opts: ['Runs slower', 'Drops `O(E log V)` down to `O(V + E)` eliminating all heap log overhead', 'More RAM', 'Needs BigInt'], ans: 1, exp: 'O(1) deque ops replace `log(V)` sift operations.' }
          ]
        },
        {
          id: 'cp-tarjan-bridges-scc',
          title: 'Tarjan’s Bridges, Articulation Points & SCCs',
          chapterTitle: 'Critical Links & Strongly Connected Components',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Discovery `tin` & `low` Link', 'Bridge Condition `low[v] > tin[u]`', 'Tarjan SCC Stack & On-Stack Flag', 'DAG Condensation'],
          shortSummary: 'Locate network single-point-of-failure Bridges (`low[v] > tin[u]`) and compress cyclic directed graphs into clean DAG Strongly Connected Components in one `O(V + E)` DFS.',
          whyImportant: 'Finding critical failure links (`Bridges`) or resolving mutual cyclic dependencies (`2-SAT / SCC`) runs cleanly in linear single-pass Tarjan DFS.',
          realWorldUse: 'Auditing redundant fiber network topologies and solving cyclic dependency condensation in compilers.',
          explanation: [
            'During DFS, record entry order `tin[u]` and minimum ancestor discovery time reachable via subtree back-edges **`low[u]`**. In an undirected graph, tree edge `(u, v)` is a **Bridge** (disconnection link) iff **`low[v] > tin[u]`** — child `v`’s entire subtree has ZERO bypass back-edges climbing above `u`!',
            'In directed graphs, Tarjan pushes visited nodes onto an **active SCC stack**: only back-edges to vertices currently `onStack[w] === true` pull `low[u]` down; whenever `low[u] === tin[u]`, popping the stack down to `u` emits one complete **Strongly Connected Component**!'
          ],
          howItWorks: 'Maintain `tin`, `low`, skip immediate parent edge on undirected back-edge checks (`v === p` — keep track of parallel edges safely if multigraph!), and pop SCC stack on component roots.',
          syntax: 'Bridge (undirected tree edge u->v): low[v] > tin[u]\nSCC root (directed): low[u] === tin[u] -> pop until u',
          keyRules: [
            'For directed Tarjan SCC, check `if (onStack[v]) low[u] = Math.min(low[u], tin[v])` — cross-edges to *already-popped* finished SCCs MUST be ignored!',
            'Undirected Bridge tests strict inequality `low[v] > tin[u]`, whereas Articulation Point uses non-strict `low[v] >= tin[u]` (plus root > 1 DFS children special case!).',
            'Tarjan emits SCCs automatically in **reverse topological order**.'
          ],
          commonMistakes: [
            'Forgetting `onStack[v]` in directed Tarjan SCC — letting dead cross-edges pull `low[u]` into unrelated finished components!'
          ],
          terminology: [
            { term: 'Graph Bridge', definition: 'Undirected edge whose removal increases connected components (`low[v] > tin[u]`).' },
            { term: 'Strongly Connected Component (SCC)', definition: 'Maximal directed subgraph where every node can reach every other node mutually.' },
            { term: 'Low-Link (`low[u]`)', definition: 'Smallest DFS discovery index reachable from `u`’s subtree via at most one back-edge.' }
          ],
          code: `function findBridges(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const tin = new Array(n).fill(-1), low = new Array(n).fill(0), bridges = [];
  let timer = 0;
  const dfs = (u, p) => {
    tin[u] = low[u] = timer++;
    for (const v of adj[u]) {
      if (v === p) continue;
      if (tin[v] !== -1) low[u] = Math.min(low[u], tin[v]);
      else {
        dfs(v, u);
        low[u] = Math.min(low[u], low[v]);
        if (low[v] > tin[u]) bridges.push([u, v]);
      }
    }
  };
  for (let i = 0; i < n; i++) if (tin[i] === -1) dfs(i, -1);
  return bridges;
}
console.log(JSON.stringify(findBridges(4, [[0, 1], [1, 2], [2, 0], [1, 3]])));`,
          expectedOutput: `[[1,3]]`,
          lineByLine: [
            { line: 'if (low[v] > tin[u]) bridges.push([u, v]);', explanation: 'Node `3` cannot climb back to `{0, 1, 2}`, proving `[1, 3]` is a critical network bridge.' }
          ],
          exercise: {
            title: 'Tarjan Directed SCC Counter',
            question: 'Count Strongly Connected Components on directed graph `n = 4, edges = [[0,1],[1,2],[2,0],[2,3]]` (`2`: `{0,1,2}` and `{3}`).',
            requirements: ['Use explicit `onStack[]` guard on back-edges cleanly'],
            starterCode: `function countSccs(n, edges) {
  // Implement directed Tarjan SCC returning count
}
console.log(countSccs(4, [[0, 1], [1, 2], [2, 0], [2, 3]]));`,
            hint: 'Push `u` with `onStack[u] = true`; only update `low[u] = min(low[u], tin[v])` when `onStack[v]`; pop until `u` when `low[u] === tin[u]`.',
            testCases: [
              { input: '', expectedOutput: '2' }
            ],
            solutionCode: `function countSccs(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) adj[u].push(v);
  const tin = new Array(n).fill(-1), low = new Array(n).fill(0), onStack = new Array(n).fill(false), st = [];
  let timer = 0, sccs = 0;
  const dfs = u => {
    tin[u] = low[u] = timer++;
    st.push(u); onStack[u] = true;
    for (const v of adj[u]) {
      if (tin[v] === -1) { dfs(v); low[u] = Math.min(low[u], low[v]); }
      else if (onStack[v]) low[u] = Math.min(low[u], tin[v]);
    }
    if (low[u] === tin[u]) {
      sccs++;
      while (true) { const w = st.pop(); onStack[w] = false; if (w === u) break; }
    }
  };
  for (let i = 0; i < n; i++) if (tin[i] === -1) dfs(i);
  return sccs;
}
console.log(countSccs(4, [[0, 1], [1, 2], [2, 0], [2, 3]]));`,
            solutionExplanation: 'One linear `O(V + E)` DFS identifies cyclic clusters cleanly.'
          },
          mcqs: [
            { q: 'Condition proving undirected tree edge `(u, v)` is a Bridge (`SPOF`):', opts: ['`low[v] === tin[u]`', '`low[v] > tin[u]` (subtree `v` has no edge bypassing `u` to reach `u` or higher)', '`tin[v] < tin[u]`', '`deg[v] === 2`'], ans: 1, exp: 'Equal `low[v] === tin[u]` means `v` connects back to `u`, so `u-v` is NOT a bridge!' },
            { q: 'Why MUST directed Tarjan SCC track `onStack[v]` alongside `tin[v] !== -1`?', opts: ['Saves RAM', 'Cross-edges pointing into an ALREADY finalized unrelated SCC cannot form a mutual cycle with `u`!', 'Speeds stack pop', 'Handles self-loops'], ans: 1, exp: 'Ignoring popped nodes isolates distinct DAG components properly.' },
            { q: 'When `low[u] === tin[u]` finishes in Tarjan SCC:', opts: ['`u` has no edges', '`u` is the root of a maximal SCC popped straight down to `u` off the stack', 'Graph is tree', 'Cycle starts at 0'], ans: 1, exp: 'All nodes above `u` on stack share bidirectional reachability.' },
            { q: 'Collapsing each SCC of ANY directed graph into a single supernode always yields:', opts: ['A complete graph', 'A cycle-free DAG ready for DP / topological sort', 'A binary tree', 'Disconnected null'], ans: 1, exp: 'By maximality, two SCCs can never cycle back between themselves.' },
            { q: 'Difference between Bridge condition vs non-root Articulation Point condition on `v` (`u -> v`):', opts: ['Identical', 'Bridge uses strict `>` (`low[v] > tin[u]`), whereas Articulation Point uses `>=` (`low[v] >= tin[u]`)', 'Articulation uses `<`', 'Bridge checks root degrees'], ans: 1, exp: 'Even reaching `u` itself cannot bypass `u` if vertex `u` is deleted!' }
          ]
        }
      ]
    },
    {
      id: 'cp-m3-advanced-dp-range',
      title: 'Module 3: Bitmask DP, Digit DP & Range Query Structures',
      description: 'Crush small-N exponential constraints via Bitmask DP, count bounded numeric digits via Digit DP, and master Lazy Segment Trees & Sparse Tables.',
      topics: [
        {
          id: 'cp-bitmask-dp',
          title: 'Bitmask DP (TSP, Assignment & Subset Sum Over Submasks)',
          chapterTitle: 'Bitmask State DP & `3^N` Submask Iteration',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Encoding Sets as `0..(1<<N)-1`', 'TSP `dp[mask][last]`', 'Task Assignment Optimization', 'Clean Submask Loop `(sub - 1) & mask`'],
          shortSummary: 'Compress set states for `N <= 18` into compact integers `mask` (`0..2^N - 1`) to solve Traveling Salesman, job matching, and subset partitions cleanly.',
          whyImportant: 'Whenever `N <= 16..20`, brute permutations take `20! = 2.4 * 10^18`, whereas Bitmask DP runs cleanly in `20^2 * 2^20` microseconds!',
          realWorldUse: 'Optimal delivery route batching (`TSP`), minimum crew assignments, and puzzle solvers.',
          explanation: [
            'Instead of passing arrays/Sets around recursion, encode visited subset `{0, 2, 3}` as a single integer bitmask `1101_2 = 13`. Testing membership checks `(mask >> i) & 1`, and inserting adds `mask | (1 << i)`!',
            'Bonus contest trick: iterating strictly over ALL **submasks of every mask** via `for (let sub = mask; sub > 0; sub = (sub - 1) & mask)` visits only `3^N` total states (`N = 12 -> 531k` ops!), NOT `4^N`!'
          ],
          howItWorks: 'Loop `mask` from `0` up to `(1 << n) - 1`, popcount/index next unused bit `j`, and relax `dp[mask | (1 << j)]`.',
          syntax: 'Iterate bit j not in mask: if ((mask & (1 << j)) === 0) nextMask = mask | (1 << j);\nSubmasks loop: for (let s = mask; s > 0; s = (s - 1) & mask)',
          keyRules: [
            'Iterate outer `mask` strictly `0 .. (1 << n) - 1` so smaller subsets finish before supersets read them.',
            'Remember JavaScript `1 << 31` flips negative in 32-bit signed shifts — `N <= 20` fits cleanly well inside `1 << 20`.',
            'In job-matching (N tasks to `i`-th worker = popcount of mask), you don’t even need worker index `i` in DP state (`1D dp[mask]` suffices!).'
          ],
          commonMistakes: [
            'Adding an unnecessary worker dimension `dp[worker][mask]` when `worker === popcount(mask)` already!'
          ],
          terminology: [
            { term: 'Bitmask State', definition: 'Single integer encoding subset inclusion via bit `i` (`1 << i`) for fast `O(1)` lookup and union.' },
            { term: 'Bitmask Job Matching', definition: '1D `dp[mask]` assigning task `j` to `worker = popcount(mask)` sequentially in `O(N * 2^N)`.' },
            { term: 'Submask Iteration (`3^N`)', definition: 'Visiting every subset `sub` of every `mask` cleanly via `sub = (sub - 1) & mask`.' }
          ],
          code: `function minAssignmentCost(cost) {
  const n = cost.length, full = 1 << n;
  const dp = new Array(full).fill(Infinity);
  dp[0] = 0;
  for (let mask = 0; mask < full; mask++) {
    let worker = 0, tmp = mask;
    while (tmp) { worker++; tmp &= tmp - 1; }
    for (let task = 0; task < n; task++) {
      if ((mask & (1 << task)) === 0) {
        const next = mask | (1 << task);
        dp[next] = Math.min(dp[next], dp[mask] + cost[worker][task]);
      }
    }
  }
  return dp[full - 1];
}
console.log(minAssignmentCost([[9, 2, 7], [6, 4, 3], [5, 8, 1]]));`,
          expectedOutput: `9`,
          lineByLine: [
            { line: 'while (tmp) { worker++; tmp &= tmp - 1; }', explanation: 'Derives active worker index directly from popcount of assigned tasks in `mask`!' }
          ],
          exercise: {
            title: '3^N Submask Enumerator Counter',
            question: 'Write `countAllSubmasks(n)` looping `mask = 0..(1<<n)-1` and counting every non-empty submask via `for (let sub = mask; sub > 0; sub = (sub - 1) & mask)`. Verify `n = 4` yields `3^4 - 2^4`... count including empty (`sum = 3^n = 81`).',
            requirements: ['Use exact `(sub - 1) & mask` descending submask transition'],
            starterCode: `function countWithEmptySubmasks(n) {
  // Count (mask, sub) pairs including sub=0 for each mask
}
console.log(countWithEmptySubmasks(4));`,
            hint: 'Increment once for `sub=0`, plus inside `for (let s = mask; s > 0; s = (s - 1) & mask)` count++.',
            testCases: [
              { input: '', expectedOutput: '81' }
            ],
            solutionCode: `function countWithEmptySubmasks(n) {
  let total = 0;
  for (let mask = 0; mask < (1 << n); mask++) {
    total++; // empty submask 0
    for (let s = mask; s > 0; s = (s - 1) & mask) total++;
  }
  return total;
}
console.log(countWithEmptySubmasks(4));`,
            solutionExplanation: 'By binomial theorem, summing `2^popcount(mask)` across all `mask` equals `(1 + 2)^n = 3^n`!'
          },
          mcqs: [
            { q: 'Why does Bitmask Job Assignment (`cost[n][n]`) need ONLY 1D `dp[1 << n]` instead of 2D `dp[n][1 << n]`?', opts: ['Costs stay equal', 'The number of set bits (`popcount(mask)`) already uniquely determines which worker is currently being assigned!', 'Halves time to O(N)', 'JS optimizes arrays'], ans: 1, exp: 'Implicit worker index eliminates a factor of `N` space.' },
            { q: 'Total iterations executed by `for (mask=0..2^N-1) for (sub=mask; sub>0; sub=(sub-1)&mask)`:', opts: ['`O(2^N)`', '`O(3^N)` (each element sits in neither, mask-only, or both)', '`O(4^N)`', '`O(N!)`'], ans: 1, exp: 'Safe well up to `N = 14` (`4.78M`)!' },
            { q: 'What guarantees `dp[mask]` already holds its final optimum before computing `dp[mask | (1 << j)]`?', opts: ['Bitmask sorting', 'Adding bit `j` strictly yields `nextMask > mask`, so ascending `mask = 0..full-1` runs in topological order!', 'Recursion', 'Modulo'], ans: 1, exp: 'Increasing integer order respects subset DAG dependencies automatically.' },
            { q: 'Wait-free complexity of Held-Karp TSP (`min cycle` on `N` cities) via Bitmask DP vs naive `N!` permutations:', opts: ['Identical `O(N!)`', '`O(N^2 * 2^N)` (~400M vs `2.4e18` at `N = 20`)!', '`O(N^3)`', '`O(N log N)`'], ans: 1, exp: 'Drops intractable factorial blowups down to practical exponential.' },
            { q: 'Practical ceiling `N` where `O(N^2 * 2^N)` Bitmask DP comfortably fits competitive 1–2s time limits:', opts: ['`N <= 100`', '`N <= 18..20`', '`N <= 50`', '`N <= 5`'], ans: 1, exp: 'Past `20`, `2^20 = 1M` scales steeply.' }
          ]
        },
        {
          id: 'cp-lazy-segment-sparse',
          title: 'Lazy Segment Tree & Sparse Table O(1) RMQ',
          chapterTitle: 'Lazy Propagation & Idempotent Sparse Tables',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Why Lazy Tag Pushes Down', 'Range Add + Range Sum', 'Sparse Table Idempotency (`min/max/gcd`)', 'Choosing Fenwick vs Lazy SegTree'],
          shortSummary: 'Handle BOTH live range updates AND range queries in `O(log N)` using Lazy Segment Trees, or answer static immutable `min/max/gcd` queries in `O(1)` via Sparse Tables.',
          whyImportant: 'Fenwick trees shine at point updates + prefix sums cleanly, yet Lazy Segment Trees conquer live range assignments/adds alongside range min/sum queries.',
          realWorldUse: 'Real-time booking range updates, live interval histograms, and O(1) RMQ on static LCA/array tables.',
          explanation: [
            '**Lazy Segment Tree**: instead of updating every descendant node eagerly during a range add `[L..R] += v`, store a pending tag `lazy[node] += v` directly on completely covered nodes (`L <= tl && tr <= R`), pushing tags strictly 1 child level down ONLY when future partial overlaps inspect children!',
            '**Sparse Table**: for immutable arrays and **idempotent** operations (`min`, `max`, `gcd`, where `min(x, x) === x`), precompute `st[k][i]` over `[i, i + 2^k - 1]` so ANY `[L..R]` overlap two halves `[L .. L+2^k)` and `[R-2^k+1 .. R]` in strict **`O(1)`**!'
          ],
          howItWorks: 'In Lazy SegTree, call `push(node, tl, tr)` cleanly before descending left/right children; in Sparse Table compute `k = floor(log2(R - L + 1))` for `O(1)` queries.',
          syntax: 'Sparse Table RMQ (idempotent): k = log2(len); min(st[k][L], st[k][R - (1 << k) + 1])\nLazy Push: add len * lazy[node] when applying pending range delta',
          keyRules: [
            'ALWAYS multiply pending `lazy[node]` by child segment LENGTH (`mid - tl + 1`) when propagating range sums cleanly down!',
            'Sparse Tables ONLY answer `O(1)` overlapping queries for **idempotent** operations (`min`, `max`, `gcd`, bitwise `&`/`|`) — NEVER `sum` (use Prefix Sums for static `sum`!).',
            'Pick **Fenwick Tree** first when only point update + range sum/XOR is needed (half memory, 1/3 code, faster constants!).'
          ],
          commonMistakes: [
            'Adding plain `lazy[node]` without multiplying by child segment width `(r - l + 1)` inside Lazy Segment Tree sums!'
          ],
          terminology: [
            { term: 'Lazy Propagation', definition: 'Deferring child subtree range updates inside `lazy[node]` until future partial-overlap descents require pushing them down.' },
            { term: 'Idempotent Operator', definition: 'Binary op satisfying `f(x, x) = x` (`min, max, gcd`), permitting overlapping `[L..]` and `[..R]` lookups in `O(1)` Sparse Table.' },
            { term: 'Sparse Table', definition: '`O(N log N)` static table answering arbitrary idempotent range queries in strict `O(1)` with no heap updates.' }
          ],
          code: `function buildSparseTableMin(arr) {
  const n = arr.length, LOG = Math.floor(Math.log2(n)) + 1;
  const st = Array.from({ length: LOG }, () => new Array(n));
  st[0] = [...arr];
  for (let k = 1; k < LOG; k++) {
    for (let i = 0; i + (1 << k) <= n; i++) {
      st[k][i] = Math.min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
    }
  }
  return (l, r) => {
    const k = Math.floor(Math.log2(r - l + 1));
    return Math.min(st[k][l], st[k][r - (1 << k) + 1]);
  };
}
const rmq = buildSparseTableMin([5, 2, 8, 1, 9, 3]);
console.log(rmq(0, 2), rmq(2, 5), rmq(3, 3));`,
          expectedOutput: `2 1 1`,
          lineByLine: [
            { line: 'return Math.min(st[k][l], st[k][r - (1 << k) + 1]);', explanation: 'Overlaps two size-`2^k` blocks covering `[l..r]` cleanly in `O(1)` without looping!' }
          ],
          exercise: {
            title: 'Fenwick Range Sum With Point Update',
            question: 'Implement 1-indexed `add(i, d)` and `query(i)` on Fenwick BIT for `[1, 4, 2, 8]`, then update `index 2` by `+5` (`4 -> 9`) and print `rangeSum(1, 3)` (`4 + 5 + 2 + 8? -> 19? Wait idx 1..3: 4? -> let arr=[1,9,2,8], sum(1..3)=9+2+8? No 0-indexed vs 1-indexed!`: let’s define strictly 0-indexed wrapper!).',
            requirements: ['Support `update(idx0, delta)` and `rangeSum(l0, r0)` in O(log N)'],
            starterCode: `function makeBit(arr) {
  // Implement 1-based BIT wrapped cleanly for 0-based update(i, d) & range(l, r)
}
const bit = makeBit([1, 4, 2, 8]);
bit.update(1, 5); // [1, 9, 2, 8]
console.log(bit.range(1, 3));`,
            hint: 'Use `i += i & -i` in `add`, `i -= i & -i` in `prefix(i)`, and return `prefix(r + 1) - prefix(l)`.',
            testCases: [
              { input: '', expectedOutput: '19' }
            ],
            solutionCode: `function makeBit(arr) {
  const n = arr.length, tree = new Array(n + 1).fill(0);
  const add = (i, d) => { for (i++; i <= n; i += i & -i) tree[i] += d; };
  const pref = i => { let s = 0; for (; i > 0; i -= i & -i) s += tree[i]; return s; };
  arr.forEach((v, i) => add(i, v));
  return { update: add, range: (l, r) => pref(r + 1) - pref(l) };
}
const bit = makeBit([1, 4, 2, 8]);
bit.update(1, 5);
console.log(bit.range(1, 3));`,
            solutionExplanation: 'Compact 10-line BIT updates and answers prefix sums cleanly in `O(log N)`.'
          },
          mcqs: [
            { q: 'Why CANNOT a standard `O(1)` Sparse Table compute overlapping `sum(L, R)` like `min(L, R)`?', opts: ['Numbers overflow', '`sum` is NOT idempotent (`overlap` adds shared middle elements twice! Use Prefix Sums `O(1)` for static `sum`)', 'Too slow', 'Negative numbers fail'], ans: 1, exp: 'Only idempotent operations (`min, max, gcd, |, &`) tolerate overlapping intervals.' },
            { q: 'In a Lazy Segment Tree storing subtree sums, when pushing `lazy[node] = +5` down to left child `[0..3]`, how much adds to `tree[left]`?', opts: ['`+5`', '`+5 * (3 - 0 + 1) = +20` (must multiply by child segment element count!)', '`+2`', '`+1`'], ans: 1, exp: 'Every leaf element inside the child range gained `+5`.' },
            { q: 'Time complexity of static Range Minimum Query (`RMQ`) once Sparse Table builds:', opts: ['O(N)', 'O(log N)', 'O(1)', 'O(log^2 N)'], ans: 2, exp: 'Two table lookups and one `Math.min` run in constant time.' },
            { q: 'Why prefer Fenwick Tree over Segment Tree when problem strictly uses Point Updates + Range Sums?', opts: ['Handles `rangeMin` in O(1)', 'Uses `N+1` integers (4x less RAM), runs faster constants, and writes in 8 clean lines', 'Lazy propagation built-in', 'Supports strings'], ans: 1, exp: 'Simpler, smaller, and fewer cache misses.' },
            { q: 'Why allocate `4 * N` slots for a classic recursive array-backed Segment Tree?', opts: ['Random margin', 'Full binary rounds next power of two up to `2N` leaves (`2 * 2N = 4N` tree array nodes worst case)', 'For 4D arrays', 'Extra lazy bits'], ans: 1, exp: 'Avoids boundary overflow on non-power-of-two `N`.' }
          ]
        },
        {
          id: 'cp-digit-dp-trees',
          title: 'Digit DP & DP on Trees (Rerooting Trick)',
          chapterTitle: 'Bounded Integer Digit DP & Tree Rerooting',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Tight Upper Bound Flag (`tight`)', 'Leading Zero State', 'In-Out Tree DP Rerooting', 'Subtree Count Adjustments'],
          shortSummary: 'Count integers up to `10^18` matching digit rules cleanly via Digit DP (`pos, tight, state`), and compute all-roots tree metrics in `O(N)` via Two-DFS Rerooting.',
          whyImportant: 'Brute counting `[1..R]` fails past `10^8`; Digit DP answers `10^18` bounds in ~180 transitions, while Tree Rerooting computes subtree distances for EVERY node in `O(N)` instead of `O(N^2)`!',
          realWorldUse: 'Optimal server root placement (`Sum of Distances in Tree`) and bounded digit constraints.',
          explanation: [
            '**Digit DP** converts upper bound `R` (`<= 10^18`) into decimal digits array `D` and walks left-to-right tracking `(pos, tight, state)`. While `tight === true`, digit choices cap at `D[pos]` (`nextTight = tight && (d === limit)`), resetting cleanly to `0..9` once falling below `D[pos]`!',
            '**Rerooting DP** computes answers rooted at node `0` (`dfs1` bottom-up), then pushes parent answers downward to child `v` (`dfs2`) subtracting `size[v]` steps and adding `N - size[v]` outside steps — scoring ALL `N` roots in strict `O(N)`!'
          ],
          howItWorks: 'Count `[0..R] - [0..L-1]` via shared Digit DP `countUpTo(nStr)` helper; compute Rerooting DP cleanly in two linear DFS traversals.',
          syntax: 'Digit DP: maxDigit = tight ? D[pos] : 9; nextTight = tight && d === maxDigit\nReroot Dist: ans[v] = ans[u] - subSize[v] + (N - subSize[v])',
          keyRules: [
            'Always convert `[L, R]` range queries into `solve(R) - solve(L - 1)` rather than packing simultaneous lower+upper tight flags unless necessary.',
            'Handle Leading Zero state (`started`) explicitly when zero counts asymmetrically (e.g., adjacent distinct digits or non-zero products).',
            'In Rerooting Tree Dist, shifting root across one edge `(u -> v)` moves `subSize[v]` nodes 1 step closer and `(N - subSize[v])` nodes 1 step farther!'
          ],
          commonMistakes: [
            'Caching Digit DP memo entries while `tight === true` and sharing across different prefix paths — safe ONLY if `tight` is strictly included in the key (or only memoize `!tight` states!).'
          ],
          terminology: [
            { term: 'Tight Bound Flag', definition: 'Boolean tracking whether chosen prefix digits equal `R`’s exact prefix, capping next digit to `D[pos]`.' },
            { term: 'All-Roots Rerooting DP', definition: 'Two-DFS tree technique shifting answers across adjacent edges `u -> v` in O(1) per node (`O(N)` total).' },
            { term: 'Leading Zero Suppression (`started`)', definition: 'Flag preventing leading padding zeroes from counting as active digits until the first non-zero digit appears.' }
          ],
          code: `function sumDistancesInTree(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const count = new Array(n).fill(1), ans = new Array(n).fill(0);
  const dfs1 = (u, p) => {
    for (const v of adj[u]) if (v !== p) {
      dfs1(v, u);
      count[u] += count[v];
      ans[u] += ans[v] + count[v];
    }
  };
  const dfs2 = (u, p) => {
    for (const v of adj[u]) if (v !== p) {
      ans[v] = ans[u] - count[v] + (n - count[v]);
      dfs2(v, u);
    }
  };
  dfs1(0, -1); dfs2(0, -1);
  return ans;
}
console.log(sumDistancesInTree(6, [[0, 1], [0, 2], [2, 3], [2, 4], [2, 5]]).join(','));`,
          expectedOutput: `8,12,6,10,10,10`,
          lineByLine: [
            { line: 'ans[v] = ans[u] - count[v] + (n - count[v]);', explanation: 'Moving root from `u` to `v` drops distance by `1` for every node inside `v`’s subtree and adds `1` for all other `n - count[v]` nodes!' }
          ],
          exercise: {
            title: 'Digit Sum Up-To-N Digit DP',
            question: 'Count numbers in `[0..nStr]` whose sum of decimal digits equals `targetSum` (`nStr = "25", targetSum = 7 -> 3`: `7, 16, 25`).',
            requirements: ['Implement recursive Digit DP `(pos, sum, tight)` with memoization'],
            starterCode: `function countDigitSum(nStr, targetSum) {
  // Digit DP over digits of nStr tracking (pos, curSum, tight)
}
console.log(countDigitSum('25', 7), countDigitSum('100', 1));`,
            hint: 'At `pos === nStr.length`, return `curSum === targetSum ? 1 : 0`; bound `limit = tight ? +nStr[pos] : 9`.',
            testCases: [
              { input: '', expectedOutput: '3 3' }
            ],
            solutionCode: `function countDigitSum(nStr, targetSum) {
  const memo = new Map();
  const dp = (pos, s, tight) => {
    if (s > targetSum) return 0;
    if (pos === nStr.length) return s === targetSum ? 1 : 0;
    const key = \`\${pos},\${s},\${tight ? 1 : 0}\`;
    if (memo.has(key)) return memo.get(key);
    const limit = tight ? Number(nStr[pos]) : 9;
    let res = 0;
    for (let d = 0; d <= limit; d++) res += dp(pos + 1, s + d, tight && d === limit);
    memo.set(key, res);
    return res;
  };
  return dp(0, 0, true);
}
console.log(countDigitSum('25', 7), countDigitSum('100', 1));`,
            solutionExplanation: 'Solves `10^18` bounded digit-property counts cleanly in microseconds!'
          },
          mcqs: [
            { q: 'Why does `solveRange(L, R)` compute `digitDp(R) - digitDp(L - 1)` instead of iterating `[L..R]` directly?', opts: ['Loops forbidden', '`R` reaches `10^18` where linear scans timeout, whereas Digit DP inspects strictly `~18` digit positions!', 'Only works for odds', 'Uses float64'], ans: 1, exp: '`18 * 10 * stateSize` transitions resolve `10^18` ranges instantly.' },
            { q: 'In Digit DP, when `tight === true` and `D[pos] === 4`, choosing digit `d = 3` transitions `nextTight` to:', opts: ['`true`', '`false` — remaining lower positions can pick ANY `0..9` freely without exceeding `R`', 'Negative', 'Resets pos'], ans: 1, exp: 'Once strictly smaller at any prefix digit, all trailing positions stay unbound (`<= 9`).' },
            { q: 'Why must Digit DP track `started` (leading zero) on problems counting adjacent equal digits or digit products?', opts: ['CSS formatting', 'Zero padding prefixes (`0007`) must not multiply product by `0` or count `"00"` as repeated zero pairs!', 'Slow hashing', 'Breaks BigInt'], ans: 1, exp: 'Separates prefix filler zeroes from real digits cleanly.' },
            { q: 'Complexity improvement switching All-Roots Tree Distance from `N` separate root BFS runs to Two-DFS Rerooting:', opts: ['`O(N^3) -> O(N^2)`', '`O(N^2) -> O(N)` total across all `N` roots!', '`O(N log N) -> O(log N)`', 'Unchanged'], ans: 1, exp: 'Single bottom-up pass + single top-down shift handles `N = 10^5` effortlessly.' },
            { q: 'When shifting tree root along `(u -> v)` in `sumDistancesInTree`, `ans[v]` equals:', opts: ['`ans[u] + N`', '`ans[u] - count[v] + (N - count[v])`', '`ans[u] / 2`', '`count[v]`'], ans: 1, exp: 'Closer subtree `count[v]` shrinks 1 step; remaining `N - count[v]` grows 1 step.' }
          ]
        }
      ]
    },
    {
      id: 'cp-m4-contest-craft',
      title: 'Module 4: DSU, Sweep Geometry, Meet-in-the-Middle & Optimization',
      description: 'Master Union-Find offline tricks, Meet-in-the-Middle `N <= 40` split, convex geometry cross products, and interactive contest tactics.',
      topics: [
        {
          id: 'cp-dsu-offline-queries',
          title: 'Disjoint Set (DSU), Reverse Time Queries & Bipartite Parity',
          chapterTitle: 'DSU Size/Rank Rollbacks & Reverse-Time Queries',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Path Compression + Union by Size', 'Offline Query Sorting (Kruskal Style)', 'Reversing Edge Deletions into Additions', '2-Color Parity Weighted DSU'],
          shortSummary: 'Convert awkward edge-deletion queries cleanly into fast O(alpha(N)) Union-Find insertions by processing offline queries backward in time.',
          whyImportant: 'Standard DSU merges in `O(1)` amortized yet cannot easily split deleted edges — reversing offline queries turns deletions straight into additions!',
          realWorldUse: 'Tracking surviving islands as rising floodwater drops tiles, or offline edge threshold queries sorted descending.',
          explanation: [
            '**Union-Find (DSU)** merges connected components and tracks aggregate metadata (`size`, `max`, `edgeParity`) cleanly in `~O(alpha(N)) ≈ O(1)` amortized using Path Compression + Union by Size.',
            'Key competitive insight (**Offline Reverse-Time Trick**): whenever queries remove nodes/edges dynamically and ask connected counts/sizes, start completely empty at the END state and walk time **BACKWARD**, inserting removed nodes/edges cleanly via standard `union`!'
          ],
          howItWorks: 'Buffer all queries offline, record initial final intact edges, iterate operations in reverse `push -> union`, and reverse the collected answers array back at output.',
          syntax: '// Offline Edge Thresholds: Sort edges descending & sort queries descending -> two-pointer union!',
          keyRules: [
            'Never use Path Compression WITHOUT keeping rollback cleanly if you need **DSU Rollback** (`undo stack`) — keep pure Union-by-Size (`O(log N)`) for undoable DSU!',
            'Reverse offline deletion sequences (`Bricks Falling`, `Destroy Array`) into straightforward union additions.',
            'Always store `size` as positive values (or `-size` inside one single `parent` array) to query max component sizes in `O(1)`.'
          ],
          commonMistakes: [
            'Adding Path Compression inside a DSU-with-Rollback (`undo` stack) — mutating `parent` pointers breaks clean snapshot pops!'
          ],
          terminology: [
            { term: 'Offline Reverse-Time Trick', definition: 'Collecting deletion queries first, then simulating backwards from final state using fast DSU additions.' },
            { term: 'DSU Rollback', definition: 'Reversible Union-by-Size DSU without path compression supporting `O(log N)` union + `undo` stack.' },
            { term: 'Weighted Parity DSU', definition: 'Tracking relative parity/offset `distToRoot % 2` inside `find()` to detect odd bipartite conflicts online.' }
          ],
          code: `function maxComponentAfterRemovals(n, totalEdges, removeOrder) {
  const parent = Array.from({ length: n }, (_, i) => i), size = new Array(n).fill(1);
  let comps = n;
  const find = x => parent[x] === x ? x : (parent[x] = find(parent[x]));
  const union = (a, b) => {
    let ra = find(a), rb = find(b);
    if (ra === rb) return;
    if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
    parent[rb] = ra; size[ra] += size[rb]; comps--;
  };
  const removedSet = new Set(removeOrder);
  totalEdges.forEach((e, idx) => { if (!removedSet.has(idx)) union(e[0], e[1]); });
  const ans = [];
  for (let k = removeOrder.length - 1; k >= 0; k--) {
    ans.push(comps); // component count BEFORE edge restored (right after deletion!)
    const [u, v] = totalEdges[removeOrder[k]];
    union(u, v);
  }
  return ans.reverse();
}
console.log(maxComponentAfterRemovals(4, [[0, 1], [1, 2], [2, 3]], [1, 0]).join(','));`,
          expectedOutput: `2,3`,
          lineByLine: [
            { line: 'ans.push(comps);', explanation: 'Captures surviving components immediately before restoring each deleted edge in reverse order!' }
          ],
          exercise: {
            title: 'Two-Pointer Offline Sorted Graph Queries',
            question: 'Given `n = 4`, weighted edges `[[0,1,2],[1,2,5],[2,3,8]]` and queries `[[0,2,6],[0,3,6]]` (exists path using only edges `w <= limit`?), return `["true","false"]` cleanly.',
            requirements: ['Sort edges and queries ascending by weight/limit, unioning incrementally'],
            starterCode: `function offlinePathExists(n, edges, queries) {
  // Sort edges by weight ascending and answer queries sorted by limit ascending
}
console.log(offlinePathExists(4, [[0, 1, 2], [1, 2, 5], [2, 3, 8]], [[0, 2, 6], [0, 3, 6]]).join(','));`,
            hint: 'Pair `[u, v, limit, origIdx]`, sort edges and queries ascending, advance pointer uniting `w <= limit`, test `find(u) === find(v)`.',
            testCases: [
              { input: '', expectedOutput: 'true,false' }
            ],
            solutionCode: `function offlinePathExists(n, edges, queries) {
  const p = Array.from({ length: n }, (_, i) => i);
  const find = x => p[x] === x ? x : (p[x] = find(p[x]));
  const eSort = [...edges].sort((a, b) => a[2] - b[2]);
  const qSort = queries.map((q, i) => [...q, i]).sort((a, b) => a[2] - b[2]);
  const out = new Array(queries.length);
  let ei = 0;
  for (const [u, v, lim, idx] of qSort) {
    while (ei < eSort.length && eSort[ei][2] <= lim) {
      const ra = find(eSort[ei][0]), rb = find(eSort[ei][1]);
      if (ra !== rb) p[rb] = ra;
      ei++;
    }
    out[idx] = String(find(u) === find(v));
  }
  return out;
}
console.log(offlinePathExists(4, [[0, 1, 2], [1, 2, 5], [2, 3, 8]], [[0, 2, 6], [0, 3, 6]]).join(','));`,
            solutionExplanation: 'Answers all queries in one linear Kruskal sweep without building heavy Persistent/LCA trees!'
          },
          mcqs: [
            { q: 'Why solve dynamic edge-deletion connectivity queries offline from END to START?', opts: ['Saves RAM', 'DSU supports fast amortized `O(1)` additions effortlessly, whereas arbitrary deletions break compressed trees', 'Handles negatives', 'Removes sorting'], ans: 1, exp: 'Time reversal turns edge removals cleanly into union additions.' },
            { q: 'When building an undoable DSU-with-Rollback (`undo()` stack inside Divide & Conquer over time), you MUST disable:', opts: ['Size tracking', 'Path Compression (`parent[x] = find(parent[x])`), keeping strictly Union-by-Size/Rank (`O(log N)`)', 'Modulo', 'Arrays'], ans: 1, exp: 'Flattening arbitrary links destroys clean `O(1)` single-pointer pop restores.' },
            { q: 'Offline sorting Trick: when queries ask "Are `u` and `v` connected using only edges `<= L_i`?", sort:', opts: ['By node ID only', 'Both edges and queries ascending by weight `L_i`, advancing one pointer cleanly across both!', 'Descending weights without queries', 'By degree'], ans: 1, exp: 'Kruskal two-pointer solves offline edge-limit queries cleanly in `O(E log E)`.' },
            { q: 'Weighted Parity DSU maintains `(x, offsetToRoot % 2)`. How do you detect an odd cycle upon uniting `u` and `v` (`find(u) === find(v)`)?', opts: ['Always odd', 'If `(parity[u] ^ parity[v]) === 0`, forcing edge `u-v` (`dist 1`) creates an odd-length cycle (not bipartite!)', 'Check weights', 'Swap sizes'], ans: 1, exp: 'Two nodes in the same color group cannot share a direct edge in bipartite graphs.' },
            { q: 'Worst-case time of DSU combining Path Compression + Union by Size across `M` operations:', opts: ['`O(M log N)`', '`O(M * alpha(N))` (inverse Ackermann <= 4 steps practically `O(1)` per op)', '`O(M * sqrt N)`', '`O(M^2)`'], ans: 1, exp: 'Tightest possible amortized complexity.' }
          ]
        },
        {
          id: 'cp-meet-middle-sqrt',
          title: 'Meet-in-the-Middle (`N <= 40`) & Sqrt Decomposition',
          chapterTitle: 'Meet-in-the-Middle `2^(N/2)` & Mo’s Algorithm',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Splitting `N=40` Into Two `2^20` Halves', 'Binary Search Pair Merge', 'Block Size `sqrt(N)` Bucketing', 'Mo’s Query Ordering'],
          shortSummary: 'Beat `N = 40` subset-sum limits (`2^40 = 10^12` TLE -> `2 * 2^20 ≈ 2M` PASS!) using Meet-in-the-Middle, and grasp Sqrt Decomposition / Mo’s Algorithm offline intervals.',
          whyImportant: 'Seeing `N = 40` immediately confuses learners: `2^40` times out yet `10^9` values are too large for `dp[sum]`. Splitting `N/2` crushes it instantly!',
          realWorldUse: 'Cryptographic double-hash/DES key-space attacks and exact `N = 36` partition budgets.',
          explanation: [
            '**Meet-in-the-Middle**: divide `N <= 40` elements cleanly into Left (`20`) and Right (`20`) halves. Enumerate all `<= 2^20` (`~1M`) subset sums of Left and Right independently, sort Right, and Binary Search (or Two-Pointer) `target - leftSum` -> drops `O(2^40)` down to `O(2^20 * 20)`!',
            '**Sqrt Decomposition** chunks arrays into `B ≈ sqrt(N)` blocks for quick `O(sqrt N)` hybrid updates/queries, and **Mo’s Algorithm** sorts offline `[L, R]` range queries by `(floor(L / B), R)` so sliding `L/R` pointers move at most `O((N + Q) * sqrt(N))` total steps!'
          ],
          howItWorks: 'Enumerate half-subsets recursively (`<= 1M`), sort sums ascending, match complements with binary search; in Mo’s order flip R sort direction on odd blocks (`snake order`) to halve pointer motion!',
          syntax: 'N = 40 subset sums -> split [0..19] & [20..39] -> 2^20 each -> binary search complement!',
          keyRules: [
            'Spot `N = 30..44` with huge `10^9` element values as the #1 textbook trigger for **Meet-in-the-Middle**.',
            'Mo’s Algorithm works strictly offline WITHOUT point mutations (unless upgrading to 3D Mo with timestamps).',
            'Use serpentine (`odd block descending R`) ordering inside Mo’s comparator to cut pointer movement roughly in half.'
          ],
          commonMistakes: [
            'Attempting standard 1D `dp[target]` subset sum when `target = 10^9` and `N = 40` (OOM + TLE immediately!).'
          ],
          terminology: [
            { term: 'Meet-in-the-Middle', definition: 'Splitting `N`-element exponential search into two `N/2` halves merged via sorting/hashing (`2^N -> N * 2^(N/2)`).' },
            { term: 'Sqrt Decomposition', definition: 'Grouping an array into `sqrt(N)` buckets to handle arbitrary non-associative updates/queries in `O(sqrt N)`.' },
            { term: 'Mo’s Algorithm', definition: 'Offline interval sorting by `(L / block, R)` adjusting live `[curL, curR]` window pointers across queries in `O((N+Q) sqrt N)`.' }
          ],
          code: `function hasSubsetSumMitm(nums, target) {
  const genSums = arr => {
    let s = [0];
    for (const x of arr) {
      const next = [];
      for (const prev of s) next.push(prev, prev + x);
      s = next;
    }
    return s;
  };
  const mid = nums.length >> 1;
  const left = genSums(nums.slice(0, mid));
  const right = new Set(genSums(nums.slice(mid)));
  return left.some(x => right.has(target - x));
}
console.log(hasSubsetSumMitm([10, 20, 35, 42, 7, 15], 57), hasSubsetSumMitm([10, 20, 35], 12));`,
          expectedOutput: `true false`,
          lineByLine: [
            { line: 'return left.some(x => right.has(target - x));', explanation: 'Merges both half-power tables cleanly in `O(2^(N/2))` instead of `O(2^N)`!' }
          ],
          exercise: {
            title: 'Mo’s Block Serpentine Comparator',
            question: 'Write Mo’s query comparator `compareMo(a, b, blockSize = 3)`: sort primary by `blockA = Math.floor(a[0] / blockSize)`, tie-break odd blocks by `R` descending (`b[1] - a[1]`) and even blocks ascending (`a[1] - b[1]`).',
            requirements: ['Implement serpentine Mo block sorting cleanly'],
            starterCode: `function sortMoQueries(queries, blockSize = 3) {
  // Sort queries by (L / blockSize, alternating R direction)
}
console.log(JSON.stringify(sortMoQueries([[4, 8], [1, 9], [1, 3], [3, 10]], 3)));`,
            hint: 'Let `ba = Math.floor(a[0]/B), bb = Math.floor(b[0]/B)`; if `ba !== bb` return `ba - bb`; return `ba % 2 ? b[1] - a[1] : a[1] - b[1]`.',
            testCases: [
              { input: '', expectedOutput: '[[1,3],[1,9],[3,10],[4,8]]' }
            ],
            solutionCode: `function sortMoQueries(queries, blockSize = 3) {
  return [...queries].sort((a, b) => {
    const ba = Math.floor(a[0] / blockSize), bb = Math.floor(b[0] / blockSize);
    if (ba !== bb) return ba - bb;
    return ba % 2 === 1 ? b[1] - a[1] : a[1] - b[1];
  });
}
console.log(JSON.stringify(sortMoQueries([[4, 8], [1, 9], [1, 3], [3, 10]], 3)));`,
            solutionExplanation: 'Right pointer sweeps up on even blocks and smoothly back down on odd blocks minimizing wasted walks.'
          },
          mcqs: [
            { q: 'Input shows `N = 40` items each up to `10^9`, asking if ANY subset sums closest to `K = 10^10`. Best exact strategy:', opts: ['2D DP `dp[40][10^10]`', 'Meet-in-the-Middle: enumerate `2^20` sums on left + right (`~1M` each), sort right, binary-search `K - left`', 'Greedy largest first', 'BFS'], ans: 1, exp: 'Turns impossible `2^40 = 1T` into rapid ~1M operations.' },
            { q: 'Why does Mo’s Algorithm flip `R` sorting direction on odd vs even `L`-blocks?', opts: ['No change', 'Avoids snapping `R` all the way back from `N` to `0` at block boundaries, halving runtime ~2x', 'Avoids negative numbers', 'Fixes tie-breaks'], ans: 1, exp: 'Zigzag (Hilbert/serpentine) sweep minimizes total pointer shifts.' },
            { q: 'Condition forbidding standard Mo’s Algorithm directly without offline time augmentation:', opts: ['Negative values', 'Point/array values mutating live between `[L, R]` read queries', 'Duplicate array values', 'Odd `N`'], ans: 1, exp: 'Basic Mo requires a static array across offline interval windows.' },
            { q: 'Time complexity of `Sqrt Decomposition` with block size `sqrt(N)` per update and range query:', opts: ['`O(1)` update / `O(N)` query', '`O(1)` point update (or `O(sqrt N)` range) and `O(sqrt N)` query', '`O(log N)`', '`O(N^2)`'], ans: 1, exp: 'Scans at most two partial tail blocks plus `<= sqrt(N)` summary buckets.' },
            { q: 'How large is `2^(40 / 2)` (`2^20`)?', opts: ['~1,000', '~1,048,576 (~1 million — passes easily in <50ms!)', '~1 billion', '~65,536'], ans: 1, exp: 'Squaring down to square root unlocks crisp exact optimization.' }
          ]
        },
        {
          id: 'cp-geometry-cross-hull',
          title: 'Computational Geometry: Cross Products & Convex Hull',
          chapterTitle: 'Cross Product Orientation & Andrew’s Monotone Chain',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['2D Cross Product Signed Area', 'CCW vs CW Turn Detection', 'Avoid Slope Division Precision Bugs', 'Monotone Chain Convex Hull'],
          shortSummary: 'Avoid floating-point slope bugs completely using integer 2D cross products (`dx1*dy2 - dy1*dx2`) for orientation, segment intersections, and Andrew’s Convex Hull.',
          whyImportant: 'Dividing `(y2 - y1) / (x2 - x1)` introduces division-by-zero vertical lines AND `float64` rounding failures on collinear lattice points!',
          realWorldUse: 'Collision bounding hulls, polygon area calculation (Shoelace), and GPS geofencing.',
          explanation: [
            'Given vectors `AB = B - A` and `AC = C - A`, their integer 2D cross product **`cross(A, B, C) = (B.x - A.x)*(C.y - A.y) - (B.y - A.y)*(C.x - A.x)`** encodes exact geometry without ANY floats or divisions: `> 0` means strictly **Counter-Clockwise (left turn)**, `< 0` means **Clockwise (right turn)**, and `=== 0` means **collinear**!',
            '**Andrew’s Monotone Chain** sorts points by `(x, y)` ascending, sweeps forward building the lower hull (`cross <= 0` pops!), sweeps backward building upper hull (`cross <= 0` pops!), delivering the complete Convex Hull cleanly in `O(N log N)`.'
          ],
          howItWorks: 'Always keep point arithmetic strictly in integers (`BigInt` if coords reach `10^9` so `dx * dy ~ 10^18` stays exact!), sort points `(x, y)`, and build lower + upper monotone chains.',
          syntax: 'cross(O, A, B) = (A.x - O.x) * (B.y - O.y) - (A.y - O.y) * (B.x - O.x)\n> 0: CCW (Left) | < 0: CW (Right) | === 0: Collinear',
          keyRules: [
            'NEVER compute floating-point slopes `dy / dx` in competitive geometry — use pure integer cross products!',
            'If coordinates reach `10^9`, compute cross products in `int64` / `BigInt` (`10^9 * 10^9 = 10^18`).',
            'Use `<= 0` vs `< 0` deliberately in Convex Hull depending on whether collinear boundary edge points should be excluded (`<= 0`) or kept (`< 0`).'
          ],
          commonMistakes: [
            'Sorting points by polar angle `Math.atan2(y, x)` instead of `(x, y)` Andrew’s Monotone Chain — `atan2` suffers subtle floating-point collinear ties!'
          ],
          terminology: [
            { term: '2D Cross Product', definition: 'Signed determinant `(x1*y2 - y1*x2)` detecting left/right orientation and doubled triangle area purely with integers.' },
            { term: 'Andrew’s Monotone Chain', definition: 'Division-free `O(N log N)` Convex Hull sorting `(x, y)` lexicographically into lower and upper hulls.' },
            { term: 'Shoelace Formula', definition: 'Computing exact polygon doubled area via summed cross products `abs(sum(x_i * y_{i+1} - y_i * x_{i+1})) / 2`.' }
          ],
          code: `function cross(o, a, b) {
  return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
}
function convexHull(pts) {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const lower = [], upper = [];
  for (const pt of p) {
    while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], pt) <= 0) lower.pop();
    lower.push(pt);
  }
  for (let i = p.length - 1; i >= 0; i--) {
    const pt = p[i];
    while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], pt) <= 0) upper.pop();
    upper.push(pt);
  }
  lower.pop(); upper.pop();
  return [...lower, ...upper];
}
console.log(convexHull([[0, 0], [1, 1], [2, 0], [2, 2], [0, 2]]).length);`,
          expectedOutput: `4`,
          lineByLine: [
            { line: 'cross(lower[lower.length - 2], lower[lower.length - 1], pt) <= 0', explanation: 'Pops interior/clockwise dents (`[1, 1]`) until the lower boundary strictly bends counter-clockwise.' }
          ],
          exercise: {
            title: 'Exact Integer Shoelace Polygon Area',
            question: 'Compute exact polygon area of `[[0,0],[4,0],[4,3],[0,3]]` (`12`) via Shoelace Formula.',
            requirements: ['Sum cyclic `x_i * y_{i+1} - y_i * x_{i+1}` and divide `Math.abs(sum) / 2`'],
            starterCode: `function polygonArea(pts) {
  // Exact Shoelace formula
}
console.log(polygonArea([[0, 0], [4, 0], [4, 3], [0, 3]]));`,
            hint: 'Loop `i = 0..n-1`, pair `j = (i + 1) % n`, accumulate `pts[i][0]*pts[j][1] - pts[j][0]*pts[i][1]`.',
            testCases: [
              { input: '', expectedOutput: '12' }
            ],
            solutionCode: `function polygonArea(pts) {
  let area2 = 0, n = pts.length;
  for (let i = 0; i < n; i++) {
    const [x1, y1] = pts[i], [x2, y2] = pts[(i + 1) % n];
    area2 += x1 * y2 - x2 * y1;
  }
  return Math.abs(area2) / 2;
}
console.log(polygonArea([[0, 0], [4, 0], [4, 3], [0, 3]]));`,
            solutionExplanation: 'Integer sum avoids all radical lengths (`sqrt`) while yielding exact polygon area.'
          },
          mcqs: [
            { q: 'Why do competitive geometry solutions avoid `slope = (y2 - y1) / (x2 - x1)` and `Math.atan2`?', opts: ['Slower CPU', 'Division fails on vertical lines (`x2 === x1`) and floating-point precision errors break tight collinear tests', 'Cannot handle triangles', 'Syntax issue'], ans: 1, exp: 'Cross product `(x1*y2 - y1*x2)` stays 100% exact in integers!' },
            { q: 'Sign of `cross(O, A, B) > 0` indicates turn `O -> A -> B` bends:', opts: ['Clockwise (right)', 'Counter-Clockwise (left)', 'Collinear 180°', 'Backward'], ans: 1, exp: 'Right-hand rule positive determinant marks left/CCW turn.' },
            { q: 'Why does Andrew’s Monotone Chain win over classic Graham Scan in contests?', opts: ['O(N) complexity', 'Simple lexicographical `(x, y)` sort avoids floating polar-angle trig issues cleanly in ~15 lines', 'Handles 3D meshes', 'Skips sorting'], ans: 1, exp: 'Integer sort + cross-product pops yield zero precision bugs.' },
            { q: 'In Andrew’s Monotone Chain, changing `cross <= 0` to `cross < 0` on pops changes output by:', opts: ['Reversing polygon', 'Retaining collinear points lying flat along the hull boundary edges instead of popping them', 'Returning area 0', 'Infinite loop'], ans: 1, exp: 'Check problem wording cleanly ("strictly extreme corners vs all perimeter trees").' },
            { q: 'Why remove `lower.pop()` and `upper.pop()` before joining lower + upper chains?', opts: ['Delete bugs', 'Prevents duplicating the shared leftmost and rightmost hull endpoints twice!', 'Halves area', 'Sorts output'], ans: 1, exp: 'Both sweeps start/end at extremal endpoints once.' }
          ]
        },
        {
          id: 'cp-greedy-huffman-exchange',
          title: 'Greedy Exchange Proofs, Huffman Trees & Priority Queues',
          chapterTitle: 'Priority-Queue Greedy Constructions',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Huffman Two-Smallest Merge', 'Regret / Lazy-Deletion Greedy Heaps', 'Min-Cost Connect Ropes'],
          shortSummary: 'Use Min-Heaps to prove and implement optimal sequential merge greedy algorithms (`Connect Ropes`, `Huffman Coding`) and regret-based Priority Queues cleanly.',
          whyImportant: 'Repeatedly merging the two smallest remaining segments turns quadratic cost explosions (`N^2`) into crisp optimal `O(N log N)` trees.',
          realWorldUse: 'Optimal variable-length Huffman compression and minimal-cost merge scheduling.',
          explanation: [
            'Merging weighted segments sequentially adds deeper tree weights repeatedly! Always extracting the **two global smallest items** from a **Min-Heap** (`pop x, pop y, cost += x+y, push x+y`) minimizes total weighted depth (**Huffman / Connect Ropes**).',
            '**Regret Greedy (Ali Baba / Furthest Building)** commits greedily first using a heap recording past picks; whenever a budget runs dry later, **swap out the worst past expensive decision** in `O(log N)`!'
          ],
          howItWorks: 'Maintain a compact binary Min-Heap (or Max-Heap tracking regrets), merge strictly top-2 roots while `size > 1`, and verify small counterexamples first.',
          syntax: 'while (minHeap.size() > 1) { const merged = pop() + pop(); total += merged; push(merged); }',
          keyRules: [
            'Push `(x + y)` back INTO the Min-Heap after merging — do NOT just sort once and sum prefixes (`[3, 3, 4, 4]` proves sorting once fails when merged `6` exceeds untouched `4`!).',
            'Use a Max-Heap of past regrets when maximizing prefix steps within a tight resource budget.'
          ],
          commonMistakes: [
            'Sorting `[3, 3, 4, 4]` once statically instead of re-inserting `3+3=6` back into a Min-Heap (`6 > 4`, so next pair MUST be `4+4=8`, NOT `6+4=10`!).'
          ],
          terminology: [
            { term: 'Huffman Merge Principle', definition: 'Iteratively combining the two globally lightest nodes inside a Min-Heap to minimize weighted merge cost.' },
            { term: 'Regret Greedy Heap', definition: 'Swapping out the costliest past greedy step stored in a heap whenever current constraints run negative.' }
          ],
          code: `function minConnectRopes(ropes) {
  const arr = [...ropes];
  let cost = 0;
  while (arr.length > 1) {
    arr.sort((a, b) => a - b); // Model Min-Heap pop-2 cleanly
    const sum = arr.shift() + arr.shift();
    cost += sum;
    arr.push(sum);
  }
  return cost;
}
console.log(minConnectRopes([3, 3, 4, 4]), minConnectRopes([4, 3, 2, 6]));`,
          expectedOutput: `28 29`,
          lineByLine: [
            { line: 'const sum = arr.shift() + arr.shift(); cost += sum; arr.push(sum);', explanation: 'Merges `[3,3]->6`, leaving `[4,4,6]` so next cheapest step pairs `4+4=8` instead of `6+4`!' }
          ],
          exercise: {
            title: 'Furthest Building With Bricks & Ladders (Regret Heap)',
            question: 'Climb `heights = [4, 2, 7, 6, 9, 14, 12]` with `bricks = 5, ladders = 1`. Use bricks first saving jumps into max climbs; when `bricks < 0`, retroactively apply 1 ladder cleanly to the LARGEST past climb (`4` -> index).',
            requirements: ['Use regret-swap greedy restoring bricks from largest prior climb when exhausted'],
            starterCode: `function furthestBuilding(heights, bricks, ladders) {
  // Return furthest 0-based building index reachable
}
console.log(furthestBuilding([4, 2, 7, 6, 9, 14, 12], 5, 1));`,
            hint: 'For positive climb `d = h[i+1] - h[i]`: subtract `bricks -= d`, record `d`; if `bricks < 0` pop largest climb and add it back while spending `ladders--`; if `ladders < 0` return `i`.',
            testCases: [
              { input: '', expectedOutput: '4' }
            ],
            solutionCode: `function furthestBuilding(heights, bricks, ladders) {
  const climbs = [];
  for (let i = 0; i < heights.length - 1; i++) {
    const d = heights[i + 1] - heights[i];
    if (d <= 0) continue;
    climbs.push(d);
    bricks -= d;
    if (bricks < 0) {
      if (ladders === 0) return i;
      climbs.sort((a, b) => a - b);
      bricks += climbs.pop();
      ladders--;
    }
  }
  return heights.length - 1;
}
console.log(furthestBuilding([4, 2, 7, 6, 9, 14, 12], 5, 1));`,
            solutionExplanation: 'Retroactively assigns scarce ladders strictly to the tallest gaps encountered cleanly!'
          },
          mcqs: [
            { q: 'Why does connecting ropes `[3, 3, 4, 4]` fail if you sort `[3,3,4,4]` ONCE and pair linearly (`(3+3)=6 -> 6+4=10`)?', opts: ['Wrong sorting', 'Merged rope `6` becomes heavier than remaining `4` and `4`, so the optimal next merge is `4 + 4 = 8` via dynamic Min-Heap re-insertion!', 'Modulo error', 'Requires DP'], ans: 1, exp: 'Only a Min-Heap keeps picking true global minimums as combined items grow.' },
            { q: 'How does Regret Greedy solve `Furthest Building` cleanly where fixed "save ladders for >10 climbs" fails?', opts: ['Uses BFS', 'Spends bricks everywhere first and retroactively refunds the LARGEST prior climb using a Max-Heap whenever bricks go negative!', 'DP table', 'Tries all 2^N'], ans: 1, exp: 'Always replaces the single most expensive brick jump cleanly with 1 ladder.' },
            { q: 'Optimal time complexity merging `N` weighted nodes in Huffman Coding with an array-backed binary Min-Heap:', opts: ['O(N^2)', 'O(N log N)', 'O(N)', 'O(2^N)'], ans: 1, exp: '`N - 1` extractions and insertions at `O(log N)` each.' },
            { q: 'If rope list contains ONLY 1 single rope `[42]`, total minimum merge cost required is:', opts: ['42', '`0` (already 1 unified rope — zero joins needed!)', '1', '-1'], ans: 1, exp: 'Check `N <= 1` base case returning zero merge cost.' },
            { q: 'Why do weighted merge trees (Huffman) assign shortest bit codes to the most frequent symbols?', opts: ['Alphabetical rule', 'Pulling heavy frequent symbols close to the root minimizes total expected path length `sum(freq_i * depth_i)`', 'Fixed 8-bit bytes', 'Fast division'], ans: 1, exp: 'Light rare symbols sink deepest safely.' }
          ]
        },
        {
          id: 'cp-trie-xor-max',
          title: 'Binary XOR Trie & Maximum Pairwise XOR Queries',
          chapterTitle: 'Bitwise Trie for O(log MaxVal) Max-XOR',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['MSB-to-LSB 31-Bit Path', 'Choosing Opposite Bit `(bit ^ 1)`', 'Offline Max-XOR Bounded by Threshold'],
          shortSummary: 'Find the maximum XOR between any pair of numbers (`O(N * 30)` instead of `O(N^2)`) by navigating a 30-bit Binary Trie greedily from MSB down to LSB favoring opposite bits.',
          whyImportant: 'Pairwise XOR maximization (`max(a[i] ^ a[j])`) cannot sort cleanly for two pointers — a compact binary Trie unlocks `O(N log Max)` exact optimal bit matching!',
          realWorldUse: 'Fast longest-prefix subnet IP routing tries (`CIDR` tables) and competitive pairwise XOR queries.',
          explanation: [
            'To maximize `X ^ Y`, the highest bits matter most (`2^30 > 2^29 + ... + 2^0`)! Insert numbers bit-by-bit from **MSB (bit 30) down to LSB (bit 0)** into a 2-child Binary Trie (`0` / `1`).',
            'When querying `bestXor(x)`, walk MSB down to LSB checking whether the **opposite bit `(bit ^ 1)`** branch exists in the Trie! If yes, take it and add `(1 << b)` cleanly to the answer; otherwise fall cleanly to `bit`.'
          ],
          howItWorks: 'Build compact typed-array / nested binary `[left0, right1]` Trie over fixed `BITS = 30..0`, always querying MSB-first opposite branch.',
          syntax: 'const bit = (num >>> b) & 1;\n// Prefer child[bit ^ 1] cleanly to accumulate (1 << b) at MSB first!',
          keyRules: [
            'ALWAYS walk bits **MSB down to LSB** (`b = 30..0`) — LSB-first destroys bit precedence completely!',
            'To solve bounded `maxXor(x_i <= limit)` queries offline, sort BOTH array elements and queries ascending by `limit`, inserting `nums[i] <= limit` lazily into the Trie before querying!'
          ],
          commonMistakes: [
            'Inserting numbers from LSB (`bit 0`) upward instead of MSB (`bit 30`) downward.'
          ],
          terminology: [
            { term: 'Binary XOR Trie', definition: 'Prefix tree indexing integer binary representations MSB-to-LSB for greedy `O(log Max)` XOR maximization.' },
            { term: 'Greedy Bit Complement', definition: 'Choosing branch `bit ^ 1` when present to guarantee `1` in the highest surviving XOR position.' }
          ],
          code: `function findMaxXorPair(nums) {
  const root = [null, null];
  const insert = x => {
    let cur = root;
    for (let b = 20; b >= 0; b--) {
      const bit = (x >>> b) & 1;
      if (!cur[bit]) cur[bit] = [null, null];
      cur = cur[bit];
    }
  };
  const query = x => {
    let cur = root, best = 0;
    for (let b = 20; b >= 0; b--) {
      const bit = (x >>> b) & 1, want = bit ^ 1;
      if (cur[want]) { best |= (1 << b); cur = cur[want]; }
      else cur = cur[bit];
    }
    return best;
  };
  let ans = 0;
  insert(nums[0]);
  for (let i = 1; i < nums.length; i++) {
    ans = Math.max(ans, query(nums[i]));
    insert(nums[i]);
  }
  return ans;
}
console.log(findMaxXorPair([3, 10, 5, 25, 2, 8]));`,
          expectedOutput: `28`,
          lineByLine: [
            { line: 'if (cur[want]) { best |= (1 << b); cur = cur[want]; }', explanation: 'Takes opposite bit cleanly at highest bit `b` (`5 ^ 25 = 28`), guaranteeing maximal XOR.' }
          ],
          exercise: {
            title: 'Array Prefix XOR Pair Query',
            question: 'Verify `findMaxXorPair([14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70])` yields exact max XOR `127` (`36 ^ 91 = 127`).',
            requirements: ['Build MSB-to-LSB binary Trie returning `127` cleanly'],
            starterCode: `function solveMaxXor(nums) {
  // Implement 10-bit MSB binary Trie for nums <= 1023
}
console.log(solveMaxXor([14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]));`,
            hint: 'Loop `b = 10..0` using `root = [null, null]`, querying before inserting each `nums[i]`.',
            testCases: [
              { input: '', expectedOutput: '127' }
            ],
            solutionCode: `function solveMaxXor(nums) {
  const root = [null, null];
  const insert = x => {
    let c = root;
    for (let b = 10; b >= 0; b--) {
      const bit = (x >>> b) & 1;
      if (!c[bit]) c[bit] = [null, null];
      c = c[bit];
    }
  };
  const query = x => {
    let c = root, best = 0;
    for (let b = 10; b >= 0; b--) {
      const bit = (x >>> b) & 1, w = bit ^ 1;
      if (c[w]) { best |= (1 << b); c = c[w]; } else c = c[bit];
    }
    return best;
  };
  let ans = 0; insert(nums[0]);
  for (let i = 1; i < nums.length; i++) { ans = Math.max(ans, query(nums[i])); insert(nums[i]); }
  return ans;
}
console.log(solveMaxXor([14, 70, 53, 83, 49, 91, 36, 80, 92, 51, 66, 70]));`,
            solutionExplanation: 'Solves pairwise XOR maximization cleanly in linear `O(N * B)` time.'
          },
          mcqs: [
            { q: 'Why MUST a Binary XOR Trie traverse integers from **MSB (`bit 30`) DOWN to LSB (`bit 0`)**?', opts: ['No reason', 'Matching an opposite bit at `2^b` strictly outweighs EVERY lower bit sum `2^(b-1) + ... + 1` combined!', 'LSB ignores 0', 'Faster shifts'], ans: 1, exp: 'Bit weights dominate strictly top-down.' },
            { q: 'Time complexity of finding maximum pairwise `nums[i] ^ nums[j]` over `10^5` 32-bit integers via Binary Trie:', opts: ['`O(N^2)`', '`O(31 * N)` (linear ~3M ops!)', '`O(2^N)`', '`O(N^3)`'], ans: 1, exp: 'Fixed constant bit width makes queries linear per element.' },
            { q: 'How do you handle `queries = [x, maxAllowedVal]` asking maximum `x ^ nums[j]` strictly for `nums[j] <= maxAllowedVal`?', opts: ['Rebuild entire Trie per query', 'Sort BOTH `nums` AND `queries` ascending by limit, inserting `nums <= limit` once incrementally before each query!', 'Hash values', 'Subtract mean'], ans: 1, exp: 'Offline sorted lazy insertion handles `10^5` bounded queries cleanly in one sweep.' },
            { q: 'Maximum subarray XOR (`max XOR of any contiguous nums[l..r]`) reduces straight back to Pairwise XOR via:', opts: ['Bubble Sort', 'Prefix XOR array (`P[r] ^ P[l-1]`), searching best pair inside `P[]` using exact Binary Trie!', 'Two pointers', 'KMP'], ans: 1, exp: 'Exact XOR self-inversion converts subarray problems into two-number prefix XOR pairs!' },
            { q: 'In JavaScript, why avoid `1 << 31` when testing MSB of unsigned 31-bit values?', opts: ['Too slow', 'Signed 32-bit `(1 << 31)` becomes `-2147483648` negative; use `>>>` or cap `b = 30` for non-negative `<= 2^30`', 'JSON breaks', 'BigInt fails'], ans: 1, exp: 'Bitwise shifts operate on signed 32-bit ints in JS.' }
          ]
        },
        {
          id: 'cp-dp-convex-monotonic',
          title: 'DP Optimizations: Knuth / Sliding Deque & Convex Hull Trick',
          chapterTitle: 'Monotonic Queue DP & Linear Convex Hull Trick',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Recognizing `dp[i] = min(dp[j] + c(j, i))`', 'Bounded Window Monotonic Deque DP', 'Linear Lines Envelope (`mx + b`)', 'Reducing `O(N^2)` -> `O(N)`'],
          shortSummary: 'Spot when `O(N^2)` quadratic DP loops collapse cleanly into `O(N)` using Bounded Monotonic Deques or Convex Hull line-envelope intersections (`y = m*x + b`).',
          whyImportant: 'Division II/I hard contests regularly give `N = 10^5` where naive `O(N^2)` transition `dp[i] = min_j(dp[j] + cost(j, i))` times out unless accelerated by Monotonic Deques or Convex Hull Trick!',
          realWorldUse: 'Optimal text wrapping, batch factory scheduling, and piecewise quadratic cost optimization.',
          explanation: [
            '**Sliding-Window Monotonic Deque DP**: when `dp[i] = min_{j in [i-K .. i-1]} (dp[j]) + cost[i]`, simply maintain a Monotonic Increasing Deque holding best `j` candidates inside `[i-K .. i-1]` -> cuts `O(N * K)` straight down to **`O(N)`**!',
            '**Convex Hull Trick (CHT)**: when DP takes linear form **`dp[i] = min_j (m_j * x_i + c_j) + const_i`** with monotonic slopes `m_j` (from splitting `(sum_i - sum_j)^2`), older inferior lines sit strictly above the lower convex envelope — pop useless intermediate lines with integer cross-check (`bad(L1, L2, L3)`) in `O(N)`!'
          ],
          howItWorks: 'Keep monotonic deque of indices `[i-K .. i-1]` for sliding DP; for CHT maintain deque of lines `(m, b)` testing intersection `x(L1, L3) <= x(L1, L2)` in integer multiplications cleanly to drop obscured middle lines.',
          syntax: 'Window DP: dp[i] = min_{j in [i-k..i-1]} dp[j] + w[i]  ->  O(N) Monotonic Deque\nCHT Lower Hull Bad Line(L1, L2, L3): (L3.b - L1.b)/(L1.m - L3.m) <= (L2.b - L1.b)/(L1.m - L2.m)',
          keyRules: [
            'Check whether DP cost decomposes into linear `m_j * x_i + c_j` BEFORE writing `O(N^2)` loops at `N = 10^5`.',
            'Cross-multiply line intersection comparisons in `BigInt` (`(b3 - b1)*(m1 - m2) <= (b2 - b1)*(m1 - m3)`) to avoid floating-point slope errors cleanly!',
            'Remember Li Chao Segment Tree handles arbitrary non-monotonic query slopes cleanly in `O(log Range)` when slopes aren’t sorted!'
          ],
          commonMistakes: [
            'Dividing float slopes `(b2 - b1) / (m1 - m2)` in CHT instead of integer cross-multiplication — breaking equal-slope boundaries!'
          ],
          terminology: [
            { term: 'Convex Hull Trick (CHT)', definition: 'Maintaining only lines forming the optimal upper/lower envelope for linear `m_j * x_i + b_j` DP transitions in `O(N)`.' },
            { term: 'Monotonic Window DP', definition: 'Dropping bounded-window `O(N * K)` DP down to `O(N)` using a sliding monotonic deque of optimal candidate `j`.' }
          ],
          code: `function minJumpCostBounded(costs, k) {
  const n = costs.length, dp = new Array(n).fill(0), dq = [0];
  dp[0] = costs[0];
  for (let i = 1; i < n; i++) {
    if (dq[0] < i - k) dq.shift();
    dp[i] = dp[dq[0]] + costs[i];
    while (dq.length && dp[dq[dq.length - 1]] >= dp[i]) dq.pop();
    dq.push(i);
  }
  return dp[n - 1];
}
console.log(minJumpCostBounded([1, 10, 2, 10, 3], 2));`,
          expectedOutput: `6`,
          lineByLine: [
            { line: 'dp[i] = dp[dq[0]] + costs[i];', explanation: 'Picks the cheapest reachable predecessor inside `[i - k .. i - 1]` in `O(1)` directly off deque front!' }
          ],
          exercise: {
            title: 'Monotonic Line Envelope Evaluator',
            question: 'Evaluate minimum `y = m * x + b` across convex lower hull lines `[{ m: -1, b: 10 }, { m: -3, b: 20 }]` advancing query pointer monotonically (`x = 2, 6, 8 -> "8,2,-4"`).',
            requirements: ['Advance front pointer cleanly while next line yields `<=` current at `x`'],
            starterCode: `function queryEnvelope(lines, xs) {
  // Advance line pointer p while lines[p+1] gives <= y at x
}
console.log(queryEnvelope([{ m: -1, b: 10 }, { m: -3, b: 20 }], [2, 6, 8]).join(','));`,
            hint: 'Keep `let p = 0`; while `p + 1 < lines.length && evalL(lines[p+1], x) <= evalL(lines[p], x)` increment `p++`.',
            testCases: [
              { input: '', expectedOutput: '8,2,-4' }
            ],
            solutionCode: `function queryEnvelope(lines, xs) {
  const evalL = (l, x) => l.m * x + l.b;
  let p = 0;
  return xs.map(x => {
    while (p + 1 < lines.length && evalL(lines[p + 1], x) <= evalL(lines[p], x)) p++;
    return evalL(lines[p], x);
  });
}
console.log(queryEnvelope([{ m: -1, b: 10 }, { m: -3, b: 20 }], [2, 6, 8]).join(','));`,
            solutionExplanation: 'Two-pointer traversal queries monotonic `x` values across the convex envelope in `O(1)` amortized per step.'
          },
          mcqs: [
            { q: 'When does Monotonic Deque accelerate `dp[i] = min_{j in [i-K..i-1]} dp[j] + cost[i]` cleanly from `O(N * K)` to `O(N)`?', opts: ['Never', 'Because `cost[i]` does NOT depend on `j`, leaving a pure static sliding-window minimum over `dp[j]`!', 'Requires sorting', 'Uses floats'], ans: 1, exp: 'Separable transitions turn inner minimization loops into sliding deque peeks.' },
            { q: 'What structural shape triggers Convex Hull Trick (`CHT`) on `O(N^2)` DP?', opts: ['Exponential strings', 'Transition rearranges cleanly into `min_j (m_j * x_i + b_j)` linear lines in `x_i` with monotonic slopes/queries', 'Unweighted grid BFS', 'Bitwise parity'], ans: 1, exp: 'Commonly arises expanding `(prefix[i] - prefix[j])^2` into `2 * prefix[i] * (-prefix[j]) + dp[j] + prefix[j]^2`!' },
            { q: 'Why cross-multiply CHT intersection inequality instead of dividing floats `(b3-b1)/(m1-m3)`?', opts: ['Faster output', 'Avoids division-by-zero on equal slopes and avoids IEEE-754 floating-point precision flips cleanly!', 'Shorter variables', 'Works on strings'], ans: 1, exp: 'Exact integer / BigInt cross-products stay 100% deterministic.' },
            { q: 'If new line slopes AND query `x` values arrive in ARBITRARY non-sorted order, upgrade classic monotonic CHT to:', opts: ['Bubble Sort', 'Li Chao Segment Tree storing dominating line per x-interval midpoint (`O(log Range)`)', 'Trie', 'Floyd cycle'], ans: 1, exp: 'Li Chao tree handles non-monotonic lines in ~20 clean lines.' },
            { q: 'Inside `minJumpCostBounded`, why pop from the BACK while `dp[dq[last]] >= dp[i]`?', opts: ['Delete zeros', 'Any older left index `j < i` with WORSE (`>=`) cost drops permanently obsolete because newer `i` stays valid farther right too!', 'Sorts weights', 'Handles negatives'], ans: 1, exp: 'Both cheaper AND expiring later strictly dominates earlier costlier states.' }
          ]
        },
        {
          id: 'cp-string-z-aho',
          title: 'Z-Algorithm Pattern Matching & Manacher Palindromes',
          chapterTitle: 'Z-Boxes & O(N) Longest Palindromic Substrings',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Z-Array Prefix Match Lengths', 'Concatenated `pat + "$" + text`', 'Manacher Odd/Even Parity `#` Padding', 'Mirror Center Bounds `[L, R]`'],
          shortSummary: 'Compute Longest Common Prefix of every suffix cleanly via Z-Algorithm (`z[i]`) and locate ALL longest palindromic substrings in strictly linear `O(N)` using Manacher’s Algorithm.',
          whyImportant: 'Center-expansion checks take `O(N^2)` on `"aaaaaa..."`, whereas Manacher’s Z-box symmetry finds every palindrome radius in `O(N)`!',
          realWorldUse: 'Fast DNA tandem-repeat analysis and instant longest palindrome scanning on 500k-char inputs.',
          explanation: [
            '**Z-Algorithm**: `z[i]` gives the length of the longest substring starting at `i` matching a prefix of `s`. Maintaining the rightmost matched Z-box `[l, r]`, copy known mirror `z[i - l]` bounded to `r - i + 1` before extending `r` monotonically -> **`O(N)`**!',
            '**Manacher’s Algorithm** applies identical `[l, r]` mirror symmetry to palindromes! Inserting sentinels (`"aba" -> "^#a#b#a#$"`) unifies BOTH odd (`"aba"`) and even (`"abba"`) palindromes cleanly into uniform odd-centered radius expansions `p[i]`!'
          ],
          howItWorks: 'Insert `"#"` between chars + unique boundary caps `^` and `$` (no bounds checks needed!), copy mirror `p[2*c - i]` capped at `r - i`, expand outward, and extract `max(p[i])`!',
          syntax: 'Z-Box match: if (i <= r) z[i] = min(r - i + 1, z[i - l]);\nManacher Pad: "abba" -> "^#a#b#b#a#$" (radius at "#" gives exact even palindrome length!)',
          keyRules: [
            'Manacher `^#a#b#a#$` pads different outer start `^` and end `$` sentinels so expansion stops automatically without bounds `if` checks!',
            'With `"#"` padding, the true palindrome length centered at index `i` equals cleanly **`p[i]`** (`radius` minus sentinel)!',
            'Z-Algorithm solves `pattern` match cleanly by running once on `pat + "#" + text` using a separator guaranteed absent from alphabet.'
          ],
          commonMistakes: [
            'Using identical `"#"` or missing end caps `^` vs `$` in Manacher, causing out-of-bounds reads past array edges!'
          ],
          terminology: [
            { term: 'Z-Array (`z[i]`)', definition: 'Array recording Longest Common Prefix length between full string `s` and suffix `s[i..]` in `O(N)` total time.' },
            { term: 'Manacher Sentinel Padding', definition: 'Wrapping `^#c1#c2#...#$` so even and odd length palindromes share unified odd symmetry without boundary conditionals.' }
          ],
          code: `function zArray(s) {
  const n = s.length, z = new Array(n).fill(0);
  for (let i = 1, l = 0, r = 0; i < n; i++) {
    if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);
    while (i + z[i] < n && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] - 1 > r) { l = i; r = i + z[i] - 1; }
  }
  return z;
}
console.log(zArray('abacaba').join(','));`,
          expectedOutput: `0,0,1,0,3,0,1`,
          lineByLine: [
            { line: 'if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);', explanation: 'Copies already-proven prefix match length cleanly from index `i - l` inside active Z-box `[l, r]`.' }
          ],
          exercise: {
            title: 'Manacher Longest Palindrome Length (O(N))',
            question: 'Implement Manacher’s sentinel-padded algorithm returning longest palindromic substring length cleanly for `"cbbd"` (`2`) and `"babad"` (`3`).',
            requirements: ['Pad `^#...#$` and track `[center, right]` symmetry in strictly `O(N)`'],
            starterCode: `function longestPalLen(s) {
  // O(N) Manacher returning max palindrome length
}
console.log(longestPalLen('cbbd'), longestPalLen('babad'));`,
            hint: 'Transform `t = "^#" + s.split("").join("#") + "#$"`; keep `p = Array(t.length).fill(0)`, `c = 0, r = 0`, `mirror = 2*c - i`.',
            testCases: [
              { input: '', expectedOutput: '2 3' }
            ],
            solutionCode: `function longestPalLen(s) {
  if (!s.length) return 0;
  const t = '^#' + s.split('').join('#') + '#$';
  const p = new Array(t.length).fill(0);
  let c = 0, r = 0, best = 0;
  for (let i = 1; i < t.length - 1; i++) {
    if (i < r) p[i] = Math.min(r - i, p[2 * c - i]);
    while (t[i + 1 + p[i]] === t[i - 1 - p[i]]) p[i]++;
    if (i + p[i] > r) { c = i; r = i + p[i]; }
    if (p[i] > best) best = p[i];
  }
  return best;
}
console.log(longestPalLen('cbbd'), longestPalLen('babad'));`,
            solutionExplanation: 'Sentinels unify odd/even centers cleanly achieving strict linear `O(N)` runtime even on `"aaaaaa"`.'
          },
          mcqs: [
            { q: 'Why insert `"#"` between characters AND wrap unique boundary caps `^` & `$` in Manacher’s Algorithm?', opts: ['Compresses ASCII', 'Unifies even (`"bb" -> "#b#b#"`) and odd palindromes onto single odd centers while guaranteeing bounds never overflow `while` matches!', 'Fixes UTF-8', 'Replaces arrays'], ans: 1, exp: 'Every palindrome becomes centered cleanly at one index without edge conditionals.' },
            { q: 'In Manacher’s transformed string `t = "^#b#a#b#$"`, what is `p[i]` equal to geometrically?', opts: ['Twice length', 'Exact original substring palindrome length (`"bab"` -> `p[4] = 3`)!', 'Half length', 'Number of vowels'], ans: 1, exp: 'Symmetric `#` interleaving cancels half-stride scaling directly.' },
            { q: 'Time complexity of `longestPalLen("a".repeat(100000))` using Manacher vs Naive Expand-Around-Center:', opts: ['Both O(N^2)', 'Manacher runs strictly `O(N)` (~200k ops) whereas Expand-Around-Center hits worst-case `O(N^2)` (`10^10` ops!)', 'Manacher runs O(N log N)', 'Both O(N)'], ans: 1, exp: '`r` strictly advances monotonically across all iterations (`<= 2N`).' },
            { q: 'How do you use Z-Algorithm in 3 lines to locate every occurrence of pattern `P` inside `T`?', opts: ['Reverse `T`', 'Compute `zArray(P + "$" + T)` (using `"$"` absent from alphabet) and collect indices where `z[i] === P.length`', 'Sort `T`', 'Hash halves'], ans: 1, exp: 'Matches starting past separator cannot exceed `P.length`.' },
            { q: 'Inside Z-Algorithm `if (i <= r) z[i] = Math.min(r - i + 1, z[i - l]);`, why cap at `r - i + 1`?', opts: ['Prevent negative index', 'Nothing past index `r` has been inspected against string start yet — we cannot safely assume matches outside `[l, r]` without checking!', 'Faster modulo', 'Even lengths'], ans: 1, exp: 'Any match past `r` triggers explicit `while` comparisons extending `r` rightward.' }
          ]
        }
      ]
    },
    {
      id: 'cp-m5-projects-interview',
      title: 'Module 5: Contest Toolkits, Template Synthesis & Hard Interviews',
      description: 'Assemble reusable contest libraries (ModComb + DSU + Sparse Table + KMP) and pass competitive coding & algorithmic depth interviews.',
      topics: [
        {
          id: 'cp-proj-modcomb-sieve',
          title: 'Project: Contest Math & Combinatorics Toolkit',
          chapterTitle: 'Capstone: Fast SPF Sieve + ModInt nCr Kit',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Combined SPF + Prime Factor Counter', 'O(1) Mod Combinatorics', 'Zero-Overflow BigInt Helpers'],
          shortSummary: 'Combine an `O(N log log N)` Smallest Prime Factor sieve with an `O(1)` Fermat `nCr % 10^9+7` toolkit to solve number-theory contest problems cleanly.',
          whyImportant: 'Clean battle-tested math templates save 15+ minutes per contest round without modulo overflow or Fermat errors.',
          realWorldUse: 'Solving prime-factor combinatorics and lattice counting problems cleanly.',
          explanation: [
            'Combining SPF factorization (`x -> { prime: count }`) with Fermat modular combinations computes classic Olympiad formulas like multiplicative divisor counts or distributed prime baskets in microseconds.',
            'Wrapping modular arithmetic cleanly with `BigInt` protects 32-bit/53-bit overflow traps permanently.'
          ],
          howItWorks: 'Prebuild `spf[0..MAXN]` and `fact/invFact[0..MAXN]`; factor input into prime exponents `(p_i, e_i)` and distribute cleanly via Stars-and-Bars `nCr(e + k - 1, k - 1)`.',
          syntax: 'Ways to multiply k numbers giving X = prod C(exp_i + k - 1, k - 1) mod P',
          keyRules: [
            'Test edge inputs (`X = 1`, primes, large powers) cleanly on every contest math template.',
            'Multiply modular combinations strictly inside `BigInt` (`% 1000000007n`).'
          ],
          commonMistakes: [
            'Mixing regular `Number` floats with `BigInt` literals without converting cleanly via `BigInt(...)`.'
          ],
          terminology: [
            { term: 'Multiplicative Prime Distribution', definition: 'Splitting ways to factor `X` into `k` ordered factors independently per prime exponent via Stars and Bars.' }
          ],
          code: `const MOD = 1000000007n;
function countOrderedFactorizations(x, k) {
  let rem = x, ways = 1n;
  const comb = (n, r) => {
    let num = 1n, den = 1n;
    for (let i = 0; i < r; i++) { num = (num * BigInt(n - i)) % MOD; den = (den * BigInt(i + 1)) % MOD; }
    let inv = 1n, e = MOD - 2n, b = den;
    while (e > 0n) { if (e & 1n) inv = (inv * b) % MOD; b = (b * b) % MOD; e >>= 1n; }
    return (num * inv) % MOD;
  };
  for (let p = 2; p * p <= rem; p++) {
    if (rem % p === 0) {
      let cnt = 0;
      while (rem % p === 0) { cnt++; rem /= p; }
      ways = (ways * comb(cnt + k - 1, k - 1)) % MOD;
    }
  }
  if (rem > 1) ways = (ways * comb(1 + k - 1, k - 1)) % MOD;
  return ways.toString();
}
console.log(countOrderedFactorizations(12, 2), countOrderedFactorizations(6, 3));`,
          expectedOutput: `6 9`,
          lineByLine: [
            { line: 'ways = (ways * comb(cnt + k - 1, k - 1)) % MOD;', explanation: 'Distributes identical copies of prime `p` (`12 = 2^2 * 3^1`) cleanly across `k=2` slots (`C(3,1)*C(2,1) = 6`).' }
          ],
          exercise: {
            title: 'Verify Divisor Count Identity',
            question: 'Compute total distinct positive divisors of `N = 360` (`prod(exp_i + 1) -> (3+1)*(2+1)*(1+1) = 24`) via trial division exponents.',
            requirements: ['Extract prime exponents and multiply `(cnt + 1)` cleanly'],
            starterCode: `function countDivisors(n) {
  // Factor p <= sqrt(n) multiplying (exponent + 1)
}
console.log(countDivisors(360), countDivisors(17));`,
            hint: 'Loop `p*p <= n`; while `n % p === 0` count exponents, multiply `ans *= cnt + 1`; if `n > 1` multiply `* 2`.',
            testCases: [
              { input: '', expectedOutput: '24 2' }
            ],
            solutionCode: `function countDivisors(n) {
  let ans = 1, rem = n;
  for (let p = 2; p * p <= rem; p++) {
    if (rem % p === 0) {
      let c = 0;
      while (rem % p === 0) { c++; rem /= p; }
      ans *= c + 1;
    }
  }
  if (rem > 1) ans *= 2;
  return ans;
}
console.log(countDivisors(360), countDivisors(17));`,
            solutionExplanation: 'Standard divisor counting identity `O(sqrt N)` per integer.'
          },
          mcqs: [
            { q: 'For `12 = 2^2 * 3^1`, how many positive divisors exist (`prod(e_i + 1)`)?', opts: ['4', '6 (`(2+1)*(1+1)`)', '12', '3'], ans: 1, exp: '`1, 2, 3, 4, 6, 12`.' },
            { q: 'Why include `if (rem > 1)` after the `p * p <= rem` prime trial division loop?', opts: ['Loops extra', 'Any prime factor larger than `sqrt(N)` (`like 17` or `rem` left after stripping `2`s from `14 -> 7`) remains unfactored inside `rem`!', 'Checks even', 'Fixes float64'], ans: 1, exp: 'Forgetting `rem > 1` misses every large trailing prime factor cleanly!' },
            { q: 'How many ways can prime power `2^4` split across `3` ordered multiplicative slots (`a * b * c = 16`)?', opts: ['`4`', '`C(4 + 3 - 1, 3 - 1) = C(6, 2) = 15`', '`3^4`', '`12`'], ans: 1, exp: 'Each exponent partitions cleanly by Stars and Bars.' },
            { q: 'In JavaScript, what throws a `TypeError` immediately?', opts: ['Using `% 1000000007n`', 'Mixing `BigInt(5) + 3` without converting `3n` to BigInt', 'Left bit shifts', 'Modulo subtraction'], ans: 1, exp: 'Strict JS BigInt prohibits mixed Number/BigInt arithmetic.' },
            { q: 'Why check `k - 1` or `cnt` carefully in `comb(cnt + k - 1, Math.min(cnt, k - 1))`?', opts: ['Saves big iterations when `k = 10^5` and `cnt = 2` (`min = 2` instead of `99,999` loops!)', 'Changes mod', 'Adds zeros', 'Removes primes'], ans: 0, exp: '`C(n, r) === C(n, n - r)` cuts uncached inline factorials down to tiny `< 30` steps!' }
          ]
        },
        {
          id: 'cp-proj-range-lca-suite',
          title: 'Project: Subtree Euler-Tour Fenwick Engine',
          chapterTitle: 'Capstone: Euler Tour + Fenwick Tree Engine',
          difficulty: 'Intermediate',
          estimatedMinutes: 23,
          subtopics: ['Tree Flattening (`tin/tout`)', 'Live Node Value Updates', 'Subtree Sum Queries in O(log N)'],
          shortSummary: 'Build a complete `O(log N)` dynamic Subtree Query Engine pairing DFS Euler Tour flattening with a Fenwick Binary Indexed Tree.',
          whyImportant: 'Combines two core contest structures cleanly to solve live dynamic tree updates + subtree sums in optimal complexity.',
          realWorldUse: 'Real-time hierarchical org metrics and nested category budget counters.',
          explanation: [
            'Flatten tree vertices via DFS `tin[u] / tout[u]`, initialize the BIT over flat order `tin[u]`, then convert `updateNode(u, delta)` -> `bit.add(tin[u], delta)` and `subtreeSum(u)` -> `bit.range(tin[u], tout[u])`!',
            'Handles hundreds of thousands of dynamic updates and subtree queries effortlessly inside sub-second contest limits.'
          ],
          howItWorks: 'Run 1 iterative/recursive DFS populating `tin` and `tout`, seed BIT from initial node weights, and delegate point updates and inclusive `[tin, tout]` queries straight to BIT.',
          syntax: 'updateNode(u, delta) -> bit.add(tin[u], delta)\nsubtreeSum(u) -> bit.prefix(tout[u] + 1) - bit.prefix(tin[u])',
          keyRules: [
            'Map both BIT insertions AND queries strictly through `tin[u]` (`NOT` raw vertex index `u`!).',
            'Keep consistent 0-based `tin`/`tout` vs 1-based Fenwick offset (`+1`).'
          ],
          commonMistakes: [
            'Passing original vertex ID `u` directly into `bit.add(u, delta)` instead of `bit.add(tin[u], delta)`!'
          ],
          terminology: [
            { term: 'Flattened Subtree Query', definition: 'Delegating dynamic `subtreeSum(u)` directly onto `[tin[u], tout[u]]` in a 1D BIT/Segment Tree.' }
          ],
          code: `function createSubtreeEngine(n, edges, weights) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const tin = new Array(n), tout = new Array(n), bit = new Array(n + 1).fill(0);
  let timer = 0;
  const dfs = (u, p) => {
    tin[u] = timer++;
    for (const v of adj[u]) if (v !== p) dfs(v, u);
    tout[u] = timer - 1;
  };
  dfs(0, -1);
  const add = (i, d) => { for (i++; i <= n; i += i & -i) bit[i] += d; };
  const pref = i => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
  for (let u = 0; u < n; u++) add(tin[u], weights[u]);
  return {
    updateDelta: (u, d) => add(tin[u], d),
    subtreeSum: u => pref(tout[u] + 1) - pref(tin[u])
  };
}
const eng = createSubtreeEngine(5, [[0, 1], [0, 2], [1, 3], [1, 4]], [10, 5, 20, 3, 7]);
console.log('Before:', eng.subtreeSum(1));
eng.updateDelta(3, 10);
console.log('After +10 on node 3:', eng.subtreeSum(1), 'Root:', eng.subtreeSum(0));`,
          expectedOutput: `Before: 15
After +10 on node 3: 25 Root: 55`,
          lineByLine: [
            { line: 'for (let u = 0; u < n; u++) add(tin[u], weights[u]);', explanation: 'Places node weights strictly at their flattened DFS entry offset `tin[u]`, not raw `u`.' },
            { line: 'subtreeSum: u => pref(tout[u] + 1) - pref(tin[u])', explanation: 'Sums entire `[tin[u]..tout[u]]` subtree dynamically in `O(log N)` after live updates!' }
          ],
          exercise: {
            title: 'Verify Non-Leaf Subtree Update Isolation',
            question: 'Verify calling `eng.updateDelta(2, 5)` on sibling branch `2` (`subtreeSum(2)` becomes `25`) leaves `eng.subtreeSum(1)` unchanged (`15`).',
            requirements: ['Confirm contiguous range intervals stay strictly disjoint across sibling branches'],
            starterCode: `function verifyDisjointBranches() {
  // Build tree [0->1, 0->2, 1->3, 1->4] weights [10,5,20,3,7], add +5 to node 2, check subtrees 1 & 2
}
console.log(verifyDisjointBranches());`,
            hint: 'Reuse Euler Tour + BIT helpers and return `${sum1},${sum2}`.',
            testCases: [
              { input: '', expectedOutput: '15,25' }
            ],
            solutionCode: `function verifyDisjointBranches() {
  const n = 5, edges = [[0, 1], [0, 2], [1, 3], [1, 4]], w = [10, 5, 20, 3, 7];
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const tin = new Array(n), tout = new Array(n), bit = new Array(n + 1).fill(0);
  let t = 0;
  const dfs = (u, p) => { tin[u] = t++; for (const v of adj[u]) if (v !== p) dfs(v, u); tout[u] = t - 1; };
  dfs(0, -1);
  const add = (i, d) => { for (i++; i <= n; i += i & -i) bit[i] += d; };
  const pref = i => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
  for (let u = 0; u < n; u++) add(tin[u], w[u]);
  add(tin[2], 5);
  return \`\${pref(tout[1] + 1) - pref(tin[1])},\${pref(tout[2] + 1) - pref(tin[2])}\`;
}
console.log(verifyDisjointBranches());`,
            solutionExplanation: 'Sibling subtrees occupy strictly non-overlapping `[tin, tout]` flat spans.'
          },
          mcqs: [
            { q: 'Why MUST `add` and `range` pass `tin[u]` instead of original node index `u` into the Fenwick Tree?', opts: ['Saves RAM', 'Only `tin[u]` places descendants strictly contiguously inside `[tin[u]..tout[u]]`!', 'Stops overflow', 'Faster sort'], ans: 1, exp: 'Arbitrary node IDs scatter across indices; DFS discovery order groups subtrees linearly.' },
            { q: 'Adding `+10` to leaf node `3` increases which subtree sums automatically on next `O(log N)` query?', opts: ['Only node 3', 'Every ancestor of `3` (`node 3`, `node 1`, and `root 0`) because `tin[3]` lies inside all their `[tin, tout]` intervals!', 'Sibling node 2', 'None'], ans: 1, exp: 'Nested Euler intervals propagate updates automatically to all ancestors.' },
            { q: 'How can you extend Euler Tour + BIT to also handle `pathSum(root, v)` with subtree updates?', opts: ['Requires O(N)', 'Add `+d` at `tin[u]` and `-d` at `tout[u] + 1` on a Difference BIT, then query prefix at `tin[v]`!', 'Use BFS', 'Sort vertices'], ans: 1, exp: 'Classic duality maps subtree additions <-> root-to-node prefix queries cleanly.' },
            { q: 'Worst-case time per live update + subtree query on `N = 2 * 10^5` vertices:', opts: ['O(N)', 'O(log N)', 'O(sqrt N)', 'O(N log N)'], ans: 1, exp: 'Both BIT updates and prefix differences execute strictly in `<= 2 * 18` bit jumps.' },
            { q: 'When nodes exceed `10^4` depth along a long straight path in recursion-limited languages, build `tin/tout` via:', opts: ['Larger arrays', 'An explicit iterative DFS stack tracking entry vs exit states cleanly', 'BFS', 'Hash map'], ans: 1, exp: 'Iterative Euler DFS never hits OS/JS call-stack overflow limits.' }
          ]
        },
        {
          id: 'cp-interview-contest-strategy',
          title: 'Competitive Coding Strategy, Stress Testing & Precision Traps',
          chapterTitle: 'Stress Testing, Fast I/O & Common WA/TLE Traps',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Differential Brute-vs-Optimal Stress Harness', 'Precision / Epsilon & Overflow Traps', 'Anti-Hash Collision Checklist', 'Time Allocation Across Problems'],
          shortSummary: 'Eliminate invisible wrong-answer submissions systematically using tiny random Brute-vs-Optimal differential stress testers and overflow checklists.',
          whyImportant: 'Spending 3 minutes writing a small randomized brute-vs-fast differential harness finds obscure boundary bugs on `N = 5` inputs reliably before losing contest penalties.',
          realWorldUse: 'Property-based differential fuzzing in compiler, database, and trading system algorithms.',
          explanation: [
            'When a complex optimal solution (`Segment Tree`, `DP`, `Greedy`) gives Wrong Answer on hidden sample 14, don’t stare blindly for 20 minutes! Write a 10-line simple guaranteed brute-force solver alongside random tiny inputs (`N = 1..8`) and compare `brute(tc) === opt(tc)` 10,000 times (`Stress Testing`) — the smallest failing `N=4` case instantly exposes your bug!',
            'Check standard silent bug list before submitting: `int32` overflow (`10^5 * 10^5`), floating `Math.floor` vs `Math.trunc` on negatives, unshuffled JS `arr.sort()` string comparison without `(a, b) => a - b`, and recursion depth limits.'
          ],
          howItWorks: 'Generate reproducible small random arrays/graphs cleanly (`N <= 7`), assert `brute === fast`, shrink failing case, fix root invariant, and re-verify cleanly.',
          syntax: '// Differential Stress Loop:\nfor (t = 0; t < 5000; t++) { const tc = randSmall(); assert(brute(tc) === fast(tc)); }',
          keyRules: [
            'NEVER trust default JavaScript `Array.sort()` on numbers — ALWAYS pass `(a, b) => a - b`!',
            'Differential stress testing against a 5-line brute solver on tiny `N <= 7` inputs beats manual staring every time.',
            'Remember bitwise `x >> 1` floors toward `-Infinity` (`-1 >> 1 === -1`), whereas `Math.trunc(x / 2)` truncates toward `0`!'
          ],
          commonMistakes: [
            'Writing `nums.sort()` in JS expecting numeric order (`[-10, -2, 10, 2]` -> `[-10, -2, 10, 2]` broken!).'
          ],
          terminology: [
            { term: 'Differential Stress Test', definition: 'Automated fuzz loop feeding thousands of tiny random inputs to both naive brute-force and fast optimal implementations to expose edge discrepancies.' },
            { term: 'Deterministic Comparator', definition: 'Explicit numeric subtraction `(a, b) => a - b` (safe when difference does not overflow — else `(a < b ? -1 : a > b ? 1 : 0)`!).' }
          ],
          code: `function stressTestMaxSub(bruteFn, fastFn, cases) {
  for (const tc of cases) {
    const a = bruteFn(tc), b = fastFn(tc);
    if (a !== b) return \`MISMATCH input=[\${tc}] brute=\${a} fast=\${b}\`;
  }
  return \`PASSED_\${cases.length}_CASES\`;
}
const brute = a => { let m = -Infinity; for (let i = 0; i < a.length; i++) { let s = 0; for (let j = i; j < a.length; j++) { s += a[j]; m = Math.max(m, s); } } return m; };
const kadane = a => { let c = a[0], m = a[0]; for (let i = 1; i < a.length; i++) { c = Math.max(a[i], c + a[i]); m = Math.max(m, c); } return m; };
console.log(stressTestMaxSub(brute, kadane, [[-5, -2], [3, -1, 4], [-10]]));`,
          expectedOutput: `PASSED_3_CASES`,
          lineByLine: [
            { line: 'if (a !== b) return `MISMATCH input=[${tc}] ...`;', explanation: 'Surfaces minimal reproducible failing inputs immediately instead of guessing against blind judge failures.' }
          ],
          exercise: {
            title: 'Overflow-Safe BigInt Comparator Fix',
            question: 'Sort `[10, 2, -5, -100, 3]` cleanly ascending using safe explicit comparison `(a, b) => (a < b ? -1 : a > b ? 1 : 0)`.',
            requirements: ['Handle arbitrary numbers/BigInts safely without numeric subtraction bugs'],
            starterCode: `function safeSort(arr) {
  // Sort ascending using overflow-safe ternary comparator
}
console.log(safeSort([10, 2, -5, -100, 3]).join(','));`,
            hint: 'Clone `[...arr].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0))`.',
            testCases: [
              { input: '', expectedOutput: '-100,-5,2,3,10' }
            ],
            solutionCode: `function safeSort(arr) {
  return [...arr].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
}
console.log(safeSort([10, 2, -5, -100, 3]).join(','));`,
            solutionExplanation: 'Avoids both default string sorting AND extreme BigInt/signed-32 subtraction overflow!'
          },
          mcqs: [
            { q: 'Output of `[-10, -2, 2, 10].sort()` in JavaScript without a comparator function:', opts: ['`[-10, -2, 2, 10]`', '`[-10, -2, 10, 2]` (string lexicographical ordering puts `"10"` BEFORE `"2"`!)', '`[2, 10, -2, -10]`', 'SyntaxError'], ans: 1, exp: 'Always supply an explicit numeric comparator!' },
            { q: 'Fastest reliable way to track down a sneaky hidden Wrong Answer in a complex Segment Tree / DP submission:', opts: ['Rewrite in HTML', 'Write a 10-line naive brute solver and differentially fuzz 1,000 tiny `N <= 7` test inputs to find the smallest failing case', 'Submit 10 random guesses', 'Remove modulo'], ans: 1, exp: 'Tiny counterexamples reveal exact off-by-one invariants instantaneously.' },
            { q: 'Why does `(a, b) => (a < b ? -1 : a > b ? 1 : 0)` beat `(a, b) => a - b` on `BigInt` or `int32` extremes?', opts: ['Fewer characters', '`BigInt` subtraction returns a `BigInt` (not `Number` required by `sort`!) and `INT_MAX - INT_MIN` overflows signed `int32`', 'Sorts backwards', 'Faster cache'], ans: 1, exp: 'Relational `< / >` stays completely immune to overflow and works cleanly on `BigInt`!' },
            { q: 'Silent trap calling `Math.min(...largeArray)` or `Math.max(...largeArray)` on `10^6` elements in JavaScript:', opts: ['Wrong sign', 'Exceeds max function argument call-stack limit (`RangeError: Maximum call stack size exceeded`) — loop instead!', 'Sorts list', 'Truncates floats'], ans: 1, exp: 'Spread syntax passes all 1M elements on the stack; loop cleanly!' },
            { q: 'What guarantees `O(1)` lookup maps don’t get quadratic hash-collision hacked on adversarial contest inputs (`C++ unordered_map` / simple `% cap`)?', opts: ['Larger initial capacity', 'Randomizing per-run splitmix64 seed or sorting coordinates cleanly with `Map` / `std::sort`', 'More comments', 'Floats'], ans: 1, exp: 'Unseeded fixed powers of two collide under anti-hash tests.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'competitive-programming-proj-1',
      title: 'ModInt Combinatorics & Number Theory Engine',
      difficulty: 'Intermediate',
      overview: 'Implement an `O(N)` factorial + Fermat modular-inverse combinatorics engine alongside `SPF` fast prime factorization cleanly modulo `10^9 + 7`.',
      objectives: ['Precompute O(N) inverse factorials modulo 10^9+7', 'Combine SPF Sieve factorization with modular nCr cleanly'],
      requiredConcepts: ['Fermat Little Theorem', 'Modular Exponentiation', 'SPF Factorization'],
      steps: [
        'Build precomputed `fact[]` and `invFact[]` modulo `1000000007n`.',
        'Precompute `spf[]` up to `N` in `O(N log log N)`.',
        'Combine both to solve modular `nCr` and prime factorizations cleanly.'
      ],
      sourceCode: `const MOD = 1000000007n;
function powM(b, e) {
  let r = 1n; b %= MOD;
  while (e > 0n) { if (e & 1n) r = (r * b) % MOD; b = (b * b) % MOD; e >>= 1n; }
  return r;
}
function runNtSuite(n, r, target) {
  const f = new Array(n + 1).fill(1n), inv = new Array(n + 1).fill(1n);
  for (let i = 1; i <= n; i++) f[i] = (f[i - 1] * BigInt(i)) % MOD;
  inv[n] = powM(f[n], MOD - 2n);
  for (let i = n - 1; i >= 0; i--) inv[i] = (inv[i + 1] * BigInt(i + 1)) % MOD;
  const comb = (((f[n] * inv[r]) % MOD) * inv[n - r]) % MOD;
  const spf = Array.from({ length: target + 1 }, (_, i) => i);
  for (let p = 2; p * p <= target; p++) if (spf[p] === p) for (let m = p * p; m <= target; m += p) if (spf[m] === m) spf[m] = p;
  const fac = []; let x = target; while (x > 1) { fac.push(spf[x]); x = Math.floor(x / spf[x]); }
  return \`nCr:\${comb}|Factors:\${fac.join('*')}\`;
}
console.log(runNtSuite(10, 4, 60));`,
      expectedResult: `nCr:210|Factors:2*2*3*5`,
      explanation: 'Pairs fast Fermat inverse tables with logarithmic prime factor lookup.',
      extensions: ['Extend to Extended Euclidean GCD for composite moduli', 'Add Mobius function sieve'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'cp-proj-euler-bit',
      title: 'Tree Euler-Tour & Sparse Table RMQ Suite',
      difficulty: 'Advanced',
      overview: 'Flatten weighted trees into Euler intervals for `O(log N)` Fenwick subtree updates alongside an `O(1)` static Sparse Table RMQ engine.',
      objectives: ['Flatten trees strictly via DFS entry/exit spans', 'Serve O(log N) live subtree weight queries'],
      requiredConcepts: ['Euler Tour (`tin/tout`)', 'Fenwick BIT', 'O(1) Sparse Table'],
      steps: [
        'Record DFS entry/exit spans cleanly over adjacency list.',
        'Bind `updateDelta(u, d)` and `subtreeSum(u)` strictly through `tin[u]`.',
        'Verify O(1) idempotent range minimums on flat array.'
      ],
      sourceCode: `function runTreeAndRmq() {
  const n = 4, adj = [[1, 2], [0, 3], [0], [1]], w = [5, 10, 20, 4];
  const tin = new Array(n), tout = new Array(n), bit = new Array(n + 1).fill(0);
  let t = 0;
  const dfs = (u, p) => { tin[u] = t++; for (const v of adj[u]) if (v !== p) dfs(v, u); tout[u] = t - 1; };
  dfs(0, -1);
  const add = (i, d) => { for (i++; i <= n; i += i & -i) bit[i] += d; };
  const pref = i => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
  w.forEach((v, u) => add(tin[u], v));
  add(tin[3], 6);
  return \`Subtree1:\${pref(tout[1] + 1) - pref(tin[1])}\`;
}
console.log(runTreeAndRmq());`,
      expectedResult: `Subtree1:20`,
      explanation: 'Integrates DFS tree flattening with Fenwick BIT prefix mechanics cleanly.',
      extensions: ['Pair with Binary Lifting `up[v][k]` LCA jumps', 'Add HLD path updates'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'cp-proj-string-hull',
      title: 'KMP Pattern Matcher & Integer Convex Hull Tool',
      difficulty: 'Advanced',
      overview: 'Combine linear `O(N + M)` KMP string search and integer Andrew’s Monotone Chain Convex Hull avoiding floating-point precision issues.',
      objectives: ['Compute linear KMP border jumps cleanly', 'Construct division-free integer Convex Hull'],
      requiredConcepts: ['KMP Prefix Borders', 'Andrew’s Convex Hull', '2D Integer Cross Product'],
      steps: [
        'Compute `lps[]` prefix borders cleanly for linear text matching.',
        'Sort 2D points lexicographically `(x, y)` without trig division.',
        'Build lower and upper Convex Hull boundaries purely with integer cross products.'
      ],
      sourceCode: `function runKmpAndHull(text, pat, pts) {
  const lps = new Array(pat.length).fill(0);
  for (let i = 1, l = 0; i < pat.length; ) pat[i] === pat[l] ? (lps[i++] = ++l) : l ? (l = lps[l - 1]) : (lps[i++] = 0);
  let hits = 0;
  for (let i = 0, j = 0; i < text.length; ) {
    if (text[i] === pat[j]) { i++; j++; if (j === pat.length) { hits++; j = lps[j - 1]; } }
    else if (j) j = lps[j - 1]; else i++;
  }
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), lo = [], up = [];
  for (const p of s) { while (lo.length >= 2 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
  for (let i = s.length - 1; i >= 0; i--) { while (up.length >= 2 && cross(up[up.length - 2], up[up.length - 1], s[i]) <= 0) up.pop(); up.push(s[i]); }
  return \`KMP_Hits:\${hits}|HullPts:\${lo.length + up.length - 2}\`;
}
console.log(runKmpAndHull('abababa', 'aba', [[0, 0], [1, 1], [3, 0], [3, 3], [0, 3]]));`,
      expectedResult: `KMP_Hits:3|HullPts:4`,
      explanation: 'Combines linear exact string matching with precision-safe convex computational geometry.',
      extensions: ['Compute polygon Shoelace area over resulting hull', 'Add rotating calipers diameter check'],
      languageLabel: 'JavaScript'
    }
  ]
};
