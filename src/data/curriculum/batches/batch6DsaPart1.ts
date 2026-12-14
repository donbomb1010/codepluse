import type { RichModuleInput } from '../richTopicBuilder';

export const batch6DsaPart1Modules: RichModuleInput[] = [
  {
    id: 'dsa-m1-foundations',
    title: 'Module 1: Complexity Analysis, Arrays, Strings & Core Patterns',
    description: 'Master Big O complexity analysis, memory-contiguous arrays, strings, prefix sums, two pointers, sliding window, and O(1) hash maps with step-by-step dry runs.',
    topics: [
      {
        id: 'dsa-what-is-ds',
        title: 'What Is a Data Structure? Big O & Memory Tradeoffs',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Memory layout & access time', 'Big O Time vs Space', 'Common complexity classes (O(1) to O(2^n))', 'Step-by-step dry runs'],
        shortSummary: 'Choose how data is organized in memory so lookups, insertions, and traversals scale smoothly to millions of records.',
        whyImportant: 'Switching from an O(n^2) nested scan to an O(n) Hash Map drops execution time on 100,000 items from ~10 seconds down to under 5 milliseconds.',
        realWorldUse: 'Feed ranking engines, router lookup tables, database indexes, and deduplicating real-time event streams.',
        explanation: [
          'A **Data Structure** defines how elements sit in RAM (contiguous arrays vs pointer-linked nodes vs hashed buckets), directly governing Time and Space complexity.',
          '**Big O notation** describes worst-case growth rate as input size `N` grows (`O(1) < O(log N) < O(N) < O(N log N) < O(N^2)`), ignoring constant factors so algorithms compare cleanly across hardware.'
        ],
        howItWorks: 'Dry-run rule: count dominant operations relative to `N` — single pass `for (i < n)` = `O(N)`, nested `i, j < n` = `O(N^2)`, halving range each step = `O(log N)`.',
        syntax: '// Constant: arr[idx] -> O(1)\n// Linear: for (let i = 0; i < n; i++) -> O(N)',
        keyRules: [
          'Always read input constraints first (`N <= 10^5` typically requires `O(N)` or `O(N log N)`, never `O(N^2)`)',
          'Drop lower-order terms and constant coefficients (`3N^2 + 5N + 7` simplifies to `O(N^2)`)',
          'Report auxiliary Space Complexity separately from the input array itself'
        ],
        commonMistakes: [
          'Calling `.includes()` or `.indexOf()` inside a loop and mistakenly calling the solution `O(N)` instead of `O(N^2)`',
          'Ignoring string concatenation `str += ch` inside tight loops in immutable-string languages'
        ],
        terminology: [
          { term: 'Time Complexity (Big O)', definition: 'Upper-bound growth rate of operations executed as input size N approaches infinity.' },
          { term: 'Auxiliary Space', definition: 'Extra working memory allocated by the algorithm beyond holding the initial input.' }
        ],
        code: `function findMax(nums) {
  let maxVal = nums[0]; // O(1) space
  for (let i = 1; i < nums.length; i++) { // O(N) time
    if (nums[i] > maxVal) maxVal = nums[i];
  }
  return maxVal;
}
console.log('Max:', findMax([14, 42, 7, 91, 23]));`,
        expectedOutput: `Max: 91`,
        lineByLine: [
          { line: 'let maxVal = nums[0];', explanation: 'Tracks running maximum in O(1) auxiliary space.' },
          { line: 'for (let i = 1; i < nums.length; i++)', explanation: 'Dry run: 14 -> 42 -> 42 -> 91 -> 91 in N-1 steps = O(N) time.' }
        ],
        exercise: {
          title: 'Compute Array Range in One Pass (O(N))',
          question: 'Find `max - min` in `[5, 19, 3, 12]` using one `O(N)` loop (no `.sort()`!) and log `"Range: 16"`.',
          requirements: ['Single O(N) pass tracking `min` and `max`', 'O(1) auxiliary space'],
          starterCode: `function rangeO1Space(nums) {\n  // track min and max in one loop\n}\nconsole.log('Range:', rangeO1Space([5, 19, 3, 12]));`,
          hint: 'Initialize both `min` and `max` to `nums[0]`, then update both inside one `for` loop.',
          testCases: [{ input: '', expectedOutput: 'Range: 16' }],
          solutionCode: `function rangeO1Space(nums) {\n  let lo = nums[0], hi = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    if (nums[i] < lo) lo = nums[i];\n    if (nums[i] > hi) hi = nums[i];\n  }\n  return hi - lo;\n}\nconsole.log('Range:', rangeO1Space([5, 19, 3, 12]));`,
          solutionExplanation: 'Computes the difference between `19` and `3` in linear time and constant memory.'
        },
        mcqs: [
          { q: 'Simplest Big O classification for `3N^2 + 100N + 5000`?', opts: ['`O(5000)`', '`O(N)`', '**`O(N^2)`**', '`O(N^3)`'], ans: 2, exp: 'Big O retains strictly the highest-order growth term and drops constants.' },
          { q: 'Maximum safe Big O complexity for `N = 100,000` within a 1-second judge limit (~`10^7–10^8` ops/s)?', opts: ['`O(N^2)` (`10^10` ops - TLE!)', '**`O(N log N)` (~`1.7 x 10^6` ops) or `O(N)`**', '`O(2^N)`', '`O(N!)`'], ans: 1, exp: '`10^10` loops time out; `O(N log N)` finishes in ~15 ms.' },
          { q: 'True Big O of `for (let x of arr) { if (arr.includes(target - x)) return true; }`?', opts: ['`O(N)`', '**`O(N^2)`** (`includes` scans linearly on every iteration!)', '`O(log N)`', '`O(1)`'], ans: 1, exp: 'Replace `arr.includes` with `Set.has()` to restore `O(N)`.' },
          { q: 'Which complexity grows FASTEST as `N` scales from 10 to 1,000?', opts: ['`O(log N)`', '`O(N)`', '`O(N log N)`', '**`O(2^N)`**'], ans: 3, exp: 'Exponential algorithms explode past `N ~ 30`.' },
          { q: 'Why does accessing `arr[500000]` take `O(1)` while traversing to index 500,000 in a linked list takes `O(N)`?', opts: ['Arrays compress numbers', 'Contiguous RAM lets hardware jump directly via `base_addr + index * element_size`!', 'Linked lists lack types', 'Arrays sort automatically'], ans: 1, exp: 'Pointer chasing cannot compute random offsets without walking node by node.' }
        ]
      },
      {
        id: 'dsa-arrays-basics',
        title: 'Static vs Dynamic Arrays: Contiguous RAM & Operations',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['O(1) random indexing', 'Middle insert/delete O(N) shifting', 'Dynamic array amortized doubling', 'In-place rotation & reverse'],
        shortSummary: 'Understand why array indexing runs in O(1), middle splice costs O(N) shifts, and dynamic vectors resize cleanly in amortized O(1).',
        whyImportant: 'Inadvertently calling `.shift()` or `.unshift()` inside loops turns linear array scripts into hidden quadratic `O(N^2)` bottlenecks.',
        realWorldUse: 'Pixel buffers, ring-buffer logs, matrix grids, and backing storage for heaps and hash tables.',
        explanation: [
          'Arrays place elements side-by-side in contiguous RAM (`O(1)` index read, great CPU cache-line prefetching!). Inserting or deleting at index `0` forces shifting all `N` elements (`O(N)`).',
          'Dynamic arrays (`ArrayList`, `vector`, Python `list`, JS `Array`) allocate `2x` capacity when full: `N` pushes trigger copying only at powers of 2 (`1+2+4+...+N < 2N`), yielding **amortized `O(1)`** tail append!'
        ],
        howItWorks: 'Reversing an entire array + reversing two halves rotates an array right by `k` steps cleanly in `O(N)` time and `O(1)` extra RAM.',
        syntax: 'function reverseRange(a, l, r) { while (l < r) { [a[l], a[r]] = [a[r], a[l]]; l++; r--; } }',
        keyRules: [
          '`arr[i]` read/write and tail `push`/`pop` are `O(1)` (amortized for dynamic push)',
          'Head `unshift`/`shift` and arbitrary `splice` shift elements in `O(N)`',
          'Modulo index `% nums.length` normalizes rotation offsets `k >= N`'
        ],
        commonMistakes: [
          'Using `arr.shift()` in a BFS queue of 100,000 nodes (`O(N^2)` timeout!) instead of a head index or deque',
          'Forgetting `k = k % nums.length` when rotating arrays with `k > nums.length`'
        ],
        terminology: [
          { term: 'Amortized O(1)', definition: 'Average per-operation cost across N calls even though rare resize doublings cost O(N).' },
          { term: 'Spatial Locality', definition: 'CPU cache lines prefetch neighboring contiguous array slots automatically.' }
        ],
        code: `function rotateRight(nums, k) {
  const n = nums.length;
  k %= n;
  const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };
  rev(0, n - 1); rev(0, k - 1); rev(k, n - 1);
  return nums;
}
console.log(rotateRight([1, 2, 3, 4, 5], 2).join(','));`,
        expectedOutput: `4,5,1,2,3`,
        lineByLine: [
          { line: 'k %= n;', explanation: 'Handles shifts larger than array length.' },
          { line: 'rev(0, n - 1); rev(0, k - 1); rev(k, n - 1);', explanation: 'Dry run: `[5,4,3,2,1]` -> `[4,5,3,2,1]` -> `[4,5,1,2,3]` in O(1) space!' }
        ],
        exercise: {
          title: 'Move Zeroes In-Place Preserving Order',
          question: 'Move all `0`s in `[0, 1, 0, 3, 12]` to the end in-place and log `"1,3,12,0,0"`.',
          requirements: ['Preserve relative order of non-zero elements', 'O(1) extra space'],
          starterCode: `function moveZeroes(nums) {\n  // overwrite write pointer, fill remaining zeros\n}\nconsole.log(moveZeroes([0, 1, 0, 3, 12]).join(','));`,
          hint: 'Maintain a `write` index starting at `0` for non-zero entries, then fill `[write..n-1]` with `0`.',
          testCases: [{ input: '', expectedOutput: '1,3,12,0,0' }],
          solutionCode: `function moveZeroes(nums) {\n  let w = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (nums[i] !== 0) { const t = nums[w]; nums[w] = nums[i]; nums[i] = t; w++; }\n  }\n  return nums;\n}\nconsole.log(moveZeroes([0, 1, 0, 3, 12]).join(','));`,
          solutionExplanation: 'Two-pointer partition compacts non-zero items in one `O(N)` pass.'
        },
        mcqs: [
          { q: 'Why do dynamic arrays (`std::vector`, JS `Array`) grow capacity by **2x (multiplicative)** instead of `+10` slots?', opts: ['Simpler code', 'Geometric growth guarantees **amortized `O(1)` append**; fixed `+10` degrades `N` appends into **`O(N^2)`**!', 'Required by CPU', 'Avoids negative indices'], ans: 1, exp: 'Arithmetic growth triggers `O(N^2)` total copies!' },
          { q: 'Time complexity of inserting an element at index `0` (`unshift`) into a contiguous array of `N` elements?', opts: ['`O(1)`', '`O(log N)`', '**`O(N)`** (all elements must shift right 1 slot)', '`O(N log N)`'], ans: 2, exp: 'Every element moves one index up.' },
          { q: 'Three-reverse trick `[1,2,3,4,5]` rotated right by `k=2`: what is `[nums]` right after step 1 (`rev(0, n-1)`)?', opts: ['`[2,1,3,4,5]`', '**`[5,4,3,2,1]`**', '`[4,5,1,2,3]`', '`[3,4,5,1,2]`'], ans: 1, exp: 'Full reverse flips halves cleanly into place for step 2 and 3.' },
          { q: 'Why are contiguous arrays typically faster to sum than Linked Lists of identical length `N`?', opts: ['Fewer bytes total', '**CPU hardware prefetcher & L1/L2 cache hits** load 64-byte contiguous chunks at once!', 'JS optimizes loops only on Arrays', 'Linked lists use float math'], ans: 1, exp: 'Spatial locality minimizes expensive RAM cache misses.' },
          { q: 'What happens if you run `rotateRight([1, 2, 3], 10)` WITHOUT `k %= n`?', opts: ['Rotates by 1', '`rev(0, 9)` accesses `undefined` past index `2` corrupting values!', 'Runs faster', 'Throws `TypeError` automatically'], ans: 1, exp: 'Always clamp `k = ((k % n) + n) % n` cleanly.' }
        ]
      },
      {
        id: 'dsa-prefix-sum',
        title: 'Arrays & Prefix Sums (Subarray Range Queries)',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['1D prefix[i+1] table', 'O(1) range sum [L, R]', 'Subarray Sum Equals K (prefix + map)', '2D matrix prefix intuition'],
        shortSummary: 'Precompute cumulative sums in O(N) once so every range-sum query `[L..R]` answers in O(1) without rescanning.',
        whyImportant: 'Answering 100,000 range queries over an array takes O(Q*N) brute force (~10^10 ops), whereas Prefix Sums run in O(N + Q).',
        realWorldUse: 'Time-series dashboard window totals, image integral filters (blur/box sums), and analytics histogram buckets.',
        explanation: [
          'Build `pre[i + 1] = pre[i] + nums[i]` with `pre[0] = 0`. Then `sum(L..R)` is strictly **`pre[R + 1] - pre[L]`** cleanly with zero `if (L === 0)` special cases!',
          'Combining running `sum` with a Hash Map of earlier prefix frequencies (`map.get(sum - k)`) solves "Count subarrays summing to `K`" even with **negative numbers** where Sliding Window fails!'
        ],
        howItWorks: 'Dry run on `[2, 4, 6, 1]`: `pre = [0, 2, 6, 12, 13]`; `sum(1..3) = pre[4] - pre[1] = 13 - 2 = 11` (`4+6+1`).',
        syntax: 'pre[i + 1] = pre[i] + nums[i];\nconst rangeSum = pre[r + 1] - pre[l];',
        keyRules: [
          'Always use a 1-indexed prefix array of length `N + 1` initialized with `pre[0] = 0`',
          'Seed Hash Map with `counts.set(0, 1)` BEFORE looping when solving `Subarray Sum Equals K`!',
          'Use Prefix + Hash Map whenever negative numbers prevent monotonic Sliding Window shrinking'
        ],
        commonMistakes: [
          'Forgetting `counts.set(0, 1)` so subarrays starting at index `0` are missed completely',
          'Using Sliding Window on negative-number arrays expecting sum to shrink monotonically'
        ],
        terminology: [
          { term: 'Prefix Sum', definition: 'Cumulative sum of elements from index 0 up to i-1 enabling O(1) slice sums.' },
          { term: 'Difference Array', definition: 'Inverse of prefix sum applying O(1) range `+val` updates recovered via final prefix scan.' }
        ],
        code: `function countSubarraysSumK(nums, k) {
  const seen = new Map([[0, 1]]);
  let prefix = 0, total = 0;
  for (const x of nums) {
    prefix += x;
    total += seen.get(prefix - k) || 0;
    seen.set(prefix, (seen.get(prefix) || 0) + 1);
  }
  return total;
}
console.log('Count:', countSubarraysSumK([1, 2, 3, -1, 1], 3));`,
        expectedOutput: `Count: 3`,
        lineByLine: [
          { line: 'const seen = new Map([[0, 1]]);', explanation: 'Handles subarrays beginning at index `0` (`prefix === k`).' },
          { line: 'total += seen.get(prefix - k) || 0;', explanation: 'Dry run prefixes `[1, 3, 6, 5, 6]`: matches `[1,2]`, `[3]`, and `[3,-1,1]` -> total `3` in O(N)!' }
        ],
        exercise: {
          title: 'Build O(1) Range Sum Query Helper',
          question: 'Build `pre` on `[3, 1, 4, 1, 5]` and log `sum(1..3) + sum(0..4)`.',
          requirements: ['Use `pre[r + 1] - pre[l]` formula cleanly'],
          starterCode: `const nums = [3, 1, 4, 1, 5];\n// Build pre and compute range(1,3) + range(0,4)`,
          hint: 'Range(1,3) = `1+4+1 = 6`, Range(0,4) = `14`, sum = `20`.',
          testCases: [{ input: '', expectedOutput: '20' }],
          solutionCode: `const nums = [3, 1, 4, 1, 5];\nconst pre = [0];\nfor (const x of nums) pre.push(pre[pre.length - 1] + x);\nconst sum = (l, r) => pre[r + 1] - pre[l];\nconsole.log(sum(1, 3) + sum(0, 4));`,
          solutionExplanation: 'Answers arbitrary index slices in O(1) after a linear O(N) build.'
        },
        mcqs: [
          { q: 'Why allocate `N + 1` elements (`pre[0] = 0`) instead of `N` elements for prefix sums?', opts: ['Faster GC', 'Eliminates `if (L === 0)` boundary checks so `pre[R + 1] - pre[L]` works uniformly everywhere!', 'Saves RAM', 'Prevents overflow'], ans: 1, exp: 'Sentinel `0` at index `0` simplifies every query.' },
          { q: 'Why MUST `seen.set(0, 1)` be seeded before scanning `countSubarraysSumK`?', opts: ['JS Map requirement', 'Captures subarrays starting directly at index `0` where `prefix === k` (`prefix - k === 0`)!', 'Sorts prefixes', 'Ignores zeros'], ans: 1, exp: 'Without `(0 -> 1)`, `[3]` in `[3, 1]` would not count.' },
          { q: 'Range sum `sum(1..3)` for `[10, 20, 30, 40]` using `pre = [0, 10, 30, 60, 100]`?', opts: ['`pre[3] - pre[1] = 50`', '**`pre[4] - pre[1] = 90`** (`20 + 30 + 40`)', '`pre[3] - pre[0] = 60`', '`pre[4] - pre[2] = 70`'], ans: 1, exp: '`pre[R + 1] - pre[L]` spans indices `L..R` inclusively.' },
          { q: 'Time complexity to answer `Q` range sum queries over an array of length `N` using Prefix Sums?', opts: ['`O(Q * N)`', '**`O(N + Q)`**', '`O(N^2)`', '`O(Q log N)`'], ans: 1, exp: '`O(N)` precomputation + `O(1)` per query.' },
          { q: 'When are plain static Prefix Sums NOT optimal, favoring a **Fenwick Tree (BIT)** instead?', opts: ['When values are negative', 'When elements update frequently interleaved with range sum queries (`O(log N)` vs `O(N)` rebuild)!', 'When `N = 10`', 'Only on sorted arrays'], ans: 1, exp: 'Mutable arrays with frequent updates need Fenwick or Segment Trees.' }
        ]
      },
      {
        id: 'dsa-strings-patterns',
        title: 'Strings in DSA: Immutability, Anagrams & KMP Intuition',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Immutable string concat O(N^2) trap', '26-char frequency arrays vs Maps', 'Palindrome two-pointer checks', 'KMP LPS fallback intuition'],
        shortSummary: 'Optimize string algorithms by avoiding `O(N^2)` loop concatenation, hashing character frequencies, and understanding linear pattern matching.',
        whyImportant: 'Repeatedly building `out += s[i]` inside a loop can trigger quadratic allocation copies in immutable-string runtimes.',
        realWorldUse: 'Spellcheckers, log substring search, DNA motif scanning, and input tokenizers.',
        explanation: [
          'Strings are immutable in JS, Java, Python, and Go; collect characters into a `char[]` / array and `.join("")` at the end for guaranteed `O(N)` build time.',
          "Fixed-alphabet checks (lowercase `'a'..'z'`) map cleanly onto a tiny `Int32Array(26)` using `ch.charCodeAt(0) - 97` (`O(1)` space!), whereas naive substring search `O(N*M)` improves to **`O(N + M)`** via KMP’s Longest Prefix Suffix (`LPS`) table."
        ],
        howItWorks: 'Two strings are anagrams iff incrementing frequency counts for `s` and decrementing for `t` leaves every slot at `0`.',
        syntax: 'const freq = new Array(26).fill(0);\nfreq[s.charCodeAt(i) - 97]++;',
        keyRules: [
          'Use an array + `.join("")` (or `StringBuilder`) instead of `res += ch` inside `N > 10^4` loops',
          'Check `s.length !== t.length` immediately as an `O(1)` early return for anagrams',
          'Know both `Int32Array(26)` (ASCII) and `Map` (full Unicode/emojis)'
        ],
        commonMistakes: [
          'Using `.split("").sort().join("")` (`O(N log N)`) when `O(N)` frequency counting suffices',
          'Using fixed 26-bucket indexing blindly on uppercase/Unicode inputs'
        ],
        terminology: [
          { term: 'Frequency Array', definition: 'Fixed 26-slot integer array counting lowercase ASCII occurrences in O(1) space.' },
          { term: 'KMP LPS Table', definition: 'Precomputed fallback lengths avoiding backtracking text index on pattern mismatch.' }
        ],
        code: `function isAnagram(a, b) {
  if (a.length !== b.length) return false;
  const counts = new Int32Array(26);
  for (let i = 0; i < a.length; i++) {
    counts[a.charCodeAt(i) - 97]++;
    counts[b.charCodeAt(i) - 97]--;
  }
  return counts.every((c) => c === 0);
}
console.log(isAnagram('listen', 'silent'), isAnagram('code', 'coda'));`,
        expectedOutput: `true false`,
        lineByLine: [
          { line: 'counts[a.charCodeAt(i) - 97]++;', explanation: 'Increments bucket for `a` and decrements for `b` in one `O(N)` pass.' },
          { line: 'return counts.every((c) => c === 0);', explanation: 'Confirms zero net imbalance across all 26 letters.' }
        ],
        exercise: {
          title: 'First Unique Character Index',
          question: 'Find the index of the first non-repeating character in `"leetcode"` and `"aabb"` cleanly in `O(N)` time.',
          requirements: ['Two linear O(N) passes using frequency count'],
          starterCode: `function firstUnique(s) {\n  // return index or -1\n}\nconsole.log(firstUnique('leetcode'), firstUnique('aabb'));`,
          hint: 'Count every character frequency first, then return first index with `freq === 1`.',
          testCases: [{ input: '', expectedOutput: '0 -1' }],
          solutionCode: `function firstUnique(s) {\n  const m = new Map();\n  for (const ch of s) m.set(ch, (m.get(ch) || 0) + 1);\n  for (let i = 0; i < s.length; i++) if (m.get(s[i]) === 1) return i;\n  return -1;\n}\nconsole.log(firstUnique('leetcode'), firstUnique('aabb'));`,
          solutionExplanation: "Linear frequency count + index scan yields `'l'` (`0`) and `-1` in `O(N)` time."
        },
        mcqs: [
          { q: 'Optimal Time and Space complexity of the `Int32Array(26)` lowercase ASCII anagram check?', opts: ['`O(N log N)` time, `O(N)` space', '**`O(N)` time, `O(1)` extra space** (26 fixed ints)', '`O(N^2)` time', '`O(log N)` time'], ans: 1, exp: 'Fixed 26-element array is `O(1)` auxiliary space.' },
          { q: 'Why prefer `buf.push(ch); return buf.join("")` over `res += ch` in tight Java/Python/JS loops?', opts: ['Allows integers', 'Avoids allocating and copying growing immutable string prefixes (`O(N^2)`) on every iteration!', 'Auto-trims whitespace', 'Converts UTF-16 to ASCII'], ans: 1, exp: 'Buffer + join builds the final string in `O(N)`.' },
          { q: 'Worst-case naive substring search complexity (`N` text, `M` pattern) vs **KMP**?', opts: ['Naive `O(N)`, KMP `O(N^2)`', '**Naive `O(N * M)`, KMP `O(N + M)`**', 'Both `O(log N)`', 'Both `O(N * M)`'], ans: 1, exp: 'KMP never re-scans earlier text characters.' },
          { q: 'What breaks `s.charCodeAt(i) - 97` on input `"Hello!"`?', opts: ['Too slow', 'Uppercase `H` (`65-97 = -32`) and `!` produce negative/out-of-bounds indices!', 'Loops infinitely', 'Deletes array'], ans: 1, exp: 'Normalize case or use `Map` for arbitrary text.' },
          { q: 'Fastest `O(1)` Space palindrome check on string `s`?', opts: ['Reverse string copy (`O(N)` space)', '**Left/Right Two Pointers** comparing `s[l] === s[r]` moving inward (`O(1)` space)', 'Sort `s`', 'Hash all suffixes'], ans: 1, exp: 'Compares symmetric ends in place with zero extra buffer.' }
        ]
      },
      {
        id: 'dsa-two-pointers',
        title: 'Two Pointers & Sliding Window',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['Converging sorted pointers', 'Fast/Slow in-place deduplication', 'Fixed-size sliding window', 'Variable shrink-on-invalid window'],
        shortSummary: 'Eliminate nested `O(N^2)` pair and subarray scans by sliding two coordinated indices monotonically across linear inputs.',
        whyImportant: 'Two Pointers and Sliding Window solve a massive percentage of array/string interview questions in a single `O(N)` pass.',
        realWorldUse: 'Rate-limiter rolling windows, packet stream buffering, sorted merge joins, and deduplicating sorted lists.',
        explanation: [
          '**Opposite Pointers** (`left = 0, right = n - 1`) converge monotonically on sorted arrays (`sum < target -> left++`, `sum > target -> right--`).',
          '**Sliding Window** expands `right` greedily while tracking a window invariant (`k` distinct chars, positive sum `>= target`), shrinking `left++` only as needed—every element enters and leaves at most **once** (`2N` steps = **`O(N)`**!).'
        ],
        howItWorks: 'Template for shortest valid window: `for (r = 0..n-1) { add(r); while (valid) { updateBest; remove(l++); } }`.',
        syntax: 'let l = 0;\nfor (let r = 0; r < n; r++) {\n  // expand r; while (conditionBroken) shrink l++;\n}',
        keyRules: [
          'Every element moves `left` forward at most once and `right` forward at most once -> strict `O(N)`',
          'Never reset `left = 0` inside the `r` loop (turns `O(N)` back into `O(N^2)`)',
          'Verify monotonicity: variable Sliding Window requires non-negative numbers/counts when expanding sums'
        ],
        commonMistakes: [
          'Using Sliding Window when array elements can be negative (shrinking can increase sum unpredictably!)',
          'Checking window size BEFORE updating state/counters after moving `left`'
        ],
        terminology: [
          { term: 'Sliding Window', definition: 'Dynamic contiguous slice `[left..right]` maintaining O(1) incremental state per step.' },
          { term: 'Monotonic Window', definition: 'Property where adding elements strictly increases (or maintains) a tracked metric so `left` never moves backward.' }
        ],
        code: `function maxSubarrayK(nums, k) {
  let win = 0, best = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    win += nums[i];
    if (i >= k - 1) {
      if (win > best) best = win;
      win -= nums[i - k + 1];
    }
  }
  return best;
}
console.log('Best:', maxSubarrayK([2, 1, 5, 1, 3, 2], 3));`,
        expectedOutput: `Best: 9`,
        lineByLine: [
          { line: 'win += nums[i];', explanation: 'Adds incoming element on the right edge of the window.' },
          { line: 'win -= nums[i - k + 1];', explanation: 'Evicts outgoing left edge in `O(1)` once size reaches `k` (max `[5,1,3] = 9`).' }
        ],
        exercise: {
          title: 'Longest Substring Without Repeating Characters',
          question: 'Find the length of the longest substring with all unique chars in `"abcabcbb"` and `"bbbbb"`.',
          requirements: ['Sliding Window with Map/Set in O(N) time'],
          starterCode: `function lengthOfLongestUnique(s) {\n  // slide left past last seen duplicate\n}\nconsole.log(lengthOfLongestUnique('abcabcbb'), lengthOfLongestUnique('bbbbb'));`,
          hint: 'Store last index of each char in a Map; jump `l = Math.max(l, lastSeen + 1)`.',
          testCases: [{ input: '', expectedOutput: '3 1' }],
          solutionCode: `function lengthOfLongestUnique(s) {\n  const last = new Map();\n  let l = 0, best = 0;\n  for (let r = 0; r < s.length; r++) {\n    if (last.has(s[r]) && last.get(s[r]) >= l) l = last.get(s[r]) + 1;\n    last.set(s[r], r);\n    if (r - l + 1 > best) best = r - l + 1;\n  }\n  return best;\n}\nconsole.log(lengthOfLongestUnique('abcabcbb'), lengthOfLongestUnique('bbbbb'));`,
          solutionExplanation: 'Moves `left` cleanly past prior duplicate positions in single `O(N)` traversal.'
        },
        mcqs: [
          { q: 'Why does a nested `while (invalid) l++` inside `for (r = 0..n-1)` STILL run in `O(N)` instead of `O(N^2)`?', opts: ['Compiler unrolls it', '`l` NEVER moves backward — across the entire `r` loop, `l` increments at most `N` times total (`2N = O(N)`)!', 'Map skips elements', 'Only runs on sorted inputs'], ans: 1, exp: 'Amortized two-pointer movement bounds total operations cleanly to `<= 2N`.' },
          { q: 'Why does Sliding Window fail on "Longest subarray with sum `<= K`" when negative numbers are allowed?', opts: ['JS precision bug', 'Shrinking `left` past a negative element can unexpectedly INCREASE sum, breaking monotonicity!', 'Arrays prohibit negatives', 'Requires recursion'], ans: 1, exp: 'Use Prefix Sums + Hash Map / Deque for negative inputs.' },
          { q: 'Condition to advance `left++` vs `right--` when solving Two Sum on a SORTED array?', opts: ['`sum < target` -> `right--`', '**`sum < target` -> `left++`; `sum > target` -> `right--`**', 'Always move both', 'Random step'], ans: 1, exp: 'Moving `left` right increases sum; moving `right` left reduces sum.' },
          { q: 'Formula for exact number of elements inside inclusive window `[left..right]`?', opts: ['`right - left`', '**`right - left + 1`**', '`left + right`', '`right / left`'], ans: 1, exp: 'Both endpoints inclusive add `+1`.' },
          { q: 'What happens in `LongestUniqueSubstring` if you write `l = last.get(ch) + 1` WITHOUT `Math.max(l, ...)`?', opts: ['Nothing', '`l` can jump BACKWARD when encountering an old duplicate outside the current window (`"abba"`)!', 'Runs in `O(log N)`', 'Misses index 0'], ans: 1, exp: 'Classic `"abba"` bug: second `a` sees old index `0` and tries jumping `l` back to `1`!' }
        ]
      },
      {
        id: 'dsa-hash-map',
        title: 'Hash Map & Hash Set Lookup (Two Sum)',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Hash function & buckets', 'O(1) average lookup vs O(N) worst case', 'Complement lookup (Two Sum)', 'Grouping anagrams & deduping'],
        shortSummary: 'Trade `O(N)` extra memory for `O(1)` average key lookups using Hash Maps and Sets cleanly.',
        whyImportant: 'Turns `O(N^2)` nested pair/duplicate searches into instantaneous single-pass `O(N)` algorithms.',
        realWorldUse: 'In-memory caches, user session tables, Graph adjacency lists, and Two Sum / deduplication checks.',
        explanation: [
          'Hash Tables hash arbitrary keys through a bucket function (`hash(key) % capacity`), achieving **`O(1)` average** insert, lookup, and delete.',
          'Wait: if all keys collide into one bucket (bad hash or hash-DoS), lookup degrades to **`O(N)`**—modern tables keep **Load Factor (`size / buckets`) `< 0.75`** by rehashing (`2x` buckets) cleanly.'
        ],
        howItWorks: 'Two Sum in 1 pass: for `x = nums[i]`, check if `need = target - x` already exists in `seen` BEFORE storing `seen.set(x, i)` so an element never pairs with itself!',
        syntax: 'const seen = new Map();\nif (seen.has(target - x)) return [seen.get(target - x), i];\nseen.set(x, i);',
        keyRules: [
          'Query `seen.has(complement)` BEFORE `seen.set(x, i)` to avoid pairing `nums[i]` with itself (`target = 6, x = 3`)',
          'Use `Set` when only existence/uniqueness matters (`O(1)` `.has()`); use `Map` for values/counts/indices',
          'In JavaScript, ALWAYS prefer `new Map()` over plain `{}` objects for arbitrary dynamic keys (avoids `__proto__`/`toString` collisions!)'
        ],
        commonMistakes: [
          'Pre-populating `Map` blindly and matching `target = 6` to the single `3` at `[i, i]`',
          'Mutating an object/array key after hashing (breaks equality/bucket lookup in Python/Java)'
        ],
        terminology: [
          { term: 'Load Factor', definition: 'Ratio `stored_entries / bucket_count` triggering table resizing around ~0.75.' },
          { term: 'Hash Collision', definition: 'Two distinct keys mapping into the same bucket, resolved via Chaining or Open Addressing.' }
        ],
        code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
console.log(twoSum([2, 11, 7, 15], 9).join(','));`,
        expectedOutput: `0,2`,
        lineByLine: [
          { line: 'const need = target - nums[i];', explanation: 'Computes exact complement needed to reach `target`.' },
          { line: 'if (seen.has(need)) return [seen.get(need), i];', explanation: 'Dry run: `i=0` stores `2->0`; `i=2` (`7`) finds `need=2` -> returns `[0, 2]`!' }
        ],
        exercise: {
          title: 'Longest Consecutive Sequence in O(N)',
          question: 'Find longest consecutive integer streak length in `[100, 4, 200, 1, 3, 2]` in `O(N)` using a `Set` (no `.sort()`!).',
          requirements: ['Check `!set.has(n - 1)` so only sequence starts expand forward'],
          starterCode: `function longestConsecutive(nums) {\n  // use Set and start only at sequence roots (!set.has(x - 1))\n}\nconsole.log(longestConsecutive([100, 4, 200, 1, 3, 2]));`,
          hint: 'Only walk `cur + 1` forward when `x - 1` is NOT in the Set (`1 -> 2 -> 3 -> 4`).',
          testCases: [{ input: '', expectedOutput: '4' }],
          solutionCode: `function longestConsecutive(nums) {\n  const s = new Set(nums);\n  let best = 0;\n  for (const x of s) {\n    if (!s.has(x - 1)) {\n      let len = 1;\n      while (s.has(x + len)) len++;\n      if (len > best) best = len;\n    }\n  }\n  return best;\n}\nconsole.log(longestConsecutive([100, 4, 200, 1, 3, 2]));`,
          solutionExplanation: 'Skipping non-start elements ensures each number is visited at most twice (`O(N)`).'
        },
        mcqs: [
          { q: 'Why do JavaScript engineers prefer `new Map()` over plain `{}` objects for dynamic key-value hash tables?', opts: ['Plain objects limit 100 keys', '`Map` accepts ANY key type, preserves order, has `.size`, and never collides with `Object.prototype` keys like `"constructor"`!', 'Faster loops always', 'Free sorting'], ans: 1, exp: 'Plain `{}` lookups fail on `"__proto__"` or `"toString"` without `Object.create(null)`!' },
          { q: 'Worst-case time complexity of Hash Table lookup when every key collides into ONE bucket?', opts: ['`O(1)`', '`O(log N)`', '**`O(N)`**', '`O(N^2)`'], ans: 2, exp: 'Average is `O(1)`, worst-case collision chain is `O(N)`.' },
          { q: 'Why does checking `!set.has(x - 1)` inside `longestConsecutive` guarantee **`O(N)`** overall time?', opts: ['Skips even numbers', 'Every streak (`1,2,3,4`) is walked strictly ONCE from its smallest element (`1`), never from `2`, `3`, or `4`!', 'Converts Set to sorted array', 'Early exits at 10'], ans: 1, exp: 'Total inner `while` steps across the entire loop equals at most `N`.' },
          { q: 'What happens if Two Sum checks `seen.set(nums[i], i)` BEFORE checking `seen.has(target - nums[i])` on `[3, 2], target = 6`?', opts: ['Returns `[]`', 'Falsely returns `[0, 0]` matching element `3` with ITSELF!', 'Throws error', 'Works identically'], ans: 1, exp: 'Check first, insert second!' },
          { q: 'Approximate Load Factor where most industrial Hash Maps resize (`2x` buckets) cleanly?', opts: ['`0.10`', '**`0.75`**', '`3.50`', '`10.0`'], ans: 1, exp: 'Balances low collision chains with compact memory usage.' }
        ]
      },
      {
        id: 'dsa-recursion-callstack',
        title: 'Recursion, Call Stack Frames & Tail-Call Mechanics',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Base case vs recursive step', 'Call stack memory depth (O(H))', 'Recursion tree complexity', 'Stack overflow guards'],
        shortSummary: 'Break problems into smaller identical subproblems cleanly while calculating stack space and preventing infinite recursion.',
        whyImportant: 'Trees, graphs, divide-and-conquer sorting, backtracking, and DFS all depend directly on clean recursive thinking.',
        realWorldUse: 'Nested directory/JSON walkers, AST evaluators, file-tree search, and tree serialization.',
        explanation: [
          'Every valid recursive function requires: (1) a **Base Case** stopping recursion (`n <= 1`), and (2) a **Recursive Step** moving strictly closer to that base case.',
          'Each nested call pushes a **Stack Frame** (arguments + return address + locals) onto the OS/VM Call Stack, costing `O(depth)` space (`> ~10,000` frames risks `RangeError: Maximum call stack size exceeded`).'
        ],
        howItWorks: 'Trace `pow(2, 5)` via Binary Exponentiation: `pow(2,5) -> 2 * pow(2,2)^2` splits exponent in half (`O(log N)` stack frames!).',
        syntax: 'function f(n) {\n  if (n <= 1) return n; // base case\n  return f(n - 1) + f(n - 2);\n}',
        keyRules: [
          'Write the base case at the VERY top of the recursive function',
          'Never call exponential naive branching (`fib(n-1) + fib(n-2)` = `O(2^N)`) without memoization!',
          'In deep linear recursion (`N > 50,000` linked list), rewrite iteratively with an explicit loop/stack to prevent stack overflow'
        ],
        commonMistakes: [
          'Missing base case or recursing with unchanged inputs (`StackOverflowError`)',
          'Assuming recursion takes `O(1)` space (it ALWAYS consumes `O(max_depth)` call-stack space unless tail-call optimized!)'
        ],
        terminology: [
          { term: 'Stack Frame', definition: 'Call-stack allocation holding parameters, local variables, and return pointer per active recursive call.' },
          { term: 'Binary Exponentiation', definition: 'Computing `x^n` in `O(log n)` time by squaring half-power results.' }
        ],
        code: `function fastPow(base, exp) {
  if (exp === 0) return 1;
  const half = fastPow(base, Math.floor(exp / 2));
  return exp % 2 === 0 ? half * half : half * half * base;
}
console.log('2^10 =', fastPow(2, 10));`,
        expectedOutput: `2^10 = 1024`,
        lineByLine: [
          { line: 'if (exp === 0) return 1;', explanation: 'Base case terminates recursion.' },
          { line: 'const half = fastPow(base, Math.floor(exp / 2));', explanation: 'Halves `exp` cleanly (`10 -> 5 -> 2 -> 1 -> 0`) in only 4 recursive frames = `O(log N)`!' }
        ],
        exercise: {
          title: 'Recursive Digit Sum',
          question: 'Recursively sum digits of `9875` until < 10? Wait: compute single-pass recursive `sumDigits(9875)` (`9+8+7+5 = 29`) cleanly.',
          requirements: ['Use pure recursion (`n === 0` base case, no string conversion)'],
          starterCode: `function sumDigits(n) {\n  // base case + recursive call\n}\nconsole.log(sumDigits(9875));`,
          hint: 'Return `(n % 10) + sumDigits(Math.floor(n / 10))`.',
          testCases: [{ input: '', expectedOutput: '29' }],
          solutionCode: `function sumDigits(n) {\n  if (n === 0) return 0;\n  return (n % 10) + sumDigits(Math.floor(n / 10));\n}\nconsole.log(sumDigits(9875));`,
          solutionExplanation: 'Strips trailing digit cleanly (`5 + 7 + 8 + 9 = 29`) in `O(log10 N)` stack depth.'
        },
        mcqs: [
          { q: 'Space complexity of recursively reversing/summing a singly linked list of `100,000` nodes?', opts: ['`O(1)`', '`O(log N)`', '**`O(N)`** (100,000 call stack frames — can crash! Use iteration!)', '`O(N^2)`'], ans: 2, exp: 'Linear recursion without TCO consumes `O(N)` stack frames.' },
          { q: 'Exact time complexity of naive `fib(n) = fib(n-1) + fib(n-2)` without memoization?', opts: ['`O(N)`', '`O(N log N)`', '**`O(2^N)`** (exponential redundant branching!)', '`O(N^2)`'], ans: 2, exp: 'Every node spawns 2 recursive subtrees repeatedly recomputing identical values.' },
          { q: 'Why does `fastPow(2, 1_000_000)` finish in ~20 calls whereas `naivePow` loops 1,000,000 times?', opts: ['Uses floats', 'Halving the exponent cuts recursion depth logarithmically (**`O(log N)`**)!', 'Caches all powers', 'Uses GPU'], ans: 1, exp: '`log2(1,000,000) ~ 20` stack frames.' },
          { q: 'What bug causes `RangeError: Maximum call stack size exceeded` IMMEDIATELY?', opts: ['Returning `0`', 'Missing base case or calling `fn(n)` cleanly without shrinking `n` toward base case!', 'Too many comments', 'Using `Math.floor`'], ans: 1, exp: 'Every recursive branch MUST strictly progress toward a reachable base case.' },
          { q: 'Why MUST `fastPow` compute `const half = fastPow(...)` ONCE and multiply `half * half` rather than calling `fastPow(b, n/2) * fastPow(b, n/2)`?', opts: ['Syntax rule', 'Calling it twice in the return turns **`O(log N)`** right back into **`O(N)`**!', 'Rounds wrong', 'No difference'], ans: 1, exp: 'Duplicate recursive calls double work at every depth level (`2^(log2 N) = N`)!' }
        ]
      },
      {
        id: 'dsa-backtracking',
        title: 'Backtracking: Subsets, Permutations & N-Queens Pruning',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['Choose -> Explore -> Unchoose', 'Subsets vs Permutations branching', 'Start-index duplicate skipping', 'Pruning invalid branches early'],
        shortSummary: 'Explore combinatorial decision trees cleanly via Choose -> Explore -> Undo, pruning invalid constraints early.',
        whyImportant: 'Combinatorial search problems (Subsets, Combination Sum, Word Search, Sudoku) have clean 10-line templates once you master state undo.',
        realWorldUse: 'Constraint solvers, regex backtracking engines, puzzle generators, and route planning with constraints.',
        explanation: [
          '**Backtracking** builds partial candidates incrementally in one shared array `path`. Before recursing deeper, push a choice (`path.push(x)`); RIGHT after the recursive call returns, **pop/undo** it (`path.pop()`) cleanly before trying the next sibling choice.',
          'Always push a **shallow copy (`[...path]`)** into `results` — otherwise every entry ends up pointing to the emptied `[]` `path` reference!'
        ],
        howItWorks: 'Generating all subsets of `[1, 2, 3]`: at each index `i`, fork into including `nums[i]` (`path.push`) and moving past it -> `2^N` leaves total.',
        syntax: 'path.push(choice);\nbacktrack(nextState);\npath.pop(); // undo state cleanly',
        keyRules: [
          'ALWAYS clone `[...path]` when recording a valid leaf into `results`',
          'Sort input first and skip `if (i > start && nums[i] === nums[i - 1]) continue` to deduplicate subsets/combinations cleanly',
          'Prune (`if (sum > target) return;`) BEFORE recursing further whenever partial state already violates constraints'
        ],
        commonMistakes: [
          'Pushing raw `results.push(path)` so every recorded solution turns into `[]` after unwinding!',
          'Forgetting to pass `start = i + 1` in combinations, accidentally generating duplicate permutations like `[1,2]` and `[2,1]`'
        ],
        terminology: [
          { term: 'Pruning', definition: 'Terminating a partial decision-tree branch immediately once constraints fail, avoiding entire subtrees.' },
          { term: 'State Rollback', definition: 'Undoing a push/visited flag right after a recursive call finishes exploring that branch.' }
        ],
        code: `function subsets(nums) {
  const res = [], path = [];
  function dfs(start) {
    res.push([...path]);
    for (let i = start; i < nums.length; i++) {
      path.push(nums[i]);
      dfs(i + 1);
      path.pop();
    }
  }
  dfs(0);
  return res;
}
console.log('Subsets:', subsets([1, 2, 3]).length);`,
        expectedOutput: `Subsets: 8`,
        lineByLine: [
          { line: 'res.push([...path]);', explanation: 'Clones current subset cleanly at each recursion node (`2^3 = 8`).' },
          { line: 'path.push(nums[i]); dfs(i + 1); path.pop();', explanation: 'Choose -> Explore remaining suffixes -> Undo cleanly.' }
        ],
        exercise: {
          title: 'Count Combination Sum Targets (Reuse Allowed)',
          question: 'Count how many distinct combinations from `[2, 3, 6, 7]` sum to `7` (reuse allowed, `[2,2,3]` and `[7]`).',
          requirements: ['Use backtracking with `start = i` (allow reuse) and prune `rem < 0`'],
          starterCode: `function countCombSum(cands, target) {\n  // return valid combination count\n}\nconsole.log(countCombSum([2, 3, 6, 7], 7));`,
          hint: 'Recurse with `i` (not `i + 1`) to reuse the same coin without creating `[2,3,2]` duplicates!',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function countCombSum(cands, target) {\n  let count = 0;\n  function dfs(start, rem) {\n    if (rem === 0) { count++; return; }\n    if (rem < 0) return;\n    for (let i = start; i < cands.length; i++) dfs(i, rem - cands[i]);\n  }\n  dfs(0, target);\n  return count;\n}\nconsole.log(countCombSum([2, 3, 6, 7], 7));`,
          solutionExplanation: 'Passes `i` downward instead of `0`, ensuring combinations remain non-decreasing (`[2,2,3]` and `[7]`).'
        },
        mcqs: [
          { q: 'Classic JS/Python bug when `subsets()` pushes `results.push(path)` instead of `results.push([...path])`?', opts: ['Syntax error', 'Every recorded subset ends up `[]` at the end because all entries referenced the SAME mutated `path` array!', 'Doubles memory', 'Skips index 0'], ans: 1, exp: 'Clone the snapshot before backtracking mutates `path`!' },
          { q: 'Total number of subsets of an `N`-element distinct array (power set size)?', opts: ['`N^2`', '**`2^N`**', '`N!`', '`N log N`'], ans: 1, exp: 'Each element has 2 independent choices: included or excluded.' },
          { q: 'Total number of full permutations of `N` distinct elements?', opts: ['`2^N`', '`N^2`', '**`N!`** (factorial)', '`N * log N`'], ans: 2, exp: 'Choices decrease `N * (N-1) * ... * 1 = N!`.' },
          { q: 'Why pass `start = i` (for coin reuse) or `start = i + 1` (unique use) instead of looping `0..n-1` in Combination Sum?', opts: ['Faster sorting', 'Locks combination index order non-decreasing so `[2, 3]` and `[3, 2]` are NOT double-counted!', 'Avoids integers', 'Saves 1 stack frame'], ans: 1, exp: 'Preventing backward candidate picks deduplicates combinations cleanly.' },
          { q: 'Key rule avoiding duplicate subsets when input has duplicates like `[1, 2, 2]` (sorted)?', opts: ['Use a global HashMap of strings', '`if (i > start && nums[i] === nums[i - 1]) continue;` (skip duplicate sibling choices at the same depth)!', 'Delete from input', 'Reverse array'], ans: 1, exp: 'Allows `[1, 2, 2]` vertically while blocking identical sibling `[1, 2]` twice!' }
        ]
      },
      {
        id: 'dsa-divide-conquer',
        title: 'Divide & Conquer & Master Theorem',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Split -> Solve Independently -> Combine', 'T(n) = aT(n/b) + f(n)', 'QuickSelect O(N) average top-k', 'Closest Pair / Inversion Count'],
        shortSummary: 'Split problems cleanly into independent smaller halves, solve recursively, and merge results (`T(n) = aT(n/b) + f(n)`).',
        whyImportant: 'Notice the sharp distinction from DP: Divide & Conquer subproblems are **disjoint** (Merge Sort halves never overlap), whereas DP shares overlapping subproblems.',
        realWorldUse: 'Merge Sort, QuickSelect median finding, FFT signal processing, and Inversion Count analytics.',
        explanation: [
          'Divide & Conquer splits an array of size `N` into `a` subproblems of size `N/b`, solves recursively, and combines in `f(N)` work.',
          '**QuickSelect** uses QuickSort’s partition step but recurses ONLY on the single side holding target index `k` (`N + N/2 + N/4 + ... < 2N` -> **`O(N)` average time** to find k-th largest without full sorting!).'
        ],
        howItWorks: 'Counting array inversions piggybacks directly inside Merge Sort’s merge loop: whenever `right[j] < left[i]`, add `left.length - i` inversions in `O(1)`!',
        syntax: 'T(N) = 2T(N/2) + O(N)  =>  O(N log N)\nT(N) = T(N/2) + O(1)   =>  O(log N)',
        keyRules: [
          'Divide & Conquer works best when subproblems do NOT overlap (otherwise memoize with DP!)',
          'QuickSelect finds k-th largest in `O(N)` average time (`O(1)` extra space iteratively)',
          'Use mid = `l + Math.floor((r - l) / 2)` cleanly to prevent overflow in typed languages'
        ],
        commonMistakes: [
          'Forgetting middle cross-boundary cases (like `crossSum` in Maximum Subarray D&C or cross-half inversions in Merge Sort)',
          'Picking unrandomized QuickSelect pivots on already-sorted inputs (`O(N^2)`)'
        ],
        terminology: [
          { term: 'Master Theorem', definition: 'Closed-form recipe analyzing `T(n) = aT(n/b) + f(n)` recurrence runtimes directly.' },
          { term: 'Inversion Count', definition: 'Number of out-of-order index pairs (`i < j` with `a[i] > a[j]`) computed in `O(N log N)` via Merge Sort.' }
        ],
        code: `function countInversions(arr) {
  if (arr.length <= 1) return { sorted: arr, inv: 0 };
  const mid = Math.floor(arr.length / 2);
  const L = countInversions(arr.slice(0, mid));
  const R = countInversions(arr.slice(mid));
  const merged = [];
  let i = 0, j = 0, inv = L.inv + R.inv;
  while (i < L.sorted.length && j < R.sorted.length) {
    if (L.sorted[i] <= R.sorted[j]) merged.push(L.sorted[i++]);
    else { merged.push(R.sorted[j++]); inv += L.sorted.length - i; }
  }
  return { sorted: merged.concat(L.sorted.slice(i), R.sorted.slice(j)), inv };
}
console.log('Inversions:', countInversions([2, 4, 1, 3, 5]).inv);`,
        expectedOutput: `Inversions: 3`,
        lineByLine: [
          { line: 'inv += L.sorted.length - i;', explanation: 'Every remaining element `L[i..end]` is strictly `> R[j]`, counting `(2,1)`, `(4,1)`, `(4,3)` in `O(1)`!' },
          { line: 'return { sorted, inv };', explanation: 'Bubbles both sorted half and accumulated inversions upward.' }
        ],
        exercise: {
          title: 'D&C Array Max Search',
          question: 'Implement recursive Divide & Conquer `maxDC(arr, l, r)` over `[11, 3, 47, 19, 8]` and log `47`.',
          requirements: ['Split mid, compute leftMax & rightMax, return `Math.max`'],
          starterCode: `function maxDC(a, l, r) {\n  // base case l === r\n}\nconsole.log(maxDC([11, 3, 47, 19, 8], 0, 4));`,
          hint: 'Base case `if (l === r) return a[l];`, then split at `mid = Math.floor((l + r) / 2)`.',
          testCases: [{ input: '', expectedOutput: '47' }],
          solutionCode: `function maxDC(a, l, r) {\n  if (l === r) return a[l];\n  const m = Math.floor((l + r) / 2);\n  return Math.max(maxDC(a, l, m), maxDC(a, m + 1, r));\n}\nconsole.log(maxDC([11, 3, 47, 19, 8], 0, 4));`,
          solutionExplanation: 'Demonstrates clean recursive binary splitting and O(1) max merge (`T(n) = 2T(n/2) + O(1) = O(n)`).'
        },
        mcqs: [
          { q: 'Master Theorem solution for Merge Sort’s recurrence `T(N) = 2T(N/2) + O(N)`?', opts: ['`O(N)`', '**`O(N log N)`**', '`O(N^2)`', '`O(log N)`'], ans: 1, exp: '`a = 2, b = 2, f(n) = n^1 = n^(log2 2)` -> `O(N log N)`.' },
          { q: 'Master Theorem solution for Binary Search’s recurrence `T(N) = T(N/2) + O(1)`?', opts: ['`O(1)`', '**`O(log N)`**', '`O(N)`', '`O(N log N)`'], ans: 1, exp: 'Only ONE recursive branch per halving step.' },
          { q: 'Average time complexity of **QuickSelect** finding the k-th smallest element in an unsorted array?', opts: ['`O(N log N)`', '**`O(N)`** (`N + N/2 + N/4 + ... < 2N`)', '`O(log N)`', '`O(N^2)`'], ans: 1, exp: 'Discarding the irrelevant half completely cuts total work linearly.' },
          { q: 'Core structural difference between **Divide & Conquer** vs **Dynamic Programming**?', opts: ['DP never recurses', 'D&C solves **independent non-overlapping** subproblems; DP caches **overlapping** shared subproblems!', 'D&C is always slower', 'DP only sorts arrays'], ans: 1, exp: 'Caching non-overlapping halves wastes memory for zero reuse.' },
          { q: 'Why does Merge Sort Inversion Counting check `inv += left.length - i` when `R[j] < L[i]`?', opts: ['Random estimate', 'Because `L` is already sorted, ALL remaining entries `L[i .. end]` also exceed `R[j]`!', 'Subtracts duplicates', 'Counts pivot comparisons'], ans: 1, exp: 'Counts batches of inversions cleanly in constant time.' }
        ]
      },
      {
        id: 'dsa-greedy-intervals',
        title: 'Greedy Algorithms & Interval Scheduling',
        chapterTitle: 'Chapter 1: DSA Foundations & Big O',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Local optimal -> global optimal proof', 'Merge overlapping intervals', 'Non-overlapping earliest-end greedy', 'Jump Game reachable frontier'],
        shortSummary: 'Make locally optimal greedy choices (especially sorting intervals by start or end time) to achieve optimal solutions in `O(N log N)`.',
        whyImportant: 'Interval merging and scheduling appear constantly in calendar backends, CPU reservations, and coding interviews.',
        realWorldUse: 'Meeting-room conflict resolution, bandwidth slot allocation, and video timeline clipping.',
        explanation: [
          'Sorting intervals **`[start, end]` by `start` ascending** solves **Merge Intervals**: overlap exists iff `next.start <= current.end`, extending `current.end = Math.max(current.end, next.end)`.',
          'Sorting by **`end` ascending** maximizes the number of **non-overlapping intervals** you can keep — picking the earliest-ending interval leaves maximum timeline room for everyone else!'
        ],
        howItWorks: 'Activity selection dry run: sort `[[1,3],[2,4],[3,5]]` by `end`: keep `[1,3]` (`end=3`), skip `[2,4]` (`2 < 3`), keep `[3,5]` (`3 >= 3`) -> max `2`.',
        syntax: 'intervals.sort((a, b) => a[1] - b[1]); // sort by end time for max non-overlapping',
        keyRules: [
          'Sort by **`start` time** to merge overlapping spans; sort by **`end` time** to maximize disjoint non-overlapping intervals!',
          'Greedy fails when local best breaks global optimality (e.g. arbitrary coin denominations `[1, 3, 4]` for target `6`: greedy picks `4+1+1` [3 coins] vs DP `3+3` [2 coins]!)',
          'Verify whether touching endpoints (`[1,3]` and `[3,5]`) count as overlapping in the problem statement'
        ],
        commonMistakes: [
          'Sorting by `start` time or interval length when maximizing non-overlapping intervals (fails `[1, 10], [2, 3], [4, 5]`)',
          'Using Greedy blindly on 0/1 Knapsack instead of Dynamic Programming'
        ],
        terminology: [
          { term: 'Greedy Exchange Property', definition: 'Proof showing replacing any other first choice with the greedy choice never worsens optimal outcome.' },
          { term: 'Sweep Line Frontier', definition: 'Tracking active max-reach or merged end timestamp sequentially across sorted events.' }
        ],
        code: `function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const res = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = res[res.length - 1];
    if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
    else res.push(intervals[i]);
  }
  return res;
}
console.log(JSON.stringify(mergeIntervals([[1, 3], [8, 10], [2, 6]])));`,
        expectedOutput: `[[1,6],[8,10]]`,
        lineByLine: [
          { line: 'intervals.sort((a, b) => a[0] - b[0]);', explanation: 'Sorts spans by `start` so overlaps appear consecutively.' },
          { line: 'if (intervals[i][0] <= last[1])', explanation: '`[2, 6]` overlaps `[1, 3]` -> merges cleanly into `[1, 6]`!' }
        ],
        exercise: {
          title: 'Max Non-Overlapping Meetings',
          question: 'Pick max non-overlapping intervals from `[[1, 10], [2, 3], [4, 5], [6, 7]]` and log `3`.',
          requirements: ['Sort by `end` ascending (`b[1] - a[1]`) cleanly'],
          starterCode: `function maxDisjoint(ivs) {\n  // sort by end time and count compatible intervals\n}\nconsole.log(maxDisjoint([[1, 10], [2, 3], [4, 5], [6, 7]]));`,
          hint: 'Keep `[2, 3]`, skip `[1, 10]`? Actually sorted by `end`: `[2,3]`, `[4,5]`, `[6,7]`, `[1,10]` -> keeps 3!',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `function maxDisjoint(ivs) {\n  ivs.sort((a, b) => a[1] - b[1]);\n  let count = 0, lastEnd = -Infinity;\n  for (const [s, e] of ivs) if (s >= lastEnd) { count++; lastEnd = e; }\n  return count;\n}\nconsole.log(maxDisjoint([[1, 10], [2, 3], [4, 5], [6, 7]]));`,
          solutionExplanation: 'Earliest-finish sorting beats start-time `[1, 10]` greedily and finds all `3` meetings.'
        },
        mcqs: [
          { q: 'Correct sorting key to MAXIMIZE the count of non-overlapping intervals kept?', opts: ['Shortest length', 'Start time ascending', '**End time ascending (`a[1] - b[1]`)**', 'End time descending'], ans: 2, exp: 'Finishing earliest maximizes remaining schedule room.' },
          { q: 'Counterexample proving Greedy fails for minimum coins on denominations `[1, 3, 4]` with target `6`?', opts: ['Target `4`', 'Target `6`: Greedy takes `4 + 1 + 1` (3 coins), whereas **DP finds `3 + 3` (2 coins)**!', 'Target `3`', 'Always identical'], ans: 1, exp: 'Arbitrary coins require DP; canonical coins like USD `[1,5,10,25]` allow greedy.' },
          { q: 'Why sort by `start` time (`a[0] - b[0]`) for **Merge Intervals**?', opts: ['Guarantees any intervals overlapping `last` appear contiguously immediately after it!', 'Avoids comparisons', 'Runs in `O(1)`', 'Sorts ends too'], ans: 0, exp: 'Once sorted by start, a single linear sweep handles all merges.' },
          { q: 'Overall complexity of `mergeIntervals` on `N` intervals?', opts: ['`O(N)`', '**`O(N log N)`** (dominated by initial sort)', '`O(N^2)`', '`O(log N)`'], ans: 1, exp: 'Sort takes `O(N log N)`, sweep takes `O(N)`.' },
          { q: 'In **Jump Game** (`nums[i]` = max jump length from `i`), what single greedy variable tracks feasibility in `O(N)` time & `O(1)` space?', opts: ['Nested loop array', '**`farthestReach = Math.max(farthestReach, i + nums[i])`** (returning `false` immediately if `i > farthestReach`)!', 'Min heap', 'BFS queue'], ans: 1, exp: 'Reaches the last index cleanly without DP table overhead.' }
        ]
      }
    ]
  },
  {
    id: 'dsa-m2-search-sort',
    title: 'Module 2: Searching & Sorting Algorithms',
    description: 'Compare Linear vs Binary Search (and Search on Answer), quadratic elementary sorts, O(N log N) Merge/Quick/Heap sorts, and O(N) Counting & Radix sorts with visualizers.',
    topics: [
      {
        id: 'dsa-linear-search',
        title: 'Linear Search',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Beginner',
        estimatedMinutes: 12,
        subtopics: ['Sequential scan O(N)', 'Unsorted array reality', 'Early-exit best case O(1)', 'Sentinel trick & findLast'],
        shortSummary: 'Scan unsorted sequences element-by-element from index 0 cleanly without any prerequisite sorting step.',
        whyImportant: 'Sorting costs `O(N log N)` — if you only search an unsorted array once, Linear Search (`O(N)`) beats sorting first!',
        realWorldUse: 'Scanning small config lists (<50 items), single-pass filtering, and unindexed small tables.',
        explanation: [
          '**Linear Search** checks each item sequentially until finding `target`, returning `-1` if absent. Average/worst complexity is `O(N)`; best case is `O(1)` if `target` sits at index `0`.',
          'Because CPU cache lines prefetch contiguous elements, Linear Search actually beats Binary Search on tiny arrays (`N < ~32`)!'
        ],
        howItWorks: 'Dry run `[8, 3, 15, 4]`, target `15`: `i=0` (`8!=15`), `i=1` (`3!=15`), `i=2` (`15===15`) -> returns index `2`.',
        syntax: 'for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;\nreturn -1;',
        keyRules: [
          'Always prefer Linear Search over Sort + Binary Search for a single lookup on unsorted data (`O(N) < O(N log N)`)',
          'Return `-1` cleanly as standard convention when missing',
          'For millions of repeated queries, index with a Hash Map (`O(1)`) or sort once + Binary Search (`O(log N)`)'
        ],
        commonMistakes: [
          'Sorting an unsorted array (`O(N log N)`) solely to perform 1 single search',
          'Mutating loop index prematurely and skipping duplicate boundary checks'
        ],
        terminology: [
          { term: 'Sequential Scan', definition: 'Iterating elements index 0..N-1 in order with zero assumptions about order.' },
          { term: 'Amortized Break-Even', definition: 'Threshold number of searches needed before sorting once (`O(N log N)`) pays off.' }
        ],
        code: `function linearSearch(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] === target) return i;
  }
  return -1;
}
console.log('Found at:', linearSearch([12, 7, 25, 9], 25));`,
        expectedOutput: `Found at: 2`,
        lineByLine: [
          { line: 'if (nums[i] === target) return i;', explanation: 'Exits immediately on first occurrence (`25` at index `2`).' },
          { line: 'return -1;', explanation: 'Signals target absence cleanly.' }
        ],
        exercise: {
          title: 'Find All Matching Indices (Linear Scan)',
          question: 'Find every index where `7` appears in `[7, 2, 7, 9, 7]` and log `"0,2,4"`.',
          requirements: ['Single O(N) pass collecting matching indices'],
          starterCode: `function findAll(nums, target) {\n  // return array of matching indices\n}\nconsole.log(findAll([7, 2, 7, 9, 7], 7).join(','));`,
          hint: 'Do NOT return early on first match — push `i` to an output array.',
          testCases: [{ input: '', expectedOutput: '0,2,4' }],
          solutionCode: `function findAll(nums, target) {\n  const out = [];\n  for (let i = 0; i < nums.length; i++) if (nums[i] === target) out.push(i);\n  return out;\n}\nconsole.log(findAll([7, 2, 7, 9, 7], 7).join(','));`,
          solutionExplanation: 'Collects all matching positions in one `O(N)` sequential pass.'
        },
        mcqs: [
          { q: 'If an array of 100,000 numbers is UNSORTED and you need to look up ONE target ONCE, which wins overall?', opts: ['QuickSort + Binary Search (`O(N log N)`)', '**Linear Search (`O(N)`)**', 'MergeSort + Binary Search', 'Build BST first'], ans: 1, exp: 'Sorting `100,000` elements just for 1 search wastes `log N` time!' },
          { q: 'Best-case, Average-case, and Worst-case time complexity of Linear Search?', opts: ['`O(1)`, `O(log N)`, `O(N)`', '**`O(1)`, `O(N)`, `O(N)`**', '`O(N)`, `O(N)`, `O(N^2)`', '`O(1)`, `O(1)`, `O(N)`'], ans: 1, exp: 'Index `0` hits in `O(1)`; absent/last item scans all `N`.' },
          { q: 'Why can Linear Search outperform Binary Search on tiny sorted arrays (`N = 12`)?', opts: ['Less RAM', 'Predictable sequential branch & L1 cache prefetching with zero branch mispredictions!', 'Skips comparisons', 'Recursion overhead always'], ans: 1, exp: 'CPU cache locality dominates small array sizes.' },
          { q: 'Prerequisite on input order required by Linear Search?', opts: ['Sorted ascending', 'Sorted descending', '**None — works on ANY order or Linked List**', 'Power-of-2 length'], ans: 2, exp: 'Works equally on arrays, lists, and streams.' },
          { q: 'Standard return value indicating target was not found across index-based searches?', opts: ['`0`', '**`-1`**', '`Infinity`', '`arr.length`'], ans: 1, exp: '`0` is a valid index, so `-1` unambiguously marks absence.' }
        ]
      },
      {
        id: 'dsa-binary-search',
        title: 'Binary Search & Lower/Upper Bounds',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Beginner',
        estimatedMinutes: 17,
        subtopics: ['Halving search interval O(log N)', 'Overflow-safe mid calculation', 'Lower bound (first >= target)', 'Rotated sorted array search'],
        shortSummary: 'Find targets in sorted data in O(log N) (~20 comparisons for 1 million items!) and handle duplicate boundaries via lower-bound binary search.',
        whyImportant: 'Databases (B-Trees), Git bisect, package version resolution, and O(log N) boundary searches all rely on bug-free Binary Search.',
        realWorldUse: 'Database B-Tree page seeks, IP routing prefix tables, and `git bisect` bug hunting.',
        explanation: [
          'Compare `target` against `mid = l + Math.floor((r - l) / 2)`: each comparison cuts remaining candidates cleanly in HALF (`N -> N/2 -> N/4 -> 1`, max `ceil(log2 N)` steps!).',
          'For **Lower Bound** (first index `>= target`), set `r = n` or save `ans = mid; r = mid - 1` whenever `nums[mid] >= target` instead of stopping prematurely at the first duplicate.'
        ],
        howItWorks: 'Dry run `[2, 5, 8, 12, 16, 23]`, target `16`: `l=0,r=5` -> `m=2` (`8<16 -> l=3`) -> `m=4` (`16===16 -> return 4`) in 2 steps!',
        syntax: 'let l = 0, r = a.length - 1;\nwhile (l <= r) { const m = l + ((r - l) >> 1); ... }',
        keyRules: [
          'Verify array/predicate is **monotonic** (`sorted` or `false..false..true..true`) before applying Binary Search',
          'Compute `l + Math.floor((r - l) / 2)` instead of `(l + r) / 2` to avoid 32-bit integer overflow',
          'Keep `while (l <= r)` consistent with `l = m + 1` and `r = m - 1` to avoid infinite 2-element loops!'
        ],
        commonMistakes: [
          'Writing `l = m` alongside `while (l < r)` and `m = floor((l + r) / 2)` causing an infinite loop on 2 elements `[a, b]`',
          'Returning ANY matching mid index in problems explicitly requiring the FIRST or LAST occurrence'
        ],
        terminology: [
          { term: 'Lower Bound', definition: 'Smallest index where `arr[i] >= target`, locating the leftmost occurrence in duplicates.' },
          { term: 'Search Space Monotonicity', definition: 'Sorted order or boolean transition separating all `false` states from all `true` states.' }
        ],
        code: `function binarySearch(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l <= r) {
    const m = l + Math.floor((r - l) / 2);
    if (nums[m] === target) return m;
    if (nums[m] < target) l = m + 1;
    else r = m - 1;
  }
  return -1;
}
console.log('Index:', binarySearch([2, 5, 8, 12, 16, 23, 38], 16));`,
        expectedOutput: `Index: 4`,
        lineByLine: [
          { line: 'const m = l + Math.floor((r - l) / 2);', explanation: 'Overflow-safe midpoint calculation.' },
          { line: 'if (nums[m] < target) l = m + 1; else r = m - 1;', explanation: 'Eliminates half the interval strictly past `m` each step.' }
        ],
        exercise: {
          title: 'First Occurrence (Lower Bound) in Sorted Duplicates',
          question: 'Find the FIRST index of `5` in `[1, 2, 5, 5, 5, 9]` (`2`) and log `2`.',
          requirements: ['O(log N) binary search keeping leftmost match'],
          starterCode: `function firstIndex(nums, target) {\n  // save ans on match and tighten r = m - 1\n}\nconsole.log(firstIndex([1, 2, 5, 5, 5, 9], 5));`,
          hint: 'When `nums[m] === target`, record `ans = m` and keep moving `r = m - 1`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `function firstIndex(nums, target) {\n  let l = 0, r = nums.length - 1, ans = -1;\n  while (l <= r) {\n    const m = l + Math.floor((r - l) / 2);\n    if (nums[m] === target) { ans = m; r = m - 1; }\n    else if (nums[m] < target) l = m + 1;\n    else r = m - 1;\n  }\n  return ans;\n}\nconsole.log(firstIndex([1, 2, 5, 5, 5, 9], 5));`,
          solutionExplanation: 'Pushes left boundary inward after matching `m=3` (`5`) to uncover exact leftmost index `2`.'
        },
        mcqs: [
          { q: 'Maximum comparisons Binary Search needs to locate ANY item in **1,000,000,000** (1 billion) sorted numbers?', opts: ['~500,000,000', '~1,000,000', '**~30** (`log2(10^9) ~ 29.9`)!', '~100'], ans: 2, exp: '2^30 exceeds 1 billion!' },
          { q: 'Why write `m = l + Math.floor((r - l) / 2)` instead of `Math.floor((l + r) / 2)` in C++/Java/Rust?', opts: ['Faster CPU instruction', '`(l + r)` overflows 32-bit signed integers when arrays exceed `10^9` elements!', 'Avoids negatives', 'Handles unsorted data'], ans: 1, exp: 'Famous overflow bug famously present in early Java `Arrays.binarySearch`!' },
          { q: 'Classic infinite-loop bug when writing `while (l < r)` with `l = m` and `m = Math.floor((l + r) / 2)` on a 2-element range `[l=4, r=5]`?', opts: ['Skips index 5', '`m` rounds down to `4`, `l = m` keeps `l = 4` forever!', 'Array becomes negative', 'Throws error'], ans: 1, exp: 'Round `m` UP (`(l + r + 1) >> 1`) whenever `l = m`, or stick to `l <= r` with `m +/- 1`!' },
          { q: 'How do you modify Binary Search cleanly to find the FIRST occurrence of a duplicate value?', opts: ['Scan left linearly from match (`O(N)` worst-case!)', 'Record `ans = m` and keep shrinking `r = m - 1` (`O(log N)`)!', 'Use Bubble Sort', 'Check `m % 2`'], ans: 1, exp: 'Linear walk breaks `O(log N)` when all elements equal `target`!' },
          { q: 'Space complexity of iterative Binary Search vs recursive Binary Search?', opts: ['Both `O(N)`', '**Iterative `O(1)`**, Recursive `O(log N)` stack frames', 'Iterative `O(log N)`', 'Both `O(1)`'], ans: 1, exp: 'Iterative loops use zero extra stack space.' }
        ]
      },
      {
        id: 'dsa-binary-search-answer',
        title: 'Binary Search on Answer (Capacity & Allocation)',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Monotonic feasibility predicate feasible(mid)', 'Minimize-Maximum optimization', 'Koko Eating Bananas / Ship Capacity', 'Exact bounds lo/hi initialization'],
        shortSummary: 'Binary search over the numeric answer range `[minPossible .. maxPossible]` whenever `feasible(x)` flips monotonically `false -> true`.',
        whyImportant: 'Turns tough-looking allocation and scheduling problems (`10^9` search range) into clean `O(N log MaxVal)` loops.',
        realWorldUse: 'Server auto-scaling capacity limits, parcel fleet shipping capacity, and split-array worker loads.',
        explanation: [
          'Instead of searching inside an array, binary search the candidate **answer** `x` whenever "if capacity `x` works, then every capacity `> x` ALSO works!" (`false, false, ..., TRUE, true, true`).',
          'Write a clean helper `canFinish(mid)` running in `O(N)`, then binary search the **smallest `mid` where `canFinish(mid) === true`**!'
        ],
        howItWorks: 'Example: ship weights `[1,2,3,4,5]` within `2` days -> range `lo = max(weights) = 5`, `hi = sum(weights) = 15`. Try `10`, succeeds -> tighten `hi = 10`, discover `9` (`[1,2,3], [4,5]`).',
        syntax: 'while (lo < hi) { const mid = lo + Math.floor((hi - lo) / 2); if (feasible(mid)) hi = mid; else lo = mid + 1; }',
        keyRules: [
          'Set `lo` = strict minimum valid bound (`max(weights)` for shipping, `1` for eating speed) — NEVER `0` if division by `mid` occurs!',
          'Verify predicate monotonicity: if `x` is valid, MUST `x + 1` also be valid?',
          'Pattern complexity: `O(N * log(hi - lo))` — blazing fast even up to `10^9`!'
        ],
        commonMistakes: [
          'Starting `lo = 1` on ship capacity when one package weighs `50` (every packet > `mid` is impossible! Start `lo = max(weights)`!)',
          'Dividing by `mid = 0` when `lo` mistakenly begins at `0`'
        ],
        terminology: [
          { term: 'Feasibility Predicate', definition: 'Linear O(N) helper returning true if a guessed answer `mid` satisfies all problem constraints.' },
          { term: 'Minimize Maximum', definition: 'Classic Binary Search on Answer signature asking for the smallest bottleneck cap that still succeeds.' }
        ],
        code: `function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / mid);
    if (hours <= h) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}
console.log('Min speed:', minEatingSpeed([3, 6, 7, 11], 8));`,
        expectedOutput: `Min speed: 4`,
        lineByLine: [
          { line: 'let lo = 1, hi = Math.max(...piles);', explanation: 'Bounds minimum speed `[1..11]` cleanly.' },
          { line: 'if (hours <= h) hi = mid; else lo = mid + 1;', explanation: 'Converges strictly to minimum valid speed `4` (`1+2+2+3 = 8 hours`)!' }
        ],
        exercise: {
          title: 'Ship Packages Within D Days',
          question: 'Compute minimum ship capacity to ship `[1, 2, 3, 4, 5]` in `2` days and log `9`.',
          requirements: ['Binary search `[max(w)..sum(w)]` with `O(N)` greedy day count'],
          starterCode: `function shipInDays(weights, days) {\n  // binary search [max..sum]\n}\nconsole.log(shipInDays([1, 2, 3, 4, 5], 2));`,
          hint: 'Count days greedily; if `cur + w > mid`, increment `usedDays` and reset `cur = w`.',
          testCases: [{ input: '', expectedOutput: '9' }],
          solutionCode: `function shipInDays(weights, days) {\n  let lo = Math.max(...weights), hi = weights.reduce((a, b) => a + b, 0);\n  while (lo < hi) {\n    const cap = lo + Math.floor((hi - lo) / 2);\n    let d = 1, cur = 0;\n    for (const w of weights) { if (cur + w > cap) { d++; cur = 0; } cur += w; }\n    if (d <= days) hi = cap; else lo = cap + 1;\n  }\n  return lo;\n}\nconsole.log(shipInDays([1, 2, 3, 4, 5], 2));`,
          solutionExplanation: 'Day 1 loads `[1,2,3]` (`6`), Day 2 loads `[4,5]` (`9`), proving `9` is minimum valid ship capacity.'
        },
        mcqs: [
          { q: 'Core clue signaling **Binary Search on Answer** applies cleanly?', opts: ['Strings are palindromes', 'Problem asks for "minimize the maximum" or "minimum speed/capacity" with a monotonic `false -> true` validity check!', 'Input has cycles', 'Only 2 elements'], ans: 1, exp: 'Monotonic feasibility (`x` works -> `x+1` works) unlocks `O(N log Max)`.' },
          { q: 'Exact tight initial bounds `[lo, hi]` for shipping `weights` in `D` days?', opts: ['`[0, 100]`', '**`lo = max(weights), hi = sum(weights)`**', '`lo = 1, hi = max(weights)`', '`lo = min(weights), hi = max(weights)`'], ans: 1, exp: 'Ship MUST carry the heaviest single item; worst 1-day bound is full sum.' },
          { q: 'Time complexity of Binary Search on Answer with range `[1..M]` and `O(N)` greedy check?', opts: ['`O(M * N)`', '**`O(N log M)`**', '`O(N^2)`', '`O(log N)`'], ans: 1, exp: 'Even `M = 10^9` runs only `~30` checks of `O(N)`!' },
          { q: 'Why write `hi = mid` (not `mid - 1`) when `hours <= h` succeeds in `while (lo < hi)` minimization?', opts: ['Saves 1 line', '`mid` itself might be the exact minimum valid answer — excluding `mid` could drop the optimal result!', 'Makes loop infinite', 'Avoids integers'], ans: 1, exp: '`mid` stays inside `[lo, hi]` as a candidate minimum.' },
          { q: 'What bug happens if `lo = 0` in `minEatingSpeed`?', opts: ['Never finishes', '`p / 0 = Infinity` -> `hours = Infinity` or division by zero errors!', 'Always picks `hi`', 'Skips last pile'], ans: 1, exp: 'Eating speed `0` makes no progress; minimum positive speed is `1`.' }
        ]
      },
      {
        id: 'dsa-bubble-sort',
        title: 'Bubble Sort',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Beginner',
        estimatedMinutes: 13,
        subtopics: ['Adjacent compare & swap', 'Largest bubbles right each pass', 'Early-exit swapped flag (O(N) best)', 'Stability property'],
        shortSummary: 'Learn swap-based sorting fundamentals, `O(N^2)` worst-case scaling, stability, and the `swapped` early-exit optimization.',
        whyImportant: 'Bubble Sort teaches loop invariants and stability clearly and benchmarks how `O(N^2)` swaps compare to `O(N log N)` Merge/Quick Sort.',
        realWorldUse: 'Classroom algorithm visualizations and detecting near-sorted small arrays.',
        explanation: [
          'Each outer pass walks adjacent pairs `[j, j+1]`, swapping whenever `a[j] > a[j + 1]`. After pass `k`, the **`k` largest items are locked in at the right end** (`n - 1 - i`).',
          'Adding a boolean `swapped` flag detects already-sorted inputs in just **1 pass (`O(N)` best case!)**, and strict `>` (not `>=`) keeps Bubble Sort **stable**.'
        ],
        howItWorks: 'Dry run `[5, 1, 4, 2]`: Pass 1 `[1, 4, 2, 5]`; Pass 2 `[1, 2, 4, 5]`; Pass 3 checks `swapped = false` and exits early!',
        syntax: 'if (a[j] > a[j + 1]) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; swapped = true; }',
        keyRules: [
          'Shrink inner loop bound to `n - 1 - i` since tail elements are already in final position',
          'Break immediately when an entire pass completes with `swapped === false`',
          'Use strict `>` (not `>=`) to preserve relative order of equal keys (stability)'
        ],
        commonMistakes: [
          'Always looping inner loop to `n - 1` or omitting the `swapped` early-exit flag',
          'Using Bubble Sort on `N > 10,000` datasets where `O(N^2)` times out'
        ],
        terminology: [
          { term: 'Stable Sort', definition: 'Sorting algorithm preserving the original relative order of elements with equal sort keys.' },
          { term: 'Early Termination', definition: 'Breaking once zero swaps occur in a pass, giving `O(N)` best-case time.' }
        ],
        code: `function bubbleSort(nums) {
  const a = [...nums];
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - 1 - i; j++) {
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  return a;
}
console.log(bubbleSort([5, 1, 4, 2, 8]).join(','));`,
        expectedOutput: `1,2,4,5,8`,
        lineByLine: [
          { line: 'for (let j = 0; j < a.length - 1 - i; j++)', explanation: 'Skips the `i` already-sorted maximums locked at the right tail.' },
          { line: 'if (!swapped) break;', explanation: 'Early exit achieves `O(N)` on already-sorted arrays.' }
        ],
        exercise: {
          title: 'Count Total Bubble Swaps Needed',
          question: 'Sort `[4, 3, 2, 1]` using Bubble Sort and print `"Swaps: 6 Sorted: 1,2,3,4"`.',
          requirements: ['Increment swap counter on every adjacent swap cleanly'],
          starterCode: `function bubbleCount(a) {\n  // return "Swaps: X Sorted: ..."\n}\nconsole.log(bubbleCount([4, 3, 2, 1]));`,
          hint: 'Reverse-sorted `[4,3,2,1]` triggers `3 + 2 + 1 = 6` inversions/swaps.',
          testCases: [{ input: '', expectedOutput: 'Swaps: 6 Sorted: 1,2,3,4' }],
          solutionCode: `function bubbleCount(a) {\n  const x = [...a]; let swaps = 0;\n  for (let i = 0; i < x.length - 1; i++) {\n    let sw = false;\n    for (let j = 0; j < x.length - 1 - i; j++) {\n      if (x[j] > x[j + 1]) { [x[j], x[j + 1]] = [x[j + 1], x[j]]; swaps++; sw = true; }\n    }\n    if (!sw) break;\n  }\n  return 'Swaps: ' + swaps + ' Sorted: ' + x.join(',');\n}\nconsole.log(bubbleCount([4, 3, 2, 1]));`,
          solutionExplanation: 'Adjacent swaps equal exact inversion count (`6`) for `[4, 3, 2, 1]`.'
        },
        mcqs: [
          { q: 'Best-case time complexity of optimized Bubble Sort (with `swapped` flag) on an already-sorted array?', opts: ['`O(1)`', '**`O(N)`** (1 scan, 0 swaps -> break!)', '`O(N log N)`', '`O(N^2)`'], ans: 1, exp: 'Single verification pass exits early cleanly.' },
          { q: 'Exact number of swaps Bubble Sort performs on reverse-sorted `[4, 3, 2, 1]`?', opts: ['4', '**6** (`N * (N - 1) / 2` = every inversion pair!)', '3', '16'], ans: 1, exp: 'Every adjacent swap removes strictly 1 inversion.' },
          { q: 'Is standard Bubble Sort (`a[j] > a[j + 1]`) **Stable** and **In-Place**?', opts: ['No, neither', '**Yes — both Stable and In-Place (`O(1)` extra space)**', 'Stable only', 'In-place only'], ans: 1, exp: 'Strict `>` never swaps equal elements past each other.' },
          { q: 'Worst-case comparison count / time complexity of Bubble Sort on `100,000` random numbers?', opts: ['`O(N)`', '`O(N log N)`', '**`O(N^2)` (~5 billion ops!)**', '`O(log N)`'], ans: 2, exp: 'Unsuitable for large production inputs.' },
          { q: 'Why stop inner loop `j` at `n - 1 - i`?', opts: ['After `i` passes, the `i` largest elements have ALREADY bubbled to their final right slots!', 'Avoids `j = 0`', 'Reverses array', 'Prevents division by zero'], ans: 0, exp: 'Avoids re-comparing finalized tail items.' }
        ]
      },
      {
        id: 'dsa-selection-sort',
        title: 'Selection Sort',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Beginner',
        estimatedMinutes: 13,
        subtopics: ['Select global minimum per pass', 'O(N) writes maximum (flash-memory friendly)', 'Always O(N^2) comparisons (no early exit)', 'Why default Selection Sort is unstable'],
        shortSummary: 'Select the minimum unsorted item per pass using at most `N - 1` total swaps regardless of input disorder.',
        whyImportant: 'When write operations are far more expensive than reads (EEPROM/flash writes), Selection Sort minimizes array swaps to `<= N - 1`!',
        realWorldUse: 'Memory-constrained embedded devices minimizing physical write wear and small fixed arrays.',
        explanation: [
          'For each position `i`, scan `j = i+1..n-1` to track `minIdx`, then swap **`a[i]` with `a[minIdx]` AT MOST ONCE per outer pass** (`O(N)` swaps total!).',
          'Note two trade-offs: (1) even if the array is already sorted, Selection Sort ALWAYS spends **`O(N^2)`** comparisons; (2) standard Selection Sort is **UNSTABLE** (e.g., swapping `2a` past `2b` to place `1` breaks `2a, 2b` order!).'
        ],
        howItWorks: 'Dry run `[64, 25, 12, 22, 11]`: min `11` swaps with `64` -> `[11, 25, 12, 22, 64]` -> next min `12` swaps with `25`...',
        syntax: 'let minIdx = i;\nfor (let j = i + 1; j < n; j++) if (a[j] < a[minIdx]) minIdx = j;\nif (minIdx !== i) [a[i], a[minIdx]] = [a[minIdx], a[i]];',
        keyRules: [
          'Performs strictly `<= N - 1` swaps in all cases (even worst-case reverse order)',
          'Time complexity is ALWAYS `Theta(N^2)` — best, average, and worst are identical',
          'Standard swap-based Selection Sort is **NOT stable**'
        ],
        commonMistakes: [
          'Swapping immediately inside the `j` loop whenever `a[j] < a[i]` (wasting `O(N^2)` writes instead of finding `minIdx` first!)',
          'Assuming Selection Sort runs in `O(N)` on pre-sorted inputs'
        ],
        terminology: [
          { term: 'Write Complexity', definition: 'Total memory write/swap count (`O(N)` for Selection Sort vs `O(N^2)` for Bubble/Insertion).' },
          { term: 'Unstable Swap', definition: 'Long-distance swap hopping equal keys past one another, altering tie order.' }
        ],
        code: `function selectionSort(nums) {
  const a = [...nums];
  for (let i = 0; i < a.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < a.length; j++) {
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) [a[i], a[minIdx]] = [a[minIdx], a[i]];
  }
  return a;
}
console.log(selectionSort([64, 25, 12, 22, 11]).join(','));`,
        expectedOutput: `11,12,22,25,64`,
        lineByLine: [
          { line: 'let minIdx = i;', explanation: 'Assumes `i` holds smallest value before scanning `i+1..n-1`.' },
          { line: 'if (minIdx !== i) [a[i], a[minIdx]] = ...', explanation: 'Performs at most ONE swap per outer pass.' }
        ],
        exercise: {
          title: 'Selection Sort Write-Minimal Pass',
          question: 'Sort `[29, 10, 14, 37, 13]` and report both sorted array and exact swaps count (`"10,13,14,29,37|swaps=3"`).',
          requirements: ['Swap only when `minIdx !== i` cleanly'],
          starterCode: `function selStats(nums) {\n  // return sorted joined + "|swaps=K"\n}\nconsole.log(selStats([29, 10, 14, 37, 13]));`,
          hint: 'Only count actual swaps where `minIdx !== i`.',
          testCases: [{ input: '', expectedOutput: '10,13,14,29,37|swaps=3' }],
          solutionCode: `function selStats(nums) {\n  const a = [...nums]; let swaps = 0;\n  for (let i = 0; i < a.length - 1; i++) {\n    let m = i;\n    for (let j = i + 1; j < a.length; j++) if (a[j] < a[m]) m = j;\n    if (m !== i) { [a[i], a[m]] = [a[m], a[i]]; swaps++; }\n  }\n  return a.join(',') + '|swaps=' + swaps;\n}\nconsole.log(selStats([29, 10, 14, 37, 13]));`,
          solutionExplanation: 'Minimizes memory swaps cleanly to just 3 writes on 5 elements.'
        },
        mcqs: [
          { q: 'Maximum swaps Selection Sort EVER executes on `N = 1,000` elements regardless of order?', opts: ['500,000', '**`999` (`<= N - 1`)**', '1,000,000', '10,000'], ans: 1, exp: 'Only 1 swap occurs per outer index `i`.' },
          { q: 'Best-case time complexity of Selection Sort on an ALREADY SORTED array?', opts: ['`O(N)`', '**`O(N^2)`** (still scans remaining items every pass to prove minimum!)', '`O(N log N)`', '`O(1)`'], ans: 1, exp: 'Cannot stop early because remaining suffix might hold a smaller value.' },
          { q: 'Counterexample proving standard Selection Sort is **UNSTABLE**?', opts: ['`[1, 2, 3]`', '**`[2a, 2b, 1]`**: pass 1 swaps `1` with `2a`, moving `2a` AFTER `2b` -> `[1, 2b, 2a]`!', '`[3, 2, 1]`', 'Always stable'], ans: 1, exp: 'Long jump swap flips relative order of `2a` and `2b`.' },
          { q: 'When might Selection Sort beat Insertion Sort in real hardware?', opts: ['On huge `1M` arrays', 'When **writes/swaps are drastically slower than reads** (e.g. flash wear leveling) cleanly!', 'On already-sorted lists', 'Never'], ans: 1, exp: 'Insertion Sort shifts many elements (`O(N^2)` writes), whereas Selection Sort writes at most `O(N)` times.' },
          { q: 'Auxiliary extra space required by iterative Selection Sort?', opts: ['`O(N)`', '`O(log N)`', '**`O(1)`**', '`O(N^2)`'], ans: 2, exp: 'In-place algorithm.' }
        ]
      },
      {
        id: 'dsa-insertion-sort',
        title: 'Insertion Sort',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Sorted prefix invariant', 'Shift vs swap inner loop', 'O(N) best case on nearly sorted data', 'Hybrid Timsort / Introsort small-subarray threshold'],
        shortSummary: 'Insert each element into its growing sorted left prefix (`O(N)` on nearly sorted inputs and fastest for tiny partitions!).',
        whyImportant: 'Production `Timsort` (Python/Java) and `Introsort` (C++ `std::sort`) switch directly to Insertion Sort whenever partition sizes drop below `~16–32`!',
        realWorldUse: 'Maintaining live small sorted cards, Timsort tiny-run base cases, and nearly-sorted telemetry streams.',
        explanation: [
          'Think of sorting playing cards in hand: pick `key = a[i]` and slide elements `> key` in `[0..i-1]` right by 1 slot until inserting `key` cleanly into the gap.',
          'Crucially, shifting (`a[j + 1] = a[j]`) performs HALF as many assignments as repeated swaps, making Insertion Sort **Stable**, **In-Place (`O(1)`)**, and **`O(N + inversions)`** (blazing fast when data is mostly sorted!).'
        ],
        howItWorks: 'Dry run `[12, 11, 13, 5]`: `11` shifts `12` right -> `[11, 12, 13, 5]`; `13` stops immediately (`1` comparison!); `5` shifts `13, 12, 11` -> `[5, 11, 12, 13]`.',
        syntax: 'const key = a[i]; let j = i - 1;\nwhile (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }\na[j + 1] = key;',
        keyRules: [
          'Use strict `a[j] > key` (not `>=`) to keep Insertion Sort **Stable**',
          'Prefer Insertion Sort for tiny partitions (`N <= 32`) or nearly-sorted inputs (`O(N)`)',
          'Shift `a[j + 1] = a[j]` and assign `key` once instead of full 3-step swaps inside the `while`'
        ],
        commonMistakes: [
          'Using `a[j] >= key`, needlessly shifting equal elements and losing stability',
          'Checking `a[j] > key` BEFORE checking `j >= 0` in languages without short-circuit safety (bounds hazard)'
        ],
        terminology: [
          { term: 'Adaptive Sort', definition: 'Sorting algorithm whose speed automatically improves to O(N) on already/nearly sorted arrays.' },
          { term: 'Hybrid Threshold', definition: 'Subarray size (~16–32) where Merge/QuickSort stops recursing and finishes via Insertion Sort.' }
        ],
        code: `function insertionSort(nums) {
  const a = [...nums];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
  }
  return a;
}
console.log(insertionSort([12, 11, 13, 5, 6]).join(','));`,
        expectedOutput: `5,6,11,12,13`,
        lineByLine: [
          { line: 'const key = a[i]; let j = i - 1;', explanation: 'Saves item to insert into the already-sorted left slice `[0..i-1]`.' },
          { line: 'while (j >= 0 && a[j] > key) { a[j + 1] = a[j]; j--; }', explanation: 'Shifts larger elements right in 1 assignment each instead of 3-step swaps.' }
        ],
        exercise: {
          title: 'Adaptive Insertion Sort on Nearly Sorted Data',
          question: 'Sort `[1, 2, 4, 3, 5]` and return sorted string plus shift count `"1,2,3,4,5|shifts=1"`.',
          requirements: ['Shift right (`>`) cleanly and count exact shifts performed'],
          starterCode: `function insStats(nums) {\n  // return "sorted|shifts=K"\n}\nconsole.log(insStats([1, 2, 4, 3, 5]));`,
          hint: 'Only `4` shifts once past `3` -> `shifts=1`.',
          testCases: [{ input: '', expectedOutput: '1,2,3,4,5|shifts=1' }],
          solutionCode: `function insStats(nums) {\n  const a = [...nums]; let shifts = 0;\n  for (let i = 1; i < a.length; i++) {\n    const k = a[i]; let j = i - 1;\n    while (j >= 0 && a[j] > k) { a[j + 1] = a[j]; j--; shifts++; }\n    a[j + 1] = k;\n  }\n  return a.join(',') + '|shifts=' + shifts;\n}\nconsole.log(insStats([1, 2, 4, 3, 5]));`,
          solutionExplanation: 'Finishes nearly-sorted input with only 1 element shift (`O(N)` adaptive behavior!).'
        },
        mcqs: [
          { q: 'Why do `Timsort` (Python/Java/V8) and `Introsort` (C++ `std::sort`) switch to **Insertion Sort** on tiny slices (`<= 32` items)?', opts: ['Zero comparisons', 'Lower constant-factor overhead, L1 cache locality, and adaptive `O(N)` speed on nearly-sorted runs!', 'Avoids `O(1)` memory', 'Stable sorting isn’t needed'], ans: 1, exp: 'Recursion/pivot setup overhead exceeds Insertion Sort cost on tiny arrays.' },
          { q: 'Exact time complexity of Insertion Sort when input has `K` total inversions (`K <= N`)?', opts: ['`O(N^2)` always', '**`O(N + K)`** (strict `O(N)` on sorted or nearly-sorted inputs!)', '`O(log N)`', '`O(N log N)`'], ans: 1, exp: 'Inner loop runs only once per inversion.' },
          { q: 'What breaks **Stability** in Insertion Sort?', opts: ['Starting at `i = 1`', 'Changing `a[j] > key` into **`a[j] >= key`**!', 'Using `let`', 'Shifting instead of swapping'], ans: 1, exp: 'Equal keys get pushed right behind newer duplicates if `>=` is used.' },
          { q: 'Insertion Sort vs Selection Sort on an ALREADY-SORTED 10,000-element array?', opts: ['Selection Sort wins (`O(N^2)` vs `O(N^2)`)', '**Insertion Sort finishes in `O(N)` (9,999 checks); Selection Sort burns ~50M checks (`O(N^2)`)**!', 'Both `O(N)`', 'Both `O(N log N)`'], ans: 1, exp: 'Huge adaptive difference between Insertion and Selection Sort.' },
          { q: 'Online algorithm bonus: can Insertion Sort cleanly insert items arriving **one-by-one over a network**?', opts: ['No, needs whole array upfront', '**Yes!** It maintains a sorted prefix incrementally as each new item arrives!', 'Only powers of 2', 'Needs recursion'], ans: 1, exp: 'Both Selection and Merge Sort require knowing the rest of the dataset first.' }
        ]
      },
      {
        id: 'dsa-merge-sort',
        title: 'Merge Sort',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Guaranteed O(N log N) worst-case', 'Stable O(N) auxiliary merge', 'Sorting Linked Lists cleanly', 'External disk sorting intuition'],
        shortSummary: 'Achieve guaranteed `O(N log N)` stability across every input via balanced recursive splitting and linear merging.',
        whyImportant: 'Unlike QuickSort (`O(N^2)` worst case), Merge Sort guarantees `O(N log N)` everywhere and underpins **Timsort** and **External Merge Sort** for multi-TB files.',
        realWorldUse: 'Database disk-spill sorting (`ORDER BY` larger than RAM), Java object sorting (`Timsort`), and Linked List sorting.',
        explanation: [
          'Split `[l..r]` at the midpoint recursively down to 1-element bases (`log2 N` levels), then merge two sorted arrays cleanly with two pointers in `O(N)` per level.',
          'Always prefer **`l[i] <= r[j]`** during merge so ties keep the left element first, guaranteeing **100% Stability**. Trade-off: requires **`O(N)` extra array buffer** (though Linked Lists merge in **`O(1)`** pointer links!).'
        ],
        howItWorks: 'Dry run `[38, 27, 43, 3]`: splits -> `[38,27]` + `[43,3]` -> `[27,38]` + `[3,43]` -> merges -> `[3, 27, 38, 43]`.',
        syntax: 'if (left[i] <= right[j]) out.push(left[i++]); else out.push(right[j++]);',
        keyRules: [
          'Guaranteed **`O(N log N)`** best, average, and worst-case time complexity',
          'Requires **`O(N)`** auxiliary array memory on arrays, **only `O(log N)`** stack on Linked Lists',
          'Use `<=` when comparing `left[i]` and `right[j]` to preserve tie stability'
        ],
        commonMistakes: [
          'Allocating brand-new temporary arrays blindly inside every recursive call instead of reusing one scratch buffer in strict low-GC systems',
          'Using `<` instead of `<=`, silently breaking stability'
        ],
        terminology: [
          { term: 'External Sort', definition: 'Sorting files larger than RAM by sorting RAM-sized chunks and running a k-way Merge pass on disk.' },
          { term: 'Stable Merge', definition: 'Choosing `left[i]` first on `left[i] === right[j]` ties cleanly preserving input tie order.' }
        ],
        code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const L = mergeSort(arr.slice(0, mid));
  const R = mergeSort(arr.slice(mid));
  const out = [];
  let i = 0, j = 0;
  while (i < L.length && j < R.length) {
    out.push(L[i] <= R[j] ? L[i++] : R[j++]);
  }
  return out.concat(L.slice(i), R.slice(j));
}
console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]).join(','));`,
        expectedOutput: `3,9,10,27,38,43,82`,
        lineByLine: [
          { line: 'const L = mergeSort(arr.slice(0, mid));', explanation: 'Divides array into balanced halves (`log N` depth).' },
          { line: 'out.push(L[i] <= R[j] ? L[i++] : R[j++]);', explanation: 'Merges sorted halves stably in linear `O(N)` time.' }
        ],
        exercise: {
          title: 'Merge Two Pre-Sorted Streams Cleanly',
          question: 'Write `mergeTwo(a, b)` merging `[1, 4, 7]` and `[2, 4, 8]` cleanly in `O(N + M)` time.',
          requirements: ['Two-pointer linear merge (no `.sort()`)'],
          starterCode: `function mergeTwo(a, b) {\n  // merge sorted arrays linearly\n}\nconsole.log(mergeTwo([1, 4, 7], [2, 4, 8]).join(','));`,
          hint: 'Loop while `i < a.length && j < b.length`, then append remaining tail.',
          testCases: [{ input: '', expectedOutput: '1,2,4,4,7,8' }],
          solutionCode: `function mergeTwo(a, b) {\n  const out = []; let i = 0, j = 0;\n  while (i < a.length && j < b.length) out.push(a[i] <= b[j] ? a[i++] : b[j++]);\n  while (i < a.length) out.push(a[i++]);\n  while (j < b.length) out.push(b[j++]);\n  return out;\n}\nconsole.log(mergeTwo([1, 4, 7], [2, 4, 8]).join(','));`,
          solutionExplanation: 'Standard `O(N + M)` merge building block behind Merge Sort and K-Way disk merges.'
        },
        mcqs: [
          { q: 'Guaranteed worst-case time complexity of Merge Sort (even on adversarial inputs)?', opts: ['`O(N^2)`', '**`O(N log N)`**', '`O(N)`', '`O(N * sqrt(N))`'], ans: 1, exp: 'Every split strictly halves the subarray size.' },
          { q: 'Extra auxiliary space required for classic top-down Array Merge Sort?', opts: ['`O(1)`', '`O(log N)`', '**`O(N)`**', '`O(N^2)`'], ans: 2, exp: 'Temporary arrays/scratch buffers hold `N` items during the final merge.' },
          { q: 'Which sorting algorithm is standardly preferred for **Linked Lists** (`Sort List`)?', opts: ['QuickSort', '**Merge Sort** (splits via fast/slow pointers + merges in `O(1)` pointer relinks, no random access needed!)', 'Heap Sort', 'Counting Sort'], ans: 1, exp: 'Linked lists lack `O(1)` indexing needed by Heap/QuickSort.' },
          { q: 'How do databases sort 200 GB of rows when the server only has 8 GB of RAM?', opts: ['Bubble Sort on disk', '**External K-Way Merge Sort** (sort 4 GB chunks in RAM, then stream-merge sorted runs from disk!)', 'QuickSort random pages', 'Load into Hash Set'], ans: 1, exp: 'Sequential disk I/O makes Merge Sort ideal for external storage.' },
          { q: 'Comparison operator inside `merge` preserving equal-key **stability**?', opts: ['`<` only', '**`L[i] <= R[j]`** (left wins ties!)', '`>=`', '`!==`'], ans: 1, exp: 'Guarantees items originally in the left half stay ahead on ties.' }
        ]
      },
      {
        id: 'dsa-quick-sort',
        title: 'Quick Sort',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Lomuto vs Hoare partitioning', 'Pivot selection & randomized O(N log N)', 'In-place O(log N) cache speed', '3-way Dutch National Flag partition'],
        shortSummary: 'Partition arrays in-place around a pivot (`< pivot` left, `> pivot` right) for blazingly cache-friendly `O(N log N)` average performance.',
        whyImportant: 'C/C++/Go standard sort primitives rely heavily on QuickSort partitioning because sequential in-place RAM access minimizes cache misses.',
        realWorldUse: 'In-memory sorting of primitive numbers (`Introsort`), QuickSelect top-K, and partition primitives.',
        explanation: [
          'Pick a `pivot`, partition elements `<= pivot` left and `> pivot` right in-place, then sort the two sub-ranges recursively.',
          'Picking a deterministic edge pivot (`a[hi]`) on an **already-sorted** array splits `[N-1, 0]`, degrading to **`O(N^2)`**! **Randomizing** the pivot (or median-of-three) restores **`O(N log N)`** expected time, and **3-way Dutch Flag partitioning** (`<, ==, >`) eliminates quadratic slowdowns on arrays full of identical duplicates!'
        ],
        howItWorks: 'Lomuto dry run `[10, 7, 8, 9, 5]` (pivot `5`): no items `<= 5`, swaps `5` to `0` -> `[5 | 7, 8, 9, 10]`, locking `5` permanently at index `0`.',
        syntax: 'const pi = partition(a, lo, hi);\nquickSort(a, lo, pi - 1); quickSort(a, pi + 1, hi);',
        keyRules: [
          'Randomize pivot (or median-of-3) before partitioning to avoid `O(N^2)` on sorted inputs',
          'Standard QuickSort is **In-Place (`O(log N)` stack)** but **UNSTABLE**',
          'Use **Introsort** (switch to Heap Sort if depth exceeds `2 * log2 N`) or 3-way partition for guaranteed `O(N log N)` worst-case safety'
        ],
        commonMistakes: [
          'Picking `pivot = a[hi]` blindly in benchmarks and failing TLE on already-sorted adversarial inputs',
          'Using Lomuto partition on arrays containing 100,000 identical `[7,7,7...]` entries (`O(N^2)` unless 3-way or Hoare!)'
        ],
        terminology: [
          { term: 'Lomuto Partition', definition: 'Single-direction pivot partition locking pivot cleanly at final index `p`.' },
          { term: '3-Way Partition', definition: 'Grouping `< pivot`, `== pivot`, and `> pivot` zones simultaneously so duplicates never recurse (`O(N)` on all-equal arrays).' }
        ],
        code: `function quickSort(a, lo = 0, hi = a.length - 1) {
  if (lo >= hi) return a;
  const pIdx = lo + Math.floor(Math.random() * (hi - lo + 1));
  [a[pIdx], a[hi]] = [a[hi], a[pIdx]];
  const pivot = a[hi];
  let i = lo;
  for (let j = lo; j < hi; j++) {
    if (a[j] <= pivot) { [a[i], a[j]] = [a[j], a[i]]; i++; }
  }
  [a[i], a[hi]] = [a[hi], a[i]];
  quickSort(a, lo, i - 1);
  quickSort(a, i + 1, hi);
  return a;
}
console.log(quickSort([10, 7, 8, 9, 1, 5]).join(','));`,
        expectedOutput: `1,5,7,8,9,10`,
        lineByLine: [
          { line: '[a[pIdx], a[hi]] = [a[hi], a[pIdx]];', explanation: 'Random pivot prevents adversarial sorted-input `O(N^2)` splits.' },
          { line: 'if (a[j] <= pivot) { [a[i], a[j]] = ...; i++; }', explanation: 'Partitions items `<= pivot` left of `i`, locking `pivot` at final index `i`.' }
        ],
        exercise: {
          title: '3-Way Dutch National Flag Partition',
          question: 'Partition `[2, 0, 2, 1, 1, 0]` in-place cleanly in one `O(N)` pass into `"0,0,1,1,2,2"`.',
          requirements: ['Maintain `lo`, `mid`, `hi` pointers (`O(1)` extra space)'],
          starterCode: `function sort012(nums) {\n  // lo, mid, hi single-pass 3-way partition\n}\nconsole.log(sort012([2, 0, 2, 1, 1, 0]).join(','));`,
          hint: 'Swap `0` to `lo++` & `mid++`; keep `1` with `mid++`; swap `2` to `hi--` (WITHOUT incrementing `mid`!).',
          testCases: [{ input: '', expectedOutput: '0,0,1,1,2,2' }],
          solutionCode: `function sort012(nums) {\n  const a = [...nums]; let lo = 0, mid = 0, hi = a.length - 1;\n  while (mid <= hi) {\n    if (a[mid] === 0) { [a[lo], a[mid]] = [a[mid], a[lo]]; lo++; mid++; }\n    else if (a[mid] === 1) mid++;\n    else { [a[mid], a[hi]] = [a[hi], a[mid]]; hi--; }\n  }\n  return a;\n}\nconsole.log(sort012([2, 0, 2, 1, 1, 0]).join(','));`,
          solutionExplanation: 'Groups `0`s, `1`s, and `2`s cleanly in one pass—same invariant behind 3-way QuickSort!'
        },
        mcqs: [
          { q: 'What triggers deterministic Lomuto QuickSort (`pivot = a[hi]`) to degrade to **`O(N^2)`** worst-case?', opts: ['Random floats', 'Already-sorted or reverse-sorted arrays causing extreme `[N-1, 0]` splits!', 'Negative numbers', 'Power-of-2 length'], ans: 1, exp: 'Randomizing pivots or median-of-3 eliminates predictable worst-case inputs.' },
          { q: 'Why do primitive array sorters often beat Merge Sort in speed despite identical `O(N log N)` average Big O?', opts: ['Simpler recursion', '**In-place `O(1)` buffer reuse + superior L1/L2 CPU cache locality**!', 'Fewer lines', 'Stable ties'], ans: 1, exp: 'Avoids allocating and thrashing an auxiliary `O(N)` array.' },
          { q: 'In Dutch National Flag (`0, 1, 2`), why do we NOT increment `mid++` after swapping `a[mid] === 2` with `a[hi]`?', opts: ['Off-by-one bug', 'The element brought back from `a[hi]` has NEVER been inspected yet (could be `0` or `2`)!', 'Faster CPU', 'Avoids `lo`'], ans: 1, exp: 'Only `lo` guarantees `0`/`1`; `hi` holds unexplored entries.' },
          { q: 'Is standard QuickSort **Stable**?', opts: ['Yes', '**No — long partition swaps reorder equal elements**', 'Only with random pivot', 'Only on strings'], ans: 1, exp: 'Pick Merge Sort or Timsort whenever tie order matters.' },
          { q: 'How does C++ `std::sort` (**Introsort**) guarantee `O(N log N)` worst-case while keeping QuickSort’s fast cache behavior?', opts: ['Runs Bubble Sort first', 'Monitors recursion depth and falls back to **Heap Sort** if depth exceeds `2 * log2(N)` (plus Insertion Sort for tiny runs)!', 'Uses `Set`', 'Always calls Merge Sort'], ans: 1, exp: 'Combines best-of-all-three practical sorting traits cleanly.' }
        ]
      },
      {
        id: 'dsa-heap-sort',
        title: 'Heap Sort: In-Place Priority Tree Sorting',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['O(N) Floyd bottom-up heapify', 'Max-Heap extract-max tail swap', 'O(N log N) worst-case & O(1) space', 'Why Heap Sort lacks cache locality'],
        shortSummary: 'Build an implicit Max-Heap in-place (`O(N)` build!) and repeatedly extract the largest element to sort in `O(N log N)` worst-case with `O(1)` space.',
        whyImportant: 'Heap Sort uniquely guarantees **BOTH `O(N log N)` worst-case time AND `O(1)` auxiliary space**—serving as Introsort’s worst-case safety net.',
        realWorldUse: 'Real-time / safety-critical memory-tight systems and C++ Introsort fallback paths.',
        explanation: [
          'Map a binary tree directly onto array indices: left child = `2*i + 1`, right child = `2*i + 2`. Bottom-up `siftDown` from `Math.floor(n / 2) - 1` down to `0` constructs a Max-Heap in strictly **`O(N)` time**!',
          'Repeatedly swap `a[0]` (max) with end index `end`, shrink heap `end--`, and `siftDown(0)` in `O(log N)`.'
        ],
        howItWorks: 'Index jumps `(i -> 2i+1)` stride widely across RAM as heaps grow, hurting CPU cache prefetchers relative to QuickSort.',
        syntax: 'for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(a, n, i);',
        keyRules: [
          'Bottom-up Floyd `buildHeap` runs in **`O(N)`**, NOT `O(N log N)`',
          'Worst-case time is `O(N log N)` AND auxiliary space is **`O(1)`** (if iterative `siftDown`)',
          'Heap Sort is **UNSTABLE** because root swaps jump far across equal keys'
        ],
        commonMistakes: [
          'Forgetting to pass shrinking heap boundary `size = end` into `siftDown` (corrupting sorted suffix elements!)',
          'Assuming `buildHeap` takes `O(N log N)` in interviews (most leaves sift 0–1 levels, summing to `< 2N` ops = `O(N)`!)'
        ],
        terminology: [
          { term: 'Implicit Binary Tree', definition: 'Mapping parent/child relationships solely via index math (`2i+1`, `2i+2`) with zero pointer memory.' },
          { term: 'Sift Down (Max-Heapify)', definition: 'Pushing a smaller root down toward larger children until heap order restores (`O(log N)`).' }
        ],
        code: `function heapSort(nums) {
  const a = [...nums], n = a.length;
  const sift = (size, i) => {
    while (true) {
      let big = i, l = 2 * i + 1, r = 2 * i + 2;
      if (l < size && a[l] > a[big]) big = l;
      if (r < size && a[r] > a[big]) big = r;
      if (big === i) break;
      [a[i], a[big]] = [a[big], a[i]];
      i = big;
    }
  };
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) sift(n, i);
  for (let end = n - 1; end > 0; end--) { [a[0], a[end]] = [a[end], a[0]]; sift(end, 0); }
  return a;
}
console.log(heapSort([12, 11, 13, 5, 6, 7]).join(','));`,
        expectedOutput: `5,6,7,11,12,13`,
        lineByLine: [
          { line: 'for (let i = Math.floor(n / 2) - 1; i >= 0; i--) sift(n, i);', explanation: 'Bottom-up Max-Heap build in strict `O(N)`.' },
          { line: '[a[0], a[end]] = [a[end], a[0]]; sift(end, 0);', explanation: 'Locks max element at `end` and repairs reduced heap `[0..end-1]`.' }
        ],
        exercise: {
          title: 'Build Max-Heap In-Place & Inspect Root',
          question: 'Run Floyd bottom-up Max-Heapify on `[4, 10, 3, 5, 1]` and log `"Root=" + heap[0] + " Size=" + heap.length`.',
          requirements: ['Use `siftDown` bottom-up from `(n>>1)-1` to `0`'],
          starterCode: `function buildMax(a) {\n  // bottom-up siftDown\n}\nconst h = buildMax([4, 10, 3, 5, 1]);\nconsole.log('Root=' + h[0] + ' Size=' + h.length);`,
          hint: 'Root of a valid Max-Heap holds global max `10`.',
          testCases: [{ input: '', expectedOutput: 'Root=10 Size=5' }],
          solutionCode: `function buildMax(nums) {\n  const a = [...nums], n = a.length;\n  for (let i = (n >> 1) - 1; i >= 0; i--) {\n    let cur = i;\n    while (true) {\n      let big = cur, l = 2 * cur + 1, r = 2 * cur + 2;\n      if (l < n && a[l] > a[big]) big = l;\n      if (r < n && a[r] > a[big]) big = r;\n      if (big === cur) break;\n      [a[cur], a[big]] = [a[big], a[cur]];\n      cur = big;\n    }\n  }\n  return a;\n}\nconst h = buildMax([4, 10, 3, 5, 1]);\nconsole.log('Root=' + h[0] + ' Size=' + h.length);`,
          solutionExplanation: 'Produces a valid Max-Heap with root `10` in linear `O(N)` work.'
        },
        mcqs: [
          { q: 'Time complexity of building a Heap bottom-up (`Floyd buildHeap`) over `N` unsorted elements?', opts: ['`O(N^2)`', '`O(N log N)`', '**`O(N)`** (half of nodes are leaves doing 0 work!)', '`O(log N)`'], ans: 2, exp: 'Sum `Sum(k=1..log N) k * N / 2^(k+1) <= N`, yielding linear build!' },
          { q: 'Unique asymptotic combination achieved by iterative **Heap Sort**?', opts: ['`O(N)` time, `O(1)` space', '**Worst-case `O(N log N)` time AND `O(1)` extra space**', 'Always Stable + `O(1)` space', '`O(1)` worst-case'], ans: 1, exp: 'Merge Sort uses `O(N)` space; QuickSort has `O(N^2)` worst case.' },
          { q: 'Why do general benchmarks still show **QuickSort** ~2x faster than Heap Sort on large RAM arrays?', opts: ['Heap Sort loops extra', 'Heap Sort jumps widely (`i -> 2i+1`) causing frequent **CPU L1/L2 cache misses**, whereas QuickSort scans linearly!', 'Heap Sort isn’t `O(N log N)`', 'QuickSort is stable'], ans: 1, exp: 'Memory access locality matters enormously on modern CPUs.' },
          { q: 'In a 0-indexed array Heap, exact parent index formula for child node `i` (`i > 0`)?', opts: ['`i / 2`', '**`Math.floor((i - 1) / 2)`**', '`2 * i + 1`', '`i - 1`'], ans: 1, exp: 'Inverse of `2*p + 1` and `2*p + 2`.' },
          { q: 'Does Heap Sort preserve original tie order (**Stability**)?', opts: ['Yes', '**No — root-to-tail swaps reorder tied keys**', 'Only for positive integers', 'Only in C++'], ans: 1, exp: 'Unstable like Selection Sort and QuickSort.' }
        ]
      },
      {
        id: 'dsa-counting-radix-heap-sort',
        title: 'Counting Sort & Radix Sort: Linear O(N + K) Sorting',
        chapterTitle: 'Chapter 2: Searching & Sorting',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Comparison lower bound Omega(N log N)', 'Counting Sort bucket frequencies', 'Prefix counts backward fill for Stability!', 'LSD Radix Sort digit-by-digit'],
        shortSummary: 'Break the comparison `O(N log N)` barrier by sorting bounded integers or fixed-digit keys in linear `O(N + K)` time.',
        whyImportant: 'Knowing WHY comparison sorts cannot beat `O(N log N)` and WHEN Counting/Radix Sort beats them in `O(N)` is a classic CS insight.',
        realWorldUse: 'Sorting millions of 32-bit timestamps, byte counts, IP addresses, and suffix-array doubling steps.',
        explanation: [
          'Any comparison-only sort requires at least `log2(N!) = Omega(N log N)` comparisons. **Counting Sort** skips comparisons completely by tallying frequencies inside an array of size `K = maxVal + 1`, then walking **backward (`n-1..0`)** using prefix counts for **Stability**!',
          '**LSD Radix Sort** runs Stable Counting Sort across digits from least-significant to most-significant (`O(d * (N + B))`), sorting huge 32-bit ints cleanly in base `256` in just `4` linear passes!'
        ],
        howItWorks: 'Crucial rule: Radix Sort ONLY works properly if each inner digit pass uses a **Stable** sort (so higher digits keep prior lower-digit tie order!).',
        syntax: 'for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) countingByDigit(arr, exp);',
        keyRules: [
          'Use Counting Sort strictly when value range `K` is small (`K ~ O(N)`, never `K = 10^9` on sparse ints!)',
          'Iterate **backward (`n - 1 -> 0`)** when placing elements using cumulative counts to preserve **Stability**',
          'Radix Sort requires a **Stable** sub-sort on every digit pass'
        ],
        commonMistakes: [
          'Trying Counting Sort directly on `[1, 1_000_000_000]` (allocates a 4 GB array for 2 numbers!)',
          'Sorting LSD Radix Sort digits with an unstable sub-sort (corrupts tie ordering from earlier digits!)'
        ],
        terminology: [
          { term: 'Comparison Lower Bound', definition: 'Information-theoretic proof that sorting `N!` permutations via comparisons takes `>= Omega(N log N)` steps.' },
          { term: 'LSD Radix Sort', definition: 'Sorting fixed-width keys from Least Significant Digit upward via stable base-B buckets.' }
        ],
        code: `function radixSort(nums) {
  let a = [...nums];
  const max = Math.max(...a);
  for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
    const out = new Array(a.length), cnt = new Array(10).fill(0);
    for (const x of a) cnt[Math.floor(x / exp) % 10]++;
    for (let d = 1; d < 10; d++) cnt[d] += cnt[d - 1];
    for (let i = a.length - 1; i >= 0; i--) {
      const d = Math.floor(a[i] / exp) % 10;
      out[--cnt[d]] = a[i];
    }
    a = out;
  }
  return a;
}
console.log(radixSort([170, 45, 75, 90, 802, 24, 2, 66]).join(','));`,
        expectedOutput: `2,24,45,66,75,90,170,802`,
        lineByLine: [
          { line: 'for (let d = 1; d < 10; d++) cnt[d] += cnt[d - 1];', explanation: 'Turns counts into ending positions per digit bucket `0..9`.' },
          { line: 'for (let i = a.length - 1; i >= 0; i--)', explanation: 'Backward fill preserves exact lower-digit tie order (**Stable**!).' }
        ],
        exercise: {
          title: 'Stable Counting Sort for Small Ages [0..100]',
          question: 'Sort `[4, 2, 2, 8, 3, 3, 1]` using Counting Sort (`O(N + K)`) and log `"1,2,2,3,3,4,8"`.',
          requirements: ['Use frequency array + prefix positions + backward stable placement'],
          starterCode: `function countingSort(nums) {\n  // sort non-negative integers via count buckets\n}\nconsole.log(countingSort([4, 2, 2, 8, 3, 3, 1]).join(','));`,
          hint: 'Find `max`, build `cnt`, prefix sum `cnt`, loop `i = n-1..0` placing into `out[--cnt[a[i]]]`.',
          testCases: [{ input: '', expectedOutput: '1,2,2,3,3,4,8' }],
          solutionCode: `function countingSort(nums) {\n  const max = Math.max(...nums), cnt = new Array(max + 1).fill(0), out = new Array(nums.length);\n  for (const x of nums) cnt[x]++;\n  for (let i = 1; i <= max; i++) cnt[i] += cnt[i - 1];\n  for (let i = nums.length - 1; i >= 0; i--) out[--cnt[nums[i]]] = nums[i];\n  return out;\n}\nconsole.log(countingSort([4, 2, 2, 8, 3, 3, 1]).join(','));`,
          solutionExplanation: 'Zero element-to-element comparisons executed (`O(N + K)` time).'
        },
        mcqs: [
          { q: 'Mathematical minimum worst-case complexity for ANY **comparison-based** sorting algorithm (`Quick`, `Merge`, `Heap`)?', opts: ['`O(N)`', '**`Omega(N log N)`**', '`O(N^2)`', '`O(log N)`'], ans: 1, exp: 'Decision tree height of `N!` outcomes is `log2(N!) = Theta(N log N)`.' },
          { q: 'Why MUST the digit-pass subroutine inside **LSD Radix Sort** be **Stable**?', opts: ['Faster math', 'Otherwise the `10s` digit pass scrambles the already-sorted `1s` digit tie order (e.g. `24` vs `21`)!', 'Prevents overflow', 'Uses less RAM'], ans: 1, exp: 'Stability preserves lower-digit order across higher passes.' },
          { q: 'When is raw **Counting Sort** a catastrophic memory choice?', opts: ['Sorting exam grades `0..100` for 10,000 students', 'Sorting 50 random 64-bit IDs spanning `[0 .. 10^12]` (huge sparse range `K`)!', 'Sorting bytes `0..255`', 'Sorting lowercase chars'], ans: 1, exp: 'Space scales with `O(N + K)` where `K = max - min`.' },
          { q: 'Why does Counting Sort fill output array **backward** (`i = n - 1 -> 0`) using cumulative counts?', opts: ['Simpler bounds', 'Assigning `out[--cnt[key]]` from right to left keeps later equal keys at higher indices -> **Stability**!', 'Saves 1 pass', 'Avoids zeros'], ans: 1, exp: 'Walking forward would reverse tied records.' },
          { q: 'Complexity of **Radix Sort** sorting `N` 32-bit integers using Base `256` (`2^8`, `4` passes)?', opts: ['`O(N^2)`', '**`O(4 * (N + 256)) = O(N)`**!', '`O(256^4)`', '`O(N log N)`'], ans: 1, exp: 'Fixed 4 passes beats `O(N log N)` cleanly for large numeric datasets.' }
        ]
      }
    ]
  }
];
