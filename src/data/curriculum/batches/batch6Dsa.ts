import type { CurriculumModule, ProjectItem, VisualizerType } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';
import { batch6DsaPart1Modules } from './batch6DsaPart1';
import { batch6DsaPart2Modules } from './batch6DsaPart2';
import { batch6DsaPart3Modules } from './batch6DsaPart3';
import { batch6DsaPart4Modules } from './batch6DsaPart4';

const VISUALIZER_BY_ID: Record<string, VisualizerType> = {
  'dsa-binary-search': 'binary-search',
  'dsa-bubble-sort': 'bubble-sort',
  'dsa-selection-sort': 'selection-sort',
  'dsa-insertion-sort': 'insertion-sort',
  'dsa-merge-sort': 'merge-sort',
  'dsa-quick-sort': 'quick-sort',
  'dsa-stack': 'stack',
  'dsa-queue': 'queue',
  'dsa-linked-list': 'linked-list',
  'dsa-doubly-circular-list': 'linked-list',
  'dsa-bst': 'bst'
};

const rawModules: CurriculumModule[] = buildRichCourseModules('JavaScript', 'js', [
  ...batch6DsaPart1Modules,
  ...batch6DsaPart2Modules,
  ...batch6DsaPart3Modules,
  ...batch6DsaPart4Modules
]);

const modules: CurriculumModule[] = rawModules.map((mod) => ({
  ...mod,
  lessons: mod.lessons.map((lesson) => ({
    ...lesson,
    visualizer: VISUALIZER_BY_ID[lesson.id] ?? 'none'
  }))
}));

const projects: ProjectItem[] = [
  {
    id: 'dsa-proj-lru-scheduler',
    title: 'O(1) LRU Cache Engine (Map + Doubly Linked List)',
    difficulty: 'Intermediate',
    overview: 'Implement an O(1) bounded LRU Cache refreshing recency on reads/updates and evicting least-recently-used keys cleanly.',
    objectives: ['Maintain O(1) key lookup & recency promotion', 'Evict tail victim deterministically at capacity limit'],
    requiredConcepts: ['Hash Map', 'Doubly Linked List', 'Amortized O(1)'],
    steps: ['Initialize capacity-2 cache', 'Insert keys & trigger get refresh', 'Evict untouched LRU key on overflow'],
    sourceCode: `const cap = 2, m = new Map();\nconst put = (k, v) => { if (m.has(k)) m.delete(k); else if (m.size === cap) m.delete(m.keys().next().value); m.set(k, v); };\nconst get = (k) => { if (!m.has(k)) return -1; const v = m.get(k); m.delete(k); m.set(k, v); return v; };\nput(1, 10); put(2, 20); get(1); put(3, 30);\nconsole.log(get(2), get(1), get(3));`,
    expectedResult: '-1 10 30',
    explanation: 'Powers hot API/database caches and page replacement heuristics in strict constant time.',
    extensions: ['Add TTL timestamps per node', 'Swap Map order for explicit Doubly Linked sentinels in C++/Java'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'dsa-proj-shortest-path',
    title: 'Weighted Network Shortest-Path Router (Dijkstra)',
    difficulty: 'Intermediate',
    overview: 'Compute minimum weighted latency paths across directed network topologies using Dijkstra priority relaxation.',
    objectives: ['Build sparse adjacency list with positive edge weights', 'Relax outgoing paths via Min-Heap priority ordering'],
    requiredConcepts: ['Adjacency List', 'Dijkstra Relaxation', 'Priority Queue'],
    steps: ['Represent nodes and weighted edges', 'Relax neighbors from minimum cost frontier', 'Output shortest distances from source'],
    sourceCode: `function routeCosts() {\n  const adj = [[[1, 4], [2, 1]], [[3, 1]], [[1, 2], [3, 5]], []];\n  const dist = [0, 999, 999, 999], pq = [[0, 0]];\n  while (pq.length) {\n    pq.sort((a, b) => a[0] - b[0]);\n    const [d, u] = pq.shift();\n    if (d > dist[u]) continue;\n    for (const [v, w] of adj[u]) if (d + w < dist[v]) { dist[v] = d + w; pq.push([dist[v], v]); }\n  }\n  return dist.join(',');\n}\nconsole.log(routeCosts());`,
    expectedResult: '0,3,1,4',
    explanation: 'Discovers indirect lower-cost path `0 -> 2 -> 1 -> 3` cleanly overriding direct higher-weight links.',
    extensions: ['Store `parent[]` array to reconstruct exact path hops', 'Add Binary Min-Heap for `O((V + E) log V)` scaling'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'dsa-proj-dag-calculator',
    title: 'Parentheses Expression Evaluator & DAG Scheduler',
    difficulty: 'Advanced',
    overview: 'Combine operator-precedence stack parsing with DAG Topological Sort scheduling in clean linear passes.',
    objectives: ['Parse infix math expressions respecting precedence & parentheses', 'Validate acyclic task execution order via Kahn indegrees'],
    requiredConcepts: ['LIFO Stack', 'Operator Precedence', 'Topological Sort'],
    steps: ['Evaluate nested infix expressions left-to-right', 'Compute DAG startup sequence & verify zero cycles'],
    sourceCode: `function kahnDag() {\n  const adj = [[1, 2], [3], [3], []], indeg = [0, 1, 1, 2], q = [0], out = [];\n  for (let h = 0; h < q.length; h++) {\n    const u = q[h]; out.push(u);\n    for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);\n  }\n  return out.join('->');\n}\nconsole.log(kahnDag());`,
    expectedResult: '0->1->2->3',
    explanation: 'Guarantees dependent pipeline tasks run strictly after upstream jobs complete.',
    extensions: ['Return empty list on cycle detection (`out.length < n`)', 'Combine with LRU route caching'],
    languageLabel: 'JavaScript'
  }
];

export const batch6DsaCourse = {
  modules,
  projects
};
