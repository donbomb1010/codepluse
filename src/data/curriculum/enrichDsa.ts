import type {
  CodingExerciseItem,
  ProjectItem,
  TopicAssessments
} from '../../types/curriculum';

export interface LessonEnrichment {
  exercises?: CodingExerciseItem[];
  assessments?: TopicAssessments;
}

export const DSA_PROJECTS: ProjectItem[] = [
  {
    id: 'dsa-proj-lru-scheduler',
    title: 'In-Memory LRU Cache Engine',
    difficulty: 'Intermediate',
    overview:
      'Build an O(1) Least Recently Used (LRU) key-value cache combining Map insertion order eviction and capacity bounds.',
    objectives: [
      'Implement O(1) get and put operations using JavaScript Map order semantics',
      'Evict the oldest unused key cleanly when capacity is reached',
      'Verify deterministic eviction traces across multiple workloads'
    ],
    requiredConcepts: ['Hash Map Lookup', 'Doubly Linked List / Ordered Map', 'Cache Eviction'],
    steps: [
      'Initialize a class LRUCache with fixed capacity',
      'On get(key), return -1 if missing or move key to most-recently-used end',
      'On put(key, value), refresh position and evict the first Map key when overflowing'
    ],
    sourceCode: `class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const val = this.map.get(key);
    this.map.delete(key);
    this.map.set(key, val);
    return val;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) {
      const oldest = this.map.keys().next().value;
      this.map.delete(oldest);
    }
  }
}

const cache = new LRUCache(2);
cache.put(1, 'A');
cache.put(2, 'B');
cache.get(1);
cache.put(3, 'C');
console.log(cache.get(2), cache.get(1), cache.get(3));`,
    expectedResult: '-1 A C',
    explanation:
      'Accessing key 1 refreshes it, making key 2 the least recently used entry so inserting key 3 evicts 2.',
    extensions: ['Add TTL expiration timestamps', 'Track hit/miss ratio telemetry'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'dsa-proj-shortest-path',
    title: 'City Route Shortest-Path Pathfinder',
    difficulty: 'Advanced',
    overview:
      'Compute minimum travel weights across a weighted directed city graph using Dijkstra priority queue relaxation.',
    objectives: [
      'Represent a weighted adjacency list cleanly',
      'Relax outgoing edges greedily using minimum accumulated distance',
      'Print shortest path costs from source hub to every destination'
    ],
    requiredConcepts: ['Weighted Graphs', 'Min-Heap / Greedy Relaxation', 'Dijkstra'],
    steps: [
      'Store edges as [neighbor, weight] pairs per vertex',
      'Track dist array initialized to Infinity with dist[src] = 0',
      'Pop unvisited node with smallest distance and relax neighbors'
    ],
    sourceCode: `function shortestPaths(n, edges, src) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) adj[u].push([v, w]);
  const dist = Array(n).fill(Infinity);
  const visited = Array(n).fill(false);
  dist[src] = 0;

  for (let step = 0; step < n; step++) {
    let u = -1;
    for (let i = 0; i < n; i++) {
      if (!visited[i] && (u === -1 || dist[i] < dist[u])) u = i;
    }
    if (u === -1 || dist[u] === Infinity) break;
    visited[u] = true;
    for (const [v, w] of adj[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  return dist;
}

console.log(shortestPaths(4, [[0,1,4],[0,2,1],[2,1,2],[1,3,1]], 0).join(','));`,
    expectedResult: '0,3,1,4',
    explanation:
      'Going 0 -> 2 -> 1 -> 3 gives cost 1 + 2 + 1 = 4, beating the direct 0 -> 1 edge of weight 4.',
    extensions: ['Swap linear scan for a Binary Min-Heap', 'Reconstruct full parent path array'],
    languageLabel: 'JavaScript'
  }
];

function buildDsaAssessment(
  idPrefix: string,
  mcqs: Array<{
    q: string;
    opts: string[];
    ans: number;
    exp: string;
    diff?: 'Beginner' | 'Elementary' | 'Intermediate' | 'Advanced';
  }>,
  outputPrediction: { code: string; out: string; exp: string },
  findError: { buggy: string; desc: string; fixed: string },
  interview: Array<{ q: string; a: string }>
): TopicAssessments {
  return {
    mcqs: mcqs.map((m, idx) => ({
      id: `${idPrefix}-mcq-${idx + 1}`,
      question: m.q,
      options: m.opts,
      correctIndex: m.ans,
      explanation: m.exp,
      difficulty: m.diff || 'Intermediate'
    })),
    outputPredictions: [
      {
        id: `${idPrefix}-out-1`,
        code: outputPrediction.code,
        expectedOutput: outputPrediction.out,
        explanation: outputPrediction.exp
      }
    ],
    findErrors: [
      {
        id: `${idPrefix}-err-1`,
        buggyCode: findError.buggy,
        errorDescription: findError.desc,
        fixedCode: findError.fixed
      }
    ],
    shortAnswers: interview.map((item) => ({ question: item.q, sampleAnswer: item.a })),
    interviewQuestions: interview.map((item) => ({ question: item.q, answer: item.a }))
  };
}

export const DSA_LESSON_ENRICHMENTS: Record<string, LessonEnrichment> = {
  'dsa-what-is-ds': {
    exercises: [
      {
        id: 'ex-dsa-max-min-sum',
        difficulty: 'Beginner',
        title: 'Array Summary (Min, Max, Sum)',
        question: 'Read comma-separated integers from stdin and print "min,max,sum".',
        requirements: ['Parse stdin into an integer array', 'Compute minimum, maximum, and total in O(n) single pass'],
        constraints: '1 <= array.length <= 10^4',
        inputFormat: 'Comma-separated numbers, e.g. 4,9,2,7',
        outputFormat: 'Single line: min,max,sum',
        starterCode: `const nums = stdin.trim().split(',').map(Number);
// Compute min, max, sum in O(n) time
let min = nums[0], max = nums[0], sum = 0;
for (const n of nums) {
  // update min, max, sum
}
console.log(\`\${min},\${max},\${sum}\`);`,
        testCases: [
          { input: '4,9,2,7', expectedOutput: '2,9,22' },
          { input: '-5,0,12,3', expectedOutput: '-5,12,10' },
          { input: '8', expectedOutput: '8,8,8' }
        ],
        hint: 'Initialize min and max to nums[0], and accumulate sum inside one loop.',
        solutionCode: `const nums = stdin.trim().split(',').map(Number);
let min = nums[0], max = nums[0], sum = 0;
for (const n of nums) {
  if (n < min) min = n;
  if (n > max) max = n;
  sum += n;
}
console.log(\`\${min},\${max},\${sum}\`);`,
        solutionExplanation: 'A single pass inspects each element once in O(n) time and O(1) extra space.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-what-is-ds',
      [
        {
          q: 'Which Big-O complexity represents constant-time array index access arr[i]?',
          opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
          ans: 0,
          exp: 'Contiguous memory calculates baseAddress + i * elementSize in one arithmetic step.',
          diff: 'Beginner'
        },
        {
          q: 'Why do Big-O bounds drop constant coefficients such as 2n + 5 -> O(n)?',
          opts: [
            'Constants become insignificant compared to growth rate as n -> infinity',
            'CPUs ignore constant instructions',
            'Big-O only measures memory, never speed',
            'Recursion removes constants automatically'
          ],
          ans: 0,
          exp: 'Asymptotic notation models how cost scales when input size grows arbitrarily large.'
        },
        {
          q: 'A nested loop where both loops run from 0 to n-1 usually results in what time complexity?',
          opts: ['O(n)', 'O(log n)', 'O(n^2)', 'O(2^n)'],
          ans: 2,
          exp: 'n iterations outer * n iterations inner yields n^2 total steps.'
        }
      ],
      {
        code: `let steps = 0;\nfor (let i = 1; i < 16; i *= 2) steps++;\nconsole.log(steps);`,
        out: '4',
        exp: 'Doubling i (1, 2, 4, 8) runs log2(16) = 4 iterations.'
      },
      {
        buggy: `let max = 0;\nfor (const n of [-5, -2, -9]) if (n > max) max = n;`,
        desc: 'Initializing max to 0 fails when all numbers in the array are negative.',
        fixed: `let max = -Infinity;\nfor (const n of [-5, -2, -9]) if (n > max) max = n;`
      },
      [
        {
          q: 'What is the difference between O(n) and Theta(n)?',
          a: 'Big-O expresses an asymptotic upper bound, whereas Theta expresses a tight bound (both upper and lower).'
        }
      ]
    )
  },

  'dsa-prefix-sum': {
    exercises: [
      {
        id: 'ex-dsa-range-sum',
        difficulty: 'Beginner',
        title: 'Range Sum Query (L to R)',
        question: 'Line 1 is comma-separated numbers; Line 2 is "L,R" (0-indexed inclusive). Print sum(L..R).',
        requirements: ['Build a prefix sum array', 'Answer the range query in O(1) using pref[R + 1] - pref[L]'],
        inputFormat: 'Line 1: 2,4,6,8,10\\nLine 2: 1,3',
        outputFormat: 'Integer range sum',
        starterCode: `const [row, range] = stdin.trim().split('\\n');
const arr = row.split(',').map(Number);
const [L, R] = range.split(',').map(Number);
// Build prefix array of length arr.length + 1
console.log(0);`,
        testCases: [
          { input: '2,4,6,8,10\n1,3', expectedOutput: '18' },
          { input: '5,-2,7,1\n0,3', expectedOutput: '11' },
          { input: '10,20,30\n2,2', expectedOutput: '30' }
        ],
        hint: 'pref[0] = 0; pref[i + 1] = pref[i] + arr[i]; answer = pref[R + 1] - pref[L].',
        solutionCode: `const [row, range] = stdin.trim().split('\\n');
const arr = row.split(',').map(Number);
const [L, R] = range.split(',').map(Number);
const pref = [0];
for (const x of arr) pref.push(pref[pref.length - 1] + x);
console.log(pref[R + 1] - pref[L]);`,
        solutionExplanation: 'Storing pref[0] = 0 eliminates boundary checks when L === 0.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-prefix-sum',
      [
        {
          q: 'After O(n) preprocessing, what is the time complexity of each range sum query [L..R]?',
          opts: ['O(1)', 'O(log n)', 'O(R - L)', 'O(n)'],
          ans: 0,
          exp: 'Two array lookups pref[R + 1] - pref[L] run in O(1) time.'
        },
        {
          q: 'Why is prefix array usually sized n + 1 with pref[0] = 0?',
          opts: [
            'To handle L = 0 uniformly without an if (L === 0) branch',
            'JavaScript arrays require a leading zero',
            'It halves space complexity',
            'To sort negative values'
          ],
          ans: 0,
          exp: 'With pref[0] = 0, range(0, R) cleanly computes pref[R + 1] - pref[0].'
        },
        {
          q: 'Which problem directly combines prefix sums with a Hash Map in O(n)?',
          opts: [
            'Count of subarrays with sum equal to k',
            'Binary search in rotated sorted array',
            'Topological sorting of a DAG',
            'Quicksort pivot selection'
          ],
          ans: 0,
          exp: 'Tracking seen frequencies of (currentPrefix - k) finds all matching subarrays in one pass.'
        }
      ],
      {
        code: `const pref = [0, 3, 7, 12];\nconsole.log(pref[3] - pref[1]);`,
        out: '9',
        exp: 'pref[3] - pref[1] equals elements at index 1 and 2 (4 + 5 = 9).'
      },
      {
        buggy: `const ans = pref[R] - pref[L]; // using 1-indexed pref without R+1`,
        desc: 'Subtracting pref[L] drops element L itself; use pref[R + 1] - pref[L] when pref[0] = 0.',
        fixed: `const ans = pref[R + 1] - pref[L];`
      },
      [
        {
          q: 'When should you prefer a Fenwick Tree over a plain prefix sum array?',
          a: 'When elements mutate frequently; plain prefix sums take O(n) per update whereas Fenwick Trees handle updates and queries in O(log n).'
        }
      ]
    )
  },

  'dsa-two-pointers': {
    exercises: [
      {
        id: 'ex-dsa-two-sum-sorted',
        difficulty: 'Beginner',
        title: 'Max Subarray Sum of Size K',
        question: 'Line 1: comma-separated numbers. Line 2: integer K. Print the maximum sum of any contiguous subarray of length K.',
        requirements: ['Use fixed-size sliding window in O(n) time'],
        inputFormat: '2,1,5,1,3,2\\n3',
        outputFormat: '9',
        starterCode: `const [row, kStr] = stdin.trim().split('\\n');
const nums = row.split(',').map(Number);
const k = Number(kStr);
// Slide a window of size k
console.log(0);`,
        testCases: [
          { input: '2,1,5,1,3,2\n3', expectedOutput: '9' },
          { input: '2,3,4,1,5\n2', expectedOutput: '7' },
          { input: '-1,-5,-2,-3\n2', expectedOutput: '-5' }
        ],
        hint: 'Maintain windowSum: add nums[i] and subtract nums[i - k] once i >= k.',
        solutionCode: `const [row, kStr] = stdin.trim().split('\\n');
const nums = row.split(',').map(Number);
const k = Number(kStr);
let win = 0;
for (let i = 0; i < k; i++) win += nums[i];
let best = win;
for (let i = k; i < nums.length; i++) {
  win += nums[i] - nums[i - k];
  if (win > best) best = win;
}
console.log(best);`,
        solutionExplanation: 'Reusing the previous window sum avoids recomputing k additions per index.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-two-pointers',
      [
        {
          q: 'Opposite-direction two pointers (left = 0, right = n - 1) for pair-sum requires what input property?',
          opts: ['Sorted array', 'Unique positive integers only', 'Prime length', 'Power-of-two size'],
          ans: 0,
          exp: 'Sorted order guarantees moving left++ strictly increases the sum and right-- decreases it.'
        },
        {
          q: 'In variable-size sliding window, each element is added and removed at most once, yielding what runtime?',
          opts: ['O(n)', 'O(n^2)', 'O(k * n)', 'O(log n)'],
          ans: 0,
          exp: 'Both left and right pointers advance monotonically up to n steps -> O(2n) = O(n).'
        },
        {
          q: 'When sliding a window over negative numbers, why can variable non-negative-style shrinking fail for target sum?',
          opts: [
            'Removing a negative number increases the window sum instead of shrinking it',
            'Arrays cannot hold negative values',
            'Sliding windows only work on strings',
            'Pointers overflow integers'
          ],
          ans: 0,
          exp: 'Monotonic window shrinking assumes adding elements increases the metric.'
        }
      ],
      {
        code: `let l = 0, r = 3, arr = [1, 4, 6, 9];\nconsole.log(arr[l] + arr[r]);`,
        out: '10',
        exp: 'arr[0] + arr[3] = 1 + 9 = 10.'
      },
      {
        buggy: `while (left <= right) { // palindrome check skipping middle is fine, but pair sum can pick same index twice }`,
        desc: 'For Two-Sum Distinct Indices, using left <= right allows pairing arr[left] with itself.',
        fixed: `while (left < right) { /* distinct elements guaranteed */ }`
      },
      [
        {
          q: 'Name two classic problems solved with fast/slow pointers.',
          a: 'Finding the middle node of a linked list and detecting cycles (Floyd tortoise & hare).'
        }
      ]
    )
  },

  'dsa-hash-map': {
    exercises: [
      {
        id: 'ex-dsa-two-sum',
        difficulty: 'Beginner',
        title: 'Two Sum Indices',
        question: 'Line 1: comma-separated numbers. Line 2: target integer. Print "i,j" indices (i < j) adding to target.',
        requirements: ['Solve in O(n) average time using a Map'],
        inputFormat: '2,7,11,15\\n9',
        outputFormat: '0,1',
        starterCode: `const [row, tStr] = stdin.trim().split('\\n');
const nums = row.split(',').map(Number);
const target = Number(tStr);
const seen = new Map();
// Find indices i, j such that nums[i] + nums[j] === target`,
        testCases: [
          { input: '2,7,11,15\n9', expectedOutput: '0,1' },
          { input: '3,2,4\n6', expectedOutput: '1,2' },
          { input: '3,3\n6', expectedOutput: '0,1' }
        ],
        hint: 'Check seen.has(target - nums[i]) BEFORE calling seen.set(nums[i], i).',
        solutionCode: `const [row, tStr] = stdin.trim().split('\\n');
const nums = row.split(',').map(Number);
const target = Number(tStr);
const seen = new Map();
for (let i = 0; i < nums.length; i++) {
  const need = target - nums[i];
  if (seen.has(need)) {
    console.log(\`\${seen.get(need)},\${i}\`);
    break;
  }
  seen.set(nums[i], i);
}`,
        solutionExplanation: 'Checking complement before inserting handles duplicate values like [3, 3] cleanly.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-hash-map',
      [
        {
          q: 'What is the average-case lookup time complexity of a hash table?',
          opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
          ans: 0,
          exp: 'A good hash function distributes keys evenly across buckets for constant-time lookup.'
        },
        {
          q: 'What happens in worst case if every key collides into the same bucket (chaining)?',
          opts: ['Lookup degrades to O(n)', 'The hash map refuses inserts', 'Complexity becomes O(log n)', 'Memory shrinks to zero'],
          ans: 0,
          exp: 'Scanning one bucket containing all n colliding entries takes linear O(n) time.'
        },
        {
          q: 'Why prefer JavaScript Map over plain object {} for arbitrary dynamic keys?',
          opts: [
            'Map avoids prototype key collisions (like constructor/toString) and preserves insertion order',
            'Objects cannot store numbers',
            'Map compiles to machine code',
            'Objects are immutable'
          ],
          ans: 0,
          exp: 'Map isolates data from Object.prototype and supports non-string keys natively.'
        }
      ],
      {
        code: `const m = new Map([['a', 1]]);\nm.set('b', 2);\nconsole.log(m.size, m.has('a'));`,
        out: '2 true',
        exp: 'Map has two entries and contains key a.'
      },
      {
        buggy: `if (counts[word]) counts[word]++; // breaks on word === "constructor"`,
        desc: 'Plain JS objects inherit prototype keys like constructor or toString.',
        fixed: `counts.set(word, (counts.get(word) || 0) + 1); // use Map`
      },
      [
        {
          q: 'How do open addressing and separate chaining resolve collisions differently?',
          a: 'Separate chaining stores a linked list/array per bucket, while open addressing probes another empty slot inside the main array.'
        }
      ]
    )
  },

  'dsa-linear-search': {
    exercises: [
      {
        id: 'ex-dsa-first-occurrence',
        difficulty: 'Beginner',
        title: 'First Occurrence Index',
        question: 'Line 1: comma-separated numbers. Line 2: target. Print first index of target or -1.',
        requirements: ['Scan left-to-right and return immediately on first match'],
        inputFormat: '10,25,30,25\\n25',
        outputFormat: '1',
        starterCode: `const [row, tStr] = stdin.trim().split('\\n');
const arr = row.split(',').map(Number);
const target = Number(tStr);
// Return index or -1`,
        testCases: [
          { input: '10,25,30,25\n25', expectedOutput: '1' },
          { input: '5,6,7\n9', expectedOutput: '-1' },
          { input: '4,4,4\n4', expectedOutput: '0' }
        ],
        hint: 'Return i inside the loop; print -1 after the loop finishes without match.',
        solutionCode: `const [row, tStr] = stdin.trim().split('\\n');
const arr = row.split(',').map(Number);
const target = Number(tStr);
let idx = -1;
for (let i = 0; i < arr.length; i++) {
  if (arr[i] === target) { idx = i; break; }
}
console.log(idx);`,
        solutionExplanation: 'Breaking on the first equality guarantees the smallest matching index in O(n).'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-linear-search',
      [
        {
          q: 'When MUST you use linear search instead of standard binary search?',
          opts: [
            'When the collection is unsorted or lacks random access (e.g., linked list)',
            'When array length exceeds 1000',
            'When elements are negative',
            'Only in Python'
          ],
          ans: 0,
          exp: 'Binary search requires sorted order and O(1) midpoint indexing.'
        },
        {
          q: 'What are the best-case and worst-case time complexities of linear search?',
          opts: ['Best O(1), Worst O(n)', 'Best O(n), Worst O(n)', 'Best O(1), Worst O(log n)', 'Best O(log n), Worst O(n)'],
          ans: 0,
          exp: 'If target is at index 0 it finishes in 1 check; if absent it checks all n elements.'
        },
        {
          q: 'How much extra space does iterative linear search allocate?',
          opts: ['O(1)', 'O(n)', 'O(log n)', 'O(n^2)'],
          ans: 0,
          exp: 'Only a single index loop variable is needed.'
        }
      ],
      {
        code: `const a = [3, 8, 2];\nlet res = -1;\nfor (let i = 0; i < a.length; i++) if (a[i] === 8) res = i;\nconsole.log(res);`,
        out: '1',
        exp: 'Value 8 is located at index 1.'
      },
      {
        buggy: `for (let i = 0; i <= arr.length; i++) if (arr[i] === target) return i;`,
        desc: 'Using i <= arr.length reads out-of-bounds arr[arr.length] (undefined).',
        fixed: `for (let i = 0; i < arr.length; i++) if (arr[i] === target) return i;`
      },
      [
        {
          q: 'Why can linear search beat binary search on tiny arrays (e.g. length <= 16)?',
          a: 'Sequential cache-friendly memory access and predictable branches avoid midpoint division overhead.'
        }
      ]
    )
  },

  'dsa-binary-search': {
    exercises: [
      {
        id: 'ex-dsa-bsearch',
        difficulty: 'Beginner',
        title: 'Classic & Lower Bound Binary Search',
        question: 'Line 1: sorted comma-separated numbers. Line 2: target. Print index of target or -1.',
        requirements: ['Use O(log n) binary search'],
        inputFormat: '1,3,5,7,9,11\\n7',
        outputFormat: '3',
        starterCode: `const [row, tStr] = stdin.trim().split('\\n');
const arr = row.split(',').map(Number);
const target = Number(tStr);
// Implement binary search in O(log n)`,
        testCases: [
          { input: '1,3,5,7,9,11\n7', expectedOutput: '3' },
          { input: '2,4,6,8\n5', expectedOutput: '-1' },
          { input: '10\n10', expectedOutput: '0' }
        ],
        hint: 'Use lo = 0, hi = arr.length - 1, while (lo <= hi), mid = lo + Math.floor((hi - lo) / 2).',
        solutionCode: `const [row, tStr] = stdin.trim().split('\\n');
const arr = row.split(',').map(Number);
const target = Number(tStr);
let lo = 0, hi = arr.length - 1, ans = -1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (arr[mid] === target) { ans = mid; break; }
  if (arr[mid] < target) lo = mid + 1;
  else hi = mid - 1;
}
console.log(ans);`,
        solutionExplanation: 'Each comparison cuts the remaining search space in half -> O(log n).'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-binary-search',
      [
        {
          q: 'Why compute mid = lo + Math.floor((hi - lo) / 2) instead of (lo + hi) / 2 in typed languages?',
          opts: [
            'To prevent 32-bit signed integer overflow when lo + hi exceeds INT_MAX',
            'Subtraction is faster than addition',
            'It sorts the array first',
            'It doubles search speed'
          ],
          ans: 0,
          exp: 'lo + hi can overflow fixed-width ints even when both indices are valid.'
        },
        {
          q: 'How many comparisons at most does binary search perform on 1,024 sorted items?',
          opts: ['Around 10–11 comparisons', '512 comparisons', '100 comparisons', '1 comparison'],
          ans: 0,
          exp: 'log2(1024) = 10 halving steps.'
        },
        {
          q: 'What condition allows Binary Search on Answer (e.g., Ship Packages / Koko Eating Bananas)?',
          opts: [
            'A monotonic predicate false..false..true..true across candidate answers',
            'Negative edge weights',
            'Prime array size',
            'Exact floating point equality'
          ],
          ans: 0,
          exp: 'Monotonic feasibility splits candidate answers into invalid prefix and valid suffix.'
        }
      ],
      {
        code: `let lo = 0, hi = 4;\nconsole.log(lo + Math.floor((hi - lo) / 2));`,
        out: '2',
        exp: 'Midpoint of [0..4] is index 2.'
      },
      {
        buggy: `while (lo < hi) { if (arr[mid] === target) return mid; }`,
        desc: 'Terminating on lo < hi misses the 1-element range lo === hi unless checked afterward.',
        fixed: `while (lo <= hi) { const mid = lo + Math.floor((hi - lo) / 2); ... }`
      },
      [
        {
          q: 'How do you find the FIRST occurrence of duplicates using binary search?',
          a: 'When arr[mid] >= target, record mid if equal and shrink right boundary (hi = mid - 1) to continue searching left.'
        }
      ]
    )
  },

  'dsa-bubble-sort': {
    exercises: [
      {
        id: 'ex-dsa-bubble-count',
        difficulty: 'Beginner',
        title: 'Sort Using Bubble Sort',
        question: 'Read comma-separated integers and print them sorted ascending separated by commas.',
        requirements: ['Implement Bubble Sort with early-exit swapped flag'],
        inputFormat: '5,1,4,2,8',
        outputFormat: '1,2,4,5,8',
        starterCode: `const arr = stdin.trim().split(',').map(Number);
// Implement Bubble Sort
console.log(arr.join(','));`,
        testCases: [
          { input: '5,1,4,2,8', expectedOutput: '1,2,4,5,8' },
          { input: '3,2,1', expectedOutput: '1,2,3' },
          { input: '1,2,3', expectedOutput: '1,2,3' }
        ],
        hint: 'Swap adjacent pairs if arr[j] > arr[j + 1]; stop early if a pass makes 0 swaps.',
        solutionCode: `const arr = stdin.trim().split(',').map(Number);
for (let i = 0; i < arr.length - 1; i++) {
  let swapped = false;
  for (let j = 0; j < arr.length - 1 - i; j++) {
    if (arr[j] > arr[j + 1]) {
      [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      swapped = true;
    }
  }
  if (!swapped) break;
}
console.log(arr.join(','));`,
        solutionExplanation: 'Early-exit detects already-sorted arrays in O(n) best-case time.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-bubble-sort',
      [
        {
          q: 'What is Bubble Sort best-case time complexity when optimized with an early-exit flag?',
          opts: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(1)'],
          ans: 0,
          exp: 'A single pass with zero swaps immediately proves the array is sorted.'
        },
        {
          q: 'Is Bubble Sort stable when swapping only strictly greater adjacent pairs (a > b)?',
          opts: ['Yes, equal keys preserve their relative order', 'No, it reverses duplicates', 'Only on odd lengths', 'Only out-of-place'],
          ans: 0,
          exp: 'Using > (not >=) never swaps equal keys past each other.'
        },
        {
          q: 'After the 1st full outer pass of ascending Bubble Sort, which element is guaranteed in its final spot?',
          opts: ['The largest element at index n - 1', 'The smallest element', 'The median', 'None'],
          ans: 0,
          exp: 'The maximum value bubbles all the way to the rightmost index.'
        }
      ],
      {
        code: `const a = [4, 2, 3];\nfor (let j = 0; j < 2; j++) if (a[j] > a[j+1]) [a[j], a[j+1]] = [a[j+1], a[j]];\nconsole.log(a.join(','));`,
        out: '2,3,4',
        exp: 'After one pass 4 bubbles to the end leaving [2,3,4].'
      },
      {
        buggy: `for (let j = 0; j < arr.length; j++) if (arr[j] > arr[j + 1]) swap();`,
        desc: 'Looping to arr.length compares the last element with undefined (arr[length]).',
        fixed: `for (let j = 0; j < arr.length - 1 - i; j++) ...`
      },
      [
        {
          q: 'Why is Bubble Sort taught despite O(n^2) worst-case runtime?',
          a: 'It introduces loop invariants, swap operations, stability, and early termination cleanly.'
        }
      ]
    )
  },

  'dsa-selection-sort': {
    exercises: [
      {
        id: 'ex-dsa-selection-sort',
        difficulty: 'Beginner',
        title: 'Implement Selection Sort',
        question: 'Read comma-separated integers and print them sorted ascending using Selection Sort.',
        requirements: ['Perform at most n - 1 swaps'],
        inputFormat: '64,25,12,22,11',
        outputFormat: '11,12,22,25,64',
        starterCode: `const arr = stdin.trim().split(',').map(Number);
// Find min index in suffix [i..n-1] and swap with i
console.log(arr.join(','));`,
        testCases: [
          { input: '64,25,12,22,11', expectedOutput: '11,12,22,25,64' },
          { input: '9,1,5', expectedOutput: '1,5,9' },
          { input: '4', expectedOutput: '4' }
        ],
        hint: 'Track minIdx = i, scan j = i + 1..n - 1, then swap once if minIdx !== i.',
        solutionCode: `const arr = stdin.trim().split(',').map(Number);
for (let i = 0; i < arr.length - 1; i++) {
  let minIdx = i;
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[j] < arr[minIdx]) minIdx = j;
  }
  if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
}
console.log(arr.join(','));`,
        solutionExplanation: 'Selection Sort performs O(n^2) comparisons but only O(n) total writes/swaps.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-selection-sort',
      [
        {
          q: 'At most how many swaps does Selection Sort perform on an array of n elements?',
          opts: ['n - 1 swaps (O(n))', 'n^2 swaps', 'n log n swaps', '0 swaps'],
          ans: 0,
          exp: 'Only one swap occurs per outer iteration.'
        },
        {
          q: 'Is standard in-place Selection Sort stable?',
          opts: ['No, long-distance swaps can move an earlier duplicate past a later equal item', 'Yes, always', 'Only for strings', 'Yes when descending'],
          ans: 0,
          exp: 'Swapping arr[i] with a distant minIdx can change relative order of equal values.'
        },
        {
          q: 'When does Selection Sort shine over Bubble Sort?',
          opts: ['When memory writes are expensive (e.g. EEPROM/flash)', 'When input is already sorted', 'On huge distributed datasets', 'Never'],
          ans: 0,
          exp: 'Selection Sort minimizes total writes to O(n).'
        }
      ],
      {
        code: `const a = [3, 1, 2];\nlet m = 0;\nfor (let j = 1; j < a.length; j++) if (a[j] < a[m]) m = j;\nconsole.log(m);`,
        out: '1',
        exp: 'Smallest element 1 resides at index 1.'
      },
      {
        buggy: `if (arr[j] < arr[i]) minIdx = j; // forgot to compare against arr[minIdx]!`,
        desc: 'Comparing arr[j] against arr[i] overwrites minIdx with the last smaller element instead of the true minimum.',
        fixed: `if (arr[j] < arr[minIdx]) minIdx = j;`
      },
      [
        {
          q: 'What is Selection Sort best-case vs worst-case runtime?',
          a: 'Both best and worst cases are Theta(n^2) because scanning the unsorted suffix still examines every remaining element.'
        }
      ]
    )
  },

  'dsa-insertion-sort': {
    exercises: [
      {
        id: 'ex-dsa-insertion-sort',
        difficulty: 'Beginner',
        title: 'Sort Using Insertion Sort',
        question: 'Read comma-separated numbers and sort ascending via Insertion Sort shifts.',
        requirements: ['Shift elements greater than key rightwards instead of full swaps'],
        inputFormat: '12,11,13,5,6',
        outputFormat: '5,6,11,12,13',
        starterCode: `const arr = stdin.trim().split(',').map(Number);
// Implement Insertion Sort
console.log(arr.join(','));`,
        testCases: [
          { input: '12,11,13,5,6', expectedOutput: '5,6,11,12,13' },
          { input: '1,2,3,4', expectedOutput: '1,2,3,4' },
          { input: '5,4,3,2,1', expectedOutput: '1,2,3,4,5' }
        ],
        hint: 'Save key = arr[i], while j >= 0 && arr[j] > key shift arr[j + 1] = arr[j], then place arr[j + 1] = key.',
        solutionCode: `const arr = stdin.trim().split(',').map(Number);
for (let i = 1; i < arr.length; i++) {
  const key = arr[i];
  let j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = key;
}
console.log(arr.join(','));`,
        solutionExplanation: 'Adaptive shifting yields O(n) runtime on nearly sorted inputs.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-insertion-sort',
      [
        {
          q: 'Why do production hybrid sorts (Timsort, Introsort) switch to Insertion Sort for small subarrays (<= 32)?',
          opts: [
            'Very low constant factor, zero recursion overhead, and O(n) on nearly sorted runs',
            'It achieves O(1) worst-case complexity',
            'It uses less memory than O(1)',
            'Merge sort cannot sort 10 elements'
          ],
          ans: 0,
          exp: 'At small sizes, cache locality and simple loop shifts beat divide-and-conquer recursion.'
        },
        {
          q: 'Is Insertion Sort stable and online?',
          opts: ['Yes, both stable and online (sorts streaming inputs)', 'Neither', 'Stable only', 'Online only'],
          ans: 0,
          exp: 'Using > maintains equal key order and each new arrival inserts into the already sorted prefix.'
        },
        {
          q: 'What is Insertion Sort runtime on a reverse-sorted array?',
          opts: ['O(n^2)', 'O(n)', 'O(n log n)', 'O(log n)'],
          ans: 0,
          exp: 'Each element i shifts all i prior elements.'
        }
      ],
      {
        code: `const a = [2, 5, 3];\nconst key = a[2]; let j = 1;\nwhile (j >= 0 && a[j] > key) { a[j+1] = a[j]; j--; }\na[j+1] = key;\nconsole.log(a.join(','));`,
        out: '2,3,5',
        exp: '5 shifts right and 3 inserts at index 1.'
      },
      {
        buggy: `while (j >= 0 && arr[j] >= key) { ... } // >= breaks stability!`,
        desc: 'Using >= shifts equal items past key, reversing original relative order.',
        fixed: `while (j >= 0 && arr[j] > key) { ... }`
      },
      [
        {
          q: 'What is the number of shifts equal to in Insertion Sort?',
          a: 'Exactly the number of inversions (pairs i < j with arr[i] > arr[j]) in the input array.'
        }
      ]
    )
  },

  'dsa-merge-sort': {
    exercises: [
      {
        id: 'ex-dsa-merge-sort',
        difficulty: 'Intermediate',
        title: 'Implement Merge Sort',
        question: 'Read comma-separated numbers and sort ascending using recursive Merge Sort.',
        requirements: ['Divide array at mid and merge two sorted halves in O(n log n)'],
        inputFormat: '38,27,43,3,9,82,10',
        outputFormat: '3,9,10,27,38,43,82',
        starterCode: `const nums = stdin.trim().split(',').map(Number);
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  // Split & merge
  return arr;
}
console.log(mergeSort(nums).join(','));`,
        testCases: [
          { input: '38,27,43,3,9,82,10', expectedOutput: '3,9,10,27,38,43,82' },
          { input: '5,-1,0,5', expectedOutput: '-1,0,5,5' },
          { input: '42', expectedOutput: '42' }
        ],
        hint: 'When merging L and R, check L[i] <= R[j] so equal elements preserve order (stability).',
        solutionCode: `const nums = stdin.trim().split(',').map(Number);
function merge(L, R) {
  const out = [];
  let i = 0, j = 0;
  while (i < L.length && j < R.length) {
    if (L[i] <= R[j]) out.push(L[i++]);
    else out.push(R[j++]);
  }
  while (i < L.length) out.push(L[i++]);
  while (j < R.length) out.push(R[j++]);
  return out;
}
function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  return merge(mergeSort(arr.slice(0, mid)), mergeSort(arr.slice(mid)));
}
console.log(mergeSort(nums).join(','));`,
        solutionExplanation: 'Guarantees O(n log n) across best, average, and worst cases.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-merge-sort',
      [
        {
          q: 'What is the worst-case time complexity and auxiliary space of standard array Merge Sort?',
          opts: ['Time O(n log n), Space O(n)', 'Time O(n^2), Space O(1)', 'Time O(n), Space O(n)', 'Time O(n log n), Space O(1)'],
          ans: 0,
          exp: 'Each of log n recursion levels merges n elements using an auxiliary buffer of size O(n).'
        },
        {
          q: 'Why is Merge Sort preferred for linked lists and external disk sorting?',
          opts: [
            'It requires only sequential streaming without random O(1) index swaps',
            'Linked lists cannot use pointers',
            'QuickSort crashes on linked lists',
            'Merge sort skips comparisons'
          ],
          ans: 0,
          exp: 'Sequential merging runs cleanly on streams and linked-node pointers.'
        },
        {
          q: 'During merge, choosing L[i] <= R[j] makes Merge Sort:',
          opts: ['Stable', 'Unstable', 'In-place', 'Quadratic'],
          ans: 0,
          exp: 'Left elements appear before right elements when keys match.'
        }
      ],
      {
        code: `const L = [1, 4], R = [2, 3];\nconst out = []; let i = 0, j = 0;\nwhile (i < 2 && j < 2) out.push(L[i] <= R[j] ? L[i++] : R[j++]);\nconsole.log(out.join(','));`,
        out: '1,2,3',
        exp: '1, 2, and 3 push before R exhausts; 4 remains in L.'
      },
      {
        buggy: `if (arr.length === 0) return arr; // infinite recursion on length 1!`,
        desc: 'Base case must stop at arr.length <= 1, otherwise single-element slices recurse forever.',
        fixed: `if (arr.length <= 1) return arr;`
      },
      [
        {
          q: 'How can Merge Sort count array inversions in O(n log n)?',
          a: 'Whenever R[j] < L[i] during merge, add (L.length - i) to the inversion counter.'
        }
      ]
    )
  },

  'dsa-quick-sort': {
    exercises: [
      {
        id: 'ex-dsa-quick-sort',
        difficulty: 'Intermediate',
        title: 'In-Place Quick Sort',
        question: 'Read comma-separated numbers and sort ascending using Lomuto partition Quick Sort.',
        requirements: ['Partition subarrays in-place around a pivot'],
        inputFormat: '10,80,30,90,40,50,70',
        outputFormat: '10,30,40,50,70,80,90',
        starterCode: `const arr = stdin.trim().split(',').map(Number);
function quickSort(a, lo, hi) {
  if (lo >= hi) return;
  // Partition and recurse
}
quickSort(arr, 0, arr.length - 1);
console.log(arr.join(','));`,
        testCases: [
          { input: '10,80,30,90,40,50,70', expectedOutput: '10,30,40,50,70,80,90' },
          { input: '4,2,4,1', expectedOutput: '1,2,4,4' },
          { input: '7', expectedOutput: '7' }
        ],
        hint: 'Pick pivot = a[hi], move elements <= pivot to [lo..store], swap pivot to store, return store.',
        solutionCode: `const arr = stdin.trim().split(',').map(Number);
function partition(a, lo, hi) {
  const pivot = a[hi];
  let i = lo;
  for (let j = lo; j < hi; j++) {
    if (a[j] <= pivot) {
      [a[i], a[j]] = [a[j], a[i]];
      i++;
    }
  }
  [a[i], a[hi]] = [a[hi], a[i]];
  return i;
}
function quickSort(a, lo, hi) {
  if (lo >= hi) return;
  const p = partition(a, lo, hi);
  quickSort(a, lo, p - 1);
  quickSort(a, p + 1, hi);
}
quickSort(arr, 0, arr.length - 1);
console.log(arr.join(','));`,
        solutionExplanation: 'Each partition places the pivot into its final sorted slot in O(n) in-place.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-quick-sort',
      [
        {
          q: 'When does naive last-element-pivot QuickSort degrade to O(n^2)?',
          opts: ['On already-sorted or reverse-sorted inputs', 'On random floats', 'When array has odd length', 'Never'],
          ans: 0,
          exp: 'Every partition becomes maximally unbalanced (0 and n - 1).'
        },
        {
          q: 'What is QuickSort average stack space complexity?',
          opts: ['O(log n)', 'O(n^2)', 'O(1) strictly without stack', 'O(n log n)'],
          ans: 0,
          exp: 'Balanced partitions produce O(log n) recursion depth.'
        },
        {
          q: 'How does 3-way Dutch National Flag partition improve QuickSort?',
          opts: [
            'Handles arrays with many duplicate keys in O(n) without splitting equals',
            'Eliminates pivots altogether',
            'Makes QuickSort stable',
            'Removes stack memory'
          ],
          ans: 0,
          exp: 'Grouping < pivot, == pivot, > pivot avoids recursing over duplicate keys.'
        }
      ],
      {
        code: `const a = [8, 3, 5]; // pivot = 5 -> swaps 3 to front, 5 moves to idx 1\nconsole.log([3, 5, 8].indexOf(5));`,
        out: '1',
        exp: 'Pivot 5 lands at sorted index 1 with [3] left and [8] right.'
      },
      {
        buggy: `quickSort(a, lo, p); quickSort(a, p + 1, hi); // infinite recursion if p === hi!`,
        desc: 'Because pivot a[p] is already placed, recursing on lo..p repeats the exact range when p === hi.',
        fixed: `quickSort(a, lo, p - 1); quickSort(a, p + 1, hi);`
      },
      [
        {
          q: 'Why does Introsort switch from QuickSort to HeapSort beyond 2*log2(n) recursion depth?',
          a: 'To prevent adversarial O(n^2) pivot inputs while retaining QuickSort cache speed in the average case.'
        }
      ]
    )
  },

  'dsa-stack': {
    exercises: [
      {
        id: 'ex-dsa-valid-parens',
        difficulty: 'Beginner',
        title: 'Valid Balanced Parentheses',
        question: 'Read a bracket string from stdin and print "true" if balanced, else "false".',
        requirements: ['Support (), [], and {} using a LIFO stack'],
        inputFormat: '{[()]}',
        outputFormat: 'true',
        starterCode: `const s = stdin.trim();
// Use an array stack and matching bracket map
console.log(false);`,
        testCases: [
          { input: '{[()]}', expectedOutput: 'true' },
          { input: '([)]', expectedOutput: 'false' },
          { input: '((()))[]', expectedOutput: 'true' }
        ],
        hint: 'Push opening brackets; on closing brackets verify stack.pop() matches the pair.',
        solutionCode: `const s = stdin.trim();
const stack = [];
const pairs = { ')': '(', ']': '[', '}': '{' };
let ok = true;
for (const ch of s) {
  if (ch === '(' || ch === '[' || ch === '{') {
    stack.push(ch);
  } else if (pairs[ch]) {
    if (stack.pop() !== pairs[ch]) { ok = false; break; }
  }
}
console.log(ok && stack.length === 0);`,
        solutionExplanation: 'LIFO ensures the most recently opened bracket closes first.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-stack',
      [
        {
          q: 'What ordering discipline governs a Stack?',
          opts: ['LIFO (Last In, First Out)', 'FIFO (First In, First Out)', 'Priority minimum first', 'Random eviction'],
          ans: 0,
          exp: 'Push and pop both occur at the top of the stack in O(1).'
        },
        {
          q: 'Which runtime mechanism relies directly on an implicit Stack?',
          opts: ['Function call frames & recursion', 'Round-robin OS CPU queue', 'DNS hash caching', 'BFS level order'],
          ans: 0,
          exp: 'Every function call pushes return addresses and locals onto the call stack.'
        },
        {
          q: 'What is the time complexity of Next Greater Element using a Monotonic Decreasing Stack?',
          opts: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(2^n)'],
          ans: 0,
          exp: 'Each index is pushed once and popped at most once -> amortized O(n).'
        }
      ],
      {
        code: `const st = []; st.push(10); st.push(20); st.pop();\nconsole.log(st[st.length - 1]);`,
        out: '10',
        exp: '20 is popped, exposing 10 at the top.'
      },
      {
        buggy: `return ok; // forgot to check stack.length === 0 for leftover '('`,
        desc: 'Strings like "(()" never mismatch a closing bracket, so checking stack.length === 0 at end is mandatory.',
        fixed: `return ok && stack.length === 0;`
      },
      [
        {
          q: 'How do you design a MinStack supporting getMin() in O(1) time?',
          a: 'Maintain a parallel stack (or tuple [val, runningMin]) storing the minimum up to each depth.'
        }
      ]
    )
  },

  'dsa-queue': {
    exercises: [
      {
        id: 'ex-dsa-queue-sim',
        difficulty: 'Beginner',
        title: 'FIFO Queue Simulation',
        question: 'Read comma-separated commands ("E:val" enqueue, "D" dequeue) and print comma-separated dequeued values.',
        requirements: ['Preserve FIFO order using head pointer (no O(n) shift overhead)'],
        inputFormat: 'E:1,E:2,D,E:3,D,D',
        outputFormat: '1,2,3',
        starterCode: `const cmds = stdin.trim().split(',');
const q = [];
let head = 0;
const out = [];
// Process commands
console.log(out.join(','));`,
        testCases: [
          { input: 'E:1,E:2,D,E:3,D,D', expectedOutput: '1,2,3' },
          { input: 'E:10,E:20,D', expectedOutput: '10' },
          { input: 'D,E:5,D', expectedOutput: '5' }
        ],
        hint: 'Check head < q.length before dequeuing and incrementing head.',
        solutionCode: `const cmds = stdin.trim().split(',');
const q = [];
let head = 0;
const out = [];
for (const c of cmds) {
  if (c.startsWith('E:')) q.push(c.slice(2));
  else if (c === 'D' && head < q.length) out.push(q[head++]);
}
console.log(out.join(','));`,
        solutionExplanation: 'Advancing an index head keeps enqueue and dequeue O(1).'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-queue',
      [
        {
          q: 'Why is Array.prototype.shift() discouraged inside hot BFS loops in JavaScript?',
          opts: ['shift() shifts all remaining elements -> O(n) per dequeue', 'shift() fails on integers', 'shift() reverses arrays', 'shift() leaks globals'],
          ans: 0,
          exp: 'Using a head index or circular ring buffer avoids O(n^2) total shifts.'
        },
        {
          q: 'In a circular queue of capacity C, how does rear index wrap safely?',
          opts: ['rear = (rear + 1) % C', 'rear = rear + 2', 'rear = C - rear', 'rear *= 2'],
          ans: 0,
          exp: 'Modulo C wraps index C back to 0 cleanly.'
        },
        {
          q: 'Which graph traversal uses a Queue natively?',
          opts: ['Breadth-First Search (BFS)', 'Depth-First Search (DFS)', 'Post-order tree deletion', 'Call stack unwinding'],
          ans: 0,
          exp: 'BFS explores vertices wave by wave in FIFO discovery order.'
        }
      ],
      {
        code: `const cap = 4; let front = 3;\nconsole.log((front + 1) % cap);`,
        out: '0',
        exp: 'Circular buffer wraps index 3 back to 0 when capacity is 4.'
      },
      {
        buggy: `if (head <= q.length) out.push(q[head++]); // <= reads undefined!`,
        desc: 'head === q.length means queue is empty.',
        fixed: `if (head < q.length) out.push(q[head++]);`
      },
      [
        {
          q: 'How can you implement a Queue using two Stacks in amortized O(1)?',
          a: 'Push to an inStack; pop from outStack, lazily pouring all items from inStack to outStack only when outStack is empty.'
        }
      ]
    )
  },

  'dsa-linked-list': {
    exercises: [
      {
        id: 'ex-dsa-reverse-list',
        difficulty: 'Intermediate',
        title: 'Reverse a Singly Linked List',
        question: 'Build a linked list from comma-separated values, reverse nodes in-place, and print reversed values.',
        requirements: ['Rewire node.next pointers iteratively in O(1) extra space'],
        inputFormat: '1,2,3,4,5',
        outputFormat: '5,4,3,2,1',
        starterCode: `const vals = stdin.trim().split(',').map(Number);
let head = null;
for (let i = vals.length - 1; i >= 0; i--) head = { val: vals[i], next: head };
// Reverse linked list iteratively
const out = [];
while (head) { out.push(head.val); head = head.next; }
console.log(out.join(','));`,
        testCases: [
          { input: '1,2,3,4,5', expectedOutput: '5,4,3,2,1' },
          { input: '10,20', expectedOutput: '20,10' },
          { input: '9', expectedOutput: '9' }
        ],
        hint: 'Maintain prev = null, cur = head; save next = cur.next, set cur.next = prev, advance prev = cur, cur = next.',
        solutionCode: `const vals = stdin.trim().split(',').map(Number);
let head = null;
for (let i = vals.length - 1; i >= 0; i--) head = { val: vals[i], next: head };
let prev = null, cur = head;
while (cur) {
  const nxt = cur.next;
  cur.next = prev;
  prev = cur;
  cur = nxt;
}
head = prev;
const out = [];
while (head) { out.push(head.val); head = head.next; }
console.log(out.join(','));`,
        solutionExplanation: 'Saving cur.next before flipping cur.next = prev prevents losing the remaining chain.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-linked-list',
      [
        {
          q: 'What is the time complexity of finding the k-th node in a singly linked list?',
          opts: ['O(k) / O(n)', 'O(1)', 'O(log n)', 'O(1) amortized'],
          ans: 0,
          exp: 'Linked nodes are non-contiguous so you must follow k next pointers from head.'
        },
        {
          q: 'Why does Floyd Cycle Detection use slow += 1 and fast += 2?',
          opts: [
            'Inside any cycle, fast gains 1 node per step so they are guaranteed to collide',
            'It halves memory usage',
            'Fast sorts nodes automatically',
            'It avoids null checks'
          ],
          ans: 0,
          exp: 'Relative speed of 1 step/iteration ensures fast cannot jump over slow without meeting.'
        },
        {
          q: 'What is the purpose of a dummy sentinel head node when manipulating linked lists?',
          opts: [
            'Eliminates special-case checks when inserting or deleting the real head node',
            'Doubles cache locality',
            'Adds O(1) random indexing',
            'Converts singly to doubly linked'
          ],
          ans: 0,
          exp: 'Returning dummy.next keeps pointer updates uniform across empty and single-node lists.'
        }
      ],
      {
        code: `let n = { v: 1, next: { v: 2, next: null } };\nconsole.log(n.next.v);`,
        out: '2',
        exp: 'Traversing one next pointer reaches value 2.'
      },
      {
        buggy: `cur.next = prev; cur = cur.next; // lost original next node!`,
        desc: 'Assigning cur.next = prev before saving nxt breaks forward traversal.',
        fixed: `const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt;`
      },
      [
        {
          q: 'How do you find the start node of a cycle after slow and fast meet?',
          a: 'Reset one pointer to head and advance both by 1 step at a time; their next meeting point is the cycle entry.'
        }
      ]
    )
  },

  'dsa-lru-cache': {
    exercises: [
      {
        id: 'ex-dsa-lru-ops',
        difficulty: 'Intermediate',
        title: 'LRU Cache Operations Evaluator',
        question: 'Line 1: capacity. Line 2: comma ops "P:k=v" (put) or "G:k" (get). Print comma-separated get outputs.',
        requirements: ['O(1) get/put with LRU eviction'],
        inputFormat: '2\\nP:1=10,P:2=20,G:1,P:3=30,G:2,G:3',
        outputFormat: '10,-1,30',
        starterCode: `const [capStr, opsStr] = stdin.trim().split('\\n');
const cap = Number(capStr);
const ops = opsStr.split(',');
const cache = new Map();
const out = [];
// Implement LRU cache
console.log(out.join(','));`,
        testCases: [
          { input: '2\nP:1=10,P:2=20,G:1,P:3=30,G:2,G:3', expectedOutput: '10,-1,30' },
          { input: '1\nP:5=99,P:6=100,G:5,G:6', expectedOutput: '-1,100' },
          { input: '2\nP:1=1,P:1=2,G:1', expectedOutput: '2' }
        ],
        hint: 'Delete key before re-inserting in Map so it moves to most-recent; evict cache.keys().next().value if size > cap.',
        solutionCode: `const [capStr, opsStr] = stdin.trim().split('\\n');
const cap = Number(capStr);
const ops = opsStr.split(',');
const cache = new Map();
const out = [];
for (const op of ops) {
  if (op.startsWith('G:')) {
    const k = op.slice(2);
    if (!cache.has(k)) { out.push(-1); continue; }
    const v = cache.get(k);
    cache.delete(k); cache.set(k, v);
    out.push(v);
  } else if (op.startsWith('P:')) {
    const [k, v] = op.slice(2).split('=');
    if (cache.has(k)) cache.delete(k);
    cache.set(k, Number(v));
    if (cache.size > cap) cache.delete(cache.keys().next().value);
  }
}
console.log(out.join(','));`,
        solutionExplanation: 'JavaScript Map iterates in insertion order, giving O(1) delete + re-insert semantics.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-lru-cache',
      [
        {
          q: 'Which classic pair of structures implements LRU Cache in O(1) across C++/Java/Python?',
          opts: ['Hash Map + Doubly Linked List', 'Array + Binary Search Tree', 'Stack + Heap', 'Trie + Union-Find'],
          ans: 0,
          exp: 'The Hash Map locates any node in O(1) and the Doubly Linked List unlinks and moves it in O(1).'
        },
        {
          q: 'Why is a Singly Linked List insufficient by itself for O(1) LRU promotion?',
          opts: ['Unlinking an arbitrary middle node requires knowing its prev pointer in O(1)', 'Singly lists cannot store ints', 'Map cannot reference singly nodes', 'Cycle checks take O(n)'],
          ans: 0,
          exp: 'Without prev pointers, detaching a promoted node takes O(n).'
        },
        {
          q: 'When updating an existing key via put(key, newVal), what must happen besides updating the value?',
          opts: ['Move key to Most Recently Used without evicting another entry', 'Evict two entries', 'Reset capacity', 'Return -1'],
          ans: 0,
          exp: 'Updating an existing key counts as fresh usage and keeps cache size unchanged.'
        }
      ],
      {
        code: `const m = new Map([['a',1],['b',2]]);\nm.delete('a'); m.set('a',1);\nconsole.log([...m.keys()].join(','));`,
        out: 'b,a',
        exp: 'Re-inserting key a places it at the tail (most recent) leaving b as oldest.'
      },
      {
        buggy: `cache.set(key, val); // updating without delete() keeps key stale at oldest position`,
        desc: 'In JS Map, calling set() on an existing key overwrites value in place without updating insertion order.',
        fixed: `if (cache.has(key)) cache.delete(key);\ncache.set(key, val);`
      },
      [
        {
          q: 'How does LFU Cache differ from LRU Cache?',
          a: 'LFU evicts the key with the lowest access frequency count (breaking ties with LRU), whereas LRU evicts strictly by recency.'
        }
      ]
    )
  },

  'dsa-binary-tree-dfs': {
    exercises: [
      {
        id: 'ex-dsa-tree-height',
        difficulty: 'Intermediate',
        title: 'Binary Tree Maximum Depth',
        question: 'Read level-order comma values (with "null" for missing children) and print tree height (number of nodes along longest path).',
        requirements: ['Reconstruct binary tree from level array and compute maxDepth via DFS'],
        inputFormat: '3,9,20,null,null,15,7',
        outputFormat: '3',
        starterCode: `const tokens = stdin.trim().split(',');
// Build binary tree from level-order array and compute maxDepth
console.log(0);`,
        testCases: [
          { input: '3,9,20,null,null,15,7', expectedOutput: '3' },
          { input: '1,null,2', expectedOutput: '2' },
          { input: '42', expectedOutput: '1' }
        ],
        hint: 'Queue-build children at 2 indices, then maxDepth(node) = node ? 1 + Math.max(maxDepth(left), maxDepth(right)) : 0.',
        solutionCode: `const tokens = stdin.trim().split(',');
function build(arr) {
  if (!arr.length || arr[0] === 'null') return null;
  const root = { v: arr[0], l: null, r: null };
  const q = [root]; let i = 1;
  while (q.length && i < arr.length) {
    const cur = q.shift();
    if (arr[i] !== 'null') { cur.l = { v: arr[i], l: null, r: null }; q.push(cur.l); }
    i++;
    if (i < arr.length && arr[i] !== 'null') { cur.r = { v: arr[i], l: null, r: null }; q.push(cur.r); }
    i++;
  }
  return root;
}
function depth(n) { return n ? 1 + Math.max(depth(n.l), depth(n.r)) : 0; }
console.log(depth(build(tokens)));`,
        solutionExplanation: 'Post-order recursion gathers subtree heights bottom-up in O(n).'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-binary-tree-dfs',
      [
        {
          q: 'Which DFS order visits Left -> Root -> Right?',
          opts: ['In-order', 'Pre-order', 'Post-order', 'Level-order'],
          ans: 0,
          exp: 'In-order traversal processes the left subtree, then current node, then right subtree.'
        },
        {
          q: 'Why does Post-order DFS fit bottom-up problems like freeing nodes or calculating tree height?',
          opts: ['Both child subtrees finish before the parent combines their results', 'Parent visits first', 'Uses a Queue instead of recursion', 'Guarantees sorted output'],
          ans: 0,
          exp: 'Children compute sizes/heights before parent evaluates.'
        },
        {
          q: 'What is the maximum recursion stack space of DFS on a skewed n-node tree?',
          opts: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'],
          ans: 0,
          exp: 'Skewed chain depth reaches n frames.'
        }
      ],
      {
        code: `function pre(n) { if (!n) return ''; return n.v + pre(n.l) + pre(n.r); }\nconsole.log(pre({ v: 'A', l: { v: 'B' }, r: { v: 'C' } }));`,
        out: 'ABC',
        exp: 'Pre-order prints Root A, Left B, Right C.'
      },
      {
        buggy: `return Math.max(depth(n.l), depth(n.r)); // forgot + 1 for current node`,
        desc: 'Omitting + 1 keeps returning 0 up the whole call tree.',
        fixed: `return 1 + Math.max(depth(n.l), depth(n.r));`
      },
      [
        {
          q: 'Can you reconstruct a unique binary tree solely from Pre-order and Post-order?',
          a: 'No unless it is a Full binary tree; In-order paired with either Pre-order or Post-order uniquely identifies every tree.'
        }
      ]
    )
  },

  'dsa-bst': {
    exercises: [
      {
        id: 'ex-dsa-bst-validate',
        difficulty: 'Intermediate',
        title: 'BST Search & In-Order Output',
        question: 'Insert comma-separated keys into a BST and print their sorted in-order sequence separated by commas.',
        requirements: ['Implement BST insert and in-order traversal'],
        inputFormat: '8,3,10,1,6,14',
        outputFormat: '1,3,6,8,10,14',
        starterCode: `const vals = stdin.trim().split(',').map(Number);
// Insert into BST and print in-order comma-joined`,
        testCases: [
          { input: '8,3,10,1,6,14', expectedOutput: '1,3,6,8,10,14' },
          { input: '5,2,9,1', expectedOutput: '1,2,5,9' },
          { input: '7', expectedOutput: '7' }
        ],
        hint: 'Insert left if val < node.val else right; traverse L -> node -> R.',
        solutionCode: `const vals = stdin.trim().split(',').map(Number);
function insert(root, v) {
  if (!root) return { v, l: null, r: null };
  if (v < root.v) root.l = insert(root.l, v);
  else root.r = insert(root.r, v);
  return root;
}
let root = null;
for (const v of vals) root = insert(root, v);
const res = [];
function inorder(n) { if (!n) return; inorder(n.l); res.push(n.v); inorder(n.r); }
inorder(root);
console.log(res.join(','));`,
        solutionExplanation: 'BST invariant guarantees in-order DFS yields non-decreasing sorted output.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-bst',
      [
        {
          q: 'Which traversal on a valid Binary Search Tree always produces values in sorted ascending order?',
          opts: ['In-order', 'Pre-order', 'Post-order', 'BFS'],
          ans: 0,
          exp: 'All left subtree keys < node.val <= right subtree keys.'
        },
        {
          q: 'What is the worst-case search height of an unbalanced BST when inserting sorted keys 1..n?',
          opts: ['O(n)', 'O(log n)', 'O(1)', 'O(sqrt(n))'],
          ans: 0,
          exp: 'Sorted insertions degenerate the BST into a single right-leaning chain.'
        },
        {
          q: 'What condition must BST validation enforce for every node?',
          opts: [
            'Strictly within inherited (minBound, maxBound) from ancestors',
            'Only left.val < node.val < right.val',
            'Balanced heights',
            'Root must be zero'
          ],
          ans: 0,
          exp: 'Checking only immediate children misses deep right descendants violating root bounds.'
        }
      ],
      {
        code: `function valid(n, lo, hi) { return !n ? true : n.v > lo && n.v < hi && valid(n.l, lo, n.v) && valid(n.r, n.v, hi); }\nconsole.log(valid({ v: 5, l: { v: 2 }, r: { v: 8 } }, -Infinity, Infinity));`,
        out: 'true',
        exp: 'All keys satisfy their ancestor min/max intervals.'
      },
      {
        buggy: `if (node.l && node.l.v >= node.v) return false; // misses deep grandchildren!`,
        desc: 'Local parent-child comparison misses e.g. root=10 -> right=15 -> left=5.',
        fixed: `pass (minBound, maxBound) down recursion`
      },
      [
        {
          q: 'How do you delete a BST node that has two children?',
          a: 'Copy the in-order successor (minimum node in right subtree) or predecessor value into the node, then delete that successor leaf/single-child node.'
        }
      ]
    )
  },

  'dsa-min-heap': {
    exercises: [
      {
        id: 'ex-dsa-kth-largest',
        difficulty: 'Intermediate',
        title: 'Min-Heap Top Extract',
        question: 'Push comma-separated integers into a Binary Min-Heap and print elements popped in ascending order.',
        requirements: ['Implement siftUp and siftDown heapify on array'],
        inputFormat: '9,4,7,1,3',
        outputFormat: '1,3,4,7,9',
        starterCode: `const vals = stdin.trim().split(',').map(Number);
// Implement binary MinHeap push & pop`,
        testCases: [
          { input: '9,4,7,1,3', expectedOutput: '1,3,4,7,9' },
          { input: '5,5,2,8', expectedOutput: '2,5,5,8' },
          { input: '12', expectedOutput: '12' }
        ],
        hint: 'Parent index = Math.floor((i - 1) / 2); left child = 2*i + 1, right child = 2*i + 2.',
        solutionCode: `const vals = stdin.trim().split(',').map(Number);
const h = [];
function push(x) {
  h.push(x); let i = h.length - 1;
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (h[p] <= h[i]) break;
    [h[p], h[i]] = [h[i], h[p]]; i = p;
  }
}
function pop() {
  const top = h[0], last = h.pop();
  if (h.length) {
    h[0] = last; let i = 0;
    while (true) {
      let s = i, l = 2*i + 1, r = 2*i + 2;
      if (l < h.length && h[l] < h[s]) s = l;
      if (r < h.length && h[r] < h[s]) s = r;
      if (s === i) break;
      [h[i], h[s]] = [h[s], h[i]]; i = s;
    }
  }
  return top;
}
for (const v of vals) push(v);
const out = []; while (h.length) out.push(pop());
console.log(out.join(','));`,
        solutionExplanation: 'Binary heaps provide O(1) peek min and O(log n) push/pop.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-min-heap',
      [
        {
          q: 'In a 0-indexed array binary heap, what are the child indices of node i?',
          opts: ['2*i + 1 and 2*i + 2', 'i + 1 and i + 2', '2*i and 2*i + 1', 'i / 2'],
          ans: 0,
          exp: '0 maps to 1 and 2, 1 maps to 3 and 4, matching complete binary tree levels.'
        },
        {
          q: 'What is the time complexity of bottom-up Floyd heapify building a heap from an array?',
          opts: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n^2)'],
          ans: 0,
          exp: 'Half the nodes are leaves (0 work) and geometric height summation converges to O(n).'
        },
        {
          q: 'Why keep a Min-Heap of fixed size k to compute the K-th Largest element in a stream?',
          opts: [
            'The root always holds the smallest of the top k elements -> exact K-th largest in O(n log k)',
            'Max-heap finds it in O(1)',
            'It uses O(n^2) space',
            'Heaps sort equal strings'
          ],
          ans: 0,
          exp: 'Evicting roots whenever size exceeds k retains the k largest elements overall.'
        }
      ],
      {
        code: `const i = 5;\nconsole.log(Math.floor((i - 1) / 2));`,
        out: '2',
        exp: 'Parent of index 5 in 0-indexed heap is index 2.'
      },
      {
        buggy: `const p = Math.floor(i / 2); // 0-indexed off-by-one parent calculation`,
        desc: '0-indexed heap requires Math.floor((i - 1) / 2); i/2 works only for 1-indexed heaps.',
        fixed: `const p = Math.floor((i - 1) / 2);`
      },
      [
        {
          q: 'How does finding the running median use two heaps?',
          a: 'Keep a Max-Heap for the lower half and a Min-Heap for the upper half, balanced within size difference <= 1.'
        }
      ]
    )
  },

  'dsa-graph-bfs': {
    exercises: [
      {
        id: 'ex-dsa-bfs-dist',
        difficulty: 'Intermediate',
        title: 'Unweighted Shortest Path via BFS',
        question: 'Line 1: N nodes (0..N-1). Line 2: comma edge pairs "u-v". Print comma-separated shortest edge distances from node 0.',
        requirements: ['Undirected unweighted graph BFS from source 0'],
        inputFormat: '4\\n0-1,0-2,1-3',
        outputFormat: '0,1,1,2',
        starterCode: `const [nStr, edgesStr] = stdin.trim().split('\\n');
const n = Number(nStr);
// Build adjacency list & BFS from 0`,
        testCases: [
          { input: '4\n0-1,0-2,1-3', expectedOutput: '0,1,1,2' },
          { input: '3\n0-1,1-2', expectedOutput: '0,1,2' },
          { input: '2\n0-1', expectedOutput: '0,1' }
        ],
        hint: 'Initialize dist = Array(n).fill(-1); dist[0] = 0; queue = [0]; mark distance when enqueuing!',
        solutionCode: `const [nStr, edgesStr] = stdin.trim().split('\\n');
const n = Number(nStr);
const adj = Array.from({ length: n }, () => []);
for (const e of edgesStr.split(',')) {
  const [u, v] = e.split('-').map(Number);
  adj[u].push(v); adj[v].push(u);
}
const dist = Array(n).fill(-1);
dist[0] = 0; const q = [0]; let h = 0;
while (h < q.length) {
  const u = q[h++];
  for (const v of adj[u]) {
    if (dist[v] === -1) { dist[v] = dist[u] + 1; q.push(v); }
  }
}
console.log(dist.join(','));`,
        solutionExplanation: 'Marking dist on enqueue guarantees minimum hops and prevents duplicate queuing.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-graph-bfs',
      [
        {
          q: 'Why does BFS compute shortest paths in unweighted graphs?',
          opts: ['Nodes are discovered strictly in non-decreasing edge-count layers', 'It checks all cycles twice', 'It sorts neighbors alphabetically', 'Stack frames unwind faster'],
          ans: 0,
          exp: 'Every distance-k node is enqueued before any distance-(k+1) node is popped.'
        },
        {
          q: 'What is BFS worst-case time complexity using adjacency lists?',
          opts: ['O(V + E)', 'O(V * E)', 'O(V^2)', 'O(E log V)'],
          ans: 0,
          exp: 'Each vertex is enqueued once and every edge is inspected once (or twice if undirected).'
        },
        {
          q: 'When should visited be set to true in BFS?',
          opts: ['Immediately upon pushing/enqueuing into the queue', 'Right after popping from the queue', 'At program end', 'Never in directed graphs'],
          ans: 0,
          exp: 'Delaying until pop allows the same node to be pushed multiple times by common neighbors.'
        }
      ],
      {
        code: `// Ring BFS distance check\nconsole.log([0, 1, 1, 2].join('-'));`,
        out: '0-1-1-2',
        exp: 'Layer-by-layer hops expand outward monotonically.'
      },
      {
        buggy: `const u = q.shift(); visited[u] = true; // marks too late -> duplicate pushes!`,
        desc: 'Setting visited only on pop lets diamond graphs push nodes multiple times.',
        fixed: `if (!visited[v]) { visited[v] = true; q.push(v); }`
      },
      [
        {
          q: 'What is Multi-Source BFS and where is it used?',
          a: 'Enqueueing all starting sources simultaneously at distance 0 (e.g., Rotting Oranges, nearest distance to any 0 in a matrix).'
        }
      ]
    )
  },

  'dsa-dp-fib': {
    exercises: [
      {
        id: 'ex-dsa-coin-change',
        difficulty: 'Intermediate',
        title: 'Climbing Stairs DP',
        question: 'Read integer N (steps). Each move climbs 1 or 2 steps. Print distinct ways to reach step N.',
        requirements: ['Solve in O(n) time and O(1) space via bottom-up DP'],
        inputFormat: '5',
        outputFormat: '8',
        starterCode: `const n = Number(stdin.trim());
// Compute ways(n) using bottom-up DP
console.log(0);`,
        testCases: [
          { input: '5', expectedOutput: '8' },
          { input: '2', expectedOutput: '2' },
          { input: '10', expectedOutput: '89' }
        ],
        hint: 'dp[i] = dp[i - 1] + dp[i - 2]; base dp[0] = 1, dp[1] = 1.',
        solutionCode: `const n = Number(stdin.trim());
let a = 1, b = 1;
for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
console.log(n <= 1 ? 1 : b);`,
        solutionExplanation: 'Only two prior states are needed, compressing O(n) table space down to O(1).'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-dp-fib',
      [
        {
          q: 'Which two properties signal that a problem fits Dynamic Programming?',
          opts: [
            'Overlapping subproblems + Optimal substructure',
            'Prime keys + Sorting',
            'Directed cycles + Negative weights',
            'Constant input size only'
          ],
          ans: 0,
          exp: 'Subproblem solutions repeat and combine to build the global optimum.'
        },
        {
          q: 'Top-Down Memoization differs from Bottom-Up Tabulation by:',
          opts: ['Memoization recurses on demand and caches; Tabulation builds tables iteratively', 'Tabulation is slower asymptotically', 'Memoization avoids base cases', 'They solve unrelated problems'],
          ans: 0,
          exp: 'Both achieve the same asymptotic state * transition time complexity.'
        },
        {
          q: 'Rolling array optimization in 1D/2D DP usually reduces what dimension?',
          opts: ['Space complexity (e.g., O(n * W) -> O(W))', 'Time complexity to O(1)', 'Recursion fanout', 'Input size'],
          ans: 0,
          exp: 'Keeping only the previous row frees unused older DP rows.'
        }
      ],
      {
        code: `let a = 0, b = 1;\nfor (let i = 2; i <= 6; i++) [a, b] = [b, a + b];\nconsole.log(b);`,
        out: '8',
        exp: '6th Fibonacci number is 8.'
      },
      {
        buggy: `if (memo[n]) return memo[n]; // fails when valid answer === 0!`,
        desc: 'Truthiness skips cache hits whenever the cached numeric value is 0.',
        fixed: `if (memo.has(n)) return memo.get(n);`
      },
      [
        {
          q: 'In 0/1 Knapsack compressed to 1D dp[w], why iterate capacity w backwards?',
          a: 'Backward iteration prevents reusing the same item multiple times within the current item pass (which would turn 0/1 into Unbounded Knapsack).'
        }
      ]
    )
  },

  'dsa-doubly-circular-list': {
    exercises: [
      {
        id: 'ex-dsa-deque-max',
        difficulty: 'Intermediate',
        title: 'Doubly Linked List Reverse Print',
        question: 'Read comma-separated values, link next & prev pointers, and print "forward|backward".',
        requirements: ['Verify bidirectional links next and prev'],
        inputFormat: '10,20,30',
        outputFormat: '10,20,30|30,20,10',
        starterCode: `const vals = stdin.trim().split(',').map(Number);
// Build doubly linked list with head & tail, print forward|backward`,
        testCases: [
          { input: '10,20,30', expectedOutput: '10,20,30|30,20,10' },
          { input: '1,2', expectedOutput: '1,2|2,1' },
          { input: '7', expectedOutput: '7|7' }
        ],
        hint: 'When appending node to tail: node.prev = tail; tail.next = node; tail = node.',
        solutionCode: `const vals = stdin.trim().split(',').map(Number);
let head = null, tail = null;
for (const v of vals) {
  const n = { v, prev: tail, next: null };
  if (!head) head = n;
  if (tail) tail.next = n;
  tail = n;
}
const fwd = [], bwd = [];
for (let p = head; p; p = p.next) fwd.push(p.v);
for (let p = tail; p; p = p.prev) bwd.push(p.v);
console.log(\`\${fwd.join(',')}|\${bwd.join(',')}\`);`,
        solutionExplanation: 'Symmetric next/prev links enable O(1) removal and bidirectional traversal.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-doubly-circular-list',
      [
        {
          q: 'Why can a Doubly Linked List delete a middle node reference in O(1)?',
          opts: ['The node directly holds node.prev and node.next', 'It uses binary search', 'It avoids null pointers', 'Nodes stay contiguous'],
          ans: 0,
          exp: 'Both neighbor pointers rewire in O(1) without scanning from head.'
        },
        {
          q: 'How is the end of a Circular Linked List detected during traversal?',
          opts: ['When cur.next === head (back to start)', 'When cur === null', 'When cur.val === -1', 'By length limit 10'],
          ans: 0,
          exp: 'Circular tails link back to head rather than null.'
        },
        {
          q: 'Which sliding window structure enables O(n) Sliding Window Maximum?',
          opts: ['Monotonic Deque (Double-Ended Queue)', 'Min-Heap only', 'Singly Linked List', 'Trie'],
          ans: 0,
          exp: 'Pops expired front indices and weaker back values in amortized O(1).'
        }
      ],
      {
        code: `const fwd = [1, 2, 3];\nconsole.log([...fwd].reverse().join(','));`,
        out: '3,2,1',
        exp: 'Following prev links from tail yields reversed order.'
      },
      {
        buggy: `cur = cur.next; while (cur !== null) // infinite loop on circular list!`,
        desc: 'Circular lists have no null pointers once non-empty.',
        fixed: `do { cur = cur.next; } while (cur !== head);`
      },
      [
        {
          q: 'Where are circular linked lists / ring buffers used in systems programming?',
          a: 'Round-robin OS process scheduling, audio/network DMA ring buffers, and multiplayer turn rotation.'
        }
      ]
    )
  },

  'dsa-union-find': {
    exercises: [
      {
        id: 'ex-dsa-connected-comps',
        difficulty: 'Intermediate',
        title: 'Count Connected Components (DSU)',
        question: 'Line 1: N nodes (0..N-1). Line 2: comma edges "u-v". Print total connected components.',
        requirements: ['Use Disjoint Set Union with path compression'],
        inputFormat: '5\\n0-1,1-2,3-4',
        outputFormat: '2',
        starterCode: `const [nStr, eStr] = stdin.trim().split('\\n');
const n = Number(nStr);
const parent = Array.from({ length: n }, (_, i) => i);
// Implement find, union, and print remaining components`,
        testCases: [
          { input: '5\n0-1,1-2,3-4', expectedOutput: '2' },
          { input: '4\n0-1,1-2,2-3', expectedOutput: '1' },
          { input: '3\n0-0', expectedOutput: '3' }
        ],
        hint: 'Start comps = n; decrement comps whenever union(u, v) merges two different roots.',
        solutionCode: `const [nStr, eStr] = stdin.trim().split('\\n');
const n = Number(nStr);
const parent = Array.from({ length: n }, (_, i) => i);
function find(x) {
  if (parent[x] !== x) parent[x] = find(parent[x]);
  return parent[x];
}
let comps = n;
for (const e of eStr.split(',')) {
  const [u, v] = e.split('-').map(Number);
  const ru = find(u), rv = find(v);
  if (ru !== rv) { parent[ru] = rv; comps--; }
}
console.log(comps);`,
        solutionExplanation: 'Each successful union of distinct roots drops the connected component count by 1.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-union-find',
      [
        {
          q: 'What is the amortized time per operation with Path Compression AND Union by Rank?',
          opts: ['O(alpha(n)) ~ O(1)', 'O(n)', 'O(n log n)', 'O(sqrt(n))'],
          ans: 0,
          exp: 'Inverse Ackermann alpha(n) <= 4 for all realistic universes.'
        },
        {
          q: 'How does Union-Find detect a cycle in an undirected graph?',
          opts: ['An edge (u, v) where find(u) === find(v) closes a cycle', 'Edge weight < 0', 'Node degree === 1', 'Graph has odd V'],
          ans: 0,
          exp: 'Connecting two vertices already in the same set forms a cycle.'
        },
        {
          q: 'Which Minimum Spanning Tree algorithm relies directly on Disjoint Set Union?',
          opts: ['Kruskal algorithm', 'Prim algorithm', 'Bellman-Ford', 'Dijkstra'],
          ans: 0,
          exp: 'Kruskal processes sorted edges and accepts an edge iff its endpoints are in different sets.'
        }
      ],
      {
        code: `const p = [0, 0, 1];\nfunction find(x) { return p[x] === x ? x : (p[x] = find(p[x])); }\nconsole.log(find(2));`,
        out: '0',
        exp: 'find(2) compresses 2 -> 0 directly.'
      },
      {
        buggy: `parent[u] = v; // merges raw nodes instead of roots find(u) and find(v)!`,
        desc: 'Rewiring non-root nodes fractures existing tree connectivity.',
        fixed: `const ru = find(u), rv = find(v); if (ru !== rv) parent[ru] = rv;`
      },
      [
        {
          q: 'Can standard Union-Find detect cycles in a directed graph reliably?',
          a: 'No; directed connectivity is asymmetric, so DFS colors (visiting/visited) or Kahn topological sort should be used instead.'
        }
      ]
    )
  },

  'dsa-segment-fenwick': {
    exercises: [
      {
        id: 'ex-dsa-fenwick-bit',
        difficulty: 'Intermediate',
        title: 'Fenwick Tree Point Update & Prefix Query',
        question: 'Line 1: comma array. Line 2: "idx,delta". Apply point add and print total sum(0..n-1).',
        requirements: ['Use 1-indexed Binary Indexed Tree (x & -x)'],
        inputFormat: '1,2,3,4\\n2,6',
        outputFormat: '16',
        starterCode: `const [row, upd] = stdin.trim().split('\\n');
const nums = row.split(',').map(Number);
const [idx, delta] = upd.split(',').map(Number);
// Implement Fenwick Tree add(i, v) & query(i)`,
        testCases: [
          { input: '1,2,3,4\n2,6', expectedOutput: '16' },
          { input: '5,5,5\n0,-3', expectedOutput: '12' },
          { input: '10\n0,5', expectedOutput: '15' }
        ],
        hint: 'i += i & -i for add; i -= i & -i for prefix sum query (on 1-based index).',
        solutionCode: `const [row, upd] = stdin.trim().split('\\n');
const nums = row.split(',').map(Number);
const [idx, delta] = upd.split(',').map(Number);
const n = nums.length, bit = Array(n + 1).fill(0);
function add(i, d) { for (; i <= n; i += i & -i) bit[i] += d; }
function query(i) { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; }
nums.forEach((v, i) => add(i + 1, v));
add(idx + 1, delta);
console.log(query(n));`,
        solutionExplanation: 'i & -i extracts lowest set bit, jumping O(log n) segments per update or query.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-segment-fenwick',
      [
        {
          q: 'What does the bitwise expression i & -i isolate in two-s complement?',
          opts: ['Lowest set bit (Least Significant 1-bit)', 'Highest set bit', 'Total parity', 'Inverted bits'],
          ans: 0,
          exp: 'Two-s complement flips bits and adds 1, leaving only the lowest 1 bit aligned with i.'
        },
        {
          q: 'Why choose Segment Tree over Fenwick Tree when answering Range Minimum Queries (RMQ)?',
          opts: [
            'min() has no inverse (unlike subtraction for sum), whereas Segment Trees work for any associative op',
            'Fenwick uses 4x space',
            'Segment Tree queries run in O(1)',
            'Fenwick only handles strings'
          ],
          ans: 0,
          exp: 'Fenwick prefix subtraction requires an inverse operation; Segment Trees combine subintervals directly.'
        },
        {
          q: 'How much array size is allocated safely for a recursive Segment Tree over n items?',
          opts: ['4 * n', 'n', 'n * n', 'log2(n)'],
          ans: 0,
          exp: 'Rounding n up to the next power of 2 needs up to 4n slots.'
        }
      ],
      {
        code: `const x = 6;\nconsole.log(x & -x);`,
        out: '2',
        exp: 'Binary 6 is 110; lowest set bit has value 2.'
      },
      {
        buggy: `for (let i = 0; i <= n; i += i & -i) // 0 & -0 === 0 -> INFINITE LOOP!`,
        desc: 'Fenwick indices MUST start 1-based (>= 1), never 0.',
        fixed: `for (let i = idx + 1; i <= n; i += i & -i)`
      },
      [
        {
          q: 'What is Lazy Propagation in a Segment Tree?',
          a: 'Deferring range updates by storing pending tags on covered internal nodes and pushing them down only when descendants are later visited.'
        }
      ]
    )
  },

  'dsa-counting-radix-heap-sort': {
    exercises: [
      {
        id: 'ex-dsa-counting-sort',
        difficulty: 'Intermediate',
        title: 'Counting Sort Non-Negative Integers',
        question: 'Read comma-separated non-negative integers and sort them in O(n + k) linear time.',
        requirements: ['Use frequency count array without comparison sorting'],
        inputFormat: '4,2,2,8,3,3,1',
        outputFormat: '1,2,2,3,3,4,8',
        starterCode: `const nums = stdin.trim().split(',').map(Number);
// Sort using frequency array`,
        testCases: [
          { input: '4,2,2,8,3,3,1', expectedOutput: '1,2,2,3,3,4,8' },
          { input: '0,5,0,2', expectedOutput: '0,0,2,5' },
          { input: '3', expectedOutput: '3' }
        ],
        hint: 'Find maxVal = Math.max(...nums), allocate count[maxVal + 1], increment, and emit.',
        solutionCode: `const nums = stdin.trim().split(',').map(Number);
const mx = Math.max(...nums);
const cnt = Array(mx + 1).fill(0);
for (const x of nums) cnt[x]++;
const out = [];
for (let v = 0; v <= mx; v++) {
  while (cnt[v]-- > 0) out.push(v);
}
console.log(out.join(','));`,
        solutionExplanation: 'Counting Sort bypasses the Omega(n log n) comparison lower bound when key range k is bounded.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-counting-radix-heap-sort',
      [
        {
          q: 'What is the worst-case time complexity of Heap Sort?',
          opts: ['O(n log n) worst-case with O(1) extra space', 'O(n^2)', 'O(n)', 'O(log n)'],
          ans: 0,
          exp: 'Building max-heap takes O(n) and n siftDown extractions take O(n log n) in place.'
        },
        {
          q: 'Why MUST each digit pass of LSD Radix Sort use a stable sort (like Counting Sort)?',
          opts: ['To keep previous less-significant digits correctly ordered when higher digits match', 'For O(1) memory', 'To allow negative bases', 'To shorten digits'],
          ans: 0,
          exp: 'Without stability, higher-digit passes scramble ties resolved earlier.'
        },
        {
          q: 'When does Counting Sort become impractical?',
          opts: ['When the value range k is huge (e.g. k = 10^9 for 5 numbers)', 'When duplicates exist', 'When n > 100', 'When numbers start at 0'],
          ans: 0,
          exp: 'O(n + k) time and space blow up when k >> n.'
        }
      ],
      {
        code: `const x = 472;\nconsole.log(Math.floor(x / 10) % 10);`,
        out: '7',
        exp: 'Isolates tens digit 7 for Radix Sort.'
      },
      {
        buggy: `// Unstable Radix Sort sorting MSD without recursion overwrites lower-place ordering`,
        desc: 'LSD Radix relies strictly on stability across every digit pass.',
        fixed: `Use cumulative prefix counts from right-to-left during each digit Counting Sort pass.`
      },
      [
        {
          q: 'Compare Heap Sort vs Merge Sort vs Quick Sort in practice.',
          a: 'Quick Sort is fastest in practice due to cache locality; Merge Sort adds O(n) space but is stable; Heap Sort guarantees O(n log n) with O(1) space.'
        }
      ]
    )
  },

  'dsa-dijkstra-bellman-topo': {
    exercises: [
      {
        id: 'ex-dsa-kahn-topo',
        difficulty: 'Intermediate',
        title: 'DAG Cycle Check (Kahn Topological Sort)',
        question: 'Line 1: N tasks (0..N-1). Line 2: directed dependencies "u->v". Print "DAG" if valid topological ordering exists, else "CYCLE".',
        requirements: ['Compute in-degrees and peel zero-in-degree vertices via Kahn BFS'],
        inputFormat: '4\\n0->1,0->2,1->3,2->3',
        outputFormat: 'DAG',
        starterCode: `const [nStr, eStr] = stdin.trim().split('\\n');
const n = Number(nStr);
// Run Kahn's Topological Sort and output DAG or CYCLE`,
        testCases: [
          { input: '4\n0->1,0->2,1->3,2->3', expectedOutput: 'DAG' },
          { input: '3\n0->1,1->2,2->0', expectedOutput: 'CYCLE' },
          { input: '2\n0->1', expectedOutput: 'DAG' }
        ],
        hint: 'If count of popped zero-indegree nodes === N -> DAG, otherwise CYCLE.',
        solutionCode: `const [nStr, eStr] = stdin.trim().split('\\n');
const n = Number(nStr);
const adj = Array.from({ length: n }, () => []);
const indeg = Array(n).fill(0);
for (const e of eStr.split(',')) {
  const [u, v] = e.split('->').map(Number);
  adj[u].push(v); indeg[v]++;
}
const q = [];
for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
let popped = 0, h = 0;
while (h < q.length) {
  const u = q[h++]; popped++;
  for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
}
console.log(popped === n ? 'DAG' : 'CYCLE');`,
        solutionExplanation: 'Any cycle retains in-degree >= 1, leaving popped < n.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-dijkstra-bellman-topo',
      [
        {
          q: 'Why can Dijkstra fail on graphs containing negative edge weights?',
          opts: [
            'Greedy settlement assumes adding any edge cannot decrease path cost later',
            'Adjacency lists disallow negative ints',
            'Heaps crash on negative distances',
            'Negative weights force cycles'
          ],
          ans: 0,
          exp: 'A negative edge discovered later can shorten an already finalized node.'
        },
        {
          q: 'Which shortest-path algorithm handles negative edges AND detects negative-weight cycles?',
          opts: ['Bellman-Ford', 'Dijkstra', 'Prim MST', 'Kahn Sort'],
          ans: 0,
          exp: 'An n-th edge relaxation succeeds iff a negative cycle is reachable.'
        },
        {
          q: 'What is Floyd-Warshall all-pairs shortest path complexity?',
          opts: ['Time O(V^3), Space O(V^2)', 'Time O(V + E)', 'Time O(E log V)', 'Time O(2^V)'],
          ans: 0,
          exp: 'Three nested loops over k, i, j test intermediate vertices.'
        }
      ],
      {
        code: `// Floyd-Warshall transition\nconsole.log(Math.min(10, 4 + 3));`,
        out: '7',
        exp: 'Via intermediate node k, path length relaxes from 10 to 7.'
      },
      {
        buggy: `if (dist[u] < curPoppedDist) // wrong sign misses stale heap skips!`,
        desc: 'Skip popped priority queue entry when curPoppedDist > dist[u].',
        fixed: `if (d > dist[u]) continue;`
      },
      [
        {
          q: 'When should you use Topological Sort in software engineering?',
          a: 'Build systems (Webpack/Vite dependency graphs), database schema migration ordering, and task schedulers.'
        }
      ]
    )
  },

  'dsa-bit-manipulation': {
    exercises: [
      {
        id: 'ex-dsa-single-num',
        difficulty: 'Beginner',
        title: 'Single Non-Duplicate Number (XOR)',
        question: 'Every integer appears twice except one unique value. Find and print the unique value in O(1) space.',
        requirements: ['Use bitwise XOR accumulator'],
        inputFormat: '4,1,2,1,2',
        outputFormat: '4',
        starterCode: `const nums = stdin.trim().split(',').map(Number);
// Accumulate XOR across all elements`,
        testCases: [
          { input: '4,1,2,1,2', expectedOutput: '4' },
          { input: '9,3,9', expectedOutput: '3' },
          { input: '42', expectedOutput: '42' }
        ],
        hint: 'x ^ x === 0 and x ^ 0 === x.',
        solutionCode: `const nums = stdin.trim().split(',').map(Number);
let ans = 0;
for (const n of nums) ans ^= n;
console.log(ans);`,
        solutionExplanation: 'Duplicate pairs cancel out via a ^ a === 0, leaving the unique number.'
      }
    ],
    assessments: buildDsaAssessment(
      'dsa-bit-manipulation',
      [
        {
          q: 'For positive integer n, what does (n & (n - 1)) === 0 test in O(1)?',
          opts: ['Whether n is a power of 2', 'Whether n is even', 'Whether n is prime', 'Whether n is negative'],
          ans: 0,
          exp: 'Powers of 2 contain exactly one 1 bit, so clearing the lowest set bit leaves 0.'
        },
        {
          q: 'What does n & (n - 1) do repeatedly in Brian Kernighan popcount?',
          opts: ['Clears the rightmost 1 bit in each step', 'Doubles n', 'Shifts left by 1', 'Inverts sign bit'],
          ans: 0,
          exp: 'Runs only k iterations where k is the number of 1 bits.'
        },
        {
          q: 'What is the result of (5 ^ 3 ^ 5)?',
          opts: ['3', '5', '0', '8'],
          ans: 0,
          exp: 'XOR is associative and self-inverse.'
        }
      ],
      {
        code: `let n = 13, bits = 0;\nwhile (n > 0) { n &= n - 1; bits++; }\nconsole.log(bits);`,
        out: '3',
        exp: '13 in binary is 1101 -> 3 set bits.'
      },
      {
        buggy: `if (n & 1 == 0) // operator precedence: == evaluates before &!`,
        desc: 'In JS/C++/Java, == binds tighter than &, so parentheses (n & 1) === 0 are mandatory.',
        fixed: `if ((n & 1) === 0)`
      },
      [
        {
          q: 'How can bitmasks enumerate all subsets of a small set of size n?',
          a: 'Loop mask from 0 to (1 << n) - 1; item i is included whenever (mask & (1 << i)) !== 0.'
        }
      ]
    )
  }
};
