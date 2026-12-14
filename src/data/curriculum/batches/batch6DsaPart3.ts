import type { RichModuleInput } from '../richTopicBuilder';

export const batch6DsaPart3Modules: RichModuleInput[] = [
  {
    id: 'dsa-m4-trees-graphs',
    title: 'Module 4: Trees, Heaps, Tries, Advanced Structures & Graphs',
    description: 'Master Binary Tree DFS/BFS, BST invariants, Min-Heaps, Tries, Disjoint Set (Union-Find), Segment & Fenwick Trees, Graph BFS/DFS, and Shortest Paths + Topological Sort.',
    topics: [
      {
        id: 'dsa-binary-tree-dfs',
        title: 'Binary Tree Traversals (Pre-Order, In-Order, Post-Order DFS)',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Pre / In / Post DFS orders', 'O(N) node visit & O(H) call stack', 'Max Depth & Tree Diameter', 'Invert Binary Tree'],
        shortSummary: 'Traverse hierarchical binary trees recursively in Pre-Order, In-Order, or Post-Order using `O(H)` height stack space.',
        whyImportant: 'Tree DFS underpins BST validation (In-Order!), subtree aggregation like Diameter/Balanced height (Post-Order!), and AST cloning (Pre-Order!).',
        realWorldUse: 'Compiler Abstract Syntax Trees, DOM node walks, and file directory disk-size calculators.',
        explanation: [
          'The 3 recursive DFS orders differ solely by WHERE the current node is processed: **Pre-Order** (`Node -> L -> R`, good for cloning/serialization), **In-Order** (`L -> Node -> R`, yields sorted order on BSTs!), and **Post-Order** (`L -> R -> Node`, aggregates child heights/sums bottom-up!).',
          'Time complexity is ALWAYS **`O(N)`** (every node visited once); Space complexity is **`O(H)`** (`O(log N)` balanced, `O(N)` skewed line!).'
        ],
        howItWorks: 'Dry run In-Order on `[root=4, L=2(1,3), R=5]`: walks `1 -> 2 -> 3 -> 4 -> 5`.',
        syntax: 'function dfs(n) { if (!n) return; dfs(n.left); res.push(n.val); dfs(n.right); }',
        keyRules: [
          'Base case `if (!node) return 0 / null;` handles empty leaf children cleanly',
          'Pick **Post-Order** whenever parent answers depend on BOTH children returning values first (Height, Diameter, Subtree Sum)',
          'Beware skewed chain trees (`H = N`) overflowing deep recursive call stacks'
        ],
        commonMistakes: [
          'Recomputing `height(left)` separately inside `isBalanced(node)` recursively (`O(N^2)`) instead of bubbling `{ ok, h }` bottom-up in one `O(N)` Post-Order pass!',
          'Using a global array without resetting between test cases'
        ],
        terminology: [
          { term: 'In-Order Traversal', definition: 'Left -> Root -> Right DFS order yielding non-decreasing values on valid BSTs.' },
          { term: 'Post-Order Aggregation', definition: 'Left -> Right -> Root traversal combining left and right child subtree metrics before returning.' }
        ],
        code: `const tree = { val: 4, left: { val: 2, left: { val: 1, left: null, right: null }, right: { val: 3, left: null, right: null } }, right: { val: 5, left: null, right: null } };
function inorder(n, out = []) {
  if (!n) return out;
  inorder(n.left, out);
  out.push(n.val);
  inorder(n.right, out);
  return out;
}
console.log('InOrder:', inorder(tree).join(','));`,
        expectedOutput: `InOrder: 1,2,3,4,5`,
        lineByLine: [
          { line: 'inorder(n.left, out); out.push(n.val); inorder(n.right, out);', explanation: 'Left-first recursive walk yields sorted sequence `1,2,3,4,5`.' }
        ],
        exercise: {
          title: 'Compute Binary Tree Max Depth & Diameter Helper',
          question: 'Compute `maxDepth(node)` returning `3` for our 5-node sample tree `(4 -> 2 -> 1/3, 5)`.',
          requirements: ['Post-Order recursive `1 + Math.max(left, right)`'],
          starterCode: `function maxDepth(n) {\n  // return 0 on null, 1 + max(left, right)\n}\nconst t = { val: 4, left: { val: 2, left: { val: 1 }, right: { val: 3 } }, right: { val: 5 } };\nconsole.log(maxDepth(t));`,
          hint: 'Return `n ? 1 + Math.max(maxDepth(n.left), maxDepth(n.right)) : 0`.',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `function maxDepth(n) {\n  if (!n) return 0;\n  return 1 + Math.max(maxDepth(n.left), maxDepth(n.right));\n}\nconst t = { val: 4, left: { val: 2, left: { val: 1 }, right: { val: 3 } }, right: { val: 5 } };\nconsole.log(maxDepth(t));`,
          solutionExplanation: 'Deepest root-to-leaf path (`4 -> 2 -> 1`) has 3 nodes (`O(N)` time, `O(H)` stack).'
        },
        mcqs: [
          { q: 'Which DFS traversal produces values in **sorted ascending order** for any Binary Search Tree?', opts: ['Pre-Order', '**In-Order (`Left -> Node -> Right`)**', 'Post-Order', 'Level-Order'], ans: 1, exp: 'All left subtree values < Node < all right subtree values.' },
          { q: 'Why does naive `isBalanced(root)` calling `height(root.left)` inside recursion take **`O(N^2)`**, and how do you fix it to **`O(N)`**?', opts: ['Cannot be fixed', 'Top-down re-computes `height` at every level; return `-1` on imbalance inside **ONE bottom-up Post-Order `height()`**!', 'Use BFS', 'Sort nodes'], ans: 1, exp: 'Single bottom-up pass visits every node strictly once.' },
          { q: 'Worst-case call-stack space complexity of recursive Tree DFS on an unbalanced skewed `N`-node tree?', opts: ['`O(1)`', '`O(log N)`', '**`O(N)`**', '`O(N log N)`'], ans: 2, exp: 'Skewed tree height `H = N` pushes `N` stack frames.' },
          { q: 'Which traversal evaluates mathematical postfix/AST syntax trees (or frees child allocations before parent)?', opts: ['Pre-Order', '**Post-Order (`Left -> Right -> Node`)**', 'In-Order', 'Reverse Level'], ans: 1, exp: 'Children must be evaluated/freed before the parent node finishes.' },
          { q: 'Pre-Order visits **`Node` BEFORE `Left` and `Right`**: ideal primary use case?', opts: ['Sorted listing', '**Serializing / Deep-Cloning a tree** (recreates parent node first cleanly!)', 'Bottom-up diameter', 'Shortest path'], ans: 1, exp: 'Deserialization constructs root immediately before branching left/right.' }
        ]
      },
      {
        id: 'dsa-binary-tree-bfs',
        title: 'Level-Order Tree BFS & Right Side View',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Snapshot levelSize = q.length!', 'Level-by-level grouping', 'Right Side View (last node in level)', 'Zigzag & Minimum Depth BFS'],
        shortSummary: 'Process binary trees level-by-level using a FIFO queue and a strict per-level `levelSize` snapshot.',
        whyImportant: 'Finding the **Minimum Depth** to a leaf or printing nodes per floor finishes immediately upon hitting the first leaf in BFS without scanning deep branches.',
        realWorldUse: 'Org-chart depth displays, UI layout layer traversals, and hierarchical tree printing.',
        explanation: [
          'Take `const len = q.length - head;` right at the start of each level! Process strictly `len` nodes so newly pushed children form the NEXT level cleanly without bleeding into the current array.',
          'Collecting only the **last element (`i === len - 1`)** of each level gives **Binary Tree Right Side View** cleanly in `O(N)`!'
        ],
        howItWorks: 'Dry run `[root=1, L=2, R=3(4)]`: level 0 `len=1 -> [1]`; level 1 `len=2 -> [2,3]`; level 2 `len=1 -> [4]`.',
        syntax: 'const levelCount = q.length - head;\nfor (let i = 0; i < levelCount; i++) { const n = q[head++]; ... }',
        keyRules: [
          'Freeze `levelCount = q.length - head` BEFORE iterating each level loop — never check dynamic `q.length` inside the inner `for`!',
          'Use `head++` cursor or deque instead of `q.shift()` cleanly',
          'BFS uses `O(W)` space (`W` = max tree width, up to `N/2` on a full bottom leaf row)'
        ],
        commonMistakes: [
          'Writing `for (let i = 0; i < q.length; i++)` inside the level loop while simultaneously pushing children into `q` (levels merge together!)',
          'Forgetting null-root guard (`if (!root) return []`)'
        ],
        terminology: [
          { term: 'Level Snapshot', definition: 'Capturing queue size right before popping a floor so children enqueue exclusively for floor + 1.' },
          { term: 'Right Side View', definition: 'Last visible node on each BFS floor (`i === levelCount - 1`).' }
        ],
        code: `function rightSideView(root) {
  if (!root) return [];
  const q = [root], out = [];
  let head = 0;
  while (head < q.length) {
    const count = q.length - head;
    for (let i = 0; i < count; i++) {
      const node = q[head++];
      if (i === count - 1) out.push(node.val);
      if (node.left) q.push(node.left);
      if (node.right) q.push(node.right);
    }
  }
  return out;
}
const root = { val: 1, left: { val: 2, right: { val: 5 } }, right: { val: 3, right: { val: 4 } } };
console.log('RightView:', rightSideView(root).join(','));`,
        expectedOutput: `RightView: 1,3,4`,
        lineByLine: [
          { line: 'const count = q.length - head;', explanation: 'Locks exact width of the current tree floor before pushing children.' },
          { line: 'if (i === count - 1) out.push(node.val);', explanation: 'Captures rightmost visible node at every depth (`1, 3, 4`).' }
        ],
        exercise: {
          title: 'BFS Level Sums Array',
          question: 'Return sum of values at each depth of `root = {v:3, L:{v:9}, R:{v:20, L:{v:15}, R:{v:7}}}` -> `"3,29,22"`.',
          requirements: ['Level-by-level BFS snapshot summing node values per floor'],
          starterCode: `function levelSums(root) {\n  // return array of per-level sums\n}\nconst t = { v: 3, l: { v: 9 }, r: { v: 20, l: { v: 15 }, r: { v: 7 } } };\nconsole.log(levelSums(t).join(','));`,
          hint: 'Accumulate `let sum = 0` inside the frozen `for (let i = 0; i < count; i++)` level loop.',
          testCases: [{ input: '', expectedOutput: '3,29,22' }],
          solutionCode: `function levelSums(root) {\n  if (!root) return [];\n  const q = [root], res = []; let head = 0;\n  while (head < q.length) {\n    const count = q.length - head; let sum = 0;\n    for (let i = 0; i < count; i++) {\n      const n = q[head++]; sum += n.v;\n      if (n.l) q.push(n.l); if (n.r) q.push(n.r);\n    }\n    res.push(sum);\n  }\n  return res;\n}\nconst t = { v: 3, l: { v: 9 }, r: { v: 20, l: { v: 15 }, r: { v: 7 } } };\nconsole.log(levelSums(t).join(','));`,
          solutionExplanation: 'Sums `[3]`, `[9, 20]`, and `[15, 7]` strictly level by level in `O(N)`.'
        },
        mcqs: [
          { q: 'Why freeze `const count = q.length - head` BEFORE iterating a BFS level loop?', opts: ['Faster CPU loop', 'Without freezing `count`, newly pushed children expand `q.length` mid-loop, merging distinct floors together!', 'Avoids `null`', 'Prevents overflow'], ans: 1, exp: 'Frozen snapshot cleanly delimits each tree depth.' },
          { q: 'Space complexity of Level-Order BFS on a complete balanced binary tree of `N` nodes?', opts: ['`O(1)`', '`O(log N)`', '**`O(N)`** (bottom leaf floor holds `~N / 2` nodes simultaneously!)', '`O(N^2)`'], ans: 2, exp: 'Notice balanced trees invert BFS vs DFS space: DFS = `O(log N)`, BFS = `O(N)`!' },
          { q: 'Why does BFS find **Minimum Depth to a Leaf** faster than naive DFS on huge skewed-vs-shallow trees?', opts: ['No recursion', 'BFS stops immediately at the **FIRST leaf node reached** without exploring a 10,000-node deep left branch!', 'Sorts weights', 'Caches arrays'], ans: 1, exp: 'Guarantees shallowest leaf hit first.' },
          { q: 'Inside `rightSideView`, which node at each frozen level (`0 .. count - 1`) is visible from the right?', opts: ['Index `0` only', '**Last node (`i === count - 1`)** regardless of whether it came from a left or right subtree!', 'Max value node', 'Root only'], ans: 1, exp: 'Notice if right branch ends early, leftmost deep node sticks out!' },
          { q: 'How do you modify Level-Order traversal cleanly for **Zigzag** (`L->R` even floors, `R->L` odd floors)?', opts: ['Sort arrays', 'Fill `row[idx]` at `i` when even and **`count - 1 - i`** when odd (avoiding `.reverse()` or `unshift`)!', 'Use a Max-Heap', 'Skip odd levels'], ans: 1, exp: 'Direct index placement keeps `O(N)` time cleanly.' }
        ]
      },
      {
        id: 'dsa-bst',
        title: 'Binary Search Tree (BST) & AVL Balancing Overview',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['BST invariant (all Left < Node < all Right)', 'O(log N) search/insert vs O(N) skewed', 'Validate BST via (min, max) bounds', 'Self-balancing AVL / Red-Black overview'],
        shortSummary: 'Maintain ordered hierarchical search trees (`all left < root < all right`), validate subtrees properly with `(min, max)` intervals, and prevent skewed degradation.',
        whyImportant: 'Databases (`B-Trees`) and language `TreeMap`/`std::map` (`Red-Black Trees`) guarantee `O(log N)` ordered range queries cleanly via self-balancing rotations.',
        realWorldUse: 'In-memory ordered `TreeMap` indexes, range lookups (`between A and B`), and autocomplete sorted sets.',
        explanation: [
          'A **BST** requires **EVERY node in the left subtree `< node.val`** and **EVERY node in the right subtree `> node.val`** — simply checking `node.left.val < node.val < node.right.val` locally FAILS when a deep grandchild violates an ancestor bound!',
          'Insert sorted keys `[1,2,3,4,5]` naively and a BST degenerates into a Linked List (`O(N)`!). Self-balancing **AVL Trees** (`|hL - hR| <= 1`) and **Red-Black Trees** apply `O(1)` rotations to lock height at `O(log N)` permanently.'
        ],
        howItWorks: 'Validate BST cleanly by passing strict open bounds `(lo, hi)` downward: left recurses `(lo, node.val)` and right recurses `(node.val, hi)`.',
        syntax: 'function valid(n, lo, hi) { return !n || (n.val > lo && n.val < hi && valid(n.left, lo, n.val) && valid(n.right, n.val, hi)); }',
        keyRules: [
          'BST property applies to the **ENTIRE** left and right subtrees, NOT just immediate children!',
          'Validate BST cleanly with `(min, max)` interval bounds OR strictly increasing In-Order traversal',
          'Compute **Lowest Common Ancestor (LCA) in a BST** iteratively in `O(H)` time & **`O(1)` space**: walk left if both `p, q < cur`, right if both `> cur`, else `cur` IS the split LCA!'
        ],
        commonMistakes: [
          'Checking ONLY immediate `n.left.val < n.val < n.right.val` (`5 -> R:6(L:4, R:7)` violates root `5` with `4`!)',
          'Assuming any BST automatically guarantees `O(log N)` search (unbalanced skewed BST degrades to `O(N)`!)'
        ],
        terminology: [
          { term: 'BST Interval Invariant', definition: 'Strict `(min, max)` open interval passed recursively ensuring every descendant respects ancestor splits.' },
          { term: 'Tree Rotation (AVL / RB)', definition: 'Constant-time `O(1)` local parent-child pointer swap reducing tree height while preserving In-Order sort.' }
        ],
        code: `function insertBST(root, val) {
  if (!root) return { val, left: null, right: null };
  if (val < root.val) root.left = insertBST(root.left, val);
  else if (val > root.val) root.right = insertBST(root.right, val);
  return root;
}
function isValidBST(n, lo = -Infinity, hi = Infinity) {
  if (!n) return true;
  if (n.val <= lo || n.val >= hi) return false;
  return isValidBST(n.left, lo, n.val) && isValidBST(n.right, n.val, hi);
}
let bst = null;
for (const x of [10, 5, 15, 2, 7]) bst = insertBST(bst, x);
console.log('Valid:', isValidBST(bst));`,
        expectedOutput: `Valid: true`,
        lineByLine: [
          { line: 'if (n.val <= lo || n.val >= hi) return false;', explanation: 'Enforces ancestor bounds down every depth (catching hidden grandchild violations).' },
          { line: 'return isValidBST(n.left, lo, n.val) && isValidBST(n.right, n.val, hi);', explanation: 'Tightens upper bound going left and lower bound going right.' }
        ],
        exercise: {
          title: 'BST Iterative Lowest Common Ancestor (LCA)',
          question: 'Find LCA of values `2` and `7` (`5`) in our `[10, 5, 15, 2, 7]` BST in `O(H)` time and `O(1)` space.',
          requirements: ['Iterative `while (cur)` using BST ordering (no recursion/parent maps)'],
          starterCode: `function lcaBST(root, p, q) {\n  // step left if both < cur.val, right if both > cur.val\n}\nconst bst = { val: 10, left: { val: 5, left: { val: 2 }, right: { val: 7 } }, right: { val: 15 } };\nconsole.log(lcaBST(bst, 2, 7));`,
          hint: 'Loop while `cur`: if `p < cur.val && q < cur.val` move left; if both `>`, move right; otherwise return `cur.val`.',
          testCases: [{ input: '', expectedOutput: '5' }],
          solutionCode: `function lcaBST(root, p, q) {\n  let cur = root;\n  while (cur) {\n    if (p < cur.val && q < cur.val) cur = cur.left;\n    else if (p > cur.val && q > cur.val) cur = cur.right;\n    else return cur.val;\n  }\n  return null;\n}\nconst bst = { val: 10, left: { val: 5, left: { val: 2 }, right: { val: 7 } }, right: { val: 15 } };\nconsole.log(lcaBST(bst, 2, 7));`,
          solutionExplanation: '`2 < 10 && 7 < 10` steps left to `5`; `2 < 5 < 7` splits -> LCA `5` cleanly in `O(1)` space.'
        },
        mcqs: [
          { q: 'Why does validating ONLY `n.left.val < n.val < n.right.val` FAIL as a BST validator?', opts: ['Syntax bug', 'Misses invalid grandchildren like `5 -> right: 8 -> left: 3` where `3 < 8` locally yet `3` is illegally on `5`’s right!', 'Too slow', 'Misses duplicates'], ans: 1, exp: 'Pass `(min, max)` ancestor interval constraints downward!' },
          { q: 'Worst-case lookup time in an **UNBALANCED** BST created by inserting `[1, 2, 3, 4, ..., 10000]` in sorted order?', opts: ['`O(log N)`', '**`O(N)`** (degenerates into a singly linked list!)', '`O(1)`', '`O(N log N)`'], ans: 1, exp: 'Balanced rotation trees (AVL, Red-Black) prevent skewed degradation.' },
          { q: 'Difference in height strictness between **AVL Trees** vs **Red-Black Trees**?', opts: ['Identical', 'AVL keeps tighter balance (`|hL - hR| <= 1` -> faster lookups); Red-Black allows `<= 2x` height difference -> **fewer rotations on frequent inserts/deletes**!', 'Red-Black is unsorted', 'AVL allows cycles'], ans: 1, exp: 'Java `TreeMap` and C++ `std::map` pick Red-Black for balanced write throughput.' },
          { q: 'In a BST with `distinct` values, where is the **In-Order Successor** of a node with a non-empty right child?', opts: ['Root always', '**Leftmost node in `node.right`**', 'Rightmost node in `node.left`', 'Parent always'], ans: 1, exp: 'Smallest value strictly greater than `node.val` sits at the bottom-left of its right subtree.' },
          { q: 'Space complexity of finding BST Lowest Common Ancestor **iteratively** vs regular Binary Tree LCA?', opts: ['Both `O(N)`', '**`O(1)` iterative** using BST value splits (vs `O(H)` recursive stack in unsorted binary trees)!', '`O(log N)` iterative', 'Both `O(1)`'], ans: 1, exp: 'BST ordering lets a single pointer walk directly to the split node.' }
        ]
      },
      {
        id: 'dsa-min-heap',
        title: 'Min-Heap & Priority Queue (Top-K & Streaming Median)',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Intermediate',
        estimatedMinutes: 18,
        subtopics: ['O(1) peek, O(log N) push & pop', 'Sift Up & Sift Down mechanics', 'K-th Largest via size-K Min-Heap', 'Two-Heaps Streaming Median'],
        shortSummary: 'Maintain dynamic running minimums/maximums in `O(log N)` push/pop and solve Top-K / Two-Heap Median problems without re-sorting.',
        whyImportant: 'Dijkstra’s shortest path, K-Way Merge, Task Schedulers, and Top-K streams all depend on Binary Heaps.',
        realWorldUse: 'OS process priority queues, Kubernetes job schedulers, Dijkstra routing, and Top-K trending engines.',
        explanation: [
          'A **Min-Heap** guarantees `parent <= children` everywhere in a complete binary tree packed inside an array (`peek()` = `O(1)`, `push` sifts up in `O(log N)`, `pop` swaps root with tail + sifts down in `O(log N)`).',
          '**Top-K Largest Trap**: pick a **size-`K` Min-Heap** (NOT a full Max-Heap!) — whenever heap size exceeds `K`, pop the smallest! Only `K` items ever live in RAM (`O(N log K)` time, **`O(K)` space** even for 1 billion streaming numbers!).'
        ],
        howItWorks: 'Streaming Median maintains a **Max-Heap** (smaller half) and a **Min-Heap** (larger half) keeping sizes within `<= 1` (`peek` top(s) = `O(1)` median!).',
        syntax: 'left = 2 * i + 1; right = 2 * i + 2; parent = (i - 1) >> 1;',
        keyRules: [
          'Use a **Min-Heap of size `K`** to find the **K Largest** elements (top of heap = exact K-th largest!)',
          'Use a **Max-Heap of size `K`** to find the **K Smallest** elements',
          'Never delete index `0` via `arr.shift()` — swap `h[0]` with `h.pop()` and `siftDown(0)` cleanly!'
        ],
        commonMistakes: [
          'Pushing ALL `N` elements into a Max-Heap for Top-K (`O(N)` space instead of `O(K)`!)',
          'Sorting the array on every push (`O(N^2 log N)`) instead of using a heap (`O(N log K)`)'
        ],
        terminology: [
          { term: 'Sift Up (Bubble Up)', definition: 'Swapping a newly pushed leaf upward with smaller/larger parents until heap invariant holds (`O(log N)`).' },
          { term: 'Two-Heaps Median', definition: 'Paired lower Max-Heap + upper Min-Heap giving `O(log N)` inserts and `O(1)` median reads.' }
        ],
        code: `class MinHeap {
  constructor() { this.h = []; }
  push(x) {
    this.h.push(x);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.h[p] <= this.h[i]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  pop() {
    const top = this.h[0], last = this.h.pop();
    if (this.h.length) {
      this.h[0] = last;
      let i = 0, n = this.h.length;
      while (true) {
        let sm = i, l = 2 * i + 1, r = 2 * i + 2;
        if (l < n && this.h[l] < this.h[sm]) sm = l;
        if (r < n && this.h[r] < this.h[sm]) sm = r;
        if (sm === i) break;
        [this.h[i], this.h[sm]] = [this.h[sm], this.h[i]];
        i = sm;
      }
    }
    return top;
  }
  peek() { return this.h[0]; }
}
const pq = new MinHeap();
for (const x of [3, 2, 1, 5, 6, 4]) { pq.push(x); if (pq.h.length > 2) pq.pop(); }
console.log('2nd Largest:', pq.peek());`,
        expectedOutput: `2nd Largest: 5`,
        lineByLine: [
          { line: 'if (pq.h.length > 2) pq.pop();', explanation: 'Evicts smaller elements immediately so only top-2 (`5, 6`) remain!' },
          { line: 'console.log(\'2nd Largest:\', pq.peek());', explanation: 'Min-Heap root (`5`) is the exact 2nd largest in `O(N log K)` time & `O(K)` RAM!' }
        ],
        exercise: {
          title: 'Connect Ropes / Huffman Minimum Cost',
          question: 'Repeatedly merge the two smallest ropes from `[4, 3, 2, 6]` using a Min-Heap and log minimum total cost (`29`).',
          requirements: ['Use greedy Min-Heap popping two smallest, pushing sum back (`O(N log N)`)'],
          starterCode: `function minRopeCost(ropes) {\n  // push all into MinHeap, loop while size > 1 summing smallest pair\n}\nconsole.log(minRopeCost([4, 3, 2, 6]));`,
          hint: 'Steps: `(2+3)=5` [cost 5], `(4+5)=9` [cost +9=14], `(6+9)=15` [cost +15=29].',
          testCases: [{ input: '', expectedOutput: '29' }],
          solutionCode: `function minRopeCost(ropes) {\n  const h = [];\n  const push = (x) => { h.push(x); let i = h.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (h[p] <= h[i]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };\n  const pop = () => { const t = h[0], last = h.pop(); if (h.length) { h[0] = last; let i = 0; while (true) { let s = i, l = 2*i+1, r = 2*i+2; if (l < h.length && h[l] < h[s]) s = l; if (r < h.length && h[r] < h[s]) s = r; if (s === i) break; [h[i], h[s]] = [h[s], h[i]]; i = s; } } return t; };\n  for (const r of ropes) push(r);\n  let cost = 0;\n  while (h.length > 1) { const s = pop() + pop(); cost += s; push(s); }\n  return cost;\n}\nconsole.log(minRopeCost([4, 3, 2, 6]));`,
          solutionExplanation: 'Optimal Huffman greedy merging combines smallest pairs first in `O(N log N)`.'
        },
        mcqs: [
          { q: 'Memory complexity to find the **Top 5** highest scores out of a stream of **100,000,000** events?', opts: ['`O(N)` sorting all 100M', '**`O(K)` (`K = 5` slots in a Min-Heap)**!', '`O(N log N)`', '`O(N^2)`'], ans: 1, exp: 'Keep only 5 items in RAM at any instant!' },
          { q: 'Why pick a **Min-Heap** (NOT Max-Heap!) to compute the **K-th Largest** item?', opts: ['Simpler code', 'Min-Heap root exposes the **weakest of the top-K winners** in `O(1)` so larger newcomers kick it out cleanly!', 'Max-Heap is `O(N)`', 'Sorts descending'], ans: 1, exp: 'Invert heap polarity relative to target (`Min` for Top-K Largest, `Max` for Top-K Smallest).' },
          { q: 'Time complexity of `peek()`, `push()`, and `pop()` on an `N`-element Binary Heap?', opts: ['`O(1)`, `O(1)`, `O(1)`', '**`O(1)`, `O(log N)`, `O(log N)`**', '`O(log N)`, `O(N)`, `O(N)`', '`O(N)`, `O(log N)`, `O(1)`'], ans: 1, exp: 'Complete binary tree height is strictly `floor(log2 N)`.' },
          { q: 'In **Two-Heaps Streaming Median**, which elements belong in the **Max-Heap** vs **Min-Heap**?', opts: ['Odd vs Even', 'Smaller half (`<= median`) sits in Max-Heap; larger half (`>= median`) sits in Min-Heap!', 'Both sorted arrays', 'Negative vs positive'], ans: 1, exp: 'Exposes both middle boundary candidates cleanly in `O(1)`.' },
          { q: 'Does a Binary Heap guarantee that `arr[1] < arr[2]` (left child smaller than right child) or full sorted order?', opts: ['Yes, fully sorted array', '**No!** Heap invariant enforces ONLY `parent <= children` — sibling order is unconstrained!', 'Only on leaf nodes', 'Only when balanced'], ans: 1, exp: 'Use BST (`In-Order`) for full sorted iteration, Heap for fast min/max extraction.' }
        ]
      },
      {
        id: 'dsa-trie-prefix-tree',
        title: 'Trie (Prefix Tree): Autocomplete & Word Dictionary',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['O(L) word length lookup (independent of N!)', 'children Map + isEnd boolean flag', 'insert / search / startsWith', 'Wildcard search (.) & Word Search II pruning'],
        shortSummary: 'Store dictionaries in character-branched **Tries** so `search`, `insert`, and `startsWith` run in `O(L)` word length completely independent of dictionary size!',
        whyImportant: 'Checking if 1,000 prefixes exist inside a 500,000-word dictionary via a Trie inspects strictly `L` characters per query with instant shared prefix compression.',
        realWorldUse: 'IDE/search autocomplete bars, IP CIDR longest-prefix routers, spellcheckers, and Word Search grids.',
        explanation: [
          'Each Trie node holds `{ children: Map / [26], isEnd: false }`. Starting from `root`, walk character-by-character creating missing child edges.',
          '`search("app")` requires reaching the final node AND seeing **`node.isEnd === true`** (preventing false positives on `"apple"` when only `"apple"` was inserted!), whereas `startsWith("app")` returns `true` immediately!'
        ],
        howItWorks: 'Dry run inserting `"car"` and `"cat"`: shares `root -> c -> a` prefix, branching strictly at `r (isEnd=true)` vs `t (isEnd=true)`.',
        syntax: 'if (!cur.children.has(ch)) cur.children.set(ch, new TrieNode());\ncur = cur.children.get(ch);',
        keyRules: [
          'Mark `cur.isEnd = true` ONLY on the terminal node of an actual inserted word',
          'Remember `search` checks `cur.isEnd`, while `startsWith` returns `true` for any valid prefix path',
          'In 2D grid **Word Search II**, passing Trie nodes downward prunes dead board directions instantaneously!'
        ],
        commonMistakes: [
          'Returning `true` in `search(word)` without checking `cur.isEnd` (falsely matching substrings of longer words!)',
          'Allocating `new Array(26)` across sparse massive Unicode dictionaries instead of compact `Map` / `{}` children'
        ],
        terminology: [
          { term: 'Prefix Sharing', definition: 'Merging identical leading characters (`app-le`, `app-ly`) onto shared upper Trie paths.' },
          { term: 'Terminal Flag (isEnd)', definition: 'Node boolean distinguishing a complete dictionary word from an intermediate prefix.' }
        ],
        code: `class Trie {
  constructor() { this.root = { c: new Map(), end: false }; }
  insert(w) {
    let cur = this.root;
    for (const ch of w) {
      if (!cur.c.has(ch)) cur.c.set(ch, { c: new Map(), end: false });
      cur = cur.c.get(ch);
    }
    cur.end = true;
  }
  _walk(p) {
    let cur = this.root;
    for (const ch of p) { if (!cur.c.has(ch)) return null; cur = cur.c.get(ch); }
    return cur;
  }
  search(w) { return Boolean(this._walk(w)?.end); }
  startsWith(p) { return this._walk(p) !== null; }
}
const tr = new Trie();
tr.insert('apple');
console.log(tr.search('app'), tr.startsWith('app'), tr.search('apple'));`,
        expectedOutput: `false true true`,
        lineByLine: [
          { line: 'search(w) { return Boolean(this._walk(w)?.end); }', explanation: 'Requires exact terminal `end` flag (`app` -> `false`, `apple` -> `true`).' },
          { line: 'startsWith(p) { return this._walk(p) !== null; }', explanation: 'Matches any complete prefix path (`app` -> `true`).' }
        ],
        exercise: {
          title: 'Count Words Matching Prefix in Trie',
          question: 'Extend Trie nodes with `passCount` so inserting `["code","coder","codec","dart"]` prints `countPrefix("cod") = 3`.',
          requirements: ['Increment `cur.pass++` on every node visited during `insert` (`O(L)` query!)'],
          starterCode: `class CountTrie {\n  // store count per node on insert and query in O(L)\n}\nconst ct = new CountTrie();\nfor (const w of ['code', 'coder', 'codec', 'dart']) ct.insert(w);\nconsole.log(ct.countPrefix('cod'), ct.countPrefix('da'));`,
          hint: 'Walk `p` down to terminal prefix node and read `cur ? cur.count : 0`.',
          testCases: [{ input: '', expectedOutput: '3 1' }],
          solutionCode: `class CountTrie {\n  constructor() { this.root = { c: new Map(), count: 0 }; }\n  insert(w) { let cur = this.root; for (const ch of w) { if (!cur.c.has(ch)) cur.c.set(ch, { c: new Map(), count: 0 }); cur = cur.c.get(ch); cur.count++; } }\n  countPrefix(p) { let cur = this.root; for (const ch of p) { if (!cur.c.has(ch)) return 0; cur = cur.c.get(ch); } return cur.count; }\n}\nconst ct = new CountTrie();\nfor (const w of ['code', 'coder', 'codec', 'dart']) ct.insert(w);\nconsole.log(ct.countPrefix('cod'), ct.countPrefix('da'));`,
          solutionExplanation: 'Answers live autocomplete prefix tallies in strictly `O(L)` prefix length.'
        },
        mcqs: [
          { q: 'Time complexity of `trie.startsWith(prefix)` for prefix length `L` across `N = 1,000,000` words?', opts: ['`O(N)`', '`O(N * L)`', '**`O(L)`** (completely independent of dictionary word count `N`!)', '`O(log N)`'], ans: 2, exp: 'Only traverses at most `L` character edges.' },
          { q: 'How does a Trie beat a Hash Set (`Set<string>`) for autocomplete suggestions (`"cod..."`)?', opts: ['Uses fewer bytes always', 'Hash Set CANNOT list keys sharing a prefix without scanning all `N` keys (`O(N)`); Trie jumps straight to prefix subtree!', 'Hashes faster', 'No collision ever'], ans: 1, exp: 'Tries excel on prefix range/wildcard queries; Sets win on exact match RAM footprint.' },
          { q: 'Bug if `trie.search("app")` skips checking `cur.end === true` after `"apple"` was inserted?', opts: ['Throws error', 'Returns `true` falsely for `"app"` even though only `"apple"` exists in dictionary!', 'Deletes `"apple"`', 'Breaks `startsWith`'], ans: 1, exp: 'Prefix nodes exist without necessarily terminating full words.' },
          { q: 'Best Trie node representation for a sparse multilingual dictionary where most nodes only have 1–2 children?', opts: ['256-slot array per node', '**`Map<char, Node>`** (allocating only actually used edges)', 'Sorted array of 1M words', 'Doubly linked list'], ans: 1, exp: 'Avoids massive sparse pointer-array memory bloat!' },
          { q: 'How can **Binary Bitwise Trie** find the maximum `XOR` pair across `N` 32-bit numbers in `O(32 * N)`?', opts: ['Sort bits', 'Walk bits MSB (`31`) down to LSB (`0`), greedily picking the **opposite bit** branch (`1 - bit`) at every depth!', 'Use BFS', 'Hash prefixes'], ans: 1, exp: 'Bitwise Tries maximize XOR bit-by-bit from the most significant bit!' }
        ]
      },
      {
        id: 'dsa-union-find',
        title: 'Disjoint Set (Union-Find) with Path Compression & Rank',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['parent[x] tree forest', 'Path Compression in find(x)', 'Union by Rank / Size', 'Cycle detection & Kruskal MST connectivity'],
        shortSummary: 'Merge dynamic connected components and test connectivity in **near-O(1) (`alpha(N)`)** amortized time using Path Compression + Union by Rank.',
        whyImportant: 'Kruskal’s Minimum Spanning Tree, Accounts Merge, Redundant Connection cycle checks, and dynamic connectivity rely directly on DSU.',
        realWorldUse: 'Social friend-circle clustering, image pixel flood-region merging, and network redundancy checks.',
        explanation: [
          'Maintain `parent[i] = i` for every element. `find(x)` flattens the tree lazily via **Path Compression** (`parent[x] = find(parent[x])`) so future queries jump straight to the root in 1 hop!',
          '**Union by Size/Rank** always attaches the smaller tree under the taller/larger root, preventing tall chains. Combined, `M` operations run in `O(M * alpha(N))` (~Inverse Ackermann `<= 4` steps for any practical universe size!).'
        ],
        howItWorks: 'Dynamic cycle check: before `union(u, v)`, if `find(u) === find(v)` ALREADY holds, edge `(u, v)` closes a **cycle** immediately!',
        syntax: 'const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));',
        keyRules: [
          'Combine BOTH **Path Compression** (`find`) AND **Union by Size/Rank** for optimal `O(alpha(N))` bounds',
          'Return boolean `true` if `union(u, v)` merged two distinct sets, `false` if already connected (cycle detected!)',
          'Note DSU handles edge additions in `O(1)`, NOT arbitrary dynamic edge deletions'
        ],
        commonMistakes: [
          'Comparing raw `parent[u] === parent[v]` instead of `find(u) === find(v)` (misses un-flattened root changes!)',
          'Setting `p[u] = v` blindly instead of linking **`p[rootU] = rootV`** (disconnects half the component!)'
        ],
        terminology: [
          { term: 'Path Compression', definition: 'Wiring visited nodes straight to the root during `find(x)` so future lookups flatten to 1 hop.' },
          { term: 'Inverse Ackermann alpha(N)', definition: 'Ultra-slow-growing bound (`<= 5` even at `N = 2^65536`), effectively constant `O(1)`.' }
        ],
        code: `class DSU {
  constructor(n) {
    this.p = Array.from({ length: n }, (_, i) => i);
    this.sz = new Array(n).fill(1);
    this.components = n;
  }
  find(x) { return this.p[x] === x ? x : (this.p[x] = this.find(this.p[x])); }
  union(a, b) {
    let ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    if (this.sz[ra] < this.sz[rb]) [ra, rb] = [rb, ra];
    this.p[rb] = ra;
    this.sz[ra] += this.sz[rb];
    this.components--;
    return true;
  }
}
const dsu = new DSU(4);
console.log(dsu.union(0, 1), dsu.union(1, 2), dsu.union(0, 2), 'comps:', dsu.components);`,
        expectedOutput: `true true false comps: 2`,
        lineByLine: [
          { line: 'if (ra === rb) return false;', explanation: 'Detects redundant cycle edge `(0, 2)` instantly!' },
          { line: 'this.p[rb] = ra; this.sz[ra] += this.sz[rb];', explanation: 'Attaches smaller component directly under larger root.' }
        ],
        exercise: {
          title: 'Find Cycle-Causing Redundant Edge',
          question: 'Given edges `[[0,1],[1,2],[2,3],[0,2]]` on 4 nodes, log the first edge that forms a cycle (`"0,2"`).',
          requirements: ['Use `union(u, v)` returning `false` cleanly'],
          starterCode: `function firstCycleEdge(n, edges) {\n  // return first redundant [u, v]\n}\nconsole.log(firstCycleEdge(4, [[0,1],[1,2],[2,3],[0,2]]).join(','));`,
          hint: 'Return `[u, v]` on the very first `dsu.union(u, v) === false`!',
          testCases: [{ input: '', expectedOutput: '0,2' }],
          solutionCode: `function firstCycleEdge(n, edges) {\n  const p = Array.from({ length: n }, (_, i) => i);\n  const find = (x) => (p[x] === x ? x : (p[x] = find(p[x])));\n  for (const [u, v] of edges) { const ru = find(u), rv = find(v); if (ru === rv) return [u, v]; p[rv] = ru; }\n  return [];\n}\nconsole.log(firstCycleEdge(4, [[0,1],[1,2],[2,3],[0,2]]).join(','));`,
          solutionExplanation: 'Edges `(0,1)`, `(1,2)`, `(2,3)` connect 4 nodes into 1 tree; `(0,2)` closes the cycle!'
        },
        mcqs: [
          { q: 'Bug when implementing DSU `union(a, b)` as `p[a] = find(b)` instead of **`p[find(a)] = find(b)`**?', opts: ['Slow speed', 'Orphans node `a`’s existing root & sibling nodes instead of merging both entire sets!', 'Stack overflow', 'Fails on `0`'], ans: 1, exp: 'Always link **roots (`ra`, `rb`)**, never raw nodes!' },
          { q: 'Why NEVER compare `parent[a] === parent[b]` directly to check connectivity?', opts: ['Slow check', '`parent[a]` may point to an outdated intermediate parent until **`find(a)`** resolves the true root!', 'Only works for `a < b`', 'Breaks path compression'], ans: 1, exp: 'Always compare `find(a) === find(b)`.' },
          { q: 'Amortized time per DSU `find`/`union` operation using **Path Compression + Union by Size/Rank**?', opts: ['`O(N)`', '`O(log N)`', '**`O(alpha(N))` (~`O(1)` practically)**', '`O(N log N)`'], ans: 2, exp: 'Inverse Ackermann stays `<= 4` for all computable data sizes.' },
          { q: 'Classic graph algorithm pairing sorted edge weights directly with DSU cycle detection?', opts: ['Dijkstra', '**Kruskal’s Minimum Spanning Tree (MST)**', 'Bellman-Ford', 'Floyd-Warshall'], ans: 1, exp: 'Greedily adds cheapest edges whenever `union(u, v)` succeeds!' },
          { q: 'Why can’t standard DSU handle arbitrary dynamic **edge deletions** cleanly in `O(1)`?', opts: ['Array fixed size', 'Path Compression permanently erases the original un-compressed parent edge structure needed to split!', 'Too much RAM', 'Missing rank'], ans: 1, exp: 'Edge deletions require offline Link-Cut Trees or Segment-Tree-over-Time rollback DSU.' }
        ]
      },
      {
        id: 'dsa-segment-fenwick',
        title: 'Segment Tree & Fenwick Tree (BIT) Range Queries',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Advanced',
        estimatedMinutes: 19,
        subtopics: ['O(log N) point update + range query', 'Fenwick BIT bit-trick (i & -i)', 'Segment Tree recursive / iterative build', 'Range Sum / Min / Max'],
        shortSummary: 'Handle interleaved dynamic updates and range queries (`sum`, `min`, `max`) in strictly `O(log N)` using Segment Trees and compact Fenwick BITs.',
        whyImportant: 'Prefix Sums handle static arrays (`O(N)` rebuild on update!); Segment Trees & Fenwick BITs solve dynamic live leaderboards and telemetry in `O(log N)`.',
        realWorldUse: 'Real-time order-book volume totals, gaming leaderboard rank counts, and dynamic range-min alerts.',
        explanation: [
          'A **Fenwick Tree (Binary Indexed Tree / BIT)** stores partial sums inside a flat **`N + 1` array** (1-indexed!). Move UP for updates via **`i += i & -i`** and DOWN for prefix sums via **`i -= i & -i`**, yielding tiny constant-factor `O(log N)` sums with **half the memory** of a Segment Tree!',
          'A **Segment Tree (`4 * N` or iterative `2 * N` array)** works on ANY associative operator — including **`min`**, **`max`**, **`gcd`**, and **Lazy Range Additions** — where Fenwick BIT cannot easily invert `min`/`max`!'
        ],
        howItWorks: 'Iterative 2N Segment Tree stores leaves at `[n..2n-1]` and internal merged parents at `[1..n-1]`, avoiding recursion overhead!',
        syntax: 'for (let i = idx + 1; i <= n; i += i & -i) bit[i] += delta;\nfor (let i = r + 1; i > 0; i -= i & -i) sum += bit[i];',
        keyRules: [
          'Fenwick BIT indices MUST be **1-indexed** (`0` loops infinitely on `i += 0 & -0`)!',
          'Prefer **Fenwick BIT** for invertible **point-update + range-sum**; pick **Segment Tree** for **`min`/`max`/`gcd` or Lazy Range Updates**',
          'Size recursive Segment Tree arrays safely at `4 * N` (or `2 * N` strictly for bottom-up iterative Segment Trees)'
        ],
        commonMistakes: [
          'Passing 0-indexed `i = 0` directly into a Fenwick `while (i <= n) i += i & -i` (`0 & -0 === 0` -> infinite loop!)',
          'Using a Fenwick Tree for arbitrary Range Minimum Queries with updates (cannot subtract min cleanly on `[l..r]`!)'
        ],
        terminology: [
          { term: 'Lowest Set Bit (i & -i)', definition: 'Bitwise isolation extracting the smallest power-of-two step size managed by BIT node `i`.' },
          { term: 'Lazy Propagation', definition: 'Deferring Segment Tree range updates (`add +5 to [L..R]`) inside pending child flags for `O(log N)` range updates.' }
        ],
        code: `class Fenwick {
  constructor(n) { this.n = n; this.bit = new Array(n + 1).fill(0); }
  add(idx0, delta) { for (let i = idx0 + 1; i <= this.n; i += i & -i) this.bit[i] += delta; }
  prefix(idx0) { let s = 0; for (let i = idx0 + 1; i > 0; i -= i & -i) s += this.bit[i]; return s; }
  range(l, r) { return this.prefix(r) - (l > 0 ? this.prefix(l - 1) : 0); }
}
const fw = new Fenwick(5);
[2, 4, 5, 7, 1].forEach((v, i) => fw.add(i, v));
fw.add(2, 5); // index 2 becomes 5+5=10
console.log('Sum(1..3):', fw.range(1, 3));`,
        expectedOutput: `Sum(1..3): 21`,
        lineByLine: [
          { line: 'for (let i = idx0 + 1; i <= this.n; i += i & -i)', explanation: 'Converts 0-based index cleanly to 1-based and climbs BIT powers.' },
          { line: 'fw.add(2, 5); console.log(\'Sum(1..3):\', fw.range(1, 3));', explanation: 'Adds delta in `O(log N)` and returns `4 + 10 + 7 = 21`!' }
        ],
        exercise: {
          title: 'Bottom-Up Iterative Segment Tree (Range Max)',
          question: 'Build a `2*N` iterative Range-Max Segment Tree on `[3, 9, 2, 7, 5]`, update index `2` from `2 -> 12`, and query `max(1..4)` (`12`).',
          requirements: ['Use `2 * N` flat bottom-up Segment Tree (`O(N)` build, `O(log N)` update/query)'],
          starterCode: `function segTreeMaxDemo() {\n  // build leaves at [n..2n-1], pull parents [n-1..1]\n}\nconsole.log(segTreeMaxDemo());`,
          hint: 'Query `[l, r]` (0-indexed inclusive -> `l += n; r += n + 1`): while `l < r`, if `l & 1` include `tree[l++]`, if `r & 1` include `tree[--r]`, halve both!',
          testCases: [{ input: '', expectedOutput: '12' }],
          solutionCode: `function segTreeMaxDemo() {\n  const a = [3, 9, 2, 7, 5], n = a.length, t = new Array(2 * n).fill(-Infinity);\n  for (let i = 0; i < n; i++) t[n + i] = a[i];\n  for (let i = n - 1; i > 0; i--) t[i] = Math.max(t[i << 1], t[(i << 1) | 1]);\n  let pos = 2 + n; t[pos] = 12;\n  for (pos >>= 1; pos > 0; pos >>= 1) t[pos] = Math.max(t[pos << 1], t[(pos << 1) | 1]);\n  let l = 1 + n, r = 4 + n + 1, ans = -Infinity;\n  while (l < r) { if (l & 1) ans = Math.max(ans, t[l++]); if (r & 1) ans = Math.max(ans, t[--r]); l >>= 1; r >>= 1; }\n  return ans;\n}\nconsole.log(segTreeMaxDemo());`,
          solutionExplanation: 'Executes fast iterative Range Max query over updated `[9, 12, 7, 5]` returning `12` cleanly.'
        },
        mcqs: [
          { q: 'Why MUST Fenwick Tree (`BIT`) indices stay **1-based (`1..N`)** inside `i += i & -i`?', opts: ['Style choice', 'At `i = 0`, `0 + (0 & -0) = 0` spins in an **infinite loop**!', 'Negative values fail', 'JS arrays start at 1'], ans: 1, exp: 'Adding `+1` safely converts 0-indexed caller APIs cleanly.' },
          { q: 'When MUST you pick a **Segment Tree** over a **Fenwick BIT**?', opts: ['Static sums only', 'Dynamic **Range Minimum / Maximum / GCD queries or Lazy Range Assignments** (non-invertible ops)!', 'Single element lookups', 'Smaller memory'], ans: 1, exp: 'Fenwick relies on invertible `prefix(r) - prefix(l - 1)` subtractions.' },
          { q: 'Memory footprint of a Fenwick BIT vs a recursive pointer/array Segment Tree on size `N`?', opts: ['Both `4N`', '**BIT: `N + 1` ints**; recursive array SegTree: **`4N` ints** (iterative bottom-up SegTree uses `2N`)', 'BIT: `N^2`', 'Both `2N`'], ans: 1, exp: 'BIT wins memory efficiency and simplicity when applicable.' },
          { q: 'Exact bitwise identity `i & -i` (`6 = 0110b -> 2 = 0010b`) computes what?', opts: ['Highest power of 2', '**Lowest set bit (LSB)** of `i` in two’s complement!', 'Bitwise inverse', 'Modulo 2'], ans: 1, exp: 'Drives BIT climb (`+`) and prefix descent (`-`) cleanly.' },
          { q: 'Complexity of updating 1 item AND querying any range `[L..R]` in both Segment Trees & Fenwick BITs?', opts: ['`O(N)`', '**`O(log N)`** (`O(N)` build once upfront)', '`O(1)`', '`O(N log N)`'], ans: 1, exp: 'Handles 200,000 mixed updates + queries comfortably under 1 second.' }
        ]
      },
      {
        id: 'dsa-graph-bfs',
        title: 'Graph Representation, BFS & DFS Grid Traversal',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Adjacency List vs Adjacency Matrix', 'Breadth-First Search unweighted shortest path', 'Visited-on-enqueue rule!', 'Number of Islands grid traversal'],
        shortSummary: 'Model networks as Adjacency Lists (`O(V + E)`), run **Breadth-First Search** for shortest hop distance, and traverse 2D grids without revisiting cells.',
        whyImportant: 'Marking `visited` **AFTER popping** instead of **right upon enqueueing** causes duplicate pushes to explode exponentially on dense graphs!',
        realWorldUse: 'Social network degrees of separation, GPS grid routing, flood-fill tools, and web crawlers.',
        explanation: [
          'Real sparse graphs (`E << V^2`) belong in **Adjacency Lists** (`O(V + E)` space) rather than `V x V` Matrices (`O(V^2)` memory blows up past `V > 10^4`!).',
          'For **Unweighted Shortest Path**, **BFS** visits vertices strictly in distance layers `0, 1, 2, ...` (`O(V + E)`). **Mark `visited.add(neighbor)` AT THE MOMENT YOU ENQUEUE IT**, never after popping!'
        ],
        howItWorks: 'Grid DFS/BFS explores 4 cardinal neighbors `[[1,0],[-1,0],[0,1],[0,-1]]` skipping out-of-bounds or water/`visited` cells.',
        syntax: 'for (const nb of adj[u]) if (!seen.has(nb)) { seen.add(nb); dist[nb] = dist[u] + 1; q.push(nb); }',
        keyRules: [
          'Always mark `seen.add(nb)` **immediately BEFORE `q.push(nb)`** in BFS so peers never re-queue the same node!',
          'Use **Adjacency Lists** (`O(V + E)`) for sparse graphs and large grids',
          'Remember undirected edges `[u, v]` require appending BOTH `adj[u].push(v)` AND `adj[v].push(u)`'
        ],
        commonMistakes: [
          'Adding `visited` only after popping `q[head++]` (causes massive memory/TLE spikes on cyclic grids!)',
          'Checking BFS instead of DFS/Dijkstra blindly when edge weights differ (`[1, 10]` vs `[2, 2, 2]`)'
        ],
        terminology: [
          { term: 'Adjacency List', definition: 'Array/Map storing only actual outgoing neighbor edges per vertex (`O(V + E)`).' },
          { term: 'Multi-Source BFS', definition: 'Seeding queue with ALL initial `0`-distance origins simultaneously (e.g. Rotting Oranges, nearest zero).' }
        ],
        code: `function shortestHops(n, edges, src, dst) {
  const adj = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
  const dist = new Array(n).fill(-1), q = [src];
  dist[src] = 0;
  for (let head = 0; head < q.length; head++) {
    const u = q[head];
    if (u === dst) return dist[u];
    for (const v of adj[u]) {
      if (dist[v] === -1) { dist[v] = dist[u] + 1; q.push(v); }
    }
  }
  return -1;
}
console.log('Hops:', shortestHops(5, [[0,1],[0,2],[1,3],[2,4],[3,4]], 0, 4));`,
        expectedOutput: `Hops: 2`,
        lineByLine: [
          { line: 'if (dist[v] === -1) { dist[v] = dist[u] + 1; q.push(v); }', explanation: 'Marks distance + visited BEFORE pushing `v`, guaranteeing each vertex queues once (`0->2->4` = 2 hops).' }
        ],
        exercise: {
          title: 'Count Islands via Grid DFS',
          question: 'Count connected `"1"` land islands (4-directional) in `[["1","1","0"],["0","1","0"],["1","0","1"]]` and log `3`.',
          requirements: ['Sink visited land cells to `"0"` in `O(R * C)` time'],
          starterCode: `function countIslands(grid) {\n  // DFS sink 4 neighbors on each '1'\n}\nconsole.log(countIslands([['1','1','0'],['0','1','0'],['1','0','1']]));`,
          hint: 'Clone/mutate `"1" -> "0"` on entry before checking 4 neighbors so cycles never revisit.',
          testCases: [{ input: '', expectedOutput: '3' }],
          solutionCode: `function countIslands(grid) {\n  const R = grid.length, C = grid[0].length;\n  const dfs = (r, c) => {\n    if (r < 0 || r >= R || c < 0 || c >= C || grid[r][c] !== '1') return;\n    grid[r][c] = '0';\n    dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);\n  };\n  let count = 0;\n  for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (grid[r][c] === '1') { count++; dfs(r, c); }\n  return count;\n}\nconsole.log(countIslands([['1','1','0'],['0','1','0'],['1','0','1']]));`,
          solutionExplanation: 'Marks land components visited immediately (`O(R * C)`).'
        },
        mcqs: [
          { q: 'Catastrophic bug if BFS marks `visited.add(u)` **AFTER popping** instead of **BEFORE pushing** neighbors?', opts: ['Misses target', 'Same node gets pushed repeatedly by multiple parents on the same level, exploding memory/time on cyclic graphs!', 'Always `O(1)`', 'Sorts distances backward'], ans: 1, exp: 'On a 100x100 grid, marking on pop can enqueue exponential duplicates!' },
          { q: 'Space complexity of an **Adjacency Matrix** vs **Adjacency List** for a road network with `V = 100,000` intersections and `E = 250,000` roads?', opts: ['Matrix smaller', 'Matrix needs `10^10` cells (**~10 GB OOM!**); Adjacency List takes **~`O(V + E)` (<10 MB)**!', 'Both `O(E)`', 'Both `O(V)`'], ans: 1, exp: 'Reserve Matrices strictly for dense tiny graphs (`V <= 1,000`).' },
          { q: 'When does unweighted **BFS** FAIL to return the minimum-cost path?', opts: ['Undirected graphs', 'Graphs with **non-uniform positive/negative edge weights** (where 3 cheap hops sum less than 1 expensive edge!)', 'Disconnected graphs', 'Cyclic graphs'], ans: 1, exp: 'Use **Dijkstra** (`>= 0` weights) or **0-1 BFS** (`{0, 1}` weights) for weighted graphs!' },
          { q: 'How does **Multi-Source BFS** solve "nearest hospital distance for EVERY city cell" in one `O(R*C)` pass?', opts: ['Run `K` separate BFS sweeps (`O(K*R*C)`)', 'Enqueue **ALL hospitals simultaneously** at `dist = 0` before starting the single BFS loop!', 'Run Floyd-Warshall', 'Run Greedy DP'], ans: 1, exp: 'Wavefronts radiate evenly from every source simultaneously.' },
          { q: 'Time complexity of BFS / DFS traversing a connected Adjacency List graph (`V` nodes, `E` edges)?', opts: ['`O(V * E)`', '**`O(V + E)`**', '`O(V^2)`', '`O(E log V)`'], ans: 1, exp: 'Visits every vertex once and scans each edge list entry once (twice if undirected).' }
        ]
      },
      {
        id: 'dsa-dijkstra-bellman-topo',
        title: 'Dijkstra, Bellman-Ford, Topological Sort & MST Overview',
        chapterTitle: 'Chapter 4: Trees & Graphs',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Dijkstra Min-Heap (non-negative weights)', 'Stale heap entry skip `d > dist[u]`', 'Kahn Topological Sort (DAG indegrees)', 'Bellman-Ford negative edges & Kruskal MST'],
        shortSummary: 'Compute weighted shortest paths (**Dijkstra** / **Bellman-Ford**), schedule dependencies (**Kahn Topological Sort**), and wire minimum-cost networks (**MST**).',
        whyImportant: 'These four algorithms cover nearly every advanced graph problem in systems engineering and interviews.',
        realWorldUse: 'Package build dependency resolution (Topo Sort), GPS shortest routes (Dijkstra), and telecom cable layout (MST).',
        explanation: [
          '**Dijkstra** (`O((V + E) log V)`) pops the closest unsettled node from a Min-Heap and relaxes outgoing edges (`dist[u] + w < dist[v]`). Remember two critical rules: (1) **NO negative edge weights** (greedy freeze breaks — use **Bellman-Ford** `O(V * E)` instead!), and (2) skip stale duplicate heap entries via `if (d > dist[u]) continue;`!',
          '**Kahn Topological Sort** tracks `indegree[v]`: push `0`-indegree nodes into a queue, pop & decrement neighbor indegrees; if visited count `< V`, a **dependency cycle** exists!'
        ],
        howItWorks: 'Dry run Kahn Topo on `0->1, 0->2, 1->3, 2->3`: indegrees `[0, 1, 1, 2]` -> queue `[0]` -> pops `0`, pushes `1, 2` -> pops `1`, pops `2` -> pushes `3` -> `[0, 1, 2, 3]`!',
        syntax: 'if (d > dist[u]) continue; // skip outdated PQ item\nfor (const [v, w] of adj[u]) if (dist[u] + w < dist[v]) ...',
        keyRules: [
          'NEVER run Dijkstra on graphs with **negative edge weights** — pick **Bellman-Ford** (`V-1` relaxations) cleanly',
          'Skip stale entries (`if (d > dist[u]) continue;`) right after popping Dijkstra’s Priority Queue',
          'Verify `order.length === numCourses` after Kahn’s BFS to catch cyclic deadlocks cleanly'
        ],
        commonMistakes: [
          'Forgetting `if (d > dist[u]) continue;` in Dijkstra, wasting re-scans of edges',
          'Running Topological Sort on a cyclic graph without checking `visitedCount === N`'
        ],
        terminology: [
          { term: 'Edge Relaxation', definition: 'Updating `dist[v] = dist[u] + w` whenever going through `u` beats the best known distance to `v`.' },
          { term: 'Topological Ordering (DAG)', definition: 'Linear ordering of Directed Acyclic Graph vertices such that every edge `u -> v` puts `u` before `v`.' }
        ],
        code: `function kahnTopo(n, edges) {
  const adj = Array.from({ length: n }, () => []), indeg = new Array(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }
  const q = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  const order = [];
  for (let h = 0; h < q.length; h++) {
    const u = q[h]; order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order.length === n ? order : [];
}
console.log('Order:', kahnTopo(4, [[0,1],[0,2],[1,3],[2,3]]).join('->'));`,
        expectedOutput: `Order: 0->1->2->3`,
        lineByLine: [
          { line: 'for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }', explanation: 'Builds prerequisite count per node.' },
          { line: 'for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);', explanation: 'Unlocks downstream tasks once all upstream prerequisites finish (`0->1->2->3`).' }
        ],
        exercise: {
          title: 'Dijkstra Single-Source Shortest Paths',
          question: 'Run Dijkstra from node `0` on directed weighted edges `[[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,5]]` (`4` nodes) and log `"0,3,1,4"`.',
          requirements: ['Use Min-Heap + stale check `d > dist[u]` cleanly'],
          starterCode: `function dijkstra(n, edges, src) {\n  // return dist array\n}\nconsole.log(dijkstra(4, [[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,5]], 0).join(','));`,
          hint: 'Path `0 -> 2 (1) -> 1 (1+2=3) -> 3 (3+1=4)` gives distances `[0, 3, 1, 4]`!',
          testCases: [{ input: '', expectedOutput: '0,3,1,4' }],
          solutionCode: `function dijkstra(n, edges, src) {\n  const adj = Array.from({ length: n }, () => []), dist = new Array(n).fill(Infinity), h = [];\n  for (const [u, v, w] of edges) adj[u].push([v, w]);\n  const push = (x) => { h.push(x); let i = h.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (h[p][0] <= h[i][0]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };\n  const pop = () => { const t = h[0], last = h.pop(); if (h.length) { h[0] = last; let i = 0; while (true) { let s = i, l = 2*i+1, r = 2*i+2; if (l < h.length && h[l][0] < h[s][0]) s = l; if (r < h.length && h[r][0] < h[s][0]) s = r; if (s === i) break; [h[i], h[s]] = [h[s], h[i]]; i = s; } } return t; };\n  dist[src] = 0; push([0, src]);\n  while (h.length) {\n    const [d, u] = pop();\n    if (d > dist[u]) continue;\n    for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; push([dist[v], v]); }\n  }\n  return dist;\n}\nconsole.log(dijkstra(4, [[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,5]], 0).join(','));`,
          solutionExplanation: 'Discovers shorter path `0->2->1->3` (`4`) cleanly overriding direct `0->1` (`4`) + `0->2->3` (`6`).'
        },
        mcqs: [
          { q: 'Why MUST **Dijkstra’s algorithm** NOT be used when edge weights can be **negative** (`w < 0`)?', opts: ['Infinite loop always', 'Dijkstra permanently freezes settled minimum vertices assuming distances only increase along remaining edges — a later negative edge can refute a frozen distance!', 'Heap crashes', 'Only works on trees'], ans: 1, exp: 'Use **Bellman-Ford** (`O(V*E)`) for negative weights (also detects negative cycles on pass `V`!).' },
          { q: 'Exact time complexity of Min-Heap **Dijkstra** on a sparse Adjacency List graph (`V` vertices, `E` edges)?', opts: ['`O(V^2)`', '**`O((V + E) log V)`**', '`O(V * E)`', '`O(V + E)`'], ans: 1, exp: 'Each edge pushes at most once into the binary heap (`O(log V)`).' },
          { q: 'How does **Kahn’s Algorithm** prove a dependency graph contains a **Cycle** (`deadlock`)?', opts: ['Negative distances', 'Processed topological list length ends up **`< V` vertices** because cyclic nodes never drop to `indegree === 0`!', 'Empty stack', 'Exceeds 2 edges'], ans: 1, exp: 'Nodes inside cycles perpetually block each other’s indegrees `>= 1`.' },
          { q: 'Purpose of **`if (d > dist[u]) continue;`** right after popping `[d, u]` from Dijkstra’s PQ?', opts: ['Ignores `src`', 'Skips obsolete worse entries already superseded by a shorter path found earlier (`lazy deletion`)!', 'Stops negative weights', 'Sorts edges'], ans: 1, exp: 'Cleanly avoids writing decrease-key heap updates.' },
          { q: 'Best algorithm choosing edges to connect `N` islands at minimum total bridge cost (**MST**) vs shortest paths from city 0?', opts: ['Dijkstra for both', '**Kruskal / Prim (`MST`)** connects all nodes min-total-weight; **Dijkstra** minimizes root-to-each-node path sums!', 'DFS for both', 'Topo Sort for both'], ans: 1, exp: 'Minimum total tree weight (`MST`) is completely different from single-source shortest path trees (`SPT`)!' }
        ]
      }
    ]
  }
];
