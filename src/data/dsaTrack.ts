import type { Track } from '../types/curriculum';

export const dsaTrack: Track = {
  id: 'dsa',
  name: 'Data Structures & Algorithms',
  shortName: 'DSA',
  tagline: 'Complete DS & Algorithm mastery from foundations and sorting to trees, graphs, and DP.',
  category: 'dsa',
  badge: '20 Concepts',
  description:
    'Start from "What is a Data Structure?" and Big-O complexity, then master searching, all classic sorting algorithms, linear structures, heaps, trees, graphs, and dynamic programming.',
  highlights: ['Foundations & Big-O', 'All Classic Sorts', 'Trees, Graphs & DP'],
  modules: [
    {
      id: 'dsa-foundations',
      title: 'Module 1: Foundations & Core Patterns',
      description: 'Understand memory layout, Big-O analysis, prefix sums, two pointers, and hash maps.',
      lessons: [
        {
          id: 'dsa-what-is-ds',
          stepNumber: 1,
          title: 'What is a Data Structure?',
          shortSummary: 'Organize values in memory so reading, inserting, and searching stay fast.',
          difficulty: 'Beginner',
          estimatedMinutes: 4,
          detailedExplanation: [
            'A Data Structure (DS) is a structured way of organizing and storing data in memory so operations like lookup, insertion, and traversal run efficiently.',
            'Contiguous arrays give O(1) instant access by index, while scanning every element sequentially takes O(n) linear time.'
          ],
          keyTakeaways: [
            'Data Structures organize memory; Algorithms define operations on that memory.',
            'Direct index access arr[i] runs in O(1) constant time.',
            'Full array traversal runs in O(n) linear time.'
          ],
          complexity: { time: 'O(1) access / O(n) scan', space: 'O(n)' },
          realWorldUse: 'Time-series metrics, leaderboard arrays, pixel buffers.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const scores = [42, 88, 95, 73];
console.log("First:", scores[0]);

let total = 0;
for (const s of scores) total += s;
console.log("Avg:", total / scores.length);`,
          expectedOutput: `First: 42\nAvg: 74.5`,
          variants: {
            javascript: {
              id: 'javascript',
              label: 'JavaScript',
              code: `const scores = [42, 88, 95, 73];
console.log("First:", scores[0]);

let total = 0;
for (const s of scores) total += s;
console.log("Avg:", total / scores.length);`,
              expectedOutput: `First: 42\nAvg: 74.5`
            },
            python: {
              id: 'python',
              label: 'Python',
              code: `scores = [42, 88, 95, 73]
print("First:", scores[0])

total = sum(scores)
print("Avg:", total / len(scores))`,
              expectedOutput: `First: 42\nAvg: 74.5`
            },
            cpp: {
              id: 'cpp',
              label: 'C++',
              code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
  vector<int> scores = {42, 88, 95, 73};
  cout << "First: " << scores[0] << endl;
  int total = 0;
  for (int s : scores) total += s;
  cout << "Avg: " << total / 4.0 << endl;
  return 0;
}`,
              expectedOutput: `First: 42\nAvg: 74.5`
            },
            java: {
              id: 'java',
              label: 'Java',
              code: `public class Main {
  public static void main(String[] args) {
    int[] scores = {42, 88, 95, 73};
    System.out.println("First: " + scores[0]);
    int total = 0;
    for (int s : scores) total += s;
    System.out.println("Avg: " + (total / 4.0));
  }
}`,
              expectedOutput: `First: 42\nAvg: 74.5`
            }
          }
        },
        {
          id: 'dsa-prefix-sum',
          stepNumber: 2,
          title: 'Arrays & Prefix Sums',
          shortSummary: 'Precompute cumulative sums to answer range sum queries in O(1).',
          difficulty: 'Beginner',
          estimatedMinutes: 4,
          detailedExplanation: [
            'Instead of re-summing subarrays from index L to R on every query (O(n) per query), build a prefix sum array once in O(n).',
            'Any range sum [L..R] is then simply prefix[R + 1] - prefix[L] in O(1) constant time.'
          ],
          keyTakeaways: [
            'Build prefix[i + 1] = prefix[i] + arr[i].',
            'Range sum(L, R) = prefix[R + 1] - prefix[L].'
          ],
          complexity: { time: 'O(n) build / O(1) query', space: 'O(n)' },
          realWorldUse: 'Analytics dashboards, financial window totals, image integral tables.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const arr = [2, 4, 6, 8, 10];
const prefix = [0];
for (const x of arr) {
  prefix.push(prefix[prefix.length - 1] + x);
}
const rangeSum = (l, r) => prefix[r + 1] - prefix[l];
console.log("Sum(1..3):", rangeSum(1, 3));`,
          expectedOutput: `Sum(1..3): 18`
        },
        {
          id: 'dsa-two-pointers',
          stepNumber: 3,
          title: 'Two Pointers & Sliding Window',
          shortSummary: 'Move left and right pointers inward or across a window in linear O(n) time.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          detailedExplanation: [
            'On a sorted array, placing one pointer at the start and one at the end finds target pairs in O(n) without nested loops.',
            'If the sum is too small, advance left++; if too large, decrement right--.'
          ],
          keyTakeaways: [
            'Collapses O(n²) pair checks into O(n) single pass.',
            'Works on sorted arrays, palindromes, and contiguous subarrays.'
          ],
          complexity: { time: 'O(n)', space: 'O(1)' },
          realWorldUse: 'Rate limiters, streaming moving averages, sorted pair matching.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function hasPairSum(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const sum = nums[l] + nums[r];
    if (sum === target) return [nums[l], nums[r]];
    if (sum < target) l++;
    else r--;
  }
  return null;
}
console.log(hasPairSum([1, 3, 5, 8, 12], 13));`,
          expectedOutput: `[1, 12]`
        },
        {
          id: 'dsa-hash-map',
          stepNumber: 4,
          title: 'Hash Map Lookup (Two Sum)',
          shortSummary: 'Use O(1) hash map lookups to find complements in unsorted data.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          detailedExplanation: [
            'When input is not sorted, a Hash Map stores previously seen numbers to their indices.',
            'For every number x, checking seen.has(target - x) solves Two Sum in a single O(n) pass.'
          ],
          keyTakeaways: [
            'Hash tables provide O(1) average insert and lookup.',
            'Trading O(n) space eliminates O(n²) brute-force loops.'
          ],
          complexity: { time: 'O(n)', space: 'O(n)' },
          realWorldUse: 'Database indexing, session caches, deduplicating event streams.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9));`,
          expectedOutput: `[0, 1]`
        }
      ]
    },
    {
      id: 'dsa-search-sort',
      title: 'Module 2: Searching & Sorting Algorithms',
      description: 'Master Binary Search and compare O(n²) foundational sorts against O(n log n) divide-and-conquer.',
      lessons: [
        {
          id: 'dsa-linear-search',
          stepNumber: 5,
          title: 'Linear Search',
          shortSummary: 'Scan elements sequentially when the dataset is small or unsorted.',
          difficulty: 'Beginner',
          estimatedMinutes: 3,
          detailedExplanation: [
            'Linear Search checks each element from index 0 until the target matches or the array ends.',
            'It works on any array—sorted or unsorted—with zero preprocessing.'
          ],
          keyTakeaways: [
            'Returns first matching index or -1 if absent.',
            'Best case O(1), worst case O(n).'
          ],
          complexity: { time: 'O(n)', space: 'O(1)' },
          realWorldUse: 'Small lists, unsorted in-memory scans, linked list lookup.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}
console.log("Index:", linearSearch([14, 7, 29, 3], 29));`,
          expectedOutput: `Index: 2`
        },
        {
          id: 'dsa-binary-search',
          stepNumber: 6,
          title: 'Binary Search',
          shortSummary: 'Halve a sorted search space every step for logarithmic O(log n) speed.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          detailedExplanation: [
            'Binary Search checks the middle index of a sorted array and discards half the search space each iteration.',
            'Searching 1,000,000 sorted records takes at most 20 comparisons.'
          ],
          keyTakeaways: [
            'Requires sorted or monotonic order.',
            'Update left = mid + 1 or right = mid - 1 while left <= right.'
          ],
          complexity: { time: 'O(log n)', space: 'O(1)' },
          realWorldUse: 'B-Tree database indexes, git bisect, version lookups.',
          visualizer: 'binary-search',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
console.log("Index:", binarySearch([3, 8, 14, 21, 35, 49], 21));`,
          expectedOutput: `Index: 3`,
          variants: {
            javascript: {
              id: 'javascript',
              label: 'JavaScript',
              code: `function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}
console.log("Index:", binarySearch([3, 8, 14, 21, 35, 49], 21));`,
              expectedOutput: `Index: 3`
            },
            python: {
              id: 'python',
              label: 'Python',
              code: `def binary_search(arr, target):
    left, right = 0, len(arr) - 1
    while left <= right:
        mid = (left + right) // 2
        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1
    return -1

print("Index:", binary_search([3, 8, 14, 21, 35, 49], 21))`,
              expectedOutput: `Index: 3`
            }
          }
        },
        {
          id: 'dsa-bubble-sort',
          stepNumber: 7,
          title: 'Bubble Sort',
          shortSummary: 'Swap adjacent out-of-order pairs so the largest element bubbles to the end.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          detailedExplanation: [
            'Bubble Sort repeatedly compares adjacent elements arr[j] and arr[j + 1] and swaps them if out of order.',
            'Adding an early-exit swapped flag stops immediately if a pass makes zero swaps.'
          ],
          keyTakeaways: [
            'Each outer pass locks one largest element at the right.',
            'In-place O(1) space, stable, O(n²) worst case / O(n) best case.'
          ],
          complexity: { time: 'O(n²) avg / O(n) best', space: 'O(1)' },
          realWorldUse: 'Detecting already-sorted small arrays and teaching sorting invariants.',
          visualizer: 'bubble-sort',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function bubbleSort(arr) {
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
  return arr;
}
console.log(bubbleSort([5, 1, 4, 2, 8]));`,
          expectedOutput: `[1, 2, 4, 5, 8]`,
          variants: {
            javascript: {
              id: 'javascript',
              label: 'JavaScript',
              code: `function bubbleSort(arr) {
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
  return arr;
}
console.log(bubbleSort([5, 1, 4, 2, 8]));`,
              expectedOutput: `[1, 2, 4, 5, 8]`
            },
            python: {
              id: 'python',
              label: 'Python',
              code: `def bubble_sort(arr):
    n = len(arr)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        if not swapped:
            break
    return arr

print(bubble_sort([5, 1, 4, 2, 8]))`,
              expectedOutput: `[1, 2, 4, 5, 8]`
            },
            cpp: {
              id: 'cpp',
              label: 'C++',
              code: `#include <iostream>
#include <vector>
using namespace std;

int main() {
  vector<int> arr = {5, 1, 4, 2, 8};
  int n = arr.size();
  for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
      if (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);
    }
  }
  for (int x : arr) cout << x << " ";
  return 0;
}`,
              expectedOutput: `1 2 4 5 8`
            },
            java: {
              id: 'java',
              label: 'Java',
              code: `import java.util.Arrays;

