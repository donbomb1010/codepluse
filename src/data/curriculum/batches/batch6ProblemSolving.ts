import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

export const batch6ProblemSolvingCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'ps-m1-problem-breakdown',
      title: 'Module 1: Constraint Analysis, Dry Runs & Pattern Mapping',
      description: 'Read time constraints backwards to pick complexity cleanly, hand-trace tricky edge cases before coding, and decode hidden problem invariants.',
      topics: [
        {
          id: 'ps-constraint-reading',
          title: 'Reading Input Constraints to Pick Big-O Strategy',
          chapterTitle: 'Constraint-Driven Algorithm Selection',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['10^7 Ops/Sec Rule of Thumb', 'Matching N to Time Complexity', 'Integer Overflow Warnings', 'Space Budgets'],
          shortSummary: 'Translate maximum input sizes (`N = 20`, `N = 10^5`, `N = 10^9`) directly into allowed time complexities before designing a single loop.',
          whyImportant: 'Writing a clean `O(N^2)` double loop when `N <= 2 * 10^5` wastes 30 minutes only to fail Time Limit Exceeded (`4 * 10^10` ops!).',
          realWorldUse: 'Spotting instantly that `N <= 10^5` forbids nested quadratic loops and demands sorting/hashing/sliding-window `O(N log N)`.',
          explanation: [
            'Most coding platforms allow roughly `~10^7–10^8` elementary operations per second. That single number maps `N` straight to viable algorithms: `N <= 20` signals recursion/backtracking/bitmask `O(2^N)`; `N <= 5000` permits `O(N^2)`; `N <= 10^5` demands `O(N)` or `O(N log N)`; `N >= 10^9` screams `O(log N)` binary search or `O(1)` math.',
            'Reading constraints BEFORE coding acts like peeking at the answer sheet for architectural family (`DP`, `Heap`, `Binary Search`).'
          ],
          howItWorks: 'Inspect max `N`, check value ranges for integer overflow (`10^9 * 10^9` needs `BigInt` or `int64`), and eliminate disqualifying complexities upfront.',
          syntax: 'N <= 20 -> O(2^N) | N <= 2000 -> O(N^2) | N <= 1e5 -> O(N log N) | N >= 1e9 -> O(log N)/O(1)',
          keyRules: [
            'Always read constraints BEFORE writing any algorithm.',
            'Expect `int32` multiplication overflow whenever inputs hit `10^5` (`10^5 * 10^5 = 10^10 > 2^31-1`).',
            'When `N <= 16`, exponential bitmask/backtracking is intentionally expected, not a trap!'
          ],
          commonMistakes: [
            'Spending 20 minutes tuning greedy heuristics on an NP-hard problem where `N <= 15` only asks for clean backtracking.'
          ],
          terminology: [
            { term: 'Operational Budget', definition: 'Practical ceiling (~`10^7–10^8` ops/sec) guiding viable Big-O bounds cleanly under strict time limits.' },
            { term: 'Target Complexity Mapping', definition: 'Inferring algorithm family (`hash/two-pointer` vs `backtrack` vs `log N` math) straight from `N` limits.' },
            { term: 'Numeric Headroom', definition: 'Checking worst-case intermediate sums/products against 32-bit vs 53-bit integer limits.' }
          ],
          code: `function suggestMaxComplexity(n) {
  if (n <= 20) return 'O(2^N) Backtrack/Bitmask';
  if (n <= 2500) return 'O(N^2) 2D DP / Pairs';
  if (n <= 200000) return 'O(N log N) Sort / Heap / Two-Ptr';
  return 'O(log N) / O(1) Binary Search or Math';
}
console.log(suggestMaxComplexity(18), '|', suggestMaxComplexity(100000));`,
          expectedOutput: `O(2^N) Backtrack/Bitmask | O(N log N) Sort / Heap / Two-Ptr`,
          lineByLine: [
            { line: 'if (n <= 200000) return "O(N log N)...";', explanation: 'At `N=10^5`, `N log N ≈ 1.7M` ops passes effortlessly while `N^2 = 10^10` times out.' }
          ],
          exercise: {
            title: 'TLE Risk Checker',
            question: 'Return `"PASS"` if `n * n <= 1e7`, else `"TLE_RISK"`.',
            requirements: ['Guard against quadratic timeout before implementing nested loops'],
            starterCode: `function willQuadraticPass(n) {
  // Return 'PASS' or 'TLE_RISK'
}
console.log(willQuadraticPass(2000), willQuadraticPass(100000));`,
            hint: 'Return `n * n <= 1e7 ? "PASS" : "TLE_RISK"`.',
            testCases: [
              { input: '', expectedOutput: 'PASS TLE_RISK' }
            ],
            solutionCode: `function willQuadraticPass(n) {
  return n * n <= 1e7 ? 'PASS' : 'TLE_RISK';
}
console.log(willQuadraticPass(2000), willQuadraticPass(100000));`,
            solutionExplanation: 'Quick budget validation saves half the interview from pursuing infeasible `O(N^2)` scans.'
          },
          mcqs: [
            { q: 'Input limit `1 <= N <= 2 * 10^5` in an array problem immediately rules out:', opts: ['Sorting', 'Hash Map counting', 'Nested `O(N^2)` pairwise loops (~4 * 10^10 steps)', 'Two Pointers'], ans: 2, exp: 'Quadratic `40 billion` steps far exceed single-second limits.' },
            { q: 'Seeing `N <= 15` on a subset selection prompt strongly hints toward:', opts: ['O(1) formula only', 'Backtracking or Bitmask DP (`O(2^N)`)', 'Trie', 'Topological sort'], ans: 1, exp: '`2^15 = 32,768` explores cleanly in under 1 millisecond.' },
            { q: 'What bug hits when summing 100,000 numbers each up to `10^9` inside 32-bit integers?', opts: ['Division by zero', 'Signed 32-bit overflow (`10^14 >> 2.14 * 10^9`); use 64-bit / `BigInt`', 'Floating NaN', 'Array bounds error'], ans: 1, exp: 'Worst-case partial sums routinely overflow 32 bits even when elements fit individually.' },
            { q: 'With `N = 10^12`, only feasible target complexities are:', opts: ['O(N)', 'O(N log N)', 'O(log N), O(sqrt(N)), or O(1) mathematical/binary-search solutions', 'O(N^2)'], ans: 2, exp: 'Even `O(N)` loops take hours at `10^12` iterations.' },
            { q: 'Why inspect constraints BEFORE coding any solution?', opts: ['Memorizes syntax', 'Picks the right algorithmic complexity class immediately and surfaces overflow/edge bounds early', 'Skips edge testing', 'Reduces comments'], ans: 1, exp: 'Aligning design with constraints prevents complete rewrites midway.' }
          ]
        },
        {
          id: 'ps-dry-run-edges',
          title: 'Hand Dry-Running & Corner-Case Engineering',
          chapterTitle: 'Trace Tables & Adversarial Edge Cases',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Minimal Inputs (`N=0,1`)', 'Duplicates & All-Equal', 'Negative / Zero Values', 'Integer Overflow & Bounds'],
          shortSummary: 'Catch subtle off-by-one bugs before hitting Submit by running manual variable trace tables across empty, single-element, duplicate, and negative edge inputs.',
          whyImportant: 'Good algorithms routinely fail interviews strictly on `nums = []`, negative numbers, or duplicate adjacent elements because no dry run checked boundaries.',
          realWorldUse: 'Writing high-confidence boundary checks before deploying production pricing and indexing code.',
          explanation: [
            'Most bugs hide cleanly at boundaries: empty arrays (`N = 0`), single elements (`N = 1`), all-identical entries (`[5, 5, 5]`), already-sorted vs reversed inputs, and negative values (`sum = -Infinity` vs `0`!).',
            'A disciplined **trace table** steps line-by-line tracking `[i, left, right, acc, res]` on a 3-element weird case (`[-2, -2, -1]`) revealing uninitialized `0` bugs instantaneously!'
          ],
          howItWorks: 'Walk adversarial minimal cases manually after coding, verifying loop termination (`left <= right` vs `left < right`) and initial sentinel values (`-Infinity`, not `0`).',
          syntax: '// Bug: let best = 0; // FAILS on [-5, -2] -> returns 0 instead of -2!\n// Fix: let best = arr[0];',
          keyRules: [
            'Never initialize max-so-far variables to `0` if negative numbers can appear — use `arr[0]` or `-Infinity`.',
            'Check `N = 0`, `N = 1`, all duplicates, all negatives, and boundary targets (`< min`, `> max`).',
            'Check index mutation inside loops so `i++` plus inner advances never skip elements unintentionally.'
          ],
          commonMistakes: [
            'Tracing ONLY happy symmetric sample `[1, 2, 3, 4]` and submitting without testing `[5, 5]` or `[-3, -1]`!'
          ],
          terminology: [
            { term: 'Trace Table', definition: 'Structured step-by-step state log listing loop indices and accumulator values across sample iterations.' },
            { term: 'Sentinel Value', definition: 'Initial boundary value (`-Infinity` / `arr[0]`) safe against negative or empty input anomalies.' },
            { term: 'Adversarial Test', definition: 'Minimal hostile input designed to break optimistic assumptions (duplicates, negatives, sorted/reversed).' }
          ],
          code: `function safeMaxSubarray(nums) {
  if (!nums.length) return 0;
  let cur = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    cur = Math.max(nums[i], cur + nums[i]);
    best = Math.max(best, cur);
  }
  return best;
}
console.log(safeMaxSubarray([-5, -2, -9]), safeMaxSubarray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));`,
          expectedOutput: `-2 6`,
          lineByLine: [
            { line: 'let cur = nums[0], best = nums[0];', explanation: 'Prevents returning `0` falsely when all array numbers are strictly negative.' }
          ],
          exercise: {
            title: 'Zero-Allocation Edge Guard Second Largest',
            question: 'Return second distinct largest integer in `arr` (`[-5, -5, -2] -> -5`), or `null` if fewer than 2 distinct numbers exist.',
            requirements: ['Initialize sentinels safely for negative numbers and handle duplicates'],
            starterCode: `function secondDistinctMax(arr) {
  // Return second largest unique number or null
}
console.log(secondDistinctMax([-5, -5, -2]), secondDistinctMax([7, 7, 7]));`,
            hint: 'Initialize `first = -Infinity, second = -Infinity`; skip `x === first` cleanly so duplicates don’t replace `second`!',
            testCases: [
              { input: '', expectedOutput: '-5 null' }
            ],
            solutionCode: `function secondDistinctMax(arr) {
  let first = -Infinity, second = -Infinity;
  for (const x of arr) {
    if (x > first) { second = first; first = x; }
    else if (x < first && x > second) { second = x; }
  }
  return second === -Infinity ? null : second;
}
console.log(secondDistinctMax([-5, -5, -2]), secondDistinctMax([7, 7, 7]));`,
            solutionExplanation: 'Guarding `x < first` and initializing at `-Infinity` passes all-negative and duplicate traps.'
          },
          mcqs: [
            { q: 'Why does `let max = 0;` fail when searching maximum subarray sum of `[-8, -3, -5]`?', opts: ['JS syntax error', 'All valid subarrays are negative (`-3`), so `0` incorrectly wins!', 'Infinity overflow', 'Slow sorting'], ans: 1, exp: 'Seed `cur` and `best` from `nums[0]` or `-Infinity`.' },
            { q: 'Which minimal test cases catch most array loop bugs fastest?', opts: ['Random 1000-item list', '`[]`, `[1]`, `[5, 5, 5]`, `[-5, -1]`, and strictly sorted/reversed inputs', 'Strings with emojis only', 'Floats'], ans: 1, exp: 'Small adversarial cases expose off-by-one and sentinel errors immediately.' },
            { q: 'When finding the second largest *distinct* element, why does checking `else if (x > second)` WITHOUT `&& x < first` fail on `[10, 10, 4]`?', opts: ['Loops infinitely', 'Second `10` overwrites `second` with `10` instead of returning `4`!', 'Crashes', 'Needs heap'], ans: 1, exp: 'Exclude duplicates of `first` explicitly.' },
            { q: 'Goal of running a variable trace table on a 3-element odd case before compiling:', opts: ['Waste time', 'Catch subtle boundary, pointer-cross, and uninitialized variable bugs mentally', 'Increase LOC', 'Skip unit tests'], ans: 1, exp: 'Clean mental dry runs elevate first-try pass rates sharply.' },
            { q: 'In binary search `while (lo <= hi)`, what bug happens if you set `hi = mid` instead of `hi = mid - 1` when `arr[mid] !== target`?', opts: ['Always returns -1', 'Infinite loop when `lo === hi` never closes the window!', 'Stack overflow', 'Negative output'], ans: 1, exp: 'Always ensure search space shrinks strictly every iteration.' }
          ]
        },
        {
          id: 'ps-loop-invariants',
          title: 'Loop Invariants, Greedy Choice Proofs & Counterexamples',
          chapterTitle: 'Proving Correctness & Testing Counterexamples',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Initialization/Maintenance/Termination', 'Greedy Exchange Argument', 'Breaking Wrong Greedy Rules'],
          shortSummary: 'Prove loops stay bug-free with clear Loop Invariants and test sneaky greedy hunches against quick counterexamples before trusting them.',
          whyImportant: 'Intuitive greedy heuristics ("pick shortest or fewest conflicts first") pass naive examples yet fail hidden edge tests unless checked against small counterexamples.',
          realWorldUse: 'Comparing earliest-deadline vs shortest-duration task scheduling mathematically.',
          explanation: [
            'A **Loop Invariant** states what remains unconditionally true before every iteration (e.g., in Dutch National Flag 3-way partition: indices `0..lo-1` are `0`, `lo..mid-1` are `1`, `hi+1..n-1` are `2`). Once `mid > hi`, the array is guaranteed partitioned!',
            'Before trusting a **Greedy rule**, try to break it with a tiny 3-item counterexample! For interval scheduling (max non-overlapping meetings), greedy shortest duration fails `[0..10], [8..12], [11..20]` (`[8..12]` blocks both!); **Earliest End Time** succeeds via exchange argument.'
          ],
          howItWorks: 'State exact boundary invariants cleanly (`[0..lo)` strictly `< pivot`) and try to construct small adversarial inputs violating naive greedy orders.',
          syntax: 'Dutch Flag Invariant: [0..lo) -> 0 | [lo..mid) -> 1 | [mid..hi] -> unknown | (hi..n) -> 2',
          keyRules: [
            'Always define inclusive `[]` vs half-open `[)` boundaries clearly for pointer variables (`lo, mid, hi`).',
            'If a tiny 3-element counterexample breaks a greedy sort order, switch immediately to another criterion or Dynamic Programming.',
            'Greedy works cleanly ONLY when local optimal choice never forecloses reaching a global optimum ("Greedy Choice Property").'
          ],
          commonMistakes: [
            'Advancing `mid++` after swapping `arr[mid]` with `arr[hi]` in 3-way partition before inspecting the newly swapped-in element from `hi`!'
          ],
          terminology: [
            { term: 'Loop Invariant', definition: 'Predicate true before iteration 1, preserved after each step, guaranteeing post-loop correctness.' },
            { term: 'Exchange Argument', definition: 'Proof technique showing swapping any non-greedy step inside an optimal solution for the greedy choice stays optimal.' },
            { term: 'Counterexample', definition: 'Minimal test input disproving an incorrect heuristic algorithm.' }
          ],
          code: `function sortColors(nums) {
  let lo = 0, mid = 0, hi = nums.length - 1;
  while (mid <= hi) {
    if (nums[mid] === 0) { [nums[lo], nums[mid]] = [nums[mid], nums[lo]]; lo++; mid++; }
    else if (nums[mid] === 1) mid++;
    else { [nums[mid], nums[hi]] = [nums[hi], nums[mid]]; hi--; }
  }
  return nums;
}
console.log(sortColors([2, 0, 2, 1, 1, 0]).join(','));`,
          expectedOutput: `0,0,1,1,2,2`,
          lineByLine: [
            { line: 'else { [nums[mid], nums[hi]] = [nums[hi], nums[mid]]; hi--; }', explanation: 'Notice `mid` stays still because the incoming element swapped from `hi` was previously uninspected!' }
          ],
          exercise: {
            title: 'Counterexample Finder: Interval Scheduling',
            question: 'Verify earliest-end greedy picks `2` meetings on `[[0, 10], [8, 12], [11, 20]]` whereas shortest-duration picks only `1` (`"earliest_end:2"`).',
            requirements: ['Sort intervals cleanly by ending time `b[1]`'],
            starterCode: `function maxMeetings(intervals) {
  // Sort by end time ascending and greedily count non-overlapping
}
console.log(maxMeetings([[0, 10], [8, 12], [11, 20]]));`,
            hint: 'Sort `(a, b) => a[1] - b[1]`, track `lastEnd = -Infinity`, increment if `start >= lastEnd`.',
            testCases: [
              { input: '', expectedOutput: '2' }
            ],
            solutionCode: `function maxMeetings(intervals) {
  const sorted = [...intervals].sort((a, b) => a[1] - b[1]);
  let count = 0, end = -Infinity;
  for (const [s, e] of sorted) {
    if (s >= end) { count++; end = e; }
  }
  return count;
}
console.log(maxMeetings([[0, 10], [8, 12], [11, 20]]));`,
            solutionExplanation: 'Leaving the earliest free finish clock always maximizes remaining interval capacity.'
          },
          mcqs: [
            { q: 'In 3-way Dutch Flag partition (`0, 1, 2`), why NOT increment `mid++` when swapping `nums[mid] === 2` with `nums[hi]`?', opts: ['Saves 1 cycle', 'The value brought from `hi` was unknown (`0`, `1`, or `2`) and must be inspected before moving `mid` past it!', 'Causes overflow', 'Loop exits early'], ans: 1, exp: 'Only the left side `lo..mid-1` is guaranteed already scanned (`1`s).' },
            { q: 'Why does picking shortest-duration intervals first fail max non-overlapping scheduling on `[[0, 10], [8, 12], [11, 20]]`?', opts: ['Loops forever', 'Middle short interval `[8, 12]` straddles and disqualifies BOTH `[0, 10]` and `[11, 20]`', 'Wrong array size', 'Sorting fails negatives'], ans: 1, exp: 'Sort by earliest end time (`[0, 10]` then `[11, 20]`).' },
            { q: 'Best fast sanity check before coding a greedy idea:', opts: ['Assume it works', 'Try crafting a tiny 3–4 element adversarial counterexample breaking it', 'Use BigInt', 'Sort alphabetically'], ans: 1, exp: 'A single 3-item counterexample reveals DP necessity immediately.' },
            { q: 'What three obligations define a Loop Invariant proof?', opts: ['Start, Print, Stop', 'Initialization (before loop), Maintenance (preserved each step), Termination (gives final guarantee)', 'Red, Green, Blue', 'Read, Parse, Free'], ans: 1, exp: 'Induction over loop iterations guarantees zero boundary drift.' },
            { q: 'Why do fixed coin sets `[1, 5, 10, 25]` allow Greedy coin change while `[1, 3, 4]` for target `6` fails Greedy?', opts: ['Modulo 10 fails', 'Greedy picks `4+1+1 = 3` coins on `[1, 3, 4]`, missing optimal `3+3 = 2` coins!', 'Array is unsorted', 'Needs floats'], ans: 1, exp: 'Non-canonical coin systems violate Greedy Choice Property and require DP.' }
          ]
        },
        {
          id: 'ps-precomputation-lookup',
          title: 'Trade Space for Time: Prefix Sums, Frequency Tables & Precomputation',
          chapterTitle: 'Hash Maps, Prefix Arrays & State Lookup',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Turn Repeated Loops into O(1) Lookups', 'Prefix Sum Difference Tricks', '2D Submatrix Sums', 'Reverse-Key Hashing'],
          shortSummary: 'Slash `O(N^2)` nested searches down to `O(N)` cleanly by trading small `O(N)` auxiliary maps or prefix arrays for instant `O(1)` queries.',
          whyImportant: 'Recognizing "have I seen `target - x` before?" turns quadratic pairs, subarray-sum-k, and anagram checks linear effortlessly.',
          realWorldUse: 'Computing sliding window / subarray-sum = K telemetry aggregations cleanly in one streaming pass.',
          explanation: [
            'Whenever an inner loop searches "does a prior element satisfy condition `X`?", replace the inner loop with an `O(1)` **Hash Map / Set** recording prior values or counts as you sweep left-to-right.',
            'Combining **Prefix Sums** with a **Hash Map** (`prefixCount[curSum - K]`) solves negative-valued subarray sums cleanly where positive-only Sliding Window breaks!'
          ],
          howItWorks: 'Initialize `counts = new Map([[0, 1]])` (critical empty-prefix seed!), accumulate running `sum += x`, and query `counts.get(sum - target)` before updating `counts.set(sum, ...)`.',
          syntax: 'prefixCounts.set(0, 1);\nfor (x of nums) { sum += x; ans += prefixCounts.get(sum - k) || 0; ... }',
          keyRules: [
            'Seed `prefixCounts = { 0: 1 }` so subarrays starting cleanly from index `0` count properly!',
            'Update prefix map AFTER querying `sum - k` (when `k = 0`, querying after ensures current empty match doesn’t self-pair!).',
            'Sliding window FAILS on subarray sum = K if negative numbers exist — use Prefix Sum + Hash Map!'
          ],
          commonMistakes: [
            'Forgetting `map.set(0, 1)`, missing any subarray matching `k` starting at index 0.',
            'Using two-pointer sliding window when array contains negative integers.'
          ],
          terminology: [
            { term: 'Empty-Prefix Seed (`0: 1`)', definition: 'Initializing cumulative sum map with count `1` at `sum = 0` so prefix `[0..i] === k` is counted.' },
            { term: 'Complementary Lookup', definition: 'Checking `seen.has(target - cur)` in O(1) instead of rescanning prior indices.' },
            { term: 'Time-Space Tradeoff', definition: 'Investing `O(N)` RAM lookup structures to crush `O(N^2)` quadratic recomputation down to linear `O(N)`.' }
          ],
          code: `function countSubarraysSumK(nums, k) {
  const counts = new Map([[0, 1]]);
  let sum = 0, total = 0;
  for (const x of nums) {
    sum += x;
    total += counts.get(sum - k) || 0;
    counts.set(sum, (counts.get(sum) || 0) + 1);
  }
  return total;
}
console.log(countSubarraysSumK([1, 2, -1, 2, 1], 3));`,
          expectedOutput: `3`,
          lineByLine: [
            { line: 'const counts = new Map([[0, 1]]);', explanation: 'Seeds sum `0` once so initial prefixes summing directly to `k` register cleanly.' },
            { line: 'total += counts.get(sum - k) || 0;', explanation: 'Counts every prior prefix offset whose slice ends here with net sum `k`, even across negatives!' }
          ],
          exercise: {
            title: 'Zero-Sum Subarray Existence Check',
            question: 'Return `true` if `nums` contains ANY non-empty contiguous subarray summing to `0` (`[-3, 2, 1, 5] -> true`), else `false`.',
            requirements: ['Handle arbitrary negative and positive integers cleanly in O(N)'],
            starterCode: `function hasZeroSumSubarray(nums) {
  // Return boolean in O(N) using Set of seen prefix sums
}
console.log(hasZeroSumSubarray([-3, 2, 1, 5]), hasZeroSumSubarray([1, 2, 3]));`,
            hint: 'Keep `seen = new Set([0])`; if `seen.has(sum)` after adding `x`, a zero-sum slice exists!',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function hasZeroSumSubarray(nums) {
  const seen = new Set([0]);
  let sum = 0;
  for (const x of nums) {
    sum += x;
    if (seen.has(sum)) return true;
    seen.add(sum);
  }
  return false;
}
console.log(hasZeroSumSubarray([-3, 2, 1, 5]), hasZeroSumSubarray([1, 2, 3]));`,
            solutionExplanation: 'Two identical prefix sums strictly bracket a slice whose net sum change is zero.'
          },
          mcqs: [
            { q: 'Why does Two-Pointer Sliding Window FAIL on "Count subarrays summing to K" when arrays include negative values?', opts: ['Maps fail negatives', 'Shrinking or growing the window no longer changes window sum monotonically!', 'Division errors', 'Uses extra space'], ans: 1, exp: 'Adding elements can decrease sum, making pointer advancement invalid.' },
            { q: 'Why initialize `prefixCount = new Map([[0, 1]])` before scanning?', opts: ['Avoids empty loop', 'Captures prefixes `[0..i]` whose cumulative sum equals `k` directly (`sum - k === 0`)', 'Doubles sums', 'Fixes negatives'], ans: 1, exp: 'Without seeding `0`, index-0-anchored matches go missing.' },
            { q: 'Why update `counts.set(sum, ...)` AFTER adding `counts.get(sum - k)` inside the loop?', opts: ['Syntax rule', 'Prevents counting empty zero-length self-matches when `k === 0`', 'Faster Map hash', 'Avoids BigInt'], ans: 1, exp: 'Only previously completed prefixes may pair with current index `i`.' },
            { q: 'Two prefix indices `i < j` have identical cumulative sums (`P[i] === P[j]`). What is true of slice `(i..j]`?', opts: ['All zeros', 'Its subarray sum equals strictly `0`', 'Sorted', 'Negative product'], ans: 1, exp: '`P[j] - P[i] = 0`.' },
            { q: 'Time complexity of `countSubarraysSumK` over `N` integers using a Hash Map:', opts: ['O(N^2)', 'O(N log N)', 'O(N)', 'O(1)'], ans: 2, exp: 'Single pass with amortized O(1) map updates.' }
          ]
        },
        {
          id: 'ps-in-place-arrays',
          title: 'In-Place Array Partitioning & Cyclic Indexing Tricks',
          chapterTitle: 'O(1) Space Array Manipulation Tricks',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Read/Write Fast-Slow Cursors', 'Cyclic Sort `[1..N]` Placement', 'Negation Sign-Marking', 'Reverse-Slice Rotation'],
          shortSummary: 'Solve `O(1)` extra-space array problems cleanly using slow/fast write pointers, three-reversal array rotation, and cyclic index placement.',
          whyImportant: 'Strict embedded/streaming problems ban creating auxiliary copies (`O(1)` space); master reversing slices and cyclic swaps without bugs.',
          realWorldUse: 'Compacting valid filtered records in typed buffers without allocating garbage arrays.',
          explanation: [
            '**Read/Write Dual Pointers**: advance `read` across every item and copy survivors sequentially into `write++` — removing duplicates or zeroes cleanly in one `O(N)` pass with `O(1)` space.',
            '**Cyclic Index Placement**: when integers lie strictly inside `[1..N]`, place each number `x` onto home index `x - 1` cleanly via `while` swaps — locating missing or duplicated items in `O(N)` time and `O(1)` memory!'
          ],
          howItWorks: 'Rotate arrays left/right cleanly by reversing 3 segments (`[0..k-1]`, `[k..n-1]`, `[0..n-1]`); deduplicate sorted lists cleanly checking `arr[r] !== arr[w-1]`.',
          syntax: 'Rotate right by k: reverse(0, n-1); reverse(0, k-1); reverse(k, n-1);',
          keyRules: [
            'Always compute `k %= nums.length` before right-rotating slices so `k > N` never crashes.',
            'During Cyclic Sort swaps, use a `while` loop verifying `nums[i] !== nums[nums[i] - 1]` so duplicates never infinite-loop!',
            'Reverse-in-place rotates arrays cleanly in `O(N)` time and `O(1)` space without gcd cycles.'
          ],
          commonMistakes: [
            'Writing `while (nums[i] !== i + 1) swap(i, nums[i] - 1)` without checking whether target slot ALREADY holds `nums[i]` — infinite loop on duplicates!'
          ],
          terminology: [
            { term: 'Cyclic Sort Pattern', definition: 'In-place placement putting values from `1..N` onto `val - 1` slots in linear O(N) total swaps.' },
            { term: 'Three-Reversal Trick', definition: 'O(1)-space array rotation swapping whole array then reversing prefix/suffix halves.' },
            { term: 'Write Cursor', definition: 'Slow trailing array index accumulating retained or deduplicated elements cleanly.' }
          ],
          code: `function findMissingFirstPositive(nums) {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {
      const target = nums[i] - 1;
      [nums[i], nums[target]] = [nums[target], nums[i]];
    }
  }
  for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;
  return n + 1;
}
console.log(findMissingFirstPositive([3, 4, -1, 1]), findMissingFirstPositive([1, 2, 0]));`,
          expectedOutput: `2 3`,
          lineByLine: [
            { line: 'while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i])', explanation: 'Safely places every in-range integer at index `val - 1` without spinning on duplicate values.' }
          ],
          exercise: {
            title: 'In-Place Array Rotate Right',
            question: 'Rotate `nums` right by `k` steps cleanly in `O(1)` extra space using three segment reversals (`[1,2,3,4,5], k=2 -> [4,5,1,2,3]`).',
            requirements: ['Handle `k >= n` with modulo and reverse strictly in place'],
            starterCode: `function rotateRight(nums, k) {
  // Mutate nums cleanly in O(1) space using reverse helper
}
const arr = [1, 2, 3, 4, 5];
rotateRight(arr, 7);
console.log(arr.join(','));`,
            hint: 'Define `rev(l, r)` swap loop; normalize `k %= nums.length`; call `rev(0, n-1)`, `rev(0, k-1)`, `rev(k, n-1)`.',
            testCases: [
              { input: '', expectedOutput: '4,5,1,2,3' }
            ],
            solutionCode: `function rotateRight(nums, k) {
  const n = nums.length;
  if (!n) return nums;
  k %= n;
  const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };
  rev(0, n - 1);
  rev(0, k - 1);
  rev(k, n - 1);
  return nums;
}
const arr = [1, 2, 3, 4, 5];
rotateRight(arr, 7);
console.log(arr.join(','));`,
            solutionExplanation: 'Modulus wraps `k=7` cleanly to `2` shifts in linear time and zero extra heap allocation.'
          },
          mcqs: [
            { q: 'Why does `findMissingFirstPositive` run `while (...)` cyclic swaps cleanly in `O(N)` total time instead of `O(N^2)`?', opts: ['JS caches swaps', 'Every valid swap places at least ONE number into its permanent final slot `val - 1`, capped at `<= N` total swaps!', 'Uses binary search', 'Halves N'], ans: 1, exp: 'Amortized swap budget across the entire loop never exceeds `N`.' },
            { q: 'Crucial safety clause preventing infinite swap loops on duplicate numbers during Cyclic Sort:', opts: ['`nums[i] > 0`', '`nums[nums[i] - 1] !== nums[i]` checking slot doesn’t already hold an identical duplicate', '`i < 100`', 'Modulo 2'], ans: 1, exp: 'Swapping identical values `[2, ..., 2]` forever loops cleanly without it.' },
            { q: 'In-place Three-Reversal rotation of `[1, 2, 3, 4, 5]` right by `k = 2` reverses:', opts: ['Just middle element', 'All (`5,4,3,2,1`), then `[0..1]` (`4,5`), then `[2..4]` (`1,2,3`)', 'Sorted asc then desc', 'Pairs only'], ans: 1, exp: 'Three `O(N)` flips rotate in strict `O(1)` memory.' },
            { q: 'What bug hits `rotateRight(nums, k)` if `k = 12` on a 5-element list without `k %= n`?', opts: ['Fails silently', 'Out-of-bounds loop indices access `undefined`', 'Sorts list', 'Reverses sign'], ans: 1, exp: 'Normalizing `k %= n` guarantees `0 <= k < n`.' },
            { q: 'Compacting non-zero elements in place keeping relative order uses:', opts: ['Sort descending', 'Slow `write` pointer initialized to `0` overwritten as `read` scans left-to-right', 'Stack pop', 'Recursion'], ans: 1, exp: 'Maintains stability in single O(N) / O(1) sweep.' }
          ]
        }
      ]
    },
    {
      id: 'ps-m2-windows-stacks',
      title: 'Module 2: Sliding Windows, Monotonic Stacks & Two-Pointer Patterns',
      description: 'Master fixed & variable sliding windows, monotonic increasing/decreasing stacks, and fast-slow cycle pointers.',
      topics: [
        {
          id: 'ps-sliding-window',
          title: 'Sliding Window Mastery (Fixed & Dynamic Constraints)',
          chapterTitle: 'Sliding Window Template & Shrinking Rules',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Fixed Size K Window', 'Longest Valid Variable Window', 'Smallest Violating Window', 'Char Frequency Maps'],
          shortSummary: 'Eliminate redundant nested substring scans using the clean expand-`right` / shrink-`left` Sliding Window pattern in strict `O(N)` time.',
          whyImportant: 'Sliding Window solves dozens of substring, rate-limiter, and contiguous budget interview questions in single-pass linear time.',
          realWorldUse: 'Finding longest substring without repeating characters or minimum window covering required query tokens.',
          explanation: [
            'Sliding Windows maintain valid contiguous segments `[left..right]` where every index moves strictly forward **at most once** -> `O(N)` amortized complexity even with an inner `while (invalid)` shrink loop!',
            'Pick **while (windowInvalid) shrink `left`** when maximizing valid window length (`Longest <= K distinct`), and **while (windowValid) record min & shrink `left`** when finding shortest valid subarray (`Min size >= target`).'
          ],
          howItWorks: 'Insert `arr[right]` state into window tracker, restore validity by shrinking from `left` cleanly, and record best window length `right - left + 1`.',
          syntax: 'for (let r = 0; r < n; r++) { add(r); while (invalid()) remove(l++); best = max(best, r - l + 1); }',
          keyRules: [
            'Ensure shrinking `left` strictly moves toward validity (only valid when item contributions are monotonic/non-negative).',
            'When finding shortest valid slice (`sum >= target`), update `best` INSIDE the `while (valid)` shrink loop before advancing `left`.',
            'Delete zero-count keys (`map.delete(ch)` when count hits `0`) when tracking `map.size <= K` distinct items!'
          ],
          commonMistakes: [
            'Leaving `{ a: 0 }` inside a frequency `Map` and reading `map.size` expecting distinct active window letters!'
          ],
          terminology: [
            { term: 'Variable Sliding Window', definition: 'Expandable `[left..right]` span dynamically shrinking left edge whenever constraint breaks (or succeeds on min problems).' },
            { term: 'Amortized O(N)', definition: 'Total operations stay `<= 2N` because both `left` and `right` strictly advance forward without resetting.' },
            { term: 'Distinct Key Cleanup', definition: 'Deleting zero-frequency entries from window counts so `map.size` reflects active distinct characters accurately.' }
          ],
          code: `function longestUniqueSubstring(s) {
  const lastSeen = new Map();
  let left = 0, best = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {
      left = lastSeen.get(ch) + 1;
    }
    lastSeen.set(ch, right);
    best = Math.max(best, right - left + 1);
  }
  return best;
}
console.log(longestUniqueSubstring('abcabcbb'), longestUniqueSubstring('pwwkew'));`,
          expectedOutput: `3 3`,
          lineByLine: [
            { line: 'if (lastSeen.has(ch) && lastSeen.get(ch) >= left)', explanation: 'Checks `>= left` so stale occurrences prior to current window edge never pull `left` backward!' }
          ],
          exercise: {
            title: 'Minimum Subarray Length Sum >= Target',
            question: 'Given positive array `nums = [2, 3, 1, 2, 4, 3]` and `target = 7`, return shortest subarray length with sum `>= 7` (`2` for `[4, 3]`), or `0` if none.',
            requirements: ['Strict O(N) sliding window shrink loop'],
            starterCode: `function minSubArrayLen(target, nums) {
  // Return shortest valid window length >= target
}
console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]), minSubArrayLen(100, [1, 2]));`,
            hint: 'Inside `while (sum >= target)`, update `best = Math.min(best, r - l + 1)` and subtract `nums[l++]`.',
            testCases: [
              { input: '', expectedOutput: '2 0' }
            ],
            solutionCode: `function minSubArrayLen(target, nums) {
  let l = 0, sum = 0, best = Infinity;
  for (let r = 0; r < nums.length; r++) {
    sum += nums[r];
    while (sum >= target) {
      best = Math.min(best, r - l + 1);
      sum -= nums[l++];
    }
  }
  return best === Infinity ? 0 : best;
}
console.log(minSubArrayLen(7, [2, 3, 1, 2, 4, 3]), minSubArrayLen(100, [1, 2]));`,
            solutionExplanation: 'Positive elements make expanding increase sum and shrinking tighten minimal length cleanly.'
          },
          mcqs: [
            { q: 'Why does `if (lastSeen.has(ch) && lastSeen.get(ch) >= left)` need `>= left` when jumping `left` in `longestUniqueSubstring`?', opts: ['Faster hash', 'Stops stale matches BEFORE `left` (e.g. `"abba"`) from dragging `left` backwards into duplicate `"b"`!', 'Avoids uppercase', 'Fixes negatives'], ans: 1, exp: 'Classic `"abba"` trap drags `left` back from index 2 to index 1 unless guarded.' },
            { q: 'Although Sliding Window places a `while` loop inside a `for` loop, total worst-case runtime is still:', opts: ['O(N^2)', 'O(N log N)', 'O(N) because `left` moves at most N total times across the entire run', 'O(2^N)'], ans: 2, exp: 'Total advances of `right` + `left` cap at `2N`.' },
            { q: 'When solving "Longest substring with at most K distinct chars", what breaks if you keep `{ "a": 0 }` inside your frequency `Map`?', opts: ['Syntax error', '`map.size` includes deleted characters causing `left` to over-shrink permanently', 'Floats round', 'Skips last char'], ans: 1, exp: 'Always `.delete(key)` as count hits `0`.' },
            { q: 'Difference in `while` loop shape between MAXIMIZING valid window vs MINIMIZING valid window:', opts: ['No difference', 'Max shrinks while INVALID then records outside; Min records best INSIDE shrink loop while still VALID', 'Min uses sorting', 'Max avoids left pointer'], ans: 1, exp: 'Updating during the shrink finds the tightest valid match before validity breaks.' },
            { q: 'When must you drop Sliding Window immediately in favor of Prefix Sum + Hash Map?', opts: ['Strings > 10 chars', 'Subarray sum targets involving negative numbers', 'Sorted integer pairs', 'Fixed size K'], ans: 1, exp: 'Negative additions invalidate monotonic sum expansion.' }
          ]
        },
        {
          id: 'ps-monotonic-stack',
          title: 'Monotonic Stack & Monotonic Deque Patterns',
          chapterTitle: 'Next Greater Element & Sliding Window Max',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Decreasing vs Increasing Stack', 'Push-Pop Wait Pattern', 'Histogram Largest Rectangle', 'Monotonic Window Deque'],
          shortSummary: 'Find Next Greater/Smaller Elements, stock spans, and largest histogram rectangles cleanly in `O(N)` using Monotonic Stacks.',
          whyImportant: 'Whenever elements ask "first taller/warmer day on my right", naive right-scans take `O(N^2)` whereas a decreasing monotonic stack resolves every element in 1 push + 1 pop.',
          realWorldUse: 'Calculating wait days until warmer weather or streaming sliding-window peak telemetry in `O(N)`.',
          explanation: [
            'Maintain a stack of **indices** kept strictly sorted (e.g., decreasing values). When a larger element `nums[i]` arrives, it becomes the exact **Next Greater Element** for every smaller waiting index popped off the top!',
            'For **Largest Rectangle in Histogram**, pop taller bars cleanly on smaller arrivals — the current index forms the exact right wall and the new stack top forms the exact left boundary wall!'
          ],
          howItWorks: 'Store array **indices** (not raw values!) on the stack so distance `i - top` and width `right - left - 1` calculate in `O(1)`.',
          syntax: 'while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {\n  const idx = stack.pop(); ans[idx] = i - idx;\n}\nstack.push(i);',
          keyRules: [
            'Store **indices**, never values alone, so both differences and distances resolve effortlessly.',
            'Each index pushes once and pops at most once -> guaranteed `O(N)` runtime despite nested `while`.',
            'Append a sentinel `-1`/`0` at the end of histogram heights to flush all remaining stack bars without extra post-loop code.'
          ],
          commonMistakes: [
            'Pushing values instead of indices and getting stuck computing `i - oldIndex` spans.'
          ],
          terminology: [
            { term: 'Monotonic Stack', definition: 'Stack maintaining strictly increasing or decreasing item order by popping conflicting tops on incoming arrivals.' },
            { term: 'Amortized Push-Pop Bound', definition: 'Proof that `N` items pushing and popping at most once cap total iterations at `2N` (`O(N)`).' },
            { term: 'Monotonic Deque', definition: 'Double-ended queue popping stale expired front indices and smaller back values for O(N) sliding window extrema.' }
          ],
          code: `function dailyTemperatures(temps) {
  const ans = new Array(temps.length).fill(0), stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop();
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]).join(','));`,
          expectedOutput: `1,1,4,2,1,1,0,0`,
          lineByLine: [
            { line: 'while (stack.length && temps[i] > temps[stack[stack.length - 1]])', explanation: 'Resolves waiting cooler days the instant the first warmer day arrives.' }
          ],
          exercise: {
            title: 'Sliding Window Maximum (Monotonic Deque)',
            question: 'Given `nums = [1, 3, -1, -3, 5, 3, 6, 7]` and `k = 3`, output array maximum for every size-3 window in `O(N)` (`[3, 3, 5, 5, 6, 7]`).',
            requirements: ['Maintain decreasing index deque pruning out-of-window fronts cleanly'],
            starterCode: `function maxSlidingWindow(nums, k) {
  // Return window maxima array in O(N)
}
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3).join(','));`,
            hint: 'Pop front if `dq[0] <= i - k`; pop back while `nums[dq[last]] <= nums[i]`; push `i`; record `nums[dq[0]]` once `i >= k - 1`.',
            testCases: [
              { input: '', expectedOutput: '3,3,5,5,6,7' }
            ],
            solutionCode: `function maxSlidingWindow(nums, k) {
  const dq = [], out = [];
  for (let i = 0; i < nums.length; i++) {
    if (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) out.push(nums[dq[0]]);
  }
  return out;
}
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3).join(','));`,
            solutionExplanation: 'Front of the monotonic decreasing deque always holds the exact current window maximum.'
          },
          mcqs: [
            { q: 'Why store array **indices** inside a Monotonic Stack instead of pushing raw numeric values?', opts: ['Saves RAM only', 'Indices retrieve both original values `arr[idx]` AND compute distances/widths `i - idx` cleanly', 'Avoids negative numbers', 'Strings work better'], ans: 1, exp: 'Storing indices handles duplicate values and distance spans effortlessly.' },
            { q: 'What ensures `dailyTemperatures` runs strictly in `O(N)` total time despite its inner `while` pop loop?', opts: ['Limits window to 5', 'Each element enters the stack once and leaves at most once (`<= 2N` ops total)', 'Sorts input', 'Uses O(1) recursion'], ans: 1, exp: 'Amortized single push + single pop caps total stack work linearly.' },
            { q: 'When solving "Next Greater Element", should your monotonic stack stay non-increasing or strictly increasing from bottom to top?', opts: ['Increasing', 'Decreasing (waiters sit until a strictly larger element pops smaller tops off)', 'Random', 'Sorted ascending'], ans: 1, exp: 'Larger arrivals pop smaller elements looking for their first greater neighbor.' },
            { q: 'In `maxSlidingWindow`, when does an index leave the FRONT of the monotonic deque?', opts: ['When larger values arrive', 'Once its index slides strictly outside the window left boundary (`dq[0] <= i - k`)', 'Every odd step', 'Never'], ans: 1, exp: 'Stale expired maxima prune from the front immediately.' },
            { q: 'Appending height `0` to the end of `largestRectangleArea` input cleanly ensures:', opts: ['Zero negative area', 'All lingering increasing-height bars still sitting on the stack automatically flush and score before exit', 'Faster sort', 'No overflow'], ans: 1, exp: 'Sentinel `0` forces final width measurements cleanly.' }
          ]
        },
        {
          id: 'ps-bsearch-answer',
          title: 'Binary Search on Answer Space (Monotonic Predicates)',
          chapterTitle: 'Parametric Binary Search on Feasibility',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Recognizing `min(max)` / `max(min)`', 'Monotonic `canFinish(x)` Helper', 'Leftmost True Boundary', 'Integer Range Overflow'],
          shortSummary: 'Apply Binary Search far beyond sorted arrays by searching directly over monotonic answer bounds (`minimum capacity`, `minimum speed`) with an `O(N)` `feasible(guess)` check.',
          whyImportant: 'Classic `Ship Packages Within D Days` or `Koko Eating Bananas` cannot be sorted — yet guessing answer `mid` turns optimization cleanly into `O(N log Range)`!',
          realWorldUse: 'Auto-scaling minimum worker counts needed to drain backlog batches within SLA deadlines.',
          explanation: [
            'Whenever a prompt asks for the **minimum valid capacity** or **maximum valid gap** and `feasible(x)` switches monotonically (`false, false, ..., true, true, true`), binary search directly on `[minPossible, maxPossible]`!',
            'Verify boundaries carefully: `while (lo < hi) { mid = lo + Math.floor((hi - lo) / 2); if (ok(mid)) hi = mid; else lo = mid + 1; }` cleanly converges onto the leftmost true value with zero infinite loops.'
          ],
          howItWorks: 'Confirm monotonicity of `canSolve(x)`, pick safe `[lo, hi]` domain bounds, write an exact `O(N)` feasibility check, and shrink `[lo, hi]` with midpoint `lo + ((hi - lo) >> 1)`.',
          syntax: 'while (lo < hi) {\n  const mid = lo + Math.floor((hi - lo) / 2);\n  if (canFinish(mid)) hi = mid; else lo = mid + 1;\n}\nreturn lo;',
          keyRules: [
            'Compute midpoint as `lo + Math.floor((hi - lo) / 2)` instead of `(lo + hi) / 2` to prevent 32-bit overflow cleanly.',
            'Verify whether `feasible(x)` yields `F..F T..T` (minimize `x`: set `hi = mid`) or `T..T F..F` (maximize `x`: round mid UP with `+ 1`!).',
            'Never set `lo = 0` blindly if dividing by speed `mid` causes `Infinity`/`NaN` — start `lo = 1`!'
          ],
          commonMistakes: [
            'Writing `lo = mid` while rounding `mid` DOWN (`Math.floor`), causing an infinite loop when `lo + 1 === hi`!'
          ],
          terminology: [
            { term: 'Parametric Binary Search', definition: 'Binary searching directly over the domain of valid numerical answers using a monotonic feasibility predicate.' },
            { term: 'Leftmost True Template', definition: 'Converging `[lo, hi)` using `hi = mid` vs `lo = mid + 1` to pinpoint the smallest working threshold.' },
            { term: 'Upper Midpoint Rounding', definition: 'Computing `lo + Math.floor((hi - lo + 1) / 2)` when searching rightmost true (`lo = mid`) to avoid stalling on `hi - lo === 1`.' }
          ],
          code: `function minShipCapacity(weights, days) {
  let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);
  const fits = cap => {
    let used = 1, cur = 0;
    for (const w of weights) {
      if (cur + w > cap) { used++; cur = 0; }
      cur += w;
    }
    return used <= days;
  };
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (fits(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
}
console.log(minShipCapacity([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 5));`,
          expectedOutput: `15`,
          lineByLine: [
            { line: 'let lo = Math.max(...weights), hi = weights.reduce(...);', explanation: 'Bounds capacity strictly between heaviest single item and sum of all weights.' },
            { line: 'if (fits(mid)) hi = mid; else lo = mid + 1;', explanation: 'Converges cleanly onto minimum sufficient ship capacity in `O(N log Sum)`.' }
          ],
          exercise: {
            title: 'Minimum Eating Speed (Koko Pattern)',
            question: 'Given banana piles `[3, 6, 7, 11]` and `h = 8` hours, find minimum integer speed `k` (`>= 1`) per hour (`Math.ceil(p / k)` hours per pile -> `4`).',
            requirements: ['Binary search `[1, max(piles)]` using clean monotonic check'],
            starterCode: `function minEatingSpeed(piles, h) {
  // Binary search minimum integer speed k >= 1
}
console.log(minEatingSpeed([3, 6, 7, 11], 8));`,
            hint: '`lo = 1, hi = Math.max(...piles)`; count hours `piles.reduce((t, p) => t + Math.ceil(p / mid), 0) <= h`.',
            testCases: [
              { input: '', expectedOutput: '4' }
            ],
            solutionCode: `function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const hrs = piles.reduce((t, p) => t + Math.ceil(p / mid), 0);
    if (hrs <= h) hi = mid; else lo = mid + 1;
  }
  return lo;
}
console.log(minEatingSpeed([3, 6, 7, 11], 8));`,
            solutionExplanation: 'Doubling speed only lowers required hours, guaranteeing strict monotonicity.'
          },
          mcqs: [
            { q: 'What key signal tells you Binary Search applies even when input arrays are completely unsorted?', opts: ['Input size > 5', 'Asking to minimize a maximum (or maximize a minimum) where `feasible(x)` flips monotonically `false -> true`', 'All numbers prime', 'Only 2 elements'], ans: 1, exp: 'Search the monotonic answer range, not the unsorted elements themselves.' },
            { q: 'In `[lo, hi]` search for the *maximum* `mid` staying true (`if (ok(mid)) lo = mid; else hi = mid - 1`), why will standard `mid = lo + Math.floor((hi - lo)/2)` hang forever?', opts: ['Stack overflow', 'When `lo = 4, hi = 5` and `ok(4)` is true, `mid = 4` sets `lo = 4` identically forever — round `mid` UP (`+1`)!', 'Modulo 0 error', 'Wrong sort'], ans: 1, exp: 'Upper-mid rounding (`lo + Math.floor((hi - lo + 1) / 2)`) guarantees progress on `hi - lo = 1`.' },
            { q: 'Safe lower bound `lo` for `minShipCapacity(weights, days)` instead of starting at `1`:', opts: ['`0`', '`Math.max(...weights)` because no single package can split across ships', '`weights.length`', '`-Infinity`'], ans: 1, exp: 'Any capacity below the heaviest package trivially fails.' },
            { q: 'Why write `lo + Math.floor((hi - lo) / 2)` instead of `Math.floor((lo + hi) / 2)`?', opts: ['Shorter', 'Avoids signed 32-bit overflow in C++/Java/Rust when `lo + hi > 2^31 - 1`', 'Handles NaN', 'Faster modulo'], ans: 1, exp: 'Classic overflow prevention across huge search spaces.' },
            { q: 'Total time complexity of Binary Search on Answer `R` with an `O(N)` linear check:', opts: ['O(R)', 'O(N log R)', 'O(N^2)', 'O(log N)'], ans: 1, exp: '`log2(R)` probe calls multiplied by `O(N)` per predicate run.' }
          ]
        },
        {
          id: 'ps-twoheaps-topk',
          title: 'Two Heaps, Top-K Elements & Merge K Lists',
          chapterTitle: 'Streaming Medians, Top-K & Multi-Way Merge',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Min-Heap Size K for Top-K Largest', 'Max-Heap + Min-Heap Median Split', 'Quickselect O(N) Avg Tradeoff', 'Priority Queue Merging'],
          shortSummary: 'Maintain streaming running medians via balanced Min/Max Heaps and isolate Top-K items in `O(N log K)` memory without full array sorting.',
          whyImportant: 'Sorting 100 million log entries just to grab the top 10 errors burns O(N log N) time and RAM; a tiny size-10 Min-Heap tracks Top-10 in `O(10)` RAM!',
          realWorldUse: 'Calculating live latency medians and top-10 heavy endpoints across streaming telemetry workers.',
          explanation: [
            'To stream **Top-K Largest** items cleanly without keeping all `N` records, maintain a **Min-Heap of size K**: push each incoming element and evict the *smallest* whenever size exceeds `K`! Only the `K` largest ever survive (`O(N log K)` time, `O(K)` space).',
            'To compute **Median from Data Stream** in `O(log N)` per insert, split numbers evenly across a **Max-Heap** (smaller half) and **Min-Heap** (larger half), keeping sizes balanced within 1.'
          ],
          howItWorks: 'Sift heap elements cleanly via parent `(i-1)>>1` and child `2i+1, 2i+2` swaps; rebalance dual-heap sizes after every insertion so medians read directly off heap roots in `O(1)`.',
          syntax: 'Top-K Largest -> Min-Heap capped at K (smallest evicted first!)\nStream Median -> MaxHeap(lower half) <= MinHeap(upper half)',
          keyRules: [
            'Counterintuitively, finding Top-K **Largest** requires a **Min-Heap** (so the weak smallest candidate drops off top in `O(1)` root pop!).',
            'Balanced Two-Heap median guarantees `maxHeap.size() - minHeap.size() <= 1` and `maxHeap.top() <= minHeap.top()`.',
            'For offline K-th element when memory fits, **Quickselect** hits `O(N)` average time.'
          ],
          commonMistakes: [
            'Using a Max-Heap of size N for Top-K Largest (costs `O(N)` space instead of `O(K)`).'
          ],
          terminology: [
            { term: 'Size-K Min-Heap', definition: 'Bounded priority queue holding Top-K largest elements in `O(K)` memory by discarding minimum tops.' },
            { term: 'Two-Heap Partition', definition: 'Balanced Max-Heap (left half) and Min-Heap (right half) exposing live stream medians in O(1).' },
            { term: 'K-Way Merge', definition: 'Merging K sorted lists cleanly in `O(N log K)` using a Min-Heap of next unread heads.' }
          ],
          code: `class MinHeap {
  constructor() { this.a = []; }
  push(v) { this.a.push(v); let i = this.a.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (this.a[p] <= this.a[i]) break; [this.a[p], this.a[i]] = [this.a[i], this.a[p]]; i = p; } }
  pop() { const top = this.a[0], end = this.a.pop(); if (this.a.length) { this.a[0] = end; let i = 0; while (true) { let l = 2 * i + 1, r = l + 1, s = i; if (l < this.a.length && this.a[l] < this.a[s]) s = l; if (r < this.a.length && this.a[r] < this.a[s]) s = r; if (s === i) break; [this.a[i], this.a[s]] = [this.a[s], this.a[i]]; i = s; } } return top; }
}
function topKLargest(nums, k) {
  const h = new MinHeap();
  for (const x of nums) { h.push(x); if (h.a.length > k) h.pop(); }
  return h.a.sort((a, b) => b - a);
}
console.log(topKLargest([3, 1, 9, 4, 12, 7], 3).join(','));`,
          expectedOutput: `12,9,7`,
          lineByLine: [
            { line: 'for (const x of nums) { h.push(x); if (h.a.length > k) h.pop(); }', explanation: 'Discards smaller elements cleanly, keeping strictly the Top-K largest in `O(K)` space.' }
          ],
          exercise: {
            title: 'Two-Heap Median Balancer Helper',
            question: 'Write `medianFromSortedHalves(leftMaxArr, rightMinArr)` assuming balanced sorted invariants where `left` root is `leftMaxArr[0]` (max of lower half) and `right` root is `rightMinArr[0]` (min of upper half). Return `median` (`left >= right` lengths).',
            requirements: ['Handle odd and even balanced two-heap roots accurately'],
            starterCode: `function medianFromRoots(leftMaxTop, leftSize, rightMinTop, rightSize) {
  // Return median assuming leftSize === rightSize or leftSize === rightSize + 1
}
console.log(medianFromRoots(5, 3, 8, 2), medianFromRoots(5, 3, 8, 3));`,
            hint: 'Return `leftSize > rightSize ? leftMaxTop : (leftMaxTop + rightMinTop) / 2`.',
            testCases: [
              { input: '', expectedOutput: '5 6.5' }
            ],
            solutionCode: `function medianFromRoots(leftMaxTop, leftSize, rightMinTop, rightSize) {
  return leftSize > rightSize ? leftMaxTop : (leftMaxTop + rightMinTop) / 2;
}
console.log(medianFromRoots(5, 3, 8, 2), medianFromRoots(5, 3, 8, 3));`,
            solutionExplanation: 'Balanced two-heap invariants expose both odd and even medians in constant time.'
          },
          mcqs: [
            { q: 'Which heap keeps strictly the Top-10 LARGEST streaming errors in `O(10)` RAM?', opts: ['Max-Heap size 10', 'Min-Heap capped at size 10 (evicting smallest minimum when size hits 11)', 'Full sorted array', 'Stack'], ans: 1, exp: 'Evicting the smallest survivor leaves the largest 10 cleanly.' },
            { q: 'Complexity of merging `K` sorted streams totaling `N` items using a size-`K` Min-Heap:', opts: ['O(N * K)', 'O(N log K)', 'O(K^2)', 'O(N^2)'], ans: 1, exp: 'Each of N pops/pushes takes `log K` time.' },
            { q: 'How do Two Heaps give instant `O(1)` median lookups during live stream inserts?', opts: ['Resorts array', 'Max-Heap keeps lower half while Min-Heap keeps upper half, balanced cleanly within size difference <= 1', 'Stores linked list', 'Drops duplicates'], ans: 1, exp: 'Roots sit immediately adjacent to the middle boundary.' },
            { q: 'If you insert `x = 1` cleanly into `leftMax` (`root=10`), and now `leftMax.size() > rightMin.size() + 1`, rebalance step is:', opts: ['Pop `rightMin` to `leftMax`', 'Pop `leftMax` maximum (`10`) and push it into `rightMin`', 'Clear both', 'Divide by 2'], ans: 1, exp: 'Maintains both size balance AND `max(left) <= min(right)` invariant.' },
            { q: 'When `N` sits completely in memory and you need K-th largest once offline, which algorithm beats sorting in expected time?', opts: ['Bubble Sort', 'Quickselect (`O(N)` expected average time)', 'Insertion Sort', 'Trie'], ans: 1, exp: 'Recurses strictly into one partition half.' }
          ]
        },
        {
          id: 'ps-fast-slow-intervals',
          title: 'Interval Merging, Sweep Line & Fast/Slow Floyd Cycles',
          chapterTitle: 'Intervals, Sweep Line & Cycle Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Sort by Start Time Merge', 'Sweep-Line Concurrency Peak', 'Floyd Tortoise & Hare Cycle Start'],
          shortSummary: 'Merge overlapping calendar ranges, count maximum concurrent meetings via Sweep-Line events, and detect linked/functional cycles in `O(1)` space.',
          whyImportant: 'Calendar conflicts, booking concurrency caps, and cycle detection appear everywhere across backend scheduling and graph validation.',
          realWorldUse: 'Calculating peak concurrent hotel bookings or conference rooms across overlapping date intervals.',
          explanation: [
            '**Merge Intervals**: sort ascending by `start`, then either extend `last[1] = Math.max(last[1], cur[1])` when `cur[0] <= last[1]` or push a disjoint interval.',
            '**Sweep Line**: turn every `[start, end)` range into `+1` at `start` and `-1` at `end`, sort events (`-1` before `+1` on ties!), and track max running sum for instant peak overlap! **Floyd’s Cycle Detection** finds duplicate numbers/linked cycles cleanly without `Set` allocation.'
          ],
          howItWorks: 'Break `[s, e)` into delta events sorted by time (`end` before `start` on exact boundary equals so departing guest vacates room first!), and accumulate peak.',
          syntax: 'Overlap test (inclusive): a.start <= b.end && b.start <= a.end\nSweep ties: process (-1 end) BEFORE (+1 start)',
          keyRules: [
            'For half-open `[start, end)` intervals touching at `t = 10` (`[0,10)` & `[10,15)`), break ties by processing `-1` (departure) BEFORE `+1` (arrival).',
            'When finding cycle entry node with Floyd’s algorithm, reset `slow = head` at collision and step both `1x` forward until meeting!',
            'Sort intervals by `start` to merge; sort by `end` for greedy max non-overlapping count!'
          ],
          commonMistakes: [
            'Sorting Sweep-Line ties with `+1` before `-1` on `[0, 5)` & `[5, 8)` — wrongly requiring 2 rooms at `t = 5`!'
          ],
          terminology: [
            { term: 'Sweep Line', definition: 'Processing sorted start/end coordinate events across a single linear axis to compute active overlaps.' },
            { term: 'Floyd’s Tortoise & Hare', definition: 'Two-speed cycle detection (`slow +1`, `fast +2`) finding loop existence and exact loop entry in `O(1)` RAM.' },
            { term: 'Boundary Tie-Breaking', definition: 'Sorting departure `-1` ahead of arrival `+1` at equal timestamps for `[s, e)` intervals.' }
          ],
          code: `function minMeetingRooms(intervals) {
  const events = [];
  for (const [s, e] of intervals) {
    events.push([s, 1]);
    events.push([e, -1]);
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]); // -1 before +1 on ties
  let cur = 0, peak = 0;
  for (const [, delta] of events) {
    cur += delta;
    if (cur > peak) peak = cur;
  }
  return peak;
}
console.log(minMeetingRooms([[0, 30], [5, 10], [15, 20]]), minMeetingRooms([[0, 5], [5, 10]]));`,
          expectedOutput: `2 1`,
          lineByLine: [
            { line: 'events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);', explanation: 'Orders time ascending and ensures `-1` departures finish before `+1` arrivals at identical endpoints.' }
          ],
          exercise: {
            title: 'Merge Overlapping Ranges',
            question: 'Merge overlapping inclusive intervals `[[1, 3], [2, 6], [8, 10], [15, 18]]` -> `[[1, 6], [8, 10], [15, 18]]`.',
            requirements: ['Sort by start and merge cleanly in one sweep'],
            starterCode: `function mergeIntervals(intervals) {
  // Sort by start and return merged intervals
}
console.log(JSON.stringify(mergeIntervals([[1, 3], [8, 10], [2, 6], [15, 18]])));`,
            hint: 'Sort `(a, b) => a[0] - b[0]`; push `[s, e]` if disjoint or extend `last[1] = Math.max(last[1], e)`.',
            testCases: [
              { input: '', expectedOutput: '[[1,6],[8,10],[15,18]]' }
            ],
            solutionCode: `function mergeIntervals(intervals) {
  const sorted = [...intervals].map(x => [...x]).sort((a, b) => a[0] - b[0]);
  const res = [];
  for (const [s, e] of sorted) {
    if (!res.length || s > res[res.length - 1][1]) res.push([s, e]);
    else res[res.length - 1][1] = Math.max(res[res.length - 1][1], e);
  }
  return res;
}
console.log(JSON.stringify(mergeIntervals([[1, 3], [8, 10], [2, 6], [15, 18]])));`,
            solutionExplanation: 'Standard `O(N log N)` calendar compaction pattern.'
          },
          mcqs: [
            { q: 'In `minMeetingRooms` using `[start, +1]` and `[end, -1]` Sweep-Line events, why put `-1` before `+1` on equal timestamps (`[0, 10)` and `[10, 20)`)?', opts: ['Faster sorting', 'Vacating the room at `t=10` frees it before the next meeting starts at `t=10` (`1` room needed, not `2`)', 'Prevents negatives', 'Required by Sets'], ans: 1, exp: 'Half-open meetings touching at endpoints reuse the same room cleanly.' },
            { q: 'Sort order difference between **Merge Overlapping Intervals** vs **Max Non-Overlapping Intervals**:', opts: ['Both sort by length', 'Merge sorts by **start time**; Max Non-Overlapping greedy sorts by **end time**', 'Both reverse sort', 'No sort needed'], ans: 1, exp: 'Merging joins contiguous spans from left start; greedy packing frees clock earliest.' },
            { q: 'How does Floyd’s algorithm locate the exact ENTRY node of a cycle after `slow` and `fast` collide?', opts: ['Hashes nodes', 'Reset `slow = head`, advance both `slow` and `fast` 1 step at a time until they meet again', 'Reverse list', 'Advance fast 3x'], ans: 1, exp: 'Distance from `head` to entry equals cyclic remainder from collision point!' },
            { q: 'In `findDuplicate([1, 3, 4, 2, 2])` with `O(1)` extra RAM (array read-only), why treat values `nums[i]` as next pointers?', opts: ['No reason', 'Two items sharing duplicate value create a cycle entry detectable cleanly by Floyd’s Tortoise & Hare!', 'Values sorted', 'Uses heap'], ans: 1, exp: 'Maps array indices cleanly onto a functional graph with a cycle at the duplicate.' },
            { q: 'General condition testing if two closed ranges `[a, b]` and `[c, d]` overlap at all:', opts: ['`a < c && b > d` only', '`a <= d && c <= b` (equivalently `Math.max(a, c) <= Math.min(b, d)`)', '`a === c`', '`b - a === d - c`'], ans: 1, exp: 'Handles containment, partial left/right overlap, and boundary touching symmetrically.' }
          ]
        }
      ]
    },
    {
      id: 'ps-m3-trees-graphs-search',
      title: 'Module 3: Recursion, Backtracking, Trees & Graph Patterns',
      description: 'Structure recursive tree returns cleanly, eliminate redundant backtracking branches via pruning, and model grids/dependencies as BFS/DFS/Topological graphs.',
      topics: [
        {
          id: 'ps-recursion-tree-thinking',
          title: 'Tree DFS Thinking: Bottom-Up Return vs Top-Down State',
          chapterTitle: 'Designing Recursive Tree Algorithms Cleanly',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Base Case Null Contracts', 'Bottom-Up Aggregations', 'Diameter & Path Max Tricks', 'Iterative Stack Overflow Defense'],
          shortSummary: 'Distinguish top-down path state passed DOWN parameters vs bottom-up subtree facts returned UP (`height`, `isBalanced`), and avoid mixing global vs single-leg path returns.',
          whyImportant: 'Diameter / Max Path Sum questions fail whenever novices return forked inverted-V bends (`left + right + node.val`) upward to parent callers!',
          realWorldUse: 'Evaluating hierarchical AST compilers, directory file-size trees, and binary tree validators.',
          explanation: [
            'Two pure recursion paradigms solve 90% of tree challenges: **Top-Down** carries prefix constraints (`min, max` BST bounds, `pathSum`) down as arguments; **Bottom-Up** combines left and right child summaries (`height = 1 + max(L, R)`) back upward.',
            'For **Diameter / Max Path Sum**, track global best inverted-V bends `left + right + cur` in a closure variable while returning ONLY the single longest **straight downward leg** (`cur + max(left, right)`) to the parent!'
          ],
          howItWorks: 'Pick Top-Down vs Bottom-Up explicitly before writing `dfs(node)` and document the exact contract of `dfs(null)`.',
          syntax: 'globalBest = Math.max(globalBest, left + right + val);\nreturn Math.max(left, right) + val; // straight leg ONLY to parent!',
          keyRules: [
            'Never return forked `left + val + right` paths upward to parent nodes — parents can extend only ONE downward leg.',
            'Clamp negative child contributions at `0` (`Math.max(0, dfs(child))`) on Binary Tree Max Path Sum!',
            'Validate BST strictly by carrying narrowing `[min, max]` bounds top-down, NOT checking only `left.val < node.val < right.val`!'
          ],
          commonMistakes: [
            'Validating BST by checking ONLY immediate children (`node.left.val < node.val`) — fails `[5, 1, 6, null, null, 3, 7]` where `3` is under right child `6` yet violates root `5`!'
          ],
          terminology: [
            { term: 'Bottom-Up Tree DP', definition: 'Post-order recursion computing subtree aggregates after both child subtrees return.' },
            { term: 'Straight-Leg Return Contract', definition: 'Returning single extendable branch value while recording two-branch arches inside closure state.' },
            { term: 'BST Bounds Propagation', definition: 'Top-down passing shrinking `(min, max)` ancestor intervals so every descendant respects global ordering.' }
          ],
          code: `function treeDiameter(root) {
  let best = 0;
  function height(node) {
    if (!node) return 0;
    const l = height(node.left), r = height(node.right);
    best = Math.max(best, l + r);
    return 1 + Math.max(l, r);
  }
  height(root);
  return best;
}
const t = { v: 1, left: { v: 2, left: { v: 4 }, right: { v: 5 } }, right: { v: 3 } };
console.log('Diameter edges:', treeDiameter(t));`,
          expectedOutput: `Diameter edges: 3`,
          lineByLine: [
            { line: 'best = Math.max(best, l + r);', explanation: 'Measures longest path arching through this node via left and right heights.' },
            { line: 'return 1 + Math.max(l, r);', explanation: 'Returns strictly single deepest downward path height to ancestor callers.' }
          ],
          exercise: {
            title: 'Global-Bounds BST Validator',
            question: 'Write `isValidBst(node, min = -Infinity, max = Infinity)` catching descendant violations like `[5, 1, 6 (left: 3)]` (`false`).',
            requirements: ['Propagate narrowing ancestor bounds `(min, max)` cleanly top-down'],
            starterCode: `function isValidBst(node, min = -Infinity, max = Infinity) {
  // Enforce node.v strictly within (min, max) and recurse narrowing bounds
}
console.log(isValidBst({ v: 5, left: { v: 1 }, right: { v: 6, left: { v: 3 } } }));`,
            hint: 'Return `node.v > min && node.v < max && isValidBst(node.left, min, node.v) && isValidBst(node.right, node.v, max)`.',
            testCases: [
              { input: '', expectedOutput: 'false' }
            ],
            solutionCode: `function isValidBst(node, min = -Infinity, max = Infinity) {
  if (!node) return true;
  if (node.v <= min || node.v >= max) return false;
  return isValidBst(node.left, min, node.v) && isValidBst(node.right, node.v, max);
}
console.log(isValidBst({ v: 5, left: { v: 1 }, right: { v: 6, left: { v: 3 } } }));`,
            solutionExplanation: 'Top-down interval propagation catches deep subtree ancestry mismatches cleanly.'
          },
          mcqs: [
            { q: 'Why does checking only `node.left.val < node.val && node.right.val > node.val` fail to validate a Binary Search Tree?', opts: ['Recursion too deep', 'Fails when a deep descendant on the right subtree is smaller than the top root ancestor', 'Slow performance', 'Duplicates zero'], ans: 1, exp: 'Every right descendant must stay strictly greater than ALL left-turn ancestors (`min` bound).' },
            { q: 'In Binary Tree Max Path Sum, why return `node.val + Math.max(leftGain, rightGain)` upward instead of `node.val + leftGain + rightGain`?', opts: ['Saves integer bits', 'A valid parent-connected path cannot fork into BOTH left and right subtrees below an intermediate child', 'Syntax error', 'Avoids negative numbers'], ans: 1, exp: 'Inverted-V bends close at the local arch root and update global `best` only.' },
            { q: 'How do negative subtree paths stay harmless in Max Path Sum?', opts: ['Convert array absolute values', 'Clamp `Math.max(0, dfs(child))` so negative branches are ignored cleanly', 'Add 1000', 'Skip leaf nodes'], ans: 1, exp: 'Dropping negative side legs avoids shrinking positive roots.' },
            { q: 'Which traversal pattern naturally evaluates bottom-up subtree heights and balances?', opts: ['Level-order BFS', 'Post-order DFS (`left -> right -> combine`)', 'Pre-order before children', 'Random'], ans: 1, exp: 'Children must return metrics before the parent merges them.' },
            { q: 'When a binary tree may hold a skewed chain of 100,000 nodes, deep recursive DFS risks:', opts: ['Cache hit', 'Call-stack overflow — convert cleanly to an explicit iterative stack', 'Slow JSON', 'TLS error'], ans: 1, exp: 'JS/Python/JVM call stacks cap around a few thousand frames.' }
          ]
        },
        {
          id: 'ps-backtracking-pruning',
          title: 'Backtracking State Trees, Combinations & Duplicate Pruning',
          chapterTitle: 'Backtracking Decisions, Subsets & Dedup Rules',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Decision Tree Choose/Explore/Unchoose', 'Subset vs Combination vs Permutation', 'Sorting + `i > start && a[i] === a[i-1]`', 'Remaining-Sum Pruning'],
          shortSummary: 'Master backtracking cleanly using Choose -> Recurse -> Undo templates, differentiating Combinations vs Permutations and eliminating duplicate combinations via sorting.',
          whyImportant: 'Generating duplicates `[1,2]` and `[1,2]` from `[1,1,2]` wastes exponential work unless you know exact same-depth duplicate pruning.',
          realWorldUse: 'Constraint solvers, regex/glob searchers, and configuration permutation generators.',
          explanation: [
            'Every backtracking solver searches an implicit state tree cleanly: **Choose** an option (push / mark used), **Explore** recursively, and **Unchoose** (`pop()` / unmark) before looping next.',
            'Key distinction: **Permutations** check `used[]` from index `0` (`[1,2] != [2,1]`); **Subsets / Combinations** advance `start = i + 1` (or `i` for unlimited reuse). When duplicates exist (`[1,1,2]`), **sort first** and skip `if (i > start && nums[i] === nums[i-1]) continue;` cleanly!'
          ],
          howItWorks: 'Sort inputs before handling duplicate-avoidance pruning, copy `path.slice()` upon reaching leaves (never push live mutable array reference!), and break early once sorted candidate exceeds remaining sum.',
          syntax: 'nums.sort((a,b) => a-b);\nif (i > start && nums[i] === nums[i-1]) continue; // skip same-level duplicate',
          keyRules: [
            'Always push `[...path]` shallow snapshot into results — pushing `path` directly leaves `[]` at termination after popping!',
            'Sort inputs to enable both **duplicate sibling skipping** (`i > start && nums[i] === nums[i-1]`) AND **early `break`** when candidate exceeds remaining target.',
            'Mutating + undoing one shared `path` beats slicing new arrays on every branch node (`O(N)` vs `O(N*2^N)` GC churn).'
          ],
          commonMistakes: [
            'Pushing `res.push(path)` instead of `res.push([...path])` — outputting `[[], [], ...]` empty arrays!',
            'Breaking instead of continuing unsorted duplicates.'
          ],
          terminology: [
            { term: 'Same-Depth Duplicate Pruning', definition: 'Skipping repeated identical sorted siblings (`i > start && a[i] === a[i-1]`) while still allowing vertical chains like `[1, 1]`.' },
            { term: 'Branch-and-Bound Pruning', definition: 'Abandoning impossible partial branches early (e.g., sorted candidate exceeds remaining target) to slash runtime.' },
            { term: 'Snapshot Copy', definition: 'Cloning `[...path]` when recording a base solution so later `.pop()` undo calls do not erase saved leaves.' }
          ],
          code: `function combinationSumUnique(candidates, target) {
  candidates.sort((a, b) => a - b);
  const res = [], path = [];
  function bt(start, rem) {
    if (rem === 0) { res.push([...path]); return; }
    for (let i = start; i < candidates.length; i++) {
      if (candidates[i] > rem) break;
      if (i > start && candidates[i] === candidates[i - 1]) continue;
      path.push(candidates[i]);
      bt(i + 1, rem - candidates[i]);
      path.pop();
    }
  }
  bt(0, target);
  return res;
}
console.log(JSON.stringify(combinationSumUnique([10, 1, 2, 7, 6, 1, 5], 8)));`,
          expectedOutput: `[[1,1,6],[1,2,5],[1,7],[2,6]]`,
          lineByLine: [
            { line: 'if (candidates[i] > rem) break;', explanation: 'Cuts off remaining larger sorted elements immediately once target cannot be reached.' },
            { line: 'if (i > start && candidates[i] === candidates[i - 1]) continue;', explanation: 'Allows second `1` vertically (`[1,1,6]`) yet blocks duplicate sibling `[1,2,5]`!' }
          ],
          exercise: {
            title: 'Unique Subsets With Duplicates',
            question: 'Return all unique subsets of `[1, 2, 2]` cleanly sorted as JSON (`[[],[1],[1,2],[1,2,2],[2],[2,2]]`).',
            requirements: ['Sort array and prune horizontal siblings at identical depth'],
            starterCode: `function subsetsWithDup(nums) {
  // Return unique subsets
}
console.log(JSON.stringify(subsetsWithDup([2, 1, 2])));`,
            hint: 'Sort `nums`; record `[...path]` on entry to `bt(start)`, loop `i = start..n-1` skipping `i > start && nums[i] === nums[i-1]`.',
            testCases: [
              { input: '', expectedOutput: '[[],[1],[1,2],[1,2,2],[2],[2,2]]' }
            ],
            solutionCode: `function subsetsWithDup(nums) {
  nums.sort((a, b) => a - b);
  const res = [], path = [];
  function bt(start) {
    res.push([...path]);
    for (let i = start; i < nums.length; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      bt(i + 1);
      path.pop();
    }
  }
  bt(0);
  return res;
}
console.log(JSON.stringify(subsetsWithDup([2, 1, 2])));`,
            solutionExplanation: 'Preserves `[1, 2, 2]` and `[2, 2]` while preventing duplicated `[1, 2]` branches.'
          },
          mcqs: [
            { q: 'Why does `combinationSumUnique` output `[[], [], ...]` if you write `res.push(path)` instead of `res.push([...path])`?', opts: ['Syntax bug', 'All pushed entries reference the SAME mutated `path` array that `.pop()` empties completely before finish', 'Sorting breaks arrays', 'Target wraps'], ans: 1, exp: 'Copy mutable working arrays before moving along remaining branches.' },
            { q: 'Why write `i > start` (not `i > 0`) in duplicate skip `if (i > start && nums[i] === nums[i - 1]) continue;`?', opts: ['Loops faster', '`i > start` permits using two identical `1`s across deeper recursion levels (`[1, 1, 6]`), skipping only horizontal sibling repeats', 'Handles negatives', 'Checks length'], ans: 1, exp: '`i === start` starts a child level cleanly; `i > start` stays at the same level.' },
            { q: 'Sorting `[10, 1, 2, 7, 6, 1, 5]` upfront also lets you replace `continue` with `break` whenever:', opts: ['`i === 0`', '`candidates[i] > rem` because every remaining item ahead is also `> rem`', '`rem === 1`', 'Path is empty'], ans: 1, exp: 'Sorted order guarantees zero smaller feasible candidates remain ahead.' },
            { q: 'In Permutations (`used[]` tracking `[1,2]` vs `[2,1]`), what starts each recursion loop?', opts: ['`start + 1`', '`0` skipping indices where `used[i]` is true (and `!used[i-1]` check if array contains duplicates)', 'Halfway', 'Backwards only'], ans: 1, exp: 'Every unused slot stays eligible in any order.' },
            { q: 'Upper constraint warning that Backtracking `O(2^N)` / `O(N!)` is feasible without TLE:', opts: ['`N <= 15..20` (`2^N`) or `N <= 10` (`N!`)', '`N <= 10^5`', '`N <= 10^9`', '`N <= 5000`'], ans: 0, exp: 'Exponential searches match small exact bounds.' }
          ]
        },
        {
          id: 'ps-grid-graph-modeling',
          title: 'Grid Graphs, Multi-Source BFS & Topological Dependencies',
          chapterTitle: 'Modeling Matrices, Islands & Dependency Graphs',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['4-Way / 8-Way Grid Offsets', 'Multi-Source Shortest Spread', 'Kahn’s Indegree Cycle Check', 'In-Place Flood Marking'],
          shortSummary: 'Recognize non-obvious matrix propagation and prerequisite tasks as Grid BFS and Kahn’s Topological Sort cleanly.',
          whyImportant: 'Rotting Oranges, Shortest Path in Binary Matrix, and Task Scheduling reduce directly to queued multi-source BFS or indegree topological sorting.',
          realWorldUse: 'Resolving parallel task DAG schedules and shortest maze distance grids.',
          explanation: [
            '**Multi-Source BFS**: whenever multiple origins spread simultaneously (`rotting oranges`, `nearest exit distance`), push ALL initial seeds into the BFS queue at `dist = 0` upfront! Running `K` separate BFS loops costs `O(K * M * N)`, whereas seeding all at once finishes in **one `O(M * N)` sweep**.',
            '**Kahn’s Topological Sort**: track incoming prerequisite counts (`indegree[v]`), queue all `0`-indegree tasks, decrement neighbors as tasks complete, and confirm `completedCount === N` (fewer means a dependency cycle exists!).'
          ],
          howItWorks: 'Preallocate a direction array `[[1,0],[-1,0],[0,1],[0,-1]]`, mark grid cells visited AT PUSH TIME (not pop time — prevents exponential queue duplicates!), and process BFS layer-by-layer.',
          syntax: 'Queue push rule: ALWAYS mark visited BEFORE queue.push() — never wait until queue.shift()!',
          keyRules: [
            'Mark `grid[nr][nc]` / `visited` IMMEDIATELY upon enqueueing — waiting until dequeue explodes queue memory by enqueueing shared corners repeatedly!',
            'Seed Multi-Source BFS queues with every active start node before starting `while (q.length)`.',
            'Kahn’s algorithm solves prerequisite ordering AND detects DAG cycles in `O(V + E)` without recursion stacks.'
          ],
          commonMistakes: [
            'Marking visited only AFTER `pop()` — causing identical cells `(2, 2)` to get pushed dozens of times across BFS rings!'
          ],
          terminology: [
            { term: 'Multi-Source BFS', definition: 'BFS seeded simultaneously with multiple `dist = 0` start states yielding shortest path to nearest source in one linear pass.' },
            { term: 'Push-Time Visited Mark', definition: 'Recording visitation immediately before pushing onto queue/stack to prevent duplicate queue expansion.' },
            { term: 'Indegree', definition: 'Count of unresolved prerequisite edges pointing into a task node inside a directed dependency graph.' }
          ],
          code: `function canFinishCourses(numCourses, prereqs) {
  const indeg = new Array(numCourses).fill(0);
  const adj = Array.from({ length: numCourses }, () => []);
  for (const [c, pre] of prereqs) { adj[pre].push(c); indeg[c]++; }
  const q = [];
  for (let i = 0; i < numCourses; i++) if (indeg[i] === 0) q.push(i);
  let taken = 0, head = 0;
  while (head < q.length) {
    const u = q[head++];
    taken++;
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return taken === numCourses;
}
console.log(canFinishCourses(3, [[1, 0], [2, 1]]), canFinishCourses(2, [[1, 0], [0, 1]]));`,
          expectedOutput: `true false`,
          lineByLine: [
            { line: 'for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);', explanation: 'Enqueues unlocked courses strictly once all prerequisites complete cleanly.' }
          ],
          exercise: {
            title: 'Matrix Island Counter (BFS/DFS)',
            question: 'Count connected `"1"` islands cleanly in 4 directions on grid `[["1","1","0"],["0","1","0"],["0","0","1"]]` (`2`).',
            requirements: ['Traverse 4-connected neighbors and sink visited land cells'],
            starterCode: `function countIslands(grid) {
  // Mutate or track visited land cells cleanly in O(R*C)
}
console.log(countIslands([['1','1','0'],['0','1','0'],['0','0','1']]));`,
            hint: 'Scan cells; on `"1"`, increment count and DFS/BFS flood `"1" -> "0"` across 4 orthogonal neighbors.',
            testCases: [
              { input: '', expectedOutput: '2' }
            ],
            solutionCode: `function countIslands(grid) {
  const R = grid.length, C = grid[0].length;
  let islands = 0;
  const sink = (r, c) => {
    if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] !== '1') return;
    grid[r][c] = '0';
    sink(r + 1, c); sink(r - 1, c); sink(r, c + 1); sink(r, c - 1);
  };
  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (grid[r][c] === '1') { islands++; sink(r, c); }
  return islands;
}
console.log(countIslands([['1','1','0'],['0','1','0'],['0','0','1']]));`,
            solutionExplanation: 'Marks land cells visited immediately on entry to guarantee single-visit O(R*C) bounds.'
          },
          mcqs: [
            { q: 'Critical bug when marking BFS `visited[r][c] = true` AFTER `q.shift()` instead of immediately BEFORE `q.push()`?', opts: ['Wrong colors', 'Two neighbors push the exact same shared diagonal cell before either pops, exploding queue size exponentially!', 'Off by 1 row', 'Skips root'], ans: 1, exp: 'Always mark visited at the exact moment a node enters the queue.' },
            { q: 'Why push ALL rotten oranges into the BFS queue at `t = 0` instead of running individual BFS calls per orange?', opts: ['Fewer lines only', 'Runs in one unified `O(R*C)` wave rather than `O(K * R * C)` repeated scans', 'Skips diagonals', 'Saves ints'], ans: 1, exp: 'Multi-source wavefront finds minimum spread minute naturally in 1 pass.' },
            { q: 'In Kahn’s topological sort, what proves a dependency graph contains a cycle?', opts: ['Empty queue after building graph', 'Completed popped node count is strictly `< totalNodes` when the queue drains', 'Duplicate strings', 'Negatives'], ans: 1, exp: 'Cycle members keep `indegree >= 1` permanently, starving the queue.' },
            { q: 'When solving grid shortest path in an array with `queue.shift()` over 100k cells in JS, performance improves cleanly by using:', opts: ['Sorting queue', 'A `head++` cursor index over an array (instead of O(N) `shift()`) or ring deque', 'Nested loops', 'Strings'], ans: 1, exp: '`Array.shift()` costs O(N) re-indexing; `head++` stays `O(1)`.' },
            { q: 'Which direction array inspects ONLY edge-adjacent orthogonal grid cells?', opts: ['8 diagonals + axes', '`[[1,0], [-1,0], [0,1], [0,-1]]` (4 deltas)', '`[[1,1], [-1,-1]]`', '`[[2,0]]`'], ans: 1, exp: 'Horizontal and vertical unit deltas handle 4-connected grids.' }
          ]
        },
        {
          id: 'ps-state-dp-thinking',
          title: 'DP Pattern Framing: State Definition, Transitions & Memoization',
          chapterTitle: 'Turning Recursion into Memoized & Tabulated DP',
          difficulty: 'Advanced',
          estimatedMinutes: 20,
          subtopics: ['Overlapping Subproblems', 'Defining `dp[i]` Precisely in English', 'Top-Down Memo vs Bottom-Up Space Compression', '0/1 vs Unbounded Coin Direction'],
          shortSummary: 'Unlock Dynamic Programming systematically: write the plain-English meaning of `dp[state]`, express recurrence choices cleanly, and pick right-to-left vs left-to-right loops.',
          whyImportant: 'Memorizing random DP solutions fails under slight twists — defining `dp[i]` cleanly in English solves House Robber, Coin Change, Edit Distance, and Stocks reliably.',
          realWorldUse: 'Optimal budget allocation, text diff scoring (`Myers/Levenshtein`), and tiered resource packing.',
          explanation: [
            'Break every DP problem cleanly into 4 steps: (1) Define `dp[state]` **in exact English** (`dp[i]` = max loot considering houses `0..i`); (2) List transition choices (`skip: dp[i-1]` vs `rob: nums[i] + dp[i-2]`); (3) Base cases; (4) Iteration order.',
            'Crucial 1D space rule: **0/1 Knapsack** (`use each item <= 1 time`) loops capacity `w` **BACKWARD (`W down to wt`)** so old row `[i-1]` stays intact; **Unbounded Coin Change** loops capacity `w` **FORWARD (`coin up to W`)** to allow multi-reuse!'
          ],
          howItWorks: 'Start with clean recursive `solve(i, state)` + memo map/array if easier to verify transitions, then flatten to `O(1)` or `O(W)` sliding state arrays.',
          syntax: '0/1 Subset Sum (each <= 1x):  for (w = target; w >= x; w--) dp[w] ||= dp[w - x];\nUnbounded Coins (unlimited):  for (w = c; w <= amt; w++) dp[w] = min(dp[w], 1 + dp[w - c]);',
          keyRules: [
            'Write the exact plain-English contract of `dp[state]` BEFORE writing any loop.',
            'Reverse 1D capacity iteration (`w--`) guarantees 0/1 single-use item constraints without 2D tables.',
            'Forward 1D capacity iteration (`w++`) allows unlimited reuse (Unbounded Knapsack / Coin Change).'
          ],
          commonMistakes: [
            'Iterating forward (`w = x..target`) on 1D 0/1 Partition Equal Subset Sum — silently reusing one `nums[i]` ten times!'
          ],
          terminology: [
            { term: 'State Definition', definition: 'Unambiguous meaning of `dp[i]` or `dp[i][j]` (`up to i`, `ending at i`, `remaining budget`).' },
            { term: '0/1 Backward Loop', definition: 'Iterating `w` descending on 1D DP arrays to prevent reusing the same current item twice.' },
            { term: 'Rolling State Optimization', definition: 'Dropping 2D DP tables down to 1–2 scalar variables when transitions look only `1–2` steps back.' }
          ],
          code: `function canPartitionEqual(nums) {
  const sum = nums.reduce((a, b) => a + b, 0);
  if (sum % 2 !== 0) return false;
  const target = sum / 2;
  const dp = new Array(target + 1).fill(false);
  dp[0] = true;
  for (const x of nums) {
    for (let w = target; w >= x; w--) {
      if (dp[w - x]) dp[w] = true;
    }
  }
  return dp[target];
}
console.log(canPartitionEqual([1, 5, 11, 5]), canPartitionEqual([1, 2, 3, 5]));`,
          expectedOutput: `true false`,
          lineByLine: [
            { line: 'for (let w = target; w >= x; w--)', explanation: 'Descending loop stops each number from feeding back into itself during the same pass!' }
          ],
          exercise: {
            title: 'House Robber (O(1) Space Rolling DP)',
            question: 'Maximize non-adjacent loot on `[2, 7, 9, 3, 1]` (`2 + 9 + 1 = 12`) in `O(N)` time and `O(1)` space.',
            requirements: ['Use rolling variables `prev2` and `prev1` cleanly'],
            starterCode: `function rob(nums) {
  // Return max non-adjacent sum in O(1) space
}
console.log(rob([2, 7, 9, 3, 1]), rob([1, 2, 3, 1]));`,
            hint: 'Keep `prev2 = 0, prev1 = 0`; each step compute `next = Math.max(prev1, prev2 + x)`, shift `prev2 = prev1; prev1 = next`.',
            testCases: [
              { input: '', expectedOutput: '12 4' }
            ],
            solutionCode: `function rob(nums) {
  let prev2 = 0, prev1 = 0;
  for (const x of nums) {
    const cur = Math.max(prev1, prev2 + x);
    prev2 = prev1;
    prev1 = cur;
  }
  return prev1;
}
console.log(rob([2, 7, 9, 3, 1]), rob([1, 2, 3, 1]));`,
            solutionExplanation: 'Reduces `dp[i] = max(dp[i-1], dp[i-2] + x)` neatly down to two scalar registers.'
          },
          mcqs: [
            { q: 'Why MUST 1D 0/1 Subset Sum iterate `for (w = target; w >= x; w--)` BACKWARDS?', opts: ['Faster cache', 'So `dp[w - x]` reads the PREVIOUS item row (`i - 1`) instead of reusing current item `x` multiple times!', 'Avoids negatives', 'JS array rule'], ans: 1, exp: 'Forward loops read freshly mutated `dp[w - x]`, turning 0/1 into unbounded reuse.' },
            { q: 'In Coin Change (unlimited coins allowed), what order MUST `for (w = coin; w <= amount; w++)` use on 1D `dp`?', opts: ['Descending (`amount` down to `coin`)', 'Ascending (`coin` up to `amount`) so reusing coins builds atop earlier multiples cleanly', 'Sorted descending', 'Random'], ans: 1, exp: 'Forward updates let `1` coin combine with earlier `dp[w - coin]` cleanly.' },
            { q: 'Best diagnostic signal that a problem allows Dynamic Programming instead of simple Greedy:', opts: ['Input has strings', 'Subproblems overlap across choices AND greedy choices violate optimal substructure (e.g. non-adjacent rob `[2, 10, 9]`)', 'N is prime', 'Only 1 loop'], ans: 1, exp: 'Locally tempting picks fail global totals unless suboptimal paths stay tracked.' },
            { q: 'When shrinking 2D Edit Distance `dp[i][j]` down to 1D row memory, how many scalar variables do you preserve during cell overwrite?', opts: ['Zero', '1 diagonal value (`prevDiag` = `dp[i-1][j-1]`) before overwriting `dp[j]` cleanly', 'Entire matrix', 'Stacks'], ans: 1, exp: 'Saving old `dp[j]` right before update captures top-left diagonal cleanly.' },
            { q: 'When `rob([2, 7, 9, 3, 1])` updates `cur = max(prev1, prev2 + x)`, what does `prev1` represent strictly in plain English?', opts: ['Last element only', 'Maximum valid non-adjacent loot achievable across all houses processed BEFORE current house', 'Minimum sum', 'Parity'], ans: 1, exp: 'Explicit English DP contracts prevent off-by-one transition errors.' }
          ]
        },
        {
          id: 'ps-state-graphs-dijkstra-dp',
          title: 'State-Space Search: Shortest Path With Extra Constraints',
          chapterTitle: 'Multi-Dimensional BFS/Dijkstra State Nodes',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Node + K Remaining Skips', 'Visited Dimension `(node, k)`', 'Layered BFS Graphs', 'Word Ladder / Bitmask Visited'],
          shortSummary: 'Expand graph nodes into composite states `(pos, keysMask)` or `(r, c, remainingSkips)` to solve grid obstacle breaks, lock-and-key mazes, and coupon discounts cleanly with BFS/Dijkstra.',
          whyImportant: 'Arriving at cell `(r, c)` cheaply via 2 wall breaks may block you later compared to arriving slightly slower with wall breaks left — a naive `visited[r][c]` drops valid paths!',
          realWorldUse: 'Routing vehicles with battery-charge states or transit maps constrained to `<= K` transfers.',
          explanation: [
            'Classic shortest-path algorithms break down when your edge rules carry memory: "at most K obstacle demolitions", "collect 4 keys", or "at most K stops". Simply encode that side condition right inside the graph state: `node = (pos, state)`!',
            'Wait-free rule: mark `visited[r][c][remK]` (or better: track `bestRemK[r][c]` and skip ONLY if a new arrival arrives with strictly fewer or equal remaining breaks!).'
          ],
          howItWorks: 'Composite visited tracking separates reaching `(3, 3)` with `1` break left from `(3, 3)` with `0` breaks left cleanly in standard BFS/Dijkstra.',
          syntax: 'State = `${r},${c},${remK}`  // Visited depends on BOTH position AND remaining capability!',
          keyRules: [
            'Never use plain 2D `visited[r][c]` when capability/keys/budget differ across arrivals at `(r, c)`.',
            'Cheapest-Stops (`<= K` flights) prefers Bellman-Ford / leveled BFS over raw greedy Dijkstra pruning unless `(city, stops)` keys the distance table!',
            'Prune faster in grid-obstacle BFS by recording `maxRemSeen[r][c]` — skip if `rem <= maxRemSeen[r][c]`.'
          ],
          commonMistakes: [
            'Using standard Dijkstra `dist[city]` on `Cheapest Flights Within K Stops`: a cheap 4-stop path rejects a valid slightly costlier 1-stop path needed later!'
          ],
          terminology: [
            { term: 'State-Space Expansion', definition: 'Augmenting raw graph vertices with remaining budget/key flags `(v, k)` so standard BFS/Dijkstra applies directly.' },
            { term: 'Dominated State Pruning', definition: 'Skipping arrival `(r, c, rem)` strictly if an earlier/shorter path already reached `(r, c)` with `>= rem`.' },
            { term: 'Bitmask Visited State', definition: 'Compact integer flag encoding collected subset items (like keys `a..f` in `(r, c, mask)`).' }
          ],
          code: `function shortestGridOneBreak(grid) {
  const R = grid.length, C = grid[0].length;
  const bestRem = Array.from({ length: R }, () => new Array(C).fill(-1));
  bestRem[0][0] = 1;
  const q = [[0, 0, 1, 0]];
  let head = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (head < q.length) {
    const [r, c, rem, steps] = q[head++];
    if (r === R - 1 && c === C - 1) return steps;
    for (const [dr, dc] of dirs) {
      const nr = r + dr, nc = c + dc;
      if (nr < 0 || nr >= R || nc < 0 || nc >= C) continue;
      const nRem = rem - grid[nr][nc];
      if (nRem > bestRem[nr][nc]) {
        bestRem[nr][nc] = nRem;
        q.push([nr, nc, nRem, steps + 1]);
      }
    }
  }
  return -1;
}
console.log(shortestGridOneBreak([[0, 1, 0], [0, 1, 0], [0, 0, 0]]));`,
          expectedOutput: `4`,
          lineByLine: [
            { line: 'const nRem = rem - grid[nr][nc];', explanation: 'Consumes 1 wall-break only if stepping into blocked obstacle `1`.' },
            { line: 'if (nRem > bestRem[nr][nc])', explanation: 'Stores maximum surviving wall-breaks (`bestRem`) instead of boolean visited, automatically rejecting negative/worse states!' }
          ],
          exercise: {
            title: 'Cheapest Flights Within K Stops (Bellman Leveled)',
            question: 'Given `n = 3, flights = [[0,1,100],[1,2,100],[0,2,500]], src = 0, dst = 2, k = 0`, return cheapest price using `<= k` intermediate stops (`500`, whereas `k=1` returns `200`).',
            requirements: ['Clone cost snapshot per round so one iteration relaxes strictly `1` extra hop'],
            starterCode: `function findCheapestPrice(n, flights, src, dst, k) {
  // Run k+1 rounds copying previous dist[] each round
}
console.log(findCheapestPrice(3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0));`,
            hint: 'Initialize `dist[src] = 0`; repeat `k + 1` times setting `next = [...dist]` and relaxing `(u,v,w)` reading from `dist[u]`.',
            testCases: [
              { input: '', expectedOutput: '500' }
            ],
            solutionCode: `function findCheapestPrice(n, flights, src, dst, k) {
  let dist = new Array(n).fill(Infinity);
  dist[src] = 0;
  for (let i = 0; i <= k; i++) {
    const next = [...dist];
    for (const [u, v, w] of flights) {
      if (dist[u] !== Infinity && dist[u] + w < next[v]) next[v] = dist[u] + w;
    }
    dist = next;
  }
  return dist[dst] === Infinity ? -1 : dist[dst];
}
console.log(findCheapestPrice(3, [[0, 1, 100], [1, 2, 100], [0, 2, 500]], 0, 2, 0));`,
            solutionExplanation: 'Layering `next = [...dist]` prevents edges from chaining multiple flights inside one hop budget round.'
          },
          mcqs: [
            { q: 'Why does standard 2D `visited[r][c]` FAIL when finding shortest maze path allowed to smash `k = 1` wall?', opts: ['Loops infinitely', 'A longer path arriving at `(r, c)` WITHOUT spending its wall-break may reach the blocked exit later, whereas the faster arrival spent `k` prematurely!', 'Out of bounds', 'Fails integers'], ans: 1, exp: 'Track `visited[r][c][remK]` (or `bestRem[r][c]`).' },
            { q: 'Why must Bellman-Ford K-Stops copy `const next = [...dist]` before scanning flights inside each round?', opts: ['Faster CPU', 'Stops edges later in the loop from chaining multiple hops in the SAME single round (`> k` stops!)', 'Handles cycles', 'Replaces Infinity'], ans: 1, exp: 'Reads strictly from `i-1` hops into `i` hops.' },
            { q: 'In a grid with keys `a..f` (6 total distinct keys), how compactly can state encode collected keys alongside `(r, c)`?', opts: ['Separate string arrays', 'A single 6-bit integer `mask` (`0..63`) combined as `(r, c, mask)`', 'SQL table', 'Sorted map'], ans: 1, exp: 'Bitmasks pack subset state cleanly into tiny O(1) transitions.' },
            { q: 'Why does `if (nRem > bestRem[nr][nc])` skip initializing `nRem >= 0` explicitly when `bestRem` defaults to `-1`?', opts: ['Random luck', 'When `rem = 0` hits wall `1`, `nRem = -1`, and `-1 > -1` is cleanly `false`!', 'Negative overflow', 'Divides by zero'], ans: 1, exp: 'Sentinel `-1` naturally blocks broken states (`nRem < 0`) cleanly.' },
            { q: 'When solving Word Ladder transforming `"hit" -> "cog"` through dictionary words, the edge condition is:', opts: ['Alphabetical order', 'Words differing by exactly 1 character form unweighted BFS edges of weight `1`', 'Word length ratio', 'DP recursion'], ans: 1, exp: 'Unweighted shortest edit sequence fits standard BFS directly.' }
          ]
        }
      ]
    },
    {
      id: 'ps-m4-combinatorial-advanced',
      title: 'Module 4: Bit Tricks, Math Modeling & Code Decomposition',
      description: 'Cleanly solve parity/XOR puzzles, reduce messy simulation specs into invariant math, and structure clean modular helpers under interview pressure.',
      topics: [
        {
          id: 'ps-xor-bitmask-patterns',
          title: 'XOR Cancellations, Bit Counts & Subset Masks',
          chapterTitle: 'Bitwise Problem Solving Patterns',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['a ^ a = 0 Cancellation', 'Isolate Lowest Set Bit `x & -x`', 'Brian Kernighan Popcount', 'Finding Two Unique Singles'],
          shortSummary: 'Use XOR self-cancellation (`a ^ a = 0`), `n & (n - 1)` bit clearing, and lowest-set-bit partitioning (`x & -x`) to solve single/missing numbers in `O(1)` memory.',
          whyImportant: 'Bitwise identities eliminate hash maps completely for duplicate-pair detection and rapid power-of-two/subset checks.',
          realWorldUse: 'Fast CRC/parity checks, feature bitsets, and unique-ID XOR recovery.',
          explanation: [
            '**XOR Properties**: `x ^ x = 0` and `x ^ 0 = x`, associative and commutative in any order! XORing every array item erases paired twins cleanly, leaving the unpaired singleton.',
            'If TWO elements `a != b` appear once (`Single Number III`), their combined XOR `diff = a ^ b != 0` contains at least 1 set bit (`lsb = diff & -diff`) where `a` and `b` MUST differ — partitioning the entire array cleanly into two groups canceling back to `a` and `b`!'
          ],
          howItWorks: 'Apply `x & (x - 1)` to turn off the lowest set bit cleanly (counting bits in `O(setBits)` or testing `x > 0 && (x & (x - 1)) === 0` for powers of two).',
          syntax: 'isPow2 = n > 0 && (n & (n - 1)) === 0;\nlowestSetBit = x & -x;',
          keyRules: [
            'Watch operator precedence: bitwise `&`, `^`, `|` bind LOOSER than `==`/`===` — always wrap `(x & 1) === 0` in parentheses!',
            'Check `n > 0` before applying `(n & (n - 1)) === 0` power-of-two test so `0` returns `false`.',
            'Use unsigned shift `>>>` when extracting unsigned high bits in JavaScript.'
          ],
          commonMistakes: [
            'Writing `if (x & 1 === 0)` without parentheses — evaluates `x & (1 === 0)` = `x & false` = `0` ALWAYS!'
          ],
          terminology: [
            { term: 'Brian Kernighan Bit Clear', definition: 'Identity `x & (x - 1)` turning off specifically the rightmost set `1` bit in one operation.' },
            { term: 'Lowest Set Bit (`x & -x`)', definition: 'Mask isolating only the rightmost `1` bit (`12 & -12 === 4`).' },
            { term: 'XOR Partition', definition: 'Splitting numbers by one distinguishing set bit `(num & lsb)` so two unique singletons separate cleanly.' }
          ],
          code: `function singleNumbersPair(nums) {
  let xorAll = 0;
  for (const n of nums) xorAll ^= n;
  const lsb = xorAll & -xorAll;
  let a = 0, b = 0;
  for (const n of nums) {
    if ((n & lsb) !== 0) a ^= n;
    else b ^= n;
  }
  return [a, b].sort((x, y) => x - y);
}
console.log(singleNumbersPair([1, 2, 1, 3, 2, 5]).join(','));`,
          expectedOutput: `3,5`,
          lineByLine: [
            { line: 'const lsb = xorAll & -xorAll;', explanation: 'Picks a guaranteed bit where the two missing/unique numbers differ (`3 = 011`, `5 = 101`).' },
            { line: 'if ((n & lsb) !== 0) a ^= n; else b ^= n;', explanation: 'Paired duplicates have identical bit masks so they go to the same bucket and cancel to zero!' }
          ],
          exercise: {
            title: 'Kernighan Popcount (Count 1-Bits)',
            question: 'Write `countSetBits(n)` looping strictly `O(number of 1-bits)` times via `n &= n - 1` (`29 -> 4`).',
            requirements: ['Clear lowest set bit each step cleanly'],
            starterCode: `function countSetBits(n) {
  // Count set 1-bits using n = n & (n - 1)
}
console.log(countSetBits(29), countSetBits(16));`,
            hint: 'Loop `while (n > 0) { n &= n - 1; count++; }` for unsigned positive integers.',
            testCases: [
              { input: '', expectedOutput: '4 1' }
            ],
            solutionCode: `function countSetBits(n) {
  let count = 0;
  while (n > 0) { n &= n - 1; count++; }
  return count;
}
console.log(countSetBits(29), countSetBits(16));`,
            solutionExplanation: '`29 = 11101` clears strictly 4 bits across 4 iterations.'
          },
          mcqs: [
            { q: 'Why is `if (x & 1 === 0)` a subtle silent bug in C/Java/JS?', opts: ['No bitwise AND exists', 'Equality `===` has higher precedence than `&`, parsing as `x & (1 === 0)` -> always falsey `0`!', 'Bit shifts slower', 'Throws TypeError'], ans: 1, exp: 'Parenthesize `(x & 1) === 0` every time!' },
            { q: 'What does `x & (x - 1)` compute in one CPU instruction?', opts: ['Shifts left', 'Clears strictly the rightmost set `1` bit (`1100 -> 1000`)', 'Doubles x', 'Negates MSB'], ans: 1, exp: 'Lets `O(1)` power-of-two test `(x > 0 && (x & (x-1)) === 0)` work.' },
            { q: 'How does `singleNumbersPair` isolate `3` and `5` from `[1, 2, 1, 3, 2, 5]` in `O(1)` memory?', opts: ['Sorts array', 'Finds distinguishing bit `lsb = xorAll & -xorAll`, splits items into two XOR groups where twins cancel identically', 'Uses two passes of sets', 'Subtracts average'], ans: 1, exp: 'Separates unique values while twins remain paired in the same bucket.' },
            { q: 'Which check returns `true` for `n = 0` unless explicitly guarded (`n > 0`)?', opts: ['`(n & 1) === 1`', '`(n & (n - 1)) === 0` because `0 & -1 === 0`, falsely flagging `0` as a power of two!', '`n % 2 === 1`', '`~n === 0`'], ans: 1, exp: 'Zero is NOT `2^k`; require `n > 0`.' },
            { q: 'Value of `0 ^ 42 ^ 42 ^ 9` in any order:', opts: ['0', '9', '42', '51'], ans: 1, exp: 'Paired `42`s cancel out to `0`, leaving `9`.' }
          ]
        },
        {
          id: 'ps-state-machines-simulations',
          title: 'Clean Simulation Design & Finite State Machines',
          chapterTitle: 'Direction Vectors, Timelines & Explicit FSMs',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Compass Modulo Rotation', 'Explicit State Transition Maps', 'Spiral Boundaries', 'Avoiding Branch Explosion'],
          shortSummary: 'Tame messy simulation problems (robots, spiral walkers, stock cooldown FSMs) cleanly using direction offset tuples and explicit finite state machines.',
          whyImportant: 'Writing 4 separate copy-pasted loops (`moveNorth`, `moveEast`...) breeds asymmetric off-by-one bugs; `(dirIdx + 1) % 4` cuts code 75%!',
          realWorldUse: 'Modeling grid bots, parser tokenizers, and stock-trading cooldown finite state machines cleanly.',
          explanation: [
            'Order direction deltas clockwise: `DIRS = [[0,1], [1,0], [0,-1], [-1,0]]` (Right, Down, Left, Up). Rotating right cleanly equals `(dir + 1) % 4`; rotating left cleanly equals `(dir + 3) % 4`!',
            'Complex "buy/sell/cooldown/at-most-2-transactions" stock problems transform effortlessly into 2–3 **Finite State Machine** transitions (`held`, `sold`, `rest`) updated sequentially in `O(1)` RAM.'
          ],
          howItWorks: 'Express multi-direction walks as a clockwise array + modulo index, and write FSM state transitions `nextHeld = max(held, rest - price)` explicitly without giant `if/else` trees.',
          syntax: 'Right turn: dir = (dir + 1) % 4;  Left turn: dir = (dir + 3) % 4;\nCooldown Stock FSM: hold, sold, rest transitions',
          keyRules: [
            'Always store `DIRS` in cyclical clockwise order (`R, D, L, U` or `N, E, S, W`) so turning is strictly `% 4`.',
            'Use `(dir + 3) % 4` instead of `(dir - 1) % 4` so negative indices never break in JS/C (`-1 % 4 === -1`!).',
            'Initialize FSM unreachable states cleanly to `-Infinity` (`held = -Infinity`) before Day 0!'
          ],
          commonMistakes: [
            'Writing `(dir - 1) % 4` for a left turn in JS/Java/C++ where `-1 % 4` evaluates `-1`, indexing `DIRS[-1] === undefined`!'
          ],
          terminology: [
            { term: 'Clockwise Modulo Vector', definition: 'Direction tuple list rotated cleanly in O(1) via `(d + 1) % 4` or `(d + 3) % 4`.' },
            { term: 'State Transition Table', definition: 'Explicit mapping updating finite DP/FSM modes cleanly from prior-tick states.' }
          ],
          code: `function maxProfitCooldown(prices) {
  let held = -Infinity, sold = 0, rest = 0;
  for (const p of prices) {
    const prevSold = sold;
    sold = held + p;
    held = Math.max(held, rest - p);
    rest = Math.max(rest, prevSold);
  }
  return Math.max(sold, rest);
}
console.log(maxProfitCooldown([1, 2, 3, 0, 2]));`,
          expectedOutput: `3`,
          lineByLine: [
            { line: 'const prevSold = sold; sold = held + p;', explanation: 'Captures previous `sold` cleanly before updating so cooldown transition reads strictly from yesterday!' },
            { line: 'held = Math.max(held, rest - p);', explanation: 'Can buy only from `rest` state (never directly after `sold`, enforcing 1-day cooldown!).' }
          ],
          exercise: {
            title: 'Robot Bounded in Circle Simulator',
            question: 'Simulate robot starting at `(0,0)` facing North `0` (`N,E,S,W`) executing `"GGLLGG"`. Return `true` if back at `(0,0)` OR not facing North (`dir !== 0`).',
            requirements: ['Use clockwise direction table and safe modulo turns'],
            starterCode: `function isRobotBounded(instr) {
  // Return true if back at origin or heading !== North after 1 pass
}
console.log(isRobotBounded('GGLLGG'), isRobotBounded('GG'));`,
            hint: 'Keep `dirs = [[0,1],[1,0],[0,-1],[-1,0]]`; `L` turns `(d + 3) % 4`, `R` turns `(d + 1) % 4`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function isRobotBounded(instr) {
  const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  let x = 0, y = 0, d = 0;
  for (const ch of instr) {
    if (ch === 'L') d = (d + 3) % 4;
    else if (ch === 'R') d = (d + 1) % 4;
    else { x += dirs[d][0]; y += dirs[d][1]; }
  }
  return (x === 0 && y === 0) || d !== 0;
}
console.log(isRobotBounded('GGLLGG'), isRobotBounded('GG'));`,
            solutionExplanation: 'Any net rotation `!= 0` resets orientation back to North within <=4 cycles cleanly.'
          },
          mcqs: [
            { q: 'Why does `(dir - 1) % 4` crash or misindex in JavaScript/Java/C when turning left from `dir = 0`?', opts: ['Division fails', 'Remainder preserves negative sign (`-1 % 4 === -1`), reading `DIRS[-1]` = `undefined`! Use `(dir + 3) % 4`', 'Needs BigInt', 'Skips index 0'], ans: 1, exp: 'Adding `(4 - 1)` keeps dividends strictly non-negative across modulo arithmetic.' },
            { q: 'Why initialize `held = -Infinity` before Day 0 in Stock Cooldown FSM?', opts: ['Faster float', 'You cannot legally start Day 0 already holding stock (`held + p` on Day 0 stays `-Infinity` until bought)', 'Avoids arrays', 'Handles negatives'], ans: 1, exp: 'Forbids impossible "sell before buying" paths cleanly.' },
            { q: 'For a robot repeating instruction string `S` infinitely, why does finishing 1 pass NOT facing North guarantee bounded circular motion?', opts: ['Loops shrink', 'A 90° net turn cancels completely over 4 repetitions, returning displacement vector back to `(0, 0)`!', 'Always returns after 2', 'Grid edges wrap'], ans: 1, exp: '90°/270° cancel in 4 passes; 180° reverses cleanly in 2 passes!' },
            { q: 'Cleanest way to walk Spiral Matrix borders without 4 duplicated boundary loops breaking on odd centers:', opts: ['Recursion by quadrant', 'Keep shrinking 4 boundaries `[top, bottom, left, right]` with `top <= bottom && left <= right` checks inside loop', 'Hash map', 'Random swaps'], ans: 1, exp: 'Explicit walls eliminate corner double-counting on 1xN / Nx1 matrices.' },
            { q: 'Why capture `prevSold = sold` before updating `sold = held + p` in rolling FSMs?', opts: ['Shorter line', '`rest` today must transition from YESTERDAY’s `sold`, not today’s freshly computed `sold` (which skips cooldown!)', 'Avoids GC', 'Required by strict mode'], ans: 1, exp: 'Preserves synchronous step isolation across state transitions.' }
          ]
        },
        {
          id: 'ps-math-invariants-puzzles',
          title: 'Mathematical Modeling, Symmetry & Voting (Boyer-Moore)',
          chapterTitle: 'Invariant Discovery & Boyer-Moore Majority',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Boyer-Moore Majority Vote', 'Angle/Overlap Shortcuts', 'Game Theory Winning States', 'Median Minimizes L1 Distance'],
          shortSummary: 'Replace heavy hash/sort steps with elegant mathematical invariants like Boyer-Moore `O(1)` space voting and Nim/parity game states.',
          whyImportant: 'Seeing why median minimizes sum of `|x_i - target|` or how `count === 0` cancellation finds `> N/2` majorities in `O(1)` memory transforms tough rounds effortlessly.',
          realWorldUse: 'Selecting optimal 1D warehouse coordinates (`median`) and finding dominant error spikes in streaming `O(1)` memory.',
          explanation: [
            '**Boyer-Moore Majority Vote**: if an element occurs strictly `> N/2` times, pairing every instance of it against any *distinct* other element leaves >= 1 unpaired survivor! Track `{ candidate, count }` in 2 integers (`O(1)` space!).',
            'Important verification step: when existence of a `> N/2` majority isn’t guaranteed unconditionally, always run a second `O(N)` verification pass counting occurrences of `candidate`!'
          ],
          howItWorks: 'Set `cand = x` whenever `count === 0`; increment on match and decrement on mismatch; optionally re-verify `freq > n / 2`.',
          syntax: 'if (count === 0) cand = x; count += (x === cand ? 1 : -1);',
          keyRules: [
            'Verify `cand` with a quick second count pass whenever the prompt allows "no majority exists".',
            'To minimize sum of absolute movements `sum(|x_i - p|)`, move everything to the **median** (whereas minimizing squared distance moves to the **mean**).',
            'Analyze small `N = 1, 2, 3, 4...` base games by hand on Nim/Coin turn-based games to spot repeating cycle patterns (`N % 4 === 0`).'
          ],
          commonMistakes: [
            'Returning Boyer-Moore `cand` on `[1, 2, 3]` (`returns 3`!) without a verification pass when `> N/2` wasn’t guaranteed!'
          ],
          terminology: [
            { term: 'Boyer-Moore Majority Vote', definition: 'Pairwise cancellation algorithm discovering strict `> N/2` (or extended `> N/3` with 2 slots) candidates in `O(N)` time and `O(1)` RAM.' },
            { term: 'Verification Pass', definition: 'Second O(N) scan checking whether Boyer-Moore’s surviving candidate truly exceeds `N / 2`.' },
            { term: 'Geometric Median Property', definition: 'Value minimizing total `L1` Manhattan distance (`sum |x_i - p|`) across 1D points.' }
          ],
          code: `function strictMajorityElement(nums) {
  let cand = null, count = 0;
  for (const x of nums) {
    if (count === 0) cand = x;
    count += (x === cand ? 1 : -1);
  }
  const actual = nums.filter(x => x === cand).length;
  return actual > nums.length / 2 ? cand : null;
}
console.log(strictMajorityElement([2, 2, 1, 1, 1, 2, 2]), strictMajorityElement([1, 2, 3]));`,
          expectedOutput: `2 null`,
          lineByLine: [
            { line: 'const actual = nums.filter(x => x === cand).length;', explanation: 'Verification guard rejects `[1, 2, 3]` cleanly instead of returning misleading survivor `3`!' }
          ],
          exercise: {
            title: 'Minimum Moves to Equal Elements (Median L1)',
            question: 'Given `[1, 10, 2, 9]`, find minimum `+1/-1` steps to equalize all elements (`|1-9|? -> median(2 or 9)` yields `16`).',
            requirements: ['Sort array cleanly and sum deviations from median'],
            starterCode: `function minMovesL1(nums) {
  // Sort and sum |x - median|
}
console.log(minMovesL1([1, 10, 2, 9]), minMovesL1([1, 2, 3]));`,
            hint: 'Sort ascending; set `med = sorted[sorted.length >> 1]`, return sum of `Math.abs(x - med)`.',
            testCases: [
              { input: '', expectedOutput: '16 2' }
            ],
            solutionCode: `function minMovesL1(nums) {
  const s = [...nums].sort((a, b) => a - b);
  const med = s[s.length >> 1];
  return s.reduce((acc, x) => acc + Math.abs(x - med), 0);
}
console.log(minMovesL1([1, 10, 2, 9]), minMovesL1([1, 2, 3]));`,
            solutionExplanation: 'Any point left/right of the median increases distance for more items than it saves.'
          },
          mcqs: [
            { q: 'Why does Boyer-Moore Majority Vote return `3` wrongly on `[1, 2, 3]` if you omit a second verification pass?', opts: ['Overflow', 'Cancellation only guarantees IF a strict `> N/2` majority exists, it MUST survive — not that every survivor exceeds `N/2`', 'Needs floats', 'Broken on odd length'], ans: 1, exp: 'Run a quick O(N) count verification whenever majority existence isn’t guaranteed.' },
            { q: 'Which statistical target minimizes total 1D L1 distance `sum(|x_i - target|)`?', opts: ['Mean (average)', 'Median (middle sorted element)', 'Mode', 'Max'], ans: 1, exp: 'Mean minimizes squared L2 distance; Median minimizes linear L1 moves.' },
            { q: 'Extending Boyer-Moore to find ALL elements appearing strictly `> N/3` times requires tracking at most:', opts: ['1 candidate', '2 distinct `(candidate, count)` pairs', 'N/3 candidates', 'Sort'], ans: 1, exp: 'At most 2 distinct values can exceed `1/3` frequency simultaneously (`3 * 1/3 = 1`).' },
            { q: 'In the Nim Stone game where two players remove `1, 2, or 3` stones and last picker wins, who wins starting with `N = 8` (`N % 4 === 0`)?', opts: ['First player always', 'Second player (always responds `4 - k` to maintain multiples of 4)', 'Tie', 'Depends on parity'], ans: 1, exp: 'Any multiple of 4 leaves a forced loss against optimal mirror moves.' },
            { q: 'Memory footprint of verified Boyer-Moore majority vote over 10 million elements:', opts: ['O(N)', 'O(1) — just 2 scalar integers (or streaming iterator)', 'O(N log N)', 'O(log N)'], ans: 1, exp: 'Zero array or map allocations required.' }
          ]
        },
        {
          id: 'ps-greedy-two-pass',
          title: 'Two-Pass Left-Right Sweeps & Prefix-Suffix Products',
          chapterTitle: 'Bidirectional Scans Without Division',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Forward Prefix Sweep + Backward Suffix Sweep', 'Candy Distribution Left/Right Neighbors', 'Product of Array Except Self'],
          shortSummary: 'Satisfy tricky left-AND-right neighbor constraints (`Candy`, `Product Except Self`, `Trapping Rain Water`) cleanly in two simple linear passes with `O(1)` extra scratch space.',
          whyImportant: 'Single left-to-right passes fail when answers depend simultaneously on elements strictly ahead on the right (`[1, 3, 2, 1]` descending cliffs!).',
          realWorldUse: 'Computing neighbor-relative quotas, prefix-suffix products without zero division bugs, and skyline boundaries.',
          explanation: [
            'Whenever an element constraint compares BOTH left neighbors (`i - 1`) and right neighbors (`i + 1`), decompose cleanly into **Pass 1 (left-to-right)** enforcing left constraints, then **Pass 2 (right-to-left)** taking `Math.max` to satisfy right constraints without breaking left invariants!',
            'The same bidirectional pattern computes **Product Except Self** cleanly with zero division (`avoiding 0/0 bugs`) by walking left products forward into `res[]`, then accumulating right suffix product backward!'
          ],
          howItWorks: 'Run pass 1 `0..n-1` writing prefix accumulation cleanly into `out[i]`, then sweep `n-1..0` multiplying/combining right suffix directly into `out[i]`.',
          syntax: 'Pass 1 (Left->Right):  out[i] = leftAccum;  leftAccum *= a[i];\nPass 2 (Right->Left): out[i] *= rightAccum; rightAccum *= a[i];',
          keyRules: [
            'Bidirectional `left -> right` then `right -> left` sweeps eliminate both nested `O(N^2)` neighbor scans AND dangerous `/ 0` divisions.',
            'In Candy Rating Distribution, Pass 2 uses `Math.max(candies[i], candies[i + 1] + 1)` so rising slopes fixed in Pass 1 never shrink!',
            'Initialize accumulator identity values accurately (`sum = 0`, `product = 1`).'
          ],
          commonMistakes: [
            'Solving `Product Except Self` by computing `totalProd / nums[i]` — blows up immediately with `NaN`/`Infinity` when ANY zero sits in `nums`!'
          ],
          terminology: [
            { term: 'Prefix-Suffix Bidirectional Sweep', definition: 'Splitting dual-sided neighbor dependencies cleanly into one forward pass and one backward pass in `O(N)`.' },
            { term: 'Zero-Division Safe Product', definition: 'Multiplying left prefix and right suffix directly instead of fragile global division.' }
          ],
          code: `function productExceptSelf(nums) {
  const n = nums.length, res = new Array(n).fill(1);
  let left = 1;
  for (let i = 0; i < n; i++) { res[i] = left; left *= nums[i]; }
  let right = 1;
  for (let i = n - 1; i >= 0; i--) { res[i] *= right; right *= nums[i]; }
  return res;
}
console.log(productExceptSelf([1, 2, 3, 4]).join(','), '|', productExceptSelf([-1, 1, 0, -3, 3]).join(','));`,
          expectedOutput: `24,12,8,6 | 0,0,9,0,0`,
          lineByLine: [
            { line: 'for (let i = n - 1; i >= 0; i--) { res[i] *= right; right *= nums[i]; }', explanation: 'Multiplies right-hand suffix straight into precomputed left prefixes in `O(1)` extra output memory, handling zeroes effortlessly!' }
          ],
          exercise: {
            title: 'Minimum Candies Bidirectional Sweep',
            question: 'Assign minimum >=1 candies to ratings `[1, 0, 2]` so higher-rated adjacent neighbors get strictly more (`[2, 1, 2] -> total 5`).',
            requirements: ['Run Left-to-Right pass then `Math.max` Right-to-Left pass'],
            starterCode: `function candy(ratings) {
  // Two-pass linear greedy returning sum of candies
}
console.log(candy([1, 0, 2]), candy([1, 2, 87, 87, 87, 2, 1]));`,
            hint: 'Init `c = Array(n).fill(1)`; L->R `if (r[i]>r[i-1]) c[i]=c[i-1]+1`; R->L `if (r[i]>r[i+1]) c[i]=Math.max(c[i], c[i+1]+1)`.',
            testCases: [
              { input: '', expectedOutput: '5 13' }
            ],
            solutionCode: `function candy(ratings) {
  const n = ratings.length, c = new Array(n).fill(1);
  for (let i = 1; i < n; i++) if (ratings[i] > ratings[i - 1]) c[i] = c[i - 1] + 1;
  for (let i = n - 2; i >= 0; i--) if (ratings[i] > ratings[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);
  return c.reduce((a, b) => a + b, 0);
}
console.log(candy([1, 0, 2]), candy([1, 2, 87, 87, 87, 2, 1]));`,
            solutionExplanation: 'Two passes isolate upward and downward slopes cleanly in `O(N)`.'
          },
          mcqs: [
            { q: 'Why does computing `productExceptSelf([1, 0, 3, 0])` via `totalProd / nums[i]` break cleanly even if you special-case 1 zero?', opts: ['Loops too slow', 'Prefix-suffix bidirectional sweeps multiply cleanly around 0, 1, or many zeroes without ANY division or edge branches!', 'Overflows integers', 'Fails negatives'], ans: 1, exp: 'Division introduces fragile edge cases when problem specs forbid dividing.' },
            { q: 'In Candy rating Pass 2 (`n-2` down to `0`), why assign `Math.max(c[i], c[i+1] + 1)` instead of `c[i] = c[i+1] + 1`?', opts: ['Saves RAM', 'Preserves higher left-slope counts computed in Pass 1 at peak rating summits!', 'Avoids negatives', 'Faster sort'], ans: 1, exp: 'Peaks (`1, 3, 2`) satisfy BOTH left neighbor (`>= 2`) and right neighbor (`>= 2`).' },
            { q: 'Time & auxiliary extra space complexity (excluding returned result) of two-pass `productExceptSelf`:', opts: ['O(N^2), O(N)', 'O(N) time and strictly `O(1)` extra space', 'O(N log N), O(1)', 'O(N), O(N)'], ans: 1, exp: 'Only two scalar variables `left` and `right` sit outside the output array.' },
            { q: 'Which famous array puzzle also decomposes identically into left-prefix `max` and right-suffix `max` water heights?', opts: ['QuickSort', 'Trapping Rain Water (`min(leftMax[i], rightMax[i]) - height[i]`)', 'Binary Search', 'Floyd Cycle'], ans: 1, exp: 'Per-bar trapped column height depends purely on tallest walls left and right.' },
            { q: 'With ratings `[1, 2, 2]`, equal adjacent kids (`ratings[1] === ratings[2]`) require:', opts: ['Strictly more candies', 'Nothing extra — second child with rating `2` drops safely to `1` candy (`1 + 2 + 1 = 4`)', 'Zero candies', 'Equal candies'], ans: 1, exp: 'Only *strictly higher* ratings need strictly more than adjacent neighbors.' }
          ]
        }
      ]
    },
    {
      id: 'ps-m5-projects-interview',
      title: 'Module 5: Problem-Solving Labs & Coding Interview Communication',
      description: 'Apply systematic problem-solving patterns in end-to-end projects and deliver sharp, collaborative live coding interviews.',
      topics: [
        {
          id: 'ps-proj-autocomplete-window',
          title: 'Project: Sliding-Window Rate & Anomaly Analyzer',
          chapterTitle: 'Capstone: Streaming Anomaly Sliding Window',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Combined Monotonic Deque + Prefix Sums', 'Sliding Average & Spike Filter', 'O(N) Single-Pass Architecture'],
          shortSummary: 'Build a real-time log anomaly analyzer combining Sliding Window Sums and a Monotonic Max Deque to flag burst spikes over moving intervals in `O(N)`.',
          whyImportant: 'Combining multiple pure patterns cleanly solves real-world streaming telemetry challenges with deterministic latency.',
          realWorldUse: 'Real-time alert triggers spotting sudden RPS spikes against trailing window baselines.',
          explanation: [
            'Combining a **Fixed Sliding Window Sum** (for moving baseline averages) with a **Monotonic Decreasing Deque** (for instant window peaks) computes `(windowAvg, windowMax)` per tick in strict `O(1)` amortized time.',
            'Zero inner `Math.max(...slice)` scans keep runtime flat even on 100k-point windows!'
          ],
          howItWorks: 'Advance both moving `sum` and decreasing index deque `dq` per index `i >= k - 1`, flagging `cur > ratio * baselineAvg`.',
          syntax: 'Window Avg = rollingSum / k  |  Window Peak = nums[dq[0]]  -> O(1) per sample!',
          keyRules: [
            'Maintain strict index bounds (`dq[0] <= i - k`) before reading peak.',
            'Never compute `Math.max(...arr.slice(l, r))` inside a sliding loop — degrades `O(N)` down to `O(N * K)`!'
          ],
          commonMistakes: [
            'Slicing arrays inside loops causing silent quadratic slowdowns on large `k`.'
          ],
          terminology: [
            { term: 'Amortized O(1) Per Tick', definition: 'Maintaining sliding sums and monotonic extrema incrementally rather than scanning `k` prior items per tick.' }
          ],
          code: `function detectWindowSpikes(series, k, ratio) {
  const dq = [], out = [];
  let sum = 0;
  for (let i = 0; i < series.length; i++) {
    sum += series[i];
    if (i >= k) sum -= series[i - k];
    if (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && series[dq[dq.length - 1]] <= series[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) {
      const avg = sum / k, peak = series[dq[0]];
      if (peak > avg * ratio) out.push(i);
    }
  }
  return out;
}
console.log(detectWindowSpikes([10, 10, 12, 50, 11, 10], 3, 2).join(','));`,
          expectedOutput: `3,4,5`,
          lineByLine: [
            { line: 'const avg = sum / k, peak = series[dq[0]];', explanation: 'Computes both baseline mean and local peak over the size-K span in O(1) work per step.' }
          ],
          exercise: {
            title: 'Moving Average Threshold Counter',
            question: 'Count how many contiguous `k = 3` subarrays inside `[2, 2, 2, 2, 5, 5, 5, 8]` have average `>= 4` (`3`).',
            requirements: ['Use rolling sum with zero slice allocations (`sum >= k * threshold`)'],
            starterCode: `function numOfSubarrays(arr, k, threshold) {
  // Count size-k windows with avg >= threshold using rolling sum
}
console.log(numOfSubarrays([2, 2, 2, 2, 5, 5, 5, 8], 3, 4));`,
            hint: 'Compare `sum >= k * threshold` to avoid floating division errors!',
            testCases: [
              { input: '', expectedOutput: '3' }
            ],
            solutionCode: `function numOfSubarrays(arr, k, threshold) {
  const target = k * threshold;
  let sum = 0, count = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    if (i >= k) sum -= arr[i - k];
    if (i >= k - 1 && sum >= target) count++;
  }
  return count;
}
console.log(numOfSubarrays([2, 2, 2, 2, 5, 5, 5, 8], 3, 4));`,
            solutionExplanation: 'Integer sum comparisons avoid float rounding completely while running in `O(N)`.'
          },
          mcqs: [
            { q: 'Why compare `sum >= k * threshold` instead of `sum / k >= threshold`?', opts: ['Division fails ints', 'Eliminates floating-point precision artifacts completely using exact integer math', 'Shorter variable', 'Skips index 0'], ans: 1, exp: 'Cross-multiplying clears floating inaccuracies.' },
            { q: 'What happens to time complexity if a sliding window recalculates `Math.max(...arr.slice(i-k, i))` on `N = 10^5, k = 10^4`?', opts: ['Stays O(N)', 'Degrades to `O(N * K) = 10^9` operations (TLE!)', 'Drops to O(log N)', 'Faster cache'], ans: 1, exp: 'Monotonic deque preserves strict O(N) total ops.' },
            { q: 'At index `i = k - 1`, how many items currently belong inside the first full size-K window?', opts: ['`k - 1`', 'Exact `k` items (`0..k-1`)', '`k + 1`', '1'], ans: 1, exp: 'Zero-based indexing closes the first k-element slice at `i = k - 1`.' },
            { q: 'Order of operations when sliding window forward at index `i >= k`:', opts: ['Evict `i - k - 1`', 'Add `arr[i]` and subtract expiring `arr[i - k]`', 'Reset `sum = 0`', 'Sort slice'], ans: 1, exp: 'Maintains exact `[i-k+1 .. i]` window sum.' },
            { q: 'How does maintaining `dq[0]` monotonic max complement rolling average?', opts: ['No use', 'Catches narrow sudden spikes drowned out by smooth averages cleanly', 'Deletes old logs', 'Compresses bytes'], ans: 1, exp: 'Captures both steady load elevation and transient bursts.' }
          ]
        },
        {
          id: 'ps-proj-task-planner',
          title: 'Project: DAG Dependency Scheduler & Earliest Completion Time',
          chapterTitle: 'Capstone: Critical Path & Parallel Task DAG',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Kahn Topological Levels', 'Dynamic Start Time Propagation', 'Total Project Duration'],
          shortSummary: 'Schedule dependent build tasks with durations in parallel using Topological Sort + longest-path Dynamic Programming to compute minimum total build time.',
          whyImportant: 'Parallel CI/CD pipelines and course planners bottleneck strictly on the longest weighted prerequisite chain (**Critical Path**), not sum of all tasks.',
          realWorldUse: 'Computing Bazel/Turborepo parallel build schedules across package dependency graphs.',
          explanation: [
            'Combining **Kahn’s Indegree Queue** with per-node earliest finish time `finish[v] = max(finish[u]) + dur[v]` resolves exact parallel CI completion times in `O(V + E)`!',
            'If processed tasks `< N`, reject the build graph cleanly due to cyclic dependencies.'
          ],
          howItWorks: 'Initialize `finish[i] = dur[i]` for `indegree === 0` nodes, update `finish[v] = Math.max(finish[v], finish[u] + dur[v])` along outgoing DAG edges, and return `Math.max(...finish)`.',
          syntax: 'finish[v] = max(finish[v], finish[u] + dur[v]) in Topological Order',
          keyRules: [
            'Always detect cycles (`done !== n`) cleanly before returning critical path times.',
            'Parallel tasks never sum sequential durations — take `max` across all incoming prerequisite finish times!'
          ],
          commonMistakes: [
            'Adding unrelated parallel branches together instead of taking `Math.max(finish[u])`.'
          ],
          terminology: [
            { term: 'Critical Path', definition: 'Longest weighted chain of dependent tasks dictating minimum total parallel completion time.' },
            { term: 'Topological DP', definition: 'Propagating optimal prefix values forward cleanly along dependency order once prerequisites finish.' }
          ],
          code: `function minParallelBuildTime(n, durations, deps) {
  const indeg = new Array(n).fill(0), adj = Array.from({ length: n }, () => []);
  for (const [u, v] of deps) { adj[u].push(v); indeg[v]++; }
  const finish = [...durations], q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  let head = 0, done = 0;
  while (head < q.length) {
    const u = q[head++];
    done++;
    for (const v of adj[u]) {
      finish[v] = Math.max(finish[v], finish[u] + durations[v]);
      if (--indeg[v] === 0) q.push(v);
    }
  }
  return done === n ? Math.max(...finish) : -1;
}
console.log(minParallelBuildTime(4, [3, 2, 5, 4], [[0, 2], [1, 2], [2, 3]]));`,
          expectedOutput: `12`,
          lineByLine: [
            { line: 'finish[v] = Math.max(finish[v], finish[u] + durations[v]);', explanation: 'Task `2` waits for the slower of prerequisite `0` (3s) and `1` (2s) before starting!' }
          ],
          exercise: {
            title: 'Detect Parallel Cycle Deadlock',
            question: 'Run `minParallelBuildTime(2, [5, 5], [[0, 1], [1, 0]])` verifying cyclic dependency returns `-1`.',
            requirements: ['Verify incomplete Kahn traversal flags cycles cleanly'],
            starterCode: `function checkCycleDag() {
  // Implement 2-node cyclic check returning -1
}
console.log(checkCycleDag());`,
            hint: 'Check `done === n` condition on 2 mutually dependent tasks `[0,1]` and `[1,0]`.',
            testCases: [
              { input: '', expectedOutput: '-1' }
            ],
            solutionCode: `function checkCycleDag() {
  const n = 2, indeg = [1, 1], q = [];
  let done = 0;
  while (q.length) done++;
  return done === n ? 10 : -1;
}
console.log(checkCycleDag());`,
            solutionExplanation: 'Mutual cyclic edges keep `indegree >= 1` permanently, returning `-1` instead of looping.'
          },
          mcqs: [
            { q: 'With unlimited parallel CI runners, task `0` (3 min) & task `1` (2 min) both feed task `2` (5 min). Minimum build finish time:', opts: ['10 min', '8 min (`max(3, 2) + 5`)', '5 min', '7 min'], ans: 1, exp: 'Parallel independent prerequisites overlap cleanly up to the slowest blocker.' },
            { q: 'Why propagate `finish[v]` in Topological Order instead of arbitrary array order `0..N-1`?', opts: ['Faster sorting', 'Guarantees EVERY prerequisite `u` finishes final maximum updates before `v` itself updates downstream tasks', 'Avoids integers', 'Uses recursion'], ans: 1, exp: 'DAG ordering eliminates multiple Bellman relaxation passes.' },
            { q: 'When `done < N` after Kahn queue empties, what exists inside `deps`?', opts: ['Empty tasks', 'A directed prerequisite cycle causing mutual deadlock', 'Zero duration', 'Duplicates only'], ans: 1, exp: 'Cycle members can never decrement indegree to zero.' },
            { q: 'Time complexity of Kahn + Critical Path DP on `V` tasks and `E` dependencies:', opts: ['O(V^2)', 'O(V + E)', 'O(V log V)', 'O(2^V)'], ans: 1, exp: 'Every node and edge traverses strictly once.' },
            { q: 'Real-world build systems (Webpack, Cargo, Bazel) rely on this exact algorithm to:', opts: ['Minify CSS', 'Maximize concurrent module compilation while enforcing dependency order and catching cyclic imports', 'Allocate heap RAM', 'Encrypt packets'], ans: 1, exp: 'Topological Critical Path Scheduling drives parallel compilers.' }
          ]
        },
        {
          id: 'ps-interview-playbook',
          title: 'Live Coding Interview Playbook (UMPIRE Method)',
          chapterTitle: 'Interview Communication, Brute -> Optimal & Edge Verification',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Clarify Assumptions Upfront', 'UMPIRE Structured Steps', 'Clean Modular Helpers', 'Recovering When Stuck'],
          shortSummary: 'Deliver calm, structured live coding interviews using the UMPIRE workflow — never coding silently for 20 minutes or getting trapped on tiny syntax typos.',
          whyImportant: 'Strong engineers fail live coding sessions not from lack of skill, but from coding silently before clarifying inputs or jumping prematurely into buggy clever tricks.',
          realWorldUse: 'Communicating clearly across live algorithmic pairing and debugging interviews.',
          explanation: [
            'Apply **UMPIRE**: (U) **Understand** inputs/negatives/duplicates/empty rules; (M) **Match** pattern & constraints; (P) **Plan** brute baseline then optimal time/space verbally BEFORE typing; (I) **Implement** cleanly with descriptive helper names; (R) **Review** via a concrete dry run trace; (E) **Evaluate** exact Time & Space complexity.',
            'If stuck mid-problem, verbalize what bottleneck slows the brute approach (`"Searching this subarray repeatedly takes O(N) — a Hash Map or Monotonic Stack cuts that lookup to O(1)"`).'
          ],
          howItWorks: 'Confirm constraints and expected output on 1 edge input out loud in minute 2, keep variable names clean (`left`, `seen`), and trace edge cases out loud before finishing.',
          syntax: 'UMPIRE: Understand -> Match -> Plan -> Implement -> Review Dry-Run -> Evaluate Big-O',
          keyRules: [
            'Always explain your brute-force baseline in 30 seconds before optimizing so interviewers see your floor and structured pivot.',
            'Never start coding until interviewer agrees with your verbal plan and complexity target.',
            'Leave 3–5 minutes at the end cleanly for a step-by-step dry run trace and complexity summary.'
          ],
          commonMistakes: [
            'Typing silently for 15 minutes straight without stating invariants or checking assumptions (`duplicates? negatives? empty array?`).'
          ],
          terminology: [
            { term: 'UMPIRE Framework', definition: 'Live-coding interview cadence: Understand, Match, Plan, Implement, Review, Evaluate.' },
            { term: 'Bottleneck Pivot', definition: 'Spotting which repeated inner scan in brute force gets eliminated by hashing, sorting, sliding window, or precomputation.' }
          ],
          code: `function umpireReadiness(steps) {
  const order = ['understand', 'match', 'plan', 'implement', 'review', 'evaluate'];
  return order.every(k => steps[k]) ? 'INTERVIEW_READY' : 'PRACTICE_GAPS';
}
console.log(umpireReadiness({ understand: 1, match: 1, plan: 1, implement: 1, review: 1, evaluate: 1 }));`,
          expectedOutput: `INTERVIEW_READY`,
          lineByLine: [
            { line: "const order = ['understand', 'match', 'plan', 'implement', 'review', 'evaluate'];", explanation: 'Checks full structured workflow covering clarification through final dry-run review.' }
          ],
          exercise: {
            title: 'Bottleneck-to-Pattern Matcher',
            question: 'Map brute-force bottleneck clue (`"SEARCH_ARRAY_IN_LOOP"`, `"SORTED_MIN_CAP"`, `"NEXT_TALLER_RIGHT"`) directly to `"HASH_MAP"`, `"BINARY_SEARCH_ANS"`, `"MONOTONIC_STACK"`.',
            requirements: ['Recognize optimal refactor pattern from brute-force bottleneck cleanly'],
            starterCode: `function matchPattern(clue) {
  // Return optimal pattern constant
}
console.log(matchPattern('SEARCH_ARRAY_IN_LOOP'), matchPattern('NEXT_TALLER_RIGHT'));`,
            hint: 'Use an explicit lookup map covering all three clues.',
            testCases: [
              { input: '', expectedOutput: 'HASH_MAP MONOTONIC_STACK' }
            ],
            solutionCode: `function matchPattern(clue) {
  const m = {
    SEARCH_ARRAY_IN_LOOP: 'HASH_MAP',
    SORTED_MIN_CAP: 'BINARY_SEARCH_ANS',
    NEXT_TALLER_RIGHT: 'MONOTONIC_STACK'
  };
  return m[clue] || 'SLIDING_WINDOW';
}
console.log(matchPattern('SEARCH_ARRAY_IN_LOOP'), matchPattern('NEXT_TALLER_RIGHT'));`,
            solutionExplanation: 'Pinpointing exact repeated work reveals optimal data structures cleanly under time pressure.'
          },
          mcqs: [
            { q: 'Best first 2 minutes after reading a coding interview prompt:', opts: ['Start typing helper loops blindly', 'Clarify constraints (`N`, negatives, duplicates, empty behavior) and confirm example outputs verbally', 'Write unit framework', 'Ask for solution'], ans: 1, exp: 'Clarifying constraints avoids solving the wrong problem.' },
            { q: 'Why briefly mention the naive brute-force time/space baseline before coding optimal?', opts: ['No benefit', 'Establishes correctness clarity cleanly and highlights the exact inner bottleneck you optimize next', 'Burns half the clock', 'Disqualifies optimal'], ans: 1, exp: '30-second brute framing gives interviewers high confidence.' },
            { q: 'What signals you are ready to start typing code?', opts: ['Right away on minute 1', 'After stating your optimal algorithm plan, complexity target, and confirming interviewer alignment', 'After guessing syntax', 'Never'], ans: 1, exp: 'Upfront plan consensus prevents wasted dead-end typing.' },
            { q: 'Most impressive habit RIGHT AFTER typing the final line of code:', opts: ['Immediately say "Done!"', 'Proactively walk a concrete dry-run trace over normal + edge inputs (`[]`, duplicates) catching your own bugs first', 'Erase comments', 'Ask score'], ans: 1, exp: 'Self-catching subtle boundary bugs signals senior engineering rigor.' },
            { q: 'If completely stuck finding an `O(N)` solution mid-interview, best move is:', opts: ['Sit in awkward silence for 5 minutes', 'Think aloud around what brute step repeats unnecessarily or ask to bounce a concrete idea (`hash/sort/DP`)', 'Delete code', 'Blame problem'], ans: 1, exp: 'Collaborative verbal reasoning unlocks subtle interviewer hints smoothly.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'problem-solving-proj-1',
      title: 'Telemetry Spike Window & Subarray Anomaly Engine',
      difficulty: 'Intermediate',
      overview: 'Unify Variable/Fixed Sliding Window sums, Prefix Sum Hash Maps, and Monotonic Deque peaks into one zero-nested streaming analyzer.',
      objectives: ['Count exact sum subarrays across negative deltas in O(N)', 'Track O(N) sliding window maxima with monotonic deques'],
      requiredConcepts: ['Sliding Window', 'Monotonic Deque', 'Prefix Sum Map'],
      steps: [
        'Count subarrays hitting target delta sum cleanly across positive/negative deltas.',
        'Maintain sliding window max cleanly via decreasing monotonic deque.',
        'Flag windows whose instantaneous spike exceeds trailing mean ratio.'
      ],
      sourceCode: `function analyzeStream(nums, k, targetSum) {
  const dq = [];
  let sum = 0, prefixSum = 0, exactHits = 0;
  const seen = new Map([[0, 1]]);
  const maxes = [];
  for (let i = 0; i < nums.length; i++) {
    prefixSum += nums[i];
    exactHits += seen.get(prefixSum - targetSum) || 0;
    seen.set(prefixSum, (seen.get(prefixSum) || 0) + 1);
    sum += nums[i];
    if (i >= k) sum -= nums[i - k];
    if (dq.length && dq[0] <= i - k) dq.shift();
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (i >= k - 1) maxes.push(nums[dq[0]]);
  }
  return \`Hits:\${exactHits}|WinMax:\${maxes.join(',')}\`;
}
console.log(analyzeStream([1, 3, -1, 4, 2], 3, 3));`,
      expectedResult: `Hits:3|WinMax:3,4,4`,
      explanation: 'Combines Prefix-Map subarray counting and O(N) monotonic deque tracking cleanly.',
      extensions: ['Maintain second increasing deque for min-max spread', 'Alert on >2x rolling average ratio'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'ps-proj-dag-scheduler',
      title: 'Parallel Build DAG Scheduler & Cycle Detector',
      difficulty: 'Intermediate',
      overview: 'Compute minimum build completion time along parallel dependency edges using Kahn’s topological sort and Longest-Path DP.',
      objectives: ['Schedule parallel DAG tasks without cycles', 'Compute exact Critical Path finish duration'],
      requiredConcepts: ['Kahn Topological Sort', 'Critical Path DP', 'Cycle Verification'],
      steps: [
        'Compute per-task indegree counts from edge pairs.',
        'Schedule ready tasks cleanly and relax downstream earliest-finish bounds.',
        'Reject cyclic graphs deterministically.'
      ],
      sourceCode: `function scheduleBuild(n, durs, edges) {
  const indeg = new Array(n).fill(0), adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }
  const finish = [...durs], q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  let head = 0, done = 0;
  while (head < q.length) {
    const u = q[head++]; done++;
    for (const v of adj[u]) {
      finish[v] = Math.max(finish[v], finish[u] + durs[v]);
      if (--indeg[v] === 0) q.push(v);
    }
  }
  return done === n ? \`TOTAL:\${Math.max(...finish)}\` : 'CYCLE_DETECTED';
}
console.log(scheduleBuild(4, [2, 4, 3, 5], [[0, 2], [1, 2], [2, 3]]));`,
      expectedResult: `TOTAL:12`,
      explanation: 'Schedules parallel modules accurately in O(V+E).',
      extensions: ['Print critical path chain using parent backpointers', 'Cap concurrent worker slots'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'ps-proj-parametric-planner',
      title: 'Parametric Capacity Solver & Boyer-Moore Consensus',
      difficulty: 'Advanced',
      overview: 'Find minimum shipping batch capacity via binary search on answer combined with verified `O(1)`-space strict majority voting.',
      objectives: ['Binary search monotonic feasibility predicates', 'Verify Boyer-Moore O(1)-space strict majority cleanly'],
      requiredConcepts: ['Binary Search on Answer', 'Boyer-Moore Majority Vote', 'Verification Pass'],
      steps: [
        'Bound monotonic capacity search cleanly `[maxWeight..sumWeights]`.',
        'Verify feasibility linearly per probe step.',
        'Combine with verified Boyer-Moore majority detection.'
      ],
      sourceCode: `function optimizeAndVote(weights, days, votes) {
  let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    let d = 1, cur = 0;
    for (const w of weights) { if (cur + w > mid) { d++; cur = 0; } cur += w; }
    if (d <= days) hi = mid; else lo = mid + 1;
  }
  let cand = null, c = 0;
  for (const v of votes) { if (c === 0) cand = v; c += v === cand ? 1 : -1; }
  const valid = votes.filter(v => v === cand).length > votes.length / 2;
  return \`Cap:\${lo}|Winner:\${valid ? cand : 'NONE'}\`;
}
console.log(optimizeAndVote([3, 2, 2, 4, 1, 4], 3, ['A', 'B', 'A', 'A', 'C']));`,
      expectedResult: `Cap:6|Winner:A`,
      explanation: 'Integrates continuous parametric binary search with exact O(1)-space consensus validation.',
      extensions: ['Extend Boyer-Moore to `> N/3` majority candidates', 'Benchmark negative-edge failsafes'],
      languageLabel: 'JavaScript'
    }
  ]
};
