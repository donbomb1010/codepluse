import type { CurriculumModule } from '../../types/curriculum';

export const extraDsaModules: CurriculumModule[] = [
  {
    id: 'dsa-advanced-structures',
    title: 'Module 5: Advanced Structures (Doubly/Circular Lists, Deque, AVL, Union-Find, Segment & Fenwick Trees)',
    description: 'Master specialized structures for range queries, self-balancing trees, and disjoint sets.',
    lessons: [
      {
        id: 'dsa-doubly-circular-list',
        stepNumber: 21,
        title: 'Doubly Linked List & Circular Linked List',
        chapterTitle: 'Chapter 21: Bidirectional & Ring Lists',
        subtopics: ['prev & next pointers', 'O(1) tail/middle removal', 'Circular tail.next = head', 'Deque operations'],
        shortSummary: 'Traverse forwards and backwards with Doubly Linked Lists and cycle cleanly with Circular Lists.',
        difficulty: 'Intermediate',
        levelNumber: 3,
        estimatedMinutes: 6,
        published: true,
        detailedExplanation: [
          'A Doubly Linked List stores both prev and next pointers per node, enabling O(1) deletion when given a node reference and O(1) push/pop at both ends (Deque).',
          'A Circular Linked List links the tail node back to head, ideal for round-robin schedulers and multiplayer turn rotation.'
        ],
        keyTakeaways: [
          'Doubly linked nodes require updating 4 pointer links on insert/remove.',
          'Sentinel dummy head/tail nodes eliminate null boundary edge cases.'
        ],
        complexity: { time: 'O(1) ends / O(n) search', space: 'O(n)' },
        realWorldUse: 'LRU Caches, browser Back/Forward history, OS round-robin task rings.',
        visualizer: 'linked-list',
        languageLabel: 'JavaScript',
        runnerKind: 'js',
        code: `class DNode {
  constructor(val) { this.val = val; this.prev = null; this.next = null; }
}
const a = new DNode(10), b = new DNode(20), c = new DNode(30);
a.next = b; b.prev = a; b.next = c; c.prev = b;
console.log("Forward:", a.next.val, "Backward:", c.prev.val);`,
        expectedOutput: `Forward: 20 Backward: 20`,
        variants: {
          javascript: {
            id: 'javascript',
            label: 'JavaScript',
            code: `class DNode {
  constructor(val) { this.val = val; this.prev = null; this.next = null; }
}
const a = new DNode(10), b = new DNode(20), c = new DNode(30);
a.next = b; b.prev = a; b.next = c; c.prev = b;
console.log("Forward:", a.next.val, "Backward:", c.prev.val);`,
            expectedOutput: `Forward: 20 Backward: 20`
          },
          python: {
            id: 'python',
            label: 'Python',
            code: `class DNode:
    def __init__(self, val):
        self.val = val
        self.prev = None
        self.next = None

a, b, c = DNode(10), DNode(20), DNode(30)
a.next, b.prev = b, a
b.next, c.prev = c, b
print("Forward:", a.next.val, "Backward:", c.prev.val)`,
            expectedOutput: `Forward: 20 Backward: 20`
          },
          cpp: {
            id: 'cpp',
            label: 'C++',
            code: `#include <iostream>
struct DNode { int val; DNode *prev = nullptr, *next = nullptr; };
int main() {
  DNode a{10}, b{20}, c{30};
  a.next = &b; b.prev = &a; b.next = &c; c.prev = &b;
  std::cout << "Forward: " << a.next->val << " Backward: " << c.prev->val << std::endl;
  return 0;
}`,
            expectedOutput: `Forward: 20 Backward: 20`
          },
          java: {
            id: 'java',
            label: 'Java',
            code: `public class Main {
  static class DNode { int val; DNode prev, next; DNode(int v) { val = v; } }
  public static void main(String[] args) {
    DNode a = new DNode(10), b = new DNode(20), c = new DNode(30);
    a.next = b; b.prev = a; b.next = c; c.prev = b;
    System.out.println("Forward: " + a.next.val + " Backward: " + c.prev.val);
  }
}`,
            expectedOutput: `Forward: 20 Backward: 20`
          }
        }
      },
      {
        id: 'dsa-union-find',
        stepNumber: 22,
        title: 'Disjoint Set (Union-Find) with Path Compression',
        chapterTitle: 'Chapter 22: Connected Components',
        subtopics: ['find() path compression', 'union() by rank/size', 'Cycle detection', 'Kruskal MST'],
        shortSummary: 'Track dynamic connected components and detect graph cycles in nearly O(1) amortized time.',
        difficulty: 'Advanced',
        levelNumber: 4,
        estimatedMinutes: 6,
        published: true,
        detailedExplanation: [
          'Disjoint Set Union (DSU) maintains dynamic partitions of elements. Path compression flattens tree paths during find(), while union-by-rank keeps trees shallow—achieving O(α(n)) inverse-Ackermann amortized time.'
        ],
        keyTakeaways: [
          'If find(u) === find(v) before union, adding edge (u, v) creates a cycle.',
          'Core engine behind Kruskal Minimum Spanning Tree.'
        ],
        complexity: { time: 'O(α(n)) ≈ O(1)', space: 'O(n)' },
        realWorldUse: 'Network connectivity checks, image segmentation, Kruskal MST.',
        languageLabel: 'JavaScript',
        runnerKind: 'js',
        code: `class DSU {
  constructor(n) { this.p = Array.from({ length: n }, (_, i) => i); }
  find(x) { return this.p[x] === x ? x : (this.p[x] = this.find(this.p[x])); }
  union(a, b) {
    const ra = this.find(a), rb = this.find(b);
    if (ra === rb) return false;
    this.p[rb] = ra;
    return true;
  }
}
const dsu = new DSU(4);
dsu.union(0, 1); dsu.union(1, 2);
console.log("0 & 2 connected:", dsu.find(0) === dsu.find(2), "Cycle 0-2:", !dsu.union(0, 2));`,
        expectedOutput: `0 & 2 connected: true Cycle 0-2: true`
      },
      {
        id: 'dsa-segment-fenwick',
        stepNumber: 23,
        title: 'Segment Tree & Fenwick Tree (BIT) Range Queries',
        chapterTitle: 'Chapter 23: Range Query Trees',
        subtopics: ['O(log n) point update + range sum', 'Fenwick lowbit i & -i', 'Segment tree 4n array', 'AVL balance factor'],
        shortSummary: 'Answer dynamic range sum/min queries and point updates both in O(log n) time.',
        difficulty: 'Expert',
        levelNumber: 5,
        estimatedMinutes: 7,
        published: true,
        detailedExplanation: [
          'Prefix sums handle static arrays in O(1) query but take O(n) per update. Fenwick Trees (Binary Indexed Trees) and Segment Trees support BOTH point updates and range queries in O(log n).',
          'Fenwick Trees navigate parent/child indices cleanly via bit trick `i += i & -i` and `i -= i & -i` using just O(n) space.'
        ],
        keyTakeaways: [
          'Fenwick Tree takes O(n) memory and ~15 lines of code for range sums.',
          'Segment Tree supports arbitrary associative range ops (min, max, gcd, lazy range updates).'
        ],
        complexity: { time: 'O(log n) update & query', space: 'O(n)' },
        realWorldUse: 'Order-book volume queries, competitive programming, real-time telemetry.',
        languageLabel: 'JavaScript',
        runnerKind: 'js',
        code: `class FenwickTree {
  constructor(n) { this.bit = new Array(n + 1).fill(0); }
  add(i, delta) {
    for (; i < this.bit.length; i += i & -i) this.bit[i] += delta;
  }
  prefix(i) {
    let s = 0;
    for (; i > 0; i -= i & -i) s += this.bit[i];
    return s;
  }
}
const ft = new FenwickTree(5);
[2, 5, 3, 7, 1].forEach((v, idx) => ft.add(idx + 1, v));
console.log("Sum(1..4):", ft.prefix(4));`,
        expectedOutput: `Sum(1..4): 17`
      }
    ]
  },
  {
    id: 'dsa-advanced-algorithms',
    title: 'Module 6: Heap Sort, Counting/Radix Sort, Shortest Paths, Topo Sort & Bitwise',
    description: 'Complete sorting algorithms, weighted shortest paths (Dijkstra, Bellman-Ford, Floyd-Warshall), Topological Sort, and Bit Manipulation.',
    lessons: [
      {
        id: 'dsa-counting-radix-heap-sort',
        stepNumber: 24,
        title: 'Heap Sort, Counting Sort & Radix Sort',
        chapterTitle: 'Chapter 24: Non-Comparison & Heap Sorts',
        subtopics: ['Heapify O(n log n) in-place', 'Counting Sort O(n + k)', 'Radix Sort O(d * (n + b))', 'When O(n) beats O(n log n)'],
        shortSummary: 'Beat the O(n log n) comparison lower bound on bounded integers with Counting and Radix Sort.',
        difficulty: 'Intermediate',
        levelNumber: 3,
        estimatedMinutes: 6,
        published: true,
        detailedExplanation: [
          'Comparison-based sorts (Merge, Quick, Heap) cannot beat Ω(n log n) in general. Counting Sort and Radix Sort sort bounded integers in linear O(n + k) time by counting digit/value frequencies.'
        ],
        keyTakeaways: [
          'Heap Sort runs in O(n log n) worst-case with O(1) extra space.',
          'Counting Sort is stable and O(n + k) when range k is small.'
        ],
        complexity: { time: 'O(n + k)', space: 'O(k)' },
        realWorldUse: 'Suffix array construction, sorting integer IDs/timestamps.',
        languageLabel: 'JavaScript',
        runnerKind: 'js',
        code: `function countingSort(arr, maxVal) {
  const count = new Array(maxVal + 1).fill(0);
  for (const x of arr) count[x]++;
  const out = [];
  for (let v = 0; v <= maxVal; v++) {
    while (count[v]-- > 0) out.push(v);
  }
  return out;
}
console.log(countingSort([4, 2, 2, 8, 3, 3, 1], 8));`,
        expectedOutput: `[1,2,2,3,3,4,8]`
      },
      {
        id: 'dsa-dijkstra-bellman-topo',
        stepNumber: 25,
        title: 'Dijkstra, Bellman-Ford, Floyd-Warshall & Topological Sort',
        chapterTitle: 'Chapter 25: Graph Shortest Paths & DAG Ordering',
        subtopics: ['Dijkstra non-negative weights', 'Bellman-Ford negative weights', 'Floyd-Warshall all-pairs O(V³)', 'Kahn Topological Sort'],
        shortSummary: 'Order DAG dependencies via Kahn Topological Sort and compute weighted shortest paths.',
        difficulty: 'Advanced',
        levelNumber: 4,
        estimatedMinutes: 7,
        published: true,
        detailedExplanation: [
          'Kahn’s Topological Sort orders Directed Acyclic Graphs (DAGs) by repeatedly removing nodes with in-degree 0—essential for build systems and course prerequisites.',
          'Use Dijkstra for non-negative edge weights, Bellman-Ford when negative edges exist (detects negative cycles), and Floyd-Warshall for all-pairs shortest paths.'
        ],
        keyTakeaways: [
          'If Kahn’s output length < V, the graph contains a cycle.',
          'Dijkstra fails on negative edge weights; use Bellman-Ford instead.'
        ],
        complexity: { time: 'O(V + E) Topo / O(E log V) Dijkstra', space: 'O(V + E)' },
        realWorldUse: 'npm/Webpack dependency graphs, GPS routing, compiler scheduling.',
        languageLabel: 'JavaScript',
        runnerKind: 'js',
        code: `function topoSort(n, edges) {
  const adj = Array.from({ length: n }, () => []);
  const indeg = new Array(n).fill(0);
  for (const [u, v] of edges) { adj[u].push(v); indeg[v]++; }
  const q = [], order = [];
  for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
  while (q.length) {
    const u = q.shift();
    order.push(u);
    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
  }
  return order;
}
console.log(topoSort(4, [[0, 1], [0, 2], [1, 3], [2, 3]]));`,
        expectedOutput: `[0,1,2,3]`
      },
      {
        id: 'dsa-bit-manipulation',
        stepNumber: 26,
        title: 'Bit Manipulation & Single Number XOR',
        chapterTitle: 'Chapter 26: Bitwise Tricks',
        subtopics: ['n & (n - 1) clear lowest set bit', 'XOR self-cancellation a ^ a = 0', 'Power of 2 check', 'Bitmask subsets'],
        shortSummary: 'Solve parity, power-of-two, and unique-element problems in O(n) time and O(1) space.',
        difficulty: 'Elementary',
        levelNumber: 2,
        estimatedMinutes: 4,
        published: true,
        detailedExplanation: [
          'XOR has two magic properties: a ^ a = 0 and a ^ 0 = a. XORing every element in an array cancels all pairs and leaves the single unique number in O(1) space.'
        ],
        keyTakeaways: [
          'n > 0 && (n & (n - 1)) === 0 checks if n is a power of 2 in O(1).',
          'n & 1 checks odd/even parity.'
        ],
        complexity: { time: 'O(n)', space: 'O(1)' },
        realWorldUse: 'Error-correcting codes, Bloom filters, subset DP bitmasks.',
        languageLabel: 'JavaScript',
        runnerKind: 'js',
        code: `function singleNumber(nums) {
  return nums.reduce((acc, n) => acc ^ n, 0);
}
console.log("Unique:", singleNumber([4, 1, 2, 1, 2]));`,
        expectedOutput: `Unique: 4`
      }
    ]
  }
];