public class Main {
  public static void main(String[] args) {
    int[] arr = {5, 1, 4, 2, 8};
    for (int i = 0; i < arr.length - 1; i++) {
      for (int j = 0; j < arr.length - 1 - i; j++) {
        if (arr[j] > arr[j + 1]) {
          int tmp = arr[j];
          arr[j] = arr[j + 1];
          arr[j + 1] = tmp;
        }
      }
    }
    System.out.println(Arrays.toString(arr));
  }
}`,
              expectedOutput: `[1, 2, 4, 5, 8]`
            }
          }
        },
        {
          id: 'dsa-selection-sort',
          stepNumber: 8,
          title: 'Selection Sort',
          shortSummary: 'Select the minimum element from the unsorted suffix and swap once per pass.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          detailedExplanation: [
            'Selection Sort maintains a sorted prefix on the left and repeatedly selects the smallest remaining element to swap into position i.'
          ],
          keyTakeaways: [
            'Performs at most O(n) memory writes (swaps).',
            'Always runs O(n²) comparisons.'
          ],
          complexity: { time: 'O(n²)', space: 'O(1)' },
          realWorldUse: 'Memory-write-constrained flash/EEPROM buffers.',
          visualizer: 'selection-sort',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function selectionSort(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}
console.log(selectionSort([64, 25, 12, 22, 11]));`,
          expectedOutput: `[11, 12, 22, 25, 64]`
        },
        {
          id: 'dsa-insertion-sort',
          stepNumber: 9,
          title: 'Insertion Sort',
          shortSummary: 'Slide each new element left into its sorted slot, reaching O(n) on nearly sorted data.',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          detailedExplanation: [
            'Insertion Sort inserts each item into the already-sorted left subarray by shifting larger elements right.'
          ],
          keyTakeaways: [
            'Adaptive: O(n) best case on nearly sorted inputs.',
            'Used inside Timsort and Introsort for small partitions.'
          ],
          complexity: { time: 'O(n²) avg / O(n) best', space: 'O(1)' },
          realWorldUse: 'Production hybrid sort engines (V8, CPython, Java).',
          visualizer: 'insertion-sort',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}
