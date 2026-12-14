import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'ds-m1-memory-linear',
    title: 'Module 1: Abstract Data Types, Memory Layouts & Amortized Arrays',
    description: 'Master Abstract Data Types (ADTs) vs physical representations, cache locality (AoS vs SoA), amortized dynamic array doubling, and circular linked rings.',
    topics: [
      {
        id: 'ds-adt-memory',
        title: 'Abstract Data Types vs Physical Memory Layout (RAM & Cache Lines)',
        chapterTitle: 'Chapter 1: Memory & ADTs',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['ADT contract vs implementation', 'Static array vs Heap nodes', '64-byte L1 cache lines', 'AoS vs SoA performance'],
        shortSummary: 'Distinguish what operations an ADT promises from how concrete memory layouts dictate CPU cache speed.',
        whyImportant: 'Two `O(N)` traversals can differ by 15x in real runtime depending on pointer chasing vs contiguous cache lines.',
        realWorldUse: 'Game-engine ECS Entity systems (`SoA`), columnar databases, and high-frequency runtime containers.',
        explanation: [
          'An **ADT** (Stack, Queue, Map) defines operations & invariants; a **Data Structure** chooses arrays vs linked pointers in RAM.',
          'Modern CPUs fetch RAM in **64-byte cache lines**: contiguous arrays stream sequentially, while scattered heap pointers trigger L1/L3 cache misses.'
        ],
        howItWorks: 'Array-of-Structs (`AoS`) interleaves `{x,y,z,hp}` per object; Struct-of-Arrays (`SoA`) packs `xs[]`, `ys[]` contiguously when looping only over coordinates.',
        syntax: 'const xs = new Float64Array(n); // contiguous typed SoA buffer',
        keyRules: ['Separate ADT interface from backing storage choices', 'Favor contiguous buffers on hot numeric loops', 'Reserve linked nodes for O(1) arbitrary splices'],
        commonMistakes: ['Judging structure speed solely by Big O without weighing CPU cache misses', 'Storing huge cold fields inside hot Struct arrays'],
        terminology: [
          { term: 'ADT', definition: 'Behavioral contract of allowed operations separated from underlying RAM implementation.' },
          { term: 'AoS vs SoA', definition: 'Array of Structs vs Struct of Arrays memory packing affecting CPU vector & cache prefetching.' }
        ],
        code: `const soaX = [10, 20, 30, 40];
let total = 0;
for (let i = 0; i < soaX.length; i++) total += soaX[i];
console.log('Contiguous Sum:', total);`,
        expectedOutput: `Contiguous Sum: 100`,
        lineByLine: [{ line: 'for (let i = 0; i < soaX.length; i++) total += soaX[i];', explanation: 'Sequential scan fits cleanly inside contiguous cache lines.' }],
        exercise: {
          title: 'Compute TypedArray Element Byte Stride',
          question: 'Compute total bytes consumed by `Int32Array(128)` (`4` bytes each) plus `Float64Array(64)` (`8` bytes each).',
          requirements: ['Use `.byteLength` directly cleanly'],
          starterCode: `const a = new Int32Array(128), b = new Float64Array(64);\n// log a.byteLength + b.byteLength`,
          hint: 'Read `a.byteLength + b.byteLength`.',
          testCases: [{ input: '', expectedOutput: '1024' }],
          solutionCode: `const a = new Int32Array(128), b = new Float64Array(64);\nconsole.log(a.byteLength + b.byteLength);`,
          solutionExplanation: '`128 * 4 + 64 * 8 = 512 + 512 = 1024` contiguous raw bytes.'
        },
        mcqs: [
          { q: 'Why does sequential summing of a `Float64Array(10^6)` run dramatically faster than summing a 1M-node Linked List?', opts: ['Smaller numbers', '64-byte **CPU cache-line prefetching** hits contiguous memory sequentially vs pointer-chasing RAM stalls!', 'JS skips validation', 'Lists divide by 2'], ans: 1, exp: 'Pointer dereferencing stalls CPU pipelines waiting on RAM fetches.' },
          { q: 'What is the **Struct of Arrays (`SoA`)** advantage when physics ticks update ONLY `x, y` positions out of a 12-field entity?', opts: ['More readable OOP classes', 'Packs `x[]` and `y[]` densely together without loading cold fields (`name`, `bio`) into L1 cache lines!', 'Zero pointers', 'Dynamic resizing free'], ans: 1, exp: 'Maximizes useful bytes loaded per 64-byte cache fetch.' },
          { q: 'Core difference between an **ADT** (Priority Queue) and a **Data Structure** (Binary Heap)?', opts: ['Same thing', 'ADT defines WHAT operations exist (`insert`, `extractMin`); Data Structure defines HOW memory stores & balances them!', 'ADT uses GPU', 'Heap is unsorted'], ans: 1, exp: 'One ADT (Queue) can have multiple backing structures (Ring Buffer, Linked List, Two Stacks).' },
          { q: 'Approximate byte width of a standard modern x86/ARM CPU **L1 cache line**?', opts: ['4 bytes', '**64 bytes**', '4 KB', '1 MB'], ans: 1, exp: 'Reading 1 byte pulls its entire aligned 64-byte neighbor line into L1.' },
          { q: 'Why can object-heavy arrays in managed languages suffer extra pointer indirection (`Array<Point>`)?', opts: ['JS lacks ints', 'Array elements store heap references pointing to scattered `Point` allocations unless packed in TypedArrays/value structs!', 'Numbers stay negative', 'Fixed to 10 items'], ans: 1, exp: 'TypedArrays (`Int32Array`, `Float64Array`) remove reference hops completely.' }
        ]
      },
      {
        id: 'ds-arrays-amortized',
        title: 'Dynamic Arrays & Amortized Doubling Accounting Proof',
        chapterTitle: 'Chapter 1: Memory & ADTs',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Geometric 2x resize factor', 'Aggregate & potential credit analysis', 'Shrink hysteresis (shrink at 1/4 full!)', 'Reserve / ensureCapacity'],
        shortSummary: 'Prove mathematically why geometric capacity doubling gives `O(1)` amortized append and why shrinking must wait until 25% occupancy.',
        whyImportant: 'Shrinking a vector right at 50% capacity causes O(N) thrashing if push/pop alternates around the boundary!',
        realWorldUse: 'C++ `std::vector`, Rust `Vec<T>`, Java `ArrayList`, and dynamic buffers.',
        explanation: [
          'Doubling capacity (`1 -> 2 -> 4 -> ... -> N`) copies `1 + 2 + 4 + ... + N/2 < N` older items across `N` insertions -> average copy cost `< 1` per push (**Amortized `O(1)`**).',
          'For dynamic shrinking, NEVER halve at `size === cap / 2`! Wait until **`size <= cap / 4`** before halving `cap`, preventing immediate push/pop thrashing at the `cap / 2` border!'
        ],
        howItWorks: 'Credit method: every push pays 3 credits — 1 to store itself, 1 saved for its next copy, 1 saved for a sibling half-buffer partner.',
        syntax: 'if (size === cap) grow(cap * 2);\nif (size > 0 && size <= cap / 4) shrink(cap / 2);',
        keyRules: [
          'Use multiplicative growth (`2x` or `1.5x`), NEVER fixed constant `+K` increments (`O(N^2)` builds!)',
          'Halve capacity strictly at **`25%` (`size <= cap / 4`)** hysteresis threshold, never `50%`',
          'Pre-reserve `new Array(expectedN)` when final size is known upfront to avoid intermediate allocations'
        ],
        commonMistakes: [
          'Growing capacity by `+100` slots (`O(N^2)` total copies)',
          'Shrinking at `size === cap / 2` causing oscillation resize storms on alternating `push/pop`'
        ],
        terminology: [
          { term: 'Thrashing Hysteresis', definition: 'Waiting until 25% full before halving capacity so boundary `push`/`pop` ops stay `O(1)`.' },
          { term: 'Potential Method', definition: 'Amortized cost proof tracking stored credit (`Phi`) proportional to excess buffer fullness.' }
        ],
        code: `function traceGrowth(n) {
  let cap = 1, copies = 0, resizes = 0;
  for (let i = 0; i < n; i++) {
    if (i === cap) { copies += i; cap *= 2; resizes++; }
  }
  return { cap, copies, resizes };
}
console.log(JSON.stringify(traceGrowth(33)));`,
        expectedOutput: `{"cap":64,"copies":63,"resizes":6}`,
        lineByLine: [{ line: 'if (i === cap) { copies += i; cap *= 2; resizes++; }', explanation: 'Even after 33 pushes, only 6 resizes occurred with `63 < 2*33` total element copies!' }],
        exercise: {
          title: 'Safe Hysteresis Dynamic Shrink Trigger',
          question: 'Given `size = 16, cap = 64`, log `"SHRINK"` if `size <= cap / 4`, else `"KEEP"`.',
          requirements: ['Enforce `<= cap / 4` threshold avoiding 50% thrashing'],
          starterCode: `const size = 16, cap = 64;\n// log SHRINK or KEEP`,
          hint: 'Check `size <= cap / 4`.',
          testCases: [{ input: '', expectedOutput: 'SHRINK' }],
          solutionCode: `const size = 16, cap = 64;\nconsole.log(size <= cap / 4 ? 'SHRINK' : 'KEEP');`,
          solutionExplanation: '25% fullness cleanly triggers safe halving to `cap = 32` (now 50% full!).'
        },
        mcqs: [
          { q: 'Why does shrinking a dynamic array right at **`50%` (`size === cap / 2`)** create an `O(N^2)` worst-case trap?', opts: ['Too much RAM', 'Alternating `push`, `pop`, `push`, `pop` right at `cap / 2` triggers an **`O(N)` resize copy on EVERY single operation**!', 'Loses data', 'Integer underflow'], ans: 1, exp: 'Wait until `<= 25%` full (`cap / 4`) before halving to `cap / 2`.' },
          { q: 'Total element copy operations executed while pushing `1,025` items from `cap = 1` via `2x` doubling?', opts: ['~500,000', '**`1,023` (`1+2+4+...+512` — strictly `< N`)**', '`1,048,576`', '`10,250`'], ans: 1, exp: 'Geometric sum stays under `2N` cleanly.' },
          { q: 'Why do C++ `FBVector` / Java `ArrayList` often grow by **`1.5x`** instead of `2.0x`?', opts: ['Simpler math', '`1.5x` allows freed earlier memory chunks eventually to be reused cleanly by later reallocations (`1 + r + r^2 >= r^3`)!', 'Avoids integers', 'Doubles throughput'], ans: 1, exp: 'Golden-ratio `< 1.618x` reduces heap fragmentation over long runs.' },
          { q: 'Amortized cost of `N` `append()` calls on an arithmetic `+64` fixed-increment buffer?', opts: ['`O(N)`', '**`O(N^2)`**', '`O(N log N)`', '`O(1)`'], ans: 1, exp: 'Requires multiplicative geometric growth for `O(1)` amortized.' },
          { q: 'When does dynamic array doubling STILL fail real-time latency SLAs (`< 1ms` p99 guarantees)?', opts: ['Never', 'The single resize frame where `cap = 10M` copies into `20M` temporarily pauses that call for milliseconds — fixed via **incremental background migration** or chunked arrays (deque)!', 'Only at tiny size', 'On floats'], ans: 1, exp: 'Amortized fast != worst-case constant single-call latency!' }
        ]
      },
      {
        id: 'ds-linked-ring',
        title: 'Skip Lists, Intrusive Lists & Circular Linked Rings',
        chapterTitle: 'Chapter 1: Memory & ADTs',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Multi-level Skip Lists (Redis ZSET!)', 'Intrusive Linux kernel lists', 'Circular tail-only pointer queues', 'Sentinel rings'],
        shortSummary: 'Explore advanced linked structures: probabilistic `O(log N)` Skip Lists (used by Redis ZSET), Linux intrusive nodes, and single-pointer circular queues.',
        whyImportant: 'Skip Lists rival balanced RB/AVL trees in `O(log N)` search speed with drastically simpler concurrency and zero complex rotations.',
        realWorldUse: 'Redis Sorted Sets (`ZSET`), LevelDB/RocksDB MemTables, and Linux `struct list_head` kernel queues.',
        explanation: [
          'A **Skip List** layers sorted express-lane forward pointers probabilistically (`coin flip p = 0.5 / 0.25`): search walks top express lanes descending cleanly in **`O(log N)` expected time** without balancing rotations!',
          'A **Single-Tail Circular Queue** holds ONLY a `tail` pointer (since `tail.next` IS `head`!), supporting BOTH `enqueue(x)` and `dequeue()` cleanly in `O(1)` with just one reference!'
        ],
        howItWorks: 'In an Intrusive List (`struct list_head`), the node struct sits *inside* your payload rather than wrapping payload pointers inside generic wrapper heap allocations.',
        syntax: '// Single-pointer circular queue:\n// head = tail.next; dequeue -> tail.next = head.next;',
        keyRules: ['Keep Skip List coin-flip levels capped (`MAX_LEVEL ~ 32`)', 'Track tail pointer cleanly in circular ring queues (`head = tail.next`)', 'Avoid recursive walks on millions of Skip List / Linked nodes'],
        commonMistakes: ['Attempting index arithmetic on Skip List without storing node `span` widths (needed for `ZRANK`)', 'Breaking `tail.next = newNode` circle link when removing last element (`tail.next === tail`)'],
        terminology: [
          { term: 'Skip List', definition: 'Layered probabilistic sorted linked list giving `O(log N)` search/insert without tree rotations.' },
          { term: 'Intrusive Linked List', definition: 'Embedding `prev/next` links directly inside domain structs to eliminate wrapper allocations.' }
        ],
        code: `// Tail-only single-pointer circular queue
let tail = null;
function enq(v) {
  const n = { v, next: null };
  if (!tail) { n.next = n; tail = n; }
  else { n.next = tail.next; tail.next = n; tail = n; }
}
function deq() {
  if (!tail) return null;
  const h = tail.next;
  if (h === tail) tail = null; else tail.next = h.next;
  return h.v;
}
enq('A'); enq('B'); enq('C');
console.log(deq(), deq(), deq());`,
        expectedOutput: `A B C`,
        lineByLine: [{ line: 'const h = tail.next; if (h === tail) tail = null; else tail.next = h.next;', explanation: 'Single `tail` pointer locates `head = tail.next` directly in `O(1)`!' }],
        exercise: {
          title: 'Simulate Probabilistic Skip List Level Distribution',
          question: 'Count deterministic coin flips `[0,1,1,0]` advancing Express Level `while (flips[idx++] === 1)` starting at level `1` -> log `"Level: 1"`.',
          requirements: ['Stop advancing cleanly on first `0` tail flip'],
          starterCode: `const flips = [0, 1, 1, 0];\n// start lvl=1, advance while next flip === 1`,
          hint: 'Wait `[0,...]` stops immediately at `lvl = 1`! Check index 0 is `0`, so loop runs `0` increments.',
          testCases: [{ input: '', expectedOutput: 'Level: 1' }],
          solutionCode: `const flips = [0, 1, 1, 0];\nlet lvl = 1, i = 0;\nwhile (i < flips.length && flips[i++] === 1) lvl++;\nconsole.log('Level:', lvl);`,
          solutionExplanation: 'Geometric coin flips promote ~50% of nodes to level 2, 25% to level 3, keeping average height `O(log N)`.'
        },
        mcqs: [
          { q: 'Real-world systems pairing **Skip Lists** directly over Red-Black Trees (`O(log N)`)?', opts: ['SQLite B-Tree', '**Redis Sorted Sets (`ZSET`) and RocksDB/LevelDB MemTables**', 'QuickSort', 'Hash Tables'], ans: 1, exp: 'Simple lock-free / range-scan friendly layout without tree rotation rebalancing.' },
          { q: 'Why does holding ONLY **`tail`** suffice for BOTH `enqueue` and `dequeue` on a Circular Linked Queue?', opts: ['Requires 2 traversals', '**`tail.next` IS ALWAYS `head` in `O(1)`!**', 'Tail is sorted', 'No `null` pointers needed for loops'], ans: 1, exp: 'Saves storing and maintaining a separate `head` reference.' },
          { q: 'Expected search/insert time complexity of a Skip List (`p = 0.25` or `0.5`)?', opts: ['`O(N)`', '**`O(log N)` expected** (`O(N)` theoretical worst-case on extreme cosmic RNG)', '`O(1)`', '`O(N log N)`'], ans: 1, exp: 'Probability of `O(N)` degeneration across 32 levels is astronomically negligible.' },
          { q: 'How does Linux kernel’s **Intrusive List (`list_head`)** save heap allocations & improve cache hits?', opts: ['Uses `JSON`', 'Embeds `{prev, next}` inside existing struct memory instead of allocating separate wrapper list nodes!', 'Disables paging', 'Uses Skip Lists'], ans: 1, exp: 'Also lets one struct participate simultaneously in multiple independent lists!' },
          { q: 'Extra per-forward-pointer field stored inside **Redis ZSET Skip Lists** so `ZRANK` / `ZRANGE` by index runs in `O(log N)`?', opts: ['`hash`', '**`span` (exact number of nodes skipped by each express arrow)**', '`ttl`', '`crc`'], ans: 1, exp: 'Summing traversed `span` counts computes exact rank in `O(log N)`!' }
        ]
      },
      {
        id: 'ds-xor-unrolled',
        title: 'Unrolled Linked Lists & Rope Data Structures',
        chapterTitle: 'Chapter 1: Memory & ADTs',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Block-packed cache nodes', 'Rope binary trees for giant text editors', 'Concat/Split O(log N)', 'VS Code / Zed piece tables intuition'],
        shortSummary: 'Store small arrays inside each linked node (Unrolled Lists) and power million-line text editors via tree-based **Ropes** and **Piece Tables**.',
        whyImportant: 'Inserting 1 character at index 0 of a 50 MB source file copies 50 MB in naive strings — Ropes/Piece Tables finish in `O(log N)`!',
        realWorldUse: 'VS Code (`TextModel` piece tree), rich-text editors, and B-Tree leaf linked blocks.',
        explanation: [
          'An **Unrolled Linked List** puts ~`64`-byte small arrays inside every node: slashing per-element pointer overhead and speeding sequential iteration dramatically via CPU cache hits.',
          'A **Rope** is a binary tree whose leaves hold small string chunks and internal nodes store `leftWeight` (total chars in left subtree), turning 50 MB mid-file edits/splits into **`O(log N)`** pointer splits!'
        ],
        howItWorks: 'Index lookup `charAt(k)` compares `k` against `node.leftWeight`: go left if `< weight`, else subtract `weight` and walk right.',
        syntax: 'if (k < node.weight) return charAt(node.left, k); return charAt(node.right, k - node.weight);',
        keyRules: ['Keep chunk leaf sizes balanced (~64–1024 chars) to avoid tiny-node pointer bloat', 'Rebalance Ropes or rebuild periodically after heavy fragmented edits', 'Modern editors like VS Code favor **Red-Black Piece Trees** over raw Ropes for undo snapshots'],
        commonMistakes: ['Storing raw strings of 10M characters inside mutable JS strings on every keypress (`O(N)` per keystroke!)', 'Forgetting to subtract `node.weight` when descending right in a Rope'],
        terminology: [
          { term: 'Rope Structure', definition: 'Binary tree storing string slices at leaves and left-subtree character counts at internal nodes.' },
          { term: 'Unrolled List', definition: 'Linked list whose nodes batch multiple elements in fixed local sub-arrays for cache locality.' }
        ],
        code: `const rope = {
  weight: 5,
  left: { str: 'CodeP' },
  right: { str: 'ulse!' }
};
function ropeCharAt(n, i) {
  if (n.str) return n.str[i];
  return i < n.weight ? ropeCharAt(n.left, i) : ropeCharAt(n.right, i - n.weight);
}
console.log(ropeCharAt(rope, 0) + ropeCharAt(rope, 5));`,
        expectedOutput: `Cu`,
        lineByLine: [{ line: 'i < n.weight ? ropeCharAt(n.left, i) : ropeCharAt(n.right, i - n.weight);', explanation: 'Subtracts left character count cleanly when stepping into right subtree (`5 - 5 = 0 -> "u"`).' }],
        exercise: {
          title: 'Compute Rope Total Length Along Right Spine',
          question: 'Walk right edges summing `.weight` + terminal `.str.length` on a 2-level Rope (`"Hi "` + `"Code"`) -> `7`.',
          requirements: ['Sum weights along right spine to leaf'],
          starterCode: `const r = { weight: 3, left: { str: 'Hi ' }, right: { str: 'Code' } };\n// compute total chars via right spine`,
          hint: 'Every internal node `weight` already sums ALL leaves in its `left` subtree, so walking right adds right branch!',
          testCases: [{ input: '', expectedOutput: '7' }],
          solutionCode: `const r = { weight: 3, left: { str: 'Hi ' }, right: { str: 'Code' } };\nlet len = 0, cur = r;\nwhile (!cur.str) { len += cur.weight; cur = cur.right; }\nconsole.log(len + cur.str.length);`,
          solutionExplanation: 'Computes full document length in `O(height)` without visiting left leaves.'
        },
        mcqs: [
          { q: 'Why do code editors like VS Code NEVER store a 20 MB log file as one flat JavaScript string mutated per keystroke?', opts: ['Max string length 1 MB', 'Each middle keystroke would copy **20 MB (`O(N)`)** causing typing lag — **Piece Trees / Ropes** run in `O(log N)`!', 'UTF-8 bans newlines', 'Stacks break'], ans: 1, exp: 'Tree/piece buffers keep typing sub-millisecond even on huge files.' },
          { q: 'Value stored inside `node.weight` of a Rope internal node?', opts: ['Total bytes of node', 'Total character count of its entire **left subtree**!', 'ASCII sum', 'Depth'], ans: 1, exp: 'Guides `O(log N)` index navigation cleanly.' },
          { q: 'Primary hardware benefit of an **Unrolled Linked List** (array of 8–16 items per node) over a single-item Linked List?', opts: ['Better random indexing `O(1)`', '**Much higher CPU cache utilization + fewer pointer bytes per item**', 'Lock-free writes', 'Sorted order'], ans: 1, exp: 'Amortizes pointer overhead and boosts sequential scan locality.' },
          { q: 'Time complexity to concatenate two balanced Ropes of lengths `M` and `N` (`concat(r1, r2)`)?', opts: ['`O(M + N)` copy', '**`O(1)`** (allocate 1 new root node with `weight = len(r1)`!) — `O(log N)` if rebalancing', '`O(N^2)`', '`O(M * N)`'], ans: 1, exp: 'Zero character buffer copying!' },
          { q: 'Extra bonus of **Piece Tables / Immutable Ropes** for text editors?', opts: ['Smaller font', 'Natural **O(1) Undo/Redo snapshots** sharing untouched tree nodes structurally!', 'Auto spelling', 'Built-in regex'], ans: 1, exp: 'Persistent trees preserve history cleanly with tiny memory deltas.' }
        ]
      }
    ]
  },
  {
    id: 'ds-m2-hash-probabilistic',
    title: 'Module 2: Hash Tables Internals & Probabilistic Structures',
    description: 'Deep-dive Open Addressing vs Chaining, Robin Hood hashing, SipHash DoS safety, Bloom Filters, Count-Min Sketch, and HyperLogLog.',
    topics: [
      {
        id: 'ds-hash-load',
        title: 'Hash Collisions: Chaining vs Open Addressing & Robin Hood Hashing',
        chapterTitle: 'Chapter 2: Hashing Internals',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Separate Chaining buckets', 'Linear Probing Open Addressing & Tombstones', 'Robin Hood variance reduction', 'Load factor & clustering'],
        shortSummary: 'Compare Linked Chaining vs Linear Probing Open Addressing, Tombstone deletions, and why Robin Hood hashing caps worst-case probe lengths.',
        whyImportant: 'Python `dict`, Rust `HashMap` (`SwissTable`), and Java `HashMap` represent dramatically different collision engineering choices.',
        realWorldUse: 'High-speed compiler symbol tables, in-memory key-value stores, and runtime language maps.',
        explanation: [
          '**Separate Chaining** hangs linked lists (or small trees once bucket length `>= 8` in Java 8+) off each slot — handles higher load factors (`0.75–1.0`) and simple deletes.',
          '**Open Addressing (Linear Probing)** packs ALL entries inside ONE flat array (`cache-friendly!` — no pointer allocations!), requiring **Tombstone (`DELETED`)** markers on `delete` so searches do NOT terminate early across freed gaps!'
        ],
        howItWorks: 'Robin Hood Hashing steals slots from "rich" (short-probe) keys whenever an arriving "poor" (far-from-home) key collides, cutting tail lookup latency drastically.',
        syntax: 'slot = (hash + step) % cap; // linear probing across contiguous flat array',
        keyRules: [
          'Place **Tombstones (`DELETED`)** on Open Addressing deletion so lookups skip deleted slots until finding empty `NULL`',
          'Keep Open Addressing load factors lower (`<= 0.5–0.7`) to prevent Primary Clustering slowdowns',
          'Rehash with randomized secret seed (`SipHash`) to block Hash-Flooding DoS attacks'
        ],
        commonMistakes: [
          'Setting a deleted Linear Probing slot straight back to `null` (breaks lookups for downstream colliding keys!)',
          'Forgetting rehash cleanup when Tombstones pile up and degrade lookups cleanly'
        ],
        terminology: [
          { term: 'Tombstone Marker', definition: 'Deleted-slot sentinel in Open Addressing telling lookups "keep probing past me" while allowing future inserts to overwrite.' },
          { term: 'Primary Clustering', definition: 'Contiguous runs of occupied slots growing longer in Linear Probing as load factor climbs.' }
        ],
        code: `const cap = 7, table = new Array(cap).fill(null);
function insertLP(k) {
  let idx = k % cap;
  while (table[idx] !== null) idx = (idx + 1) % cap;
  table[idx] = k;
}
[10, 17, 24].forEach(insertLP); // all hash to slot 3!
console.log('Slots:', table.map((v) => v ?? '_').join(' '));`,
        expectedOutput: `Slots: _ _ _ 10 17 24 _`,
        lineByLine: [{ line: 'while (table[idx] !== null) idx = (idx + 1) % cap;', explanation: 'Keys `10, 17, 24` all collide at `k % 7 = 3`, probing linearly into contiguous slots `3, 4, 5`!' }],
        exercise: {
          title: 'Tombstone-Safe Linear Probing Lookup',
          question: 'Search for `24` inside `table = [null, null, null, "DEL", 17, 24, null]` (`cap = 7`), safely stepping past `"DEL"` -> log `5`.',
          requirements: ['Stop ONLY at `null` (empty), NEVER stop at `"DEL"` tombstone!'],
          starterCode: `const t = [null, null, null, 'DEL', 17, 24, null];\nfunction findLP(k) { /* return slot index or -1 */ }\nconsole.log(findLP(24));`,
          hint: 'Loop `for (let s = 0; s < 7; s++) { const i = (k + s) % 7; if (t[i] === null) return -1; if (t[i] === k) return i; }`.',
          testCases: [{ input: '', expectedOutput: '5' }],
          solutionCode: `const t = [null, null, null, 'DEL', 17, 24, null];\nfunction findLP(k) {\n  for (let s = 0; s < 7; s++) {\n    const i = (k + s) % 7;\n    if (t[i] === null) return -1;\n    if (t[i] === k) return i;\n  }\n  return -1;\n}\nconsole.log(findLP(24));`,
          solutionExplanation: 'Skips tombstone at index `3` cleanly to locate `24` at index `5`.'
        },
        mcqs: [
          { q: 'Silent data-loss bug if Linear Probing deletes slot `3` (`10`) by resetting `table[3] = null`?', opts: ['Memory leak', 'Future searches for `24` (`hash = 3`, stored at `5`) see `null` at slot `3`, stop early, and falsely report **"Not Found"**!', 'Slows inserts', 'Reverses array'], ans: 1, exp: 'Use a **`DELETED` Tombstone** sentinel instead of `null`!' },
          { q: 'Why do high-performance hash tables (`SwissTable` in Rust/Go, Python `dict`) use **Open Addressing** over Linked Chaining?', opts: ['Simpler deletes', 'Contiguous flat array probing hits **CPU L1 cache lines** with zero per-node heap pointer allocations!', 'Allows load factor 5.0', 'No hash function needed'], ans: 1, exp: 'Cache efficiency beats linked pointers cleanly under `~0.7–0.875` load factors.' },
          { q: 'Why does Java `HashMap` convert a bucket’s linked list into a **Red-Black Tree** once bucket length reaches `8`?', opts: ['Saves RAM', 'Guarantees **`O(log N)` worst-case** instead of `O(N)` under heavy hash collisions / Hash-DoS attacks!', 'Enables sorting', 'Prevents resizing'], ans: 1, exp: 'Mitigates catastrophic collision chains cleanly.' },
          { q: 'How does **Robin Hood Hashing** cut worst-case probe tail latency?', opts: ['Uses 2 arrays', 'If a newly inserted key has traveled farther from its home bucket than the current occupant, it **evicts/swaps** with the occupant, leveling variance across keys!', 'Deletes old keys', 'Skips modulo'], ans: 1, exp: 'Equalizes probe distances and lets unsuccessful lookups abort once `probeDist > occupantDist`!' },
          { q: 'Security reason Rust/Python seed `SipHash` randomly per process?', opts: ['Compression', 'Prevents attackers from precomputing millions of colliding HTTP keys (**Hash-DoS** freezing server CPU at `O(N^2)`)!', 'UTF-8 decoding', 'Smaller buckets'], ans: 1, exp: 'Per-process secret hash seeds defeat deterministic collision attacks.' }
        ]
      },
      {
        id: 'ds-bloom-filter',
        title: 'Bloom Filters: Probabilistic Set Membership in Bits',
        chapterTitle: 'Chapter 2: Hashing Internals',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Bit array + k independent hash functions', 'Zero False Negatives vs bounded False Positives', 'Why Bloom Filters forbid deletion (Counting Bloom)', 'RocksDB / Chrome Safe Browsing usage'],
        shortSummary: 'Test if an item is "definitely NOT present" or "probably present" across a billion keys using only ~10 bits per item.',
        whyImportant: 'Databases (RocksDB, Cassandra, PostgreSQL) check Bloom Filters in RAM before making costly SSTable disk seeks for absent keys!',
        realWorldUse: 'Username availability pre-checks, RocksDB/LevelDB read avoidance, and Chrome malicious URL filters.',
        explanation: [
          'A **Bloom Filter** allocates `m` bits initialized to `0` and applies `k` hash functions. On `add(x)`, set `bits[h1(x)] = 1, ..., bits[hk(x)] = 1`.',
          'On `mightContain(x)`: if **ANY bit is `0`**, `x` is **100% GUARANTEED ABSENT** (`0` False Negatives!). If all `k` bits are `1`, `x` is *probably* present (~1% false positive rate at `10 bits/item, k=7`!). Note standard Bloom Filters **CANNOT delete** because clearing a bit might wipe shared collisions!'
        ],
        howItWorks: 'Optimal hash count `k ~ (m / n) * ln(2)`. At `1%` false-positive target, you only spend `~9.6 bits per element` regardless of element string size!',
        syntax: '// Guaranteed absent if ANY bit is 0;\n// Cannot remove(x) unless using Counting Bloom Filter counters!',
        keyRules: [
          'NEVER trust `mightContain(x) === true` without confirming against ground truth DB/disk — false positives happen!',
          '`mightContain(x) === false` guarantees **100% definite absence**',
          'Use a **Counting Bloom Filter** (or Cuckoo Filter) if item deletions are needed'
        ],
        commonMistakes: [
          'Clearing bits to `0` to "delete" a key from a standard Bloom Filter (silently introduces False Negatives for other keys!)',
          'Undersizing bit array `m` causing saturated all-`1` arrays with ~100% false positives'
        ],
        terminology: [
          { term: 'False Positive vs Negative', definition: 'Bloom Filters never produce False Negatives (`missed member`), only bounded False Positives (`absent flagged maybe`).' },
          { term: 'Counting Bloom Filter', definition: 'Replaces single bits with 4-bit counters allowing safe decrements on deletion at 4x space.' }
        ],
        code: `const m = 64, bits = new Uint8Array(m);
const h1 = (s) => s.split('').reduce((a, c) => (a * 31 + c.charCodeAt(0)) % m, 0);
const h2 = (s) => s.split('').reduce((a, c) => (a * 17 + c.charCodeAt(0) + 3) % m, 0);
function add(s) { bits[h1(s)] = 1; bits[h2(s)] = 1; }
function mightContain(s) { return bits[h1(s)] === 1 && bits[h2(s)] === 1; }
add('sql'); add('rust');
console.log('sql:', mightContain('sql'), 'ruby:', mightContain('ruby'));`,
        expectedOutput: `sql: true ruby: false`,
        lineByLine: [{ line: 'return bits[h1(s)] === 1 && bits[h2(s)] === 1;', explanation: 'Checks all `k=2` bit positions cleanly — any `0` proves definite absence.' }],
        exercise: {
          title: 'Compute Saturated Bloom Bit Load',
          question: 'Insert `3` keys setting positions `[1,4]`, `[4,9]`, `[2,9]` in a 10-bit filter and report active `1`-bit ratio `"4/10"`.',
          requirements: ['Set unique union bit positions cleanly'],
          starterCode: `const b = new Uint8Array(10);\n// set [1,4], [4,9], [2,9]`,
          hint: 'Mark indices `1, 2, 4, 9` -> `4` set bits out of `10`.',
          testCases: [{ input: '', expectedOutput: '4/10' }],
          solutionCode: `const b = new Uint8Array(10);\nfor (const i of [1, 4, 4, 9, 2, 9]) b[i] = 1;\nconsole.log(b.reduce((s, x) => s + x, 0) + '/' + b.length);`,
          solutionExplanation: 'Shared collisions (`4`, `9`) show why clearing bits directly breaks membership for remaining keys.'
        },
        mcqs: [
          { q: 'True mathematical guarantee whenever a standard **Bloom Filter** returns `false` for `mightContain("k")`?', opts: ['99% absent', '**100% DEFINITELY ABSENT (`0` False Negatives!)**', 'Probably deleted', 'Need DB verify'], ans: 1, exp: 'If `k` had ever been added, all of its hash bits would still equal `1`.' },
          { q: 'Why does standard Bloom Filter **forbid** removing/deleting a key by flipping its `k` bits back to `0`?', opts: ['Too slow', 'Other inserted keys might share those same bit positions — clearing them corrupts unrelated items with **False Negatives**!', 'JS arrays immutable', 'Breaks hashes'], ans: 1, exp: 'Use **Counting Bloom Filters** or **Cuckoo Filters** when deletions are needed.' },
          { q: 'Why do storage engines (**RocksDB / Cassandra**) attach a Bloom Filter in RAM to every disk SSTable file?', opts: ['Encrypts rows', 'Skips slow random disk reads completely whenever the queried key does NOT exist in that SSTable!', 'Replaces B-Trees', 'Compresses values'], ans: 1, exp: 'Eliminates wasted disk I/O across immutable levels.' },
          { q: 'What happens if you cram 10,000,000 items into a tiny 100 KB Bloom Filter?', opts: ['Crash', 'Nearly all bits turn `1`, raising **False Positive Rate toward ~100%** (useless)!', 'Faster queries', 'False Negatives appear'], ans: 1, exp: 'Keep fill ratio around ~50% (~9.6 bits/element for `1%` error).' },
          { q: 'Approximate RAM size of a `1%` false-positive Bloom Filter tracking **10,000,000** 64-byte URL strings (~640 MB raw)?', opts: ['~640 MB', '**~12 MB** (~9.6 bits per item, regardless of string length!)', '100 KB', '2 GB'], ans: 1, exp: 'Space depends only on count `N` and error rate `p`, never element byte size!' }
        ]
      },
      {
        id: 'ds-consistent-hashing',
        title: 'Consistent Hashing & Virtual Nodes Ring',
        chapterTitle: 'Chapter 2: Hashing Internals',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Modulo hash(key) % N reshuffle flaw', '0..2^32 Hash Ring & clockwise walk', 'Virtual Nodes smoothing hot shards', 'Rebalancing only O(K/N) keys'],
        shortSummary: 'Distribute keys across dynamic servers on a circular Hash Ring with **Virtual Nodes** so adding/removing a node moves only `~1/N` keys.',
        whyImportant: 'Naive `hash(key) % N` invalidates ~90% of cache keys whenever `N` grows from `9 -> 10` servers, triggering stampedes.',
        realWorldUse: 'DynamoDB partitions, Cassandra token rings, Memcached clusters, and CDN edge routing.',
        explanation: [
          'Map BOTH servers and keys onto `[0 .. 2^32 - 1]`. Each key routes **clockwise** to the first server token `>= hash(key)` (wrapping past `2^32 - 1` back to smallest server token via Binary Search!).',
          'Adding **100–200 Virtual Nodes (`"nodeA#0".."nodeA#199"`)** per physical machine eliminates skewed slices when node count is small and distributes load evenly when one node leaves!'
        ],
        howItWorks: 'Removing 1 out of `N` nodes forces ONLY keys previously assigned between `(prevNode..deadNode]` to migrate cleanly to `deadNode`’s immediate clockwise neighbor.',
        syntax: '// Clockwise Binary Search (lower_bound) over sorted virtual node ring tokens',
        keyRules: ['Place **Virtual Nodes** per server so key variance drops cleanly below `<5%`', 'Maintain sorted token array for `O(log V)` clockwise lookup via Binary Search', 'Wait-free node additions move only `~K / N` total keys'],
        commonMistakes: ['Using raw `hash(k) % serverCount` in elastic auto-scaling caches (massive cache invalidation storm on every scale event!)', 'Using only 1 token per server across 3 servers (skewed 70/20/10 partitions!)'],
        terminology: [
          { term: 'Consistent Hashing Ring', definition: 'Circular `[0..2^32)` hash space mapping keys clockwise to nearest token.' },
          { term: 'Virtual Nodes (vnodes)', definition: 'Multiple hashed tokens per physical server preventing skewed arcs and spreading failover load.' }
        ],
        code: `const ring = [{ tok: 10, node: 'A' }, { tok: 45, node: 'B' }, { tok: 80, node: 'C' }];
function route(keyTok) {
  for (const r of ring) if (r.tok >= keyTok) return r.node;
  return ring[0].node; // wrap clockwise past 80 -> 10
}
console.log([5, 30, 75, 95].map(route).join(','));`,
        expectedOutput: `A,B,C,A`,
        lineByLine: [{ line: 'return ring[0].node;', explanation: 'Tokens `> 80` (`95`) wrap cleanly around the ring back to node `A` (`10`)!' }],
        exercise: {
          title: 'Binary Search Clockwise Ring Lookup',
          question: 'Binary search sorted tokens `[12, 34, 58, 90]` for key tokens `[5, 40, 95]` -> `"12,58,12"`.',
          requirements: ['Use `O(log N)` lower-bound binary search with wraparound to `tokens[0]`'],
          starterCode: `const toks = [12, 34, 58, 90];\nfunction nextToken(k) { /* binary search >= k or wrap */ }\nconsole.log([5, 40, 95].map(nextToken).join(','));`,
          hint: 'Find first `tok >= k`; if none (`l === toks.length`), return `toks[0]`.',
          testCases: [{ input: '', expectedOutput: '12,58,12' }],
          solutionCode: `const toks = [12, 34, 58, 90];\nfunction nextToken(k) {\n  let l = 0, r = toks.length;\n  while (l < r) { const m = (l + r) >> 1; if (toks[m] < k) l = m + 1; else r = m; }\n  return l < toks.length ? toks[l] : toks[0];\n}\nconsole.log([5, 40, 95].map(nextToken).join(','));`,
          solutionExplanation: 'Locates clockwise node in `O(log V)` across virtual node rings cleanly.'
        },
        mcqs: [
          { q: 'Why does changing cluster size from `4 -> 5` servers using naive `hash(key) % N` cause a cache catastrophe?', opts: ['Breaks TLS', '**~80% (`(N-1)/N`) of ALL cached keys change modulo slot simultaneously**, flooding the origin DB!', 'Deletes disk', 'Stops DNS'], ans: 1, exp: 'Consistent hashing moves only ~`1/N` (`~20%`) of keys!' },
          { q: 'Exact role of **Virtual Nodes** (e.g. 150 tokens per server) on a Consistent Hash Ring?', opts: ['Increases network hops', 'Smooths random arc skewness across few servers AND spreads failover traffic evenly across ALL survivors when one server dies!', 'Replaces keys', 'Compresses RAM'], ans: 1, exp: 'Without vnodes, 1 dead machine dumps 100% of its traffic onto a single unlucky neighbor!' },
          { q: 'What happens to a key whose hash token `990` exceeds the largest node token `850` on the ring?', opts: ['Throws 404', '**Wraps clockwise past max back to the SMALLEST token on the ring**!', 'Goes to node `850`', 'Drops key'], ans: 1, exp: 'Circular ring wraps modulo `2^32` back to `tokens[0]`.' },
          { q: 'Optimal lookup complexity for finding the clockwise server among `V` sorted virtual tokens?', opts: ['`O(V)` linear scan', '**`O(log V)` lower-bound Binary Search**', '`O(V^2)`', '`O(2^V)`'], ans: 1, exp: 'Or `O(1)` via Jump Consistent Hash when nodes are sequential!' },
          { q: 'Fraction of `K` keys migrating when adding 1 new server (`N -> N+1`) under balanced Consistent Hashing?', opts: ['~90%', '**`~K / (N + 1)`**', '100%', '0%'], ans: 1, exp: 'Minimal disruption enables live cache resizing cleanly.' }
        ]
      },
      {
        id: 'ds-count-min-hll',
        title: 'Streaming Sketches: Count-Min Sketch & HyperLogLog',
        chapterTitle: 'Chapter 2: Hashing Internals',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['Fixed-RAM Heavy Hitter frequencies', 'Point estimate via min(rows)', 'Zero under-estimation guarantee', 'HyperLogLog cardinality registers'],
        shortSummary: 'Estimate Heavy-Hitter item frequencies (**Count-Min Sketch**) and unique visitor counts (**HyperLogLog**) across terabytes of stream events in kilobytes of RAM.',
        whyImportant: 'Tracking exact counts per URL across 1 billion daily requests in a `Map` overflows RAM — sketches stay fixed-size!',
        realWorldUse: 'Network DDoS heavy-hitter IP detectors, analytics unique counts (`PFCOUNT`), and CDN hot-key detection.',
        explanation: [
          'A **Count-Min Sketch** maintains `d` independent hash rows of width `w`. `add(x)` increments `table[row][hash_row(x)]++` across all `d` rows; `estimate(x)` returns **`Math.min` across all `d` rows**!',
          'Because collisions can ONLY add extra positive counts (never subtract!), **`estimate(x) >= trueCount(x)`** ALWAYS holds cleanly (`min` picks the least-polluted bucket!).'
        ],
        howItWorks: 'HyperLogLog watches the longest run of leading zeroes in `hash(x)`: seeing `00001...` (4 leading zeros) implies roughly `2^5 = 32` distinct items seen, averaged across registers to cut variance.',
        syntax: 'est = Math.min(...rows.map((r, i) => r[hash(i, key)]));',
        keyRules: ['Return **`Math.min`** across Count-Min rows (NOT max or average — collisions strictly inflate counts!)', 'Increase width `w` to reduce error bound; increase rows `d` to boost confidence probability', 'Use HyperLogLog for unique count (`distinct`), Count-Min Sketch for per-key frequency (`count`)'],
        commonMistakes: [
          'Averaging Count-Min rows instead of taking `Math.min` (allowing 1 noisy collision row to skew the estimate up!)',
          'Trying to query exact distinct ID lists back out of HyperLogLog'
        ],
        terminology: [
          { term: 'Count-Min Sketch', definition: '`d x w` frequency matrix taking minimum across independent hash rows to bound overestimation.' },
          { term: 'Heavy Hitter', definition: 'Stream key exceeding fraction `theta` of total traffic detected cleanly via sketches.' }
        ],
        code: `const w = 8, rows = [new Uint32Array(w), new Uint32Array(w)];
const h0 = (k) => k % w, h1 = (k) => (Math.floor(k / 4) * 3 + 1) % w;
const add = (k) => { rows[0][h0(k)]++; rows[1][h1(k)]++; };
const query = (k) => Math.min(rows[0][h0(k)], rows[1][h1(k)]);
add(4); add(4); add(12); // note 4 and 12 collide in h0 (4%8===12%8===4) yet diverge in h1!
console.log('est(4):', query(4), 'est(12):', query(12));`,
        expectedOutput: `est(4): 2 est(12): 1`,
        lineByLine: [{ line: 'Math.min(rows[0][h0(k)], rows[1][h1(k)]);', explanation: 'Notice `h0` collided (`3`!), yet `h1` stayed isolated -> `min(3, 1) = 1` recovers exact truth cleanly!' }],
        exercise: {
          title: 'HyperLogLog Leading-Zero Bucket Estimator',
          question: 'Find longest leading-zero count (among 8-bit values `[64, 16, 8]`: `8 = 00001000b` has 4 leading zeroes) -> `maxZeros = 4`, `2^(4+1) = 32`.',
          requirements: ['Use `Math.clz32(x) - 24` on 8-bit unsigned integers'],
          starterCode: `const hashes8 = [64, 16, 8];\n// compute max leading zeroes in 8-bit space and log 2 ** (maxZeros + 1)`,
          hint: 'In 8-bit space, `Math.clz32(8) - 24 = 28 - 24 = 4`.',
          testCases: [{ input: '', expectedOutput: '32' }],
          solutionCode: `const hashes8 = [64, 16, 8];\nlet mz = 0;\nfor (const v of hashes8) mz = Math.max(mz, Math.clz32(v) - 24);\nconsole.log(2 ** (mz + 1));`,
          solutionExplanation: 'Models single-register HyperLogLog rarity intuition (`1` in `2^k` probability).'
        },
        mcqs: [
          { q: 'Why does **Count-Min Sketch** take the **`MIN`** across its `d` hash rows instead of `MAX` or `AVERAGE`?', opts: ['Smaller ints', 'Collisions ONLY **inflate** counters (`>= truth`), so the **smallest** row value is ALWAYS closest to the true frequency!', 'Faster JS', 'Prevents overflow'], ans: 1, exp: 'One-sided error guarantee ensures zero underestimation!' },
          { q: 'True statement about **Count-Min Sketch** error direction (with strictly positive increments)?', opts: ['Never overestimates', '**Never underestimates (`estimate >= true_count` ALWAYS!)**', 'Symmetric error', 'Exact always'], ans: 1, exp: 'Buckets only increment.' },
          { q: 'Pick **HyperLogLog** vs **Count-Min Sketch**: tracking "unique active users today" vs "top-10 most-requested API keys"?', opts: ['HLL for both', '**HyperLogLog** for distinct cardinality; **Count-Min Sketch** for per-key event frequencies!', 'CMS for both', 'Bloom Filter for frequencies'], ans: 1, exp: 'Each streaming sketch optimizes a distinct aggregate question.' },
          { q: 'Can you store arbitrary 1 billion frequencies in a **Count-Min Sketch** using constant **< 1 MB RAM**?', opts: ['No, grows `O(N)`', '**Yes — `d x w` matrix size stays fixed regardless of distinct stream cardinality!**', 'Only if sorted', 'Requires SSD'], ans: 1, exp: 'Sublinear streaming memory.' },
          { q: 'Why do full **HyperLogLog** implementations split hashes into `16,384` buckets taking harmonic mean instead of just 1 global `maxZeros`?', opts: ['No reason', 'One lucky outlier hash (`00000000001...`) would spike 1-register estimate wildly — harmonic mean over 16k buckets caps error at **`~0.81%`**!', 'Simpler code', 'Avoids `clz32`'], ans: 1, exp: 'Harmonic averaging dampens outlier luck.' }
        ]
      }
    ]
  },
  {
    id: 'ds-m3-trees',
    title: 'Module 3: Heaps, Balanced Trees, B-Trees & Prefix Tries',
    description: 'Deep-dive Binary Trees vs B-Trees for SSDs, Heap invariants, Red-Black & AVL rotations, Tries, and Fenwick/Segment tree memory layouts.',
    topics: [
      {
        id: 'ds-trees-heaps',
        title: 'Tree Properties, Binary Heaps & D-ary Cache Heaps',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Full vs Complete vs Balanced binary trees', 'Implicit index math (2i+1)', '4-ary / d-ary Heap cache speedup', 'Bottom-up build O(N)'],
        shortSummary: 'Contrast structural tree classifications (`Full`, `Complete`, `Balanced`) and understand why 4-ary Heaps often beat Binary Heaps on modern CPUs.',
        whyImportant: 'Knowing exact structural invariants lets you map Complete trees into zero-pointer flat arrays (`Heaps`, `Fenwick`, `Segment Trees`).',
        realWorldUse: 'Priority queues, Dijkstra 4-ary heap speedups, and OS timer wheels.',
        explanation: [
          'A **Complete Binary Tree** fills every floor left-to-right cleanly, guaranteeing an exact bijection onto flat array indices with **zero pointer memory**!',
          'A **4-ary Heap (`4` children per parent)** cuts tree height by half (`log4 N` vs `log2 N`), fitting all 4 siblings neatly inside ONE 64-byte CPU cache line (`~30–50%` faster `push`/`pop` in practice!).'
        ],
        howItWorks: 'In a `d`-ary Heap: children of `i` sit at `d*i + 1 .. d*i + d`; parent of `c` sits at `Math.floor((c - 1) / d)`.',
        syntax: 'parent(c) = Math.floor((c - 1) / d); firstChild(i) = d * i + 1;',
        keyRules: ['Use Complete trees cleanly in array storage (`0` child pointers)', 'Consider `4`-ary Min-Heaps for hot numeric Dijkstra loops', 'Distinguish Complete (left-filled array) from Full (0 or 2 children per node)'],
        commonMistakes: ['Confusing Full Binary Tree (0 or 2 children, can be skewed deep!) with Complete Binary Tree', 'Using 1-based vs 0-based child formulas inconsistently'],
        terminology: [
          { term: 'Complete Binary Tree', definition: 'Every level full except possibly bottom, filled strictly left-to-right (array packable!).' },
          { term: 'D-ary Heap', definition: 'Generalization giving each parent `d` children to shorten height & match CPU cache lines.' }
        ],
        code: `// 4-ary heap parent & child math
const d = 4;
const parent = (c) => Math.floor((c - 1) / d);
const children = (i) => [4*i+1, 4*i+2, 4*i+3, 4*i+4];
console.log('Parent(10):', parent(10), 'Children(1):', children(1).join(','));`,
        expectedOutput: `Parent(10): 2 Children(1): 5,6,7,8`,
        lineByLine: [{ line: 'const parent = (c) => Math.floor((c - 1) / d);', explanation: 'Inverts `4*2 + 2 = 10` cleanly back to parent index `2`!' }],
        exercise: {
          title: 'Verify Array Min-Heap Invariant',
          question: 'Validate whether `[1, 3, 2, 7, 5, 4]` satisfies Min-Heap invariant (`h[p] <= h[i]` for `i = 1..n-1`) -> log `true`.',
          requirements: ['Single O(N) check verifying every child >= parent'],
          starterCode: `function isMinHeap(h) { /* check parent <= child */ }\nconsole.log(isMinHeap([1, 3, 2, 7, 5, 4]));`,
          hint: 'For `i = 1..h.length-1`, check `h[(i - 1) >> 1] <= h[i]`.',
          testCases: [{ input: '', expectedOutput: 'true' }],
          solutionCode: `function isMinHeap(h) {\n  for (let i = 1; i < h.length; i++) if (h[(i - 1) >> 1] > h[i]) return false;\n  return true;\n}\nconsole.log(isMinHeap([1, 3, 2, 7, 5, 4]));`,
          solutionExplanation: 'Checks parent-child invariant directly across contiguous flat heap buffer in `O(N)`.'
        },
        mcqs: [
          { q: 'Structural definition letting a **Binary Heap** pack cleanly into an array with ZERO child pointers?', opts: ['Full Tree', '**Complete Binary Tree** (all levels packed strictly left-to-right)', 'Sorted BST', 'Trie'], ans: 1, exp: 'Every node maps deterministically to `2i+1` and `2i+2` without gaps.' },
          { q: 'Why do **`4`-ary Min-Heaps** frequently outperform standard Binary (`2`-ary) Heaps in benchmarks?', opts: ['No comparisons needed', 'Halves tree height (`log4 N`) AND checks all 4 sibling keys inside ONE L1 CPU cache line!', 'Makes heaps sorted', 'Supports `O(1)` search'], ans: 1, exp: 'Cache-friendly sibling scanning beats pointer/depth chasing.' },
          { q: 'Exact node count range of a **Full** binary tree (every node has `0` or `2` children) vs **Complete** tree?', opts: ['Identical', 'Full can be arbitrarily skewed (`2h + 1` nodes); Complete strictly caps height at `floor(log2 N)`!', 'Complete is slower', 'Both must be symmetric'], ans: 1, exp: 'Always verify left-packed completeness for `O(log N)` guarantees.' },
          { q: 'Number of leaf nodes in a non-empty Binary Heap stored as an array of length `N = 10` (`indices 0..9`)?', opts: ['2', '**5** (`indices Math.floor(N/2)..N-1` = `5..9`)', '1', '8'], ans: 1, exp: 'Exactly `ceil(N / 2)` nodes sit at leaves doing `0` work in Floyd `buildHeap`!' },
          { q: 'In-order traversal of a valid **Min-Heap** produces a sorted array: True or False?', opts: ['True', '**False** — Heap enforces ONLY vertical `parent <= child`, never horizontal sibling order!', 'True only for powers of 2', 'True for odd sizes'], ans: 1, exp: 'Example: `[1, 10, 2]` is a valid Min-Heap whose In-Order walk reads `10, 1, 2`!' }
        ]
      },
      {
        id: 'ds-trie',
        title: 'Trie, Radix Tree (Patricia) & Aho-Corasick',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Trie pointer memory tradeoff', 'Radix / Compressed Path Tries', 'Aho-Corasick multi-pattern automaton', 'Route matching (Express/Fastify trees)'],
        shortSummary: 'Compress redundant single-child chains with **Radix Trees** and understand multi-pattern scanning with **Tries & Aho-Corasick**.',
        whyImportant: 'Naive character-per-node Tries waste huge RAM on long URL paths (`/api/v1/users`); HTTP routers use **Radix Trees** cleanly!',
        realWorldUse: 'Fastify/Gin/Go HTTP Radix routers, Git SHA prefix lookups, and virus/PII multi-keyword scanners.',
        explanation: [
          'A **Radix Tree (Compressed Trie / Patricia Tree)** merges chains of single-child nodes (`c -> o -> d -> e`) into ONE edge labeled `"code"`, slashing pointer allocations and pointer hops dramatically!',
          '**Aho-Corasick** adds failure links onto a Trie of `K` patterns so scanning an entire book detects ALL matching keywords simultaneously in **one `O(text + matches)` pass**!'
        ],
        howItWorks: 'HTTP Radix Router compresses `/users/:id/settings` into multi-character path segments (`"users/" -> ":id" -> "/settings"`), cutting depth from 20 hops to 3!',
        syntax: '// Compressed Radix Edge splits ONLY when diverging ("card", "cart" -> "car" + ("d"|"t"))',
        keyRules: ['Merge single-child chains into string edges for **Radix Trees**', 'Prefer Compressed Tries for long strings/URLs/IP prefixes', 'Use `Array(26)` strictly for dense fixed ASCII, `Map`/sorted small arrays otherwise'],
        commonMistakes: ['Allocating empty 256-slot arrays inside every Radix/Trie node across sparse keys', 'Splitting/merging Radix edge labels inaccurately when inserting a shared prefix (`"car"` after `"card"`)'],
        terminology: [
          { term: 'Radix / Compressed Trie', definition: 'Space-optimized Trie merging single-child edges into full string labels.' },
          { term: 'Aho-Corasick', definition: 'Trie augmented with KMP failure links scanning text for thousands of dictionary terms in one linear pass.' }
        ],
        code: `// Simple Radix split check on common prefix length
function splitPrefix(existing, incoming) {
  let k = 0;
  while (k < existing.length && k < incoming.length && existing[k] === incoming[k]) k++;
  return { shared: existing.slice(0, k), remA: existing.slice(k), remB: incoming.slice(k) };
}
console.log(JSON.stringify(splitPrefix('cardigan', 'cartoon')));`,
        expectedOutput: `{"shared":"car","remA":"digan","remB":"toon"}`,
        lineByLine: [{ line: 'while (k < existing.length && ...)', explanation: 'Splits existing Radix edge `"cardigan"` into parent `"car"` + branches `"digan"` / `"toon"`!' }],
        exercise: {
          title: 'Trie Node Counter Savings Check',
          question: 'Compare naive character nodes needed for `"abcdef"` (`6`) vs Radix compressed node (`1`) -> log `"6 vs 1"`.',
          requirements: ['Compute uncompressed vs single-edge compressed hop count cleanly'],
          starterCode: `const s = 'abcdef';\n// log naiveNodes + " vs " + radixNodes`,
          hint: 'Naive takes `s.length` single-char nodes; 1 single word without forks collapses to `1` Radix edge.',
          testCases: [{ input: '', expectedOutput: '6 vs 1' }],
          solutionCode: `const s = 'abcdef';\nconsole.log(s.length + ' vs 1');`,
          solutionExplanation: 'Path compression slashes node count and cache hops per non-branching suffix.'
        },
        mcqs: [
          { q: 'Memory & lookup improvement of a **Radix Tree (Compressed Trie)** over a standard character-by-character Trie?', opts: ['No change', 'Compresses single-child chains (`"c->o->d->e"`) into ONE edge (`"code"`), cutting node count & pointer hops massively!', 'Sorts strings faster', 'Replaces Hash Tables always'], ans: 1, exp: 'Go `httprouter`, `Fastify`, and Linux kernel IP tables rely on Radix Trees.' },
          { q: 'Best algorithm to detect **5,000 banned phrases** simultaneously inside a 10 MB document in one linear pass?', opts: ['Run 5,000 `regex` passes', '**Aho-Corasick** (`Trie + failure links` in `O(Text + Matches)`)!', 'Binary Search', 'Bubble Sort'], ans: 1, exp: 'Scans every document byte strictly once regardless of dictionary count!' },
          { q: 'What triggers splitting an existing compressed Radix edge `"apple"` during insertion of `"apply"`?', opts: ['Same length', 'First diverging index (`k = 4`: `"appl"` -> children `"e"` and `"y"`)!', 'Hash collision', 'Odd length'], ans: 1, exp: 'Node splits cleanly at longest common prefix.' },
          { q: 'Maximum child fanout of an IPv4 **Bitwise / 4-bit Radix Router** (`0..15` hex nibbles)?', opts: ['256', '**16** (just 8 hops max for any 32-bit IPv4 address!)', '100', '1'], ans: 1, exp: 'Fixed tiny tree height enables microsecond Longest-Prefix Match routing.' },
          { q: 'When does a plain `HashSet` beat a `Trie` easily?', opts: ['Prefix autocomplete', '**Exact whole-key lookups without prefix/sorted queries** (less pointer overhead per key!)', 'Longest common prefix', 'Wildcard `.a.b` search'], ans: 1, exp: 'Exact equality doesn’t need tree branching.' }
        ]
      },
      {
        id: 'ds-b-trees-internals',
        title: 'B-Trees & B+Trees: Disk-Block & SSD Balanced Trees',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['4KB / 16KB disk page alignment', 'High branching factor (100-500 keys/node)', 'B+Tree leaves linked for fast range scans', 'Node splits & merges'],
        shortSummary: 'Understand why databases use high-fanout **B+Trees** (`depth <= 4` for 100M rows!) instead of binary AVL/Red-Black trees.',
        whyImportant: 'An AVL tree of 100M keys takes ~27 pointer hops (27 SSD reads!); a B+Tree fits ~500 keys per 16 KB page, finishing in **<= 4 page hops**!',
        realWorldUse: 'PostgreSQL, InnoDB MySQL, SQLite indexes, and NTFS/APFS/ext4 directory trees.',
        explanation: [
          'SSD/NVMe drives read fixed **4 KB – 16 KB blocks** (`pages`). Packing ~200–500 sorted keys per B-Tree node keeps tree height tiny (**`log_B(N) <= 4`** even at 1 billion rows!).',
          'A **B+Tree** improves standard B-Trees by putting **ALL row values/pointers ONLY in leaf pages** and linking leaf pages sequentially into a **doubly-linked list** (`range BETWEEN` scans glide straight along leaves without bouncing back up internal nodes!).'
        ],
        howItWorks: 'Higher fanout in internal nodes (storing keys + child page IDs only, no row payloads!) boosts branch factor and keeps upper levels permanently pinned in RAM buffer pool.',
        syntax: '// Order M=500 B+Tree: Depth 3 holds ~500^3 = 125,000,000 keys!',
        keyRules: ['Pack internal B+Tree nodes strictly with routing keys (zero heavy row payloads) to maximize fanout', 'Keep B+Tree leaves doubly linked horizontally for fast `ORDER BY` / range scans', 'Always keep B+Tree root & upper 2 levels pinned in RAM cache'],
        commonMistakes: ['Inserting random UUIDv4 primary keys into clustered B+Trees (forces random leaf page splits & 50% page fill fragmentation!)', 'Confusing binary tree height `log2 N` with B+Tree height `log_B(N)`'],
        terminology: [
          { term: 'Branching Factor (Fanout)', definition: 'Number of child page pointers per internal B+Tree node (typically 100–500 per 16KB page).' },
          { term: 'Sequential Leaf Chain', definition: 'Horizontal doubly-linked pointers connecting sorted B+Tree leaf pages for O(1) next-page range scans.' }
        ],
        code: `function btreeHeight(keys, fanout) {
  let nodes = keys, h = 0;
  while (nodes > 1) { nodes = Math.ceil(nodes / fanout); h++; }
  return h;
}
console.log('AVL(10M) ~24 hops | B+Tree(10M, 256):', btreeHeight(10000000, 256), 'hops');`,
        expectedOutput: `AVL(10M) ~24 hops | B+Tree(10M, 256): 3 hops`,
        lineByLine: [{ line: 'nodes = Math.ceil(nodes / fanout); h++;', explanation: '`10,000,000` keys with fanout `256` drops height from ~24 down to just **3** levels!' }],
        exercise: {
          title: 'Compute Page Split Fill Factor',
          question: 'When a full 4-key leaf `[10, 20, 30, 40]` splits upon inserting `50`, split midpoint into left `[10, 20]` and right `[30, 40, 50]` logging `"L:10,20 R:30,40,50 Promoted:30"`.',
          requirements: ['Copy separator `30` up into parent internal routing node while keeping `30` in right B+Tree leaf!'],
          starterCode: `const full = [10, 20, 30, 40, 50];\n// split at mid = 2`,
          hint: 'In B+Tree leaf splits, middle key `30` stays inside right leaf AND copies upward into parent!',
          testCases: [{ input: '', expectedOutput: 'L:10,20 R:30,40,50 Promoted:30' }],
          solutionCode: `const full = [10, 20, 30, 40, 50], mid = 2;\nconsole.log('L:' + full.slice(0, mid).join(',') + ' R:' + full.slice(mid).join(',') + ' Promoted:' + full[mid]);`,
          solutionExplanation: 'Leaf splits copy (not move!) separator `30` up so ALL keys remain accessible in leaves.'
        },
        mcqs: [
          { q: 'Primary hardware reason **PostgreSQL / MySQL / SQLite** indexes use **B+Trees** instead of Red-Black Trees?', opts: ['Simpler code', 'Disk/SSD I/O reads 4KB–16KB **pages** — packing hundreds of keys per node shrinks depth from `~25` hops down to **`~3-4` hops**!', 'Red-Black doesn’t sort', 'Zero memory needed'], ans: 1, exp: 'Upper 2–3 levels fit entirely in RAM.' },
          { q: 'Structural improvement of **B+Tree** over classic B-Tree?', opts: ['No leaf nodes', 'Stores ALL row values/TIDs ONLY in **doubly-linked leaves**, maximizing internal fanout & accelerating range scans!', 'Allows unsorted leaves', 'Uses linear probing'], ans: 1, exp: '`WHERE created_at BETWEEN ...` scans leaves sequentially without climbing back up!' },
          { q: 'Why do random UUIDv4 keys hurt **InnoDB Clustered B+Tree** write throughput at scale?', opts: ['Too slow to generate', 'Random writes bounce across cold leaf pages causing **frequent page splits (~50% empty leaves)** and cache misses — use sequential UUIDv7 / BIGINT!', 'Cannot be indexed', 'Breaks `JOIN`'], ans: 1, exp: 'Append-friendly monotonically increasing keys pack leaves near ~100% cleanly.' },
          { q: 'During a **B+Tree leaf split**, why is the promoted separator key **COPIED** (kept in right leaf too) rather than popped out of leaves?', opts: ['Bug fix', 'Because B+Tree leaves MUST hold **100% of all keys** so leaf-chain range scans never miss a separator key!', 'Saves 4 bytes', 'Only in SQLite'], ans: 1, exp: 'Internal nodes hold strictly routing signposts!' },
          { q: 'Approximate maximum depth of a B+Tree (`fanout = 400`) indexing **100,000,000** rows?', opts: ['27', '**4 levels** (`400^3 = 64M`, `400^4 = 25.6B`)', '400', '12'], ans: 1, exp: 'And top levels sit permanently in RAM buffer pool (`0-1` SSD reads per lookup!).' }
        ]
      },
      {
        id: 'ds-lsm-sstables',
        title: 'LSM-Trees, MemTables & SSTables (Write-Optimized Storage)',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Random B-Tree page writes vs Append-only MemTable', 'WAL + Red-Black/SkipList MemTable', 'Immutable SSTable flush + Bloom Filter', 'Leveled vs Size-Tiered Compaction'],
        shortSummary: 'Learn how modern write-heavy databases (**RocksDB, Cassandra, Pebble**) turn random writes into sequential SSD appends via **LSM-Trees**.',
        whyImportant: 'B-Trees update random 16 KB pages in place (write amplification on write-heavy logs); LSM-Trees absorb millions of writes/sec sequentially!',
        realWorldUse: 'RocksDB (CockroachDB/TiKV), Cassandra, LevelDB, InfluxDB, and Pebble.',
        explanation: [
          'Incoming writes hit an append-only disk **WAL** + in-memory sorted **MemTable** (Skip List / RB-Tree) in nanoseconds! When full, MemTable flushes sequentially to disk as a sorted immutable **SSTable**.',
          'Deletes cannot mutate immutable SSTables — instead they write a special **`TOMBSTONE`** key purged later during background **Compaction** (K-way merge removing obsolete versions/tombstones!).'
        ],
        howItWorks: 'Point lookup checks: (1) Active MemTable -> (2) L0 SSTables (guarded by **Bloom Filters!**) -> (3) Binary Search sparse key index inside matching SSTable block.',
        syntax: '// Write: WAL append -> MemTable SkipList -> flush sorted SSTable\n// Delete: write TOMBSTONE -> reclaimed later in Compaction!',
        keyRules: [
          'Always attach **Bloom Filters** per SSTable so reads skip non-matching files cleanly',
          'Deletes write **Tombstones** (disk reclaims space only after Compaction reaches bottom level)',
          'Monitor Compaction I/O spikes and Read Amplification (checking multiple L0 SSTables)'
        ],
        commonMistakes: [
          'Expecting `DELETE` in an LSM store to shrink disk size immediately before Compaction',
          'Running massive un-compacted L0 overlaps degrading point-read latency ( mitigated by Bloom Filters + L0 stall backpressure)'
        ],
        terminology: [
          { term: 'MemTable', definition: 'In-memory sorted buffer (Skip List / RB-Tree) absorbing writes sequentially before flushing to an SSTable.' },
          { term: 'SSTable Compaction', definition: 'Background K-way Merge combining overlapping sorted SSTables while discarding overwritten keys and Tombstones.' }
        ],
        code: `// Simulated LSM read checking newest -> oldest layers + Tombstone
const mem = new Map([['k2', 'TOMBSTONE']]);
const sst0 = new Map([['k1', 'v1_new'], ['k2', 'v2_old']]);
const sst1 = new Map([['k1', 'v1_old'], ['k3', 'v3']]);
function getLSM(key) {
  for (const layer of [mem, sst0, sst1]) {
    if (layer.has(key)) return layer.get(key) === 'TOMBSTONE' ? null : layer.get(key);
  }
  return null;
}
console.log('k1:', getLSM('k1'), 'k2:', getLSM('k2'), 'k3:', getLSM('k3'));`,
        expectedOutput: `k1: v1_new k2: null k3: v3`,
        lineByLine: [{ line: 'if (layer.has(key)) return layer.get(key) === \'TOMBSTONE\' ? null : layer.get(key);', explanation: 'Stops immediately on newest layer (`MemTable -> L0 -> L1`), honoring Tombstones!' }],
        exercise: {
          title: 'Compact Two Overlapping Sorted SSTables',
          question: 'Merge newer `[["a","2"],["b","DEL"]]` and older `[["a","1"],["b","old"],["c","3"]]` stripping `"DEL"` -> `"a:2,c:3"`.',
          requirements: ['Keep newer value on key collision and drop `"DEL"` tombstones cleanly'],
          starterCode: `const newer = [['a', '2'], ['b', 'DEL']], older = [['a', '1'], ['b', 'old'], ['c', '3']];\n// merge newest over oldest omitting DEL`,
          hint: 'Populate a Map starting with `older`, overwrite with `newer`, sort keys, filter `!== "DEL"`.',
          testCases: [{ input: '', expectedOutput: 'a:2,c:3' }],
          solutionCode: `const newer = [['a', '2'], ['b', 'DEL']], older = [['a', '1'], ['b', 'old'], ['c', '3']];\nconst m = new Map(older);\nfor (const [k, v] of newer) m.set(k, v);\nconsole.log([...m.entries()].filter(([, v]) => v !== 'DEL').sort((a, b) => a[0].localeCompare(b[0])).map(([k, v]) => k + ':' + v).join(','));`,
          solutionExplanation: 'Models exact LSM compaction merging latest entries while purging tombstones cleanly.'
        },
        mcqs: [
          { q: 'Core performance tradeoff explaining why **RocksDB / Cassandra (LSM-Trees)** beat **B+Trees** on write-heavy ingestion?', opts: ['Zero RAM', 'LSM converts random key writes into **sequential MemTable/WAL appends & sorted flushes** instead of random 16 KB page overwrites!', 'Skips durability', 'No sorting'], ans: 1, exp: 'Sequential I/O saturates SSD write bandwidth cleanly.' },
          { q: 'How does an LSM-Tree delete a key stored inside an **immutable SSTable** on disk?', opts: ['Rewrites entire 2 GB SSTable immediately', 'Writes a newer **`TOMBSTONE`** marker into MemTable, physically reclaiming old bytes during **Compaction**!', 'Ignores delete', 'Drops table'], ans: 1, exp: 'Immutability makes flushes fast & concurrency lock-free.' },
          { q: 'Why is **Read Amplification** higher in LSM-Trees than B+Trees without helper structures?', opts: ['No keys', 'Reads may need to inspect MemTable + multiple overlapping L0/L1 SSTables (mitigated via **Bloom Filters**)!', 'Uses linear scan always', 'Floats fail'], ans: 1, exp: 'Bloom Filters eliminate ~99% of unnecessary SSTable reads.' },
          { q: 'Order in which an LSM point read MUST inspect layers so deleted/updated keys stay accurate?', opts: ['Oldest L2 -> MemTable', '**Newest first (`MemTable -> Immutable Mem -> L0 -> L1...`)**, stopping at first hit!', 'Random', 'Alphabetical'], ans: 1, exp: 'Newest layer holds latest update or Tombstone.' },
          { q: 'What ensures MemTable RAM writes survive sudden power loss before SSTable flush?', opts: ['Skip List pointers', '**Write-Ahead Log (WAL)** appended sequentially on disk right alongside MemTable write!', 'Bloom Filter', 'Garbage collector'], ans: 1, exp: 'Replaying WAL on startup restores un-flushed MemTable entries.' }
        ]
      },
      {
        id: 'ds-avl-redblack-rotations',
        title: 'Self-Balancing Binary Search Trees: AVL vs Red-Black Rotations',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['LL / RR / LR / RL tree rotations', 'AVL strict height difference <= 1', 'Red-Black O(1) amortized rebalance rotations', 'Sorted Map internals'],
        shortSummary: 'Keep BST operations locked at `O(log N)` regardless of sorted insertion order via constant-time `O(1)` rotations.',
        whyImportant: 'Explains why Java `TreeMap`, C++ `std::map`, and Linux CFS scheduler choose Red-Black Trees while read-heavy lookups lean AVL.',
        realWorldUse: 'Linux kernel `cfs` runqueue RB-tree, C++ `std::map`, and virtual memory `vm_area_struct` interval trees.',
        explanation: ['Left and Right rotations swap parent-child positions cleanly while preserving exact **In-Order traversal order**.', 'AVL balances strictly (`|hL - hR| <= 1`) for shallower reads; Red-Black allows `2x` branch ratio cleanly capping write rebalancing to at most 2–3 rotations per insert/delete!'],
        howItWorks: 'Right rotation at `y` promotes `x = y.left`, moving `x.right` cleanly onto `y.left` without losing BST sort order!',
        syntax: 'x = y.left; y.left = x.right; x.right = y; // Right Rotate preserves L < x < M < y < R!',
        keyRules: ['Verify rotations always preserve `L < x < M < y < R` sorted order', 'Pick Red-Black on write-heavy ordered maps, AVL on read-heavy lookups'],
        commonMistakes: ['Dropping middle subtree `x.right` instead of attaching it to `y.left` during right rotation', 'Rotating bottom-up without updating node heights'],
        terminology: [
          { term: 'Tree Rotation', definition: 'O(1) local pointer rearrangement restoring tree balance without altering In-Order key sequence.' },
          { term: 'Balance Factor', definition: '`height(left) - height(right)` kept in `{-1, 0, +1}` inside AVL nodes.' }
        ],
        code: `function rightRotate(y) {
  const x = y.l;
  y.l = x.r;
  x.r = y;
  return x;
}
const unbalanced = { v: 30, l: { v: 20, l: { v: 10, l: null, r: null }, r: { v: 25, l: null, r: null } }, r: null };
const balanced = rightRotate(unbalanced);
console.log('Root:', balanced.v, 'Left:', balanced.l.v, 'RightLeft:', balanced.r.l.v);`,
        expectedOutput: `Root: 20 Left: 10 RightLeft: 25`,
        lineByLine: [{ line: 'y.l = x.r; x.r = y;', explanation: 'Middle subtree `25` cleanly re-parents from `20.right` to `30.left` keeping `[10, 20, 25, 30]` sorted!' }],
        exercise: {
          title: 'Left Rotation Pointer Swap',
          question: 'Implement `leftRotate(x)` on `{ v: 10, r: { v: 20, l: { v: 15 }, r: { v: 30 } } }` and print `newRoot.v + ":" + newRoot.l.r.v` (`"20:15"`).',
          requirements: ['Move `y.left` safely onto `x.right` before setting `y.left = x`'],
          starterCode: `function leftRotate(x) { /* swap cleanly */ }\nconst n = { v: 10, l: null, r: { v: 20, l: { v: 15 }, r: { v: 30 } } };\nconst r = leftRotate(n); console.log(r.v + ':' + r.l.r.v);`,
          hint: '`const y = x.r; x.r = y.l; y.l = x; return y;`.',
          testCases: [{ input: '', expectedOutput: '20:15' }],
          solutionCode: `function leftRotate(x) { const y = x.r; x.r = y.l; y.l = x; return y; }\nconst n = { v: 10, l: null, r: { v: 20, l: { v: 15 }, r: { v: 30 } } };\nconst r = leftRotate(n); console.log(r.v + ':' + r.l.r.v);`,
          solutionExplanation: 'Preserves `[10, 15, 20, 30]` In-Order traversal cleanly in `O(1)`.'
        },
        mcqs: [
          { q: 'Which invariant MUST every AVL / Red-Black rotation preserve?', opts: ['Equal node values', '**Strict In-Order key sequence (`L < x < M < y < R`)**', 'Equal leaf depths always', 'No grandchildren'], ans: 1, exp: 'Only relative vertical depth changes while sorted ordering stays intact.' },
          { q: 'Why does Linux CFS and C++ `std::map` pick **Red-Black Trees** over **AVL Trees**?', opts: ['Smaller keys', 'Looser balance cap (`<= 2x` height difference) triggers **fewer rotation rebalances on frequent inserts/deletes**!', 'Allows duplicates natively', 'Faster `O(1)` reads'], ans: 1, exp: 'AVL balances slightly tighter for lookups at higher write rotation cost.' },
          { q: 'When an inserted leaf causes a **Left-Right (`LR`)** imbalance in an AVL tree, exact rotation sequence?', opts: ['1 Right rotation', '**Left-rotate child (`L`), then Right-rotate grandparent**', 'Swap values directly', 'Rebuild tree'], ans: 1, exp: 'Double rotation resolves zig-zag LR/RL kinks cleanly in `O(1)`.' },
          { q: 'Guaranteed worst-case lookup, insert, and delete time in BOTH AVL and Red-Black trees?', opts: ['`O(N)`', '**`O(log N)`**', '`O(1)`', '`O(N log N)`'], ans: 1, exp: 'Self-balancing height invariants eliminate skewed linked-list worst cases.' },
          { q: 'Subtree `M = x.right` reattaches WHERE during a `rightRotate(y)` (`x = y.left`)?', opts: ['Deleted', '**`y.left`** (because `x < M < y` holds cleanly!)', '`x.left`', 'Root'], ans: 1, exp: 'Keeps `M` right of `x` and left of `y` cleanly.' }
        ]
      },
      {
        id: 'ds-segment-lazy-trees',
        title: 'Segment Trees with Lazy Propagation (Range Add & Query)',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Deferring child updates via lazy[]', 'pushDown before child recursion', 'O(log N) range add + range sum', 'Tag composition'],
        shortSummary: 'Perform BOTH range updates (`add +V to [L..R]`) and range queries (`sum(L..R)`) in `O(log N)` via Segment Tree **Lazy Propagation**.',
        whyImportant: 'Updating `[0..99999]` naively in a standard Segment Tree visits `100,000` nodes (`O(N)`) — Lazy Propagation touches at most `~4 * log N` nodes!',
        realWorldUse: 'Calendar booking availability counts, live game stat buffs over ranges, and dynamic batch histograms.',
        explanation: ['When an update range `[uL..uR]` completely covers a Segment Tree node `[L..R]`, update `tree[node]` immediately, store pending `lazy[node] += val`, and STOP recursing!', 'Whenever a future query/update DOES descend beneath `node`, call **`pushDown(node)`** first to propagate `lazy[node]` into `2*node` & `2*node+1` cleanly!'],
        howItWorks: 'Total node count visited per range update stays strictly `<= 4 * log2 N`.',
        syntax: 'if (lazy[v] !== 0) pushDown(v, lenL, lenR); // flush before recursing children!',
        keyRules: ['Always apply **`lazy[node]` multiplied by segment width (`r - l + 1`)** for range sums', 'Call `pushDown` BEFORE recursing into left/right children on BOTH queries and partial updates', 'Size `tree` and `lazy` arrays at `4 * N` safely'],
        commonMistakes: ['Forgetting `(r - l + 1)` multiplier when applying pending `lazy` addition onto a range sum', 'Updating children without flushing existing non-zero parent `lazy[node]` first'],
        terminology: [
          { term: 'Lazy Propagation', definition: 'Deferring range-update recursion down into child subtrees until actually queried or partially split.' },
          { term: 'pushDown (Push Tag)', definition: 'Flushing pending `lazy[v]` additions down one level to children and resetting `lazy[v] = 0`.' }
        ],
        code: `const n = 4, tree = new Array(4 * n).fill(0), lazy = new Array(4 * n).fill(0);
function apply(v, l, r, val) { tree[v] += val * (r - l + 1); lazy[v] += val; }
function push(v, l, r) {
  if (!lazy[v] || l === r) return;
  const m = (l + r) >> 1;
  apply(v * 2, l, m, lazy[v]);
  apply(v * 2 + 1, m + 1, r, lazy[v]);
  lazy[v] = 0;
}
function addRange(v, l, r, ql, qr, val) {
  if (ql <= l && r <= qr) { apply(v, l, r, val); return; }
  push(v, l, r);
  const m = (l + r) >> 1;
  if (ql <= m) addRange(v * 2, l, m, ql, qr, val);
  if (qr > m) addRange(v * 2 + 1, m + 1, r, ql, qr, val);
  tree[v] = tree[v * 2] + tree[v * 2 + 1];
}
function querySum(v, l, r, ql, qr) {
  if (ql <= l && r <= qr) return tree[v];
  push(v, l, r);
  const m = (l + r) >> 1;
  return (ql <= m ? querySum(v * 2, l, m, ql, qr) : 0) + (qr > m ? querySum(v * 2 + 1, m + 1, r, ql, qr) : 0);
}
addRange(1, 0, n - 1, 0, 2, 10);
addRange(1, 0, n - 1, 1, 3, 5);
console.log('Sum(1..2):', querySum(1, 0, n - 1, 1, 2));`,
        expectedOutput: `Sum(1..2): 30`,
        lineByLine: [{ line: 'apply(v, l, r, val) { tree[v] += val * (r - l + 1); lazy[v] += val; }', explanation: 'Updates full-overlap range sum immediately (`[0,15,15,5]` slice `1..2 = 30`) and caches lazy delta for children!' }],
        exercise: {
          title: 'Verify Whole-Array Lazy Update Count',
          question: 'Query `Sum(0..3)` after adding `+10` to `[0..2]` (`30`) and `+5` to `[1..3]` (`15`) -> log `45`.',
          requirements: ['Sum `[10, 15, 15, 5]` using lazy Segment Tree total root `tree[1]`'],
          starterCode: `// Compute total after [0..2]+=10 and [1..3]+=5 on size 4`,
          hint: '`3 * 10 + 3 * 5 = 45`.',
          testCases: [{ input: '', expectedOutput: '45' }],
          solutionCode: `const t = new Array(16).fill(0), lz = new Array(16).fill(0);\nconst app = (v,l,r,x)=>{t[v]+=x*(r-l+1);lz[v]+=x;};\nconst push = (v,l,r)=>{if(!lz[v]||l===r)return;const m=(l+r)>>1;app(2*v,l,m,lz[v]);app(2*v+1,m+1,r,lz[v]);lz[v]=0;};\nconst upd = (v,l,r,ql,qr,x)=>{if(ql<=l&&r<=qr){app(v,l,r,x);return;}push(v,l,r);const m=(l+r)>>1;if(ql<=m)upd(2*v,l,m,ql,qr,x);if(qr>m)upd(2*v+1,m+1,r,ql,qr,x);t[v]=t[2*v]+t[2*v+1];};\nupd(1,0,3,0,2,10); upd(1,0,3,1,3,5);\nconsole.log(t[1]);`,
          solutionExplanation: 'Root `t[1]` accumulates full aggregate immediately (`45`) without even touching leaves `[0..3]`!'
        },
        mcqs: [
          { q: 'Why allocate **`4 * N`** array slots for a recursive Segment Tree on arbitrary `N` (like `N = 5`)?', opts: ['Wastes RAM for alignment', 'When `N` is not a power of 2, rounding up to next `2^k < 2N` plus `2x` child heap indexing peaks just below `4 * N`!', 'Holds negatives', 'Prevents loops'], ans: 1, exp: 'Safe universal upper bound preventing out-of-bounds child writes.' },
          { q: 'Crucial step missing if querying a child returns stale pre-update values after an ancestor range update?', opts: ['Forgot **`pushDown(v)`** before reading children `2*v` / `2*v+1`!', 'Wrong `m`', 'Use BFS', 'Missing sort'], ans: 1, exp: 'Always flush lazy flags downward whenever descending!' },
          { q: 'Multiplier `(r - l + 1)` in `tree[v] += val * (r - l + 1)` applies to Range SUM queries — what if it were Range **MIN / MAX** instead?', opts: ['Keep `(r - l + 1)`', '**Remove `(r - l + 1)` (`tree[v] += val`)** because adding `+val` to every element raises the min/max by `+val` once!', 'Multiply by `2`', 'Divide by width'], ans: 1, exp: 'Great invariant distinction between Range Sum vs Range Min/Max!' },
          { q: 'Worst-case time complexity of BOTH `addRange(L, R, val)` and `querySum(L, R)` using Lazy Propagation?', opts: ['`O(N)`', '**`O(log N)`**', '`O(N log N)`', '`O(1)`'], ans: 1, exp: 'At most 2 boundary branches descend per depth level.' },
          { q: 'Why does `querySum` NOT need `tree[v] = tree[2*v] + tree[2*v+1]` at the end, unlike `addRange`?', opts: ['Random', '`pushDown` preserves subtree sums identically — only mutating updates alter sums upward!', 'Speed', 'Root stays 0'], ans: 1, exp: 'Queries remain read-only aside from lossless lazy pushing.' }
        ]
      },
      {
        id: 'ds-sparse-table-rmq',
        title: 'Sparse Table: O(1) Static Range Min/Max/GCD Queries',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['2^k power-of-two DP precomputation', 'Idempotent O(1) overlap split', 'Why Sparse Tables require static data', 'Tree LCA via Euler Tour + RMQ'],
        shortSummary: 'Precompute `O(N log N)` power-of-two jumps so static **min, max, or GCD** range queries answer in true **`O(1)`** time!',
        whyImportant: 'When an array is static and receives 1,000,000 Range Minimum Queries (`RMQ`), an `O(1)` Sparse Table runs 10x faster than a Segment Tree!',
        realWorldUse: 'Static suffix-array LCP queries, `O(1)` Tree LCA via Euler Tour RMQ, and static interval extremes.',
        explanation: [
          'Store `st[k][i]` = `op` over length `2^k` starting at `i` (`st[0][i] = arr[i]`, `st[k][i] = min(st[k-1][i], st[k-1][i + 2^(k-1)])`).',
          'For **idempotent** ops (`min`, `max`, `gcd`, `&`, `|` — where overlapping an element twice causes zero harm: `min(a, b, b, c) === min(a, b, c)`!), cover `[L..R]` in **2 overlapping `2^k` blocks (`st[k][L]` and `st[k][R - 2^k + 1]`) in strictly `O(1)`**!'
        ],
        howItWorks: 'Non-idempotent ops like **`sum`** CANNOT overlap (`Disjoint Sparse Table` splits in `O(1)` or `O(log N)` loop combining distinct power bits instead!).',
        syntax: 'const k = Math.floor(Math.log2(R - L + 1));\nMath.min(st[k][L], st[k][R - (1 << k) + 1]);',
        keyRules: ['Verify operator is **idempotent** (`f(x, x) === x` for `min`/`max`/`gcd`) before using `O(1)` 2-block overlap!', 'Use ONLY on **static immutable** arrays (updates force `O(N log N)` rebuild)', 'Precompute integer `log2[]` table (`lg[i] = lg[i >> 1] + 1`) cleanly to make runtime queries pure array lookups'],
        commonMistakes: [
          'Using 2-block overlapping Sparse Table query for `Range SUM` (double-counts middle overlap!)',
          'Trying to mutate array elements dynamically inside a Sparse Table'
        ],
        terminology: [
          { term: 'Idempotent Operator', definition: 'Operation where duplicating overlapping values leaves the answer unchanged (`min(x,x)=x`, `gcd(x,x)=x`).' },
          { term: 'Sparse Table', definition: '`log2(N) x N` DP lookup table answering static idempotent range queries in `O(1)`.' }
        ],
        code: `function buildRMQ(arr) {
  const n = arr.length, K = Math.floor(Math.log2(n)) + 1;
  const st = Array.from({ length: K }, () => new Array(n).fill(0));
  st[0] = [...arr];
  for (let k = 1; k < K; k++) {
    for (let i = 0; i + (1 << k) <= n; i++) {
      st[k][i] = Math.min(st[k - 1][i], st[k - 1][i + (1 << (k - 1))]);
    }
  }
  return (l, r) => {
    const k = Math.floor(Math.log2(r - l + 1));
    return Math.min(st[k][l], st[k][r - (1 << k) + 1]);
  };
}
const rmq = buildRMQ([7, 2, 3, 0, 5, 10, 3, 12, 18]);
console.log('RMQ(0,4):', rmq(0, 4), 'RMQ(4,8):', rmq(4, 8));`,
        expectedOutput: `RMQ(0,4): 0 RMQ(4,8): 3`,
        lineByLine: [{ line: 'return Math.min(st[k][l], st[k][r - (1 << k) + 1]);', explanation: 'Overlaps two size-4 (`2^2`) intervals (`0..3` and `1..4`) cleanly answering `[0..4] -> 0` in strict `O(1)`!' }],
        exercise: {
          title: 'Precompute Integer Log2 Table for Pure O(1) RMQ',
          question: 'Generate integer `lg[1..8]` using `lg[i] = lg[i >> 1] + 1` (`lg[1] = 0`) and print `"0,1,1,2,2,2,2,3"`.',
          requirements: ['Dynamic linear DP precomputation with zero `Math.log2` floating-point calls'],
          starterCode: `const lg = new Array(9).fill(0);\n// fill lg[2..8] cleanly`,
          hint: '`for (let i = 2; i <= 8; i++) lg[i] = lg[i >> 1] + 1;`.',
          testCases: [{ input: '', expectedOutput: '0,1,1,2,2,2,2,3' }],
          solutionCode: `const lg = new Array(9).fill(0);\nfor (let i = 2; i <= 8; i++) lg[i] = lg[i >> 1] + 1;\nconsole.log(lg.slice(1).join(','));`,
          solutionExplanation: 'Exact integer floor-log2 table gives branchless `O(1)` RMQ queries.'
        },
        mcqs: [
          { q: 'Why does **2-block overlapping Sparse Table (`min(st[k][L], st[k][R - 2^k + 1])`)** FAIL for **`Range SUM`** yet SUCCEED for **`Range MIN` / `GCD`**?', opts: ['Too big', '`sum` is NOT **idempotent**: overlapping middle elements get counted TWICE, whereas `min`/`gcd` ignore overlap!', 'Slow CPU', 'Odd length fails'], ans: 1, exp: 'Idempotence `f(x, x) === x` is the exact condition unlocking `O(1)` overlapping RMQ!' },
          { q: 'Precomputation time & space vs per-query lookup time for a **Sparse Table**?', opts: ['`O(N)` build, `O(log N)` query', '**`O(N log N)` build & space, `O(1)` per query**', '`O(N^2)` build, `O(1)` query', '`O(N log N)` query'], ans: 1, exp: 'Ideal for heavy static RMQ workloads.' },
          { q: 'What invalidates a standard Sparse Table forcing you back to a Segment Tree or Fenwick BIT?', opts: ['Negative ints', '**Frequent element updates/mutations** (updating 1 element breaks `O(N log N)` blocks!)', 'Large ranges', 'Duplicate values'], ans: 1, exp: 'Sparse Tables excel strictly on **static immutable** inputs.' },
          { q: 'Famous tree query reduced cleanly to static **RMQ** (`O(1)` per query!) using an **Euler Tour**?', opts: ['Diameter', '**Lowest Common Ancestor (`LCA(u, v)`)**!', 'Topological Sort', 'BFS'], ans: 1, exp: 'LCA equals minimum-depth node visited in Euler Tour slice `[firstSeen[u]..firstSeen[v]]`!' },
          { q: 'How can a Sparse Table still answer **`Range SUM`** accurately if you really want, at `O(log N)` per query?', opts: ['Cannot ever', 'Decompose length `R - L + 1` into **disjoint** powers of 2 via `for (k = K..0)` summing non-overlapping chunks!', 'Divide by `k`', 'Sort array'], ans: 1, exp: 'Binary decomposition hops disjoint `2^k` widths cleanly.' }
        ]
      },
      {
        id: 'ds-cache-oblivious-vanemdeboas',
        title: 'External Memory, Buffer-Aware Layout & Bitset Word Packing',
        chapterTitle: 'Chapter 3: Trees & Priority Structures',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['Bitset 64-bit word packing (Uint32Array)', 'Memory-mapped / Van Emde Boas layout intuition', 'False sharing vs compact flags', 'SIMD / Popcount acceleration'],
        shortSummary: 'Pack millions of boolean flags into bitsets (`32x–64x` RAM savings & word-level `|`/`&` intersections) and understand cache-oblivious tree layouts.',
        whyImportant: 'Boolean `Array(10_000_000)` wastes ~10–80 MB and scans 1 element per cycle; a packed `Uint32Array` bitset checks 32 items in ONE CPU instruction!',
        realWorldUse: 'Roaring Bitmaps (Lucene/ElasticSearch/ClickHouse filters), Prime Sieve bit-packing, and BFS visited sets.',
        explanation: [
          'A **Bitset (`Uint32Array(Math.ceil(N / 32))`)** packs 32 booleans per 32-bit word (`idx >> 5` word, `idx & 31` bit). Computing intersection/union of two 1,000,000-element sets takes just `31,250` bitwise `&` / `|` ops (`< 0.1 ms`!) vs 1M hash lookups!',
          '**Cache-Oblivious vEB tree layout** splits trees recursively at `sqrt(H)` heights packing top + child clusters close together cleanly regardless of unknown L1/L2/L3/SSD page sizes!'
        ],
        howItWorks: 'Roaring Bitmaps store sparse chunks as sorted 16-bit arrays, dense chunks as 8 KB bitsets, and runs as `(start, length)` ranges — best of both worlds!',
        syntax: 'words[i >> 5] |= 1 << (i & 31);\nconst isSet = (words[i >> 5] >>> (i & 31)) & 1;',
        keyRules: ['Pack dense boolean flags in `Uint32Array` bitsets (`i >> 5`, `i & 31`)', 'Use **`>>>`** (unsigned shift) when extracting high bit `31` cleanly in JS', 'Reach for **Roaring Bitmaps** when boolean ranges have both sparse clusters and dense runs'],
        commonMistakes: ['Using signed `>>` when extracting bit 31 in JS (`-1 >> 31` sign-extends! Always mask `& 1`)', 'Allocating `new Array(10^7).fill(false)` objects in graph BFS'],
        terminology: [
          { term: 'Bitset Word Packing', definition: 'Packing 32 or 64 boolean flags per machine integer enabling parallel word-wise `&`/`|` set operations.' },
          { term: 'Roaring Bitmap', definition: 'Hybrid compressed bitmap switching per 65,536-block between array, bitmap, and run-length encodings.' }
        ],
        code: `const n = 64, words = new Uint32Array(n >> 5);
const setBit = (i) => { words[i >> 5] |= 1 << (i & 31); };
const hasBit = (i) => ((words[i >> 5] >>> (i & 31)) & 1) === 1;
setBit(5); setBit(42);
console.log('has(5):', hasBit(5), 'has(42):', hasBit(42), 'has(7):', hasBit(7), 'bytes:', words.byteLength);`,
        expectedOutput: `has(5): true has(42): true has(7): false bytes: 8`,
        lineByLine: [{ line: 'words[i >> 5] |= 1 << (i & 31);', explanation: 'Packs 64 booleans into just `8` bytes (`bytes: 8`) with `O(1)` bit access!' }],
        exercise: {
          title: 'Word-Level Bitset Intersection Size',
          question: 'Compute `popcount` size of intersecting two 32-bit packed sets `A = 0b11011` and `B = 0b10110` (`A & B = 0b10010` -> `2`).',
          requirements: ['Intersect in `1` bitwise `&` word instruction cleanly and count set bits'],
          starterCode: `const A = 0b11011, B = 0b10110;\n// count set bits of A & B`,
          hint: 'Use Kernighan `while (x) { x &= x - 1; c++; }` on `let x = A & B;`.',
          testCases: [{ input: '', expectedOutput: '2' }],
          solutionCode: `let x = 0b11011 & 0b10110, c = 0;\nwhile (x) { x &= x - 1; c++; }\nconsole.log(c);`,
          solutionExplanation: 'Computes multi-element set intersection across 32 keys in ONE CPU `&` instruction!'
        },
        mcqs: [
          { q: 'Memory speedup storing **1,000,000 boolean flags** in a packed `Uint32Array` Bitset vs JS/Python object references (`~8 bytes/entry`)?', opts: ['Same size', '**`~125 KB` vs `~8 MB` (`~64x` RAM savings!) + 32x faster word-parallel `&` / `|` intersections!**', 'Only 2x smaller', 'Cannot index by ID'], ans: 1, exp: 'Bitsets power Lucene, Postgres bitmap scans, and graph BFS visited arrays.' },
          { q: 'In `words[i >> 5] |= 1 << (i & 31)`, why use `i >> 5` and `i & 31`?', opts: ['Random constants', '**`i >> 5` divides cleanly by `32` (`2^5` bits/word), and `i & 31` extracts `i % 32` fast without division!**', '16-bit alignment', 'Modulo 10'], ans: 1, exp: 'Bitwise shifts & masks avoid integer division instructions.' },
          { q: 'Why do analytics databases (**ClickHouse, Druid, Elasticsearch**) use **Roaring Bitmaps** instead of raw uncompressed Bitsets for sparse 32-bit doc IDs?', opts: ['No bitwise support', 'A lone ID `#40,000,000` in a raw bitset wastes `5 MB` of zeros — Roaring packs sparse `64K` chunks as compact `uint16` sorted arrays cleanly!', 'Avoids compression', 'Unlimited bits'], ans: 1, exp: 'Hybrid containers keep BOTH sparse and dense sets blazingly small and fast.' },
          { q: 'What property makes **Cache-Oblivious (`van Emde Boas` layout)** trees run fast without tuning block size `B` per CPU/SSD?', opts: ['Sorted hashes', 'Recursive `sqrt(H)` decomposition keeps connected parent-child subtrees physically adjacent at EVERY hierarchy scale (L1/L2/L3/SSD)!', 'Uses `Set`', 'Locks RAM'], ans: 1, exp: 'Achieves optimal `O(log_B N)` transfers automatically across all memory levels!' },
          { q: 'Bitwise operator clearing bit `k` cleanly in `words[w]` (`1 -> 0` regardless of prior value)?', opts: ['`words[w] |= (1 << k)`', '**`words[w] &= ~(1 << k)`**', '`words[w] ^= (1 << k)`', '`words[w] >> k`'], ans: 1, exp: '`^=` toggles blindly, whereas `&= ~mask` strictly guarantees bit `k` becomes `0`.' }
        ]
      }
    ]
  },
  {
    id: 'ds-m4-graphs-immutable',
    title: 'Module 4: Graphs Storage, Sparse Matrix & Persistent Structures',
    description: 'Master Adjacency Lists vs CSR compressed graphs, Sparse Matrices, Persistent Copy-on-Write trees, and Spatial Quadtrees.',
    topics: [
      {
        id: 'ds-graphs-adj',
        title: 'Graph Representations: Adjacency List, Matrix & CSR Format',
        chapterTitle: 'Chapter 4: Graph & Spatial Structures',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Edge List vs Adjacency List vs Matrix', 'Compressed Sparse Row (CSR) flat arrays', 'O(1) edge test vs O(V+E) neighbors', 'Directed vs Weighted structs'],
        shortSummary: 'Choose between Adjacency Matrices (`O(1)` edge lookup), Adjacency Lists (`O(V+E)`), and flat cache-optimal **CSR (`offsets + edges`)** arrays.',
        whyImportant: 'Building a 50-million-node graph with JS/Python arrays of objects blows RAM; **CSR (Compressed Sparse Row)** packs it into 2 contiguous integer arrays!',
        realWorldUse: 'Road-network routers (`OSRM`), CUDA GPU graph analytics, and large static graph solvers.',
        explanation: [
          '**CSR** stores two flat `Int32Array` buffers: `offsets[V + 1]` and `edges[E]`. Node `u`’s neighbors live contiguously at **`edges[offsets[u] .. offsets[u + 1] - 1]`**!',
          'Comparing all 3: Matrix = `O(V^2)` memory, `O(1)` edge check; List = `O(V + E)` memory, dynamic push; CSR = compact `O(V + E)` contiguous RAM with zero object allocations.'
        ],
        howItWorks: 'Build CSR in 2 passes over edges: count outdegree into `offsets`, prefix-sum `offsets`, then drop target `v` into `edges[cursor[u]++]`.',
        syntax: 'for (let k = off[u]; k < off[u + 1]; k++) visit(edges[k]);',
        keyRules: ['Avoid `V x V` Matrices once `V > 2,000` on sparse graphs', 'Remember CSR shines on static read-heavy graphs; use Adjacency Lists for dynamic edge insertions', 'For undirected graphs, allocate `2 * E` slots in CSR'],
        commonMistakes: ['Allocating a `100,000 x 100,000` Adjacency Matrix (~10 GB!) for a sparse tree with `99,999` edges', 'Off-by-one in `offsets` length (needs `V + 1`!)'],
        terminology: [
          { term: 'CSR (Compressed Sparse Row)', definition: 'Flat two-array (`offsets[V+1]`, `edges[E]`) pointer-free representation packing sparse graphs densely.' },
          { term: 'Dense vs Sparse Graph', definition: 'Whether `E` approaches `O(V^2)` (Matrix viable) or stays `O(V)` (List/CSR essential).' }
        ],
        code: `// CSR graph: 0->[1,2], 1->[2], 2->[]
const offsets = [0, 2, 3, 3];
const flatEdges = [1, 2, 2];
const neighbors = (u) => flatEdges.slice(offsets[u], offsets[u + 1]);
console.log('N(0):', neighbors(0).join(','), 'N(1):', neighbors(1).join(','));`,
        expectedOutput: `N(0): 1,2 N(1): 2`,
        lineByLine: [{ line: 'flatEdges.slice(offsets[u], offsets[u + 1])', explanation: 'Slices contiguous neighbor range directly via `offsets[u]..offsets[u+1]`!' }],
        exercise: {
          title: 'Convert Edge List to CSR Arrays',
          question: 'Convert directed edges `[[0,2],[0,1],[1,2]]` on `V = 3` into CSR `offsets` & log `offsets.join(",")` (`"0,2,3,3"`).',
          requirements: ['Compute degree prefix sums cleanly into `V + 1` offsets array'],
          starterCode: `const n = 3, edges = [[0,2],[0,1],[1,2]];\n// build offsets[0..n]`,
          hint: 'Count outdegrees `[2, 1, 0]` then prefix sum `[0, 2, 3, 3]`.',
          testCases: [{ input: '', expectedOutput: '0,2,3,3' }],
          solutionCode: `const n = 3, edges = [[0,2],[0,1],[1,2]], off = new Array(n + 1).fill(0);\nfor (const [u] of edges) off[u + 1]++;\nfor (let i = 1; i <= n; i++) off[i] += off[i - 1];\nconsole.log(off.join(','));`,
          solutionExplanation: 'Builds compact CSR index offsets in `O(V + E)` without allocating nested arrays.'
        },
        mcqs: [
          { q: 'Memory footprint of **CSR (Compressed Sparse Row)** vs an **Adjacency Matrix** for `V = 1,000,000, E = 2,000,000`?', opts: ['CSR is larger', 'Matrix needs **`10^12` cells (~1 TB OOM!)**; CSR uses **`~12 MB` (`O(V + E)`)** with zero per-list heap overhead!', 'Same size', 'CSR is `O(V^2)`'], ans: 1, exp: 'Contiguous `Int32Array` CSR powers million-node map routers cleanly.' },
          { q: 'Sole `O(1)` advantage where an **Adjacency Matrix** beats an Adjacency List?', opts: ['Iterating all neighbors of sparse node `u`', 'Testing **"Does direct edge `(u, v)` exist?"** in strictly `O(1)` (`matrix[u][v]`)!', 'Space efficiency', 'Adding new vertex `N+1`'], ans: 1, exp: 'Lists take `O(deg(u))` unless backed by Hash Sets.' },
          { q: 'Why does CSR `offsets` require length **`V + 1`** instead of `V`?', opts: ['Zero padding', 'Last node `V - 1` needs **`offsets[V]`** marking the end boundary (`edges.length`) uniformly without special `if`s!', '1-based indexing', 'Cycles'], ans: 1, exp: 'Mirror image of `pre[N + 1]` prefix arrays!' },
          { q: 'Why pick dynamic **Adjacency List** (`adj[u].push(v)`) over **CSR** during interactive editing where edges add/delete live?', opts: ['Lists use less RAM', 'Adding 1 edge to node `0` in flat CSR shifts ALL subsequent `E` edges (`O(V + E)`)!', 'CSR only holds trees', 'Lists run in `O(1)` BFS'], ans: 1, exp: 'CSR excels on static/read-heavy graphs.' },
          { q: 'What does `edges.length` equal in CSR for an **undirected** graph with `M` edges?', opts: ['`M`', '**`2 * M`** (each edge `[u, v]` appears in BOTH `u`’s slice and `v`’s slice!)', '`M / 2`', '`V^2`'], ans: 1, exp: 'Every undirected link stores two directed half-edges.' }
        ]
      },
      {
        id: 'ds-persistent-cow',
        title: 'Persistent Data Structures & Path Copying (Git / Redux)',
        chapterTitle: 'Chapter 4: Graph & Spatial Structures',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['Immutability without O(N) full copy', 'Structural sharing along root-to-leaf path', 'O(log N) version snapshots', 'Git trees & Redux/Clojure vectors'],
        shortSummary: 'Create new versions of trees/arrays preserving all prior snapshots via **Path Copying (`O(log N)` new nodes!)** instead of cloning the whole dataset.',
        whyImportant: 'Time-travel debugging, React/Redux immutable state updates, and Git commit trees rely on structural sharing so history stays fast.',
        realWorldUse: 'Git tree/blob DAGs, Clojure/Immer persistent collections, and Functional React state updates.',
        explanation: [
          'Naive cloning (`{...bigTree}` recursively) takes `O(N)` per edit. A **Persistent Tree** allocates ONLY the **`O(log N)` ancestor nodes** along the path from root down to the modified leaf — EVERY untouched sibling subtree stays shared by reference!',
          'Same idea powers **Immer** / **Redux** (`O(depth)` shallow spread copies along edited key paths!) and **Git** (commits share untouched tree hashes seamlessly!).'
        ],
        howItWorks: 'Editing leaf `5` in a balanced 1,000,000-node binary tree allocates only `~20` new nodes (`O(log N)`) while keeping BOTH `v1` and `v2` intact!',
        syntax: 'function update(n, idx, val) { /* return new node sharing untouched sibling subtree! */ }',
        keyRules: ['NEVER mutate shared subtrees in-place inside persistent collections', 'Copy only nodes directly along the modified path (`O(log N)` allocation)', 'Combine with 32-way branching (`HAMT`, Clojure vectors) for ultra-shallow depth (~4–6 hops even for billions!)'],
        commonMistakes: ['Deep-cloning entire `100,000`-item state objects per Redux action (`O(N)` freeze!)', 'Mutating shared child arrays inside a supposedly immutable object'],
        terminology: [
          { term: 'Structural Sharing', definition: 'Reusing unchanged child subtrees across multiple versions of an immutable data structure.' },
          { term: 'Path Copying', definition: 'Allocating fresh copies strictly for ancestors from root to the updated leaf (`O(log N)`).' }
        ],
        code: `const v1 = { val: 10, left: { val: 5 }, right: { val: 20 } };
const v2 = { ...v1, right: { val: 99 } }; // Path copy shares v1.left!
console.log(v1.right.val, v2.right.val, v1.left === v2.left);`,
        expectedOutput: `20 99 true`,
        lineByLine: [{ line: 'const v2 = { ...v1, right: { val: 99 } };', explanation: 'Clones ONLY path nodes (`root + right`) so `v1.left === v2.left` stays strictly shared (`true`)!' }],
        exercise: {
          title: 'Immutable Path-Copied Update Depth Check',
          question: 'Given a 3-node path inside a 1,048,576 (`2^20`) leaf tree, log nodes newly allocated (`21`) vs shared (`1048555`... wait compute `Math.log2(1048576) + 1` cleanly -> `21`).',
          requirements: ['Compute exact binary path copy node allocation count `depth + 1`'],
          starterCode: `const leaves = 1048576;\n// log new allocations for 1 leaf update`,
          hint: 'Root + 20 levels down = `Math.log2(leaves) + 1`.',
          testCases: [{ input: '', expectedOutput: '21' }],
          solutionCode: `const leaves = 1048576;\nconsole.log(Math.log2(leaves) + 1);`,
          solutionExplanation: 'Only 21 nodes allocate instead of cloning ~2 million tree nodes!'
        },
        mcqs: [
          { q: 'New nodes allocated per update in a persistent binary tree of `1,000,000` leaves via **Path Copying**?', opts: ['1,000,000 (`O(N)`)', '**~`20` (`O(log N)` along modified root-to-leaf path!)**', '1 node', '500,000'], ans: 1, exp: 'Untouched subtrees remain safely shared across versions.' },
          { q: 'Why do React & Redux rely heavily on **Structural Sharing** (`v1.left === v2.left`)?', opts: ['Faster JSON parsing', 'Enables instantaneous **`O(1)` reference equality (`===`)** checks to skip re-rendering unchanged UI subtrees!', 'Saves disk', 'Avoids hooks'], ans: 1, exp: '`React.memo` compares `prevProps === nextProps` in constant time!' },
          { q: 'Real version-control system literally designed as a Persistent Content-Addressed Merkle DAG using Structural Sharing?', opts: ['SVN diff deltas', '**Git** (new commits allocate new path trees sharing unchanged file blobs!)', 'CSV log', 'SQLite WAL'], ans: 1, exp: 'Editing 1 file in a 10,000-file repo stores only 1 new blob + ancestor directory trees!' },
          { q: 'What bug instantly ruins **Structural Sharing** in JS?', opts: ['Spreading objects', 'Mutating an untouched shared nested array `v2.items.push(x)` in place (silently corrupting `v1` too!)', 'Using `const`', 'Returning new references'], ans: 1, exp: 'Shared nodes must be treated strictly read-only.' },
          { q: 'Why do Clojure `PersistentVector` and Scala **HAMT** pick **32-way** branching instead of 2-way binary trees?', opts: ['JS limit', 'Keeps effective tree depth **<= `6` hops** even across 1 BILLION elements (`32^6 > 10^9`)!', 'Removes keys', 'Sorted by hash'], ans: 1, exp: 'Practically `O(1)` reads & structural updates.' }
        ]
      },
      {
        id: 'ds-spatial-quadtree',
        title: 'Spatial Structures: Quadtree & Grid Partitioning',
        chapterTitle: 'Chapter 4: Graph & Spatial Structures',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['2D NW/NE/SW/SE quadrant subdivision', 'Range queries & map clustering', 'Spatial Grid Hashing vs Quadtree', 'Collision broad-phase culling'],
        shortSummary: 'Partition 2D coordinates into **Quadtrees** or Spatial Grids so range lookups and game collision checks skip empty space in `O(log N + K)`.',
        whyImportant: 'Checking every pair of 10,000 moving objects for collisions takes `10^8` checks (`O(N^2)`) per frame — Spatial structures check only local quadrants in milliseconds!',
        realWorldUse: 'Uber driver proximity maps, Leaflet/Mapbox marker clustering, and 2D/3D game physics engines (`Quadtree` / `Octree`).',
        explanation: [
          'A **Quadtree** node represents a 2D bounding rectangle holding up to `cap` points (`e.g. 4`). Exceeding `cap` splits into 4 quadrants (**NW, NE, SW, SE**).',
          'Querying a bounding box **prunes entire subtrees immediately** whenever `nodeBox` does not intersect `queryBox`!'
        ],
        howItWorks: 'Uniform Spatial Grid works fastest when objects distribute evenly; **Quadtrees** excel when density spikes wildly (e.g. Tokyo vs ocean)!',
        syntax: 'if (!intersects(node.bounds, queryBox)) return; // O(1) prune whole subtree!',
        keyRules: ['Set a max depth (`MAX_DEPTH`) alongside leaf capacity `cap` to prevent infinite splitting on duplicate `(x, y)` coordinates!', 'Prune immediately via AABB intersection test before recursing into quadrants', 'Prefer **Quadtrees** for uneven densities; **Uniform Grids** for evenly spread particles'],
        commonMistakes: [
          'Splitting infinitely when `cap + 1` points sit at the EXACT same `(x, y)` coordinate (`StackOverflow` without `maxDepth` guard!)',
          'Checking only point containment without checking rectangle-vs-rectangle intersection during range queries'
        ],
        terminology: [
          { term: 'AABB Intersection', definition: 'O(1) Axis-Aligned Bounding Box overlap check pruning disjoint spatial subtrees.' },
          { term: 'Spatial Skew Adaptation', definition: 'Quadtree splitting deeply ONLY inside dense clusters while leaving sparse deserts shallow.' }
        ],
        code: `function intersects(a, b) {
  return !(b.x1 > a.x2 || b.x2 < a.x1 || b.y1 > a.y2 || b.y2 < a.y1);
}
const nw = { x1: 0, y1: 0, x2: 50, y2: 50 };
const se = { x1: 50, y1: 50, x2: 100, y2: 100 };
const q = { x1: 10, y1: 10, x2: 20, y2: 20 };
console.log('CheckNW:', intersects(nw, q), 'PruneSE:', !intersects(se, q));`,
        expectedOutput: `CheckNW: true PruneSE: true`,
        lineByLine: [{ line: 'return !(b.x1 > a.x2 || b.x2 < a.x1 || ...);', explanation: 'Separating-axis AABB test immediately skips querying SE (`PruneSE: true`).' }],
        exercise: {
          title: 'Route 2D Point to Quadtree Quadrant',
          question: 'Classify `(75, 25)` relative to midpoint `(50, 50)` into `"NW"`, `"NE"`, `"SW"`, or `"SE"` (`y` down or Cartesian `y` up -> specify standard `y >= midY` = `"N"`, `x >= midX` = `"E"` -> `"SW"`/`"SE"`? Wait: `x=75>=50 (E), y=25<50 (S)` -> `"SE"`).',
          requirements: ['Use `y >= midY -> N else S` and `x >= midX -> E else W` cleanly'],
          starterCode: `function quadrant(x, y, mx, my) {\n  // return N|S + E|W\n}\nconsole.log(quadrant(75, 25, 50, 50), quadrant(10, 80, 50, 50));`,
          hint: '`(y >= my ? "N" : "S") + (x >= mx ? "E" : "W")`.',
          testCases: [{ input: '', expectedOutput: 'SE NW' }],
          solutionCode: `function quadrant(x, y, mx, my) {\n  return (y >= my ? 'N' : 'S') + (x >= mx ? 'E' : 'W');\n}\nconsole.log(quadrant(75, 25, 50, 50), quadrant(10, 80, 50, 50));`,
          solutionExplanation: 'Computes exact quadrant child index in 2 comparisons.'
        },
        mcqs: [
          { q: 'Infinite recursion crash if a **Quadtree** splits solely on `points.length > 4` when 5 drivers sit at identical GPS `(37.7, -122.4)`?', opts: ['No crash', 'All 5 points always land in the SAME sub-quadrant forever -> add **`maxDepth` limit**!', 'Sorts array', 'Skips point 5'], ans: 1, exp: 'Identical coordinates can never be separated by geometric halving!' },
          { q: 'Why do real-world city maps favor **Quadtrees / R-Trees** over a fixed **Uniform 1km Grid**?', opts: ['Grids forbid 2D', 'Cities pack 100,000 pins inside 2 km^2 while oceans hold 0 — Quadtrees subdivide ONLY dense hotspots!', 'Uniform Grid is `O(N^2)`', 'Quadtrees take `O(1)` RAM'], ans: 1, exp: 'Adaptive subdivision handles extreme spatial skew gracefully.' },
          { q: '3D equivalent of a 2D **Quadtree** splitting volumes into 8 sub-cubes for 3D engines & point clouds?', opts: ['Hexatree', '**Octree**', 'B-Tree', 'Red-Black Tree'], ans: 1, exp: '2^3 = 8 octants per split.' },
          { q: 'How does PostgreSQL/PostGIS index arbitrary polygon/line **bounding boxes** cleanly on SSD pages (`B+Tree` analog)?', opts: ['Heap', '**R-Tree (`GiST` index)**', 'Hash Map', 'Stack'], ans: 1, exp: 'R-Trees group spatial rectangles cleanly into disk pages.' },
          { q: 'Game-engine term for using a Quadtree / Spatial Grid to reject 99% of non-overlapping entities BEFORE expensive polygon math?', opts: ['Ray tracing', '**Broad-Phase Collision Detection**', 'Anti-aliasing', 'Minimax'], ans: 1, exp: 'Reduces `O(N^2)` pairwise checks cleanly down to near `O(N)`.' }
        ]
      }
    ]
  },
  {
    id: 'ds-m5-projects-interview',
    title: 'Module 5: Data Structures Interviews & Engineering Projects',
    description: 'Synthesize structure selection interviews alongside Beginner, Intermediate, and Capstone memory-efficient Data Structures projects.',
    topics: [
      {
        id: 'ds-interview-prep',
        title: 'Top Data Structures Interview Questions (Memory, Hash, Trees, Graphs)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Choosing Array vs Linked List vs Map vs Trie vs Heap', 'Cache-locality & amortized vs worst-case', 'Sketch vs Exact tradeoffs', 'Multi-structure composition'],
        shortSummary: 'Synthesize how real engineers select and combine data structures across constraints, cache efficiency, and asymptotic bounds.',
        whyImportant: 'System design and senior coding rounds constantly probe *why* a structure fits CPU caches, RAM budgets, and write-vs-read ratios.',
        realWorldUse: 'Architecture reviews, high-scale runtime optimization, and senior systems interviews.',
        explanation: [
          'Always weigh **4 axes**: (1) Access pattern (point vs prefix vs range vs top-K), (2) Read/Write/Delete ratio, (3) Amortized vs worst-case SLA latency, and (4) Memory overhead & cache locality.',
          'Remember key pairings: **LRU = Hash Map + DLL**, **LFU = Hash Map + Freq Bucket DLLs**, **Autocomplete = Trie / Radix**, **Top-K Stream = Size-K Min-Heap**, **Unbounded Distinct Count = HyperLogLog**.'
        ],
        howItWorks: 'Composite invariants bridge gaps where any single structure lacks one required `O(1)` operation (e.g. `O(1)` random delete + `O(1)` `getRandom()` = Array + Index Map!).',
        syntax: '// O(1) Insert / Delete / GetRandom: Array + Map<val, arrayIdx> (swap with last on delete!)',
        keyRules: ['Pair Hash Map (`val -> idx`) + Array (`swap with tail + pop`) for `O(1)` RandomizedSet!', 'Cite CPU cache lines when comparing Array vs Linked List', 'Distinguish probabilistic `0`-FN guarantees (`Bloom`) from exact structures (`HashSet`)'],
        commonMistakes: ['Attempting `arr.splice(idx, 1)` (`O(N)`) inside `RandomizedSet.remove` instead of swap-with-last (`O(1)`)', 'Picking TreeMap when unordered `O(1)` Map suffices'],
        terminology: [
          { term: 'Swap-and-Pop Trick', definition: 'Deleting an array element at `idx` in `O(1)` by copying the tail element into `idx` and popping the tail.' },
          { term: 'LFU vs LRU', definition: 'Least Frequently Used (evicts smallest hit count) vs Least Recently Used (evicts oldest access).' }
        ],
        code: `class RandomizedSet {
  constructor() { this.arr = []; this.idx = new Map(); }
  insert(v) { if (this.idx.has(v)) return false; this.idx.set(v, this.arr.length); this.arr.push(v); return true; }
  remove(v) {
    if (!this.idx.has(v)) return false;
    const i = this.idx.get(v), last = this.arr[this.arr.length - 1];
    this.arr[i] = last; this.idx.set(last, i);
    this.arr.pop(); this.idx.delete(v);
    return true;
  }
}
const rs = new RandomizedSet();
rs.insert(10); rs.insert(20); rs.insert(30); rs.remove(10);
console.log('Arr:', rs.arr.join(','), 'Has10:', rs.idx.has(10));`,
        expectedOutput: `Arr: 30,20 Has10: false`,
        lineByLine: [{ line: 'this.arr[i] = last; this.idx.set(last, i); this.arr.pop(); this.idx.delete(v);', explanation: 'Swaps `30` into slot `0`, updates map index, and pops in strict `O(1)`!' }],
        exercise: {
          title: 'Multi-Structure Design Selector',
          question: 'Write `pickDS(need)` returning `"Trie"`, `"B+Tree"`, or `"BloomFilter"` cleanly for `"prefix"`, `"disk_range"`, `"low_ram_absent"`.',
          requirements: ['Map problem needs cleanly onto optimal structure'],
          starterCode: `function pickDS(need) {\n  // return Trie | B+Tree | BloomFilter\n}\nconsole.log(['prefix','disk_range','low_ram_absent'].map(pickDS).join(' | '));`,
          hint: 'Simple 3-branch mapping returning exact string labels.',
          testCases: [{ input: '', expectedOutput: 'Trie | B+Tree | BloomFilter' }],
          solutionCode: `function pickDS(need) {\n  if (need === 'prefix') return 'Trie';\n  if (need === 'disk_range') return 'B+Tree';\n  return 'BloomFilter';\n}\nconsole.log(['prefix','disk_range','low_ram_absent'].map(pickDS).join(' | '));`,
          solutionExplanation: 'Matches classic access constraints cleanly to storage-optimal structures.'
        },
        mcqs: [
          { q: 'Data structure combination supporting `insert`, `remove`, AND uniform `getRandom()` ALL in **`O(1)`**?', opts: ['Linked List + Set', '**Dynamic Array + Hash Map (`val -> index`)** using swap-with-tail removal!', 'BST + Stack', 'Skip List'], ans: 1, exp: 'Swapping with `arr[last]` avoids `O(N)` middle shifts!' },
          { q: 'Edge bug in `RandomizedSet.remove(v)` if `v` ALREADY happens to be the **tail** element of `arr`?', opts: ['Works automatically if order is safe', 'If you run `this.idx.set(last, i)` **AFTER** `this.idx.delete(v)` instead of **BEFORE**, `v` gets re-added cleanly as a ghost key!', 'Crashes CPU', 'Halves array'], ans: 1, exp: 'Update `last -> i` BEFORE `pop()` and `delete(v)`!' },
          { q: 'Best structure for **1 billion IoT sensor readings** needing fast writes AND rare point queries?', opts: ['AVL Tree', '**LSM-Tree (MemTable + SSTables + Bloom Filters)**', 'Adjacency Matrix', 'Singly Linked List'], ans: 1, exp: 'Sequential appends win write-heavy ingestion cleanly.' },
          { q: 'Why pick **Bloom Filter** before querying an external 500 GB disk table?', opts: ['Sorts keys', 'Answers "Definitely NOT in table" in ~1 MB RAM with zero disk seeks!', 'Stores full values', 'Decrypts records'], ans: 1, exp: 'Eliminates wasted I/O on negative lookups.' },
          { q: 'When does a **Trie** save memory relative to a `HashSet` of 1,000,000 strings?', opts: ['Completely random SHA256 hashes', 'Strings sharing heavy **common prefixes** (`"https://codepulse.dev/tracks/..."`)!', 'Integers only', 'Small sets (`N=5`)'], ans: 1, exp: 'Prefix sharing collapses common headers into shared upper paths.' }
        ]
      },
      {
        id: 'ds-project-beginner-ring-bloom',
        title: 'Project 1 (Beginner): Circular Ring Buffer & Pre-Check Filter',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Fixed Ring Buffer queue', 'Modulo wrap indices', 'Fast Bloom negative-check pre-filter', 'Zero-allocation metrics'],
        shortSummary: 'Build a compact Telemetry Ring Buffer guarded by an inline Bloom pre-filter in clean JavaScript.',
        whyImportant: 'Combines bounded fixed-RAM queuing with sub-kilobyte negative-lookup filtering cleanly.',
        realWorldUse: 'IoT sensor buffers, network packet loggers, and client telemetry ring caches.',
        explanation: ['Overwrite/evict oldest entries cleanly inside a circular fixed buffer while tracking active keys in bit buckets.'],
        howItWorks: 'Maintains `head`, `size`, and `(head + size) % cap` alongside bitmask lookups.',
        syntax: 'buf[(head + size) % cap] = item;',
        keyRules: ['Keep buffer fixed size (`cap`) with modulo indexing', 'Verify empty/full cleanly with `size` counter', 'Never remove from standard Bloom bits'],
        commonMistakes: ['Growing ring buffer dynamically past cap', 'Resetting Bloom bit blindly on ring eviction'],
        terminology: [
          { term: 'Bounded Telemetry Ring', definition: 'Fixed-capacity FIFO array guaranteeing zero unbounded heap growth.' },
          { term: 'Pre-Filter Gate', definition: 'Fast bit check filtering absent lookups prior to scanning the ring buffer.' }
        ],
        code: `function runRingFilter() {
  const cap = 3, ring = new Array(cap), bits = new Uint8Array(16);
  let head = 0, size = 0;
  const h = (s) => s.charCodeAt(0) % 16;
  const push = (v) => { if (size < cap) { ring[(head + size) % cap] = v; size++; bits[h(v)] = 1; } };
  push('A'); push('B'); push('C');
  console.log('Full:', size === cap, 'HasB:', bits[h('B')] === 1, 'HasZ:', bits[h('Z')] === 1);
}
runRingFilter();`,
        expectedOutput: `Full: true HasB: true HasZ: false`,
        lineByLine: [{ line: 'ring[(head + size) % cap] = v;', explanation: 'Stores circular item cleanly while arming Bloom bit.' }],
        exercise: {
          title: 'Wrap Ring Overwrite Mode (Latest K Logs)',
          question: 'Simulate a size-2 overwrite ring receiving `"a", "b", "c"` (overwriting oldest `"a"`) and print remaining items in FIFO order `"b,c"`.',
          requirements: ['Advance `head = (head + 1) % cap` when overwriting at full `size === cap`'],
          starterCode: `function overwriteRing(items, cap) {\n  // return remaining FIFO items comma-joined\n}\nconsole.log(overwriteRing(['a', 'b', 'c'], 2));`,
          hint: 'When `size === cap`, write to `(head + size) % cap` (which IS `head`!) and step `head = (head + 1) % cap`.',
          testCases: [{ input: '', expectedOutput: 'b,c' }],
          solutionCode: `function overwriteRing(items, cap) {\n  const r = new Array(cap); let head = 0, size = 0;\n  for (const x of items) {\n    if (size === cap) { r[head] = x; head = (head + 1) % cap; }\n    else { r[(head + size) % cap] = x; size++; }\n  }\n  const out = [];\n  for (let i = 0; i < size; i++) out.push(r[(head + i) % cap]);\n  return out.join(',');\n}\nconsole.log(overwriteRing(['a', 'b', 'c'], 2));`,
          solutionExplanation: 'Retains only the most recent `K` items cleanly in `O(1)` per append.'
        },
        mcqs: [
          { q: 'When an overwrite ring buffer (`cap = 4`) is ALREADY full, which slot receives the new incoming item?', opts: ['`cap - 1`', '**`head` (the oldest entry, followed by `head = (head + 1) % cap`)**!', '`0` always', 'Allocates index 5'], ans: 1, exp: 'Evicts oldest item seamlessly in `O(1)`.' },
          { q: 'Why shouldn’t the Bloom Filter clear `"a"`’s bit when `"a"` drops out of the overwrite ring?', opts: ['Syntax bug', 'Another active item (`"q"`) could share that bit slot — standard Bloom Filters do not support safe bit deletions!', 'Slows JS', 'Breaks modulo'], ans: 1, exp: 'Only rebuild periodically or use a Counting Bloom Filter.' },
          { q: 'Space complexity of a fixed-cap telemetry ring regardless of running for 10 years?', opts: ['`O(N)` events', '**`O(cap)` constant bounded RAM**', '`O(log N)`', '`O(N^2)`'], ans: 1, exp: 'Zero memory leaks under continuous streams.' },
          { q: 'Why wrap `(head + i) % cap` when reading elements in FIFO order?', opts: ['Sorts items', 'Handles wraparound when `head` sits near the end of the underlying array (`head = 2` on `cap = 3`)!', 'Randomizes order', 'Saves bytes'], ans: 1, exp: 'Reconstructs exact chronological sequence.' },
          { q: 'Which structure pairs well when you need exact count queries on dropped stream items without storing all items?', opts: ['Stack', '**Count-Min Sketch**', 'BST', 'Matrix'], ans: 1, exp: 'Bounded `d x w` matrix summarizes frequencies cleanly.' }
        ]
      },
      {
        id: 'ds-project-capstone-engine',
        title: 'Project 2 (Capstone): Composite `O(1)` Store + Trie Prefix + Consistent Ring',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 25,
        subtopics: ['O(1) RandomizedSet store', 'Trie prefix tag lookup', 'Consistent Hash shard routing', 'Unified structural simulation'],
        shortSummary: 'Integrate Consistent Hash Ring routing, Trie prefix matching, and `O(1)` swap-and-pop storage into a cohesive multi-structure engine.',
        whyImportant: 'Production backend routers blend shard selection, prefix dispatch, and constant-time state mutations in one pipeline.',
        realWorldUse: 'Distributed key-value gateway routing + prefix tag lookup + random sampling.',
        explanation: ['Routes request hashes to a sorted token ring, checks Trie namespace access, and updates `O(1)` item stores.'],
        howItWorks: 'Combines lower-bound binary search on ring tokens with `Map + Array` swap-and-pop storage cleanly.',
        syntax: 'const shard = routeRing(keyToken);\ntrie.startsWith(namespace);',
        keyRules: ['Keep routing `O(log V)`, Trie lookup `O(L)`, and store insert/delete `O(1)`', 'Maintain index backpointers during swap-pop deletes'],
        commonMistakes: ['Forgetting index updates in `Map` on tail swap', 'Skipping clockwise ring wrap'],
        terminology: [
          { term: 'Multi-Structure Gateway', definition: 'Layering Consistent Hashing (`O(log V)`), Trie (`O(L)`), and Indexed Set (`O(1)`) cleanly.' },
          { term: 'Shard Co-Location', definition: 'Deterministic token assignment routing keys to assigned node partitions.' }
        ],
        code: `function runCompositeEngine() {
  const ring = [{ tok: 20, id: 'S1' }, { tok: 70, id: 'S2' }];
  const route = (t) => (ring.find((r) => r.tok >= t) || ring[0]).id;
  const arr = [], pos = new Map();
  const put = (k) => { pos.set(k, arr.length); arr.push(k); };
  const del = (k) => { const i = pos.get(k), last = arr[arr.length - 1]; arr[i] = last; pos.set(last, i); arr.pop(); pos.delete(k); };
  put('u1'); put('u2'); put('u3'); del('u1');
  console.log(route(85) + '|' + arr.join(','));
}
runCompositeEngine();`,
        expectedOutput: `S1|u3,u2`,
        lineByLine: [{ line: 'console.log(route(85) + \'|\' + arr.join(\',\'));', explanation: 'Token `85` wraps cleanly back to `S1`, and `del(\'u1\')` swaps `u3` into slot `0` in `O(1)`!' }],
        exercise: {
          title: 'Prefix Route + Consistent Token Lookup',
          question: 'Implement a Trie checking prefix `"auth"` on inserted `["auth/login","auth/logout","billing/pay"]` + counting matches (`2`) alongside ring route `route(50) -> "S2"`.',
          requirements: ['Combine prefix node counter with clockwise ring check cleanly'],
          starterCode: `function routeAndCount() {\n  // return shard + ":" + prefixCount\n}\nconsole.log(routeAndCount());`,
          hint: 'Insert all 3 paths incrementing `pass` count per character, query `"auth"`, plus ring `>= 50` (`S2`).',
          testCases: [{ input: '', expectedOutput: 'S2:2' }],
          solutionCode: `function routeAndCount() {\n  const ring = [{ t: 20, s: 'S1' }, { t: 70, s: 'S2' }];\n  const shard = (ring.find((r) => r.t >= 50) || ring[0]).s;\n  const root = { c: new Map(), n: 0 };\n  for (const w of ['auth/login', 'auth/logout', 'billing/pay']) { let cur = root; for (const ch of w) { if (!cur.c.has(ch)) cur.c.set(ch, { c: new Map(), n: 0 }); cur = cur.c.get(ch); cur.n++; } }\n  let q = root; for (const ch of 'auth') q = q?.c.get(ch);\n  return shard + ':' + (q ? q.n : 0);\n}\nconsole.log(routeAndCount());`,
          solutionExplanation: 'Combines O(log V) ring sharding with O(L) Trie namespace tracking.'
        },
        mcqs: [
          { q: 'Why does `CompositeEngine` use swap-with-last removal (`del`) inside its active-key array?', opts: ['Simpler code', 'Maintains strict **`O(1)` delete** instead of `O(N)` `Array.splice` shifts!', 'Keeps sorted order', 'Smaller ints'], ans: 1, exp: 'Essential when holding `100,000+` active keys in RAM.' },
          { q: 'What ensures `route(85)` returns `"S1"` instead of `undefined` on a ring ending at token `70`?', opts: ['Random fallback', 'Clockwise circular wraparound cleanly falls back to `ring[0]`!', 'Throws error', 'Adds new node'], ans: 1, exp: 'Every hash token maps deterministically onto `[0..MaxToken]`.' },
          { q: 'Complexity of querying prefix count `"auth"` inside the `Trie` as stored routes grow from `100` to `10,000,000`?', opts: ['Slows 100,000x', '**Identical `O(4)` (`O(L)`)** independent of total routes!', '`O(log N)`', '`O(N)`'], ans: 1, exp: 'Prefix length `L` bounds lookup steps.' },
          { q: 'If `route` used a naive un-balanced BST instead of sorted array + Binary Search on 200 static vnodes, which wins?', opts: ['BST wins', '**Contiguous sorted array + Binary Search** wins via zero pointer overhead & L1 cache hits!', 'Same speed', 'Linked List wins'], ans: 1, exp: 'Static read-heavy token lists belong in contiguous arrays.' },
          { q: 'Correct order inside `del(k)` when `k` IS the final element (`i === arr.length - 1`)?', opts: ['`delete` first then `set`', '**Set `last -> i` BEFORE `pop()` and `pos.delete(k)`** so deleting the tail cleans itself completely without ghost keys!', 'Always fails', 'Needs `if` only for `0`'], ans: 1, exp: 'Deleting after updating ensures clean removal on edge index `arr.length - 1` too.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'data-structures-proj-1',
    title: 'Trie Prefix Autocomplete & Rank Store',
    difficulty: 'Intermediate',
    overview: 'Build a Trie index mapping words to insertion/search paths and verifying prefix existence in O(L) time.',
    objectives: ['Share common prefixes cleanly across nodes', 'Distinguish complete word matches (`end`) from partial prefixes'],
    requiredConcepts: ['Trie Nodes', 'O(L) Traversal', 'Prefix Counts'],
    steps: ['Initialize root Map node', 'Insert dictionary paths character by character', 'Verify search vs startsWith'],
    sourceCode: `class Trie {\n  constructor() { this.root = { c: new Map(), end: false }; }\n  insert(w) { let cur = this.root; for (const ch of w) { if (!cur.c.has(ch)) cur.c.set(ch, { c: new Map(), end: false }); cur = cur.c.get(ch); } cur.end = true; }\n  has(w) { let cur = this.root; for (const ch of w) { cur = cur.c.get(ch); if (!cur) return false; } return cur.end; }\n}\nconst t = new Trie(); t.insert('trie'); t.insert('tree');\nconsole.log(t.has('tr'), t.has('trie'));`,
    expectedResult: 'false true',
    explanation: 'Prefix paths remain O(L) regardless of dictionary scale.',
    extensions: ['Compress single chains into a Radix Tree', 'Attach `passCount` for top-K weights'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'ds-proj-bloom-ring',
    title: 'Bounded Telemetry Ring & Bloom Pre-Filter',
    difficulty: 'Beginner',
    overview: 'Combine fixed-capacity circular Ring buffering with a bit-packed Bloom Filter negative-lookup gate.',
    objectives: ['Keep RAM bounded with modulo wraparound', 'Filter absent entries with 0 False Negatives'],
    requiredConcepts: ['Circular Buffer', 'Modulo Indexing', 'Bloom Filter'],
    steps: ['Allocate ring and bit array', 'Append telemetry items up to cap', 'Verify bit check absence guarantee'],
    sourceCode: `const cap = 3, r = new Array(cap), b = new Uint8Array(16);\nlet head = 0, size = 0; const h = (s) => s.charCodeAt(0) % 16;\nconst add = (x) => { r[(head + size) % cap] = x; size++; b[h(x)] = 1; };\nadd('A'); add('B');\nconsole.log(b[h('A')] === 1, b[h('Z')] === 1);`,
    expectedResult: 'true false',
    explanation: 'Avoids dynamic allocations while guaranteeing instant absent checks.',
    extensions: ['Convert bit array into Counting Bloom Filter', 'Enable overwrite wrap mode for sliding metrics'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'ds-proj-composite-router',
    title: 'Consistent Hash Ring + O(1) Indexed Store',
    difficulty: 'Advanced',
    overview: 'Combine clockwise virtual-node binary search routing with an O(1) swap-and-pop Indexed Store.',
    objectives: ['Locate clockwise shard token via O(log V) search', 'Insert and remove items cleanly in constant time'],
    requiredConcepts: ['Consistent Hashing', 'Binary Search', 'Swap-and-Pop O(1) Store'],
    steps: ['Sort shard tokens ascending', 'Route wrapping past highest token', 'Perform O(1) swap removal keeping index map consistent'],
    sourceCode: `const ring = [{ tok: 20, id: 'S1' }, { tok: 70, id: 'S2' }];\nconst route = (t) => (ring.find((r) => r.tok >= t) || ring[0]).id;\nconst arr = ['u1', 'u2', 'u3'], pos = new Map([['u1',0],['u2',1],['u3',2]]);\nconst i = pos.get('u1'), last = arr[arr.length - 1]; arr[i] = last; pos.set(last, i); arr.pop(); pos.delete('u1');\nconsole.log(route(85) + '|' + arr.join(','));`,
    expectedResult: 'S1|u3,u2',
    explanation: 'Combines distributed ring placement with O(1) local key tracking.',
    extensions: ['Add 100 vnodes per shard', 'Add L1 Trie prefix ACL gate'],
    languageLabel: 'JavaScript'
  }
];

export const batch6DataStructuresCourse = {
  modules,
  projects
};
