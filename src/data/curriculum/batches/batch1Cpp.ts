import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch1CppCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('C++', 'simulated', [
    {
      id: 'cpp-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'Modern C++17/20 workflow, syntax, variables, types, casts, iostream I/O, and operators.',
      topics: [
        {
          id: 'cpp-intro-uses',
          title: 'Introduction to Modern C++ & Performance Engineering',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Zero-overhead principle', 'C++17/20/23 standards', 'Game engines & HFT', 'Compile-time type safety'],
          shortSummary: 'C++ pairs low-level machine efficiency with RAII resource safety, OOP, templates, and the Standard Template Library.',
          whyImportant: 'High-performance databases, Unreal Engine, Chromium, and LLVM run on modern C++.',
          realWorldUse: 'Unreal Engine games, trading infrastructure, Chrome V8, and robotics middleware (ROS 2).',
          explanation: [
            'Modern C++ (C++17/20) shifts far away from raw malloc/delete—encouraging std::vector, std::string, smart pointers, and compile-time type deduction (auto).',
            'You keep full control over memory layout while benefiting from deterministic RAII cleanup.'
          ],
          howItWorks: 'C++ compiles ahead-of-time to native machine instructions with zero garbage-collection pauses.',
          syntax: '#include <iostream>\nint main() {\n  std::cout << "Modern C++ Ready\\n";\n  return 0;\n}',
          keyRules: ['Compile with -std=c++20 -Wall -Wextra -Wpedantic.', 'Prefer std::vector/std::string over raw C pointers/arrays.', 'Use "\\n" rather than std::endl when flushing is not needed.'],
          commonMistakes: ['Writing raw new/delete everywhere instead of RAII smart pointers.', 'Including <bits/stdc++.h> in portable production software.'],
          terminology: [
            { term: 'RAII', definition: 'Resource Acquisition Is Initialization—tying heap/file/lock lifetime to object scope destructors.' },
            { term: 'Zero-Overhead Abstraction', definition: 'Abstractions compiling down to the same machine instructions as hand-tuned C.' }
          ],
          code: '#include <iostream>\n\nint main() {\n  constexpr int std_year = 2020;\n  std::cout << "C++" << std_year << " Engine Ready\\n";\n  return 0;\n}',
          expectedOutput: 'C++2020 Engine Ready',
          lineByLine: [
            { line: '#include <iostream>', explanation: 'Includes standard C++ stream I/O objects (std::cout, std::cin).' },
            { line: 'constexpr int std_year = 2020;', explanation: 'Compile-time constant integer evaluated before program launch.' },
            { line: 'std::cout << ...;', explanation: 'Streams formatted text to stdout.' }
          ],
          exercise: {
            title: 'Modern C++ Startup Banner',
            question: 'Write a C++ program printing "Engine: C++20" using std::cout.',
            requirements: ['Include <iostream>', 'Avoid using namespace std; inside headers'],
            starterCode: '#include <iostream>\n\nint main() {\n  // Print banner\n  return 0;\n}',
            hint: 'std::cout << "Engine: C++20\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'Engine: C++20' }],
            solutionCode: '#include <iostream>\n\nint main() {\n  std::cout << "Engine: C++20\\n";\n  return 0;\n}',
            solutionExplanation: 'std::cout outputs exact text cleanly with zero manual format specifiers.'
          },
          mcqs: [
            { q: 'What does RAII bind resource cleanup (files, mutexes, memory) to in C++?', opts: ['Garbage collector sweeps', 'Object scope and destructors', 'Manual free() calls only', 'OS exit only'], ans: 1, exp: 'RAII destroys stack objects deterministically on scope exit.' },
            { q: 'Why prefer "\\n" over std::endl inside tight output loops?', opts: ['std::endl flushes the OS buffer every line, hurting performance', 'std::endl causes compile errors', '"\\n" prints two newlines', 'endl is deprecated'], ans: 0, exp: 'Flushing every line triggers repeated OS writes.' },
            { q: 'What C++ feature evaluates constants like constexpr int x = 4 * 8; at compile time?', opts: ['virtual', 'constexpr', 'mutable', 'extern'], ans: 1, exp: 'constexpr signals compile-time constant evaluation.' },
            { q: 'Which flag enables C++20 mode in GCC/Clang?', opts: ['-c++20', '-std=c++20', '-v20', '-cpp=20'], ans: 1, exp: 'Both GCC and Clang use -std=c++20.' },
            { q: 'Does C++ enforce an automatic garbage collector runtime like Java?', opts: ['Yes always', 'No—objects clean up deterministically via destructors/RAII', 'Only on Linux', 'Only for ints'], ans: 1, exp: 'C++ deterministic destruction gives predictable latency.' }
          ]
        },
        {
          id: 'cpp-hello',
          title: 'C++ Syntax, References & Function Overloading',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['int& lvalue references', 'const T& non-copying params', 'Function overloading', 'Namespaces'],
          shortSummary: 'Avoid expensive copies with const T& references, mutate callers cleanly via T&, and overload functions by signature.',
          whyImportant: 'References eliminate pointer syntax noise and cannot be uninitialized, making C++ APIs cleaner than raw C pointers.',
          realWorldUse: 'Zero-copy string passing (const std::string&), swap utilities, and overloaded math helpers.',
          explanation: [
            'A reference (int &r = x) acts as a permanent non-null alias to an existing object. Unlike pointers, references cannot be NULL or reseated.',
            'C++ supports function overloading: two functions can share one name as long as their parameter lists differ (return type alone cannot distinguish overloads).'
          ],
          howItWorks: 'Compiler mangles overloaded function names internally by parameter types and generates identical efficiency for references vs pointers.',
          syntax: 'int add(int a, int b) { return a + b; }\ndouble add(double a, double b) { return a + b; }\nvoid bump(int &x) { x++; }',
          keyRules: ['Pass big objects (std::string, std::vector) by const T& when read-only.', 'You cannot overload functions by differing return type alone.', 'References must bind to a valid variable at initialization (no int &r;).'],
          commonMistakes: ['Returning a reference to a local stack variable (dangling reference!).', 'Accepting large vectors by value in hot loops.'],
          terminology: [
            { term: 'Name Mangling', definition: 'Compiler encoding parameter types into linker symbol names so overloaded functions stay distinct.' },
            { term: 'Lvalue Reference (&)', definition: 'Type-safe non-null alias bound to an addressable variable.' }
          ],
          code: '#include <iostream>\n\nvoid scale(int &val, int factor) { val *= factor; }\ndouble area(double r) { return 3.14 * r * r; }\nint area(int w, int h) { return w * h; }\n\nint main() {\n  int n = 5;\n  scale(n, 3);\n  std::cout << "n=" << n << " rect=" << area(4, 6) << "\\n";\n  return 0;\n}',
          expectedOutput: 'n=15 rect=24',
          lineByLine: [
            { line: 'void scale(int &val, int factor)', explanation: 'Takes mutable reference to caller int.' },
            { line: 'double area(double r) ... int area(int w, int h)', explanation: 'Overloads area() cleanly by parameter count and types.' }
          ],
          exercise: {
            title: 'Reference Swap & Overload',
            question: 'Write void swap_vals(int &a, int &b) and test with x=3, y=9 printing "9 3".',
            requirements: ['Use int& parameters (not pointers)'],
            starterCode: '#include <iostream>\n\nvoid swap_vals(int &a, int &b) {\n  // Swap using temp\n}\n\nint main() {\n  int x = 3, y = 9;\n  swap_vals(x, y);\n  std::cout << x << " " << y << "\\n";\n  return 0;\n}',
            hint: 'int t = a; a = b; b = t;',
            testCases: [{ input: '(none)', expectedOutput: '9 3' }],
            solutionCode: '#include <iostream>\n\nvoid swap_vals(int &a, int &b) {\n  int t = a; a = b; b = t;\n}\n\nint main() {\n  int x = 3, y = 9;\n  swap_vals(x, y);\n  std::cout << x << " " << y << "\\n";\n  return 0;\n}',
            solutionExplanation: 'References mutate caller x and y directly without address-of or dereference syntax.'
          },
          mcqs: [
            { q: 'Can two C++ functions share the exact same name AND parameters, differing ONLY in return type?', opts: ['Yes always', 'No—compile error; signatures exclude return type', 'Only static functions', 'Only templates'], ans: 1, exp: 'C++ resolves overloads by parameter lists, not return types.' },
            { q: 'What happens if you declare int &ref; without binding an object?', opts: ['Defaults to 0', 'Compile error: references must initialize on creation', 'Binds to NULL', 'Runtime error'], ans: 1, exp: 'C++ forbids uninitialized references.' },
            { q: 'How should a read-only std::string parameter be passed to avoid copying heap bytes?', opts: ['std::string s', 'const std::string &s (or std::string_view)', 'std::string *s = 0', 'static string'], ans: 1, exp: 'const reference or string_view passes without copying characters.' },
            { q: 'Can a C++ reference be rebound to point to a different variable after initialization?', opts: ['Yes, r = &b', 'No, assignment through a reference updates the originally bound variable', 'Only const references', 'Only inside classes'], ans: 1, exp: 'Unlike pointers, references remain bound to their initial target forever.' },
            { q: 'What makes std::cout << x safer than printf("%d", x)?', opts: ['Automatic compile-time type safety via << overloading', 'Never allocates memory', 'C-only feature', 'Prints faster than binary I/O'], ans: 0, exp: 'Stream operators select exact type overloads statically without format specifier mismatches.' }
          ]
        },
        {
          id: 'cpp-syntax-comments',
          title: 'Setup, Toolchain, Comments & Namespaces',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['g++ / clang++ / MSVC', 'namespace scoping', 'Avoiding using namespace std;', 'Brace initialization'],
          shortSummary: 'Organize symbols cleanly using namespaces, qualify std:: explicitly, and use uniform brace initialization.',
          whyImportant: 'Global "using namespace std;" in headers pollutes every importer with std names like count, distance, or data causing hard collisions.',
          realWorldUse: 'Multi-library enterprise C++ (boost::, std::, grpc::) avoiding symbol clashes.',
          explanation: [
            'Namespaces group functions and types under prefixes (namespace net { void connect(); }). Access them via net::connect() or scoped using declarations inside .cpp files.',
            'Brace initialization `int x{5};` rejects narrowing conversions (e.g. `int x{3.5};` triggers a compiler error instead of silent truncation).'
          ],
          howItWorks: 'Scope resolution :: navigates namespaces cleanly with zero runtime cost.',
          syntax: 'namespace app {\n  constexpr int port{8080};\n}\nint p = app::port;',
          keyRules: ['NEVER write using namespace std; inside a .h header file.', 'Prefer uniform brace initialization {} to catch accidental narrowing.', 'Keep project code inside a dedicated root namespace.'],
          commonMistakes: ['Writing int x{3.9}; expecting truncation (compiler rejects narrowing inside braces!).', 'Colliding user functions named max() or distance() because of global using namespace std;.'],
          terminology: [
            { term: 'Scope Resolution (::)', definition: 'Operator navigating namespaces, classes, and enums.' },
            { term: 'Brace Initialization', definition: 'Uniform {val} initializer syntax preventing implicit narrowing conversions.' }
          ],
          code: '#include <iostream>\n\nnamespace metrics {\n  int ok_code{200};\n}\n\nint main() {\n  std::cout << "status=" << metrics::ok_code << "\\n";\n  return 0;\n}',
          expectedOutput: 'status=200',
          lineByLine: [
            { line: 'namespace metrics { int ok_code{200}; }', explanation: 'Places variable safely inside metrics namespace using brace init.' },
            { line: 'metrics::ok_code', explanation: 'Qualifies symbol explicitly with :: operator.' }
          ],
          exercise: {
            title: 'Scoped Nested Namespace',
            question: 'Define namespace cfg { constexpr int retries{3}; } and print "retries=3".',
            requirements: ['Use namespace cfg and :: resolution'],
            starterCode: '#include <iostream>\n\n// Define namespace cfg\n\nint main() {\n  // Print retries=3\n  return 0;\n}',
            hint: 'std::cout << "retries=" << cfg::retries << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'retries=3' }],
            solutionCode: '#include <iostream>\n\nnamespace cfg {\n  constexpr int retries{3};\n}\n\nint main() {\n  std::cout << "retries=" << cfg::retries << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Namespaces encapsulate constants without polluting global scope.'
          },
          mcqs: [
            { q: 'Why do C++ style guides forbid "using namespace std;" in .h header files?', opts: ['Slows CPU', 'Forces every file including the header into potential name collisions (e.g. std::data, std::min)', 'Compile error in C++20', 'Disables namespaces'], ans: 1, exp: 'Headers inject transitive pollution into every importer translation unit.' },
            { q: 'What happens with int count{4.7}; using brace initialization?', opts: ['Sets count=4 silently', 'Compile error/warning rejecting narrowing conversion', 'Sets count=5', 'Undefined behavior'], ans: 1, exp: 'List initialization forbids lossy narrowing.' },
            { q: 'Which operator accesses members inside a namespace?', opts: ['->', '.', '::', ':'], ans: 2, exp: 'Double colon :: performs scope resolution.' },
            { q: 'Since C++17, can nested namespaces be written concisely as namespace a::b::c { }?', opts: ['No', 'Yes, supported directly in C++17+', 'Only structs', 'Only in templates'], ans: 1, exp: 'C++17 introduced compact nested namespace definitions.' },
            { q: 'What problem does the "Most Vexing Parse" (Widget w();) refer to, and how do {} fix it?', opts: ['w() parses as a function declaration; Widget w{}; unambiguously constructs a Widget object', 'Heap leak', 'Infinite recursion', 'Wrong overload'], ans: 0, exp: 'Brace init removes declaration vs function ambiguity.' }
          ]
        },
        {
          id: 'cpp-variables-constants',
          title: 'Variables, auto, const & constexpr',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['auto type deduction', 'const runtime immutability', 'constexpr compile-time', 'Structured bindings (C++17)'],
          shortSummary: 'Deduce long iterator types with auto, enforce immutability with const, and evaluate constants at compile time via constexpr.',
          whyImportant: 'distinguishing const (cannot reassign after runtime init) from constexpr (known at compile time) unlocks template sizes and zero-cost lookup tables.',
          realWorldUse: 'Compile-time lookup tables, map unpacking with structured bindings, and immutable config.',
          explanation: [
            'auto deduces the exact type from the right-hand initializer at compile time—C++ stays 100% statically typed.',
            'constexpr guarantees evaluation at compile time when fed compile-time inputs, while const promises immutability once initialized (even from runtime cin input).'
          ],
          howItWorks: 'auto strips top-level const and references unless you write const auto&.',
          syntax: 'const auto &ref = item;\nconstexpr int table_size = 64;\nauto [x, y] = std::pair{10, 20};',
          keyRules: ['Use const auto& inside range-for loops to avoid accidental element copies.', 'auto variables MUST have an initializer expression.', 'Prefer constexpr over #define macros for typed constants.'],
          commonMistakes: ['Writing auto item : vec inside a loop (copies every struct!) instead of const auto& item : vec.', 'Expecting const int x = runtime_fn(); to work as an array size in constexpr contexts.'],
          terminology: [
            { term: 'Type Deduction (auto)', definition: 'Compiler inferring static variable type from its initializer.' },
            { term: 'Structured Binding', definition: 'C++17 auto [a, b] unpacking pairs, tuples, or structs cleanly.' }
          ],
          code: '#include <iostream>\n#include <utility>\n\nconstexpr int sq(int x) { return x * x; }\n\nint main() {\n  constexpr int area = sq(6);\n  auto [w, h] = std::pair{3, 4};\n  std::cout << "area=" << area << " sum=" << (w + h) << "\\n";\n  return 0;\n}',
          expectedOutput: 'area=36 sum=7',
          lineByLine: [
            { line: 'constexpr int sq(int x)', explanation: 'Evaluates cleanly at compile time when argument is constant.' },
            { line: 'auto [w, h] = std::pair{3, 4};', explanation: 'C++17 structured binding unpacks pair fields directly.' }
          ],
          exercise: {
            title: 'Compile-Time Cube & Binding',
            question: 'Write constexpr int cube(int x) and print cube(3) plus unpacked pair {5, 10} sum -> "27 15".',
            requirements: ['Use constexpr function', 'Use auto [a, b] structured binding'],
            starterCode: '#include <iostream>\n#include <utility>\n\n// Define constexpr cube\n\nint main() {\n  // Compute cube(3) and unpack pair{5,10}\n  return 0;\n}',
            hint: 'constexpr int cube(int x) { return x * x * x; } auto [a, b] = std::pair{5, 10};',
            testCases: [{ input: '(none)', expectedOutput: '27 15' }],
            solutionCode: '#include <iostream>\n#include <utility>\n\nconstexpr int cube(int x) { return x * x * x; }\n\nint main() {\n  constexpr int c = cube(3);\n  auto [a, b] = std::pair{5, 10};\n  std::cout << c << " " << (a + b) << "\\n";\n  return 0;\n}',
            solutionExplanation: 'cube(3) computes 27 at compile time and structured binding unpacks 5 + 10 = 15.'
          },
          mcqs: [
            { q: 'Does auto in C++ make a variable dynamically typed like Python?', opts: ['Yes, type can change later', 'No—type is inferred once at compile time and stays strictly static', 'Only inside functions', 'Only for ints'], ans: 1, exp: 'auto is purely compile-time type inference.' },
            { q: 'What happens if you write auto count; without assigning a value?', opts: ['Defaults to int 0', 'Compile error: cannot deduce auto without an initializer', 'Sets to void', 'Runtime error'], ans: 1, exp: 'The compiler needs an initializer expression to deduce the type.' },
            { q: 'Why write for (const auto &s : names) rather than for (auto s : names)?', opts: ['const auto& avoids copying each string while preventing accidental modification', 'auto s skips last element', 'const auto& works without headers', 'Required by C++11'], ans: 0, exp: 'Value loop copies each element on every iteration.' },
            { q: 'How does constexpr differ from const?', opts: ['Identical', 'constexpr requires a compile-time constant value; const can initialize at runtime', 'const is faster', 'constexpr is mutable'], ans: 1, exp: 'const only prevents modification after runtime or compile-time init.' },
            { q: 'Which C++17 syntax unpacks std::pair{10, 20} directly into x and y?', opts: ['let (x, y) =', 'auto [x, y] =', 'var {x, y} =', 'unpack x, y ='], ans: 1, exp: 'Structured bindings use auto [x, y].' }
          ]
        },
        {
          id: 'cpp-data-types',
          title: 'Data Types, <cstdint>, enum class & Type Aliases',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['<cstdint> fixed integers', 'enum class scoped enums', 'using aliases', 'bool & double'],
          shortSummary: 'Use strongly typed scoped enum class, <cstdint> fixed-width integers, and clean using aliases in C++.',
          whyImportant: 'Classic unscoped enums leak enumerators into surrounding scope and silently convert to int—enum class fixes both.',
          realWorldUse: 'Type-safe protocol enums, fixed binary record layouts, and readable template aliases.',
          explanation: [
            'Modern C++ replaces typedef with `using` aliases (`using Byte = uint8_t;`) which even work with templates (`template<class T> using Vec = std::vector<T>;`).',
            'Always prefer `enum class Color { Red, Green };` so enum values require `Color::Red` scoping and never silently mix with integers.'
          ],
          howItWorks: 'enum class defaults underlying storage to int unless specified (`enum class Code : uint8_t`).',
          syntax: 'enum class Mode : uint8_t { Fast, Safe };\nusing Bytes = std::uint32_t;',
          keyRules: ['Prefer enum class over unscoped C enum to avoid polluting scope.', 'Prefer using NewName = OldType; over C typedef.', 'Use <cstdint> types inside std namespace (std::uint32_t).'],
          commonMistakes: ['Attempting to print enum class directly with std::cout << m without static_cast<int>(m).', 'Assuming char is always signed across ARM vs x86 platforms.'],
          terminology: [
            { term: 'Scoped Enum (enum class)', definition: 'Strongly typed C++11 enumeration without implicit int conversion.' },
            { term: 'Type Alias (using)', definition: 'Modern replacement for typedef supporting templates.' }
          ],
          code: '#include <iostream>\n#include <cstdint>\n\nenum class Tier : std::uint8_t { Free = 1, Pro = 2 };\nusing Score = std::int32_t;\n\nint main() {\n  Tier t = Tier::Pro;\n  Score s = 95;\n  std::cout << "tier=" << static_cast<int>(t) << " score=" << s << "\\n";\n  return 0;\n}',
          expectedOutput: 'tier=2 score=95',
          lineByLine: [
            { line: 'enum class Tier : std::uint8_t', explanation: 'Compact 1-byte scoped enumeration.' },
            { line: 'static_cast<int>(t)', explanation: 'Explicitly converts scoped enum to int for streaming.' }
          ],
          exercise: {
            title: 'Scoped Status Enum Output',
            question: 'Define enum class Status { Idle = 10, Running = 20 }; set s = Status::Running and print static_cast<int>(s) -> "20".',
            requirements: ['Use enum class', 'Cast explicitly with static_cast<int>'],
            starterCode: '#include <iostream>\n\n// Define enum class Status\n\nint main() {\n  // Print Running integer value\n  return 0;\n}',
            hint: 'enum class Status { Idle = 10, Running = 20 };',
            testCases: [{ input: '(none)', expectedOutput: '20' }],
            solutionCode: '#include <iostream>\n\nenum class Status { Idle = 10, Running = 20 };\n\nint main() {\n  Status s = Status::Running;\n  std::cout << static_cast<int>(s) << "\\n";\n  return 0;\n}',
            solutionExplanation: 'enum class prevents implicit integer comparison while static_cast prints cleanly.'
          },
          mcqs: [
            { q: 'Why is enum class preferred over plain enum in modern C++?', opts: ['Enum members stay scoped inside Enum::Name and do not implicitly convert to int', 'Takes zero bytes', 'Allows floating-point values', 'Required for main()'], ans: 0, exp: 'enum class eliminates naming collisions and accidental numeric math.' },
            { q: 'Which modern keyword cleanly replaces C typedef (and also supports templates)?', opts: ['alias', 'define', 'using', 'typename'], ans: 2, exp: 'using Vec = std::vector<T>; works cleanly in templates where typedef cannot.' },
            { q: 'What header defines std::int64_t and std::uint8_t in C++?', opts: ['<stdint>', '<cstdint>', '<limits>', '<iostream>'], ans: 1, exp: '<cstdint> is the standard C++ wrapper placing types in std::.' },
            { q: 'What happens if you pass Status::Idle into int x = Status::Idle; when Status is enum class?', opts: ['Assigns 0', 'Compile error due to strong type safety', 'Crashes', 'Assigns NULL'], ans: 1, exp: 'Explicit static_cast<int> is required.' },
            { q: 'How many bytes does std::uint16_t occupy?', opts: ['1 byte', '2 bytes', '4 bytes', '8 bytes'], ans: 1, exp: '16 bits equals exactly 2 bytes.' }
          ]
        },
        {
          id: 'cpp-type-casting',
          title: 'C++ Casts (static_cast, const_cast, reinterpret_cast)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Why avoid C-style (T)x casts', 'static_cast<T>', 'const_cast pitfalls', 'dynamic_cast RTTI'],
          shortSummary: 'Replace dangerous C-style casts with explicit, searchable, compiler-checked C++ named casts.',
          whyImportant: 'C-style casts silently strip constness or reinterpret unrelated pointers; static_cast catches unsafe casts at compile time.',
          realWorldUse: 'Safe integer/double conversion, void* callback unpacking, and checked polymorphic downcasts.',
          explanation: [
            'C++ splits C-style (Type)expr into four explicit casts communicating intent: static_cast (well-defined value/upcast conversion), dynamic_cast (checked polymorphic downcast), const_cast (removing const), and reinterpret_cast (low-level bit/pointer reinterpretation).',
            'Always grep/review const_cast and reinterpret_cast tightly—mutating a truly const object via const_cast is undefined behavior!'
          ],
          howItWorks: 'static_cast fails compilation if types have no legal conversion path; dynamic_cast returns nullptr on failed pointer downcasts.',
          syntax: 'double ratio = static_cast<double>(hits) / total;\nDerived *d = dynamic_cast<Derived*>(base_ptr);',
          keyRules: ['Use static_cast<double>(a) / b instead of (double)a / b in C++.', 'Never use C-style (T)expr casts in new C++ code.', 'Check dynamic_cast<Derived*>(ptr) != nullptr before dereferencing.'],
          commonMistakes: ['Writing const_cast on an originally const variable and modifying it (UB!).', 'Using static_cast for unrelated pointers instead of catching errors.'],
          terminology: [
            { term: 'static_cast', definition: 'Compile-time checked cast for numeric conversions and inheritance up/down navigation.' },
            { term: 'dynamic_cast', definition: 'Runtime-checked polymorphic downcast returning nullptr on type mismatch.' }
          ],
          code: '#include <iostream>\n\nint main() {\n  int a = 9, b = 4;\n  double avg = static_cast<double>(a) / b;\n  std::cout << "avg=" << avg << "\\n";\n  return 0;\n}',
          expectedOutput: 'avg=2.25',
          lineByLine: [
            { line: 'static_cast<double>(a) / b', explanation: 'Safely promotes integer a to double before floating-point division.' }
          ],
          exercise: {
            title: 'Named static_cast Precision',
            question: 'Given int passed = 7, total = 8, compute percent = static_cast<double>(passed) / total * 100 and print "87.5".',
            requirements: ['Use static_cast<double> instead of C-style cast'],
            starterCode: '#include <iostream>\n\nint main() {\n  int passed = 7, total = 8;\n  // Compute percentage using static_cast\n  return 0;\n}',
            hint: 'double pct = static_cast<double>(passed) / total * 100.0;',
            testCases: [{ input: '(none)', expectedOutput: '87.5' }],
            solutionCode: '#include <iostream>\n\nint main() {\n  int passed = 7, total = 8;\n  double pct = static_cast<double>(passed) / total * 100.0;\n  std::cout << pct << "\\n";\n  return 0;\n}',
            solutionExplanation: 'static_cast converts passed to 7.0 before dividing by 8.'
          },
          mcqs: [
            { q: 'Which C++ cast should replace (double)count for numeric conversion?', opts: ['reinterpret_cast<double>', 'dynamic_cast<double>', 'static_cast<double>', 'const_cast<double>'], ans: 2, exp: 'static_cast handles standard arithmetic and compatible type conversions safely.' },
            { q: 'What does dynamic_cast<Derived*>(basePtr) return if basePtr does NOT actually hold a Derived?', opts: ['Throws compile error', 'Returns nullptr cleanly', 'Corrupts stack', 'Calls constructor'], ans: 1, exp: 'Pointer dynamic_cast returns nullptr on mismatch (reference version throws std::bad_cast).' },
            { q: 'Why are C-style (Type)x casts discouraged in C++?', opts: ['Slower CPU', 'They silently combine static_cast, const_cast, and reinterpret_cast without warning', 'Removed in C++20', 'Only support floats'], ans: 1, exp: 'C-style casts hide dangerous const-stripping or pointer reinterpretation.' },
            { q: 'What happens if you strip const via const_cast from a variable originally declared const int x = 5; and write to it?', opts: ['Updates x cleanly', 'Undefined behavior', 'Throws exception', 'Allocates heap'], ans: 1, exp: 'Modifying an object defined const is strictly undefined behavior.' },
            { q: 'Which cast converts between unrelated raw pointer addresses and uintptr_t integers?', opts: ['static_cast', 'reinterpret_cast', 'dynamic_cast', 'const_cast'], ans: 1, exp: 'reinterpret_cast performs low-level bit/address reinterpretation.' }
          ]
        },
        {
          id: 'cpp-iostream-io',
          title: 'Streams, std::getline, Formatting (<iomanip>) & C++20/23 I/O',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['std::cin & std::getline', 'cin >> vs getline newline pitfall', '<iomanip> fixed/setprecision', 'Stream state checks'],
          shortSummary: 'Format floats cleanly with <iomanip>, mix token reads safely with std::getline, and guard failed stream parses.',
          whyImportant: 'Calling std::getline right after std::cin >> x skips the line because >> leaves the trailing \\n in the buffer.',
          realWorldUse: 'Interactive CLI tools, CSV/log parsers, and clean decimal output.',
          explanation: [
            'std::cin >> x skips leading whitespace and leaves the newline character trailing in the buffer. Always flush leftover whitespace via `std::cin >> std::ws` or `std::cin.ignore()` before calling `std::getline`.',
            'Include `<iomanip>` for `std::fixed << std::setprecision(2)` when printing currency or metrics.'
          ],
          howItWorks: 'Streams maintain failbit/eofbit flags, letting `if (!(std::cin >> val))` reject bad input safely.',
          syntax: 'std::cout << std::fixed << std::setprecision(2) << price;\nstd::getline(std::cin >> std::ws, line);',
          keyRules: ['Use std::cin >> std::ws before std::getline after formatted >> reads.', 'Use std::fixed << std::setprecision(n) for fixed decimals.', 'Inspect stream state (if (!std::cin)) on numeric input.'],
          commonMistakes: ['Calling getline immediately after cin >> age and getting an empty string.', 'Setting precision without std::fixed (which sets total significant digits instead of decimal places!).'],
          terminology: [
            { term: 'std::ws', definition: 'Stream manipulator discarding leading whitespace/newlines before getline.' },
            { term: 'failbit', definition: 'Stream error flag set when extraction fails to match the requested type.' }
          ],
          code: '#include <iostream>\n#include <iomanip>\n\nint main() {\n  double total = 19.5;\n  std::cout << std::fixed << std::setprecision(2) << "Total=$" << total << "\\n";\n  return 0;\n}',
          expectedOutput: 'Total=$19.50',
          lineByLine: [
            { line: 'std::fixed << std::setprecision(2)', explanation: 'Formats exactly 2 digits after the decimal point.' },
            { line: 'std::cout << "Total=$" << total', explanation: 'Outputs Total=$19.50.' }
          ],
          exercise: {
            title: 'Fixed Decimal Invoice Output',
            question: 'Use <iomanip> to print double rate = 3.14159 rounded to 3 decimal places: "3.142".',
            requirements: ['Include <iomanip>', 'Use std::fixed and std::setprecision(3)'],
            starterCode: '#include <iostream>\n#include <iomanip>\n\nint main() {\n  double rate = 3.14159;\n  // Print 3.142\n  return 0;\n}',
            hint: 'std::cout << std::fixed << std::setprecision(3) << rate << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '3.142' }],
            solutionCode: '#include <iostream>\n#include <iomanip>\n\nint main() {\n  double rate = 3.14159;\n  std::cout << std::fixed << std::setprecision(3) << rate << "\\n";\n  return 0;\n}',
            solutionExplanation: 'std::fixed anchors setprecision to fractional digits cleanly.'
          },
          mcqs: [
            { q: 'Why does std::getline(std::cin, name) return "" immediately after std::cin >> age?', opts: ['>> leaves the trailing \\n in cin buffer and getline stops at \\n', 'getline clears age', 'Buffer overflow', 'Requires flush'], ans: 0, exp: 'Consuming leftover whitespace with std::cin >> std::ws prevents empty line reads.' },
            { q: 'Without std::fixed, what does std::setprecision(2) << 123.456 output?', opts: ['123.46', '1.2e+02 (2 significant digits total!)', '123.45', '0.12'], ans: 1, exp: 'Without fixed, setprecision controls total significant digits, not fractional decimals.' },
            { q: 'How do you skip leftover whitespace safely before std::getline(std::cin, s)?', opts: ['std::getline(std::cin >> std::ws, s)', 'std::cin.reset()', 'flush(cin)', 'endl'], ans: 0, exp: 'std::ws discards any leading newlines/spaces before reading.' },
            { q: 'How can code detect if a user entered "abc" into int n; std::cin >> n;?', opts: ['Check if (n == -1)', 'Check if (!std::cin)', 'Throw auto error', 'Check n == NULL'], ans: 1, exp: 'Stream converts to false in boolean context when failbit is set.' },
            { q: 'Which manipulator fills padded numeric widths with zeros (e.g. 007)?', opts: ['std::setw(3) << std::setfill(\'0\')', 'std::zeropad(3)', 'std::fixed', 'std::left'], ans: 0, exp: 'setw and setfill from <iomanip> format leading zeros cleanly.' }
          ]
        },
        {
          id: 'cpp-operators',
          title: 'Operators, Spaceship (<=> C++20) & Short-Circuiting',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Arithmetic & modulo', 'bool logical ops', 'C++20 three-way <=>', 'Increment & precedence'],
          shortSummary: 'Use standard arithmetic, short-circuit boolean logic, ternary expressions, and C++20 <=> ordering cleanly.',
          whyImportant: 'C++20 spaceship operator (<=>) auto-generates all 6 comparison operators (<, <=, >, >=, ==, !=) on structs in one line.',
          realWorldUse: 'Sortable domain structs, short-circuit pointer guards, and clean comparison logic.',
          explanation: [
            'Operators mirror C semantics with stronger bool types (`true`/`false` instead of raw 1/0) and overloadable semantics on user classes.',
            'C++20 adds `auto operator<=>(const S&) const = default;` in `<compare>` to synthesize full lexicographical comparisons cleanly.'
          ],
          howItWorks: 'Defaulted operator<=> compares class members in declaration order at zero boilerplate cost.',
          syntax: 'bool safe = ptr != nullptr && ptr->valid;\nauto operator<=>(const Point&) const = default;',
          keyRules: ['Prefer nullptr over NULL or 0 for pointer checks.', 'Remember && binds tighter than ||; wrap mixed conditions in parentheses.', 'Only overload operators when their mathematical/domain meaning is obvious.'],
          commonMistakes: ['Writing a < b < c (evaluates (a < b) -> bool 0/1, then compares 0/1 < c!).', 'Forgetting parentheses around ternary inside std::cout << (ok ? 1 : 0).'],
          terminology: [
            { term: 'Spaceship Operator (<=>)', definition: 'C++20 three-way comparison operator synthesizing ordering relations.' },
            { term: 'Short-Circuit Guard', definition: 'Condition checking ptr != nullptr && ptr->size() > 0 safely left-to-right.' }
          ],
          code: '#include <iostream>\n\nint main() {\n  int x = 14;\n  bool in_range = (x >= 10 && x <= 20);\n  std::cout << (in_range ? "VALID" : "OUT") << "\\n";\n  return 0;\n}',
          expectedOutput: 'VALID',
          lineByLine: [
            { line: 'bool in_range = (x >= 10 && x <= 20);', explanation: 'Combines two relational checks properly with &&.' },
            { line: 'std::cout << (in_range ? "VALID" : "OUT")', explanation: 'Parentheses guard lower-precedence ternary operator inside << stream.' }
          ],
          exercise: {
            title: 'Parenthesized Range & Ternary Guard',
            question: 'Given int score = 75, check if (score >= 50 && score <= 100) and print "PASS" else "FAIL".',
            requirements: ['Use && rather than chained < comparison'],
            starterCode: '#include <iostream>\n\nint main() {\n  int score = 75;\n  // Check range and print PASS or FAIL\n  return 0;\n}',
            hint: 'std::cout << ((score >= 50 && score <= 100) ? "PASS" : "FAIL") << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'PASS' }],
            solutionCode: '#include <iostream>\n\nint main() {\n  int score = 75;\n  std::cout << ((score >= 50 && score <= 100) ? "PASS" : "FAIL") << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Both bounds are joined with && and wrapped in parentheses inside std::cout.'
          },
          mcqs: [
            { q: 'Why does if (10 < x < 20) fail logically in C++ when x = 50?', opts: ['Syntax error', '(10 < 50) yields true (1), and 1 < 20 is ALSO true!', 'Compile warning only', 'x becomes 20'], ans: 1, exp: 'Chained comparisons evaluate left-to-right; write (10 < x && x < 20).' },
            { q: 'Why should std::cout << cond ? "A" : "B"; wrap the ternary in parentheses?', opts: ['<< has higher precedence than ?:', 'Ternary requires braces', 'Compiler deletes strings', 'Faster'], ans: 0, exp: '<< binds tighter than ?:, causing cout << cond to run before ternary.' },
            { q: 'What does C++20 operator<=>(const T&) const = default; auto-generate cleanly?', opts: ['Only + and -', 'All comparison operators (<, <=, >, >=, ==, !=)', 'Stream <<', 'Move constructor'], ans: 1, exp: 'Spaceship synthesizes relational ops concisely.' },
            { q: 'Which literal represents a null pointer safely with overload resolution in modern C++?', opts: ['0', 'NULL', 'nullptr', 'void'], ans: 2, exp: 'nullptr has distinct std::nullptr_t type preventing overload confusion with int 0.' },
            { q: 'What does ++i do differently from i++ when used standalone inside a for-loop header?', opts: ['Identical for built-in int; pre-increment avoids copying temporary iterators on custom classes', 'Skips element 0', 'Post-increment is infinite', 'Decrements'], ans: 0, exp: 'Prefer ++it for iterators to avoid temporary copies.' }
          ]
        }
      ]
    },
    {
      id: 'cpp-m2-core',
      title: 'Module 2: Core Control Flow, Strings & STL Vectors',
      description: 'std::string & string_view, conditions, switch, range-for loops, functions/defaults, recursion, vectors, and sets/tuples.',
      topics: [
        {
          id: 'cpp-strings',
          title: 'std::string & Zero-Copy std::string_view (C++17)',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['std::string dynamic text', 'substr & find', 'std::string_view non-owning', 'npos sentinel checks'],
          shortSummary: 'Manipulate safe dynamic text with std::string and pass read-only slices without allocation via std::string_view.',
          whyImportant: 'Passing const char* or string literals into const std::string& allocates heap memory—std::string_view avoids it cleanly.',
          realWorldUse: 'HTTP parsers, log tokenizers, and config readers.',
          explanation: [
            'std::string manages heap character buffers automatically (supporting +, ==, .size(), .find(), .substr()).',
            'C++17 std::string_view stores just a pointer + length, letting helpers inspect string literals and substrings without allocating heap copies.'
          ],
          howItWorks: 'find() returns std::string::npos when a substring does not exist—always check pos != std::string::npos.',
          syntax: 'std::string s = "codepulse";\nif (s.find("pulse") != std::string::npos) { /* found */ }',
          keyRules: ['Compare search results against std::string::npos explicitly.', 'Accept std::string_view (by value!) for read-only string function parameters.', 'NEVER store a std::string_view pointing to a temporary std::string that goes out of scope!'],
          commonMistakes: ['Returning a std::string_view pointing to a destroyed local std::string (dangling view!).', 'Treating find() return as boolean instead of comparing to std::string::npos (index 0 is falsy if treated as bool!).'],
          terminology: [
            { term: 'std::string_view', definition: 'Non-owning {const char*, size_t} slice referencing existing string bytes.' },
            { term: 'std::string::npos', definition: 'Max size_t sentinel indicating pattern not found in find().' }
          ],
          code: '#include <iostream>\n#include <string>\n#include <string_view>\n\nbool has_prefix(std::string_view txt, std::string_view pre) {\n  return txt.substr(0, pre.size()) == pre;\n}\n\nint main() {\n  std::string url = "https://codepulse.dev";\n  std::cout << "tls=" << has_prefix(url, "https") << " len=" << url.size() << "\\n";\n  return 0;\n}',
          expectedOutput: 'tls=1 len=21',
          lineByLine: [
            { line: 'std::string_view txt', explanation: 'Accepts std::string or string literal zero-copy.' },
            { line: 'txt.substr(0, pre.size()) == pre', explanation: 'Slices view in O(1) without heap allocation and compares characters.' }
          ],
          exercise: {
            title: 'Extract Username Before @',
            question: 'Find "@" in std::string email = "ada@dev.io" and print the username substring "ada".',
            requirements: ['Use email.find(\'@\')', 'Check pos != std::string::npos', 'Use email.substr(0, pos)'],
            starterCode: '#include <iostream>\n#include <string>\n\nint main() {\n  std::string email = "ada@dev.io";\n  // Extract and print username\n  return 0;\n}',
            hint: 'auto pos = email.find(\'@\'); if (pos != std::string::npos) std::cout << email.substr(0, pos) << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'ada' }],
            solutionCode: '#include <iostream>\n#include <string>\n\nint main() {\n  std::string email = "ada@dev.io";\n  auto pos = email.find(\'@\');\n  if (pos != std::string::npos) {\n    std::cout << email.substr(0, pos) << "\\n";\n  }\n  return 0;\n}',
            solutionExplanation: 'find locates index 3 and substr(0, 3) returns "ada".'
          },
          mcqs: [
            { q: 'Why pass std::string_view by value instead of const std::string& for read-only parameters?', opts: ['Avoids heap allocation when callers pass C literals "hello" or substrings', 'Allows modifying caller string', 'Allocates heap faster', 'Required in C++98'], ans: 0, exp: 'string_view binds literals and substrings without heap allocations.' },
            { q: 'What value does s.find("z") return when "z" is absent?', opts: ['-1 int', 'std::string::npos', '0', 'nullptr'], ans: 1, exp: 'Check pos != std::string::npos.' },
            { q: 'What dangerous bug happens if std::string_view sv = make_temp_string(); returns a destroyed temporary?', opts: ['Auto extends lifetime', 'Dangling pointer / undefined behavior', 'Empty string always', 'Compile warning only'], ans: 1, exp: 'string_view does not own memory; never bind it to an expiring temporary string.' },
            { q: 'Does str1 == str2 compare actual characters on std::string in C++?', opts: ['No, compares addresses like char*', 'Yes, operator== compares contents cleanly', 'Only first letter', 'Throws exception'], ans: 1, exp: 'std::string overloads == for full lexicographical content equality.' },
            { q: 'Is std::string_view guaranteed to be NUL-terminated at sv.data()[sv.size()]?', opts: ['Yes always', 'No—substr views point inside larger strings without NUL; avoid passing .data() directly to C APIs expecting NUL', 'Only for empty views', 'Always NUL'], ans: 1, exp: 'Substring string_views do not insert a trailing \\0.' }
          ]
        },
        {
          id: 'cpp-if-switch',
          title: 'Conditionals, Init-Statements in if/switch (C++17) & Branching',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['if / else if / else', 'C++17 if (init; cond)', 'switch with [[fallthrough]]', 'Guard clauses'],
          shortSummary: 'Limit lookup variable scope cleanly with C++17 if (init; cond) statements and annotated switch branches.',
          whyImportant: 'Scoping lookup iterators cleanly inside the if block prevents accidental misuse later in the function.',
          realWorldUse: 'Map lookups (if (auto it = m.find(k); it != m.end())), lock acquisition, and status dispatch.',
          explanation: [
            'C++17 introduced init-statements directly inside `if` and `switch`: `if (auto x = compute(); x > 0) { ... }` limits `x` cleanly to the if/else chain.',
            'Use the standard `[[fallthrough]];` attribute if a switch case intentionally drops into the next case so `-Wimplicit-fallthrough` stays quiet.'
          ],
          howItWorks: 'The initializer runs once before evaluating the condition; its destructor runs cleanly after else ends.',
          syntax: 'if (auto pos = s.find(":"); pos != std::string::npos) {\n  // pos lives only here\n}',
          keyRules: ['Scope temporary check/iterator variables using if (init; cond).', 'Always include break or [[fallthrough]]; in non-empty switch cases.', 'Prefer early return guards over deep nested if ladders.'],
          commonMistakes: ['Omitting break in switch cases.', 'Writing if (a = b) when testing equality a == b.'],
          terminology: [
            { term: 'if-init Statement', definition: 'C++17 syntax initializing a scoped helper variable inside if/switch headers.' },
            { term: '[[fallthrough]]', definition: 'Standard attribute marking intentional switch case fall-through.' }
          ],
          code: '#include <iostream>\n#include <string>\n\nint main() {\n  std::string hdr = "Port:8080";\n  if (auto p = hdr.find(\':\'); p != std::string::npos) {\n    std::cout << "Val=" << hdr.substr(p + 1) << "\\n";\n  }\n  return 0;\n}',
          expectedOutput: 'Val=8080',
          lineByLine: [
            { line: 'if (auto p = hdr.find(\':\'); p != std::string::npos)', explanation: 'Declares p scoped only to this conditional branch.' },
            { line: 'hdr.substr(p + 1)', explanation: 'Extracts port slice after colon.' }
          ],
          exercise: {
            title: 'Scoped Init-if Key Check',
            question: 'Using C++17 if (auto pos = txt.find(\'=\'); pos != std::string::npos), extract value from "env=prod" -> "prod".',
            requirements: ['Use C++17 if-with-initializer syntax'],
            starterCode: '#include <iostream>\n#include <string>\n\nint main() {\n  std::string txt = "env=prod";\n  // Use C++17 if (auto pos = ...; ...)\n  return 0;\n}',
            hint: 'if (auto pos = txt.find(\'=\'); pos != std::string::npos) std::cout << txt.substr(pos + 1) << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'prod' }],
            solutionCode: '#include <iostream>\n#include <string>\n\nint main() {\n  std::string txt = "env=prod";\n  if (auto pos = txt.find(\'=\'); pos != std::string::npos) {\n    std::cout << txt.substr(pos + 1) << "\\n";\n  }\n  return 0;\n}',
            solutionExplanation: 'pos stays cleanly confined to the conditional statement.'
          },
          mcqs: [
            { q: 'Where is variable v visible in if (auto v = get(); v > 0) { ... } else { ... }?', opts: ['Entire function', 'Only inside the if and matching else blocks', 'Only inside the condition', 'Global scope'], ans: 1, exp: 'C++17 init-variables span both the if branch and any attached else branches, then destroy cleanly.' },
            { q: 'Which standard C++17 attribute suppresses warnings for intentional switch fall-through?', opts: ['[[skip]]', '[[fallthrough]]', '[[next]]', '[[continue]]'], ans: 1, exp: '[[fallthrough]]; documents intentional pass-through.' },
            { q: 'Can you switch directly on std::string values in C++?', opts: ['Yes in C++20', 'No—switch only accepts integral/enum types; use if/else or hash dispatch maps', 'Only literal strings', 'Yes with using std'], ans: 1, exp: 'C++ switch remains restricted to integral and enum values.' },
            { q: 'How does bool print by default on std::cout unless std::boolalpha is set?', opts: ['true / false', '1 / 0', 'T / F', 'yes / no'], ans: 1, exp: 'Streams print bools as 1/0 until std::boolalpha is enabled.' },
            { q: 'Which pattern eliminates deep 4-level nested if pyramids?', opts: ['Using goto everywhere', 'Inverting checks with early return guard clauses', 'More switch blocks', 'Templates'], ans: 1, exp: 'Early returns keep happy paths shallow and readable.' }
          ]
        },
        {
          id: 'cpp-for-range-loops',
          title: 'for Loops & Range-Based for (const auto&) Loops',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Indexed for loop', 'Range-based for (const auto&)', 'Structured binding over maps', 'Iterator invalidation danger'],
          shortSummary: 'Iterate cleanly over vectors and containers using C++11 range-for loops while avoiding copy and invalidation traps.',
          whyImportant: 'Range-for loops eliminate manual index off-by-one bugs cleanly across vectors, arrays, strings, and maps.',
          realWorldUse: 'Processing rows, rendering entities, and filtering collections.',
          explanation: [
            'Range-based `for (const auto &item : collection)` works on any container providing `begin()`/`end()`, including raw C arrays and std::initializer_list.',
            'NEVER push_back or erase elements inside a container WHILE iterating it with a range-for loop—that invalidates hidden iterators immediately!'
          ],
          howItWorks: 'Compiler desugars range-for cleanly into begin()/end() iterator loop.',
          syntax: 'for (const auto &x : nums) { sum += x; }\nfor (auto &x : nums) { x *= 2; } // mutate in-place',
          keyRules: ['Use const auto& for read-only iteration over strings/vectors/structs.', 'Use auto& only when mutating elements in-place.', 'Never insert/erase elements in the container you are currently iterating with range-for.'],
          commonMistakes: ['Mutating container size (push_back/erase) inside range-for loop.', 'Copying every large element via for (auto x : vec).'],
          terminology: [
            { term: 'Range-Based for', definition: 'C++11 loop syntax iterating all elements between begin() and end().' },
            { term: 'Iterator Invalidation', definition: 'Corrupting active loop pointers when a vector reallocates on push_back.' }
          ],
          code: '#include <iostream>\n#include <vector>\n\nint main() {\n  std::vector<int> nums{2, 4, 6};\n  for (auto &x : nums) x *= 10;\n  int total = 0;\n  for (const auto &x : nums) total += x;\n  std::cout << "total=" << total << "\\n";\n  return 0;\n}',
          expectedOutput: 'total=120',
          lineByLine: [
            { line: 'for (auto &x : nums) x *= 10;', explanation: 'Reference & mutates vector elements to 20, 40, 60 in place.' },
            { line: 'for (const auto &x : nums)', explanation: 'Reads elements cleanly without modifying or copying.' }
          ],
          exercise: {
            title: 'In-Place Doubler with Range-For',
            question: 'Double every element of std::vector<int> v{1, 3, 5} using range-for reference and print their sum "18".',
            requirements: ['Use for (auto &n : v) to mutate elements', 'Sum and print total'],
            starterCode: '#include <iostream>\n#include <vector>\n\nint main() {\n  std::vector<int> v{1, 3, 5};\n  // Double elements and print sum\n  return 0;\n}',
            hint: 'for (auto &n : v) n *= 2; then sum elements.',
            testCases: [{ input: '(none)', expectedOutput: '18' }],
            solutionCode: '#include <iostream>\n#include <vector>\n\nint main() {\n  std::vector<int> v{1, 3, 5};\n  int sum = 0;\n  for (auto &n : v) {\n    n *= 2;\n    sum += n;\n  }\n  std::cout << sum << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Doubling {1,3,5} produces {2,6,10} totaling 18.'
          },
          mcqs: [
            { q: 'Which range-for header mutates elements of std::vector<int> v directly?', opts: ['for (int x : v)', 'for (const auto &x : v)', 'for (auto &x : v)', 'for (auto x : &v)'], ans: 2, exp: 'Non-const reference auto &x binds directly to each element.' },
            { q: 'Why must you NEVER call v.push_back(x) inside for (const auto &elem : v)?', opts: ['push_back reallocates v buffer, invalidating the range-for end/current iterators -> UB!', 'Creates duplicates only', 'Compile error', 'Sorts elements'], ans: 0, exp: 'Vector reallocation invalidates all iterators.' },
            { q: 'Does range-for work on fixed raw C arrays like int arr[4] = {1,2,3,4}; inside the same scope?', opts: ['No, vectors only', 'Yes, std::begin/std::end deduce array size automatically', 'Only char arrays', 'Only with pointers'], ans: 1, exp: 'Range-for works cleanly on bounded arrays (though NOT on decayed int* pointers).' },
            { q: 'What does C++20 range-for with init-statement look like?', opts: ['for (size_t i = 0; auto x : vec)', 'while (auto x : vec)', 'for each (x in vec)', 'loop x : vec'], ans: 0, exp: 'C++20 allows an init-statement right inside range-based for headers.' },
            { q: 'When iterating std::vector<std::string> for read-only printing, which form is optimal?', opts: ['for (std::string s : v)', 'for (const auto &s : v)', 'for (auto *s : v)', 'while(v.size())'], ans: 1, exp: 'const auto& prevents allocating string copies on every iteration.' }
          ]
        },
        {
          id: 'cpp-while-loops',
          title: 'while, do-while, break, continue & Loops Control',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['while stream reading', 'do-while retry pattern', 'break & continue', 'Two-pointer while'],
          shortSummary: 'Drive unknown-length iteration, input retries, and two-pointer algorithms cleanly with while and do-while.',
          whyImportant: 'Two-pointer left/right scans and stream reading loops naturally express termination dynamically with while.',
          realWorldUse: 'Palindrome checks, binary search loops, and socket read loops.',
          explanation: [
            'Use while when iteration count depends on runtime conditions (two pointers `left < right`, queue draining `!q.empty()`).',
            'do-while guarantees one execution before evaluating its condition; keep loop mutation statements safely before any `continue;`.'
          ],
          howItWorks: 'while checks condition before entering; do-while checks after body.',
          syntax: 'int l = 0, r = n - 1;\nwhile (l < r) {\n  std::swap(a[l++], a[r--]);\n}',
          keyRules: ['Verify loop progress happens before continue in while loops.', 'Use !vec.empty() cleanly rather than vec.size() > 0.', 'Beware unsigned underflow on decrementing size_t indices down to 0!'],
          commonMistakes: ['Writing for (size_t i = n - 1; i >= 0; i--) — unsigned size_t is ALWAYS >= 0 (infinite loop!).', 'Forgetting break in menu while(true) loops.'],
          terminology: [
            { term: 'Unsigned Wraparound Trap', definition: 'size_t decrementing past 0 wraps to SIZE_MAX making i >= 0 always true.' },
            { term: 'Two-Pointer Loop', definition: 'Converging left/right indices inside a while (l < r) loop.' }
          ],
          code: '#include <iostream>\n#include <string>\n\nbool is_pal(const std::string &s) {\n  size_t l = 0, r = s.empty() ? 0 : s.size() - 1;\n  while (l < r) {\n    if (s[l] != s[r]) return false;\n    l++; r--;\n  }\n  return true;\n}\n\nint main() {\n  std::cout << is_pal("level") << " " << is_pal("code") << "\\n";\n  return 0;\n}',
          expectedOutput: '1 0',
          lineByLine: [
            { line: 'size_t l = 0, r = s.empty() ? 0 : s.size() - 1;', explanation: 'Safely avoids unsigned underflow on empty strings.' },
            { line: 'while (l < r)', explanation: 'Compares outer pairs moving inward cleanly in O(n).' }
          ],
          exercise: {
            title: 'Drain Sum Until Negative',
            question: 'Scan {4, 7, 2, -1, 9} with a while loop stopping cleanly before -1 and print sum "13".',
            requirements: ['Use while loop stopping on negative sentinel'],
            starterCode: '#include <iostream>\n#include <vector>\n\nint main() {\n  std::vector<int> a{4, 7, 2, -1, 9};\n  // Sum until negative\n  return 0;\n}',
            hint: 'size_t i = 0; while (i < a.size() && a[i] >= 0) { sum += a[i++]; }',
            testCases: [{ input: '(none)', expectedOutput: '13' }],
            solutionCode: '#include <iostream>\n#include <vector>\n\nint main() {\n  std::vector<int> a{4, 7, 2, -1, 9};\n  size_t i = 0;\n  int sum = 0;\n  while (i < a.size() && a[i] >= 0) {\n    sum += a[i++];\n  }\n  std::cout << sum << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Stops at -1 after accumulating 4 + 7 + 2 = 13.'
          },
          mcqs: [
            { q: 'Why does for (size_t i = n - 1; i >= 0; i--) loop infinitely?', opts: ['size_t is unsigned so i-- from 0 wraps to ~1.8e19, always >= 0!', 'Compile error', 'n is constant', 'i++ skips 0'], ans: 0, exp: 'Use signed ptrdiff_t/int or reverse loop pattern for (size_t i = n; i-- > 0;).' },
            { q: 'Why guard s.empty() before computing s.size() - 1 in C++?', opts: ['s.size() is unsigned size_t, so 0 - 1 underflows to SIZE_MAX!', 'Empty strings return -1', 'Crash at compile', 'Throws exception'], ans: 0, exp: 'Unsigned 0 - 1 wraps to max size_t instead of -1.' },
            { q: 'Which loop checks the exit predicate AFTER running the block once?', opts: ['for', 'while', 'do-while', 'range-for'], ans: 2, exp: 'do { ... } while (cond); executes at least once.' },
            { q: 'In a two-level nested loop, what does break inside the inner loop exit?', opts: ['Both loops', 'Only the inner loop', 'Main function', 'Nothing'], ans: 1, exp: 'break exits only one loop level.' },
            { q: 'How can you cleanly break out of deeply nested loops in modern C++ without ugly flag variables?', opts: ['Use continue', 'Wrap the nested search in a small helper function and use return', 'Use global variables', 'Throws int'], ans: 1, exp: 'Returning early from a well-named helper eliminates nested break flags.' }
          ]
        },
        {
          id: 'cpp-functions-params',
          title: 'Functions, Default Arguments, Inline & Scope',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Default parameter values', 'inline headers', 'Pass-by-value vs const& vs &', 'Return value optimization (RVO)'],
          shortSummary: 'Design clean C++ function signatures with trailing default arguments, const& inputs, and RVO-friendly returns.',
          whyImportant: 'Modern C++ lets functions return std::vector or std::string by value at zero copy cost thanks to guaranteed Copy Elision / RVO!',
          realWorldUse: 'Clean factory helpers, configurable APIs, and expressive math/collection helpers.',
          explanation: [
            'Default parameters in C++ MUST occupy trailing rightmost slots (`void log(std::string_view msg, int level = 1)`), and are typically specified in the declaration rather than repeated in the definition.',
            'Since C++17, returning freshly constructed objects (`return std::vector<int>{1,2,3};`) constructs directly in the caller stack frame—never wrap return locals in std::move(local), which actually blocks NRVO!'
          ],
          howItWorks: 'Return Value Optimization constructs the returned value straight into the caller slot.',
          syntax: 'int retry_delay(int base, int mult = 2) { return base * mult; }',
          keyRules: ['Place default arguments ONLY on trailing rightmost parameters.', 'Return freshly built vectors/strings by value cleanly—do NOT return std::move(local).', 'Pass cheap primitives (int, double, string_view) by value; heavy containers by const&.'],
          commonMistakes: ['Putting a default argument before a non-default parameter.', 'Writing return std::move(result); disabling compiler NRVO elision.'],
          terminology: [
            { term: 'RVO / Copy Elision', definition: 'Compiler optimization building a returned object directly inside the caller destination.' },
            { term: 'Default Argument', definition: 'Fallback parameter value supplied automatically when omitted at the call site.' }
          ],
          code: '#include <iostream>\n#include <string_view>\n\nint clamp_val(int v, int lo = 0, int hi = 100) {\n  if (v < lo) return lo;\n  if (v > hi) return hi;\n  return v;\n}\n\nint main() {\n  std::cout << clamp_val(120) << " " << clamp_val(5, 10, 20) << "\\n";\n  return 0;\n}',
          expectedOutput: '100 10',
          lineByLine: [
            { line: 'int clamp_val(int v, int lo = 0, int hi = 100)', explanation: 'Defaults lo and hi when omitted at call site.' },
            { line: 'clamp_val(120)', explanation: 'Uses defaults lo=0, hi=100 -> returns 100.' }
          ],
          exercise: {
            title: 'Configurable Power Function',
            question: 'Write int pow_n(int base, int exp = 2) computing base^exp iteratively; print pow_n(5) and pow_n(2, 4) -> "25 16".',
            requirements: ['Default exp = 2', 'Loop exp times'],
            starterCode: '#include <iostream>\n\n// Write pow_n(int base, int exp = 2)\n\nint main() {\n  std::cout << pow_n(5) << " " << pow_n(2, 4) << "\\n";\n  return 0;\n}',
            hint: 'int res = 1; for (int i = 0; i < exp; i++) res *= base; return res;',
            testCases: [{ input: '(none)', expectedOutput: '25 16' }],
            solutionCode: '#include <iostream>\n\nint pow_n(int base, int exp = 2) {\n  int res = 1;\n  for (int i = 0; i < exp; i++) res *= base;\n  return res;\n}\n\nint main() {\n  std::cout << pow_n(5) << " " << pow_n(2, 4) << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Default exp=2 handles squaring cleanly while accepting explicit exponents.'
          },
          mcqs: [
            { q: 'Which function signature is INVALID in C++?', opts: ['void f(int a, int b = 2)', 'void f(int a = 1, int b)', 'void f(int a = 1, int b = 2)', 'void f()'], ans: 1, exp: 'Default parameters must be trailing—non-default parameters cannot follow defaulted ones.' },
            { q: 'Why should you write return vec; rather than return std::move(vec); for local vectors?', opts: ['return vec permits Named Return Value Optimization (zero move/zero copy)', 'std::move deletes elements', 'Syntax error', 'Moves to stack'], ans: 0, exp: 'Explicit std::move disables NRVO copy elision.' },
            { q: 'If a function has both prototype and definition, where should default argument = 10 appear?', opts: ['Both', 'Only in the declaration (prototype)', 'Only in definition', 'Neither'], ans: 1, exp: 'Redefining defaults in both declaration and definition is a compile error.' },
            { q: 'Which parameter type avoids copying large std::vector<int> read-only inputs?', opts: ['std::vector<int> v', 'const std::vector<int> &v', 'static vector', 'vector&&'], ans: 1, exp: 'const reference aliases the caller vector with zero heap copy.' },
            { q: 'Can you return a local variable by non-const reference (int& make_num())?', opts: ['Yes safely', 'No—dangling reference undefined behavior once stack frame exits', 'Works for int only', 'Promotes to heap'], ans: 1, exp: 'Never return references or pointers to destroyed local variables.' }
          ]
        },
        {
          id: 'cpp-vector-sort',
          title: 'STL Containers, Iterators & Algorithms (std::vector & sort)',
          chapterTitle: 'Chapter 3: Containers & STL',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['std::vector', 'Iterators begin/end', 'std::sort & binary_search', 'reserve() preallocation'],
          shortSummary: 'Store dynamic arrays safely with std::vector and manipulate ranges using STL <algorithm> functions.',
          whyImportant: 'std::vector is the default container in C++: contiguous memory layout, RAII cleanup, and O(n log n) std::sort.',
          realWorldUse: 'Particle systems, in-memory indices, and fast sorting pipelines.',
          explanation: [
            'std::vector<T> wraps a contiguous heap array with automatic growth and RAII destruction.',
            'Prefer reserve(n) before pushing n known elements to eliminate intermediate reallocations, and use std::sort(v.begin(), v.end()) (often Introsort, faster than C qsort due to inline comparator templates!).'
          ],
          howItWorks: 'STL algorithms operate over [begin, end) half-open iterator ranges.',
          syntax: 'std::vector<int> v{4, 1, 9};\nstd::sort(v.begin(), v.end());',
          keyRules: ['Use std::vector as your default sequence container.', 'Call v.reserve(n) when final size is known ahead of push_back loops.', 'Use .at(i) when bounds-checked exception safety is needed vs [] for hot paths.'],
          commonMistakes: ['Holding pointers/references to vector elements across push_back() (reallocates!).', 'Sorting with std::greater<>() forgotten when descending order is needed.'],
          terminology: [
            { term: 'Iterator Range [begin, end)', definition: 'Half-open pair where begin points to element 0 and end points one-past-last.' },
            { term: 'Introsort', definition: 'Hybrid quicksort+heapsort+insertion sort powering std::sort in guaranteed O(n log n) worst-case.' }
          ],
          code: '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n  std::vector<int> nums = {30, 5, 18, 2};\n  std::sort(nums.begin(), nums.end());\n  std::cout << "min=" << nums.front() << " max=" << nums.back() << "\\n";\n  return 0;\n}',
          expectedOutput: 'min=2 max=30',
          lineByLine: [
            { line: 'std::vector<int> nums = {30, 5, 18, 2};', explanation: 'Dynamic contiguous array initialized with 4 elements.' },
            { line: 'std::sort(nums.begin(), nums.end());', explanation: 'Sorts ascending in O(n log n) with template-inlined comparison.' }
          ],
          exercise: {
            title: 'Vector Median Finder',
            question: 'Sort std::vector<int> v{9, 1, 5, 3, 7} and print middle element v[v.size()/2] -> "5".',
            requirements: ['Use std::vector and std::sort'],
            starterCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n  std::vector<int> v{9, 1, 5, 3, 7};\n  // Sort and print middle\n  return 0;\n}',
            hint: 'std::sort(v.begin(), v.end()); std::cout << v[v.size() / 2] << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '5' }],
            solutionCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\n\nint main() {\n  std::vector<int> v{9, 1, 5, 3, 7};\n  std::sort(v.begin(), v.end());\n  std::cout << v[v.size() / 2] << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Sorting turns {9,1,5,3,7} into {1,3,5,7,9}, where index 2 is 5.'
          },
          mcqs: [
            { q: 'Why is C++ std::sort consistently faster than C qsort on primitive vectors?', opts: ['Templates inline the < comparison directly without function-pointer call overhead per compare', 'Uses multiple GPUs', 'Skips half the elements', 'O(n) sorting'], ans: 0, exp: 'Inlined comparisons optimize cleanly in registers.' },
            { q: 'What does v.reserve(1000) change on an empty std::vector<int> v?', opts: ['Pushes 1000 zeros (changes size())', 'Pre-allocates heap capacity for 1000 elements while size() remains 0', 'Sorts elements', 'Fixes max size forever'], ans: 1, exp: 'reserve() sets capacity(), whereas resize() constructs elements and alters size().' },
            { q: 'How does v.at(idx) differ from v[idx] on out-of-bounds idx?', opts: ['No difference', 'v.at() throws std::out_of_range cleanly; v[] is unchecked UB', 'Returns 0', 'Auto-grows vector'], ans: 1, exp: '.at() checks bounds and throws.' },
            { q: 'What does std::sort(v.rbegin(), v.rend()) produce?', opts: ['Crash', 'Descending sort using reverse iterators', 'Ascending sort', 'Reverses only pairs'], ans: 1, exp: 'Reverse iterators sort cleanly from largest to smallest.' },
            { q: 'Which std::array<int, N> advantage makes it better than raw int arr[N]?', opts: ['Tracks .size() cleanly without decaying to int*', 'Uses heap memory', 'Grows dynamically', 'Slower indexing'], ans: 0, exp: 'std::array keeps value semantics and knows .size() everywhere.' }
          ]
        },
        {
          id: 'cpp-sets-tuples',
          title: 'std::set, std::unordered_set, std::tuple & std::optional',
          chapterTitle: 'Chapter 3: Containers & STL',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Sorted std::set vs hash unordered_set', 'std::tuple & std::tie', 'C++17 std::optional', 'Membership queries'],
          shortSummary: 'Maintain deduplicated sets (ordered O(log n) or hashed O(1)), heterogeneous tuples, and nullable std::optional returns.',
          whyImportant: 'std::optional replaces magic -1 / nullptr return traps cleanly across modern C++ APIs.',
          realWorldUse: 'Unique visitor tracking, optional cache lookup results, and multi-return values.',
          explanation: [
            'std::set keeps elements unique and sorted (Red-Black tree, O(log n)), whereas std::unordered_set hashes elements for average O(1) lookup.',
            'std::optional<T> models a value that may or may not exist without heap allocation or sentinel integers.'
          ],
          howItWorks: 'C++20 sets expose `.contains(key)` directly instead of verbose `.find(key) != .end()`.',
          syntax: 'std::unordered_set<int> seen{1, 2, 2};\nstd::optional<int> find_even(int x);',
          keyRules: ['Use std::unordered_set when you only need fast membership without sorted order.', 'Check opt.has_value() or if (opt) before accessing *opt (or use opt.value_or(fallback)).', 'Use std::set when you need ordered iteration or lower_bound().'],
          commonMistakes: ['Dereferencing *opt directly on an empty std::nullopt (undefined behavior!).', 'Expecting std::unordered_set iteration order to be sorted.'],
          terminology: [
            { term: 'std::optional<T>', definition: 'Stack-allocated wrapper holding either T or std::nullopt.' },
            { term: 'Red-Black Tree', definition: 'Self-balancing binary search tree backing ordered std::set and std::map.' }
          ],
          code: '#include <iostream>\n#include <unordered_set>\n#include <optional>\n\nstd::optional<int> first_dup(const int *a, int n) {\n  std::unordered_set<int> seen;\n  for (int i = 0; i < n; i++) {\n    if (!seen.insert(a[i]).second) return a[i];\n  }\n  return std::nullopt;\n}\n\nint main() {\n  int a[] = {3, 8, 5, 8};\n  std::cout << "dup=" << first_dup(a, 4).value_or(-1) << "\\n";\n  return 0;\n}',
          expectedOutput: 'dup=8',
          lineByLine: [
            { line: 'seen.insert(a[i]).second', explanation: 'insert() returns {iterator, inserted_bool}; false means item already existed.' },
            { line: '.value_or(-1)', explanation: 'Extracts value safely or yields -1 when std::nullopt.' }
          ],
          exercise: {
            title: 'Unique Word Deduplicator',
            question: 'Insert {"go","rust","go","cpp","rust"} into std::set<std::string> and print total unique count -> "3".',
            requirements: ['Use std::set<std::string>', 'Print s.size()'],
            starterCode: '#include <iostream>\n#include <set>\n#include <string>\n\nint main() {\n  // Insert tags and print unique count\n  return 0;\n}',
            hint: 'std::set<std::string> s{"go","rust","go","cpp","rust"}; std::cout << s.size() << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '3' }],
            solutionCode: '#include <iostream>\n#include <set>\n#include <string>\n\nint main() {\n  std::set<std::string> s{"go", "rust", "go", "cpp", "rust"};\n  std::cout << s.size() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'std::set silently ignores duplicate insertions and keeps 3 unique sorted keys.'
          },
          mcqs: [
            { q: 'What happens if you dereference *opt on a std::optional<int> holding std::nullopt?', opts: ['Returns 0', 'Undefined behavior (unlike opt.value() which throws std::bad_optional_access)', 'Returns -1', 'Compile error'], ans: 1, exp: 'Use .value_or(...) or guard with if (opt) before *opt.' },
            { q: 'Which container offers O(1) average lookup without maintaining sorted order?', opts: ['std::set', 'std::unordered_set', 'std::vector', 'std::list'], ans: 1, exp: 'unordered_set uses hash buckets.' },
            { q: 'What does the .second field returned by set.insert(x) tell you?', opts: ['Element value', 'bool indicating whether x was newly inserted (true) or already present (false)', 'Hash bucket index', 'Container capacity'], ans: 1, exp: 'Avoids separate lookup before insert.' },
            { q: 'Which C++20 method checks set/map membership cleanly without comparing .end()?', opts: ['.has(k)', '.contains(k)', '.exists(k)', '.includes(k)'], ans: 1, exp: 'C++20 added .contains(k) on all associative containers.' },
            { q: 'Can std::tuple store elements of mixed types (e.g. int, double, std::string)?', opts: ['No, only homogeneous like std::vector', 'Yes, std::tuple<int, double, std::string>', 'Only 2 items max', 'Only pointers'], ans: 1, exp: 'std::tuple generalizes std::pair to arbitrary fixed compile-time types.' }
          ]
        }
      ]
    },
    {
      id: 'cpp-m3-intermediate',
      title: 'Module 3: Maps, Recursion, OOP & File Exceptions',
      description: 'unordered_map vs map, recursion, classes/constructors/encapsulation, inheritance, virtual polymorphism, operator overloading, interfaces, exceptions, and fstream.',
      topics: [
        {
          id: 'cpp-unordered-map',
          title: 'std::map vs std::unordered_map & Iterators',
          chapterTitle: 'Chapter 3: Containers & STL',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Tree map O(log n) vs Hash map O(1)', 'operator[] insertion pitfall', 'try_emplace (C++17)', 'Structured iteration'],
          shortSummary: 'Pick between sorted std::map and O(1) std::unordered_map cleanly without accidental zero-insertion from operator[].',
          whyImportant: 'Calling m[missing_key] silently inserts a default-constructed entry and mutates the map!',
          realWorldUse: 'Frequency counters, routing tables, LRU caches, and symbol maps.',
          explanation: [
            'std::map stores sorted keys in a balanced tree (O(log n)); std::unordered_map hashes keys into buckets (average O(1)).',
            'Use m.find(k) (or C++20 m.contains(k)) when checking existence—unlike m[k], find() never allocates missing keys and works on const maps!'
          ],
          howItWorks: 'Structured binding `for (const auto &[k, v] : m)` unpacks every key/value pair cleanly.',
          syntax: 'std::unordered_map<std::string, int> freq;\nfreq["cpp"]++;\nif (auto it = freq.find("cpp"); it != freq.end()) { /* it->second */ }',
          keyRules: ['Use find()/contains() for lookups—never operator[] on read checks.', 'Use const std::unordered_map& parameters (which reject operator[]).', 'Prefer try_emplace() over insert() to avoid creating temporary values on duplicate keys.'],
          commonMistakes: ['Testing if (map[key]) expecting pure read check—inserts key: 0 into the map!', 'Trying to call map[key] on a const map parameter (does not compile!).'],
          terminology: [
            { term: 'Subscript Auto-Insertion', definition: 'Behavior of map[k] creating a default-initialized entry when key k is absent.' },
            { term: 'try_emplace', definition: 'C++17 map method constructing the value in-place only if key is absent.' }
          ],
          code: '#include <iostream>\n#include <unordered_map>\n#include <string>\n\nint main() {\n  std::unordered_map<std::string, int> votes;\n  for (const auto *lang : {"cpp", "go", "cpp"}) votes[lang]++;\n  std::cout << "cpp=" << votes.at("cpp") << " size=" << votes.size() << "\\n";\n  return 0;\n}',
          expectedOutput: 'cpp=2 size=2',
          lineByLine: [
            { line: 'votes[lang]++;', explanation: 'Creates key with 0 if missing and increments to 1, then 2.' },
            { line: 'votes.at("cpp")', explanation: 'Reads safely without inserting if key were missing.' }
          ],
          exercise: {
            title: 'Frequency Lookup & Read Guard',
            question: 'Count words {"api","web","api","db"} in std::unordered_map and safely check "sql" count with find() without inserting "sql", printing "2 2".',
            requirements: ['Use find() for missing check so map size stays 3 (Wait: print cpp-like counts)'],
            starterCode: '#include <iostream>\n#include <unordered_map>\n#include <string>\n\nint main() {\n  std::unordered_map<std::string, int> m;\n  for (const auto *w : {"api", "web", "api", "db"}) m[w]++;\n  int sql = m.count("sql") ? m.at("sql") : 0;\n  std::cout << m.at("api") << " " << sql << " " << m.size() << "\\n";\n  return 0;\n}',
            hint: 'Keep map.count("sql") check before .at("sql") so size stays 3.',
            testCases: [{ input: '(none)', expectedOutput: '2 0 3' }],
            solutionCode: '#include <iostream>\n#include <unordered_map>\n#include <string>\n\nint main() {\n  std::unordered_map<std::string, int> m;\n  for (const auto *w : {"api", "web", "api", "db"}) m[w]++;\n  int sql = m.count("sql") ? m.at("sql") : 0;\n  std::cout << m.at("api") << " " << sql << " " << m.size() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Checking count/find before lookup avoids inserting "sql", keeping size=3.'
          },
          mcqs: [
            { q: 'Why does calling m["missing"] inside a read-only check cause subtle bugs?', opts: ['Throws immediately', 'Silently inserts "missing" with default value 0 and grows size()', 'Returns nullptr', 'Clears map'], ans: 1, exp: 'operator[] mutates the map by inserting missing keys.' },
            { q: 'Why does a function accepting const std::unordered_map<std::string, int>& m fail to compile m["x"]?', opts: ['No operator[] exists on const maps because [] can insert', 'unordered_map lacks operator[]', 'Wrong template type', 'Needs #include <vector>'], ans: 0, exp: 'Use m.find("x") or m.at("x") on const map references.' },
            { q: 'Which complexity difference divides std::map vs std::unordered_map lookups?', opts: ['O(1) vs O(log n)', 'O(log n) sorted tree vs O(1) average hash table', 'Both O(n)', 'Both O(1)'], ans: 1, exp: 'std::map guarantees O(log n) sorted order; unordered_map averages O(1).' },
            { q: 'Which loop unpacks key and value cleanly in C++17?', opts: ['for (auto k, v : m)', 'for (const auto &[k, v] : m)', 'for (pair : m)', 'foreach m'], ans: 1, exp: 'Structured bindings unpack each pair cleanly without copies.' },
            { q: 'When should you pick std::map over std::unordered_map?', opts: ['When you need sorted keys or range queries like lower_bound(k)', 'Always faster', 'For integers only', 'When RAM is unlimited'], ans: 0, exp: 'Tree ordering enables lower_bound/upper_bound and deterministic sorted iteration.' }
          ]
        },
        {
          id: 'cpp-recursion',
          title: 'Recursion, Memoization & Recursive Lambdas',
          chapterTitle: 'Chapter 4: Functions & OOP',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Recursive algorithms', 'std::vector memoization', 'std::function recursion', 'C++23 deducing this'],
          shortSummary: 'Solve tree, backtracking, and DP problems recursively in C++ using vector memo tables.',
          whyImportant: 'Replacing exponential O(2^n) naive recursion with O(n) vector memoization transforms slow recursion into interview-optimal solutions.',
          realWorldUse: 'Expression AST evaluators, file-tree traversal, and dynamic programming.',
          explanation: [
            'Pass memo tables (`std::vector<long long> &memo`) by reference down recursive calls so all subtrees share cached answers without global variables.',
            'Remember default stack frames limit deep C++ recursion around ~10k–100k levels—convert linear tail chains to loops.'
          ],
          howItWorks: 'Check `if (memo[n] != -1) return memo[n];` right after the base case.',
          syntax: 'long long fib(int n, std::vector<long long> &memo) {\n  if (n <= 1) return n;\n  if (memo[n] != -1) return memo[n];\n  return memo[n] = fib(n-1, memo) + fib(n-2, memo);\n}',
          keyRules: ['Pass memo vector by non-const reference (`&memo`)—passing by value copies the entire table every call!', 'Place base cases before memo indexing.', 'Use explicit std::stack for ultra-deep graphs (> 50k nodes).'],
          commonMistakes: ['Passing std::vector memo by VALUE instead of `&memo` -> O(2^n) time + huge copies!', 'Missing base case causing SIGSEGV stack overflow.'],
          terminology: [
            { term: 'Memoization', definition: 'Top-down recursive caching avoiding recomputation of identical subproblems.' },
            { term: 'std::function', definition: 'Type-erased callable wrapper able to reference itself recursively (with small heap/vtable cost).' }
          ],
          code: '#include <iostream>\n#include <vector>\n\nlong long fib(int n, std::vector<long long> &m) {\n  if (n <= 1) return n;\n  if (m[n] != -1) return m[n];\n  return m[n] = fib(n - 1, m) + fib(n - 2, m);\n}\n\nint main() {\n  int n = 10;\n  std::vector<long long> memo(n + 1, -1);\n  std::cout << "fib(10)=" << fib(n, memo) << "\\n";\n  return 0;\n}',
          expectedOutput: 'fib(10)=55',
          lineByLine: [
            { line: 'std::vector<long long> memo(n + 1, -1);', explanation: 'Pre-fills slots 0..10 with -1 sentinel.' },
            { line: 'std::vector<long long> &m', explanation: 'Reference parameter shares cache across all calls.' }
          ],
          exercise: {
            title: 'Recursive Stair Climb Ways',
            question: 'Compute ways(6) to climb 6 stairs taking 1 or 2 steps at a time using memoization -> "13".',
            requirements: ['Use recursive function with vector memo reference'],
            starterCode: '#include <iostream>\n#include <vector>\n\nint ways(int n, std::vector<int> &m) {\n  // Base cases n<=1 -> 1; recursive sum ways(n-1)+ways(n-2)\n  return 0;\n}\n\nint main() {\n  std::vector<int> m(7, -1);\n  std::cout << ways(6, m) << "\\n";\n  return 0;\n}',
            hint: 'if (n <= 1) return 1; if (m[n] != -1) return m[n]; return m[n] = ways(n-1,m) + ways(n-2,m);',
            testCases: [{ input: '(none)', expectedOutput: '13' }],
            solutionCode: '#include <iostream>\n#include <vector>\n\nint ways(int n, std::vector<int> &m) {\n  if (n <= 1) return 1;\n  if (m[n] != -1) return m[n];\n  return m[n] = ways(n - 1, m) + ways(n - 2, m);\n}\n\nint main() {\n  std::vector<int> m(7, -1);\n  std::cout << ways(6, m) << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Memoization computes ways(6) = 13 in O(n) time instead of O(2^n).'
          },
          mcqs: [
            { q: 'What happens if you declare int fib(int n, std::vector<int> memo) WITHOUT &?', opts: ['No change', 'Every recursive call copies the entire vector and loses cached values!', 'Compile error', 'Auto converts to pointer'], ans: 1, exp: 'Pass memo by reference (`&memo`) so subproblems write into one shared cache.' },
            { q: 'What time complexity does naive recursive Fibonacci without memoization have?', opts: ['O(n)', 'O(n log n)', 'O(2^n)', 'O(log n)'], ans: 2, exp: 'Each node branches into two overlapping calls exponentially.' },
            { q: 'Why does std::vector<long long> memo(n + 1, -1) allocate n + 1 slots?', opts: ['So index n is directly valid without off-by-one access', 'STL requirement', 'For alignment', 'For stack safety'], ans: 0, exp: 'Index 0..n inclusive requires n + 1 entries.' },
            { q: 'Why cannot plain auto lam = [&](int x){ return lam(x-1); }; compile without C++23 or std::function?', opts: ['auto cannot deduce a variable\'s type while referencing itself in its own initializer', 'Lambdas cannot recurse', 'Missing return type', 'Needs pointers'], ans: 0, exp: 'Use std::function or C++23 explicit `this auto&& self`.' },
            { q: 'When is iterative std::stack DFS preferred over C++ recursion?', opts: ['Always slower', 'When tree/graph depth can exceed tens of thousands of nodes risking stack overflow', 'Only on Windows', 'Only with floats'], ans: 1, exp: 'Heap-backed std::stack grows safely to gigabytes.' }
          ]
        },
        {
          id: 'cpp-oop-classes',
          title: 'Classes, Objects, Access Specifiers & const Methods',
          chapterTitle: 'Chapter 4: Functions & OOP',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['class vs struct defaults', 'private / public encapsulation', 'const member methods', 'this pointer'],
          shortSummary: 'Model domain entities with C++ classes, private state encapsulation, and const-qualified observer methods.',
          whyImportant: 'Marking getters `const` lets callers invoke them on `const Obj&` parameters cleanly.',
          realWorldUse: 'Account balances, matrix objects, and stateful network connections.',
          explanation: [
            'In C++, `class` members default to `private`, whereas `struct` members default to `public`—that is the ONLY technical difference between class and struct!',
            'Suffixing read-only member methods with `const` (`int balance() const`) guarantees they do not mutate object fields and allows calls on `const Account&`.'
          ],
          howItWorks: 'Non-static methods receive a hidden `Class* this` (or `const Class* this` for const methods).',
          syntax: 'class Wallet {\n  int cents_{0};\npublic:\n  void add(int c) { cents_ += c; }\n  int cents() const { return cents_; }\n};',
          keyRules: ['Keep class data members private and expose validated methods.', 'Mark every non-mutating getter/method with trailing const.', 'Prefer struct for passive data bundles and class for invariant-maintaining objects.'],
          commonMistakes: ['Forgetting trailing const on getters, making them uncallable on const T& parameters!', 'Forgetting semicolon after class } closing brace.'],
          terminology: [
            { term: 'const Member Function', definition: 'Method with trailing const promising not to modify non-mutable fields.' },
            { term: 'Access Specifier', definition: 'public, private, or protected boundary controlling member visibility.' }
          ],
          code: '#include <iostream>\n\nclass Counter {\n  int count_{0};\npublic:\n  void inc() { ++count_; }\n  int value() const { return count_; }\n};\n\nint main() {\n  Counter c;\n  c.inc(); c.inc();\n  const Counter &ref = c;\n  std::cout << "count=" << ref.value() << "\\n";\n  return 0;\n}',
          expectedOutput: 'count=2',
          lineByLine: [
            { line: 'int count_{0};', explanation: 'Private field defaulting to 0 cleanly via NSDMI.' },
            { line: 'int value() const', explanation: 'Const-qualified getter works seamlessly through const Counter& ref.' }
          ],
          exercise: {
            title: 'Encapsulated Bank Account Class',
            question: 'Create class Account with private balance_ = 0, void deposit(int amt) guarding amt > 0, and int balance() const; deposit(50), try deposit(-10), print "50".',
            requirements: ['Keep balance_ private', 'Mark balance() const'],
            starterCode: '#include <iostream>\n\nclass Account {\n  // Private balance_, public deposit and balance() const\n};\n\nint main() {\n  Account acc;\n  acc.deposit(50);\n  acc.deposit(-10);\n  std::cout << acc.balance() << "\\n";\n  return 0;\n}',
            hint: 'if (amt > 0) balance_ += amt;',
            testCases: [{ input: '(none)', expectedOutput: '50' }],
            solutionCode: '#include <iostream>\n\nclass Account {\n  int balance_{0};\npublic:\n  void deposit(int amt) { if (amt > 0) balance_ += amt; }\n  int balance() const { return balance_; }\n};\n\nint main() {\n  Account acc;\n  acc.deposit(50);\n  acc.deposit(-10);\n  std::cout << acc.balance() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Guarding negative amounts maintains valid invariant balance_ >= 0.'
          },
          mcqs: [
            { q: 'What is the ONLY language difference between struct and class in C++?', opts: ['struct cannot have methods', 'struct defaults to public members/inheritance; class defaults to private', 'struct lives on stack and class only on heap', 'struct has no constructors'], ans: 1, exp: 'Both support methods, inheritance, constructors, and destructors identically.' },
            { q: 'What happens if you call obj.get_id() on const User &obj when get_id() lacks trailing const?', opts: ['Works fine', 'Compile error: passing const User as non-const this discards qualifiers', 'Returns 0', 'Runtime warning'], ans: 1, exp: 'Only const-qualified methods may be called on const objects/references.' },
            { q: 'Why append trailing underscore like balance_ or m_balance on private fields?', opts: ['Compiler speed', 'Prevents shadowing constructor/method parameters cleanly', 'Required by C++20', 'Makes variable static'], ans: 1, exp: 'Distinguishes member state from local parameters.' },
            { q: 'What happens inside non-static class methods when you access `this`?', opts: ['Pointer to current object instance', 'Static counter', 'Reference to parent class', 'Heap size'], ans: 0, exp: '`this` is a pointer to the invoked instance.' },
            { q: 'Why declare data members private rather than public on invariant classes?', opts: ['Enforces validation rules in one place so invalid states become impossible', 'Uses half as much RAM', 'Eliminates destructors', 'Allows C linking'], ans: 0, exp: 'Encapsulation guarantees invariants (like non-negative balances) hold.' }
          ]
        },
        {
          id: 'cpp-constructors-raii',
          title: 'Constructors, Initializer Lists, Destructors & RAII',
          chapterTitle: 'Chapter 4: Functions & OOP',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Member initializer lists', 'explicit single-arg constructors', 'Destructors (~Class)', 'Rule of Zero / Rule of Five'],
          shortSummary: 'Initialize members directly via initializer lists, guard implicit conversions with explicit, and automate cleanup via RAII destructors.',
          whyImportant: 'Assigning inside constructor body default-constructs members FIRST then overwrites them—initializer lists build them once directly!',
          realWorldUse: 'std::lock_guard mutex locks, file handle wrappers, and zero-leak resource management.',
          explanation: [
            'Member initializer lists (`Point(int x, int y) : x_(x), y_(y) {}`) initialize fields in their DECLARATION order in the class, which is mandatory for const/reference fields.',
            'Mark single-argument constructors `explicit` unless implicit conversion is explicitly desired! And follow the Rule of Zero: rely on std::string/std::vector/unique_ptr so you rarely write manual destructors or copy constructors.'
          ],
          howItWorks: 'Destructors run automatically in reverse construction order when scope exits—even if an exception is thrown!',
          syntax: 'class Timer {\n  std::string name_;\npublic:\n  explicit Timer(std::string n) : name_(std::move(n)) {}\n  ~Timer() { /* automatic cleanup */ }\n};',
          keyRules: ['Always use member initializer lists rather than assigning fields in constructor body.', 'Mark single-arg constructors explicit to stop silent unintended type conversions.', 'Follow the Rule of Zero by holding RAII members (std::string, unique_ptr, vector).'],
          commonMistakes: ['Listing initializer fields in a different order from class declarations (always initializes in declaration order!).', 'Omitting explicit on Buffer(int size) and accidentally passing an int where Buffer was expected.'],
          terminology: [
            { term: 'Member Initializer List', definition: 'Syntax `: field_(arg)` constructing fields directly before constructor body executes.' },
            { term: 'Rule of Zero', definition: 'Designing classes out of existing RAII types so compiler-generated destructor/copy/move work automatically.' }
          ],
          code: '#include <iostream>\n#include <string>\n\nclass ScopeLogger {\n  std::string tag_;\npublic:\n  explicit ScopeLogger(std::string tag) : tag_(std::move(tag)) {\n    std::cout << "Enter:" << tag_ << " ";\n  }\n  ~ScopeLogger() {\n    std::cout << "Exit:" << tag_ << "\\n";\n  }\n};\n\nint main() {\n  {\n    ScopeLogger log("TX");\n  }\n  return 0;\n}',
          expectedOutput: 'Enter:TX Exit:TX',
          lineByLine: [
            { line: 'explicit ScopeLogger(std::string tag) : tag_(std::move(tag))', explanation: 'Moves parameter directly into member in initializer list and prevents implicit string->ScopeLogger conversion.' },
            { line: '~ScopeLogger()', explanation: 'Fires automatically when closing brace } is reached.' }
          ],
          exercise: {
            title: 'Explicit Box Initializer List',
            question: 'Create class Box with const int size_; and explicit Box(int s) : size_(s) {} plus int size() const; construct Box b(12) and print "12".',
            requirements: ['const int size_ MUST use initializer list', 'Use explicit on Box(int s)'],
            starterCode: '#include <iostream>\n\nclass Box {\n  // const int size_, explicit constructor, int size() const\n};\n\nint main() {\n  Box b(12);\n  std::cout << b.size() << "\\n";\n  return 0;\n}',
            hint: 'const int size_; public: explicit Box(int s) : size_(s) {}',
            testCases: [{ input: '(none)', expectedOutput: '12' }],
            solutionCode: '#include <iostream>\n\nclass Box {\n  const int size_;\npublic:\n  explicit Box(int s) : size_(s) {}\n  int size() const { return size_; }\n};\n\nint main() {\n  Box b(12);\n  std::cout << b.size() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'const fields can only be initialized in the member initializer list, never assigned in { }.'
          },
          mcqs: [
            { q: 'In what order are class member fields initialized in a constructor?', opts: ['Alphabetical', 'Order listed inside the class declaration (regardless of initializer list order)', 'Reverse order', 'Random'], ans: 1, exp: 'C++ initializes members strictly in declaration order and destroys them in reverse order.' },
            { q: 'What does prefixing `explicit` on single-arg constructor Widget(int n) prevent?', opts: ['Calling Widget w(5)', 'Silent implicit conversion from 5 into temporary Widget when passed to functions', 'Copy construction', 'Heap allocation'], ans: 1, exp: 'explicit stops unexpected implicit conversions.' },
            { q: 'Which member type CANNOT be assigned in the constructor body and MUST use an initializer list?', opts: ['int', 'double', 'const fields and reference (&) fields', 'bool'], ans: 2, exp: 'const and references must initialize upon creation.' },
            { q: 'What happens to local stack RAII destructors if an exception is thrown inside a block?', opts: ['Skipped (leaked)', 'Stack unwinding automatically invokes every constructed destructor', 'Program exits without cleanup', 'Only runs on release build'], ans: 1, exp: 'Stack unwinding invokes destructors reliably.' },
            { q: 'If you manually manage a raw pointer resource and write a custom destructor (~MyVec), which rule says you must define/delete copy and move ops too?', opts: ['Rule of Zero', 'Rule of Three / Five', 'Rule of One', 'No rule'], ans: 1, exp: 'Manual ownership requires destructor + copy ctor + copy assign (+ move ctor + move assign).' }
          ]
        },
        {
          id: 'cpp-inheritance',
          title: 'Inheritance, Base Construction & protected Access',
          chapterTitle: 'Chapter 4: Functions & OOP',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['public inheritance (is-a)', 'Calling Base constructor', 'protected vs private', 'Composition vs inheritance'],
          shortSummary: 'Share interfaces and base initialization cleanly via public inheritance while preferring composition when only reusing logic.',
          whyImportant: 'Non-public inheritance hides public base methods unexpectedly; base constructors always run before derived fields.',
          realWorldUse: 'Custom exception subclasses, UI widget hierarchies, and pluggable transport adapters.',
          explanation: [
            'Always specify `class Derived : public Base` cleanly (`class D : Base` defaults to private inheritance!).',
            'Derived constructors invoke `Base(args)` inside the member initializer list before derived members construct; destruction runs derived-first then base.'
          ],
          howItWorks: 'Base subobject is laid out inside Derived memory and destroyed automatically when ~Derived finishes.',
          syntax: 'class Dog : public Animal {\npublic:\n  explicit Dog(std::string n) : Animal(std::move(n)) {}\n};',
          keyRules: ['Use `: public Base` explicitly for is-a inheritance.', 'Prefer composition (has-a member field) when you just want helper functionality.', 'Keep destructor virtual in base classes designed for polymorphic deletion!'],
          commonMistakes: ['Writing class Dog : Animal (defaults to PRIVATE inheritance, blocking Animal* upcasts!).', 'Slicing objects by passing Derived by value to void fn(Base b) instead of const Base &b.'],
          terminology: [
            { term: 'Object Slicing', definition: 'Dropping derived class fields/vtable when copying a Derived object by value into a Base parameter.' },
            { term: 'Upcasting', definition: 'Converting Derived* / Derived& safely to Base* / Base&.' }
          ],
          code: '#include <iostream>\n#include <string>\n\nclass Entity {\nprotected:\n  std::string id_;\npublic:\n  explicit Entity(std::string id) : id_(std::move(id)) {}\n};\n\nclass Player : public Entity {\n  int hp_;\npublic:\n  Player(std::string id, int hp) : Entity(std::move(id)), hp_(hp) {}\n  void print() const { std::cout << id_ << ":" << hp_ << "\\n"; }\n};\n\nint main() {\n  Player p("Hero", 100);\n  p.print();\n  return 0;\n}',
          expectedOutput: 'Hero:100',
          lineByLine: [
            { line: 'class Player : public Entity', explanation: 'Inherits id_ cleanly via public inheritance.' },
            { line: ': Entity(std::move(id)), hp_(hp)', explanation: 'Initializes Entity base before Player members.' }
          ],
          exercise: {
            title: 'Derived Employee Salary Bonus',
            question: 'Inherit Manager publicly from Staff(int base), add bonus_, implement total() const returning base_ + bonus_, and print total(5000, 1500) -> "6500".',
            requirements: ['Use protected int base_ in Staff', 'Call Staff(b) in Manager initializer list'],
            starterCode: '#include <iostream>\n\nclass Staff {\nprotected: int base_;\npublic: explicit Staff(int b) : base_(b) {}\n};\n// Define Manager inheriting public Staff\n\nint main() {\n  // Instantiate Manager(5000, 1500) and print total()\n  return 0;\n}',
            hint: 'class Manager : public Staff { int bonus_; public: Manager(int b, int bo) : Staff(b), bonus_(bo) {} int total() const { return base_ + bonus_; } };',
            testCases: [{ input: '(none)', expectedOutput: '6500' }],
            solutionCode: '#include <iostream>\n\nclass Staff {\nprotected: int base_;\npublic: explicit Staff(int b) : base_(b) {}\n};\nclass Manager : public Staff {\n  int bonus_;\npublic:\n  Manager(int b, int bo) : Staff(b), bonus_(bo) {}\n  int total() const { return base_ + bonus_; }\n};\n\nint main() {\n  Manager m(5000, 1500);\n  std::cout << m.total() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Manager initializes base Staff cleanly and sums protected base_ with private bonus_.'
          },
          mcqs: [
            { q: 'What happens if you pass Derived d into void process(Base b) by value?', opts: ['Virtual functions preserve Derived behavior', 'Object slicing strips Derived data and vptr down to plain Base', 'Compile error', 'Auto-converts to reference'], ans: 1, exp: 'Passing polymorphic bases by value slices derived parts; accept const Base& b.' },
            { q: 'What is the construction and destruction order for Derived inheriting Base?', opts: ['Derived ctor first, Base dtor first', 'Base ctor first -> Derived ctor; Derived dtor first -> Base dtor', 'Random order', 'Only Derived runs'], ans: 1, exp: 'Bases construct before derived and destroy in reverse.' },
            { q: 'What does class Sub : Super { ... } default to in C++?', opts: ['public inheritance', 'private inheritance', 'protected inheritance', 'compile error'], ans: 1, exp: 'Always write `class Sub : public Super` explicitly.' },
            { q: 'When should you prefer composition (having a Logger member) over inheritance (inheriting Logger)?', opts: ['When relation is "has-a" rather than "is-a"', 'Never', 'Only for ints', 'To enable slicing'], ans: 0, exp: 'Composition reduces tight coupling across hierarchies.' },
            { q: 'Can a private member of Base be accessed directly by methods inside Derived?', opts: ['Yes', 'No—only public and protected members are directly accessible to Derived', 'Only via friend keyword', 'Both B and C are right (not directly without protected or friend)'], ans: 3, exp: 'private members remain hidden even to subclasses unless friend or protected.' }
          ]
        },
        {
          id: 'cpp-smart-ptr',
          title: 'OOP Virtual Polymorphism, Templates & Smart Pointers',
          chapterTitle: 'Chapter 4: Functions & OOP',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['virtual & override', 'Virtual destructor rule', 'std::unique_ptr & make_unique', 'Abstract = 0 interfaces'],
          shortSummary: 'Build polymorphic class hierarchies safely with virtual, override, virtual destructors, and std::unique_ptr.',
          whyImportant: 'Deleting a Derived object via Base* WITHOUT a virtual destructor triggers undefined behavior and leaks Derived fields!',
          realWorldUse: 'Plugin registries, UI trees, and engine scene graphs.',
          explanation: [
            'Mark interface/base methods `virtual` (or pure abstract `= 0`), mark subclass overrides `override` so signature typos become compiler errors, and ALWAYS give polymorphic bases `virtual ~Base() = default;`.',
            'Store heap-allocated polymorphic objects inside `std::unique_ptr<Shape>` created with `std::make_unique<Circle>(r)` instead of raw `new`/`delete`.'
          ],
          howItWorks: 'Objects with virtual functions carry one hidden vptr pointing to the class vtable for O(1) runtime dispatch.',
          syntax: 'struct Shape {\n  virtual double area() const = 0;\n  virtual ~Shape() = default;\n};\nauto s = std::make_unique<Rect>(3, 4);',
          keyRules: ['ALWAYS declare virtual ~Base() = default; on any class with virtual methods.', 'Append override to every overridden method in derived classes.', 'Prefer std::make_unique<T>(...) over raw new/delete.'],
          commonMistakes: ['Omitting virtual ~Base() and deleting via Base* -> partial destruction leak!', 'Misspelling const on derived override method silently hiding instead of overriding without `override` keyword.'],
          terminology: [
            { term: 'Pure Virtual (= 0)', definition: 'Abstract method requiring concrete subclasses to implement it before instantiation.' },
            { term: 'std::unique_ptr<T>', definition: 'Move-only zero-overhead RAII smart pointer exclusively owning one heap object.' }
          ],
          code: '#include <iostream>\n#include <memory>\n\nstruct Shape {\n  virtual int area() const = 0;\n  virtual ~Shape() = default;\n};\n\nstruct Rect : Shape {\n  int w, h;\n  Rect(int w, int h) : w(w), h(h) {}\n  int area() const override { return w * h; }\n};\n\nint main() {\n  std::unique_ptr<Shape> s = std::make_unique<Rect>(5, 4);\n  std::cout << "Area=" << s->area() << "\\n";\n  return 0;\n}',
          expectedOutput: 'Area=20',
          lineByLine: [
            { line: 'virtual ~Shape() = default;', explanation: 'Guarantees deleting Shape* runs ~Rect() cleanly.' },
            { line: 'int area() const override', explanation: 'Compiler verifies exact virtual signature match.' },
            { line: 'std::make_unique<Rect>(5, 4)', explanation: 'Exception-safe heap allocation with zero raw delete.' }
          ],
          exercise: {
            title: 'Abstract Notifier with unique_ptr',
            question: 'Create abstract Notifier { virtual int code() const = 0; virtual ~Notifier() = default; }, subclass EmailNotifier returning 202, store in unique_ptr<Notifier>, print "202".',
            requirements: ['Use = 0 pure virtual', 'Include virtual destructor', 'Use std::make_unique'],
            starterCode: '#include <iostream>\n#include <memory>\n\n// Define Notifier and EmailNotifier\n\nint main() {\n  // Create unique_ptr<Notifier> and print code()\n  return 0;\n}',
            hint: 'std::unique_ptr<Notifier> n = std::make_unique<EmailNotifier>();',
            testCases: [{ input: '(none)', expectedOutput: '202' }],
            solutionCode: '#include <iostream>\n#include <memory>\n\nstruct Notifier {\n  virtual int code() const = 0;\n  virtual ~Notifier() = default;\n};\nstruct EmailNotifier : Notifier {\n  int code() const override { return 202; }\n};\n\nint main() {\n  std::unique_ptr<Notifier> n = std::make_unique<EmailNotifier>();\n  std::cout << n->code() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Pure virtual interface + virtual destructor + make_unique provides leak-free polymorphism.'
          },
          mcqs: [
            { q: 'Why MUST any base class deleted through a Base* pointer declare virtual ~Base() = default;?', opts: ['Faster stack ops', 'Ensures deleting Base* invokes Derived destructor first before Base', 'Prevents templates', 'Saves vtable space'], ans: 1, exp: 'Without a virtual destructor, deleting through Base* triggers undefined behavior.' },
            { q: 'What bug does adding `override` on a derived method catch at compile time?', opts: ['Memory leaks', 'Signature mismatches like missing const or wrong parameter types that accidentally hide instead of override', 'Null pointers', 'Stack overflow'], ans: 1, exp: 'override makes mismatched virtual signatures a hard compile error.' },
            { q: 'Can you copy a std::unique_ptr<T> directly with p2 = p1;?', opts: ['Yes, increments ref count', 'No—unique_ptr is move-only (std::move(p1)) enforcing single ownership', 'Copies heap object automatically', 'Only if T is int'], ans: 1, exp: 'Use std::shared_ptr when shared ownership is genuinely required.' },
            { q: 'Can you instantiate an object directly of a class containing a pure virtual (`= 0`) method?', opts: ['Yes', 'No—abstract classes can only be pointed/referenced via subclasses implementing all pure virtuals', 'Only globals', 'Only via malloc'], ans: 1, exp: 'Pure virtuals make the class abstract.' },
            { q: 'What advantage does std::make_shared<T>(args) have over std::shared_ptr<T>(new T(args))?', opts: ['Fuses T and ref-control-block into ONE heap allocation and prevents exception leaks', 'Makes it single-threaded', 'Uses stack only', 'Skips destructor'], ans: 0, exp: 'One allocation improves cache locality and exception safety.' }
          ]
        },
        {
          id: 'cpp-operator-overloading',
          title: 'Operator Overloading & Friend Functions',
          chapterTitle: 'Chapter 4: Functions & OOP',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Binary + and == overloads', 'Stream insertion friend operator<<', 'Rule of idiomatic operators', 'Symmetry with hidden friends'],
          shortSummary: 'Extend +, ==, and stream << cleanly onto value types (Vec2, Money, Complex) using const and friend operators.',
          whyImportant: 'Stream insertion (`std::cout << vec`) MUST be a non-member (friend) function because std::ostream is on the left side!',
          realWorldUse: '3D math vectors/matrices, BigInt arithmetic, and printable debug types.',
          explanation: [
            'Operators like `+` and `==` let math structs (`a + b`) read naturally. Defining binary arithmetic operators as hidden `friend` functions inside the class ensures left-hand implicit conversions work symmetrically too.',
            'Always return new value from `+` without mutating operands, and return `std::ostream&` from `friend operator<<` so chaining `cout << a << b` works.'
          ],
          howItWorks: 'Hidden friend functions live cleanly inside class scope and access private members directly.',
          syntax: 'struct Vec2 {\n  int x, y;\n  Vec2 operator+(const Vec2 &o) const { return {x + o.x, y + o.y}; }\n  friend std::ostream& operator<<(std::ostream &os, const Vec2 &v) {\n    return os << "(" << v.x << "," << v.y << ")";\n  }\n};',
          keyRules: ['Keep + non-mutating and += mutating returning *this.', 'Implement operator<< as a non-member (or friend) taking (std::ostream&, const T&).', 'Return std::ostream& from operator<< to support chained streaming.'],
          commonMistakes: ['Writing operator<< as a member method (which reverses operands to obj << std::cout!).', 'Mutating `this` inside operator+.'],
          terminology: [
            { term: 'Hidden Friend', definition: 'Non-member friend operator defined directly inside class braces, discovered via ADL.' },
            { term: 'ADL (Argument-Dependent Lookup)', definition: 'Compiler rule searching parameter namespaces for unqualified operators like << or swap.' }
          ],
          code: '#include <iostream>\n\nstruct Vec2 {\n  int x, y;\n  Vec2 operator+(const Vec2 &o) const { return {x + o.x, y + o.y}; }\n  friend std::ostream& operator<<(std::ostream &os, const Vec2 &v) {\n    return os << "(" << v.x << "," << v.y << ")";\n  }\n};\n\nint main() {\n  Vec2 a{2, 3}, b{4, 5};\n  std::cout << (a + b) << "\\n";\n  return 0;\n}',
          expectedOutput: '(6,8)',
          lineByLine: [
            { line: 'Vec2 operator+(const Vec2 &o) const', explanation: 'Non-mutating member addition returning fresh Vec2.' },
            { line: 'friend std::ostream& operator<<(std::ostream &os, const Vec2 &v)', explanation: 'Enables std::cout << v cleanly.' }
          ],
          exercise: {
            title: 'Vec2 Equality & Subtraction',
            question: 'Add operator- and operator== to Vec2 and compute Vec2{10,7} - Vec2{3,2}, checking == Vec2{7,5} -> print "1".',
            requirements: ['Implement const member or friend operator- and operator=='],
            starterCode: '#include <iostream>\n\nstruct Vec2 {\n  int x, y;\n  // Add operator- and operator==\n};\n\nint main() {\n  Vec2 diff = Vec2{10, 7} - Vec2{3, 2};\n  std::cout << (diff == Vec2{7, 5}) << "\\n";\n  return 0;\n}',
            hint: 'Vec2 operator-(const Vec2& o) const { return {x-o.x, y-o.y}; } bool operator==(const Vec2& o) const = default;',
            testCases: [{ input: '(none)', expectedOutput: '1' }],
            solutionCode: '#include <iostream>\n\nstruct Vec2 {\n  int x, y;\n  Vec2 operator-(const Vec2 &o) const { return {x - o.x, y - o.y}; }\n  bool operator==(const Vec2 &o) const { return x == o.x && y == o.y; }\n};\n\nint main() {\n  Vec2 diff = Vec2{10, 7} - Vec2{3, 2};\n  std::cout << (diff == Vec2{7, 5}) << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Overloaded - and == make vector arithmetic clean and type-safe.'
          },
          mcqs: [
            { q: 'Why MUST operator<<(std::ostream&, const MyType&) be a free/friend function rather than a MyType member?', opts: ['Members always force left-hand operand to be MyType (making `std::cout << obj` impossible)', 'Members cannot take references', 'Friends run faster', 'Streams forbid member ops'], ans: 0, exp: 'std::cout sits on the left, so operator<< cannot be a MyType member method.' },
            { q: 'Why should operator<< return std::ostream& instead of void?', opts: ['Avoids crash', 'Allows chaining std::cout << a << b << "\\n"', 'Saves RAM', 'Required for files'], ans: 1, exp: 'Returning the stream reference chains consecutive << calls.' },
            { q: 'What should `Vec a + b` NEVER do to operand `a`?', opts: ['Return a new Vec', 'Mutate `a` in-place (+ should be non-mutating, whereas += mutates)', 'Take const ref', 'Check x and y'], ans: 1, exp: 'Callers expect c = a + b to leave a unchanged.' },
            { q: 'Which C++ operator CANNOT be overloaded?', opts: ['+', '[]', ':: (scope resolution) and . (member dot)', '=='], ans: 2, exp: '::, ., .*, ?:, and sizeof cannot be overloaded.' },
            { q: 'What does `bool operator==(const S&) const = default;` give in C++20?', opts: ['Compiles error', 'Defaulted memberwise == AND synthesized != cleanly', 'Pointer equality only', 'Always returns true'], ans: 1, exp: 'C++20 synthesizes memberwise == and != automatically.' }
          ]
        },
        {
          id: 'cpp-templates-lambdas',
          title: 'Function/Class Templates, Concepts & STL Lambdas',
          chapterTitle: 'Chapter 5: Generic & Modern C++',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['template<typename T>', 'Lambda captures [=], [&]', 'C++20 Concepts (requires)', 'Generic STL comparators'],
          shortSummary: 'Write zero-cost generic algorithms with templates/concepts and concise inline lambdas for STL pipelines.',
          whyImportant: 'Templates power the entire STL; C++20 concepts turn notoriously long template errors into crystal-clear messages.',
          realWorldUse: 'Custom sort predicates, generic ring buffers, and event callbacks.',
          explanation: [
            'A template generates specialized fast machine code for each concrete type T used at compile time—no boxing or virtual indirection.',
            'Lambdas `[capture](params){ body }` define anonymous local functors inline, ideal for `std::sort` and `std::count_if`.'
          ],
          howItWorks: 'Captures `[x]` copy by value, `[&x]` capture by reference—beware dangling references if an escaping lambda captures locals by `&`!',
          syntax: 'template <typename T>\nT clamp_t(T v, T lo, T hi) { return v < lo ? lo : (v > hi ? hi : v); }\nauto is_even = [](int x) { return x % 2 == 0; };',
          keyRules: ['Keep template definitions inside headers (so every instantiation site sees the body).', 'NEVER return/store a lambda capturing local variables by [&] beyond the function lifetime!', 'Use C++20 concepts (`template<std::integral T>`) to document and enforce type constraints.'],
          commonMistakes: ['Putting template implementation in a separate .cpp without explicit instantiation ("undefined reference" linker error!).', 'Using `[&]` default capture in stored async callbacks -> dangling references.'],
          terminology: [
            { term: 'Template Instantiation', definition: 'Compiler generating concrete function/class code for a specific type T.' },
            { term: 'Lambda Closure', definition: 'Compiler-generated unnamed functor object holding captured state.' }
          ],
          code: '#include <iostream>\n#include <vector>\n#include <algorithm>\n\ntemplate <typename T>\nT max_of(T a, T b) { return (a > b) ? a : b; }\n\nint main() {\n  std::vector<int> v{5, 12, 8, 21};\n  int thresh = 10;\n  auto cnt = std::count_if(v.begin(), v.end(), [thresh](int x) { return x > thresh; });\n  std::cout << "max=" << max_of(3.5, 9.1) << " gt10=" << cnt << "\\n";\n  return 0;\n}',
          expectedOutput: 'max=9.1 gt10=2',
          lineByLine: [
            { line: 'template <typename T> T max_of(T a, T b)', explanation: 'Generic function instantiated cleanly for double here.' },
            { line: '[thresh](int x) { return x > thresh; }', explanation: 'Captures thresh by value into predicate lambda.' }
          ],
          exercise: {
            title: 'Lambda Multi-Field Pair Sort',
            question: 'Sort std::vector<std::pair<int,int>> {{2,10},{1,30},{2,5}} ascending by first, then second using a lambda comparator and print last pair "2,10".',
            requirements: ['Use std::sort with custom lambda comparator'],
            starterCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <utility>\n\nint main() {\n  std::vector<std::pair<int, int>> p{{2, 10}, {1, 30}, {2, 5}};\n  // Sort with lambda and print p.back()\n  return 0;\n}',
            hint: 'std::sort(p.begin(), p.end(), [](const auto &a, const auto &b) { return a < b; });',
            testCases: [{ input: '(none)', expectedOutput: '2,10' }],
            solutionCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <utility>\n\nint main() {\n  std::vector<std::pair<int, int>> p{{2, 10}, {1, 30}, {2, 5}};\n  std::sort(p.begin(), p.end(), [](const auto &a, const auto &b) {\n    return a.first != b.first ? a.first < b.first : a.second < b.second;\n  });\n  std::cout << p.back().first << "," << p.back().second << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Sorted pairs become {1,30}, {2,5}, {2,10}; back element is 2,10.'
          },
          mcqs: [
            { q: 'Why do C++ class and function templates usually live completely in .h headers?', opts: ['Linkers discard .cpp templates', 'Compiler needs the full template body at every call site instantiating a concrete type T', 'Smaller compile RAM', 'C-only linkage'], ans: 1, exp: 'Implicit instantiation happens at compile time per translation unit.' },
            { q: 'What bug happens if an async thread/task executes a lambda that captured a stack variable by [&] after the function returned?', opts: ['Copies safely', 'Dangling reference undefined behavior', 'Throws bad_capture', 'Returns 0'], ans: 1, exp: 'Capture by value (`[=]`, or explicit `[x]`) when callbacks outlive the local stack.' },
            { q: 'What C++20 feature replaces cryptic SFINAE template errors with clean requirements like `requires std::integral<T>`?', opts: ['Macros', 'Concepts', 'typedef', 'virtual'], ans: 1, exp: 'Concepts constrain template arguments with clear diagnostics.' },
            { q: 'Can a C++14+ generic lambda write `(const auto &a, const auto &b)` for its parameters?', opts: ['No', 'Yes, auto parameters deduce per call type cleanly', 'Only int', 'Only void*'], ans: 1, exp: 'Generic lambdas synthesize templated operator() under the hood.' },
            { q: 'Inside `[count](int x) { count += x; }`, why does modifying `count` fail to compile unless `mutable` is added?', opts: ['Lambdas forbid all variables', 'Value-captured variables default to const inside operator()', 'count is static', 'Only references modify'], ans: 1, exp: 'By-value captures cannot mutate inside lambda unless marked mutable (or captured via &).' }
          ]
        },
        {
          id: 'cpp-exceptions',
          title: 'Exception Handling, noexcept & Exception Safety Guarantees',
          chapterTitle: 'Chapter 5: Generic & Modern C++',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['throw / try / catch (const std::exception&)', 'Custom runtime_error classes', 'RAII stack unwinding', 'noexcept move constructors'],
          shortSummary: 'Catch exceptions by const reference, uphold RAII strong guarantees, and mark non-throwing move ops noexcept.',
          whyImportant: 'std::vector refuses to use your custom move constructor during resize reallocation unless you mark it `noexcept`!',
          realWorldUse: 'Validating config files cleanly, exception-safe container swaps, and clean error reporting.',
          explanation: [
            'Throw exceptions by value (`throw std::runtime_error("msg");`) and ALWAYS catch by const reference (`catch (const std::exception &e)`) to preserve subclass types without object slicing.',
            'Mark move constructors and move assignment `noexcept` so std::vector moves rather than copies during growth.'
          ],
          howItWorks: 'Throwing unwinds stack frames cleanly calling every active RAII destructor along the path.',
          syntax: 'try {\n  validate(port);\n} catch (const std::invalid_argument &e) {\n  std::cerr << e.what();\n}',
          keyRules: ['Throw by value; catch by const reference (`const std::exception &e`).', 'NEVER let exceptions escape a destructor (~Class)—destructors default to noexcept!', 'Mark move constructors/assignments noexcept.'],
          commonMistakes: ['Catching exceptions by value `catch (std::exception e)` -> slices custom derived exceptions!', 'Throwing raw C strings or ints instead of std::exception subclasses.'],
          terminology: [
            { term: 'Exception Slicing', definition: 'Losing derived error message/type when catching by value instead of const&.' },
            { term: 'noexcept', definition: 'Guarantee enabling std::vector fast moves and eliminating exception tables.' }
          ],
          code: '#include <iostream>\n#include <stdexcept>\n\nint divide_strict(int a, int b) {\n  if (b == 0) throw std::invalid_argument("zero divisor");\n  return a / b;\n}\n\nint main() {\n  try {\n    std::cout << divide_strict(10, 0) << "\\n";\n  } catch (const std::exception &e) {\n    std::cout << "Caught: " << e.what() << "\\n";\n  }\n  return 0;\n}',
          expectedOutput: 'Caught: zero divisor',
          lineByLine: [
            { line: 'throw std::invalid_argument("zero divisor");', explanation: 'Throws standard exception subclass by value.' },
            { line: 'catch (const std::exception &e)', explanation: 'Catches by const& preserving virtual .what() polymorphism.' }
          ],
          exercise: {
            title: 'Out-of-Range Index Guard Exception',
            question: 'Write int safe_get(const int *a, int n, int idx) throwing std::out_of_range if idx < 0 || idx >= n; catch in main and print "Err: bad idx".',
            requirements: ['Throw std::out_of_range("bad idx")', 'Catch const std::exception&'],
            starterCode: '#include <iostream>\n#include <stdexcept>\n\nint safe_get(const int *a, int n, int idx) {\n  // Check bounds or throw\n  return 0;\n}\n\nint main() {\n  int a[] = {10, 20};\n  try {\n    std::cout << safe_get(a, 2, 5) << "\\n";\n  } catch (const std::exception &e) {\n    std::cout << "Err: " << e.what() << "\\n";\n  }\n  return 0;\n}',
            hint: 'if (idx < 0 || idx >= n) throw std::out_of_range("bad idx"); return a[idx];',
            testCases: [{ input: '(none)', expectedOutput: 'Err: bad idx' }],
            solutionCode: '#include <iostream>\n#include <stdexcept>\n\nint safe_get(const int *a, int n, int idx) {\n  if (idx < 0 || idx >= n) throw std::out_of_range("bad idx");\n  return a[idx];\n}\n\nint main() {\n  int a[] = {10, 20};\n  try {\n    std::cout << safe_get(a, 2, 5) << "\\n";\n  } catch (const std::exception &e) {\n    std::cout << "Err: " << e.what() << "\\n";\n  }\n  return 0;\n}',
            solutionExplanation: 'Bounds guard throws std::out_of_range caught cleanly via const std::exception&.'
          },
          mcqs: [
            { q: 'Why catch C++ exceptions by const std::exception& rather than std::exception by value?', opts: ['Preserves derived class polymorphism (.what()) without slicing', 'Required syntax', 'Prevents leaks only', 'Catches C ints'], ans: 0, exp: 'Catching by value slices subclass fields and reverts virtual dispatch.' },
            { q: 'What happens if an exception leaves a `noexcept` function or destructor?', opts: ['Propagates normally', 'std::terminate() aborts the process immediately', 'Returns default', 'Ignored'], ans: 1, exp: 'Violating noexcept immediately calls std::terminate().' },
            { q: 'Why does std::vector require `MyType(MyType&&) noexcept` to move elements during reallocation?', opts: ['To uphold the strong exception guarantee (avoiding half-moved states on failure)', 'Syntax rule', 'Faster hash', 'Only on Linux'], ans: 0, exp: 'If a non-noexcept move threw halfway through, vector could not roll back cleanly.' },
            { q: 'Does RAII close files / unlock mutexes automatically when an exception is thrown?', opts: ['No, leaks unless finally{} used', 'Yes—stack unwinding destroys every local RAII guard automatically (C++ has no finally keyword)', 'Only in debug mode', 'Only with raw pointers'], ans: 1, exp: 'C++ destructors act as automatic deterministic cleanup.' },
            { q: 'Which standard header holds std::runtime_error and std::invalid_argument?', opts: ['<exception>', '<stdexcept>', '<cassert>', '<iostream>'], ans: 1, exp: 'Standard logic and runtime exception subclasses live in <stdexcept>.' }
          ]
        },
        {
          id: 'cpp-file-streams',
          title: 'File Handling (<fstream>) & <filesystem> (C++17)',
          chapterTitle: 'Chapter 5: Generic & Modern C++',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['std::ifstream / std::ofstream', 'RAII auto-close', 'std::getline file loop', 'std::filesystem::exists / path'],
          shortSummary: 'Read/write files safely via RAII <fstream> streams and navigate directories portably via C++17 <filesystem>.',
          whyImportant: 'Streams close automatically via ~fstream(), eliminating leaked descriptors across error returns.',
          realWorldUse: 'Config parsers, JSON/CSV exporters, and cross-platform asset loaders.',
          explanation: [
            'std::ifstream opens files for reading and std::ofstream writes/appends files—both convert cleanly to bool (`if (!in)`) to verify opening succeeded.',
            'Standard idiom `while (std::getline(in, line))` reads cleanly line-by-line (never loop `while (!in.eof())`, which reads the final line twice!).'
          ],
          howItWorks: 'Cross-platform `std::filesystem::path` handles `/` vs `\\` separators automatically across Linux, macOS, and Windows.',
          syntax: 'std::ifstream in("data.txt");\nfor (std::string line; std::getline(in, line); ) { /* handle line */ }',
          keyRules: ['Loop with while (std::getline(in, line))—NEVER while (!in.eof())!', 'Verify stream state if (!out) before reading/writing.', 'Use std::filesystem::path for portable paths.'],
          commonMistakes: ['Writing while (!file.eof()) which checks EOF *before* reading fails, duplicating the last record.', 'Hardcoding "\\" Windows path separators manually instead of std::filesystem::path.'],
          terminology: [
            { term: 'std::filesystem', definition: 'C++17 standard library module handling paths, directory traversal, and file metadata.' },
            { term: 'Stream Extraction', definition: 'Using getline or >> directly as the while-condition so failure exits cleanly.' }
          ],
          code: '#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n  std::istringstream fake_file("alpha\\nbeta\\ngamma\\n");\n  int lines = 0;\n  for (std::string row; std::getline(fake_file, row); ) {\n    lines++;\n  }\n  std::cout << "Lines=" << lines << "\\n";\n  return 0;\n}',
          expectedOutput: 'Lines=3',
          lineByLine: [
            { line: 'std::istringstream fake_file(...)', explanation: 'In-memory stream sharing identical std::istream interface as std::ifstream!' },
            { line: 'for (std::string row; std::getline(fake_file, row); )', explanation: 'Canonical loop exiting immediately upon EOF without duplicate last read.' }
          ],
          exercise: {
            title: 'CSV Line Parser with istringstream',
            question: 'Split comma-separated string "10,20,30" using std::getline(ss, token, \',\') and sum integers to print "60".',
            requirements: ['Use std::istringstream and getline with \',\' delimiter', 'Convert tokens with std::stoi'],
            starterCode: '#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n  std::istringstream ss("10,20,30");\n  // Split by comma and sum\n  return 0;\n}',
            hint: 'for (std::string tok; std::getline(ss, tok, \',\'); ) sum += std::stoi(tok);',
            testCases: [{ input: '(none)', expectedOutput: '60' }],
            solutionCode: '#include <iostream>\n#include <sstream>\n#include <string>\n\nint main() {\n  std::istringstream ss("10,20,30");\n  int sum = 0;\n  for (std::string tok; std::getline(ss, tok, \',\'); ) {\n    sum += std::stoi(tok);\n  }\n  std::cout << sum << "\\n";\n  return 0;\n}',
            solutionExplanation: 'std::getline(ss, tok, \',\') extracts each field cleanly until EOF.'
          },
          mcqs: [
            { q: 'Why is while (!in.eof()) { std::getline(in, line); ... } a classic C++ file bug?', opts: ['eofbit triggers ONLY AFTER a failed read attempt, processing an extra stale/empty loop pass', 'Crashes immediately', 'Closes file early', 'Ignores whitespace'], ans: 0, exp: 'Test the read call itself: while (std::getline(in, line)).' },
            { q: 'When does std::ofstream out("log.txt"); automatically close the OS file handle?', opts: ['Never, must call malloc', 'When out goes out of scope via ~ofstream() RAII destructor', 'After 1KB written', 'Only on exit()'], ans: 1, exp: 'RAII guarantees automatic close even during early returns or exceptions.' },
            { q: 'Which flag opens std::ofstream to append rather than overwrite existing file contents?', opts: ['std::ios::binary', 'std::ios::app', 'std::ios::in', 'std::ios::trunc'], ans: 1, exp: 'std::ios::app seeks to end before every write without truncating.' },
            { q: 'Which C++17 header provides cross-platform directory walking and path joins (`p / "sub" / "a.txt"`)?', opts: ['<fstream>', '<filesystem>', '<sstream>', '<dirent.h>'], ans: 1, exp: 'std::filesystem::path overloads / cleanly across OS platforms.' },
            { q: 'How does std::istringstream help unit-test file parsers without creating real temp files?', opts: ['Shares std::istream base interface so parser functions accept any istream& cleanly', 'Encrypts RAM', 'Slower disk writes', 'Only parses ints'], ans: 0, exp: 'Accepting std::istream& lets unit tests pass istringstream instead of disk files!' }
          ]
        }
      ]
    },
    {
      id: 'cpp-m4-advanced',
      title: 'Module 4: Advanced Modern C++, Concurrency & Tooling',
      description: 'Headers/CMake, chrono/regex, STL algorithms, move semantics, threads/atomics, DB/HTTP/JSON, testing, and best practices.',
      topics: [
        {
          id: 'cpp-headers-cmake',
          title: 'Headers, Forward Declarations, #pragma once & CMake',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Header vs .cpp separation', 'Forward declarations', 'One Definition Rule (ODR)', 'CMake targets'],
          shortSummary: 'Cut C++ compile times dramatically using forward declarations, clean headers, and modern target-based CMake.',
          whyImportant: 'Slow 20-minute C++ builds happen when headers include every other header unnecessarily instead of forward-declaring types.',
          realWorldUse: 'Large multi-target CMake repositories and fast incremental CI builds.',
          explanation: [
            'If Foo.h only holds a pointer `Bar*` or reference `const Bar&` without calling Bar methods, write `class Bar;` instead of `#include "Bar.h"`. That breaks cyclic dependencies and slashes rebuild cascade.',
            'Protect headers with `#pragma once` (or standard `#ifndef` guards) and keep method implementations out of headers unless inline/template.'
          ],
          howItWorks: 'Modern CMake sets `target_compile_features(app PRIVATE cxx_std_20)` per target instead of global variables.',
          syntax: '// Header: forward declare when only pointer/ref used\nclass Database;\nclass Service { Database *db_; public: explicit Service(Database *d); };',
          keyRules: ['Prefer forward declarations `class X;` inside headers whenever possible.', 'Include only what you directly use (IWYU principle).', 'Never define non-inline functions or globals inside headers.'],
          commonMistakes: ['Circular #include "A.h" <-> #include "B.h" loops.', 'Putting heavy `#include` dependencies in public headers instead of the .cpp file.'],
          terminology: [
            { term: 'Forward Declaration', definition: 'Declaring `class Type;` without full definition so pointers/references compile cleanly.' },
            { term: 'One Definition Rule (ODR)', definition: 'Rule stating non-inline functions/classes have at most one definition across a program.' }
          ],
          code: '#include <iostream>\n\nclass Engine;\nstruct Car {\n  Engine *eng;\n  bool has_engine() const { return eng != nullptr; }\n};\nclass Engine { public: int hp = 200; };\n\nint main() {\n  Engine e;\n  Car c{&e};\n  std::cout << "ready=" << c.has_engine() << " hp=" << c.eng->hp << "\\n";\n  return 0;\n}',
          expectedOutput: 'ready=1 hp=200',
          lineByLine: [
            { line: 'class Engine;', explanation: 'Forward declaration lets Car store Engine* before Engine body appears.' },
            { line: 'c.eng->hp', explanation: 'Accesses member once Engine definition is visible.' }
          ],
          exercise: {
            title: 'Cyclic Struct Break via Forward Declaration',
            question: 'Forward-declare struct NodeB; before struct NodeA { NodeB *next; int val; }; instantiate both linked, and print "10->20".',
            requirements: ['Use forward declaration struct NodeB;'],
            starterCode: '#include <iostream>\n\n// Forward declare NodeB, define NodeA and NodeB\n\nint main() {\n  // Link NodeA(10) -> NodeB(20) and print 10->20\n  return 0;\n}',
            hint: 'struct NodeB; struct NodeA { int val; NodeB *next; }; struct NodeB { int val; };',
            testCases: [{ input: '(none)', expectedOutput: '10->20' }],
            solutionCode: '#include <iostream>\n\nstruct NodeB;\nstruct NodeA { int val; NodeB *next; };\nstruct NodeB { int val; };\n\nint main() {\n  NodeB b{20};\n  NodeA a{10, &b};\n  std::cout << a.val << "->" << a.next->val << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Forward declaration allows NodeA to reference NodeB* before NodeB layout is known.'
          },
          mcqs: [
            { q: 'When is forward-declaring `class Widget;` in MyHeader.h insufficient (requiring #include "Widget.h")?', opts: ['When storing Widget* ptr', 'When storing a by-value Widget field or calling Widget methods inside the header', 'When returning const Widget&', 'When taking Widget& parameter'], ans: 1, exp: 'By-value fields require knowing sizeof(Widget) from its full definition.' },
            { q: 'Why do cyclic `#include "A.h"` / `#include "B.h"` fail to compile even with #pragma once?', opts: ['One header ends up parsed before the other class name exists', 'Memory leak', 'Linker error', 'CMake bug'], ans: 0, exp: 'Break header cycles with forward declarations.' },
            { q: 'Which C++20 language feature replaces preprocessor textual #include headers with precompiled module interfaces?', opts: ['C++20 Modules (`export module math; import math;`)', 'Namespaces', 'extern C', 'inline headers'], ans: 0, exp: 'C++20 modules eliminate header textual copy-pasting.' },
            { q: 'What problem does the PIMPL (Pointer to Implementation) idiom solve?', opts: ['Hides private fields inside .cpp behind unique_ptr<Impl>, ensuring ABI stability & fast builds', 'Disables destructors', 'Allocates on stack', 'Removes vtables'], ans: 0, exp: 'PIMPL keeps private headers completely hidden from library consumers.' },
            { q: 'What happens if you define a normal non-inline function body inside a .h included by 2 .cpp files?', opts: ['Works fine', 'Linker error: multiple definition (violates ODR)', 'Faster binary', 'Ignored'], ans: 1, exp: 'Put definitions in one .cpp or mark tiny header functions inline.' }
          ]
        },
        {
          id: 'cpp-chrono-regex',
          title: 'Time (<chrono>) & Regular Expressions (<regex>)',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['std::chrono::steady_clock', 'ms / s duration literals', 'std::regex_match vs search', 'Regex compile cost'],
          shortSummary: 'Measure elapsed latency cleanly using type-safe <chrono> durations and validate patterns with compiled <regex>.',
          whyImportant: 'Chrono duration types prevent mixing milliseconds with seconds—eliminating classic unit confusion bugs.',
          realWorldUse: 'Benchmarking frame times, rate-limiter windows, and input validation.',
          explanation: [
            '<chrono> enforces type-safe units (`100ms`, `2s`, `duration_cast<microseconds>`), and `steady_clock` guarantees monotonic measurements immune to clock jumps.',
            '<regex> compiles `std::regex` objects (`std::regex_match` matches full string; `std::regex_search` finds substring matches). Reuse compiled `static const std::regex` objects rather than recompiling inside loops.'
          ],
          howItWorks: 'Durations subtract cleanly: `auto dt = end - start;` yielding exact units.',
          syntax: 'using namespace std::chrono_literals;\nauto timeout = 250ms;\nauto t0 = std::chrono::steady_clock::now();',
          keyRules: ['Use steady_clock (not system_clock) for elapsed timing and benchmarks.', 'Construct std::regex ONCE outside tight loops (compiling regex is expensive!).', 'Prefer std::string_view / hand checks in ultra-hot parsing paths.'],
          commonMistakes: ['Recompiling `std::regex pat(...)` on every iteration inside a 100k-line loop.', 'Using system_clock to measure latency (breaks if NTP steps clock backwards).'],
          terminology: [
            { term: 'steady_clock', definition: 'Monotonic clock guaranteed never to jump backward.' },
            { term: 'regex_match vs regex_search', definition: 'regex_match requires the ENTIRE string match; regex_search matches any substring.' }
          ],
          code: '#include <iostream>\n#include <chrono>\n#include <regex>\n\nint main() {\n  using namespace std::chrono;\n  auto span = 2s + 250ms;\n  static const std::regex ver_re("^v[0-9]+\\\\.[0-9]+$");\n  bool ok = std::regex_match("v2.4", ver_re);\n  std::cout << "ms=" << duration_cast<milliseconds>(span).count() << " ok=" << ok << "\\n";\n  return 0;\n}',
          expectedOutput: 'ms=2250 ok=1',
          lineByLine: [
            { line: 'auto span = 2s + 250ms;', explanation: 'Chrono literals combine seconds and milliseconds type-safely to 2250ms.' },
            { line: 'static const std::regex ver_re(...)', explanation: 'Compiled once cleanly and matched against "v2.4".' }
          ],
          exercise: {
            title: 'Chrono Duration Converter',
            question: 'Add std::chrono::minutes(2) + std::chrono::seconds(30), convert to seconds using duration_cast<seconds>, and print "150".',
            requirements: ['Use <chrono> duration_cast'],
            starterCode: '#include <iostream>\n#include <chrono>\n\nint main() {\n  using namespace std::chrono;\n  // Compute total seconds for 2m + 30s\n  return 0;\n}',
            hint: 'auto total = duration_cast<seconds>(minutes(2) + seconds(30)).count();',
            testCases: [{ input: '(none)', expectedOutput: '150' }],
            solutionCode: '#include <iostream>\n#include <chrono>\n\nint main() {\n  using namespace std::chrono;\n  auto total = duration_cast<seconds>(minutes(2) + seconds(30)).count();\n  std::cout << total << "\\n";\n  return 0;\n}',
            solutionExplanation: '2 minutes + 30 seconds converts safely to 150 seconds without manual *60 math.'
          },
          mcqs: [
            { q: 'Which <chrono> clock MUST be used to measure timeouts or elapsed execution time?', opts: ['system_clock', 'steady_clock', 'utc_clock', 'wall_clock'], ans: 1, exp: 'steady_clock never adjusts backwards on NTP/DST sync.' },
            { q: 'How does std::regex_match differ from std::regex_search?', opts: ['Identical', 'regex_match matches the ENTIRE string; regex_search matches anywhere inside it', 'regex_search is faster only', 'regex_match mutates string'], ans: 1, exp: 'regex_match anchors start and end implicitly.' },
            { q: 'Why mark a pattern `static const std::regex re("...");` inside a function called repeatedly?', opts: ['Avoids recompiling the regex NFA/DFA state machine on every call', 'Required in C++17', 'Converts to string_view', 'Prevents exceptions'], ans: 0, exp: 'std::regex construction is orders of magnitude slower than matching.' },
            { q: 'What header defines duration_cast and chrono_literals?', opts: ['<ctime>', '<chrono>', '<time.h>', '<ratio>'], ans: 1, exp: 'All modern C++ time types reside in <chrono>.' },
            { q: 'What unit does 2s + 500ms deduce to automatically in <chrono>?', opts: ['Seconds (truncates 500ms)', 'Milliseconds (common finer unit -> 2500ms)', 'Nanoseconds', 'Compile error'], ans: 1, exp: 'Chrono picks the common finer precision automatically without data loss.' }
          ]
        },
        {
          id: 'cpp-stl-algorithms',
          title: 'STL Algorithms (<algorithm>, <numeric>) & Erase-Remove',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['std::accumulate / transform', 'lower_bound / upper_bound', 'C++20 std::erase_if', 'Ranges pipeline preview'],
          shortSummary: 'Replace hand-rolled loops with expressive STL algorithms (accumulate, transform, binary search, erase_if).',
          whyImportant: 'STL algorithms are verified bug-free, self-documenting, and tuned for cache performance.',
          realWorldUse: 'Filtering active players, summing ledger values, and binary searching sorted timestamps.',
          explanation: [
            'Classic C++ vector filtering used the two-step erase-remove idiom (`v.erase(std::remove_if(...), v.end())`); C++20 simplifies it to `std::erase_if(v, pred)`!',
            'Include `<numeric>` for `std::accumulate` (watch accumulator initial type: `0LL` avoids 32-bit overflow!) and `<algorithm>` for `lower_bound`, `min_element`, and `transform`.'
          ],
          howItWorks: 'lower_bound performs binary search in O(log n) returning iterator to first element >= target.',
          syntax: 'auto sum = std::accumulate(v.begin(), v.end(), 0LL);\nstd::erase_if(v, [](int x){ return x < 0; });',
          keyRules: ['Pass 0LL (not 0) to std::accumulate when summing large ints!', 'Remember std::remove alone does NOT shrink vector size—use std::erase / std::erase_if (C++20) or erase-remove.', 'Sorted ranges unlock O(log n) std::lower_bound / std::binary_search.'],
          commonMistakes: ['Calling std::remove(v.begin(), v.end(), x); without .erase()—size stays unchanged with garbage at end!', 'Passing 0 instead of 0.0 to std::accumulate on doubles (truncates fractional sum to int!).'],
          terminology: [
            { term: 'Erase-Remove Idiom', definition: 'Shifting kept items forward with remove() then erasing trailing leftover slots.' },
            { term: 'std::lower_bound', definition: 'Binary search returning first iterator >= value in O(log n).' }
          ],
          code: '#include <iostream>\n#include <vector>\n#include <numeric>\n#include <algorithm>\n\nint main() {\n  std::vector<int> v{10, -5, 25, 40};\n  v.erase(std::remove_if(v.begin(), v.end(), [](int x) { return x < 0; }), v.end());\n  long long total = std::accumulate(v.begin(), v.end(), 0LL);\n  std::cout << "count=" << v.size() << " total=" << total << "\\n";\n  return 0;\n}',
          expectedOutput: 'count=3 total=75',
          lineByLine: [
            { line: 'v.erase(std::remove_if(...), v.end());', explanation: 'Removes negative entries and shrinks vector cleanly.' },
            { line: 'std::accumulate(v.begin(), v.end(), 0LL)', explanation: 'Sums kept values using 64-bit accumulator.' }
          ],
          exercise: {
            title: 'Sorted Lower Bound & Sum',
            question: 'Use std::accumulate on std::vector<double>{1.5, 2.5, 3.0} starting with 0.0 and print "7".',
            requirements: ['Use std::accumulate from <numeric>', 'Pass 0.0 (not 0) as initial value'],
            starterCode: '#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n  std::vector<double> d{1.5, 2.5, 3.0};\n  // Sum via std::accumulate\n  return 0;\n}',
            hint: 'std::cout << std::accumulate(d.begin(), d.end(), 0.0) << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: '7' }],
            solutionCode: '#include <iostream>\n#include <vector>\n#include <numeric>\n\nint main() {\n  std::vector<double> d{1.5, 2.5, 3.0};\n  double total = std::accumulate(d.begin(), d.end(), 0.0);\n  std::cout << total << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Starting with 0.0 keeps the accumulator type double so 1.5 + 2.5 preserves decimals.'
          },
          mcqs: [
            { q: 'What bug happens in std::accumulate(doubles.begin(), doubles.end(), 0);?', opts: ['Compile error', 'Accumulator uses int (0), truncating every fractional element!', 'Divides by size', 'Sorts elements'], ans: 1, exp: 'accumulate deduces its sum type from the third argument—use 0.0 or 0LL!' },
            { q: 'What does std::remove(v.begin(), v.end(), 5) return without calling v.erase()?', opts: ['Shrinks v.size() directly', 'Shifts kept items forward and returns new logical-end iterator while leaving v.size() unchanged', 'Deletes duplicates only', 'Throws exception'], ans: 1, exp: 'STL algorithms only see iterators, not container size—use v.erase(...) or C++20 std::erase(v, 5).' },
            { q: 'What requirement must hold before calling std::lower_bound(v.begin(), v.end(), x)?', opts: ['Vector must already be sorted in the same order', 'Even length only', 'Unique values only', 'Must be std::list'], ans: 0, exp: 'lower_bound relies on binary search over partitioned/sorted order.' },
            { q: 'Which header declares std::accumulate and std::iota?', opts: ['<algorithm>', '<numeric>', '<vector>', '<functional>'], ans: 1, exp: '<numeric> holds numeric reductions and sequence generators.' },
            { q: 'What does std::erase_if(vec, pred) introduced in C++20 replace?', opts: ['std::sort', 'Two-step erase-remove boilerplate', 'std::accumulate', 'malloc'], ans: 1, exp: 'C++20 unified container-aware erasing.' }
          ]
        },
        {
          id: 'cpp-fastio-modern',
          title: 'Competitive C++ Fast I/O, std::move & Move Semantics',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['Rvalue references (T&&)', 'std::move ownership transfer', 'Move vs copy cost', 'sync_with_stdio(false)'],
          shortSummary: 'Eliminate massive heap buffer copies using rvalue references (T&&) and std::move ownership transfer.',
          whyImportant: 'Moving a 10MB std::vector transfers 3 pointers in O(1) time instead of duplicating 10MB of RAM.',
          realWorldUse: 'High-frequency message passing, container growth, and zero-copy factory builders.',
          explanation: [
            'std::move(obj) does NOT actually move bytes at runtime—it is simply a compile-time cast turning an lvalue into an rvalue reference (T&&) so move constructors steal internal pointers and null out the source.',
            'For high-volume stdin/stdout benchmarks, `std::ios::sync_with_stdio(false); std::cin.tie(nullptr);` decouples C++ streams from C stdio buffers.'
          ],
          howItWorks: 'After `b = std::move(a)`, `a` remains in a valid-but-unspecified state (safe to destroy or reassign; never read old contents!).',
          syntax: 'std::string s = "large payload";\nvec.push_back(std::move(s)); // s is now moved-from',
          keyRules: ['Do NOT read the moved-from variable value after std::move(x) (only destroy or reassign it).', 'Never call std::move on const objects (falls back silently to copying!).', 'Only call sync_with_stdio(false) when NOT mixing std::cin/cout with scanf/printf.'],
          commonMistakes: ['Calling std::move on a const std::string expecting fast move (copies instead!).', 'Reading a moved-from string assuming it stayed intact.'],
          terminology: [
            { term: 'Rvalue Reference (T&&)', definition: 'Reference binding exclusively to temporaries or explicitly std::move()d objects ready to pilfer.' },
            { term: 'Moved-From State', definition: 'Valid destructible/assignable state left behind after resource ownership transfers.' }
          ],
          code: '#include <iostream>\n#include <string>\n#include <utility>\n#include <vector>\n\nint main() {\n  std::string msg = "ZeroCopyBuffer";\n  std::vector<std::string> q;\n  q.push_back(std::move(msg));\n  std::cout << "q0=" << q[0] << " moved_empty=" << msg.empty() << "\\n";\n  return 0;\n}',
          expectedOutput: 'q0=ZeroCopyBuffer moved_empty=1',
          lineByLine: [
            { line: 'q.push_back(std::move(msg));', explanation: 'Transfers heap buffer pointer straight into vector in O(1) without copying chars.' },
            { line: 'msg.empty()', explanation: 'std::string move leaves source empty cleanly.' }
          ],
          exercise: {
            title: 'O(1) Vector Buffer Ownership Transfer',
            question: 'Create std::vector<int> a{10, 20, 30}, move it into b via std::move(a), and print "b_len=3 a_len=0".',
            requirements: ['Use std::move from <utility>'],
            starterCode: '#include <iostream>\n#include <vector>\n#include <utility>\n\nint main() {\n  std::vector<int> a{10, 20, 30};\n  // Move a into b\n  return 0;\n}',
            hint: 'std::vector<int> b = std::move(a);',
            testCases: [{ input: '(none)', expectedOutput: 'b_len=3 a_len=0' }],
            solutionCode: '#include <iostream>\n#include <vector>\n#include <utility>\n\nint main() {\n  std::vector<int> a{10, 20, 30};\n  std::vector<int> b = std::move(a);\n  std::cout << "b_len=" << b.size() << " a_len=" << a.size() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Move constructor swaps internal array pointers in O(1), leaving a empty.'
          },
          mcqs: [
            { q: 'What does std::move(x) literally execute at runtime?', opts: ['Copies bytes across heap', 'Nothing at runtime—it is a compile-time cast to T&& enabling move overloads', 'Calls free(x)', 'Spawns a thread'], ans: 1, exp: 'std::move is simply static_cast<remove_reference_t<T>&&>(x).' },
            { q: 'What happens when you write std::string b = std::move(a); where `a` is `const std::string`?', opts: ['Moves buffer', 'Silently copies because move constructors cannot mutate const sources!', 'Compile error', 'Throws'], ans: 1, exp: 'Move needs to steal/null the source, so const objects fall back to copying.' },
            { q: 'After `vec.push_back(std::move(s))`, what operations are safe on `s`?', opts: ['Reading s[0]', 'Destruction (~string) or reassigning s = "fresh"', 'Printing old length assuming intact', 'None—crash on scope exit'], ans: 1, exp: 'Moved-from objects remain valid to destroy or assign.' },
            { q: 'Why must you NEVER mix printf/scanf with std::cin/cout after calling sync_with_stdio(false)?', opts: ['Buffer desynchronization interleaves output out of order', 'Compile error', 'Slows down', 'Deletes cin'], ans: 0, exp: 'Desynced C and C++ stdio buffers flush independently.' },
            { q: 'What does `emplace_back(arg1, arg2)` do over `push_back(Obj(arg1, arg2))`?', opts: ['Constructs Obj directly inside vector storage without temporary move/copy', 'Allocates stack only', 'Sorts vector', 'Always duplicates'], ans: 0, exp: 'emplace_back forwards constructor args straight into allocated vector slot.' }
          ]
        },
        {
          id: 'cpp-concurrency',
          title: 'Multithreading (std::thread, std::jthread, Mutex & Atomics)',
          chapterTitle: 'Chapter 7: Production C++',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['std::thread & join', 'C++20 std::jthread RAII join', 'std::scoped_lock / lock_guard', 'std::atomic<int>'],
          shortSummary: 'Spawn threads safely with RAII std::lock_guard/scoped_lock, std::atomic, and C++20 auto-joining jthread.',
          whyImportant: 'Calling lock()/unlock() manually leaks locks whenever exceptions or early returns fire—RAII locks eliminate deadlocks.',
          realWorldUse: 'Parallel image filtering, async task pools, and concurrent telemetry aggregators.',
          explanation: [
            'If a `std::thread` goes out of scope without calling `.join()` or `.detach()`, its destructor calls `std::terminate()`, crashing the app! C++20 `std::jthread` automatically joins on destruction.',
            'Protect shared state with `std::scoped_lock` (locks one or multiple mutexes deadlock-free) or lock-free `std::atomic<T>`.'
          ],
          howItWorks: 'std::scoped_lock acquires mutexes cleanly in constructor and releases deterministically in destructor.',
          syntax: 'std::mutex m;\n{\n  std::scoped_lock lock(m);\n  shared_data.push_back(v);\n}',
          keyRules: ['Always use std::scoped_lock / std::lock_guard instead of raw mu.lock()/mu.unlock().', 'Never destroy a joinable std::thread without joining (or prefer C++20 std::jthread).', 'Use std::scoped_lock(m1, m2) when acquiring multiple locks simultaneously to avoid AB/BA deadlock.'],
          commonMistakes: ['Calling mu.lock() followed by return before mu.unlock().', 'Forgetting t.join() before accessing thread output or exiting scope.'],
          terminology: [
            { term: 'std::scoped_lock', definition: 'C++17 RAII lock wrapper acquiring >=1 mutexes safely using deadlock-avoidance.' },
            { term: 'std::jthread', definition: 'C++20 joining thread whose destructor automatically calls join().' }
          ],
          code: '#include <iostream>\n#include <atomic>\n#include <mutex>\n\nint main() {\n  std::atomic<int> hits{0};\n  hits.fetch_add(1);\n  hits.fetch_add(2);\n  std::mutex mu;\n  int safe = 0;\n  {\n    std::scoped_lock lk(mu);\n    safe = hits.load();\n  }\n  std::cout << "hits=" << safe << "\\n";\n  return 0;\n}',
          expectedOutput: 'hits=3',
          lineByLine: [
            { line: 'std::atomic<int> hits{0};', explanation: 'Lock-free atomic integer immune to data races.' },
            { line: 'std::scoped_lock lk(mu);', explanation: 'RAII lock unlocks automatically at closing brace.' }
          ],
          exercise: {
            title: 'RAII Mutex Counter Increment',
            question: 'Guard `int total = 10` inside a block with `std::mutex m; std::lock_guard<std::mutex> g(m);`, add 5, and print "15".',
            requirements: ['Use std::lock_guard<std::mutex> RAII lock'],
            starterCode: '#include <iostream>\n#include <mutex>\n\nint main() {\n  std::mutex m;\n  int total = 10;\n  // Acquire RAII lock_guard and add 5\n  std::cout << total << "\\n";\n  return 0;\n}',
            hint: '{ std::lock_guard<std::mutex> g(m); total += 5; }',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: '#include <iostream>\n#include <mutex>\n\nint main() {\n  std::mutex m;\n  int total = 10;\n  {\n    std::lock_guard<std::mutex> g(m);\n    total += 5;\n  }\n  std::cout << total << "\\n";\n  return 0;\n}',
            solutionExplanation: 'lock_guard unlocks automatically on block exit even if exceptions occur.'
          },
          mcqs: [
            { q: 'What happens if a joinable std::thread object is destroyed without calling .join() or .detach()?', opts: ['Auto-joins safely', 'Calls std::terminate() and aborts process', 'Runs in background cleanly', 'Returns error code'], ans: 1, exp: 'That crash trap is why C++20 introduced auto-joining std::jthread.' },
            { q: 'Why prefer std::scoped_lock(m1, m2) over calling m1.lock(); m2.lock();?', opts: ['Uses deadlock-avoidance locking algorithm across multiple mutexes and unlocks via RAII', 'Faster single-thread math', 'Skips locking', 'Only works in C'], ans: 0, exp: 'scoped_lock prevents AB/BA deadlocks.' },
            { q: 'When is std::atomic<int> better than std::mutex?', opts: ['Complex multi-field invariants', 'Single counter/flag updates without blocking OS scheduler', 'File writes', 'Network sockets'], ans: 1, exp: 'Atomic hardware instructions lock-free increment single counters cleanly.' },
            { q: 'Why are raw mu.lock() / mu.unlock() calls unsafe in exception-enabled C++?', opts: ['An early return or thrown exception skips unlock, permanently deadlocking waiting threads', 'Slow compilation', 'Forbidden by C++20', 'Only unlock once'], ans: 0, exp: 'RAII lock guards always unlock on scope exit.' },
            { q: 'Which C++20 thread class joins automatically upon leaving scope?', opts: ['std::auto_thread', 'std::jthread', 'std::async', 'std::future'], ans: 1, exp: 'std::jthread also passes optional stop_token for cooperative cancellation.' }
          ]
        },
        {
          id: 'cpp-db-sqlite-raii',
          title: 'Database Integration in C++ (RAII Wrappers over SQLite/libpqxx)',
          chapterTitle: 'Chapter 7: Production C++',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['Wrapping C DB handles in RAII', 'Parameterized binding', 'Transaction RAII guards', 'SQLiteCpp / libpqxx'],
          shortSummary: 'Wrap raw C database connections and transactions inside C++ RAII guards so rollbacks/closes never leak.',
          whyImportant: 'Calling sqlite3_open directly in C++ risks leaking handles on exception throws unless wrapped in unique_ptr or RAII structs.',
          realWorldUse: 'libpqxx PostgreSQL clients, SQLiteCpp local caches, and RocksDB wrappers.',
          explanation: [
            'Wrap C database handles cleanly in `std::unique_ptr<sqlite3, decltype(&sqlite3_close)>` or custom transaction guards that execute `ROLLBACK;` automatically in `~Transaction()` unless `.commit()` was called!',
            'Always use prepared parameterized queries (`?` or `$1`) cleanly via C++ driver bindings (`pqxx::work`, `SQLite::Statement`).'
          ],
          howItWorks: 'If an exception aborts mid-transaction, ~Transaction() rolls back incomplete changes automatically.',
          syntax: 'struct TxGuard {\n  bool committed{false};\n  ~TxGuard() { if (!committed) { /* rollback() */ } }\n  void commit() { committed = true; }\n};',
          keyRules: ['Wrap every C handle (sqlite3*, PGconn*) in RAII smart pointers with custom deleters.', 'Roll back uncommitted DB transactions inside ~TxGuard() automatically.', 'Always bind query arguments rather than concatenating SQL strings.'],
          commonMistakes: ['Putting sqlite3_close() only at bottom of function—leaked whenever an exception throws.', 'Building SQL via `"WHERE name = \'" + user_input + "\'"`.'],
          terminology: [
            { term: 'Rollback-on-Destroy', definition: 'RAII transaction guard rolling back DB changes automatically unless commit() marks completion.' },
            { term: 'Custom Deleter', definition: 'Deleter passed to unique_ptr invoking C cleanup functions like sqlite3_close.' }
          ],
          code: '#include <iostream>\n\nstruct TxGuard {\n  bool done{false};\n  void commit() { done = true; std::cout << "COMMIT "; }\n  ~TxGuard() { if (!done) std::cout << "ROLLBACK\\n"; else std::cout << "OK\\n"; }\n};\n\nint main() {\n  {\n    TxGuard tx;\n    tx.commit();\n  }\n  return 0;\n}',
          expectedOutput: 'COMMIT OK',
          lineByLine: [
            { line: 'void commit() { done = true; ... }', explanation: 'Marks transaction committed before scope exits.' },
            { line: '~TxGuard()', explanation: 'Automatically triggers ROLLBACK if scope exits prematurely without commit().' }
          ],
          exercise: {
            title: 'Auto-Rollback Guard Simulation',
            question: 'Create TxGuard where scope exits WITHOUT calling commit() so ~TxGuard() prints "AUTO_ROLLBACK".',
            requirements: ['Implement ~TxGuard() checking !committed flag'],
            starterCode: '#include <iostream>\n\nstruct TxGuard {\n  bool committed{false};\n  // Add ~TxGuard()\n};\n\nint main() {\n  { TxGuard tx; }\n  return 0;\n}',
            hint: '~TxGuard() { if (!committed) std::cout << "AUTO_ROLLBACK\\n"; }',
            testCases: [{ input: '(none)', expectedOutput: 'AUTO_ROLLBACK' }],
            solutionCode: '#include <iostream>\n\nstruct TxGuard {\n  bool committed{false};\n  ~TxGuard() { if (!committed) std::cout << "AUTO_ROLLBACK\\n"; }\n};\n\nint main() {\n  { TxGuard tx; }\n  return 0;\n}',
            solutionExplanation: 'RAII guarantees automatic rollback when early errors skip commit().'
          },
          mcqs: [
            { q: 'Why wrap C database connections inside std::unique_ptr or RAII classes in C++?', opts: ['Guarantees close/cleanup even on early returns or thrown exceptions', 'Runs SQL queries without disk', 'Bypasses passwords', 'Only works for SQLite'], ans: 0, exp: 'RAII prevents handle leaks across every exit path.' },
            { q: 'What should ~TransactionGuard() do if scope exits without commit() being called?', opts: ['Ignore', 'Automatically execute ROLLBACK cleanly', 'Crash', 'Commit anyway'], ans: 1, exp: 'Uncommitted work rolls back cleanly.' },
            { q: 'Which SQL C++ library wraps PostgreSQL cleanly with parameterized pqxx::work?', opts: ['Boost.Asio', 'libpqxx', 'nlohmann::json', 'GoogleTest'], ans: 1, exp: 'libpqxx is the official modern C++ wrapper for PostgreSQL libpq.' },
            { q: 'Why are prepared placeholders ($1 / ?) mandatory on user-supplied filters?', opts: ['Prevents SQL injection and syntax crashes', 'Converts types to float', 'Required by RAII', 'Faster terminal output'], ans: 0, exp: 'Parameters separate query structure from data values.' },
            { q: 'Can you store an opaque C handle `PGconn*` inside `std::unique_ptr<PGconn, decltype(&PQfinish)>`?', opts: ['No', 'Yes, custom deleters clean C handles automatically with zero overhead', 'Only with raw delete', 'Needs shared_ptr only'], ans: 1, exp: 'unique_ptr supports custom function-pointer deleters natively.' }
          ]
        },
        {
          id: 'cpp-api-json',
          title: 'HTTP Clients (cpr / Boost.Beast) & JSON (nlohmann::json)',
          chapterTitle: 'Chapter 7: Production C++',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['nlohmann::json object syntax', '.value() safe defaults', 'Struct serialization (NLOHMANN_DEFINE_TYPE)', 'HTTP clients'],
          shortSummary: 'Serialize/deserialize structs cleanly with nlohmann::json and guard missing/typed fields without exceptions.',
          whyImportant: 'Microservices, gRPC/REST bridges, and C++ game backends rely heavily on safe JSON handling.',
          realWorldUse: 'REST clients using cpr/libcurl, WebSocket trading bots, and JSON config parsers.',
          explanation: [
            'Modern C++ JSON (nlohmann::::json) parses text cleanly via `json::parse(str)` and extracts optional fields safely via `j.value("timeout", 3000)`—never blind `j["missing"].get<int>()`, which throws `json::type_error` when missing or wrong type!',
            'Map C++ structs directly to JSON using `to_json` / `from_json` ADL helpers.'
          ],
          howItWorks: 'Check `j.contains("key") && j["key"].is_number()` before direct extraction or rely on `.value(k, default)`.',
          syntax: 'int port = cfg.value("port", 8080); // safe fallback\nstd::string out = j.dump();',
          keyRules: ['Use .value("key", fallback) or check .contains() + .is_*() before reading JSON.', 'Validate external REST HTTP status codes (200–299) and timeouts before parsing body.', 'Wrap json::parse() in try/catch(const std::exception&) on untrusted inputs.'],
          commonMistakes: ['Calling j["port"] directly when key may be null or absent (throws json::out_of_range / type_error!).', 'Calling HTTP requests without timeouts (blocks worker threads forever!).'],
          terminology: [
            { term: 'nlohmann::json', definition: 'Header-only modern C++ JSON library featuring STL-like syntax.' },
            { term: 'ADL Serialization', definition: 'to_json/from_json overloads letting structs convert seamlessly with json j = my_struct;.' }
          ],
          code: '#include <iostream>\n#include <sstream>\n#include <string>\n\nstd::string to_json(const std::string &env, int port) {\n  std::ostringstream os;\n  os << "{\\"env\\":\\"" << env << "\\",\\"port\\":" << port << "}";\n  return os.str();\n}\n\nint main() {\n  std::cout << to_json("prod", 8080) << "\\n";\n  return 0;\n}',
          expectedOutput: '{"env":"prod","port":8080}',
          lineByLine: [
            { line: 'std::ostringstream os;', explanation: 'Builds formatted string safely in memory.' },
            { line: 'return os.str();', explanation: 'Emits valid JSON payload.' }
          ],
          exercise: {
            title: 'JSON Metric Serializer',
            question: 'Write std::string metric_json(const std::string &id, int ms) printing {"id":"api","ms":14}.',
            requirements: ['Use std::ostringstream', 'Produce valid quoted JSON keys/values'],
            starterCode: '#include <iostream>\n#include <sstream>\n#include <string>\n\nstd::string metric_json(const std::string &id, int ms) {\n  // Format JSON\n  return "";\n}\n\nint main() {\n  std::cout << metric_json("api", 14) << "\\n";\n  return 0;\n}',
            hint: 'os << "{\\"id\\":\\"" << id << "\\",\\"ms\\":" << ms << "}";',
            testCases: [{ input: '(none)', expectedOutput: '{"id":"api","ms":14}' }],
            solutionCode: '#include <iostream>\n#include <sstream>\n#include <string>\n\nstd::string metric_json(const std::string &id, int ms) {\n  std::ostringstream os;\n  os << "{\\"id\\":\\"" << id << "\\",\\"ms\\":" << ms << "}";\n  return os.str();\n}\n\nint main() {\n  std::cout << metric_json("api", 14) << "\\n";\n  return 0;\n}',
            solutionExplanation: 'ostringstream avoids C string buffer length guessing while outputting clean JSON.'
          },
          mcqs: [
            { q: 'Why is `j.value("retries", 3)` safer than `j["retries"].get<int>()` on nlohmann::json?', opts: ['Retries defaults cleanly to 3 if key is absent instead of throwing/inserting null', 'Runs faster without CPU', 'Ignores syntax errors', 'Validates schema'], ans: 0, exp: '.value() avoids throwing on optional JSON keys.' },
            { q: 'What happens if `json::parse("{bad")` runs outside a try/catch block?', opts: ['Returns empty object', 'Throws nlohmann::json::parse_error and terminates if uncaught', 'Auto fixes quotes', 'Returns nullptr'], ans: 1, exp: 'Always catch parse errors on external payloads.' },
            { q: 'Why MUST outbound HTTP clients (cpr / Boost.Beast) configure connect & read timeouts?', opts: ['Stalled remote hosts hang worker threads indefinitely without timeouts', 'Required by JSON', 'Makes payloads UTF-8', 'Compresses TCP'], ans: 0, exp: 'Timeouts protect server thread pools from slowloris hangs.' },
            { q: 'How do C++ libraries like nlohmann::json let `json j = user_struct;` work seamlessly?', opts: ['Macros only', 'Overloading to_json/from_json found via ADL', 'RTTI reflection', 'void* casts'], ans: 1, exp: 'ADL invokes your custom to_json automatically.' },
            { q: 'Which check should run BEFORE calling `.get<std::string>()` on dynamic JSON?', opts: ['Nothing', 'Check `j.contains(k) && j[k].is_string()`', 'sizeof(j)', 'strlen(k)'], ans: 1, exp: 'Verifies both presence and JSON type match.' }
          ]
        },
        {
          id: 'cpp-testing-sanitizers',
          title: 'Unit Testing (GoogleTest/Catch2) & Sanitizers in C++',
          chapterTitle: 'Chapter 7: Production C++',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['TEST / EXPECT_EQ vs ASSERT_EQ', 'ASan / UBSan / TSan', 'Mocking interfaces cleanly', 'Static analysis clang-tidy'],
          shortSummary: 'Catch race conditions, leaks, and edge cases automatically using GoogleTest/Catch2 assertions and Clang/GCC sanitizers.',
          whyImportant: 'TSan catches silent C++ multi-threaded data races; EXPECT_EQ checks multiple invariants in one test.',
          realWorldUse: 'CMake CTest CI pipelines, Chromium unit tests, and regression suites.',
          explanation: [
            'In GoogleTest/Catch2, `EXPECT_EQ(a, b)` logs failure and continues checking the rest of the test, while `ASSERT_EQ(ptr != nullptr)` aborts the current test early so subsequent dereferences do not segfault.',
            'Enable `-fsanitize=address,undefined` on debug CI and `-fsanitize=thread` on multi-threaded test targets.'
          ],
          howItWorks: 'Pure interface classes (`virtual` base) make swapping real DBs for in-memory test fakes trivial.',
          syntax: 'TEST(MathTest, AddsCorrectly) {\n  EXPECT_EQ(add(2, 3), 5);\n}',
          keyRules: ['Use ASSERT_* before dereferencing pointers in tests, EXPECT_* for value assertions.', 'Separate I/O & clocks behind pure interfaces to test deterministically.', 'Run ASan, UBSan, and TSan in CI pipelines.'],
          commonMistakes: ['Putting ASSERT_EQ inside loops where EXPECT_EQ would report all failing cases cleanly.', 'Compiling tests with -DNDEBUG and accidentally stripping <cassert> assertions.'],
          terminology: [
            { term: 'ThreadSanitizer (TSan)', definition: 'Dynamic compiler runtime detecting data races and lock-order inversions in concurrent C++.' },
            { term: 'clang-tidy', definition: 'LLVM static analyzer catching modernize, performance, and bugprone C++ patterns.' }
          ],
          code: '#include <iostream>\n#include <cassert>\n\nint clamp_nonneg(int v) { return v < 0 ? 0 : v; }\n\nint main() {\n  assert(clamp_nonneg(-8) == 0);\n  assert(clamp_nonneg(0) == 0);\n  assert(clamp_nonneg(12) == 12);\n  std::cout << "3/3 tests passed\\n";\n  return 0;\n}',
          expectedOutput: '3/3 tests passed',
          lineByLine: [
            { line: 'assert(clamp_nonneg(-8) == 0);', explanation: 'Verifies boundary clamping logic.' },
            { line: 'assert(clamp_nonneg(12) == 12);', explanation: 'Verifies positive passthrough.' }
          ],
          exercise: {
            title: 'Write Deterministic Test Runner Helper',
            question: 'Write bool expect_eq(int actual, int expected) counting passes across square(0)==0, square(4)==16, square(-3)==9 and print "Passed=3".',
            requirements: ['Run 3 assertions cleanly without NDEBUG stripping'],
            starterCode: '#include <iostream>\n\nint square(int x) { return x * x; }\nbool expect_eq(int a, int b) { return a == b; }\n\nint main() {\n  // Test 0, 4, -3 and print Passed=3\n  return 0;\n}',
            hint: 'int pass = expect_eq(square(0),0) + expect_eq(square(4),16) + expect_eq(square(-3),9);',
            testCases: [{ input: '(none)', expectedOutput: 'Passed=3' }],
            solutionCode: '#include <iostream>\n\nint square(int x) { return x * x; }\nbool expect_eq(int a, int b) { return a == b; }\n\nint main() {\n  int pass = 0;\n  if (expect_eq(square(0), 0)) pass++;\n  if (expect_eq(square(4), 16)) pass++;\n  if (expect_eq(square(-3), 9)) pass++;\n  std::cout << "Passed=" << pass << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Custom test checks stay active in both debug and release builds.'
          },
          mcqs: [
            { q: 'In GoogleTest, what separates ASSERT_NE(ptr, nullptr) from EXPECT_EQ(x, y)?', opts: ['EXPECT_EQ exits main()', 'ASSERT_* aborts current test on failure; EXPECT_* logs failure and keeps running', 'ASSERT_* skips release builds', 'Identical'], ans: 1, exp: 'ASSERT guards pointer safety; EXPECT reports all remaining failures.' },
            { q: 'Which sanitizer catches multi-threaded data races between std::thread workers?', opts: ['ASan', 'TSan (-fsanitize=thread)', 'UBSan', 'O3'], ans: 1, exp: 'ThreadSanitizer tracks happens-before lock graphs across threads.' },
            { q: 'Why inject a Clock or Repo interface rather than hardcoding std::chrono::system_clock::now() inside business logic?', opts: ['Allows deterministic unit tests simulating midnight/expiry cleanly', 'Faster CPU clock', 'Eliminates headers', 'Required by C++11'], ans: 0, exp: 'Dependency injection enables repeatable fast unit testing.' },
            { q: 'What tool suggests modernizations like nullptr, override, and range-for automatically?', opts: ['gdb', 'clang-tidy', 'make', 'ld'], ans: 1, exp: 'clang-tidy performs AST-based lint and modernization checks.' },
            { q: 'Which CMake command registers unit test binaries for `ctest`?', opts: ['add_test() / gtest_discover_tests()', 'include_lib()', 'run_always()', 'make_test()'], ans: 0, exp: 'CTest runs registered targets consistently in CI.' }
          ]
        },
        {
          id: 'cpp-best-practices',
          title: 'C++ Core Guidelines & Clean Production Code',
          chapterTitle: 'Chapter 7: Production C++',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['C++ Core Guidelines', 'Zero raw owning new/delete', 'const / constexpr default', 'Value semantics first'],
          shortSummary: 'Apply the C++ Core Guidelines: prefer stack values, RAII, const everywhere, and STL algorithms over manual pointers.',
          whyImportant: 'Modern C++ looks dramatically safer, shorter, and faster than legacy C-with-classes.',
          realWorldUse: 'Bjarne Stroustrup & Herb Sutter C++ Core Guidelines in enterprise C++.',
          explanation: [
            'Default to value semantics on the stack, reach for `std::unique_ptr` only when heap polymorphism/indirection is needed, and almost never use owning raw `T*`.',
            'Mark everything `const` or `constexpr` unless mutation is truly required, and treat `-Wall -Wextra -Wconversion` cleanly.'
          ],
          howItWorks: 'Value types + RAII make object ownership explicit directly in type signatures.',
          syntax: '// Clear ownership in signature:\nvoid process(const User &u); // observe\nvoid take(std::unique_ptr<Task> t); // transfer ownership',
          keyRules: ['Raw pointers T* mean NON-OWNING optional observer only—never own with raw T*!', 'Pass unique_ptr<T> by value ONLY to transfer ownership.', 'Keep classes small (Rule of Zero) whenever possible.'],
          commonMistakes: ['Returning `new Obj()` raw pointers expecting callers to guess who calls delete.', 'Using shared_ptr everywhere when unique_ptr expresses single ownership cleanly.'],
          terminology: [
            { term: 'Value Semantics', definition: 'Passing/returning independent objects cleanly without shared mutable alias graphs.' },
            { term: 'gsl::not_null / Observer*', definition: 'Non-owning pointer/reference clarity in function contracts.' }
          ],
          code: '#include <iostream>\n#include <memory>\n\nstruct Task { int id; };\n\nstd::unique_ptr<Task> make_task(int id) {\n  return std::make_unique<Task>(Task{id});\n}\n\nint main() {\n  auto t = make_task(7);\n  std::cout << "task=" << t->id << "\\n";\n  return 0;\n}',
          expectedOutput: 'task=7',
          lineByLine: [
            { line: 'std::unique_ptr<Task> make_task(int id)', explanation: 'Factory clearly communicates heap ownership transfer to caller.' }
          ],
          exercise: {
            title: 'Non-Owning Const Observer Function',
            question: 'Write int read_id(const Task *t) safely returning t ? t->id : -1; test with unique_ptr<Task>(99) -> "99".',
            requirements: ['Accept const Task* non-owning observer', 'Guard nullptr'],
            starterCode: '#include <iostream>\n#include <memory>\n\nstruct Task { int id; };\nint read_id(const Task *t) {\n  // Guard null and return id\n  return -1;\n}\nint main() {\n  auto p = std::make_unique<Task>(Task{99});\n  std::cout << read_id(p.get()) << "\\n";\n  return 0;\n}',
            hint: 'return t ? t->id : -1;',
            testCases: [{ input: '(none)', expectedOutput: '99' }],
            solutionCode: '#include <iostream>\n#include <memory>\n\nstruct Task { int id; };\nint read_id(const Task *t) {\n  return t ? t->id : -1;\n}\nint main() {\n  auto p = std::make_unique<Task>(Task{99});\n  std::cout << read_id(p.get()) << "\\n";\n  return 0;\n}',
            solutionExplanation: '.get() lends non-owning observer pointer without transferring ownership away from unique_ptr.'
          },
          mcqs: [
            { q: 'Under the C++ Core Guidelines, what does receiving a raw pointer `void inspect(Node *n)` communicate?', opts: ['inspect must delete n', 'Non-owning nullable observation—ownership stays with caller', 'Array of Nodes only', 'Heap allocation'], ans: 1, exp: 'Raw T* never transfers ownership in modern C++.' },
            { q: 'How do you pass a std::unique_ptr<T> into a helper ONLY to read fields without transferring ownership?', opts: ['Pass std::unique_ptr<T> by value', 'Pass const T& (dereferencing *ptr) or T* via ptr.get()', 'Pass std::move(ptr)', 'Copy ptr'], ans: 1, exp: 'Pass the underlying object reference/pointer rather than wrapping ownership in the parameter.' },
            { q: 'Why prefer `std::unique_ptr` by default over `std::shared_ptr`?', opts: ['Zero atomic ref-counting overhead and clearer single-owner architecture', 'Supports cycles automatically', 'Allows raw delete', 'Works in C'], ans: 0, exp: 'shared_ptr adds atomic increments and risks reference cycles.' },
            { q: 'What breaks `std::shared_ptr` cyclic references (A points to B, B points to A)?', opts: ['Static ints', 'Making back-pointer std::weak_ptr<Node>', 'Raw new', 'const_cast'], ans: 1, exp: 'weak_ptr observes without incrementing strong ref count.' },
            { q: 'What does `auto p = std::make_unique<Foo>();` prevent over `std::unique_ptr<Foo>(new Foo())`?', opts: ['Leak if sibling argument evaluation throws before unique_ptr constructs (pre-C++17) + cleaner no-`new` style', 'Syntax errors', 'Destructor calls', 'Copy elision'], ans: 0, exp: 'Keep raw `new` and `delete` out of business code completely.' }
          ]
        }
      ]
    },
    {
      id: 'cpp-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'C++ interview mastery plus Beginner, Intermediate, and Capstone C++ projects.',
      topics: [
        {
          id: 'cpp-interview-prep',
          title: 'Top C++ Interview Questions (Vtables, Rule of 5, Slicing & Move)',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['vptr / vtable internals', 'shared_ptr vs weak_ptr', 'lvalue vs rvalue', 'Rule of Zero/Five'],
          shortSummary: 'Synthesize core C++ interview concepts: virtual dispatch tables, smart pointers, move semantics, and memory safety.',
          whyImportant: 'Backend, HFT, and robotics C++ interviews focus heavily on ownership, polymorphism, and STL complexity.',
          realWorldUse: 'Senior C++ engineering loop preparation.',
          explanation: [
            'Expect deep dives on why virtual destructors prevent Base* leaks, how weak_ptr breaks shared_ptr cycles, why vector uses O(1) amortized resize with noexcept move, and std::map vs unordered_map tradeoffs.',
            'Demonstrate concrete code snippets cleanly rather than abstract theory alone.'
          ],
          howItWorks: 'Trace object lifetimes from constructor entry through exception unwinding and final destructor.',
          syntax: 'std::shared_ptr<Node> a = std::make_shared<Node>();\nstd::weak_ptr<Node> weak_back = a;',
          keyRules: ['Always mention virtual ~Base() in polymorphism discussions.', 'Explain noexcept necessity on move constructors for std::vector.', 'Identify weak_ptr as the solution to shared_ptr memory cycles.'],
          commonMistakes: ['Claiming std::move copies faster (it casts to enable move ctors; primitives still copy!).', 'Forgetting shared_ptr control block thread safety (ref count is thread-safe; pointed object fields are NOT!).'],
          terminology: [
            { term: 'std::weak_ptr<T>', definition: 'Non-owning smart observer converted temporarily via .lock() to shared_ptr.' },
            { term: 'Vtable', definition: 'Static per-class array of virtual function pointers enabling dynamic polymorphism.' }
          ],
          code: '#include <iostream>\n#include <memory>\n\nint main() {\n  auto sp = std::make_shared<int>(42);\n  std::weak_ptr<int> wp = sp;\n  if (auto locked = wp.lock()) {\n    std::cout << "locked=" << *locked << " refs=" << wp.use_count() << "\\n";\n  }\n  return 0;\n}',
          expectedOutput: 'locked=42 refs=2',
          lineByLine: [
            { line: 'std::weak_ptr<int> wp = sp;', explanation: 'Observes sp without incrementing strong reference count.' },
            { line: 'if (auto locked = wp.lock())', explanation: 'Safely promotes to shared_ptr if object is still alive (now 2 strong owners).' }
          ],
          exercise: {
            title: 'Detect Expired weak_ptr Cleanly',
            question: 'Create std::weak_ptr<int> wp from a block-scoped shared_ptr<int>(7), verify wp.expired() is true outside the block, and print "expired=1".',
            requirements: ['Use std::make_shared and std::weak_ptr'],
            starterCode: '#include <iostream>\n#include <memory>\n\nint main() {\n  std::weak_ptr<int> wp;\n  {\n    auto sp = std::make_shared<int>(7);\n    wp = sp;\n  }\n  // Print expired=1\n  return 0;\n}',
            hint: 'std::cout << "expired=" << wp.expired() << "\\n";',
            testCases: [{ input: '(none)', expectedOutput: 'expired=1' }],
            solutionCode: '#include <iostream>\n#include <memory>\n\nint main() {\n  std::weak_ptr<int> wp;\n  {\n    auto sp = std::make_shared<int>(7);\n    wp = sp;\n  }\n  std::cout << "expired=" << wp.expired() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Once sp leaves the inner block, its ref count hits 0 and wp becomes expired cleanly.'
          },
          mcqs: [
            { q: 'Why does a class containing a virtual method add sizeof(void*) bytes per instance?', opts: ['Stores a hidden vptr pointing to the class vtable', 'Caches return values', 'Stores mutexes', 'Doubles int size'], ans: 0, exp: 'Every instance carries one vptr to resolve virtual calls.' },
            { q: 'If two threads share copies of std::shared_ptr<Data> pointing to the same Data struct, what is thread-safe by default?', opts: ['Reading/writing Data fields freely', 'ONLY incrementing/decrementing the control-block reference count—mutating Data still needs a mutex', 'Nothing', 'Destructor only'], ans: 1, exp: 'shared_ptr guards its ref count atomically, NOT the user object internals.' },
            { q: 'How do you check if a std::weak_ptr target is still alive and acquire temporary ownership safely across threads?', opts: ['Dereference *wp directly', 'Call if (auto p = wp.lock())', 'Check wp != nullptr', 'Use unique_ptr'], ans: 1, exp: 'wp.lock() atomically upgrades to a shared_ptr or returns null if expired.' },
            { q: 'What happens if `std::move` is applied to an `int x = 5;`?', opts: ['Sets x = 0', 'Simply copies 5 (built-in primitives have no resources to steal)', 'Compiler error', 'Allocates heap'], ans: 1, exp: 'Moving an integer is identical to copying it.' },
            { q: 'Which standard container gives O(1) push_front AND O(1) push_back AND random indexing?', opts: ['std::vector', 'std::deque', 'std::set', 'std::unordered_map'], ans: 1, exp: 'std::deque uses chunked arrays supporting both ends in O(1) and random [] access.' }
          ]
        },
        {
          id: 'cpp-project-beginner',
          title: 'Project 1 (Beginner): Temperature & Expense CLI Stats Analyzer',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['std::vector stats', 'minmax_element', 'STL accumulate', 'Clean helper functions'],
          shortSummary: 'Analyze numeric datasets cleanly with std::vector, minmax_element, accumulate, and formatted <iomanip> output.',
          whyImportant: 'Combines STL containers, algorithms, const references, and formatted streams in concise idiomatic C++.',
          realWorldUse: 'CLI data summaries, sensor diagnostics, and analytics utilities.',
          explanation: [
            'Use `std::minmax_element` to fetch both min and max in one pass (~1.5n comparisons) rather than looping twice.',
            'Return a small `Stats` struct cleanly by value.'
          ],
          howItWorks: 'Combines STL numeric and algorithm building blocks with zero raw loops.',
          syntax: 'auto [min_it, max_it] = std::minmax_element(v.begin(), v.end());',
          keyRules: ['Guard empty vectors before calling minmax_element!', 'Pass const std::vector<double>& into summarize().', 'Use 0.0 in std::accumulate to keep fractional totals.'],
          commonMistakes: ['Dereferencing min_it on an empty vector (UB!).', 'Accumulating doubles starting with 0 int.'],
          terminology: [
            { term: 'std::minmax_element', definition: 'Single-pass STL algorithm returning pair of min and max iterators.' },
            { term: 'Summary Struct', definition: 'Lightweight aggregate struct returning multiple clean stats metrics.' }
          ],
          code: '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n  std::vector<double> exp{12.5, 45.0, 22.5};\n  auto [mn, mx] = std::minmax_element(exp.begin(), exp.end());\n  double sum = std::accumulate(exp.begin(), exp.end(), 0.0);\n  std::cout << "sum=" << sum << " min=" << *mn << " max=" << *mx << "\\n";\n  return 0;\n}',
          expectedOutput: 'sum=80 min=12.5 max=45',
          lineByLine: [
            { line: 'auto [mn, mx] = std::minmax_element(...);', explanation: 'Finds smallest and largest values in one scan.' },
            { line: 'std::accumulate(exp.begin(), exp.end(), 0.0)', explanation: 'Sums doubles cleanly without integer truncation.' }
          ],
          exercise: {
            title: 'Average Excluding Min & Max',
            question: 'Given {10.0, 50.0, 20.0, 30.0}, compute (sum - min - max) / (n - 2) -> print "25".',
            requirements: ['Use std::minmax_element and std::accumulate'],
            starterCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n  std::vector<double> v{10.0, 50.0, 20.0, 30.0};\n  // Compute trimmed average\n  return 0;\n}',
            hint: 'sum = 110, min = 10, max = 50 -> (110 - 60) / 2 = 25.',
            testCases: [{ input: '(none)', expectedOutput: '25' }],
            solutionCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\n\nint main() {\n  std::vector<double> v{10.0, 50.0, 20.0, 30.0};\n  auto [mn, mx] = std::minmax_element(v.begin(), v.end());\n  double sum = std::accumulate(v.begin(), v.end(), 0.0);\n  double trimmed = (sum - *mn - *mx) / static_cast<double>(v.size() - 2);\n  std::cout << trimmed << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Subtracts extremes 10 and 50 from sum 110 and divides by 2 -> 25.'
          },
          mcqs: [
            { q: 'Why guard v.empty() before calling *std::minmax_element(v.begin(), v.end()).first?', opts: ['On empty ranges minmax_element returns end(), which crashes if dereferenced', 'Throws exception automatically', 'Returns 0', 'Sorts vector'], ans: 0, exp: 'Never dereference begin()/end() iterators on empty containers.' },
            { q: 'What is the time complexity of std::minmax_element over N items?', opts: ['O(n log n)', 'O(n)', 'O(1)', 'O(n^2)'], ans: 1, exp: 'Single linear pass.' },
            { q: 'Why does returning `struct Stats { double min, max, avg; };` beat three output pointer params?', opts: ['Structured binding auto [mn,mx,avg] reads cleaner and guarantees initialization', 'Pointers cannot return doubles', 'Faster clock', 'Zero struct size'], ans: 0, exp: 'Value-returned structs stay self-documenting.' },
            { q: 'Which header provides std::minmax_element?', opts: ['<numeric>', '<algorithm>', '<vector>', '<cmath>'], ans: 1, exp: '<algorithm> contains min_element, max_element, and minmax_element.' },
            { q: 'What happens if all elements are identical in std::minmax_element?', opts: ['Crashes', 'Returns valid iterators without error', 'Returns end()', 'Loops forever'], ans: 1, exp: 'Safely points inside the range.' }
          ]
        },
        {
          id: 'cpp-project-intermediate',
          title: 'Project 2 (Intermediate): Bank Ledger System (OOP & Smart Pointers)',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 12,
          subtopics: ['Polymorphic Account hierarchy', 'unique_ptr ledger', 'Exception guards', 'Transaction history'],
          shortSummary: 'Build a leak-free polymorphic Bank Ledger using unique_ptr accounts, exceptions, and virtual interest/withdraw rules.',
          whyImportant: 'Unites OOP polymorphism, smart pointers, const correctness, and exception handling cleanly.',
          realWorldUse: 'Account ledgers, billing engines, and pluggable fee calculators.',
          explanation: [
            'Account base class defines pure/virtual `withdraw()` and `balance() const`, while SavingsAccount enforces minimum balance invariants cleanly.',
            'Ledger holds `std::unordered_map<int, std::unique_ptr<Account>>`, preventing raw memory leaks forever.'
          ],
          howItWorks: 'Ledger looks up account by ID, validates non-negative mutations, and calls polymorphic virtual methods.',
          syntax: 'std::unordered_map<int, std::unique_ptr<Account>> accounts;',
          keyRules: ['Throw or return explicit errors on insufficient funds—never leave partial transfers!', 'Hold polymorphic entities in std::unique_ptr<Base>.', 'Include virtual ~Account() = default;.'],
          commonMistakes: ['Mutating balances before checking transfer preconditions (leaving half-finished transfers on exception!).', 'Using raw Account* map values leaking on removal.'],
          terminology: [
            { term: 'Atomic Transfer', definition: 'Validating withdrawal succeeds before depositing into destination account.' },
            { term: 'Invariant', definition: 'Domain guarantee such as balance >= 0 enforced inside every mutating method.' }
          ],
          code: '#include <iostream>\n#include <memory>\n#include <unordered_map>\n\nclass Account {\n  int bal_{0};\npublic:\n  explicit Account(int init) : bal_(init) {}\n  virtual ~Account() = default;\n  virtual bool withdraw(int amt) { if (amt <= 0 || amt > bal_) return false; bal_ -= amt; return true; }\n  int balance() const { return bal_; }\n};\n\nint main() {\n  std::unordered_map<int, std::unique_ptr<Account>> bank;\n  bank[1] = std::make_unique<Account>(500);\n  bank[1]->withdraw(120);\n  std::cout << "Acct1=" << bank[1]->balance() << "\\n";\n  return 0;\n}',
          expectedOutput: 'Acct1=380',
          lineByLine: [
            { line: 'std::unordered_map<int, std::unique_ptr<Account>> bank;', explanation: 'Owns heap accounts cleanly without manual delete.' },
            { line: 'bank[1]->withdraw(120);', explanation: 'Enforces funds invariant before subtracting 120.' }
          ],
          exercise: {
            title: 'Checking Overdraft Subclass',
            question: 'Subclass Account into Checking(init, limit) overriding withdraw to allow balance down to -limit; start at 100 with limit 50, withdraw 130 -> print "-30".',
            requirements: ['Use virtual / override cleanly', 'Store in unique_ptr<Account>'],
            starterCode: '#include <iostream>\n#include <memory>\n\nclass Account {\nprotected: int bal_;\npublic:\n  explicit Account(int b) : bal_(b) {}\n  virtual ~Account() = default;\n  virtual bool withdraw(int amt) { if (amt <= 0 || amt > bal_) return false; bal_ -= amt; return true; }\n  int balance() const { return bal_; }\n};\n// Define Checking subclass\n\nint main() {\n  // Unique_ptr to Checking(100, 50), withdraw 130, print balance()\n  return 0;\n}',
            hint: 'if (amt <= 0 || bal_ - amt < -limit_) return false; bal_ -= amt; return true;',
            testCases: [{ input: '(none)', expectedOutput: '-30' }],
            solutionCode: '#include <iostream>\n#include <memory>\n\nclass Account {\nprotected: int bal_;\npublic:\n  explicit Account(int b) : bal_(b) {}\n  virtual ~Account() = default;\n  virtual bool withdraw(int amt) { if (amt <= 0 || amt > bal_) return false; bal_ -= amt; return true; }\n  int balance() const { return bal_; }\n};\n\nclass Checking : public Account {\n  int limit_;\npublic:\n  Checking(int b, int lim) : Account(b), limit_(lim) {}\n  bool withdraw(int amt) override {\n    if (amt <= 0 || bal_ - amt < -limit_) return false;\n    bal_ -= amt;\n    return true;\n  }\n};\n\nint main() {\n  std::unique_ptr<Account> acct = std::make_unique<Checking>(100, 50);\n  acct->withdraw(130);\n  std::cout << acct->balance() << "\\n";\n  return 0;\n}',
            solutionExplanation: 'Checking overrides virtual withdraw to enforce overdraft boundary cleanly.'
          },
          mcqs: [
            { q: 'What happens automatically when `bank.erase(1)` runs on `unordered_map<int, unique_ptr<Account>>`?', opts: ['Leaks heap Account', 'unique_ptr destructor automatically deletes the Account via virtual ~Account()', 'Throws error', 'Requires free()'], ans: 1, exp: 'Smart pointer cleans up map entries deterministically on erase or clear.' },
            { q: 'Why guard `amt <= 0` inside withdraw(int amt)?', opts: ['Negative withdrawal would silently deposit money!', 'Faster CPU', 'C++ forbids negative ints', 'Only style'], ans: 0, exp: 'Validates sign preconditions on every financial input.' },
            { q: 'In a transfer(from, to, amt), which order maintains money conservation if from lacks funds?', opts: ['Deposit to `to` first', 'Withdraw from `from` FIRST and only deposit if withdrawal returned true', 'Mutate both without check', 'Ignore balance'], ans: 1, exp: 'Commit debit check before crediting destination.' },
            { q: 'Why use override on Checking::withdraw?', opts: ['Verifies virtual base signature matches cleanly', 'Prevents destructor', 'Disables polymorphism', 'Makes private'], ans: 0, exp: 'Prevents silent method-hiding typos.' },
            { q: 'What happens if `Account` lacked `virtual ~Account()` and `Checking` held a `std::vector<Log>`?', opts: ['No issue', 'Deleting Account* skips ~Checking(), leaking Checking vector memory!', 'Compile error', 'Auto-fixed'], ans: 1, exp: 'Always include virtual destructor on polymorphic bases.' }
          ]
        },
        {
          id: 'cpp-project-capstone',
          title: 'Project 3 (Capstone): Generic Thread-Safe LRU Cache Engine',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 14,
          subtopics: ['O(1) std::list + unordered_map', 'Template LRUCache<K,V>', 'splice() zero-alloc promotion', 'Thread safety option'],
          shortSummary: 'Build a reusable templated O(1) LRU Cache using std::list::splice and std::unordered_map iterators.',
          whyImportant: 'Classic production system component and top senior C++ interview problem.',
          realWorldUse: 'In-memory database page caches, CDN metadata caches, and Redis-like stores.',
          explanation: [
            'Combining a doubly-linked `std::list<std::pair<K, V>>` (front = most recent, back = least recent) with `std::unordered_map<K, List::iterator>` achieves true O(1) `get()` and `put()`.',
            'Crucially, `list.splice(list.begin(), list, it)` promotes an accessed node to front in O(1) with ZERO heap allocations and ZERO iterator invalidation!'
          ],
          howItWorks: 'When capacity is full on new insert, pop_back() removes least-recently-used item and deletes its key from the map.',
          syntax: 'order_.splice(order_.begin(), order_, it->second); // O(1) zero-alloc move to front',
          keyRules: ['Use list::splice() rather than erase+push_front so map iterators stay valid with zero allocations!', 'Evict order_.back().first from map BEFORE order_.pop_back().', 'Guard capacity == 0 cleanly on put().'],
          commonMistakes: ['Calling pop_back() BEFORE reading back().first to erase from unordered_map!', 'Erasing and pushing node on get() instead of using list::splice (unnecessary heap free+malloc!).'],
          terminology: [
            { term: 'std::list::splice', definition: 'Relinks existing doubly-linked nodes internally in O(1) without heap allocation.' },
            { term: 'Eviction Policy (LRU)', definition: 'Discarding the entry untouched for the longest duration when cache hits capacity.' }
          ],
          code: '#include <iostream>\n#include <list>\n#include <unordered_map>\n#include <optional>\n\ntemplate <typename K, typename V>\nclass LRUCache {\n  size_t cap_;\n  std::list<std::pair<K, V>> list_;\n  std::unordered_map<K, typename std::list<std::pair<K, V>>::iterator> map_;\npublic:\n  explicit LRUCache(size_t cap) : cap_(cap) {}\n  std::optional<V> get(const K &k) {\n    auto it = map_.find(k);\n    if (it == map_.end()) return std::nullopt;\n    list_.splice(list_.begin(), list_, it->second);\n    return it->second->second;\n  }\n  void put(const K &k, V v) {\n    if (cap_ == 0) return;\n    if (auto it = map_.find(k); it != map_.end()) {\n      it->second->second = std::move(v);\n      list_.splice(list_.begin(), list_, it->second);\n      return;\n    }\n    if (list_.size() == cap_) {\n      map_.erase(list_.back().first);\n      list_.pop_back();\n    }\n    list_.emplace_front(k, std::move(v));\n    map_[k] = list_.begin();\n  }\n};\n\nint main() {\n  LRUCache<int, int> cache(2);\n  cache.put(1, 10); cache.put(2, 20);\n  cache.get(1);       // 1 becomes MRU; 2 becomes LRU\n  cache.put(3, 30);   // evicts key 2\n  std::cout << "k1=" << cache.get(1).value_or(-1) << " k2=" << cache.get(2).value_or(-1) << "\\n";\n  return 0;\n}',
          expectedOutput: 'k1=10 k2=-1',
          lineByLine: [
            { line: 'list_.splice(list_.begin(), list_, it->second);', explanation: 'Relinks MRU node to front in O(1) without touching heap.' },
            { line: 'map_.erase(list_.back().first); list_.pop_back();', explanation: 'Evicts LRU key from map before popping tail node.' }
          ],
          exercise: {
            title: 'Verify Cache Update Overwrites & Promotes',
            question: 'Using the LRUCache<int,int>(2) template: put(1,10), put(2,20), put(1,99) (overwrites & promotes 1!), put(3,30) (evicts 2), print k1 and k2 -> "99 -1".',
            requirements: ['Handle existing key update inside put() via splice + overwrite'],
            starterCode: '#include <iostream>\n#include <list>\n#include <unordered_map>\n#include <optional>\n\ntemplate <typename K, typename V>\nclass LRUCache {\n  size_t cap_;\n  std::list<std::pair<K, V>> list_;\n  std::unordered_map<K, typename std::list<std::pair<K, V>>::iterator> map_;\npublic:\n  explicit LRUCache(size_t cap) : cap_(cap) {}\n  std::optional<V> get(const K &k) {\n    auto it = map_.find(k);\n    if (it == map_.end()) return std::nullopt;\n    list_.splice(list_.begin(), list_, it->second);\n    return it->second->second;\n  }\n  void put(const K &k, V v) {\n    // Implement overwrite+promote, eviction, emplace_front\n  }\n};\nint main() {\n  LRUCache<int, int> c(2);\n  c.put(1, 10); c.put(2, 20); c.put(1, 99); c.put(3, 30);\n  std::cout << c.get(1).value_or(-1) << " " << c.get(2).value_or(-1) << "\\n";\n  return 0;\n}',
            hint: 'Check map_.find(k) first; update value and splice to front, else evict back when full.',
            testCases: [{ input: '(none)', expectedOutput: '99 -1' }],
            solutionCode: '#include <iostream>\n#include <list>\n#include <unordered_map>\n#include <optional>\n\ntemplate <typename K, typename V>\nclass LRUCache {\n  size_t cap_;\n  std::list<std::pair<K, V>> list_;\n  std::unordered_map<K, typename std::list<std::pair<K, V>>::iterator> map_;\npublic:\n  explicit LRUCache(size_t cap) : cap_(cap) {}\n  std::optional<V> get(const K &k) {\n    auto it = map_.find(k);\n    if (it == map_.end()) return std::nullopt;\n    list_.splice(list_.begin(), list_, it->second);\n    return it->second->second;\n  }\n  void put(const K &k, V v) {\n    if (cap_ == 0) return;\n    if (auto it = map_.find(k); it != map_.end()) {\n      it->second->second = std::move(v);\n      list_.splice(list_.begin(), list_, it->second);\n      return;\n    }\n    if (list_.size() == cap_) {\n      map_.erase(list_.back().first);\n      list_.pop_back();\n    }\n    list_.emplace_front(k, std::move(v));\n    map_[k] = list_.begin();\n  }\n};\nint main() {\n  LRUCache<int, int> c(2);\n  c.put(1, 10); c.put(2, 20); c.put(1, 99); c.put(3, 30);\n  std::cout << c.get(1).value_or(-1) << " " << c.get(2).value_or(-1) << "\\n";\n  return 0;\n}',
            solutionExplanation: 'put(1,99) updates value and splices 1 to front, leaving 2 as least recently used to be evicted by put(3,30).'
          },
          mcqs: [
            { q: 'Why does LRUCache use `std::list::splice` instead of `list.erase` + `list.push_front`?', opts: ['splice relinks node pointers in O(1) without heap allocation and keeps stored map iterators valid', 'push_front sorts list', 'Saves 1 loop', 'Required for templates'], ans: 0, exp: 'Zero allocation and preserved iterator validity make splice ideal for LRU.' },
            { q: 'Why store std::pair<K, V> inside std::list rather than just V?', opts: ['Eviction from list_.back() needs the key K to remove it from unordered_map!', 'Faster hash', 'Saves 8 bytes', 'STL forbids V'], ans: 0, exp: 'Popping back only gives O(1) key lookup if K lives inside the list node.' },
            { q: 'If multiple threads call cache.get() and cache.put(), why is a std::shared_mutex NOT enough for get()?', opts: ['get() mutates the doubly-linked list order via splice()—so even get() requires an exclusive lock (std::unique_lock / std::mutex)', 'get() only reads', 'Maps cannot lock', 'Lists are lock-free'], ans: 0, exp: 'LRU get() mutates list node pointers!' },
            { q: 'What bug occurs if you call `list_.pop_back();` BEFORE `map_.erase(list_.back().first);`?', opts: ['Reading destroyed back node (Use-After-Free crash!)', 'Evicts front instead', 'Double insert', 'Clears map'], ans: 0, exp: 'Always read/erase the key from map before popping the list node.' },
            { q: 'What is the time complexity of both get() and put() in this design?', opts: ['O(n)', 'O(log n)', 'O(1) average', 'O(cap)'], ans: 2, exp: 'Hash map lookup + list splice/emplace_front execute in constant time.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'cpp-proj-stats',
      title: 'STL Telemetry & Expense Analyzer CLI',
      difficulty: 'Beginner',
      overview: 'Build a clean value-oriented numeric analyzer computing sums, trimmed means, and min/max bounds with <algorithm> and <numeric>.',
      objectives: ['Use STL algorithms instead of raw loops', 'Guard empty container preconditions cleanly'],
      requiredConcepts: ['std::vector', 'std::minmax_element', 'std::accumulate', 'const& params'],
      steps: [
        'Define a Summary struct holding min, max, total, and count.',
        'Compute single-pass min/max with std::minmax_element.',
        'Format floating-point metrics cleanly with <iomanip>.'
      ],
      sourceCode: '#include <iostream>\n#include <vector>\n#include <algorithm>\n#include <numeric>\nint main(){ std::vector<double> v{12.5,45.0,22.5}; auto [mn,mx]=std::minmax_element(v.begin(),v.end()); std::cout<<std::accumulate(v.begin(),v.end(),0.0)<<" "<<*mn<<" "<<*mx<<"\\n"; return 0; }',
      expectedResult: '80 12.5 45',
      explanation: 'Showcases concise modern STL algorithms with zero manual pointer bugs.',
      extensions: ['Stream records directly from std::ifstream CSV files.', 'Filter out outliers above 2 standard deviations.'],
      languageLabel: 'C++'
    },
    {
      id: 'cpp-proj-bank',
      title: 'Bank Ledger System (OOP & Smart Pointers)',
      difficulty: 'Intermediate',
      overview: 'Build an extensible Checking/Savings Bank Ledger backed by std::unordered_map and std::unique_ptr polymorphism.',
      objectives: ['Design virtual hierarchies with virtual destructors', 'Prevent raw heap leaks via std::make_unique'],
      requiredConcepts: ['Inheritance', 'virtual/override', 'std::unique_ptr', 'unordered_map'],
      steps: [
        'Create abstract/virtual Account base with virtual ~Account() = default.',
        'Implement Checking with overdraft guard and Savings with rate interest.',
        'Store accounts in unordered_map<int, unique_ptr<Account>> and verify atomic transfers.'
      ],
      sourceCode: '#include <iostream>\n#include <memory>\nstruct Account { int bal; explicit Account(int b):bal(b){} virtual ~Account()=default; virtual bool withdraw(int a){ if(a<=0||a>bal) return false; bal-=a; return true; } };\nint main(){ auto a=std::make_unique<Account>(500); a->withdraw(120); std::cout<<a->bal<<"\\n"; return 0; }',
      expectedResult: '380',
      explanation: 'Demonstrates safe C++ polymorphic ownership without manual new/delete.',
      extensions: ['Serialize ledger state using JSON.', 'Add std::mutex protection for multi-threaded transfers.'],
      languageLabel: 'C++'
    },
    {
      id: 'cpp-proj-lru',
      title: 'Templated O(1) LRU Cache Engine',
      difficulty: 'Advanced',
      overview: 'Architect a production-grade generic LRUCache<K, V> using std::list::splice and hash-iterator indexing.',
      objectives: ['Achieve zero-allocation promotion on cache hits', 'Master generic template class headers'],
      requiredConcepts: ['Templates', 'std::list::splice', 'unordered_map', 'std::optional'],
      steps: [
        'Combine std::list<std::pair<K, V>> and unordered_map<K, iterator>.',
        'Use list_.splice(list_.begin(), list_, it->second) for O(1) hit promotion.',
        'Evict LRU tail key safely before popping back node.'
      ],
      sourceCode: '#include <iostream>\n#include <list>\n#include <unordered_map>\ntemplate<class K,class V> class LRU { size_t c; std::list<std::pair<K,V>> l; std::unordered_map<K,typename std::list<std::pair<K,V>>::iterator> m; public: LRU(size_t n):c(n){} void put(K k,V v){ if(m.count(k)){m[k]->second=v; l.splice(l.begin(),l,m[k]); return;} if(l.size()==c){m.erase(l.back().first); l.pop_back();} l.emplace_front(k,v); m[k]=l.begin(); } V top(){ return l.front().second; } };\nint main(){ LRU<int,int> cache(2); cache.put(1,10); cache.put(2,20); cache.put(3,30); std::cout<<cache.top()<<"\\n"; return 0; }',
      expectedResult: '30',
      explanation: 'Classic zero-allocation O(1) cache engine structure used across high-speed C++ services.',
      extensions: ['Wrap operations with std::mutex for concurrent reads/writes.', 'Add TTL expiration timestamps via std::chrono::steady_clock.'],
      languageLabel: 'C++'
    }
  ]
};