console.log(insertionSort([12, 11, 13, 5, 6]));`,
          expectedOutput: `[5, 6, 11, 12, 13]`
        },
        {
          id: 'dsa-merge-sort',
          stepNumber: 10,
          title: 'Merge Sort',
          shortSummary: 'Divide recursively into halves and merge in guaranteed O(n log n) time.',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          detailedExplanation: [
            'Merge Sort guarantees O(n log n) worst-case performance and preserves relative order of equal keys (stable sort).'
          ],
          keyTakeaways: [
            'Guaranteed O(n log n) worst case.',
            'Uses O(n) auxiliary merge array.'
          ],
          complexity: { time: 'O(n log n)', space: 'O(n)' },
          realWorldUse: 'External disk merges, Java/Python stable object sorting.',
          visualizer: 'merge-sort',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  const res = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    res.push(left[i] <= right[j] ? left[i++] : right[j++]);
  }
  return [...res, ...left.slice(i), ...right.slice(j)];
}
console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));`,
          expectedOutput: `[3, 9, 10, 27, 38, 43, 82]`
        },
        {
          id: 'dsa-quick-sort',
          stepNumber: 11,
          title: 'Quick Sort',
          shortSummary: 'Partition around a pivot element for fast cache-friendly O(n log n) sorting.',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          detailedExplanation: [
            'Quick Sort picks a pivot, places smaller elements left and larger elements right, then sorts both partitions recursively.'
          ],
          keyTakeaways: [
            'O(n log n) average runtime with great cache locality.',
            'Randomized or median-of-3 pivot prevents O(n²) worst case.'
          ],
          complexity: { time: 'O(n log n) avg', space: 'O(log n) stack' },
          realWorldUse: 'System standard library sorters (C qsort, C++ std::sort).',
          visualizer: 'quick-sort',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function quickSort(arr) {
  if (arr.length <= 1) return arr;
  const pivot = arr[arr.length - 1];
  const left = [], right = [];
  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) left.push(arr[i]);
    else right.push(arr[i]);
  }
  return [...quickSort(left), pivot, ...quickSort(right)];
}
console.log(quickSort([10, 7, 8, 9, 1, 5]));`,
          expectedOutput: `[1, 5, 7, 8, 9, 10]`
        }
      ]
    },
    {
      id: 'dsa-linear',
      title: 'Module 3: Linear Structures & Caching',
      description: 'Implement Stacks, Queues, Linked Lists, and an O(1) LRU Cache.',
      lessons: [
        {
          id: 'dsa-stack',
          stepNumber: 12,
          title: 'Stack (LIFO)',
          shortSummary: 'Last-In, First-Out structure for bracket validation, undo stacks, and DFS.',
          difficulty: 'Beginner',
          estimatedMinutes: 4,
          detailedExplanation: [
            'Stacks push and pop from the top in O(1), making them ideal for matching nested delimiters and tracking call frames.'
          ],
          keyTakeaways: [
            'LIFO order: last pushed is first popped.',
            'O(1) push, pop, and peek.'
          ],
          complexity: { time: 'O(1) op', space: 'O(n)' },
          realWorldUse: 'Compiler syntax validation, undo/redo stacks, browser history.',
          visualizer: 'stack',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function isValidBrackets(str) {
  const stack = [];
  const pairs = { ")": "(", "]": "[", "}": "{" };
  for (const ch of str) {
    if ("([{".includes(ch)) stack.push(ch);
    else if (stack.pop() !== pairs[ch]) return false;
  }
  return stack.length === 0;
}
console.log(isValidBrackets("{[()]}"), isValidBrackets("{[(])}"));`,
          expectedOutput: `true false`
        },
        {
          id: 'dsa-queue',
          stepNumber: 13,
          title: 'Queue (FIFO)',
          shortSummary: 'First-In, First-Out buffer for job queues and breadth-first traversal.',
          difficulty: 'Beginner',
          estimatedMinutes: 4,
          detailedExplanation: [
            'Queues enqueue at the back and dequeue from the front. Tracking a head index avoids costly O(n) array.shift().'
          ],
          keyTakeaways: [
            'FIFO order: first enqueued is first served.',
            'Head pointer keeps dequeue O(1).'
          ],
          complexity: { time: 'O(1) enqueue/dequeue', space: 'O(n)' },
          realWorldUse: 'Task schedulers, message queues, BFS traversal.',
          visualizer: 'queue',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `class Queue {
  constructor() {
    this.items = [];
    this.head = 0;
  }
  enqueue(val) { this.items.push(val); }
  dequeue() { return this.items[this.head++]; }
  size() { return this.items.length - this.head; }
}
const q = new Queue();
q.enqueue("Job-1");
q.enqueue("Job-2");
console.log(q.dequeue(), "left:", q.size());`,
          expectedOutput: `Job-1 left: 1`
        },
        {
          id: 'dsa-linked-list',
          stepNumber: 14,
          title: 'Singly Linked List & Reverse',
          shortSummary: 'Link heap nodes via next pointers and reverse links in-place in O(n).',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          detailedExplanation: [
            'Linked lists chain nodes via next pointers. Reversing a linked list in-place uses three pointers: prev, curr, and nextTemp.'
          ],
          keyTakeaways: [
            'O(1) head insert/remove without shifting elements.',
            'In-place reversal uses O(1) extra space.'
          ],
          complexity: { time: 'O(n)', space: 'O(1) reverse' },
          realWorldUse: 'Doubly linked lists inside LRU caches and kernel task lists.',
          visualizer: 'linked-list',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const node = (val, next = null) => ({ val, next });
function reverseList(head) {
  let prev = null, curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev;
}
let cur = reverseList(node(10, node(20, node(30))));
const out = [];
while (cur) { out.push(cur.val); cur = cur.next; }
console.log(out.join(" -> "));`,
          expectedOutput: `30 -> 20 -> 10`
        },
        {
          id: 'dsa-lru-cache',
          stepNumber: 15,
          title: 'LRU Cache (Production Pattern)',
          shortSummary: 'Evict the least-recently-used key in O(1) when cache capacity fills.',
          difficulty: 'Advanced',
          estimatedMinutes: 6,
          detailedExplanation: [
            'An LRU (Least Recently Used) Cache combines fast O(1) key lookup with recency ordering. JavaScript Map preserves insertion order, letting us delete and re-insert on access in O(1).'
          ],
          keyTakeaways: [
            'On get/put hit: refresh key to most-recent position.',
            'When exceeding capacity: evict oldest key (map.keys().next().value).'
          ],
          complexity: { time: 'O(1) get/put', space: 'O(capacity)' },
          realWorldUse: 'Redis eviction policies, CDN edge caches, CPU cache simulators.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `class LRUCache {
  constructor(cap) { this.cap = cap; this.map = new Map(); }
  get(k) {
    if (!this.map.has(k)) return -1;
    const v = this.map.get(k);
    this.map.delete(k);
    this.map.set(k, v);
    return v;
  }
  put(k, v) {
    if (this.map.has(k)) this.map.delete(k);
    this.map.set(k, v);
    if (this.map.size > this.cap) {
      this.map.delete(this.map.keys().next().value);
    }
  }
}
const c = new LRUCache(2);
c.put("a", 1); c.put("b", 2); c.get("a"); c.put("c", 3);
console.log("b:", c.get("b"), "a:", c.get("a"));`,
          expectedOutput: `b: -1 a: 1`
        }
      ]
    },
    {
      id: 'dsa-trees-graphs-dp',
      title: 'Module 4: Trees, Heaps, Graphs & Dynamic Programming',
      description: 'Navigate hierarchical trees, priority queues, graph traversals, and DP optimization.',
      lessons: [
        {
          id: 'dsa-binary-tree-dfs',
          stepNumber: 16,
          title: 'Binary Tree Traversals (In-Order DFS)',
          shortSummary: 'Visit left subtree, root, then right subtree recursively.',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          detailedExplanation: [
            'Depth-First Search (DFS) on trees comes in three orders: Pre-order, In-order (Left -> Node -> Right), and Post-order.'
          ],
          keyTakeaways: [
            'In-order traversal on a BST produces sorted ascending values.',
            'Recursion uses the call stack naturally.'
          ],
          complexity: { time: 'O(n)', space: 'O(h)' },
          realWorldUse: 'AST expression evaluation, DOM tree walking.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const t = (val, left = null, right = null) => ({ val, left, right });
function inorder(root, out = []) {
  if (!root) return out;
  inorder(root.left, out);
  out.push(root.val);
  inorder(root.right, out);
  return out;
}
const tree = t(2, t(1), t(3));
console.log(inorder(tree));`,
          expectedOutput: `[1, 2, 3]`
        },
        {
          id: 'dsa-bst',
          stepNumber: 17,
          title: 'Binary Search Tree (BST)',
          shortSummary: 'Search left when target < node and right when target > node.',
          difficulty: 'Intermediate',
          estimatedMinutes: 5,
          detailedExplanation: [
            'A BST enforces left < node < right at every node, allowing O(log n) search in balanced trees.'
          ],
          keyTakeaways: [
            'BST invariant narrows search by one branch per level.',
            'Self-balancing variants (AVL, Red-Black) keep height O(log n).'
          ],
          complexity: { time: 'O(log n) balanced', space: 'O(h)' },
          realWorldUse: 'Ordered maps (std::map, TreeMap), database index trees.',
          visualizer: 'bst',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `const node = (val, left = null, right = null) => ({ val, left, right });
function searchBST(root, target) {
  if (!root) return false;
  if (root.val === target) return true;
  return target < root.val
    ? searchBST(root.left, target)
    : searchBST(root.right, target);
}
const root = node(15, node(10), node(22));
console.log("Found 22:", searchBST(root, 22));`,
          expectedOutput: `Found 22: true`
        },
        {
          id: 'dsa-min-heap',
          stepNumber: 18,
          title: 'Min-Heap (Priority Queue)',
          shortSummary: 'Always access and extract the smallest priority item in O(log n).',
          difficulty: 'Advanced',
          estimatedMinutes: 6,
          detailedExplanation: [
            'A Binary Min-Heap stores a complete binary tree inside an array where every parent is smaller than its children.',
            'Parent index is Math.floor((i - 1) / 2); children are 2*i + 1 and 2*i + 2.'
          ],
          keyTakeaways: [
            'Peek min is O(1); push and pop bubble elements in O(log n).',
            'Powers Dijkstra shortest path and Top-K problems.'
          ],
          complexity: { time: 'O(log n) push/pop', space: 'O(n)' },
          realWorldUse: 'Task priority schedulers, Dijkstra routing, streaming Top-K.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `class MinHeap {
  constructor() { this.h = []; }
  push(val) {
    this.h.push(val);
    let i = this.h.length - 1;
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.h[p] <= this.h[i]) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  peek() { return this.h[0]; }
}
const pq = new MinHeap();
[30, 10, 20, 5].forEach((n) => pq.push(n));
console.log("Min:", pq.peek());`,
          expectedOutput: `Min: 5`
        },
        {
          id: 'dsa-graph-bfs',
          stepNumber: 19,
          title: 'Graph BFS Traversal',
          shortSummary: 'Explore connected graphs level-by-level with a Queue and visited Set.',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          detailedExplanation: [
            'BFS finds shortest unweighted paths by expanding all neighbors at distance d before moving to distance d + 1.'
          ],
          keyTakeaways: [
            'Mark nodes visited when enqueuing to avoid duplicate work.',
            'Runs in O(V + E) time.'
          ],
          complexity: { time: 'O(V + E)', space: 'O(V)' },
          realWorldUse: 'Social network degrees, dependency resolution, shortest hops.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function bfs(graph, start) {
  const visited = new Set([start]);
  const q = [start], order = [];
  while (q.length) {
    const node = q.shift();
    order.push(node);
    for (const next of graph[node]) {
      if (!visited.has(next)) {
        visited.add(next);
        q.push(next);
      }
    }
  }
  return order;
}
console.log(bfs({ A: ["B", "C"], B: ["D"], C: ["D"], D: [] }, "A"));`,
          expectedOutput: `["A", "B", "C", "D"]`
        },
        {
          id: 'dsa-dp-fib',
          stepNumber: 20,
          title: 'Dynamic Programming (Memoization & Tabulation)',
          shortSummary: 'Eliminate redundant subproblems to optimize exponential recursion to O(n).',
          difficulty: 'Advanced',
          estimatedMinutes: 6,
          detailedExplanation: [
            'Dynamic Programming solves problems with overlapping subproblems by caching results (top-down memoization) or building bottom-up tables (tabulation).'
          ],
          keyTakeaways: [
            'Top-down memoization caches recursive calls.',
            'Bottom-up DP uses O(n) time and can optimize to O(1) space.'
          ],
          complexity: { time: 'O(n)', space: 'O(1) tabulated' },
          realWorldUse: 'Pricing optimization, diff tools, shortest path Bellman-Ford.',
          visualizer: 'none',
          languageLabel: 'JavaScript',
          runnerKind: 'js',
          code: `function climbStairs(n) {
  if (n <= 2) return n;
  let a = 1, b = 2;
  for (let i = 3; i <= n; i++) {
    [a, b] = [b, a + b];
  }
  return b;
}
console.log("Ways(5):", climbStairs(5));
console.log("Ways(10):", climbStairs(10));`,
          expectedOutput: `Ways(5): 8\nWays(10): 89`
        }
      ]
    }
  ]
};
