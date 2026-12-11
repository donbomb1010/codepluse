import type { Track } from '../../types/curriculum';

export const additionalLanguageAndDomainTracks: Track[] = [
  {
    id: 'assembly',
    name: 'Assembly (x86-64 / ARM64)',
    shortName: 'Assembly',
    slug: 'assembly',
    courseTitle: 'x86-64 & ARM64 Assembly Programming',
    tagline: 'CPU registers, stack frames, calling conventions, syscalls, and low-level control flow.',
    category: 'systems',
    badge: 'Low-Level Systems',
    description:
      'Understand the machine underneath C/C++: general-purpose registers (RAX, RBX, RSP), MOV/ADD/CMP instructions, conditional jumps, stack frames, and Linux x86-64 syscalls.',
    highlights: ['Registers & Stack', 'x86-64 Syscalls', 'Calling Conventions'],
    modules: [
      {
        id: 'asm-m1',
        title: 'Module 1: Registers, Arithmetic & Syscalls',
        description: 'Move values between registers, branch with CMP/Jcc, and invoke OS syscalls.',
        lessons: [
          {
            id: 'asm-registers-syscall',
            stepNumber: 1,
            title: 'x86-64 Registers, Stack & Linux Exit Syscall',
            chapterTitle: 'Chapter 1: CPU Registers & Instructions',
            subtopics: ['RAX/RDI/RSI/RSP registers', 'System V AMD64 ABI', 'CMP & JNE branching', 'syscall exit(0)'],
            shortSummary: 'Load registers according to the System V ABI and invoke kernel syscalls cleanly.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Assembly maps 1-to-1 with CPU machine instructions. On Linux x86-64, syscall number goes in RAX (60 = sys_exit, 1 = sys_write) and arguments go in RDI, RSI, RDX, R10, R8, R9.'
            ],
            keyTakeaways: [
              'xor rdi, rdi zeros a register in fewer bytes than mov rdi, 0.',
              'RSP always points to the top of the hardware stack.'
            ],
            realWorldUse: 'OS bootloaders, reverse engineering, SIMD kernels, compiler backends.',
            languageLabel: 'Assembly',
            runnerKind: 'simulated',
            code: `section .text
global _start
_start:
  mov rax, 60     ; sys_exit
  xor rdi, rdi    ; status = 0
  syscall`,
            expectedOutput: `Process exited cleanly with status 0`
          }
        ]
      }
    ]
  },
  {
    id: 'matlab',
    name: 'MATLAB',
    shortName: 'MATLAB',
    slug: 'matlab',
    courseTitle: 'MATLAB Matrix Computing & Engineering Simulation',
    tagline: '1-based matrices, element-wise .* operators, linear algebra, and vector plotting.',
    category: 'data',
    badge: 'Engineering Math',
    description:
      'Master MATLAB matrix math: row/column indexing, matrix multiplication vs element-wise .*, linear system solving A\\b, and M-file functions.',
    highlights: ['Matrix Algebra', 'Element-Wise .*', 'Engineering Simulation'],
    modules: [
      {
        id: 'mat-m1',
        title: 'Module 1: Matrices, Linear Systems & Vectorization',
        description: 'Distinguish matrix * from element-wise .* and solve Ax = b.',
        lessons: [
          {
            id: 'mat-matrices',
            stepNumber: 1,
            title: 'Matrices, Element-Wise .* and Linear Solve',
            chapterTitle: 'Chapter 1: Matrix Operations',
            subtopics: ['1-based indexing A(row, col)', '* vs .* element-wise', 'Transpose A\'', 'Backslash solve A\\b'],
            shortSummary: 'Perform vectorized matrix arithmetic and solve linear equations in MATLAB.',
            difficulty: 'Beginner',
            levelNumber: 1,
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'MATLAB treats every variable as a 2D+ matrix. Use * for true linear-algebra matrix multiplication and .* / .^ for element-wise operations.'
            ],
            keyTakeaways: [
              'Suppress console printing by ending statements with ;.',
              'A\\b solves Ax = b efficiently using LU/QR factorization.'
            ],
            realWorldUse: 'Control systems, signal processing, Simulink, robotics kinematics.',
            languageLabel: 'MATLAB',
            runnerKind: 'simulated',
            code: `v = [2 4 6];
sq = v .^ 2;
fprintf('Sum of squares: %d\\n', sum(sq));`,
            expectedOutput: `Sum of squares: 56`
          }
        ]
      }
    ]
  },
  {
    id: 'julia',
    name: 'Julia',
    shortName: 'Julia',
    courseTitle: 'High-Performance Scientific Computing in Julia',
    tagline: 'Multiple dispatch, LLVM JIT compilation, 1-based broadcasting (.+), and parametric structs.',
    category: 'data',
    badge: 'Scientific JIT',
    description:
      'Write Python-clean syntax at C speed with Julia: multiple dispatch, type annotations, dot-broadcasting f.(x), and LLVM JIT specialization.',
    highlights: ['Multiple Dispatch', 'C-Level Speed', 'Broadcasting'],
    modules: [
      {
        id: 'jl-m1',
        title: 'Module 1: Multiple Dispatch & Broadcasting',
        description: 'Specialize methods on all argument types and fuse vectorized loops with dot syntax.',
        lessons: [
          {
            id: 'jl-dispatch',
            stepNumber: 1,
            title: 'Multiple Dispatch & Dot Broadcasting',
            chapterTitle: 'Chapter 1: Julia Core',
            subtopics: ['Multiple dispatch methods', '1-based indexing', 'Dot broadcasting .+ / f.(x)', 'LLVM specialization'],
            shortSummary: 'Dispatch functions by runtime argument types and fuse array operations cleanly.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Julia selects the most specific method implementation based on ALL argument types (multiple dispatch) and compiles specialized machine code via LLVM.'
            ],
            keyTakeaways: [
              'Dot syntax f.(arr) broadcasts any scalar function across arrays with loop fusion.',
              'No performance penalty for writing explicit loops in Julia.'
            ],
            realWorldUse: 'Differential equations, quantitative finance, climate & physics simulation.',
            languageLabel: 'Julia',
            runnerKind: 'simulated',
            code: `describe(x::Int) = "Int: $x"
describe(x::String) = "Str: $x"

println(describe(42))
println([1, 2, 3] .* 10)`,
            expectedOutput: `Int: 42\n[10, 20, 30]`
          }
        ]
      }
    ]
  },
  {
    id: 'objective-c',
    name: 'Objective-C',
    shortName: 'Obj-C',
    courseTitle: 'Objective-C Runtime, Message Passing & ARC',
    tagline: 'Square-bracket message syntax, NSString/NSArray, protocols, categories, and ARC memory.',
    category: 'mobile',
    badge: 'Apple Legacy & Core',
    description:
      'Understand Apple’s dynamic runtime language: [receiver message] dispatch, @interface/@implementation, NSString literals (@"..."), and Automatic Reference Counting (ARC).',
    highlights: ['Message Passing', 'ARC Memory', 'Cocoa Foundations'],
    modules: [
      {
        id: 'objc-m1',
        title: 'Module 1: Objective-C Message Syntax & Foundation',
        description: 'Objects, Foundation classes, and ARC strong/weak properties.',
        lessons: [
          {
            id: 'objc-messages',
            stepNumber: 1,
            title: 'Message Passing, NSString & ARC Properties',
            chapterTitle: 'Chapter 1: Objective-C Fundamentals',
            subtopics: ['[obj method:arg]', '@"NSString literal"', 'strong vs weak (retain cycles)', 'Protocols'],
            shortSummary: 'Invoke Objective-C methods using bracketed message syntax and prevent retain cycles.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Objective-C sends messages dynamically via objc_msgSend. Sending a message to nil safely returns 0/nil instead of crashing.'
            ],
            keyTakeaways: [
              'Use weak on delegate properties to avoid strong reference retain cycles.',
              '@autoreleasepool manages temporary Cocoa allocations.'
            ],
            realWorldUse: 'macOS AppKit, UIKit frameworks, legacy iOS SDK bridging.',
            languageLabel: 'Objective-C',
            runnerKind: 'simulated',
            code: `#import <Foundation/Foundation.h>

int main(void) {
  @autoreleasepool {
    NSString *msg = @"Hello, Objective-C!";
    NSLog(@"%@", msg);
  }
  return 0;
}`,
            expectedOutput: `Hello, Objective-C!`
          }
        ]
      }
    ]
  },
  {
    id: 'svelte',
    name: 'Svelte',
    shortName: 'Svelte',
    courseTitle: 'Svelte 5 Runes & Compiler-Driven Reactivity',
    tagline: 'Zero virtual DOM reactivity with $state, $derived, $effect, and single-file .svelte components.',
    category: 'web',
    badge: 'Compiler UI',
    description:
      'Build ultra-fast reactive web interfaces with Svelte 5 Runes ($state, $derived, $effect) and clean scoped styling.',
    highlights: ['Svelte 5 Runes', 'Zero Virtual DOM', 'Scoped Styles'],
    modules: [
      {
        id: 'sv-m1',
        title: 'Module 1: Svelte 5 Runes ($state & $derived)',
        description: 'Compile-time fine-grained reactivity with minimal boilerplate.',
        lessons: [
          {
            id: 'sv-runes',
            stepNumber: 1,
            title: 'Svelte 5 $state & $derived Reactivity',
            chapterTitle: 'Chapter 1: Compiler Reactivity',
            subtopics: ['$state reactive values', '$derived computed state', 'Scoped <style>', '{#each} & {#if} blocks'],
            shortSummary: 'Compile reactive state updates directly to surgical DOM mutations.',
            difficulty: 'Beginner',
            levelNumber: 2,
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Unlike React/Vue virtual DOM diffing, Svelte compiles components at build time into direct surgical DOM update instructions.'
            ],
            keyTakeaways: [
              '$derived replaces manual recalculation effects.',
              'Component <style> rules are automatically scoped to that component.'
            ],
            realWorldUse: 'Fast content sites, SvelteKit full-stack apps, interactive widgets.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `let count = 2;
const doubled = () => count * 2;
count = 5;
console.log("Svelte count:", count, "doubled:", doubled());`,
            expectedOutput: `Svelte count: 5 doubled: 10`
          }
        ]
      }
    ]
  },
  {
    id: 'sass',
    name: 'Sass (SCSS)',
    shortName: 'Sass',
    courseTitle: 'Modular Stylesheets with Sass / SCSS',
    tagline: 'Variables, nesting, @mixin/@include, @use module architecture, and design system loops.',
    category: 'web',
    badge: 'CSS Preprocessor',
    description:
      'Organize large-scale CSS cleanly with SCSS partials, @use/@forward modules, mixins, functions, and responsive helper maps.',
    highlights: ['@use & Modules', '@mixin & @include', 'Design Tokens'],
    modules: [
      {
        id: 'sass-m1',
        title: 'Module 1: SCSS Variables, Nesting & Mixins',
        description: 'Compile clean, DRY stylesheets with reusable mixins.',
        lessons: [
          {
            id: 'sass-mixins',
            stepNumber: 1,
            title: 'SCSS Nesting, Variables & @mixin Reuse',
            chapterTitle: 'Chapter 1: Modular SCSS',
            subtopics: ['$variables', '@mixin / @include', '& parent selector', '@use over deprecated @import'],
            shortSummary: 'Share reusable layout patterns and hover states cleanly with SCSS mixins.',
            difficulty: 'Beginner',
            levelNumber: 2,
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Modern Dart Sass uses @use instead of deprecated @import to namespace variables and mixins cleanly without global collisions.'
            ],
            keyTakeaways: [
              'Avoid nesting deeper than 3 levels to keep CSS specificity low.',
              '& references the parent selector inside nested blocks (e.g. &:hover).'
            ],
            realWorldUse: 'Bootstrap source, enterprise Angular/React component libraries.',
            previewKind: 'mobile-css',
            languageLabel: 'CSS',
            runnerKind: 'css',
            code: `.card {
  background: #ffffff;
  border: 1px solid #7dd3fc;
  border-radius: 14px;
  padding: 16px;
  margin: 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.badge {
  background: #0284c7;
  color: #ffffff;
  padding: 5px 12px;
  border-radius: 999px;
  font-size: 12px;
}`,
            expectedOutput: 'Compiled SCSS card rendered in Mobile Screen'
          }
        ]
      }
    ]
  },
  {
    id: 'web-apis',
    name: 'Web APIs',
    shortName: 'Web APIs',
    courseTitle: 'Browser Web APIs: DOM, Fetch, Storage, IntersectionObserver & WebSockets',
    tagline: 'Native browser capabilities without external libraries: Fetch, AbortController, URL, Web Storage, and Observers.',
    category: 'web',
    badge: 'Browser Platform',
    description:
      'Master essential browser Web APIs: AbortController timeouts, URL & URLSearchParams, localStorage/sessionStorage, Clipboard API, IntersectionObserver, and WebSockets.',
    highlights: ['Fetch & AbortController', 'URLSearchParams', 'Observers & Storage'],
    modules: [
      {
        id: 'wapi-m1',
        title: 'Module 1: URL, Fetch AbortController & Storage APIs',
        description: 'Build safe URLs, cancel stale requests, and persist browser state.',
        lessons: [
          {
            id: 'wapi-url-abort',
            stepNumber: 1,
            title: 'URLSearchParams, Storage & AbortController',
            chapterTitle: 'Chapter 1: Standard Browser APIs',
            subtopics: ['new URL() & URLSearchParams', 'AbortController timeout', 'JSON in localStorage', 'IntersectionObserver'],
            shortSummary: 'Construct encoded query URLs safely and handle abortable requests.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Never build query strings by manual concatenation—use URLSearchParams to encode special characters properly and prevent injection bugs.'
            ],
            keyTakeaways: [
              'AbortController cancels outdated search requests on rapid typing.',
              'IntersectionObserver detects element visibility off the main scroll thread.'
            ],
            realWorldUse: 'Infinite scroll, debounced autocomplete search, offline PWAs.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const params = new URLSearchParams({ q: "bubble sort", page: "2" });
console.log("/search?" + params.toString());`,
            expectedOutput: `/search?q=bubble+sort&page=2`
          }
        ]
      }
    ]
  },
  {
    id: 'web-accessibility',
    name: 'Web Accessibility (a11y)',
    shortName: 'Accessibility',
    courseTitle: 'WCAG 2.2 Accessibility, ARIA & Keyboard Navigation',
    tagline: 'Build inclusive web apps: semantic landmarks, focus management, color contrast, and screen-reader ARIA.',
    category: 'web',
    badge: 'WCAG 2.2',
    description:
      'Apply WCAG 2.2 AA standards: semantic HTML first, keyboard Tab/Escape focus trapping, ARIA roles/live regions, and accessible contrast ratios.',
    highlights: ['WCAG 2.2 AA', 'Keyboard Focus', 'ARIA Live Regions'],
    modules: [
      {
        id: 'a11y-m1',
        title: 'Module 1: WCAG Contrast, Landmarks & ARIA Roles',
        description: 'Screen-reader support, keyboard navigation, and accessible forms.',
        lessons: [
          {
            id: 'a11y-aria',
            stepNumber: 1,
            title: 'Semantic First Rule, Contrast & aria-live',
            chapterTitle: 'Chapter 1: Accessible UI Engineering',
            subtopics: ['First Rule of ARIA', '4.5:1 text contrast', 'aria-live="polite"', 'Focus visible outlines'],
            shortSummary: 'Ensure screen readers and keyboard-only users can navigate every control.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'The First Rule of ARIA: always prefer native semantic HTML (<button>, <nav>, <dialog>) over adding role="button" to a <div>.'
            ],
            keyTakeaways: [
              'Normal text requires >= 4.5:1 contrast against its background (WCAG AA).',
              'Never strip focus outlines (outline: none) without providing a visible :focus-visible ring.'
            ],
            realWorldUse: 'Compliant banking, healthcare, government, and SaaS interfaces.',
            previewKind: 'mobile-html',
            languageLabel: 'HTML',
            runnerKind: 'html',
            code: `<main style="font-family: system-ui; padding: 18px;">
  <button type="button" aria-label="Save progress" style="background: #0369a1; color: #ffffff; border: 0; padding: 10px 16px; border-radius: 8px; font-weight: 600;">
    Save Progress
  </button>
  <p role="status" aria-live="polite" style="font-size: 13px; color: #0f172a; margin-top: 12px;">
    Contrast ratio &gt; 4.5:1 verified.
  </p>
</main>`,
            expectedOutput: 'Accessible WCAG AA UI rendered in Mobile Screen'
          }
        ]
      }
    ]
  },
  {
    id: 'ios',
    name: 'iOS Development',
    shortName: 'iOS',
    courseTitle: 'iOS App Architecture: UIKit, MVVM, URLSession & Persistence',
    tagline: 'App lifecycle, SceneDelegate, Auto Layout, URLSession networking, Keychain, and CoreData/SwiftData.',
    category: 'mobile',
    badge: 'Apple iOS',
    description:
      'Architect production iOS apps: app lifecycle states, MVVM + Combine/Observation, URLSession Codable decoding, Keychain security, and App Store release.',
    highlights: ['iOS Lifecycle', 'URLSession & Codable', 'Keychain & SwiftData'],
    modules: [
      {
        id: 'ios-m1',
        title: 'Module 1: iOS Lifecycle, URLSession & Codable',
        description: 'Decode REST JSON safely and manage iOS scene lifecycles.',
        lessons: [
          {
            id: 'ios-codable-networking',
            stepNumber: 1,
            title: 'URLSession async/await & Codable Models',
            chapterTitle: 'Chapter 1: iOS Networking',
            subtopics: ['Codable JSONDecoder', 'URLSession.shared.data(from:)', '@MainActor UI updates', 'Keychain tokens'],
            shortSummary: 'Fetch JSON asynchronously off the main thread and update UI safely on @MainActor.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Never store auth tokens in UserDefaults; use Apple Keychain Services. Decode API responses cleanly using Swift Codable structs.'
            ],
            keyTakeaways: [
              'Annotate UI-updating ViewModels with @MainActor.',
              'Convert snake_case JSON automatically via decoder.keyDecodingStrategy = .convertFromSnakeCase.'
            ],
            realWorldUse: 'iPhone and iPad App Store applications.',
            languageLabel: 'Swift',
            runnerKind: 'simulated',
            code: `struct Repo: Codable {
  let name: String
  let stars: Int
}
let sample = Repo(name: "CodePulse", stars: 120)
print("\\(sample.name): \\(sample.stars) stars")`,
            expectedOutput: `CodePulse: 120 stars`
          }
        ]
      }
    ]
  },
  {
    id: 'swiftui',
    name: 'SwiftUI',
    shortName: 'SwiftUI',
    courseTitle: 'Declarative Apple UI with SwiftUI',
    tagline: 'Views, VStack/HStack, @State/@Binding/@Observable, NavigationStack, and List.',
    category: 'mobile',
    badge: 'Declarative Apple UI',
    description:
      'Build declarative multi-platform Apple apps with SwiftUI: @State, @Binding, @Observable view models, NavigationStack, and smooth animations.',
    highlights: ['@State & @Binding', '@Observable', 'NavigationStack'],
    modules: [
      {
        id: 'sui-m1',
        title: 'Module 1: SwiftUI State, Stacks & Navigation',
        description: 'Declarative Apple UI data flow.',
        lessons: [
          {
            id: 'sui-state-view',
            stepNumber: 1,
            title: 'SwiftUI @State, @Binding & VStack',
            chapterTitle: 'Chapter 1: Declarative SwiftUI',
            subtopics: ['View protocol & body', '@State local ownership', '$binding two-way pass', 'VStack / HStack / ZStack'],
            shortSummary: 'Drive SwiftUI view updates declaratively with @State and VStack layouts.',
            difficulty: 'Beginner',
            levelNumber: 2,
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'SwiftUI views are lightweight value-type structs recreated on state changes. Mark local source-of-truth values @State and share references downward with $binding.'
            ],
            keyTakeaways: [
              'Use @State private var for view-owned primitives.',
              'SwiftUI automatically diffs view structs efficiently.'
            ],
            realWorldUse: 'iOS 17+, watchOS, macOS, and visionOS apps.',
            languageLabel: 'Swift',
            runnerKind: 'simulated',
            code: `struct CounterState {
  var count: Int = 1
  mutating func tap() { count += 1 }
}
var s = CounterState()
s.tap()
print("SwiftUI count:", s.count)`,
            expectedOutput: `SwiftUI count: 2`
          }
        ]
      }
    ]
  },
  {
    id: 'oracle',
    name: 'Oracle Database',
    shortName: 'Oracle',
    courseTitle: 'Oracle Database SQL & PL/SQL Engineering',
    tagline: 'Oracle schemas, NUMBER/VARCHAR2 types, Sequences, DUAL, PL/SQL blocks, and analytical SQL.',
    category: 'data',
    badge: 'Enterprise RDBMS',
    description:
      'Learn Oracle Database essentials: NUMBER/VARCHAR2/DATE types, Sequences & Identity columns, PL/SQL anonymous blocks, cursors, and live SQL queries.',
    highlights: ['PL/SQL Blocks', 'Sequences & Triggers', 'Live SQL Engine'],
    modules: [
      {
        id: 'ora-m1',
        title: 'Module 1: Oracle SQL, Sequences & PL/SQL',
        description: 'Relational queries and procedural PL/SQL blocks.',
        lessons: [
          {
            id: 'ora-plsql',
            stepNumber: 1,
            title: 'Oracle Tables, Sequences & Analytical Queries',
            chapterTitle: 'Chapter 1: Oracle SQL & PL/SQL',
            subtopics: ['VARCHAR2 & NUMBER', 'GENERATED ALWAYS AS IDENTITY', 'PL/SQL BEGIN...EXCEPTION...END', 'NVL / COALESCE'],
            shortSummary: 'Create tables and run Oracle-compatible analytical queries live.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Oracle pairs enterprise SQL with PL/SQL procedural blocks supporting stored procedures, packages, cursors, and exception handlers.'
            ],
            keyTakeaways: [
              'Use COALESCE (ANSI standard) or NVL to handle NULL defaults.',
              'Use VARCHAR2 instead of VARCHAR in Oracle schemas.'
            ],
            realWorldUse: 'Enterprise banking, telecom billing, ERP systems.',
            previewKind: 'sql-table',
            languageLabel: 'SQL',
            runnerKind: 'sql',
            code: `CREATE TABLE emp_oracle (id INT, dept TEXT, salary INT);
INSERT INTO emp_oracle VALUES (1, 'Cloud', 140000), (2, 'Core', 125000);
SELECT dept, salary FROM emp_oracle ORDER BY salary DESC;`,
            expectedOutput: `Cloud (140000), Core (125000)`
          }
        ]
      }
    ]
  },
  {
    id: 'cybersecurity',
    name: 'Cybersecurity Fundamentals',
    shortName: 'Cybersecurity',
    courseTitle: 'Application Security, OWASP Top 10 & Cryptography',
    tagline: 'OWASP Top 10, SQL injection defense, XSS prevention, password hashing (Argon2/bcrypt), and TLS.',
    category: 'cs',
    badge: 'AppSec & Defense',
    description:
      'Defend web and backend applications against common exploits: parameterized SQL queries, output escaping against XSS, CSRF tokens, password hashing, and least privilege.',
    highlights: ['OWASP Top 10', 'SQLi & XSS Defense', 'Hashing & Auth'],
    modules: [
      {
        id: 'sec-m1',
        title: 'Module 1: OWASP Top 10, Injection Defense & Auth Security',
        description: 'Identify vulnerabilities and write defensive production code.',
        lessons: [
          {
            id: 'sec-owasp',
            stepNumber: 1,
            title: 'SQL Injection Prevention, XSS Escaping & Least Privilege',
            chapterTitle: 'Chapter 1: Defensive Coding',
            subtopics: ['Parameterized queries vs string concat', 'HTML escaping vs XSS', 'Argon2/bcrypt vs plain SHA-256', 'Zero-trust RBAC'],
            shortSummary: 'Sanitize untrusted input and prevent SQLi/XSS vulnerabilities in web backends.',
            difficulty: 'Intermediate',
            levelNumber: 3,
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'SQL Injection occurs when raw user strings are concatenated into SQL commands. Parameterized prepared statements keep SQL syntax strictly separate from user data.',
              'Cross-Site Scripting (XSS) occurs when untrusted input is rendered as raw HTML/JS; escaping < > & " prevents script execution.'
            ],
            keyTakeaways: [
              'Never concatenate user input into SQL queries—always use parameterized placeholders.',
              'Hash passwords with slow memory-hard KDFs (Argon2id or bcrypt), never raw MD5/SHA-256.'
            ],
            realWorldUse: 'API security audits, fintech auth services, SOC2/ISO-27001 compliance.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `function escapeHtml(raw) {
  return raw
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}
console.log(escapeHtml("<script>alert(1)</script>"));`,
            expectedOutput: `&lt;script&gt;alert(1)&lt;/script&gt;`
          }
        ]
      }
    ]
  },
  {
    id: 'computer-fundamentals',
    name: 'Computer Fundamentals',
    shortName: 'CS Basics',
    courseTitle: 'Computer Fundamentals: Binary, Hardware, OS & Memory',
    tagline: 'Number systems (Binary/Hex), CPU/RAM/SSD hierarchy, compilers vs interpreters, and Unicode.',
    category: 'cs',
    badge: 'Foundations',
    description:
      'Build rock-solid foundational intuition: bits & bytes, binary/hex conversion, RAM vs disk, ASCII vs UTF-8, and how source code turns into running processes.',
    highlights: ['Binary & Hex', 'RAM vs Storage', 'UTF-8 & Execution'],
    modules: [
      {
        id: 'cf-m1',
        title: 'Module 1: Number Systems, Memory Hierarchy & Encoding',
        description: 'Understand bits, bytes, hex, and UTF-8 encoding.',
        lessons: [
          {
            id: 'cf-binary-utf8',
            stepNumber: 1,
            title: 'Bits, Bytes, Hexadecimal & UTF-8 Encoding',
            chapterTitle: 'Chapter 1: Digital Foundations',
            subtopics: ['8 bits = 1 byte', 'Base-2 Binary & Base-16 Hex', 'ASCII vs UTF-8', 'Compiled vs Interpreted'],
            shortSummary: 'Convert between decimal, binary, and hexadecimal and inspect UTF-8 byte lengths.',
            difficulty: 'Beginner',
            levelNumber: 1,
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Computers store all data as binary bits (0 and 1). Hexadecimal (base-16, 0-9 A-F) compresses 4 bits per digit, making memory addresses and hex colors (#0EA5E9) readable.'
            ],
            keyTakeaways: [
              '1 byte = 8 bits = 256 possible values (0..255).',
              'UTF-8 is backward-compatible with ASCII (1 byte for English, 2-4 bytes for global scripts & emoji).'
            ],
            realWorldUse: 'Debugging memory dumps, network packets, hex colors, file encodings.',
            languageLabel: 'JavaScript',
            runnerKind: 'js',
            code: `const n = 255;
console.log("Bin:", n.toString(2), "Hex:", "0x" + n.toString(16).toUpperCase());`,
            expectedOutput: `Bin: 11111111 Hex: 0xFF`
          }
        ]
      }
    ]
  }
];
