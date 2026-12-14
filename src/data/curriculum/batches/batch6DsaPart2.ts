import type { RichModuleInput } from '../richTopicBuilder';

export const batch6DsaPart2Modules: RichModuleInput[] = [
  {
    id: 'dsa-m3-linear',
    title: 'Module 3: Linear Structures (Stacks, Queues, Linked Lists & LRU Cache)',
    description: 'Master LIFO Stacks, Monotonic Stacks, Circular Queues/Deques, Singly/Doubly/Circular Linked Lists with Fast/Slow pointers, and O(1) LRU Caches.',
    topics: [
      {
        id: 'dsa-stack',
        title: 'Stack (LIFO): Brackets, Undo & Expression Evaluation',
        chapterTitle: 'Chapter 3: Linear Structures & Caching',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['O(1) push / pop / peek', 'Balanced parentheses validation', 'Postfix RPN evaluation', 'Min-Stack O(1) minimum tracking'],
        shortSummary: 'Use Last-In First-Out Stacks (`push`/`pop` in `O(1)`) for delimiter matching, undo history, and call-frame simulation.',
        whyImportant: 'Compilers, HTML/JSON parsers, browser back-navigation, and iterative DFS all run directly on Stacks.',
        realWorldUse: 'Validating JSX/JSON brackets, undo/redo stacks in editors, and RPN calculator engines.',
        explanation: [
          'A **Stack** permits insertion and removal strictly at ONE top end (**LIFO**): `push`, `pop`, and `peek` all execute in **`O(1)`**.',
          'When validating brackets (`{[()]}`), push opening symbols (or their expected closing pair!) and verify every closing symbol matches `stack.pop()`, ending with **`stack.length === 0`**.'
        ],
        howItWorks: 'Dry run `"{[]}"`: push `}`, push `]`, `]` matches pop `]`, `}` matches pop `}` -> stack empty -> `true`.',
        syntax: 'stack.push(x); const top = stack.pop(); const peek = stack[stack.length - 1];',
        keyRules: [
          'Check `stack.length === 0` BEFORE popping to catch unmatched closing brackets early',
          'Check `stack.length === 0` AFTER loop completes to catch leftover unclosed openings (`"("`)',
          'Never use `shift()`/`unshift()` on a Stack (top is tail index `arr.length - 1` = `O(1)`)'
        ],
        commonMistakes: [
          'Returning `true` cleanly after the loop without checking `stack.length === 0` (fails `"(()"`)',
          'Using integer counters instead of a stack when multiple bracket types `([)]` can interleave!'
        ],
        terminology: [
          { term: 'LIFO', definition: 'Last-In First-Out discipline where the most recently pushed element leaves first.' },
          { term: 'Min-Stack', definition: 'Paired stack storing `(value, currentMin)` so `getMin()` runs in `O(1)`.' }
        ],
        code: `function isValidBrackets(s) {
  const pairs = { '(': ')', '[': ']', '{': '}' };
  const st = [];
  for (const ch of s) {
    if (pairs[ch]) st.push(pairs[ch]);
    else if (st.pop() !== ch) return false;
  }
  return st.length === 0;
}
console.log(isValidBrackets('{[()]}'), isValidBrackets('{[(])}'));`,
        expectedOutput: `true false`,
        lineByLine: [
          { line: 'if (pairs[ch]) st.push(pairs[ch]);', explanation: 'Pushes expected closing symbol cleanly on opening bracket.' },
          { line: 'else if (st.pop() !== ch) return false;', explanation: 'Verifies LIFO order matches (`{[(])}` returns `false` on `)` vs `]`).' }
        ],
        exercise: {
          title: 'Evaluate Reverse Polish Notation (Postfix)',
          question: 'Evaluate RPN tokens `["2", "1", "+", "3", "*"]` (`(2 + 1) * 3 = 9`) using a stack.',
          requirements: ['Pop `b` then `a` carefully (`a - b` / `a + b`) on operators'],
          starterCode: `function evalRPN(tokens) {\n  // push operands, pop two on operators\n}\nconsole.log(evalRPN(['2', '1', '+', '3', '*']));`,
          hint: 'Pop `b = st.pop(), a = st.pop()` so `a - b` or `a / b` keeps left-hand order right!',
          testCases: [{ input: '', expectedOutput: '9' }],
          solutionCode: `function evalRPN(tokens) {\n  const st = [];\n  for (const t of tokens) {\n    if (t === '+' || t === '-' || t === '*' || t === '/') {\n      const b = st.pop(), a = st.pop();\n      st.push(t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b));\n    } else st.push(Number(t));\n  }\n  return st[0];\n}\nconsole.log(evalRPN(['2', '1', '+', '3', '*']));`,
          solutionExplanation: 'Evaluates `2 + 1 = 3`, then `3 * 3 = 9` in a single `O(N)` stack scan.'
        },
        mcqs: [
          { q: 'Why does using a simple integer counter `depth++` / `depth--` PASS `"(())"` yet FAIL `"{[()]}"` vs `"{[(])}"`?', opts: ['Overflow error', 'An integer counter cannot distinguish mismatched interleaved bracket types like `"(]"` or `"{[(])}"`!', 'Slower speed', 'Misses whitespace'], ans: 1, exp: 'Only a Stack tracks nested LIFO order across distinct delimiter pairs.' },
          { q: 'Order bug if RPN evaluator executes `const a = st.pop(), b = st.pop(); st.push(a - b)` on `["5", "3", "-"]`?', opts: ['No bug', 'Computes `3 - 5 = -2` instead of `5 - 3 = 2` (second operand sits on TOP of stack)!', 'Returns `NaN`', 'Skips `+`'], ans: 1, exp: 'First popped value is ALWAYS the right operand (`b`), second popped is `a`.' },
          { q: 'How does **Min-Stack** support `push`, `pop`, `top`, AND `getMin` ALL in `O(1)` time?', opts: ['Sorts on `pop`', 'Stores `(value, minSoFar)` alongside each stack entry!', 'Uses Binary Search', 'Runs `Math.min` on array'], ans: 1, exp: 'Top node always knows the exact minimum at or below its depth.' },
          { q: 'What happens if `isValidBrackets("(")` skips checking `st.length === 0` at the end and returns `true`?', opts: ['Works fine', 'Unclosed opening delimiters falsely pass validation!', 'Crashes CPU', 'Fixes ties'], ans: 1, exp: 'Stack must be completely empty after scanning every character.' },
          { q: 'Time complexity of `push`, `pop`, and `peek` on an array-backed Stack (using the tail end)?', opts: ['`O(N)`', '`O(log N)`', '**`O(1)`** (amortized for dynamic push)', '`O(N^2)`'], ans: 2, exp: 'Tail operations require zero element shifting.' }
        ]
      },
      {
        id: 'dsa-monotonic-stack',
        title: 'Monotonic Stack: Next Greater Element & Histogram Area',
        chapterTitle: 'Chapter 3: Linear Structures & Caching',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Decreasing vs Increasing index stack', 'O(N) Next Greater Element', 'Daily Temperatures distance', 'Largest Rectangle in Histogram'],
        shortSummary: 'Maintain sorted index invariants inside a Stack so every element finds its Next Greater / Smaller boundary in amortized `O(N)`!',
        whyImportant: 'Brute force scanning right for each bar’s nearest taller/shorter bar costs `O(N^2)`; a Monotonic Stack solves it in strictly `2N` ops = `O(N)`.',
        realWorldUse: 'Stock span lookback charts, CSS layout bounding bars, and compiler expression precedence.',
        explanation: [
          'Store **indices** (not raw values!) in a stack keeping values monotonically decreasing (or increasing). When `nums[i] > nums[stack.top]` violates the invariant, pop waiting indices and immediately record `nums[i]` (or distance `i - idx`) as their **Next Greater Element**!',
          'Each index is pushed at most ONCE and popped at most ONCE across the whole run -> guaranteed **`O(N)`** time.'
        ],
        howItWorks: 'Dry run `[73, 74, 75, 71, 69, 72]`: stack `[2(75), 3(71), 4(69)]`; arriving `5(72)` pops `4(69)->1 day` and `3(71)->2 days`, stopping at `2(75)`!',
        syntax: 'while (st.length && a[i] > a[st[st.length - 1]]) { const idx = st.pop(); res[idx] = a[i]; }\nst.push(i);',
        keyRules: [
          'Push **array indices** onto the Monotonic Stack so you have BOTH position (`i - idx`) and value (`nums[idx]`)',
          'For **Next Greater**, pop while `nums[i] > nums[top]` (monotonically decreasing stack)',
          'For **Next Smaller / Histogram**, pop while `nums[i] < nums[top]` (monotonically increasing stack)'
        ],
        commonMistakes: [
          'Pushing raw values instead of indices when gaps/widths (`i - left - 1`) are needed',
          'Thinking nested `while` inside `for` makes Monotonic Stack `O(N^2)`'
        ],
        terminology: [
          { term: 'Next Greater Element', definition: 'First element strictly to the right (or left) exceeding `nums[i]`, resolved on pop in `O(N)`.' },
          { term: 'Sentinel Bar (0)', definition: 'Trailing `0` pushed at index `N` forcing remaining open histogram bars to pop and close.' }
        ],
        code: `function dailyTemperatures(temps) {
  const ans = new Array(temps.length).fill(0), st = [];
  for (let i = 0; i < temps.length; i++) {
    while (st.length && temps[i] > temps[st[st.length - 1]]) {
      const prev = st.pop();
      ans[prev] = i - prev;
    }
    st.push(i);
  }
  return ans;
}
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]).join(','));`,
        expectedOutput: `1,1,4,2,1,1,0,0`,
        lineByLine: [
          { line: 'while (st.length && temps[i] > temps[st[st.length - 1]])', explanation: 'Resolves every cooler waiting day as soon as a warmer day `i` arrives.' },
          { line: 'ans[prev] = i - prev;', explanation: 'Stores exact wait days cleanly (`[2(75)]` waits 4 days until `6(76)`).' }
        ],
        exercise: {
          title: 'Next Greater Element I (Single Array)',
          question: 'Compute Next Greater Element for `[2, 1, 5, 3, 6]` (default `-1` if none) and log `"5,5,6,6,-1"`.',
          requirements: ['Single O(N) pass using an index stack'],
          starterCode: `function nextGreater(nums) {\n  // return NGE array\n}\nconsole.log(nextGreater([2, 1, 5, 3, 6]).join(','));`,
          hint: 'Initialize `res` with `-1`; pop while `nums[i] > nums[top]` assigning `res[idx] = nums[i]`.',
          testCases: [{ input: '', expectedOutput: '5,5,6,6,-1' }],
          solutionCode: `function nextGreater(nums) {\n  const res = new Array(nums.length).fill(-1), st = [];\n  for (let i = 0; i < nums.length; i++) {\n    while (st.length && nums[i] > nums[st[st.length - 1]]) res[st.pop()] = nums[i];\n    st.push(i);\n  }\n  return res;\n}\nconsole.log(nextGreater([2, 1, 5, 3, 6]).join(','));`,
          solutionExplanation: 'Every element enters and exits the stack at most once (`O(N)`).'
        },
        mcqs: [
          { q: 'Why does `while (st.length && nums[i] > nums[top]) st.pop()` run in **`O(N)`** overall across the outer `for` loop?', opts: ['Skips duplicates', 'Each element index is pushed ONCE and popped AT MOST ONCE across the whole run (`<= 2N` ops)!', 'Sorted input only', 'Cache tricks'], ans: 1, exp: 'Amortized `O(1)` stack transitions per element.' },
          { q: 'Stack order invariant needed to solve **"Next Greater Element to the right"**?', opts: ['Strictly increasing bottom-to-top', '**Monotonically decreasing** bottom-to-top (smaller items wait until a taller element pops them!)', 'Unsorted', 'Heap order'], ans: 1, exp: 'A taller arrival invalidates & resolves shorter waiting tops.' },
          { q: 'Why push **indices** (`i`) onto the stack instead of raw values (`nums[i]`)?', opts: ['Smaller ints', 'From `i`, you get BOTH `nums[i]` AND positional span/width (`i - left - 1`)!', 'Avoids `undefined`', 'Faster comparisons'], ans: 1, exp: 'Crucial for Daily Temperatures and Histogram Rectangle areas.' },
          { q: 'What problem uses a Monotonically Increasing stack to find the **left & right nearest shorter bars** for every bar?', opts: ['Binary Search', '**Largest Rectangle in Histogram**', 'Merge Sort', 'Union-Find'], ans: 1, exp: 'A bar extends left/right until hitting the first strictly shorter bar on each side!' },
          { q: 'How do you handle cyclic arrays (`[1, 2, 1]` -> `[2, -1, 2]`) cleanly with a Monotonic Stack?', opts: ['Duplicate physically forever', 'Loop `i` from `0` to `2 * N - 1` indexing `nums[i % N]` (pushing indices only while `i < N`)!', 'Reverse array', 'Sort array'], ans: 1, exp: 'Two virtual passes wrap around without mutating input.' }
        ]
      },
      {
        id: 'dsa-queue',
        title: 'Queue (FIFO): Buffering & Level-Order Tasks',
        chapterTitle: 'Chapter 3: Linear Structures & Caching',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['FIFO enqueue / dequeue', 'Why Array.shift() is O(N)!', 'Head-pointer queue & Ring Buffer', 'BFS & rate-limiter queue usage'],
        shortSummary: 'Process tasks in strict First-In First-Out order while avoiding the classic `Array.shift()` `O(N^2)` trap.',
        whyImportant: 'Every Breadth-First Search (BFS) and job queue relies on `O(1)` dequeue — using `queue.shift()` silently slows large graphs from 5ms to seconds.',
        realWorldUse: 'OS print/CPU queues, HTTP rate-limit timestamp queues, and BFS shortest-path queues.',
        explanation: [
          'A **Queue** appends to the back (`enqueue`) and consumes from the front (**FIFO**, `dequeue`).',
          'In JavaScript/Python lists, `arr.shift()` / `pop(0)` shifts every remaining element (`O(N)`!). Use a **head index pointer** (`q[head++]`), a **Linked List**, or a **fixed Ring Buffer** (`(tail + 1) % cap`) for true **`O(1)` dequeue**!'
        ],
        howItWorks: 'Dry run head-index queue: push pushes to `arr`, dequeue increments `head` and compacts periodically only when dead prefix grows large.',
        syntax: 'const q = [start]; let head = 0;\nwhile (head < q.length) { const cur = q[head++]; ... }',
        keyRules: [
          'NEVER call `arr.shift()` inside BFS over `N > 10,000` nodes — advance a `head` pointer or use a Deque/Ring Buffer',
          'Check `head < q.length` (or `size > 0`) before dequeuing',
          'Queues naturally explore unweighted graphs & trees strictly **level by level** (shortest distance first)'
        ],
        commonMistakes: [
          'Using `queue.shift()` on dense `10^5`-edge BFS grids causing Time Limit Exceeded',
          'Forgetting to check full vs empty condition in Ring Buffers (`size === capacity` vs `head === tail`)'
        ],
        terminology: [
          { term: 'FIFO', definition: 'First-In First-Out discipline serving items strictly in arrival order.' },
          { term: 'Head-Pointer Queue', definition: 'Fast JS pattern tracking current front index `head++` cleanly avoiding `O(N)` shifts.' }
        ],
        code: `class FastQueue {
  constructor() { this.data = []; this.head = 0; }
  enqueue(x) { this.data.push(x); }
  dequeue() { return this.head < this.data.length ? this.data[this.head++] : null; }
  get size() { return this.data.length - this.head; }
}
const q = new FastQueue();
q.enqueue('task-1'); q.enqueue('task-2'); q.enqueue('task-3');
console.log(q.dequeue(), q.dequeue(), 'left:', q.size);`,
        expectedOutput: `task-1 task-2 left: 1`,
        lineByLine: [
          { line: 'return this.head < this.data.length ? this.data[this.head++] : null;', explanation: 'Dequeues in true `O(1)` with zero element shifting.' },
          { line: 'get size() { return this.data.length - this.head; }', explanation: 'Computes active remaining items cleanly (`3 - 2 = 1`).' }
        ],
        exercise: {
          title: 'Two-Stack Amortized Queue',
          question: 'Implement a Queue using two Stacks (`inSt`, `outSt`) enqueueing `10, 20, 30`, dequeuing once, enqueueing `40`, then logging remaining front `outSt.at(-1)`.',
          requirements: ['Only transfer `inSt -> outSt` when `outSt` is empty (`amortized O(1)`)'],
          starterCode: `class TwoStackQueue {\n  constructor() { this.in = []; this.out = []; }\n  push(x) { this.in.push(x); }\n  pop() { /* transfer when out empty */ }\n}\nconst q = new TwoStackQueue(); q.push(10); q.push(20); q.push(30); const first = q.pop(); q.push(40); console.log(first, q.pop());`,
          hint: 'When `this.out.length === 0`, `while (this.in.length) this.out.push(this.in.pop());`.',
          testCases: [{ input: '', expectedOutput: '10 20' }],
          solutionCode: `class TwoStackQueue {\n  constructor() { this.in = []; this.out = []; }\n  push(x) { this.in.push(x); }\n  pop() {\n    if (this.out.length === 0) while (this.in.length) this.out.push(this.in.pop());\n    return this.out.pop();\n  }\n}\nconst q = new TwoStackQueue(); q.push(10); q.push(20); q.push(30); const first = q.pop(); q.push(40); console.log(first, q.pop());`,
          solutionExplanation: 'Each element reverses at most once across stacks -> amortized `O(1)` per operation.'
        },
        mcqs: [
          { q: 'Why does `while (queue.length) { const node = queue.shift(); ... }` time out on large `100,000`-node BFS problems in JS?', opts: ['Loops infinitely', '`Array.shift()` moves ALL remaining elements left (`O(N)` per dequeue = `O(N^2)` total!)', 'GC breaks', 'Queues lack indices'], ans: 1, exp: 'Use `head++` index or linked/circular queue for `O(1)` dequeue.' },
          { q: 'Amortized time complexity of `pop()` in a **Two-Stack Queue** (transferring `in -> out` ONLY when `out` is empty)?', opts: ['`O(N)` always', '**`O(1)` amortized** (every item enters `in`, transfers once to `out`, and pops once!)', '`O(log N)`', '`O(N^2)`'], ans: 1, exp: 'Individual transfers cost `O(N)` rarely, averaging <= 3 stack ops per element overall.' },
          { q: 'What happens if a Two-Stack Queue blindly pours `in -> out` on EVERY `pop()` even when `out` is non-empty?', opts: ['No problem', 'Breaks FIFO order completely AND turns every `pop()` into `O(N)`!', 'Frees RAM', 'Sorts elements'], ans: 1, exp: 'Wait strictly until `out.length === 0` before transferring.' },
          { q: 'Which structure simulates BFS shortest paths in unweighted graphs natively?', opts: ['Min-Heap', '**Queue (FIFO)**', 'Stack (LIFO)', 'Trie'], ans: 1, exp: 'FIFO guarantees all depth-`d` nodes finish before any depth-`d+1` node runs.' },
          { q: 'Practical optimization inside `FastQueue` (`this.head++`) if a long-running server pushes/pops 10M events sequentially?', opts: ['No issue', 'Slice or reset `this.data = this.data.slice(this.head); this.head = 0` once `head` passes half the buffer so dead slots get GC’d!', 'Use `shift` again', 'Switch to Set'], ans: 1, exp: 'Prevents unbounded array tail growth in daemon processes while staying amortized `O(1)`.' }
        ]
      },
      {
        id: 'dsa-deque-circular-queue',
        title: 'Circular Queue & Monotonic Deque (Sliding Window Max)',
        chapterTitle: 'Chapter 3: Linear Structures & Caching',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Ring buffer modulo wraparound', 'O(1) pushFront/pushBack/popFront/popBack', 'Sliding Window Maximum in O(N)', 'Fixed-capacity buffer trade-offs'],
        shortSummary: 'Build wrap-around Circular Buffers in fixed RAM and use a Monotonic Deque to compute Sliding Window Maximum in `O(N)`!',
        whyImportant: 'Using a Heap for Sliding Window Maximum costs `O(N log K)`, whereas a Monotonic Deque maintains front max in strict **`O(N)`** overall.',
        realWorldUse: 'Real-time rolling peak CPU/latency monitors, audio/video ring buffers, and bounded worker queues.',
        explanation: [
          'A **Circular Queue (Ring Buffer)** stores elements in fixed array `buf[cap]` tracking `head`, `size`, and `(head + size) % cap` — zero dynamic heap allocations!',
          'A **Double-Ended Queue (Deque)** solves **Sliding Window Maximum** (`k`-size window) in `O(N)`: pop smaller items from the BACK (never needed again!), evict out-of-window `<= i - k` from the FRONT, and read `nums[dq[0]]` as the exact current window max!'
        ],
        howItWorks: 'Sliding Window Max `[1, 3, -1, -3, 5]` (`k=3`): arriving `3` pops `1`; `5` pops `-3, -1, 3` -> `dq` stays tiny and strictly decreasing.',
        syntax: 'if (dq.length && dq[0] <= i - k) dq.shift(); // O(N) over loop or use head ptr\nwhile (dq.length && nums[i] >= nums[dq[dq.length - 1]]) dq.pop();',
        keyRules: [
          'Store **indices** in the Sliding Window Max Deque so you can check expiration `dq[head] <= i - k` cleanly',
          'Track explicit `size` alongside `head` in fixed Ring Buffers so empty (`size === 0`) and full (`size === cap`) never collide cleanly!',
          'Wrap circular indices via `(idx + 1) % cap` (`(head - 1 + cap) % cap` when moving left)'
        ],
        commonMistakes: [
          'Using `head === tail` without a `size` counter in a fixed Ring Buffer (unable to tell empty vs full!)',
          'Forgetting to evict expired `dq[0] <= i - k` BEFORE reading the current window max'
        ],
        terminology: [
          { term: 'Ring Buffer', definition: 'Fixed-size circular array wrapping writes/reads via modulo arithmetic (`% capacity`).' },
          { term: 'Monotonic Deque', definition: 'Double-ended queue keeping candidate maxima strictly descending from front to back.' }
        ],
        code: `function maxSlidingWindow(nums, k) {
  const dq = [], out = [];
  let head = 0;
  for (let i = 0; i < nums.length; i++) {
    if (head < dq.length && dq[head] <= i - k) head++;
    while (dq.length > head && nums[i] >= nums[dq[dq.length - 1]]) dq.pop();
    dq.push(i);
    if (i >= k - 1) out.push(nums[dq[head]]);
  }
  return out;
}
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3).join(','));`,
        expectedOutput: `3,3,5,5,6,7`,
        lineByLine: [
          { line: 'if (head < dq.length && dq[head] <= i - k) head++;', explanation: 'Evicts expired left-edge index in strict `O(1)`.' },
          { line: 'while (dq.length > head && nums[i] >= nums[dq[dq.length - 1]]) dq.pop();', explanation: 'Drops smaller earlier values that can never outlive newer `nums[i]`.' }
        ],
        exercise: {
          title: 'Fixed-Capacity Circular Ring Buffer',
          question: 'Create a size-3 Circular Queue, enqueue `1, 2, 3`, test enqueue `4` returns `false`, dequeue `1`, enqueue `4` returns `true`, and log `dequeue()` twice (`"2 3"`).',
          requirements: ['Fixed array capacity `3` wrapping via `(idx) % 3`'],
          starterCode: `class RingQueue {\n  constructor(cap) { this.buf = new Array(cap); this.cap = cap; this.head = 0; this.size = 0; }\n  enq(v) { /* check size === cap */ }\n  deq() { /* advance head modulo cap */ }\n}\nconst r = new RingQueue(3); console.log(r.enq(1), r.enq(2), r.enq(3), r.enq(4), r.deq(), r.enq(4), r.deq(), r.deq());`,
          hint: 'Tail index = `(this.head + this.size) % this.cap`. On dequeue, `this.head = (this.head + 1) % this.cap; this.size--;`.',
          testCases: [{ input: '', expectedOutput: 'true true true false 1 true 2 3' }],
          solutionCode: `class RingQueue {\n  constructor(cap) { this.buf = new Array(cap); this.cap = cap; this.head = 0; this.size = 0; }\n  enq(v) { if (this.size === this.cap) return false; this.buf[(this.head + this.size) % this.cap] = v; this.size++; return true; }\n  deq() { if (this.size === 0) return null; const v = this.buf[this.head]; this.head = (this.head + 1) % this.cap; this.size--; return v; }\n}\nconst r = new RingQueue(3); console.log(r.enq(1), r.enq(2), r.enq(3), r.enq(4), r.deq(), r.enq(4), r.deq(), r.deq());`,
          solutionExplanation: 'Wraps cleanly across fixed capacity `3` in `O(1)` time with zero allocations.'
        },
        mcqs: [
          { q: 'Why does **Monotonic Deque** achieve **`O(N)`** on Sliding Window Maximum (`k`), beating a Max-Heap (`O(N log K)`)?', opts: ['Pre-sorts array', 'Each element enters the deque ONCE and exits AT MOST ONCE (front or back), doing `O(1)` amortized work!', 'Skips negative numbers', 'Uses recursion'], ans: 1, exp: 'Every element leaves either expired at the front or popped as dominated from the back.' },
          { q: 'Why does Sliding Window Max drop values from the BACK whenever `nums[i] >= nums[back]`?', opts: ['Saves 1 byte', 'An older value that is SMALLER/EQUAL to `nums[i]` expires SOONER and can NEVER be the max while `nums[i]` stays in the window!', 'Heap requires it', 'Avoids `NaN`'], ans: 1, exp: '`nums[i]` dominates both in value AND remaining window lifespan.' },
          { q: 'Cleanest way a Ring Buffer of capacity `K` distinguishes **completely empty** from **completely full** cleanly?', opts: ['Ignore `head`', 'Track explicit **`size` counter** (`0` vs `K`) alongside `head`!', 'Zero out array', 'Compare strings'], ans: 1, exp: 'Tracking `size` avoids wasting a sentinel slot.' },
          { q: 'Formula moving `head` backward by 1 slot cleanly in a circular array of length `cap` (`pushFront`)?', opts: ['`head - 1 % cap` (`-1` bug in JS/C++!)', '**`(head - 1 + cap) % cap`**!', '`cap - head`', '`head / 2`'], ans: 1, exp: 'Adding `+ cap` avoids negative modulo remainders!' },
          { q: 'Where is a Circular Queue / Ring Buffer strongly preferred over a Linked List Queue?', opts: ['Dynamic unknown size', '**Low-level embedded/telemetry systems avoiding heap allocations & improving CPU cache locality**', 'Tree sorting', 'Hashing'], ans: 1, exp: 'Fixed contiguous buffer eliminates malloc/GC churn.' }
        ]
      },
      {
        id: 'dsa-linked-list',
        title: 'Singly Linked List, Dummy Head & Fast/Slow Pointers',
        chapterTitle: 'Chapter 3: Linear Structures & Caching',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Node pointer wiring (`val`, `next`)', 'Sentinel dummy head node', 'Iterative 3-pointer reverse', 'Floyd Tortoise & Hare cycle / midpoint'],
        shortSummary: 'Manipulate pointer chains cleanly using Sentinel Dummy nodes, 3-pointer in-place reversal, and Floyd’s Fast/Slow pointer technique.',
        whyImportant: 'Linked List bugs almost always come from losing `next` before rewiring pointers or crashing on `head === null` edge cases.',
        realWorldUse: 'LRU Cache eviction chains, kernel task runqueues, and memory-allocator free lists.',
        explanation: [
          'A **Dummy Sentinel (`const dummy = { next: head }`)** eliminates separate `if (deletingHead)` edge cases across inserts, merges, and deletions — simply return `dummy.next`!',
          '**In-place Reverse**: keep `prev = null, cur = head`; on each step save `next = cur.next`, point `cur.next = prev`, advance `prev = cur`, `cur = next`. **Fast/Slow Pointers** (`slow = 1 step, fast = 2 steps`) locate middle nodes in 1 pass and prove cycles (`slow === fast`!).'
        ],
        howItWorks: 'Dry run reverse `1 -> 2 -> 3`: `1 -> null` (`prev=1, cur=2`), `2 -> 1 -> null` (`prev=2, cur=3`), `3 -> 2 -> 1 -> null` -> return `prev`.',
        syntax: 'const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt;',
        keyRules: [
          'ALWAYS save `const nxt = cur.next` BEFORE overwriting `cur.next = prev`!',
          'Guard Fast/Slow loops strictly with `while (fast && fast.next)` so `fast.next.next` never crashes on odd/1-node lists',
          'Start cycles/deletions cleanly with a `dummy` node pointing to `head`'
        ],
        commonMistakes: [
          'Overwriting `cur.next = prev` before saving `cur.next` (losing the rest of the list!)',
          'Checking only `while (fast)` instead of `while (fast && fast.next)` and throwing NullPointer on `fast.next.next`'
        ],
        terminology: [
          { term: 'Dummy Sentinel', definition: 'Placeholder node preceding `head` so head mutations follow exact same logic as middle nodes.' },
          { term: 'Floyd Cycle Detection', definition: 'Fast (`2x`) and Slow (`1x`) pointers guaranteed to collide inside any cycle in `O(N)` time & `O(1)` space.' }
        ],
        code: `function buildList(arr) {
  let head = null;
  for (let i = arr.length - 1; i >= 0; i--) head = { val: arr[i], next: head };
  return head;
}
function reverseList(head) {
  let prev = null, cur = head;
  while (cur) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }
  return prev;
}
let p = reverseList(buildList([1, 2, 3, 4])), out = [];
while (p) { out.push(p.val); p = p.next; }
console.log(out.join('->'));`,
        expectedOutput: `4->3->2->1`,
        lineByLine: [
          { line: 'const nxt = cur.next; cur.next = prev;', explanation: 'Saves remainder of list before flipping arrow backward.' },
          { line: 'prev = cur; cur = nxt;', explanation: 'Steps both pointers forward in strict `O(1)` space.' }
        ],
        exercise: {
          title: 'Find Middle Node & Detect Cycle via Fast/Slow',
          question: 'Use `slow`/`fast` pointers to return the middle value of `10->20->30->40->50` (`30`) and `10->20->30->40` (`30`, second middle).',
          requirements: ['Single pass `while (fast && fast.next)` (`O(1)` extra space)'],
          starterCode: `function middleVal(head) {\n  // return slow.val when fast reaches end\n}\nconst n5 = {val:10,next:{val:20,next:{val:30,next:{val:40,next:{val:50,next:null}}}}};\nconst n4 = {val:10,next:{val:20,next:{val:30,next:{val:40,next:null}}}};\nconsole.log(middleVal(n5), middleVal(n4));`,
          hint: 'Advance `slow = slow.next; fast = fast.next.next;` while `fast && fast.next`.',
          testCases: [{ input: '', expectedOutput: '30 30' }],
          solutionCode: `function middleVal(head) {\n  let s = head, f = head;\n  while (f && f.next) { s = s.next; f = f.next.next; }\n  return s.val;\n}\nconst n5 = {val:10,next:{val:20,next:{val:30,next:{val:40,next:{val:50,next:null}}}}};\nconst n4 = {val:10,next:{val:20,next:{val:30,next:{val:40,next:null}}}};\nconsole.log(middleVal(n5), middleVal(n4));`,
          solutionExplanation: 'Finds exact midpoint in half a single pass without first counting nodes.'
        },
        mcqs: [
          { q: 'Why does **`const nxt = cur.next`** ALWAYS have to run BEFORE `cur.next = prev` when reversing?', opts: ['Syntax error otherwise', 'Overwriting `cur.next` first severs your ONLY pointer reference to the unreversed tail!', 'Faster GC', 'Fixes cycles'], ans: 1, exp: 'Keep `nxt` anchored before reassigning `cur.next`.' },
          { q: 'Condition preventing NullPointer crashes in `slow = slow.next; fast = fast.next.next;`?', opts: ['`while (slow)`', '**`while (fast && fast.next)`**', '`while (fast.next.next)`', '`while (true)`'], ans: 1, exp: 'Both `fast` and `fast.next` must exist before dereferencing `fast.next.next`.' },
          { q: 'Space complexity of Floyd’s Tortoise & Hare cycle detector vs storing visited nodes in a `Set`?', opts: ['Both `O(N)`', '**Floyd `O(1)`**, Set `O(N)`', 'Floyd `O(log N)`', 'Both `O(1)`'], ans: 1, exp: 'Two pointer variables use strictly constant space.' },
          { q: 'How does adding a `dummy = { next: head }` node simplify deleting the N-th node from the end?', opts: ['Avoids counting', 'If deleting node `head` itself (`N == length`), `dummy.next = dummy.next.next` updates the head uniformly with zero special `if` branch!', 'Runs in `O(1)`', 'Prevents leaks'], ans: 1, exp: 'Returning `dummy.next` handles empty/1-node/head-removal edge cases automatically.' },
          { q: 'Why is accessing `list[5000]` **`O(N)`** in a Linked List vs **`O(1)`** in an Array?', opts: ['Arrays compress ints', 'Nodes sit at scattered heap addresses connected only by `.next` pointers, forcing linear traversal from `head`!', 'Linked lists lack RAM', 'Arrays store indices'], ans: 1, exp: 'No contiguous base+offset address arithmetic exists.' }
        ]
      },
      {
        id: 'dsa-doubly-circular-list',
        title: 'Doubly Linked List & Circular Linked List',
        chapterTitle: 'Chapter 3: Linear Structures & Caching',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Bidirectional prev/next links', 'O(1) node removal given direct ref', 'Sentinel head & tail boundaries', 'Circular ring round-robin'],
        shortSummary: 'Delete or promote any known node in strict `O(1)` using Doubly Linked pointers (`prev` + `next`) cleanly bounded by head/tail sentinels.',
        whyImportant: 'Singly Linked Lists CANNOT delete a node `n` in `O(1)` cleanly without `prev`; Doubly Linked Lists power LRU Cache, browsers, and OS schedulers.',
        realWorldUse: 'LRU Cache recency list, browser Back/Forward history, and OS round-robin task rings.',
        explanation: [
          'Every **Doubly Linked** node holds `{ key, val, prev, next }`. Keeping permanent dummy **`head` and `tail` sentinel nodes** ensures `head.next` and `tail.prev` are NEVER `null`, letting `remove(node)` unlink in 2 clean lines (`node.prev.next = node.next; node.next.prev = node.prev;`)!',
          'A **Circular Linked List** points `tail.next = head`, ideal for cyclic round-robin turn cycling without restarting at `head`.'
        ],
        howItWorks: 'Unlinking `node` cleanly requires ZERO `if (node === head)` or `if (node === tail)` checks when bounded by dummy `head` and `tail` sentinels!',
        syntax: 'remove(n) { n.prev.next = n.next; n.next.prev = n.prev; }',
        keyRules: [
          'Wire BOTH `head.next = tail` and `tail.prev = head` right in the constructor',
          'Update `node.prev` AND `node.next` pointers atomically (`4` pointer assignments on insert)',
          'Guard circular loops carefully (`do ... while (cur !== head)`) or `limit` so traversal stops cleanly instead of looping infinitely!'
        ],
        commonMistakes: [
          'Forgetting `node.next.prev = node.prev` (creating asymmetric forward-vs-backward corruption!)',
          'Writing `while (cur)` over a Circular Linked List and hanging forever!'
        ],
        terminology: [
          { term: 'Double Sentinel (Head & Tail)', definition: 'Dummy boundary nodes eliminating all `null` checks on insertFront/removeLast.' },
          { term: 'Circular Ring', definition: 'Linked list whose tail points back to head for round-robin rotation.' }
        ],
        code: `class DLL {
  constructor() {
    this.head = { prev: null, next: null };
    this.tail = { prev: this.head, next: null };
    this.head.next = this.tail;
  }
  pushFront(val) {
    const n = { val, prev: this.head, next: this.head.next };
    this.head.next.prev = n;
    this.head.next = n;
    return n;
  }
  remove(n) { n.prev.next = n.next; n.next.prev = n.prev; }
}
const list = new DLL();
const a = list.pushFront('A'), b = list.pushFront('B');
list.remove(a);
console.log('Front:', list.head.next.val, 'Last:', list.tail.prev.val);`,
        expectedOutput: `Front: B Last: B`,
        lineByLine: [
          { line: 'this.head.next.prev = n; this.head.next = n;', explanation: 'Inserts right after dummy `head` safely with zero `null` edge checks.' },
          { line: 'n.prev.next = n.next; n.next.prev = n.prev;', explanation: 'Unlinks known node reference `a` in strict `O(1)`!' }
        ],
        exercise: {
          title: 'Circular List Round-Robin Simulation',
          question: 'Build a circular ring `[1, 2, 3]`, walk `5` steps (`1->2->3->1->2`), and log `"Step5: 2"`.',
          requirements: ['Link `tail.next = head` and step cleanly'],
          starterCode: `function roundRobin5() {\n  // build 1->2->3->(back to 1) and advance 4 steps past start\n}\nconsole.log('Step5:', roundRobin5());`,
          hint: 'Nodes `n1->n2->n3->n1`: start at `cur = n1`, step `4` times `cur = cur.next`.',
          testCases: [{ input: '', expectedOutput: 'Step5: 2' }],
          solutionCode: `function roundRobin5() {\n  const n1 = { v: 1 }, n2 = { v: 2 }, n3 = { v: 3 };\n  n1.next = n2; n2.next = n3; n3.next = n1;\n  let cur = n1;\n  for (let i = 1; i < 5; i++) cur = cur.next;\n  return cur.v;\n}\nconsole.log('Step5:', roundRobin5());`,
          solutionExplanation: 'Wraps seamlessly around `3 -> 1` cleanly without needing modulo arrays.'
        },
        mcqs: [
          { q: 'Why can a **Doubly Linked List** delete a known middle node pointer `n` in **`O(1)`**, whereas a Singly Linked List needs `O(N)` (unless hacking `.val` copy)?', opts: ['Smaller object size', 'Doubly Linked node holds **`n.prev` directly**, avoiding a scan from `head` to discover the predecessor!', 'Faster CPU clocks', 'Uses `Set`'], ans: 1, exp: 'Direct `prev` access enables `O(1)` unlinking.' },
          { q: 'Why construct BOTH dummy **`head` AND dummy `tail`** sentinels in a Doubly Linked List?', opts: ['Visual neatness', 'Guarantees `n.prev` and `n.next` are NEVER `null`, removing ALL empty/single-element `if` branches!', 'Prevents JS GC', 'Doubles lookup speed'], ans: 1, exp: 'Standard cleanest implementation for LRU Cache & deque.' },
          { q: 'Pointer bug when writing `while (cur !== null)` on a **Circular Linked List**?', opts: ['Skips head', 'Infinite loop — a circular ring has NO `null` terminator (`stop at cur === head`)!', 'Deletes tail', 'Sorts elements'], ans: 1, exp: 'Stop on returning to the starting pointer reference!' },
          { q: 'Extra memory cost per node of Doubly Linked vs Singly Linked Lists?', opts: ['Zero', 'One extra **`prev` pointer reference** per node (plus `2` link updates per insert/delete)', '10x RAM', 'Requires capacity upfront'], ans: 1, exp: 'Tiny pointer overhead for bidirectional `O(1)` flexibility.' },
          { q: 'Where do **Circular Linked Lists** shine natively?', opts: ['Binary search (`O(log N)`)', '**OS round-robin scheduling, cyclic turn queues, and ring iterators**', 'Regex engines', 'Hash buckets'], ans: 1, exp: 'Tail naturally advances straight back to Head.' }
        ]
      },
      {
        id: 'dsa-lru-cache',
        title: 'LRU Cache (Hash Map + Doubly Linked List in O(1))',
        chapterTitle: 'Chapter 3: Linear Structures & Caching',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['O(1) get + O(1) put capacity cap', 'Map (key -> Node) + DLL recency order', 'Move-to-front promote on hit', 'Evict tail.prev on capacity overflow'],
        shortSummary: 'Combine a Hash Map (`O(1)` lookup by key) with a Doubly Linked List (`O(1)` reorder & eviction) to build a true `O(1)` LRU Cache.',
        whyImportant: 'LRU Cache is one of the highest-frequency coding & system-design interview problems in software engineering.',
        realWorldUse: 'CPU/OS page caches, CDN hot-object caches, Redis `allkeys-lru` eviction, and memoization caches.',
        explanation: [
          'A standalone Hash Map knows **where** a key is in `O(1)` but NOT **when** it was last touched; a standalone Doubly Linked List tracks **recency order** in `O(1)` but searches linearly (`O(N)`).',
          'Wiring **Hash Map `key -> DLL Node`** achieves **BOTH `get(key)` and `put(key, val)` in strict `O(1)`**: on hit, unlink node + insert at `head` (`MRU`); on full `put`, delete **`tail.prev`** (`LRU`) from BOTH the DLL and the Hash Map (`map.delete(lruNode.key)`)!'
        ],
        howItWorks: 'CRITICAL: each DLL node MUST store **`node.key`** alongside `node.val` so you know which key to delete from `map` when evicting `tail.prev`!',
        syntax: 'map.get(k) -> unlink(node); insertFront(node); return node.val;\n// On overflow: const lru = tail.prev; unlink(lru); map.delete(lru.key);',
        keyRules: [
          'Store **`key` inside every DLL node** so `evict()` deletes cleanly from BOTH the list AND the Map in `O(1)`',
          'Updating an ALREADY-EXISTING key (`put(k, newVal)`) must promote it to MRU WITHOUT increasing size or triggering wrong eviction!',
          'Guard `capacity <= 0` safely before inserting'
        ],
        commonMistakes: [
          'Forgetting `map.delete(lruNode.key)` when evicting from the DLL (memory leak + wrong `.size`!)',
          'Forgetting that `get(k)` also promotes `k` to Most Recently Used (refreshing recency!)'
        ],
        terminology: [
          { term: 'MRU vs LRU', definition: 'Most Recently Used (`head.next`) vs Least Recently Used (`tail.prev`) eviction candidate.' },
          { term: 'Node Key Backpointer', definition: 'Storing `key` inside the linked list node enabling O(1) Hash Map key cleanup during tail eviction.' }
        ],
        code: `class LRUCache {
  constructor(cap) {
    this.cap = cap; this.map = new Map();
    this.head = { prev: null, next: null }; this.tail = { prev: this.head, next: null };
    this.head.next = this.tail;
  }
  _unlink(n) { n.prev.next = n.next; n.next.prev = n.prev; }
  _front(n) { n.next = this.head.next; n.prev = this.head; this.head.next.prev = n; this.head.next = n; }
  get(k) {
    if (!this.map.has(k)) return -1;
    const n = this.map.get(k); this._unlink(n); this._front(n);
    return n.val;
  }
  put(k, val) {
    if (this.map.has(k)) { const n = this.map.get(k); n.val = val; this._unlink(n); this._front(n); return; }
    if (this.map.size === this.cap) { const lru = this.tail.prev; this._unlink(lru); this.map.delete(lru.key); }
    const node = { key: k, val, prev: null, next: null }; this._front(node); this.map.set(k, node);
  }
}
const lru = new LRUCache(2);
lru.put(1, 10); lru.put(2, 20); lru.get(1); lru.put(3, 30);
console.log(lru.get(2), lru.get(1), lru.get(3));`,
        expectedOutput: `-1 10 30`,
        lineByLine: [
          { line: 'lru.get(1);', explanation: 'Refreshes key `1` to MRU so key `2` becomes the LRU victim!' },
          { line: 'lru.put(3, 30);', explanation: 'Evicts `tail.prev` (`2`) from BOTH DLL and `map`, leaving keys `1` and `3` (`get(2) = -1`).' }
        ],
        exercise: {
          title: 'LRU Hit-Refresh Eviction Check',
          question: 'Simulate capacity-2 cache operations: `put(1,1), put(2,2), put(1,9), put(3,3)` and log `get(1) + "," + get(2)` (`"9,-1"`).',
          requirements: ['Updating existing key `put(1, 9)` refreshes recency to MRU so `2` evicts instead of `1`'],
          starterCode: `function runLruTrace() {\n  // return get(1) + "," + get(2) with cap=2\n}\nconsole.log(runLruTrace());`,
          hint: 'JS `Map` preserves insertion order too, or reuse `LRUCache` DLL+Map cleanly (`delete` then `set` on `Map` promotes to newest!).',
          testCases: [{ input: '', expectedOutput: '9,-1' }],
          solutionCode: `function runLruTrace() {\n  const cap = 2, m = new Map();\n  const put = (k, v) => { if (m.has(k)) m.delete(k); else if (m.size === cap) m.delete(m.keys().next().value); m.set(k, v); };\n  const get = (k) => { if (!m.has(k)) return -1; const v = m.get(k); m.delete(k); m.set(k, v); return v; };\n  put(1, 1); put(2, 2); put(1, 9); put(3, 3);\n  return get(1) + ',' + get(2);\n}\nconsole.log(runLruTrace());`,
          solutionExplanation: 'Note JS `Map` natively maintains insertion order (and DLL+Map teaches the universal C++/Java/Go architecture!).'
        },
        mcqs: [
          { q: 'Exact two underlying structures paired in **Java/C++/Go** to implement an `O(1)` LRU Cache?', opts: ['Array + Stack', '**Hash Map (`key -> Node`) + Doubly Linked List (`head <-> tail`)**', 'Min-Heap + Trie', 'Queue + Binary Search'], ans: 1, exp: 'Map locates nodes in `O(1)`; DLL moves/evicts in `O(1)`.' },
          { q: 'Why MUST each DLL node inside `LRUCache` store **`node.key`** in addition to `node.val`?', opts: ['No reason', 'When capacity overflows and you unlink `tail.prev`, you need `lru.key` to run **`map.delete(lru.key)`** in `O(1)`!', 'For sorting', 'For hashing `val`'], ans: 1, exp: 'Without `key`, you could not find the victim inside the Hash Map!' },
          { q: 'If `cap = 2` receives `put(1, 10)`, `put(2, 20)`, `get(1)`, `put(3, 30)`, which key gets evicted?', opts: ['Key `1`', '**Key `2`** (because `get(1)` refreshed `1` to MRU!)', 'Key `3`', 'None'], ans: 1, exp: '`get()` counts as "Used" and moves the item to the front.' },
          { q: 'Why does a **Singly Linked List** fail to reach true `O(1)` `get(key)` promotion in LRU Cache?', opts: ['No head pointer', 'Unlinking node `N` to move it to the front requires locating `N.prev` (`O(N)` walk)!', 'Breaks `Map`', 'Limited to 100 nodes'], ans: 1, exp: 'Doubly Linked `prev` pointers make arbitrary node removal `O(1)`.' },
          { q: 'Bug if `put(existingKey, newValue)` forgets to unlink and promote `existingKey` to the front?', opts: ['Wrong size', '`existingKey` stays near `tail.prev` and gets falsely evicted even though it was just updated!', 'Crashes CPU', 'Duplicates key'], ans: 1, exp: 'Both reads (`get`) AND overwrites (`put`) refresh recency.' }
        ]
      }
    ]
  }
];
