import type { Track } from '../../types/curriculum';
import { dsaTrack } from '../dsaTrack';
import { systemsLanguages } from '../systemsLanguages';
import { webAndInfraTracks } from '../webAndInfraTracks';

const bashTrack = systemsLanguages.find((t) => t.id === 'bash')!;
const dockerTrack = webAndInfraTracks.find((t) => t.id === 'docker')!;
const gitTrack = webAndInfraTracks.find((t) => t.id === 'git')!;

export const csSubjectTracks: Track[] = [
  dsaTrack,
  {
    id: 'data-structures',
    name: 'Data Structures',
    shortName: 'Data Structures',
    courseTitle: 'Core Data Structures: Arrays, Stacks, Queues, Trees, Heaps, Tries & Graphs',
    tagline: 'Deep dive into linear and non-linear memory structures with interactive visualizers.',
    category: 'cs',
    badge: 'CS Core',
    description:
      'Dedicated Data Structures track covering Arrays, Strings, Linked Lists, Circular Queues, Hash Tables, Binary Trees, BSTs, Heaps, Tries (Prefix Trees), and Adjacency Graphs.',
    highlights: ['Linear & Tree Structures', 'Tries & Circular Queues', 'Live Visualizers'],
    modules: [
      {
        id: 'ds-sub-m1',
        title: 'Module 1: Circular Queues & Tries (Prefix Trees)',
        description: 'Fixed-buffer circular queues and O(L) prefix autocomplete Tries.',
        lessons: [
          {
            id: 'ds-trie',
            stepNumber: 1,
            title: 'Trie (Prefix Tree) Autocomplete',
            shortSummary: 'Store strings character-by-character so prefix lookups run in O(L) word length.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'A Trie (Prefix Tree) shares common prefixes across words. Checking whether any word starts with "pro" traverses just 3 edges regardless of whether the dictionary has 100 or 10,000,000 words.'
            ],
            keyTakeaways: [
              'Insert and startsWith take O(L) where L is word length.',
              'Each node stores a children map and an isEnd boolean.'
            ],
            complexity: { time: 'O(L) lookup', space: 'O(total chars)' },
            realWorldUse: 'Search autocomplete, spellcheckers, IP routing tables.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `class Trie {
  constructor() { this.root = {}; }
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      node[ch] = node[ch] || {};
      node = node[ch];
    }
    node.$ = true;
  }
  startsWith(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node[ch]) return false;
      node = node[ch];
    }
    return true;
  }
}
const t = new Trie();
t.insert("codepulse");
console.log("code:", t.startsWith("code"), "rust:", t.startsWith("rust"));`,
            expectedOutput: `code: true rust: false`,
            assessments: {
              mcqs: [
                {
                  id: 'ds-trie-mcq-1',
                  question: 'What is the lookup time complexity for `startsWith(prefix)` of length L in a Trie with N words?',
                  options: ['O(N)', 'O(N log N)', 'O(L)', 'O(1)'],
                  correctIndex: 2,
                  explanation: 'Trie lookup depends only on prefix length L, independent of total stored words N.'
                },
                {
                  id: 'ds-trie-mcq-2',
                  question: 'In a Circular Queue of fixed capacity K using an array, how do you advance the rear pointer?',
                  options: ['rear + 1', '(rear + 1) % K', 'rear - 1', 'rear * 2'],
                  correctIndex: 1,
                  explanation: 'Modulo % K wraps index back to 0 when reaching the end of the ring buffer.'
                },
                {
                  id: 'ds-trie-mcq-3',
                  question: 'What distinguishes a Circular Queue from a standard linear array queue?',
                  options: ['Uses O(n) shift', 'Reuses freed front slots without shifting elements', 'Sorted order', 'LIFO'],
                  correctIndex: 1,
                  explanation: 'Circular ring buffers reuse emptied slots in O(1) space and time.'
                },
                {
                  id: 'ds-trie-mcq-4',
                  question: 'Why mark `isEnd = true` on a Trie node when inserting "car" if "carpet" also exists?',
                  options: ['Saves memory', 'Distinguishes complete word "car" from a mere prefix of "carpet"', 'Alphabetizes', 'Prevents cycles'],
                  correctIndex: 1,
                  explanation: 'Without an end-of-word marker, search("car") could not tell if "car" was explicitly inserted.'
                },
                {
                  id: 'ds-trie-mcq-5',
                  question: 'Which data structure gives O(1) average lookup for exact key matches without ordering?',
                  options: ['BST', 'Hash Table', 'Linked List', 'Min-Heap'],
                  correctIndex: 1,
                  explanation: 'Hash Tables provide O(1) average exact lookup.'
                }
              ],
              outputPredictions: [
                {
                  id: 'ds-trie-op-1',
                  code: `const q = new Array(3); let f = 0, r = 2; console.log((r + 1) % 3 === f);`,
                  expectedOutput: 'true',
                  explanation: '(2 + 1) % 3 == 0 wraps around to front.'
                },
                {
                  id: 'ds-trie-op-2',
                  code: `console.log("trie".startsWith("tr"));`,
                  expectedOutput: 'true',
                  explanation: '"tr" is a prefix of "trie".'
                },
                {
                  id: 'ds-trie-op-3',
                  code: `const s = new Set(["a", "b"]); console.log(s.has("a"));`,
                  expectedOutput: 'true',
                  explanation: 'Set membership check returns true in O(1).'
                }
              ],
              findErrors: [
                {
                  id: 'ds-trie-err-1',
                  buggyCode: `// Circular buffer advance without wrap:\nrear = rear + 1;`,
                  errorDescription: 'Index exceeds array bounds instead of wrapping around.',
                  fixedCode: `rear = (rear + 1) % capacity;`
                },
                {
                  id: 'ds-trie-err-2',
                  buggyCode: `// Checking word in Trie without checking end-of-word flag:\nreturn true;`,
                  errorDescription: 'Falsely reports prefixes as complete dictionary words.',
                  fixedCode: `return Boolean(node.$);`
                }
              ],
              shortAnswers: [
                {
                  question: 'When is a Trie better than a HashSet for string lookups?',
                  sampleAnswer: 'When you need prefix matching, autocomplete suggestions, or lexicographical traversal—a HashSet only supports exact whole-string matches.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'How does a Linux/audio Ring Buffer use a circular queue?',
                  answer: 'Producers write at (writeIdx + 1) % N and consumers read at (readIdx + 1) % N in fixed pre-allocated memory with zero heap allocations.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'algorithms',
    name: 'Algorithms',
    shortName: 'Algorithms',
    courseTitle: 'Algorithm Design: Greedy, Backtracking, Shortest Paths & MST',
    tagline: 'Greedy scheduling, recursive backtracking, Dijkstra shortest path, and Kruskal/Prim MST.',
    category: 'cs',
    badge: 'CS Core',
    description:
      'Master algorithm paradigms: Greedy intervals, Backtracking subsets/permutations, Divide & Conquer, Dijkstra shortest paths, and Minimum Spanning Trees.',
    highlights: ['Greedy & Backtracking', 'Dijkstra & MST', 'Divide & Conquer'],
    modules: [
      {
        id: 'alg-m1',
        title: 'Module 1: Greedy, Backtracking & Shortest Paths',
        description: 'Classic interview and graph optimization algorithms.',
        lessons: [
          {
            id: 'alg-greedy-dijkstra',
            stepNumber: 1,
            title: 'Greedy Interval Scheduling & Backtracking Subsets',
            chapterTitle: 'Chapter 1: Greedy & Backtracking',
            subtopics: ['Activity selection greedy choice', 'Backtracking choose/explore/unchoose', 'Dijkstra relaxation', 'Kruskal Union-Find MST'],
            shortSummary: 'Select optimal non-overlapping intervals greedily and generate subsets via backtracking.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Greedy algorithms make the locally optimal choice at each step (like picking the meeting that finishes earliest) when the greedy-choice property holds.',
              'Backtracking builds candidate solutions step-by-step and prunes/undoes choices (`pop()`) upon returning.'
            ],
            keyTakeaways: [
              'Sort intervals by end time to maximize non-overlapping intervals.',
              'Backtracking explores decision trees cleanly with push -> recurse -> pop.'
            ],
            complexity: { time: 'O(n log n) greedy / O(2^n) subsets', space: 'O(n)' },
            realWorldUse: 'CPU job scheduling, constraint solvers, GPS shortest routing.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function maxMeetings(intervals) {
  intervals.sort((a, b) => a[1] - b[1]);
  let count = 0, lastEnd = -Infinity;
  for (const [start, end] of intervals) {
    if (start >= lastEnd) { count++; lastEnd = end; }
  }
  return count;
}
console.log("Max non-overlapping:", maxMeetings([[1, 4], [2, 3], [3, 5], [0, 6]]));`,
            expectedOutput: `Max non-overlapping: 2`
          }
        ]
      }
    ]
  },
  {
    id: 'dbms',
    name: 'DBMS',
    shortName: 'DBMS',
    courseTitle: 'Database Management Systems: Architecture, Transactions & B+ Trees',
    tagline: 'ER modeling, relational algebra, normalization, B+ Trees, concurrency locks, and recovery.',
    category: 'cs',
    badge: 'CS Subject',
    description:
      'Understand how DBMS engines work internally: ER diagrams, normalization (1NF/2NF/3NF/BCNF), B+ Tree indexing, 2PL locking, deadlocks, and WAL crash recovery.',
    highlights: ['B+ Trees & Storage', 'ACID & 2PL Locks', 'Normalization'],
    modules: [
      {
        id: 'dbms-m1',
        title: 'Module 1: Normalization, B+ Trees & Transaction Isolation',
        description: 'Relational theory, storage indexing, and concurrency anomalies.',
        lessons: [
          {
            id: 'dbms-isolation',
            stepNumber: 1,
            title: 'Normalization, B+ Trees & Isolation Levels',
            chapterTitle: 'Chapter 1: DBMS Internals',
            subtopics: ['1NF / 2NF / 3NF / BCNF', 'B+ Tree leaf linked list', 'Dirty / Non-repeatable / Phantom reads', 'WAL redo/undo'],
            shortSummary: 'Eliminate update anomalies with 3NF and balance consistency vs throughput using isolation levels.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'B+ Trees store keys in internal routing nodes and all row pointers/data inside linked leaf pages—making both point lookups and range scans (`BETWEEN`) blazingly fast.',
              'SQL isolation levels (Read Committed, Repeatable Read, Serializable) guard against dirty reads, non-repeatable reads, and phantom reads.'
            ],
            keyTakeaways: [
              'Every step up in isolation level lowers concurrency anomalies.',
              'Write-Ahead Logging (WAL) flushes log records before modifying data pages for crash recovery.'
            ],
            realWorldUse: 'PostgreSQL, MySQL InnoDB, Oracle, SQLite internals.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `CREATE TABLE ledger (id INT, acct TEXT, bal INT);
INSERT INTO ledger VALUES (1, 'Checking', 1200), (2, 'Savings', 3500);
SELECT acct, bal FROM ledger ORDER BY bal DESC;`,
            expectedOutput: `Savings: 3500, Checking: 1200`
          }
        ]
      }
    ]
  },
  {
    id: 'operating-systems',
    name: 'Operating Systems',
    shortName: 'OS',
    courseTitle: 'Operating Systems: Processes, Threads, Scheduling, Memory & Deadlocks',
    tagline: 'Process vs thread, CPU scheduling, mutex/semaphores, deadlocks, virtual memory, and paging.',
    category: 'cs',
    badge: 'CS Subject',
    description:
      'Master OS fundamentals: kernel vs user space, process control blocks, Round-Robin/SJF scheduling, synchronization & deadlocks (Coffman conditions), and virtual memory page tables.',
    highlights: ['Scheduling & Threads', 'Deadlocks & Mutex', 'Virtual Memory'],
    modules: [
      {
        id: 'os-m1',
        title: 'Module 1: Processes, CPU Scheduling & Virtual Memory',
        description: 'Simulate scheduling algorithms and understand OS memory isolation.',
        lessons: [
          {
            id: 'os-scheduling',
            stepNumber: 1,
            title: 'Processes, Threads, Deadlocks & Round-Robin Scheduling',
            chapterTitle: 'Chapter 1: CPU Scheduling & Concurrency',
            subtopics: ['Process vs Thread memory', 'Round-Robin time quantum', '4 Deadlock conditions', 'Paging & TLB'],
            shortSummary: 'Simulate Round-Robin CPU scheduling and prevent the 4 Coffman deadlock conditions.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Processes own isolated virtual address spaces; threads within one process share heap/code memory while keeping separate stacks and registers.',
              'Deadlocks require all 4 Coffman conditions simultaneously: Mutual Exclusion, Hold & Wait, No Preemption, and Circular Wait. Breaking circular wait via lock ordering prevents deadlocks.'
            ],
            keyTakeaways: [
              'TLB (Translation Lookaside Buffer) caches virtual-to-physical page translations.',
              'Round-Robin scheduling prevents starvation using fixed time quanta.'
            ],
            realWorldUse: 'Linux scheduler (CFS/EEVDF), multi-threaded servers, containers.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function roundRobin(bursts, quantum) {
  const rem = [...bursts];
  let time = 0;
  while (rem.some((b) => b > 0)) {
    for (let i = 0; i < rem.length; i++) {
      if (rem[i] > 0) {
        const slice = Math.min(rem[i], quantum);
        rem[i] -= slice;
        time += slice;
      }
    }
  }
  return time;
}
console.log("Total CPU time:", roundRobin([5, 3, 2], 2));`,
            expectedOutput: `Total CPU time: 10`
          }
        ]
      }
    ]
  },
  {
    id: 'computer-networks',
    name: 'Computer Networks',
    shortName: 'Networks',
    courseTitle: 'Computer Networks: OSI, TCP/IP, DNS, HTTP/HTTPS & TLS',
    tagline: 'OSI 7 layers, TCP 3-way handshake vs UDP, DNS resolution, HTTP status codes, and TLS encryption.',
    category: 'cs',
    badge: 'CS Subject',
    description:
      'Learn how data travels across the Internet: OSI & TCP/IP layers, IP subnetting, DNS lookup flow, TCP handshake/congestion control, HTTP/2/3, and TLS.',
    highlights: ['TCP/IP & DNS', 'HTTP & TLS', 'OSI Model'],
    modules: [
      {
        id: 'net-m1',
        title: 'Module 1: TCP/IP, DNS, HTTP & TLS',
        description: 'Trace every step from typing a URL to receiving encrypted packets.',
        lessons: [
          {
            id: 'net-http-tcp',
            stepNumber: 1,
            title: 'OSI Layers, TCP Handshake, DNS & HTTP Status Codes',
            chapterTitle: 'Chapter 1: Internet Protocols',
            subtopics: ['SYN -> SYN-ACK -> ACK', 'TCP vs UDP trade-offs', 'DNS recursive lookup', 'HTTP 2xx/3xx/4xx/5xx'],
            shortSummary: 'Understand TCP reliability, UDP low latency, DNS caching, and HTTP semantics.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'TCP guarantees ordered, lossless byte delivery via a 3-way handshake (SYN, SYN-ACK, ACK), acknowledgments, and congestion control.',
              'UDP skips handshake and retransmission overhead—ideal for live video calls, DNS queries, and online multiplayer games.'
            ],
            keyTakeaways: [
              'HTTP 4xx = client error (401 Unauth, 403 Forbidden, 404 Not Found); 5xx = server error.',
              'HTTPS wraps HTTP inside TLS encryption using asymmetric handshake + fast symmetric session keys.'
            ],
            realWorldUse: 'API debugging, CDN configuration, load balancers, microservices.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function classifyHttp(code) {
  if (code >= 500) return "Server Error";
  if (code >= 400) return "Client Error";
  if (code >= 300) return "Redirect";
  if (code >= 200) return "Success";
  return "Info";
}
console.log(201, classifyHttp(201), "|", 404, classifyHttp(404));`,
            expectedOutput: `201 Success | 404 Client Error`
          }
        ]
      }
    ]
  },
  {
    id: 'oop',
    name: 'Object-Oriented Programming',
    shortName: 'OOP',
    courseTitle: 'OOP Design & SOLID Principles',
    tagline: 'Encapsulation, Abstraction, Inheritance, Polymorphism, Composition over Inheritance, and SOLID.',
    category: 'cs',
    badge: 'CS Core',
    description:
      'Master the 4 pillars of OOP and SOLID design principles with practical refactoring examples.',
    highlights: ['4 Pillars of OOP', 'SOLID Principles', 'Composition'],
    modules: [
      {
        id: 'oop-m1',
        title: 'Module 1: 4 Pillars & SOLID Architecture',
        description: 'Design extensible, testable classes with polymorphism and SOLID.',
        lessons: [
          {
            id: 'oop-solid',
            stepNumber: 1,
            title: 'Encapsulation, Polymorphism & SOLID Principles',
            chapterTitle: 'Chapter 1: Clean Object Design',
            subtopics: ['Encapsulation & invariants', 'Runtime polymorphism', 'Single Responsibility & Open/Closed', 'Composition vs Inheritance'],
            shortSummary: 'Extend behavior cleanly without editing existing tested code using polymorphism.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Polymorphism lets callers invoke a common interface (e.g. pay(amount)) while Stripe, UPI, or Card implementations swap cleanly without if/else chains (Open/Closed Principle).'
            ],
            keyTakeaways: [
              'Favor composition ("has-a") over deep inheritance ("is-a") hierarchies.',
              'Dependency Inversion: depend on abstractions/interfaces, not concrete drivers.'
            ],
            realWorldUse: 'Payment gateways, plugin systems, enterprise backend architecture.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const gateways = {
  card: (amt) => \`Paid $\${amt} via Card\`,
  upi: (amt) => \`Paid $\${amt} via UPI\`
};
function checkout(method, amount) {
  return gateways[method](amount);
}
console.log(checkout("upi", 49));`,
            expectedOutput: `Paid $49 via UPI`
          }
        ]
      }
    ]
  },
  {
    id: 'software-engineering',
    name: 'Software Engineering',
    shortName: 'Software Eng',
    courseTitle: 'Software Engineering: SDLC, Testing, CI/CD & Clean Code',
    tagline: 'Agile/SDLC, testing pyramid (Unit/Integration/E2E), code reviews, semantic versioning, and CI/CD.',
    category: 'cs',
    badge: 'Engineering Practice',
    description:
      'Learn production engineering workflows: SDLC models, unit vs integration testing, mocking, semantic versioning (Major.Minor.Patch), and CI/CD pipelines.',
    highlights: ['Testing Pyramid', 'SemVer & Reviews', 'CI/CD Pipelines'],
    modules: [
      {
        id: 'se-m1',
        title: 'Module 1: Testing Pyramid, SemVer & CI/CD',
        description: 'Automated testing strategies and reliable release engineering.',
        lessons: [
          {
            id: 'se-testing-semver',
            stepNumber: 1,
            title: 'Testing Pyramid & Semantic Versioning (SemVer)',
            chapterTitle: 'Chapter 1: Quality & Releases',
            subtopics: ['Unit / Integration / E2E', 'Arrange-Act-Assert', 'SemVer MAJOR.MINOR.PATCH', 'CI/CD gates'],
            shortSummary: 'Structure fast unit tests and communicate breaking changes cleanly with SemVer.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'SemVer versions follow MAJOR.MINOR.PATCH: increment MAJOR for breaking API changes, MINOR for backward-compatible features, and PATCH for bug fixes.'
            ],
            keyTakeaways: [
              'Follow Arrange-Act-Assert (AAA) inside unit tests.',
              'Keep many fast unit tests at the pyramid base and focused E2E tests at the top.'
            ],
            realWorldUse: 'Every production engineering team and open-source library.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function bumpVersion(ver, kind) {
  let [maj, min, pat] = ver.split(".").map(Number);
  if (kind === "major") return \`\${maj + 1}.0.0\`;
  if (kind === "minor") return \`\${maj}.\${min + 1}.0\`;
  return \`\${maj}.\${min}.\${pat + 1}\`;
}
console.log(bumpVersion("1.4.2", "minor"));`,
            expectedOutput: `1.5.0`
          }
        ]
      }
    ]
  },
  {
    id: 'computer-architecture',
    name: 'Computer Architecture',
    shortName: 'Architecture',
    courseTitle: 'Computer Architecture: CPU Pipeline, Caches & Binary',
    tagline: 'Fetch-Decode-Execute cycle, L1/L2/L3 cache locality, pipelining, and two’s complement.',
    category: 'cs',
    badge: 'CS Subject',
    description:
      'Understand how hardware runs your code: binary & two’s complement, ALU/registers, L1/L2 cache lines, spatial locality, and branch prediction.',
    highlights: ['CPU Pipeline', 'Cache Locality', 'Binary & Registers'],
    modules: [
      {
        id: 'arch-m1',
        title: 'Module 1: CPU Caches, Pipelining & Binary Representation',
        description: 'Why contiguous arrays beat pointer chasing on modern CPUs.',
        lessons: [
          {
            id: 'arch-cache-locality',
            stepNumber: 1,
            title: 'CPU Cache Lines, Spatial Locality & Binary',
            chapterTitle: 'Chapter 1: Hardware-Aware Computing',
            subtopics: ['64-byte cache lines', 'L1/L2/L3 vs RAM latency', 'Fetch-Decode-Execute', 'Two’s complement'],
            shortSummary: 'Understand why contiguous memory traversal achieves 10x better cache hit rates.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Reading RAM takes ~100ns while L1 cache takes ~1ns. CPUs pull 64-byte cache lines at once—so contiguous arrays exploit spatial locality automatically.'
            ],
            keyTakeaways: [
              'L1 cache hits are ~100x faster than main DRAM fetches.',
              'Branch mispredictions flush speculative CPU pipeline stages.'
            ],
            realWorldUse: 'Game engines, high-frequency trading, systems optimization.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const toBinary = (n) => (n >>> 0).toString(2).padStart(8, "0");
console.log("42 in binary:", toBinary(42));`,
            expectedOutput: `42 in binary: 00101010`
          }
        ]
      }
    ]
  },
  {
    id: 'system-design',
    name: 'System Design Fundamentals',
    shortName: 'System Design',
    courseTitle: 'Scalable System Design: Load Balancers, Caching & Sharding',
    tagline: 'Vertical vs horizontal scaling, load balancers, CDNs, caching, message queues, and CAP theorem.',
    category: 'cs',
    badge: 'Architecture',
    description:
      'Learn how large-scale systems handle millions of users: DNS/CDN edge caching, stateless app tiers, DB read replicas, sharding, Kafka queues, and CAP theorem.',
    highlights: ['Load Balancing & CDN', 'Sharding & Replicas', 'CAP Theorem'],
    modules: [
      {
        id: 'sd-m1',
        title: 'Module 1: Scaling, Consistent Hashing & CAP Theorem',
        description: 'Design high-availability distributed backends.',
        lessons: [
          {
            id: 'sd-load-balancing',
            stepNumber: 1,
            title: 'Load Balancing, Caching, Sharding & CAP Theorem',
            chapterTitle: 'Chapter 1: Distributed Systems Basics',
            subtopics: ['Round-robin / Consistent hashing', 'Read replicas vs Sharding', 'Async message queues', 'CAP: CP vs AP'],
            shortSummary: 'Distribute traffic across stateless servers and understand Consistency vs Availability trade-offs.',
            difficulty: 'Intermediate',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'CAP Theorem states that during a Network Partition (P), a distributed data store must choose between strict Consistency (CP) or high Availability (AP).',
              'Consistent hashing maps keys and servers onto a hash ring so adding/removing a cache node only remaps ~1/N keys.'
            ],
            keyTakeaways: [
              'Keep application servers stateless (sessions in Redis/JWT) so horizontal autoscaling works trivially.',
              'Use async message queues (Kafka/SQS) to absorb traffic spikes.'
            ],
            realWorldUse: 'URL shorteners, chat systems, payment gateways, global SaaS.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const servers = ["srv-a", "srv-b", "srv-c"];
const route = (reqId) => servers[reqId % servers.length];
console.log([0, 1, 2, 3].map(route));`,
            expectedOutput: `["srv-a","srv-b","srv-c","srv-a"]`
          }
        ]
      }
    ]
  },
  gitTrack,
  {
    id: 'linux',
    name: 'Linux Fundamentals',
    shortName: 'Linux',
    courseTitle: 'Linux Command Line, Permissions, Processes & Networking',
    tagline: 'Filesystem hierarchy, chmod/chown permissions, grep/awk/sed pipes, systemd, and ps/ss.',
    category: 'devops',
    badge: 'OS & DevOps',
    description:
      'Master daily Linux administration: permissions (rwx / 755), pipes & redirection, grep/find, process inspection, and SSH/systemd services.',
    highlights: ['Permissions chmod', 'Pipes & grep', 'Processes & Logs'],
    modules: [
      {
        id: 'linux-m1',
        title: 'Module 1: Filesystem, Permissions & Pipelines',
        description: 'Navigate Linux servers confidently from the terminal.',
        lessons: [
          {
            id: 'linux-perms-pipes',
            stepNumber: 1,
            title: 'Unix Permissions (chmod), Pipes & Process Inspection',
            chapterTitle: 'Chapter 1: Linux Essentials',
            subtopics: ['r(4) w(2) x(1) chmod 755', 'Pipes | and > redirection', 'grep -rn & find', 'ps / kill / journalctl'],
            shortSummary: 'Read Unix permission octals and filter logs cleanly with shell pipes.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Linux permissions encode Owner, Group, and Others using 3 bits each: Read (4), Write (2), Execute (1). Thus 755 means owner=rwx (7), group=r-x (5), others=r-x (5).'
            ],
            keyTakeaways: [
              'Pipe | connects stdout of one command to stdin of the next.',
              'chmod +x script.sh makes a script executable.'
            ],
            realWorldUse: 'Cloud VMs, Docker containers, CI runners, server debugging.',
            languageLabel: 'Bash',
            runnerKind: 'simulated',
            code: `chmod 755 deploy.sh
grep -rn "ERROR" /var/log/app.log | tail -n 5`,
            expectedOutput: `[Filtered last 5 ERROR lines with 755 executable script]`
          }
        ]
      }
    ]
  },
  bashTrack,
  dockerTrack,
  {
    id: 'problem-solving',
    name: 'Problem Solving',
    shortName: 'Problem Solving',
    courseTitle: 'Structured Algorithmic Problem Solving & Patterns',
    tagline: 'Break down unseen coding problems: constraints -> brute force -> optimal pattern -> edge cases.',
    category: 'cs',
    badge: 'Interview Prep',
    description:
      'Build a repeatable 4-step problem-solving framework: read constraints to infer Big-O target, write brute force, optimize with patterns, and test edge cases.',
    highlights: ['Constraint Analysis', 'Pattern Recognition', 'Edge Case Mastery'],
    modules: [
      {
        id: 'ps-m1',
        title: 'Module 1: Constraint-Driven Optimization & Sliding Window',
        description: 'Turn O(n²) brute-force loops into O(n) sliding windows.',
        lessons: [
          {
            id: 'ps-sliding-window',
            stepNumber: 1,
            title: 'Sliding Window Max Subarray Sum',
            chapterTitle: 'Chapter 1: Sliding Window Pattern',
            subtopics: ['Fixed window size k', 'Subtract outgoing + add incoming', 'O(n) optimization', 'Edge cases: empty / k > n'],
            shortSummary: 'Maintain a running window sum in O(n) instead of recomputing k elements every step.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'When a problem asks for the best contiguous subarray of size k (when n <= 10^5), sliding a window adds the new right element and subtracts the outgoing left element in O(1) per step.'
            ],
            keyTakeaways: [
              'If n <= 10^5, target O(n) or O(n log n); O(n²) will time out.',
              'Always verify empty array and k > arr.length edge cases.'
            ],
            complexity: { time: 'O(n)', space: 'O(1)' },
            realWorldUse: 'Streaming anomaly detection, network throughput windows.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function maxWindowSum(nums, k) {
  if (nums.length < k) return null;
  let win = 0;
  for (let i = 0; i < k; i++) win += nums[i];
  let best = win;
  for (let i = k; i < nums.length; i++) {
    win += nums[i] - nums[i - k];
    if (win > best) best = win;
  }
  return best;
}
console.log("Max sum:", maxWindowSum([2, 1, 5, 1, 3, 2], 3));`,
            expectedOutput: `Max sum: 9`
          }
        ]
      }
    ]
  },
  {
    id: 'competitive-programming',
    name: 'Competitive Programming',
    shortName: 'Competitive',
    courseTitle: 'Competitive Programming: Fast I/O, Prefix/Diff Arrays & Binary Search on Answer',
    tagline: 'Modular arithmetic, fast exponentiation, binary search on answer, and prefix/difference arrays.',
    category: 'cs',
    badge: 'Contest Track',
    description:
      'Master high-speed contest techniques: binary exponentiation O(log e), modular arithmetic (mod 10^9+7), difference arrays, and binary search on the answer.',
    highlights: ['Fast Exponentiation', 'Binary Search on Answer', 'Mod 10^9+7'],
    modules: [
      {
        id: 'cp-m1',
        title: 'Module 1: Binary Exponentiation & Modulo Arithmetic',
        description: 'Compute large powers mod 10^9 + 7 in O(log exp) operations.',
        lessons: [
          {
            id: 'cp-fast-pow',
            stepNumber: 1,
            title: 'Modular Binary Exponentiation (O(log n))',
            chapterTitle: 'Chapter 1: Number Theory & Fast Math',
            subtopics: ['Squaring by halving exponent', 'MOD = 1_000_000_007', 'Overflow prevention', 'Bitwise parity (e & 1)'],
            shortSummary: 'Compute (base^exp) % MOD in logarithmic time using repeated squaring.',
            difficulty: 'Advanced',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Binary exponentiation reduces a^b from b multiplications to log₂(b) steps by squaring the base whenever the exponent is halved and multiplying into result when the current bit is 1.'
            ],
            keyTakeaways: [
              'Take % MOD after every multiplication to prevent integer overflow.',
              'Works for matrix exponentiation too (O(log n) Fibonacci).'
            ],
            complexity: { time: 'O(log exp)', space: 'O(1)' },
            realWorldUse: 'RSA cryptography, hash functions, ICPC/Codeforces contests.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function modPow(base, exp, mod = 1000000007n) {
  let res = 1n, b = BigInt(base) % mod, e = BigInt(exp);
  while (e > 0n) {
    if (e & 1n) res = (res * b) % mod;
    b = (b * b) % mod;
    e >>= 1n;
  }
  return res.toString();
}
console.log("2^10 mod:", modPow(2, 10));`,
            expectedOutput: `2^10 mod: 1024`
          }
        ]
      }
    ]
  }
];
