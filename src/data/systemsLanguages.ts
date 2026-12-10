import type { Track } from '../types/curriculum';

export const systemsLanguages: Track[] = [
  {
    id: 'c',
    name: 'C',
    shortName: 'C',
    tagline: 'From Hello World and pointers to dynamic heap allocation and systems structs.',
    category: 'systems',
    badge: '6 Lessons',
    description:
      'Master low-level C from printf Hello World through loops, pointers, strings, structs, and dynamic malloc/free memory management.',
    highlights: ['Hello World -> Pro', 'Pointers & Memory', 'Structs & malloc'],
    modules: [
      {
        id: 'c-m1',
        title: 'Module 1: C Foundations to Pointers & Heap',
        description: 'Direct hardware memory control from printf to structs and malloc.',
        lessons: [
          {
            id: 'c-hello',
            stepNumber: 1,
            title: 'Hello World & stdio',
            shortSummary: 'Compile and print output from the standard C main() entry point.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'C programs include <stdio.h> for printf and return exit code 0 from main() to indicate success to the OS.'
            ],
            keyTakeaways: [
              'return 0 signals clean termination.',
              '\\n emits a newline character.'
            ],
            realWorldUse: 'Linux kernel modules, embedded firmware, CLI utilities.',
            languageLabel: 'C',
            runnerKind: 'simulated',
            code: `#include <stdio.h>

int main(void) {
  printf("Hello, World!\\n");
  return 0;
}`,
            expectedOutput: `Hello, World!`
          },
          {
            id: 'c-vars-loops',
            stepNumber: 2,
            title: 'Arrays & For Loops',
            shortSummary: 'Sum fixed-size contiguous arrays with index loops.',
            difficulty: 'Beginner',
            estimatedMinutes: 3,
            detailedExplanation: [
              'C arrays sit contiguously in memory. Track array length explicitly when iterating.'
            ],
            keyTakeaways: [
              'sizeof(arr) / sizeof(arr[0]) computes static array length.',
              'Format specifiers: %d for int, %s for string.'
            ],
            realWorldUse: 'Audio buffers, sensor arrays, matrix math.',
            languageLabel: 'C',
            runnerKind: 'simulated',
            code: `#include <stdio.h>

int main(void) {
  int nums[] = {4, 8, 15, 16};
  int sum = 0;
  for (int i = 0; i < 4; i++) sum += nums[i];
  printf("Sum: %d\\n", sum);
  return 0;
}`,
            expectedOutput: `Sum: 43`
          },
          {
            id: 'c-pointers',
            stepNumber: 3,
            title: 'Pointers & Pass-by-Reference',
            shortSummary: 'Read and mutate caller variables directly via memory addresses.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              '& retrieves a variable address; * dereferences a pointer to read or write the underlying memory cell.'
            ],
            keyTakeaways: [
              'int *p holds an integer address.',
              'Passing pointers avoids copying large structs.'
            ],
            realWorldUse: 'In-place swaps, OS drivers, zero-copy parsers.',
            languageLabel: 'C',
            runnerKind: 'simulated',
            code: `#include <stdio.h>

void swap(int *a, int *b) {
  int tmp = *a;
  *a = *b;
  *b = tmp;
}

int main(void) {
  int x = 10, y = 25;
  swap(&x, &y);
  printf("%d %d\\n", x, y);
  return 0;
}`,
            expectedOutput: `25 10`
          },
          {
            id: 'c-structs-malloc',
            stepNumber: 4,
            title: 'Structs & Dynamic Heap (Pro)',
            shortSummary: 'Allocate structs on the heap with malloc and release with free.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Production C pairs typedef struct with malloc/free to allocate dynamic nodes whose lifetime outlives a single stack frame.'
            ],
            keyTakeaways: [
              'Always check malloc() != NULL and call free() when done.',
              'Use -> to access fields on a struct pointer.'
            ],
            realWorldUse: 'Custom allocators, linked structures, network packet buffers.',
            languageLabel: 'C',
            runnerKind: 'simulated',
            code: `#include <stdio.h>
#include <stdlib.h>

typedef struct { int id; int score; } Node;

int main(void) {
  Node *n = malloc(sizeof(Node));
  if (!n) return 1;
  n->id = 1; n->score = 99;
  printf("Node %d: %d\\n", n->id, n->score);
  free(n);
  return 0;
}`,
            expectedOutput: `Node 1: 99`
          }
        ]
      }
    ]
  },
  {
    id: 'cpp',
    name: 'C++',
    shortName: 'C++',
    tagline: 'Modern C++20 from Hello World to STL containers, references, and smart pointers.',
    category: 'systems',
    badge: '5 Lessons',
    description:
      'Learn modern C++ starting from std::cout Hello World through references, std::vector, std::unordered_map, and RAII smart pointers.',
    highlights: ['Hello World -> Pro', 'STL & Algorithms', 'Smart Pointers'],
    modules: [
      {
        id: 'cpp-m1',
        title: 'Module 1: Modern C++ & STL',
        description: 'I/O, references, STL containers, and RAII.',
        lessons: [
          {
            id: 'cpp-hello',
            stepNumber: 1,
            title: 'Hello World & std::cout',
            shortSummary: 'Print output cleanly using C++ iostream.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'C++ uses std::cout from <iostream> for type-safe output streaming.'
            ],
            keyTakeaways: [
              'std::cout << ... streams values cleanly.',
              'Avoid using namespace std in header files.'
            ],
            realWorldUse: 'Game engines, HFT trading, compilers.',
            languageLabel: 'C++',
            runnerKind: 'simulated',
            code: `#include <iostream>

int main() {
  std::cout << "Hello, World!" << std::endl;
  return 0;
}`,
            expectedOutput: `Hello, World!`
          },
          {
            id: 'cpp-vector-sort',
            stepNumber: 2,
            title: 'STL Vector & std::sort',
            shortSummary: 'Manage dynamic arrays and sort in O(n log n) with std::sort.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'std::vector automatically manages heap memory and works seamlessly with <algorithm> utilities like std::sort.'
            ],
            keyTakeaways: [
              'Range-based for (int n : nums) is clean and safe.',
              'std::sort runs Introsort in O(n log n).'
            ],
            realWorldUse: 'Competitive programming, geometry engines, data indexing.',
            languageLabel: 'C++',
            runnerKind: 'simulated',
            code: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
  std::vector<int> nums = {9, 2, 7, 4};
  std::sort(nums.begin(), nums.end());
  for (int n : nums) std::cout << n << " ";
  return 0;
}`,
            expectedOutput: `2 4 7 9`
          },
          {
            id: 'cpp-smart-ptr',
            stepNumber: 3,
            title: 'Smart Pointers & RAII (Pro)',
            shortSummary: 'Eliminate memory leaks automatically with std::unique_ptr.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Modern C++ avoids raw new/delete. std::make_unique owns heap memory and frees it automatically when leaving scope (RAII).'
            ],
            keyTakeaways: [
              'Prefer std::unique_ptr over raw owning pointers.',
              'RAII guarantees cleanup even on exceptions.'
            ],
            realWorldUse: 'Unreal Engine subsystems, Chromium, database engines.',
            languageLabel: 'C++',
            runnerKind: 'simulated',
            code: `#include <iostream>
#include <memory>
#include <string>

struct Service {
  std::string name;
};

int main() {
  auto svc = std::make_unique<Service>(Service{"Auth"});
  std::cout << "Running: " << svc->name << std::endl;
  return 0;
}`,
            expectedOutput: `Running: Auth`
          }
        ]
      }
    ]
  },
  {
    id: 'go',
    name: 'Go',
    shortName: 'Go',
    tagline: 'From Hello World and slices to error returns, goroutines, and HTTP handlers.',
    category: 'systems',
    badge: '6 Lessons',
    description:
      'Build cloud-native Go fluency from fmt.Println Hello World through slices, structs, explicit errors, channels, and net/http handlers.',
    highlights: ['Hello World -> Pro', 'Goroutines & Channels', 'HTTP Services'],
    modules: [
      {
        id: 'go-m1',
        title: 'Module 1: Go Basics to Production Concurrency',
        description: 'Clean syntax, explicit errors, goroutines, and HTTP handlers.',
        lessons: [
          {
            id: 'go-hello',
            stepNumber: 1,
            title: 'Hello World & fmt',
            shortSummary: 'Run your first Go package with main() and fmt.Println.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Executable Go programs live in package main and begin at func main().'
            ],
            keyTakeaways: [
              'package main marks an executable binary.',
              'fmt.Println prints formatted output.'
            ],
            realWorldUse: 'Docker, Kubernetes, Terraform, CLI tooling.',
            languageLabel: 'Go',
            runnerKind: 'simulated',
            code: `package main
import "fmt"

func main() {
  fmt.Println("Hello, World!")
}`,
            expectedOutput: `Hello, World!`
          },
          {
            id: 'go-slices-errors',
            stepNumber: 2,
            title: 'Slices & (value, error) Returns',
            shortSummary: 'Handle errors explicitly via Go’s idiomatic multiple return values.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Go returns errors as normal values instead of throwing exceptions, making failure handling explicit at every call site.'
            ],
            keyTakeaways: [
              'Check if err != nil immediately.',
              ':= declares and infers local variables.'
            ],
            realWorldUse: 'Backend APIs, database drivers, CLI validators.',
            languageLabel: 'Go',
            runnerKind: 'simulated',
            code: `package main
import (
  "errors"
  "fmt"
)

func divide(a, b float64) (float64, error) {
  if b == 0 {
    return 0, errors.New("divide by zero")
  }
  return a / b, nil
}

func main() {
  res, err := divide(10, 2)
  if err == nil {
    fmt.Println("Result:", res)
  }
}`,
            expectedOutput: `Result: 5`
          },
          {
            id: 'go-goroutines',
            stepNumber: 3,
            title: 'Goroutines & Channels',
            shortSummary: 'Coordinate concurrent workers safely by passing messages over channels.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Launch concurrent tasks with the go keyword and collect results safely through typed chan channels.'
            ],
            keyTakeaways: [
              'Share memory by communicating over channels.',
              'Goroutines cost only ~2KB initial stack.'
            ],
            realWorldUse: 'Worker pools, concurrent health checks, stream processing.',
            languageLabel: 'Go',
            runnerKind: 'simulated',
            code: `package main
import "fmt"

func main() {
  ch := make(chan string, 1)
  go func() {
    ch <- "worker:ready"
  }()
  fmt.Println(<-ch)
}`,
            expectedOutput: `worker:ready`
          },
          {
            id: 'go-http-prod',
            stepNumber: 4,
            title: 'Production JSON HTTP Structs (Pro)',
            shortSummary: 'Marshal Go structs with JSON tags for REST API responses.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Struct field tags (`json:"..."`) map Go PascalCase fields cleanly to camelCase/snake_case REST API payloads.'
            ],
            keyTakeaways: [
              'Exported fields must start with an uppercase letter.',
              'encoding/json serializes structs cleanly.'
            ],
            realWorldUse: 'Microservice REST APIs, Kubernetes controllers.',
            languageLabel: 'Go',
            runnerKind: 'simulated',
            code: `package main
import (
  "encoding/json"
  "fmt"
)

type Health struct {
  Status string \`json:"status"\`
  Code   int    \`json:"code"\`
}

func main() {
  b, _ := json.Marshal(Health{Status: "ok", Code: 200})
  fmt.Println(string(b))
}`,
            expectedOutput: `{"status":"ok","code":200}`
          }
        ]
      }
    ]
  },
  {
    id: 'rust',
    name: 'Rust',
    shortName: 'Rust',
    tagline: 'Zero-cost memory safety from Hello World to borrowing, Option/Result, and ?.',
    category: 'systems',
    badge: '5 Lessons',
    description:
      'Master Rust from println! Hello World through ownership, borrowing, exhaustive match on Option, and production Result<T, E> error propagation.',
    highlights: ['Hello World -> Pro', 'Ownership & Borrowing', 'Result & Match'],
    modules: [
      {
        id: 'rust-m1',
        title: 'Module 1: Rust Safety & Error Handling',
        description: 'Ownership, borrowing, enums, and Result propagation.',
        lessons: [
          {
            id: 'rust-hello',
            stepNumber: 1,
            title: 'Hello World & println!',
            shortSummary: 'Write your first Rust program using the println! macro.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'println! is a compile-time checked macro (denoted by !) that formats strings safely.'
            ],
            keyTakeaways: [
              'Bindings are immutable by default; add mut to mutate.',
              'Format placeholders use {}.'
            ],
            realWorldUse: 'WebAssembly, CLI tools (ripgrep, uv), embedded & OS.',
            languageLabel: 'Rust',
            runnerKind: 'simulated',
            code: `fn main() {
    let lang = "Rust";
    println!("Hello, {}!", lang);
}`,
            expectedOutput: `Hello, Rust!`
          },
          {
            id: 'rust-ownership',
            stepNumber: 2,
            title: 'Ownership & Borrowing (&T)',
            shortSummary: 'Pass read-only references without copying or transferring ownership.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Each value has one owner. Borrowing via &text lets functions inspect data while leaving ownership intact.'
            ],
            keyTakeaways: [
              '&T allows multiple simultaneous immutable borrows.',
              'Compiler enforces memory safety with zero GC.'
            ],
            realWorldUse: 'Zero-copy parsers, high-throughput network servers.',
            languageLabel: 'Rust',
            runnerKind: 'simulated',
            code: `fn length(s: &String) -> usize {
    s.len()
}

fn main() {
    let text = String::from("Cargo");
    println!("{} -> {}", text, length(&text));
}`,
            expectedOutput: `Cargo -> 5`
          },
          {
            id: 'rust-result-prod',
            stepNumber: 3,
            title: 'Option, Result & ? Operator (Pro)',
            shortSummary: 'Propagate recoverable errors cleanly with Result<T, E> and ?.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            detailedExplanation: [
              'Rust replaces null and exceptions with Option<T> and Result<T, E>. The ? operator returns early on Err while unwrapping Ok values.'
            ],
            keyTakeaways: [
              'Result<T, E> makes error paths explicit in signatures.',
              '? keeps happy-path code flat and readable.'
            ],
            realWorldUse: 'Axum/Actix web handlers, CLI config parsers.',
            languageLabel: 'Rust',
            runnerKind: 'simulated',
            code: `fn parse_port(s: &str) -> Result<u16, String> {
    s.parse::<u16>().map_err(|_| String::from("invalid port"))
}

fn main() {
    match parse_port("8080") {
        Ok(p) => println!("Port: {}", p),
        Err(e) => println!("Err: {}", e),
    }
}`,
            expectedOutput: `Port: 8080`
          }
        ]
      }
    ]
  },
  {
    id: 'bash',
    name: 'Bash / Shell',
    shortName: 'Bash',
    tagline: 'Automate Linux servers, CI pipelines, and deployments from echo Hello World to scripts.',
    category: 'devops',
    badge: '4 Lessons',
    description:
      'Practice shell scripting from Hello World, variables, conditionals, loops, and production-safe CI/deploy scripts.',
    highlights: ['Hello World -> Pro', 'Pipes & Loops', 'CI/CD Scripts'],
    modules: [
      {
        id: 'bash-m1',
        title: 'Module 1: Shell Scripting & Automation',
        description: 'Variables, loops, pipes, and strict bash safety flags.',
        lessons: [
          {
            id: 'bash-hello',
            stepNumber: 1,
            title: 'Hello World & Shebang',
            shortSummary: 'Write a portable shell script with #!/usr/bin/env bash.',
            difficulty: 'Beginner',
            estimatedMinutes: 2,
            detailedExplanation: [
              'Start scripts with #!/usr/bin/env bash so the OS selects the right interpreter.'
            ],
            keyTakeaways: [
              'No spaces around = in variable assignment (name="val").',
              'Quote "$var" expansions to handle spaces safely.'
            ],
            realWorldUse: 'CI/CD runners, server boot scripts, developer tooling.',
            languageLabel: 'Bash',
            runnerKind: 'simulated',
            code: `#!/usr/bin/env bash
APP="CodePulse"
echo "Hello from $APP"`,
            expectedOutput: `Hello from CodePulse`
          },
          {
            id: 'bash-strict-prod',
            stepNumber: 2,
            title: 'Strict Loops & Deploy Check (Pro)',
            shortSummary: 'Use set -euo pipefail so scripts fail fast on any error.',
            difficulty: 'Intermediate',
            estimatedMinutes: 4,
            detailedExplanation: [
              'Production bash scripts always enable set -euo pipefail so undefined variables or failed piped commands stop deployment immediately.'
            ],
            keyTakeaways: [
              '-e exits on error, -u errors on unset vars, -o pipefail catches pipe failures.',
              'for item in ... iterates cleanly over lists.'
            ],
            realWorldUse: 'GitHub Actions scripts, Docker entrypoints, backup cron jobs.',
            languageLabel: 'Bash',
            runnerKind: 'simulated',
            code: `#!/usr/bin/env bash
set -euo pipefail

for svc in api worker web; do
  echo "Verified: $svc"
done`,
            expectedOutput: `Verified: api\nVerified: worker\nVerified: web`
          }
        ]
      }
    ]
  }
];
