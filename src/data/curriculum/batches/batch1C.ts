import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch1CCourse: FullCourseReplacement = {
  modules: buildRichCourseModules('C', 'simulated', [
    {
      id: 'c-m1-foundations',
      title: 'Module 1: Beginner Foundations',
      description: 'C compilation pipeline, syntax, variables, primitive types, casting, formatted I/O, and operators.',
      topics: [
        {
          id: 'c-intro-uses',
          title: 'Introduction to C & Real-World Systems',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Procedural paradigm', 'OS kernels & firmware', 'Portable assembly', 'C99/C11/C17 standards'],
          shortSummary: 'C is a compiled, procedural systems language giving direct control over CPU registers, memory addresses, and hardware.',
          whyImportant: 'Nearly every OS kernel (Linux, Windows NT, macOS XNU), database engine (SQLite, PostgreSQL), and runtime (CPython, Git) is written in C.',
          realWorldUse: 'Linux kernel drivers, embedded microcontrollers, Redis, Nginx, and high-frequency network stacks.',
          explanation: [
            'Created by Dennis Ritchie at Bell Labs in 1972, C strikes a balance between high-level structured control flow and low-level memory manipulation without hidden runtime garbage collection.',
            'Modern industrial codebases target ISO C11 or C17 (and newer C23) with strict compiler warnings enabled (-Wall -Wextra).'
          ],
          howItWorks: 'C source compiles directly into native machine instructions for the target CPU architecture, linking against libc (standard C library) for I/O and allocation.',
          syntax: '#include <stdio.h>\nint main(void) {\n  printf("Systems Ready\\n");\n  return 0;\n}',
          keyRules: ['C has no automatic garbage collector or hidden runtime VM.', 'Every C executable starts running at the main() function.', 'Returning 0 from main signals successful exit to the OS shell.'],
          commonMistakes: ['Assuming C initializes local stack variables automatically (they contain garbage until assigned).', 'Forgetting semicolons at statement ends.'],
          terminology: [
            { term: 'libc', definition: 'The standard C runtime library providing printf, malloc, and string helpers.' },
            { term: 'Zero-Cost Abstraction', definition: 'C compiles structs and loops directly to machine offsets without runtime dispatch.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int cores = 8;\n  printf("C Kernel Init: %d cores ready\\n", cores);\n  return 0;\n}',
          expectedOutput: 'C Kernel Init: 8 cores ready',
          lineByLine: [
            { line: '#include <stdio.h>', explanation: 'Includes declarations for printf and standard input/output streams.' },
            { line: 'int main(void) {', explanation: 'Entry function taking zero arguments and returning an OS exit status integer.' },
            { line: 'int cores = 8;', explanation: 'Allocates a 32-bit signed integer on the stack initialized to 8.' },
            { line: 'printf("C Kernel Init: %d cores ready\\n", cores);', explanation: 'Formats cores using %d and writes to stdout with a newline.' },
            { line: 'return 0;', explanation: 'Exits cleanly with status code 0.' }
          ],
          exercise: {
            title: 'System Boot Banner',
            question: 'Write a C main function that prints "C17 Build: OK" followed by a newline.',
            requirements: ['Include <stdio.h>', 'Use printf with trailing \\n', 'Return 0'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  // Print banner here\n  return 0;\n}',
            hint: 'Use printf("C17 Build: OK\\n"); inside main.',
            testCases: [
              { input: '(none)', expectedOutput: 'C17 Build: OK' }
            ],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  printf("C17 Build: OK\\n");\n  return 0;\n}',
            solutionExplanation: 'printf writes the exact literal followed by a newline, and return 0 exits cleanly.'
          },
          mcqs: [
            { q: 'Which function is the mandatory entry point of a hosted C executable?', opts: ['start()', 'main()', 'init()', 'program()'], ans: 1, exp: 'Every hosted C executable starts execution at main().' },
            { q: 'What does returning 0 from main() signify to the operating system?', opts: ['Runtime failure', 'Memory leak', 'Successful execution', 'Infinite loop'], ans: 2, exp: 'Exit code 0 indicates success across POSIX and Windows shells.' },
            { q: 'Why is C widely chosen for embedded firmware and kernels?', opts: ['Built-in garbage collection', 'Deterministic memory and zero VM overhead', 'Dynamic duck typing', 'Automatic HTML rendering'], ans: 1, exp: 'C compiles directly to machine code with predictable memory and latency.' },
            { q: 'Which header declares printf()?', opts: ['<stdlib.h>', '<string.h>', '<stdio.h>', '<math.h>'], ans: 2, exp: '<stdio.h> contains standard I/O declarations including printf and scanf.' },
            { q: 'What value does an uninitialized local int on the stack contain in C?', opts: ['Always 0', 'NULL', 'Indeterminate garbage bytes', 'Compile error if unreferenced'], ans: 2, exp: 'Automatic stack variables hold leftover stack bytes until explicitly initialized.' }
          ]
        },
        {
          id: 'c-hello',
          title: 'Program Structure, Compiler & Execution',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Preprocessing (.i)', 'Compilation (.s)', 'Assembly (.o)', 'Linking binaries'],
          shortSummary: 'Trace the 4 GCC stages (preprocess, compile, assemble, link) from main.c to an executable binary.',
          whyImportant: 'Understanding compiler vs linker errors immediately clarifies missing headers vs undefined external symbols.',
          realWorldUse: 'CMake, Makefiles, cross-compiling ARM64 firmware, and static vs shared library builds.',
          explanation: [
            'When you run gcc -Wall -Wextra -std=c17 main.c -o app, four distinct stages execute in order: preprocessor (#include/#define expansion), compiler (C to assembly), assembler (assembly to .o object bytes), and linker (resolving symbols against libc into an executable).',
            'If a prototype header is forgotten, the compiler warns; if an object file or -lm math library is omitted, the linker reports "undefined reference".'
          ],
          howItWorks: 'Preprocessor flags like -E stop after macro expansion, -S emits assembly, -c stops at object files, and final linking binds symbols into machine memory offsets.',
          syntax: 'gcc -Wall -Wextra -Werror -std=c17 main.c -o app && ./app',
          keyRules: ['Compile with -Wall -Wextra -std=c17 to catch subtle bugs early.', 'Header files provide declarations; .c files and libraries provide definitions for the linker.', 'Use return 0 at the end of int main(void).'],
          commonMistakes: ['Confusing compiler syntax errors with linker "undefined reference" errors.', 'Writing void main() instead of standard int main(void).'],
          terminology: [
            { term: 'Translation Unit', definition: 'A .c file after the preprocessor has expanded all #include headers and macros.' },
            { term: 'Linker', definition: 'Connects compiled .o object files and libraries into a runnable binary.' }
          ],
          code: '#include <stdio.h>\n\n#define APP_VER "1.0"\n\nint main(void) {\n  printf("Compiler Stage Verified v%s\\n", APP_VER);\n  return 0;\n}',
          expectedOutput: 'Compiler Stage Verified v1.0',
          lineByLine: [
            { line: '#include <stdio.h>', explanation: 'Pastes stdio declarations into the translation unit during preprocessing.' },
            { line: '#define APP_VER "1.0"', explanation: 'Textual macro replaced with "1.0" before compilation begins.' },
            { line: 'int main(void) {', explanation: 'Standard ISO C entry signature.' },
            { line: 'printf("Compiler Stage Verified v%s\\n", APP_VER);', explanation: 'Prints formatted string using %s placeholder.' },
            { line: 'return 0;', explanation: 'Returns clean exit code.' }
          ],
          exercise: {
            title: 'Macro-Backed Build Banner',
            question: 'Define a macro COMPILER_STD as "C17" and print "Standard: C17".',
            requirements: ['Use #define COMPILER_STD "C17"', 'Format with %s in printf'],
            starterCode: '#include <stdio.h>\n\n// Define macro COMPILER_STD\n\nint main(void) {\n  // Print Standard: C17\n  return 0;\n}',
            hint: '#define COMPILER_STD "C17" before main, then printf("Standard: %s\\n", COMPILER_STD);',
            testCases: [{ input: '(none)', expectedOutput: 'Standard: C17' }],
            solutionCode: '#include <stdio.h>\n\n#define COMPILER_STD "C17"\n\nint main(void) {\n  printf("Standard: %s\\n", COMPILER_STD);\n  return 0;\n}',
            solutionExplanation: 'The preprocessor expands COMPILER_STD to "C17" before gcc compiles the printf call.'
          },
          mcqs: [
            { q: 'Which GCC stage expands #include and #define directives?', opts: ['Linker', 'Assembler', 'Preprocessor', 'Optimizer'], ans: 2, exp: 'The C preprocessor (cpp) handles all # directives prior to compilation.' },
            { q: 'Which flag turns all standard warnings into errors in GCC?', opts: ['-O2', '-Wall -Werror', '-g', '-c'], ans: 1, exp: '-Wall enables warnings and -Werror stops the build when any warning appears.' },
            { q: 'Which error comes from the linker rather than the compiler?', opts: ['Missing semicolon', 'Undefined reference to symbol', 'Expected ) token', 'Incompatible pointer assignment'], ans: 1, exp: 'Missing function implementations surface during symbol resolution in the linker.' },
            { q: 'What file extension does gcc -c main.c produce?', opts: ['.s', '.i', '.o', '.exe'], ans: 2, exp: '-c stops before linking and emits a relocatable .o object file.' },
            { q: 'What is the portable ISO signature for main with no parameters?', opts: ['void main()', 'int main(void)', 'main()', 'static int main()'], ans: 1, exp: 'int main(void) explicitly declares zero parameters and an int return.' }
          ]
        },
        {
          id: 'c-syntax-comments',
          title: 'Syntax, Semicolons, Blocks & Comments',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 5,
          subtopics: ['Statement terminators', 'Lexical braces {}', '// vs /* */ comments', 'Tokens & identifiers'],
          shortSummary: 'Master C token rules, curly-brace lexical blocks, single-line // comments, and multi-line /* */ comments.',
          whyImportant: 'Knowing valid identifier naming, case sensitivity, and non-nesting block comments prevents subtle syntax traps.',
          realWorldUse: 'Clean API header documentation (Doxygen /** */) and readable system modules.',
          explanation: [
            'C is case-sensitive (count and Count are distinct) and free-form regarding whitespace outside string literals and preprocessor directives.',
            'Single-line comments (//) were standardized in C99; traditional /* ... */ block comments cannot be nested inside one another.'
          ],
          howItWorks: 'During lexical analysis, comments are replaced with a single space, while braces { } delimit compound statements and variable scopes.',
          syntax: '/* Multi-line block comment */\n// Single-line C99 comment\n{ int x = 10; }',
          keyRules: ['C /* ... */ comments do NOT nest—closing the first */ ends the comment.', 'Every expression statement must end with a semicolon (;).', 'Identifiers start with a letter or underscore, never a digit.'],
          commonMistakes: ['Nesting /* ... /* ... */ ... */ which leaves the outer */ dangling as a syntax error.', 'Putting a semicolon right after a block if (x > 0); which turns the body into a no-op.'],
          terminology: [
            { term: 'Compound Statement', definition: 'Zero or more statements grouped inside { } braces acting as a single block.' },
            { term: 'Reserved Keyword', definition: 'Tokens like return, while, struct, and const that cannot be variable names.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  /* Compute checksum */\n  int packet_id = 42; // C99 comment\n  {\n    int packet_id = 99;\n    printf("Inner=%d ", packet_id);\n  }\n  printf("Outer=%d\\n", packet_id);\n  return 0;\n}',
          expectedOutput: 'Inner=99 Outer=42',
          lineByLine: [
            { line: '/* Compute checksum */', explanation: 'Block comment stripped by the lexer.' },
            { line: 'int packet_id = 42; // C99 comment', explanation: 'Outer variable scoped to main.' },
            { line: '{ int packet_id = 99; ... }', explanation: 'Inner block shadows outer packet_id without overwriting it.' },
            { line: 'printf("Outer=%d\\n", packet_id);', explanation: 'After inner block ends, outer packet_id (42) remains intact.' }
          ],
          exercise: {
            title: 'Scoped Block Variables',
            question: 'Declare outer x = 5, shadow x = 15 inside { }, and print "15 5".',
            requirements: ['Declare int x = 5 outside', 'Shadow int x = 15 inside braces', 'Print both separated by space'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int x = 5;\n  // Add inner block\n  return 0;\n}',
            hint: 'Print inner %d inside the { } block, then outer %d after }.',
            testCases: [{ input: '(none)', expectedOutput: '15 5' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int x = 5;\n  {\n    int x = 15;\n    printf("%d ", x);\n  }\n  printf("%d\\n", x);\n  return 0;\n}',
            solutionExplanation: 'The inner variable x shadows the outer one only inside the braces.'
          },
          mcqs: [
            { q: 'Can standard C block comments /* ... */ be nested inside each other?', opts: ['Yes, in C17', 'No, the first */ closes the entire comment', 'Only inside functions', 'Only with -Wall'], ans: 1, exp: 'C does not support nested /* */ comments; use #if 0 ... #endif to disable blocks safely.' },
            { q: 'Which identifier is invalid in C?', opts: ['_buffer', 'item2', '2nd_item', 'total_bytes'], ans: 2, exp: 'C identifiers cannot start with a numeric digit.' },
            { q: 'In which C standard were // single-line comments officially added?', opts: ['C89', 'C99', 'K&R C', 'Only C++'], ans: 1, exp: 'ISO C99 standardized // line comments in C.' },
            { q: 'What happens if an inner block declares a variable with the same name as an outer block?', opts: ['Compile error', 'Shadowing: inner hides outer until }', 'Overwrites outer variable forever', 'Undefined behavior'], ans: 1, exp: 'Block scope allows shadowing; outer remains untouched once the block closes.' },
            { q: 'How are comments treated by the C preprocessor/lexer?', opts: ['Deleted completely with zero space', 'Replaced with a single space', 'Stored in binary strings', 'Executed at runtime'], ans: 1, exp: 'Translation phase 3 replaces each comment with one space character.' }
          ]
        },
        {
          id: 'c-variables-constants',
          title: 'Variables, Constants & Storage Classes',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['const variables', '#define vs enum constants', 'auto, static & extern', 'lvalues vs rvalues'],
          shortSummary: 'Declare mutable variables, read-only const bindings, compile-time #define/enum constants, and static persistence.',
          whyImportant: 'Understanding static vs local automatic duration is critical for thread safety, persistent counters, and multi-file builds.',
          realWorldUse: 'Configuration limits, hardware register masks, and private static module helpers.',
          explanation: [
            'A local variable without static lives on the stack frame and disappears when its function returns. Prefixing static keeps a single variable alive in static memory across function calls, initialized once.',
            'Prefer const (or enum for integer constants) when you want type-checking and debugger visibility, and #define for preprocessor flags.'
          ],
          howItWorks: 'Automatic variables sit on the stack (fast LIFO push/pop); static variables live in .bss/.data segments for the lifetime of the process.',
          syntax: 'const int MAX_RETRIES = 3;\nstatic int hits = 0;',
          keyRules: ['static local variables initialize once and keep values between calls.', 'const prevents accidental mutation through that identifier.', 'static on a file-scope function/variable makes it private to that .c file.'],
          commonMistakes: ['Trying to reassign a const variable later in code.', 'Assuming #define MAX 10; without dropping the semicolon—leading to double semicolons on expansion.'],
          terminology: [
            { term: 'Internal Linkage', definition: 'Making a top-level symbol visible only inside its own .c file using static.' },
            { term: 'Static Duration', definition: 'Memory allocated once at program load and retained until exit.' }
          ],
          code: '#include <stdio.h>\n\nint next_id(void) {\n  static int id = 100;\n  return ++id;\n}\n\nint main(void) {\n  const int limit = 2;\n  printf("%d %d (limit=%d)\\n", next_id(), next_id(), limit);\n  return 0;\n}',
          expectedOutput: '101 102 (limit=2)',
          lineByLine: [
            { line: 'static int id = 100;', explanation: 'Initialized once to 100 in static storage; retains value across calls.' },
            { line: 'return ++id;', explanation: 'Pre-increments id first (101, then 102) and returns it.' },
            { line: 'const int limit = 2;', explanation: 'Read-only constant variable in main.' },
            { line: 'printf("%d %d (limit=%d)\\n", ...);', explanation: 'Arguments evaluate and print 101 102 (limit=2).' }
          ],
          exercise: {
            title: 'Call Counter with static',
            question: 'Write a function ping() using static int count = 0 that increments and returns 1, 2, 3 across three calls, printing "1 2 3".',
            requirements: ['Use static int inside ping()', 'Call ping() three times inside main'],
            starterCode: '#include <stdio.h>\n\nint ping(void) {\n  // static counter\n  return 0;\n}\n\nint main(void) {\n  printf("%d %d %d\\n", ping(), ping(), ping());\n  return 0;\n}',
            hint: 'Declare static int count = 0; then return ++count; (Note argument eval order: call sequentially if strict left-to-right needed, or print in a loop!).',
            testCases: [{ input: '(none)', expectedOutput: '1 2 3' }],
            solutionCode: '#include <stdio.h>\n\nint ping(void) {\n  static int count = 0;\n  return ++count;\n}\n\nint main(void) {\n  int a = ping();\n  int b = ping();\n  int c = ping();\n  printf("%d %d %d\\n", a, b, c);\n  return 0;\n}',
            solutionExplanation: 'Storing results sequentially avoids unspecified function argument evaluation order in C and prints 1 2 3 reliably.'
          },
          mcqs: [
            { q: 'Where does a static local variable live in memory?', opts: ['Stack frame', 'Heap via malloc', 'Static data segment (.data/.bss)', 'CPU register only'], ans: 2, exp: 'static variables persist in static memory for the entire program lifetime.' },
            { q: 'What does const int x = 10; enforce?', opts: ['Compiler prevents assigning to x', 'x is stored in CPU cache only', 'x can never be passed to functions', 'x is global'], ans: 0, exp: 'const enforces read-only access through variable x.' },
            { q: 'Why do C developers wrap sequential calls in statements rather than passing ++x multiple times to one printf()?', opts: ['printf takes max 2 arguments', 'Function argument evaluation order is unspecified in C', '++ is invalid in arguments', 'Slower assembly'], ans: 1, exp: 'C does not guarantee left-to-right argument evaluation order within one function call.' },
            { q: 'What does static on a top-level function do?', opts: ['Makes it run faster automatically', 'Restricts visibility to that single .c file', 'Exports it to all .c files', 'Moves it onto the heap'], ans: 1, exp: 'File-scope static gives internal linkage, hiding helper functions from other files.' },
            { q: 'Which keyword declares an external global defined in another .c file?', opts: ['import', 'extern', 'public', 'shared'], ans: 1, exp: 'extern declares a symbol whose storage lives in another translation unit.' }
          ]
        },
        {
          id: 'c-vars-loops',
          title: 'Data Types, sizeof & Integer Limits',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['int, char, float, double', 'stdint.h (int32_t, uint64_t)', 'sizeof & size_t', 'Signed vs unsigned'],
          shortSummary: 'Choose portable integer sizes (<stdint.h>), floating-point types, characters, and inspect byte sizes with sizeof.',
          whyImportant: 'Platform integer sizes vary (16-bit/32-bit/64-bit); exact-width types prevent binary protocol and overflow bugs.',
          realWorldUse: 'Network packet headers (uint16_t port, uint32_t seq), audio DSP buffers, and file formats.',
          explanation: [
            'C provides char (1 byte), short, int, long, long long, float, and double. Exact sizes depend on the platform ABI (LP64 vs LLP64), so C99 introduced <stdint.h> with explicit widths like int32_t and uint8_t.',
            'sizeof yields size_t (printed portably with %zu in printf), measuring exact byte footprints at compile time.'
          ],
          howItWorks: 'sizeof evaluates type size statically (except VLAs), while unsigned arithmetic wraps modulo 2^N and signed integer overflow is undefined behavior.',
          syntax: '#include <stdint.h>\nuint32_t id = 1024U;\nsize_t bytes = sizeof(double);',
          keyRules: ['Use %zu with sizeof() outputs.', 'Include <stdint.h> for fixed-width network or binary integers.', 'Never rely on signed integer overflow wrapping; it is undefined behavior in C.'],
          commonMistakes: ['Printing size_t with %d instead of %zu.', 'Comparing signed int (< 0) directly with unsigned size_t (signed promotes to a huge unsigned number).'],
          terminology: [
            { term: 'size_t', definition: 'Unsigned integer type guaranteed large enough to hold the size of any memory object.' },
            { term: 'Undefined Behavior', definition: 'Code constructs where ISO C places no requirement on compiler output.' }
          ],
          code: '#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n  uint8_t byte_val = 255;\n  double pi = 3.14159;\n  printf("byte=%u double_size=%zu pi=%.2f\\n", byte_val, sizeof(pi), pi);\n  return 0;\n}',
          expectedOutput: 'byte=255 double_size=8 pi=3.14',
          lineByLine: [
            { line: '#include <stdint.h>', explanation: 'Imports portable fixed-width types like uint8_t and int64_t.' },
            { line: 'uint8_t byte_val = 255;', explanation: 'Unsigned 8-bit integer storing values 0..255.' },
            { line: 'double pi = 3.14159;', explanation: '64-bit IEEE-754 double-precision floating-point variable.' },
            { line: 'sizeof(pi)', explanation: 'Evaluates to 8 bytes (size_t) at compile time.' }
          ],
          exercise: {
            title: 'Fixed-Width & sizeof Inspector',
            question: 'Create an int32_t port = 8080 and char grade = \'A\', then print "8080 A 4".',
            requirements: ['Use int32_t from <stdint.h>', 'Print port, grade, and sizeof(port) using %d %c %zu'],
            starterCode: '#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n  // Declare port and grade\n  return 0;\n}',
            hint: 'printf("%d %c %zu\\n", port, grade, sizeof(port));',
            testCases: [{ input: '(none)', expectedOutput: '8080 A 4' }],
            solutionCode: '#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n  int32_t port = 8080;\n  char grade = \'A\';\n  printf("%d %c %zu\\n", port, grade, sizeof(port));\n  return 0;\n}',
            solutionExplanation: 'int32_t occupies exactly 4 bytes across all conforming platforms.'
          },
          mcqs: [
            { q: 'Which format specifier prints sizeof(...) portably in ISO C99+?', opts: ['%d', '%u', '%zu', '%s'], ans: 2, exp: '%zu matches the unsigned size_t type returned by sizeof.' },
            { q: 'What header defines uint8_t and int64_t?', opts: ['<stdio.h>', '<stdint.h>', '<limits.h>', '<float.h>'], ans: 1, exp: '<stdint.h> provides exact-width integer typedefs.' },
            { q: 'What happens if you assign 256 to an unsigned char (8-bit)?', opts: ['Compile crash', 'Wraps modulo 256 to 0', 'Promotes to int automatically', 'Sets to 255'], ans: 1, exp: 'Unsigned integers wrap cleanly modulo 2^width.' },
            { q: 'How many bytes is char guaranteed to be in C?', opts: ['Always 1 byte', '2 bytes on UTF-16', '4 bytes', 'Depends on OS'], ans: 0, exp: 'sizeof(char) is always 1 by ISO C definition.' },
            { q: 'Which type provides higher floating-point precision?', opts: ['float', 'double', 'short', 'uint16_t'], ans: 1, exp: 'double gives ~15–17 decimal digits vs ~6–7 for float.' }
          ]
        },
        {
          id: 'c-type-conversion',
          title: 'Type Conversion & Explicit Casting',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Implicit promotions', 'Integer vs float division', 'Explicit (type) casts', 'Truncation hazards'],
          shortSummary: 'Avoid integer division truncation bugs and control numeric widening/narrowing with explicit C casts.',
          whyImportant: '7 / 2 evaluates to 3 in C unless one operand is cast to double—one of the most common beginner bugs.',
          realWorldUse: 'Percentage calculations, fixed-point audio scaling, and safe void* pointer conversions.',
          explanation: [
            'When mixing narrower and wider arithmetic types, C applies Usual Arithmetic Conversions (e.g., int promotes to double when added to a double).',
            'Casting the dividend in integer division — (double)total / count — forces floating-point division before assignment.'
          ],
          howItWorks: 'The cast operator (double)expr converts only the expression value on the spot without mutating the source variable.',
          syntax: 'double ratio = (double)hits / total;',
          keyRules: ['Cast before dividing integers to preserve decimals: (double)a / b.', 'Narrowing double -> int truncates toward zero cleanly without rounding.', 'Never cast incompatible data pointers casually; watch strict aliasing rules.'],
          commonMistakes: ['Writing double r = (double)(7 / 2); which divides ints first (3) and casts 3.0 afterward.', 'Assigning large double to int without range checks.'],
          terminology: [
            { term: 'Integer Promotion', definition: 'Automatic widening of char and short to int inside arithmetic expressions.' },
            { term: 'Truncation', definition: 'Dropping fractional decimal digits when converting floating-point to integer.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int scored = 7, total = 2;\n  int trunc = scored / total;\n  double exact = (double)scored / total;\n  printf("trunc=%d exact=%.1f\\n", trunc, exact);\n  return 0;\n}',
          expectedOutput: 'trunc=3 exact=3.5',
          lineByLine: [
            { line: 'int trunc = scored / total;', explanation: 'Both operands are int, so C performs integer division -> 3.' },
            { line: 'double exact = (double)scored / total;', explanation: '(double) promotes scored to 7.0 first, widening division to 3.5.' },
            { line: 'printf("trunc=%d exact=%.1f\\n", trunc, exact);', explanation: '%.1f prints exact rounded to 1 decimal place.' }
          ],
          exercise: {
            title: 'Exact Percentage Calculator',
            question: 'Given int passed = 3, total = 4, compute percentage as double using casting and print "75.0%".',
            requirements: ['Cast passed to double before dividing by total', 'Multiply by 100.0', 'Format with %.1f%%'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int passed = 3, total = 4;\n  // Compute pct and print\n  return 0;\n}',
            hint: 'double pct = ((double)passed / total) * 100.0;',
            testCases: [{ input: '(none)', expectedOutput: '75.0%' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int passed = 3, total = 4;\n  double pct = ((double)passed / total) * 100.0;\n  printf("%.1f%%\\n", pct);\n  return 0;\n}',
            solutionExplanation: 'Casting passed to double prevents (3 / 4) from truncating to 0.'
          },
          mcqs: [
            { q: 'What does double x = (double)(9 / 2); assign to x?', opts: ['4.5', '4.0', '5.0', 'Compile error'], ans: 1, exp: '9 / 2 evaluates as integer division (4) before the outer cast runs.' },
            { q: 'What value does (int)3.99 produce in C?', opts: ['4', '3', '3.99', 'Undefined'], ans: 1, exp: 'Casting positive float/double to int truncates toward zero, dropping .99.' },
            { q: 'Which expression yields 2.5 accurately from int a = 5, b = 2?', opts: ['a / b', '(double)(a / b)', '(double)a / b', 'int(a) / b'], ans: 2, exp: 'Casting a before dividing promotes the division to double precision.' },
            { q: 'In arithmetic between char and int, what happens first?', opts: ['int narrows to char', 'char promotes to int', 'Compile error', 'Overflow'], ans: 1, exp: 'Small integer types undergo integer promotion to int.' },
            { q: 'Which printf sequence prints a literal percent sign %?', opts: ['\\%', '%%', '$%', '#%'], ans: 1, exp: 'In printf format strings, %% outputs a single % character.' }
          ]
        },
        {
          id: 'c-io-printf-scanf',
          title: 'Formatted Input & Output (printf, scanf, fgets)',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['printf specifiers', 'scanf & address-of &', 'fgets vs scanf %s', 'stdin buffering pitfalls'],
          shortSummary: 'Format output cleanly with printf and read user input safely without buffer overflows.',
          whyImportant: 'Unbounded scanf("%s") causes classic buffer overflows; fgets prevents memory corruption in CLI tools.',
          realWorldUse: 'CLI utilities, interactive configuration tools, and log file emitters.',
          explanation: [
            'printf writes formatted text to stdout using specifiers (%d, %f, %c, %s, %p).',
            'scanf requires memory addresses (&var) to write into variables, and stops %s at whitespace. For full lines or safe bounded string input, fgets(buf, sizeof(buf), stdin) is preferred.'
          ],
          howItWorks: 'stdio streams maintain internal buffers flushed on newline (stdout on TTY) or explicit fflush(stdout).',
          syntax: 'int age;\nscanf("%d", &age);\nchar line[64];\nfgets(line, sizeof(line), stdin);',
          keyRules: ['Always pass &var (pointer) to scanf for scalars—omitting & crashes.', 'Bound string input with fgets() or width limit like %31s.', 'Remember fgets() includes the trailing newline \\n if buffer space permits.'],
          commonMistakes: ['Writing scanf("%d", age) without &.', 'Using removed gets() which has no buffer size check.'],
          terminology: [
            { term: 'Format Specifier', definition: 'Token starting with % instructing printf/scanf how to interpret argument bytes.' },
            { term: 'stdin / stdout', definition: 'Standard input and output file streams automatically opened for every C process.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int id = 7;\n  double latency = 1.456;\n  printf("[%03d] latency=%.2fms\\n", id, latency);\n  return 0;\n}',
          expectedOutput: '[007] latency=1.46ms',
          lineByLine: [
            { line: 'int id = 7;', explanation: 'Numeric record ID.' },
            { line: 'double latency = 1.456;', explanation: 'Floating-point latency sample.' },
            { line: 'printf("[%03d] latency=%.2fms\\n", id, latency);', explanation: '%03d zero-pads 7 to 007; %.2f rounds 1.456 to 1.46.' }
          ],
          exercise: {
            title: 'Zero-Padded Invoice Line',
            question: 'Print invoice id = 12 zero-padded to 4 digits and price = 49.5 with 2 decimals: "INV-0012: $49.50".',
            requirements: ['Use %04d for id', 'Use %.2f for price'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int id = 12;\n  double price = 49.5;\n  // Print formatted invoice\n  return 0;\n}',
            hint: 'printf("INV-%04d: $%.2f\\n", id, price);',
            testCases: [{ input: '(none)', expectedOutput: 'INV-0012: $49.50' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int id = 12;\n  double price = 49.5;\n  printf("INV-%04d: $%.2f\\n", id, price);\n  return 0;\n}',
            solutionExplanation: '%04d pads integers with leading zeros to width 4, and %.2f formats 2 fractional digits.'
          },
          mcqs: [
            { q: 'Why must scanf("%d", &num) pass &num instead of num?', opts: ['Faster math', 'scanf needs the variable memory address to store input', 'Required only for floats', 'Prints the address'], ans: 1, exp: 'C passes arguments by value, so scanf needs a pointer (&num) to modify the caller variable.' },
            { q: 'Why was gets() removed from ISO C11?', opts: ['Too slow', 'No buffer length parameter—guarantees overflow risk', 'Did not support ASCII', 'Only worked on Windows'], ans: 1, exp: 'gets() cannot restrict characters read and enables stack buffer overflows; use fgets() instead.' },
            { q: 'What does %04d output for integer 23?', opts: ['  23', '0023', '23.0000', '0x23'], ans: 1, exp: '0 flag zero-pads up to minimum width 4.' },
            { q: 'Which format specifier prints a pointer address cleanly?', opts: ['%d', '%p', '%zu', '%c'], ans: 1, exp: '%p formats void* addresses in hexadecimal.' },
            { q: 'Which stream carries error diagnostics independently of piped output?', opts: ['stdin', 'stdout', 'stderr', 'stdlog'], ans: 2, exp: 'stderr is unbuffered by default and stays separate when stdout is redirected.' }
          ]
        },
        {
          id: 'c-operators',
          title: 'Operators, Precedence & Ternary',
          chapterTitle: 'Chapter 1: Foundations',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Arithmetic & modulo %', 'Relational & logical (&& || !)', 'Short-circuiting', 'Ternary ?: & compound += / ++'],
          shortSummary: 'Combine arithmetic, comparison, logical short-circuiting, increment, and ternary expressions safely.',
          whyImportant: 'Short-circuiting (ptr != NULL && *ptr > 0) guards against null-pointer dereferences across C.',
          realWorldUse: 'Bounds checks, ring-buffer modulo wraparound ((idx + 1) % CAP), and compact guard predicates.',
          explanation: [
            'Arithmetic operators (+ - * / %) combine with compound assignments (+= -= *= /= %=). Remember % works only on integers.',
            'Logical && and || stop evaluating right-hand operands as soon as the outcome is decided (short-circuit evaluation).'
          ],
          howItWorks: 'Relational expressions yield int 1 (true) or 0 (false). Ternary (cond ? a : b) evaluates only the chosen branch.',
          syntax: 'int next = (idx + 1) % cap;\nconst char* status = ok ? "PASS" : "FAIL";',
          keyRules: ['Modulo % works exclusively on integer operands.', '&& and || guarantee left-to-right short-circuit evaluation.', 'Use parentheses rather than guessing operator precedence when mixing bitwise and relational ops.'],
          commonMistakes: ['Writing if (x = 5) instead of if (x == 5) — assignment evaluates to 5 (truthy!).', 'Confusing & (bitwise AND) with && (logical AND).'],
          terminology: [
            { term: 'Short-Circuiting', definition: 'Skipping right-hand evaluation in && or || when left-hand already determines the boolean result.' },
            { term: 'Modulo (%)', definition: 'Integer remainder operator.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int a = 17, b = 5;\n  int rem = a % b;\n  int max = (a > b) ? a : b;\n  printf("rem=%d max=%d\\n", rem, max);\n  return 0;\n}',
          expectedOutput: 'rem=2 max=17',
          lineByLine: [
            { line: 'int rem = a % b;', explanation: '17 divided by 5 leaves remainder 2.' },
            { line: 'int max = (a > b) ? a : b;', explanation: 'Ternary picks 17 because 17 > 5.' },
            { line: 'printf("rem=%d max=%d\\n", rem, max);', explanation: 'Prints rem=2 max=17.' }
          ],
          exercise: {
            title: 'Ring-Buffer Wrap & Even Check',
            question: 'Given idx = 7 and cap = 8, compute wrapped = (idx + 1) % cap and use ternary to print "0 EVEN".',
            requirements: ['Use modulo % for wraparound', 'Use ?: ternary to emit "EVEN" or "ODD"'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int idx = 7, cap = 8;\n  // Compute wrapped and parity\n  return 0;\n}',
            hint: 'int wrapped = (idx + 1) % cap; const char *tag = (wrapped % 2 == 0) ? "EVEN" : "ODD";',
            testCases: [{ input: '(none)', expectedOutput: '0 EVEN' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int idx = 7, cap = 8;\n  int wrapped = (idx + 1) % cap;\n  const char *tag = (wrapped % 2 == 0) ? "EVEN" : "ODD";\n  printf("%d %s\\n", wrapped, tag);\n  return 0;\n}',
            solutionExplanation: '(7 + 1) % 8 equals 0, which has 0 remainder mod 2 so ternary selects "EVEN".'
          },
          mcqs: [
            { q: 'What value does relational expression (5 > 2) return in C?', opts: ['true boolean keyword only', 'int 1', 'char \'T\'', '0'], ans: 1, exp: 'C relational operators evaluate to integer 1 (true) or 0 (false).' },
            { q: 'Which operator cannot be applied to double values in C?', opts: ['+', '*', '%', '/'], ans: 2, exp: 'Modulo % accepts only integer types (use fmod() from <math.h> for floats).' },
            { q: 'In (ptr != NULL && ptr->active), what prevents a crash when ptr is NULL?', opts: ['Compiler warning', 'Short-circuiting stops at ptr != NULL (false)', 'Runtime try/catch', 'Null promotion'], ans: 1, exp: 'Because && short-circuits on false left operands, ptr->active never runs.' },
            { q: 'Which mistake causes if (flag = 0) to silently assign 0?', opts: ['Using == instead of =', 'Using single = assignment instead of == equality', 'Missing braces', 'Wrong type'], ans: 1, exp: '= assigns and evaluates to the assigned value.' },
            { q: 'What is the difference between ++x and x++ in int y = x++; when x=5?', opts: ['y=6, x=6', 'y=5, x=6', 'y=5, x=5', 'Undefined'], ans: 1, exp: 'Postfix x++ returns the original value (5) before incrementing x to 6.' }
          ]
        }
      ]
    },
    {
      id: 'c-m2-core',
      title: 'Module 2: Core Control Flow, Functions & Arrays',
      description: 'Strings, branching (if/switch), loops (for/while/do-while), functions, scope, and arrays.',
      topics: [
        {
          id: 'c-strings-macros',
          title: 'Null-Terminated Strings & Safe string.h Functions',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 7,
          subtopics: ['Null terminator \\0', 'strlen & strcmp', 'snprintf bounded formatting', 'Character arrays vs pointers'],
          shortSummary: 'C stores strings as char arrays ending in \\0; measure with strlen, compare with strcmp, and format safely with snprintf.',
          whyImportant: 'Forgetting room for the trailing \\0 causes buffer overruns; using == compares pointers rather than text.',
          realWorldUse: 'HTTP header parsing, config tokenizers, and embedded serial messages.',
          explanation: [
            'A C string is a contiguous char array ending with the NUL byte \'\\0\' (ASCII 0). A buffer storing "Hi" needs 3 bytes (\'H\', \'i\', \'\\0\').',
            'Never compare C strings with == (which compares memory addresses); always use strcmp(a, b) == 0. Prefer snprintf over unsafe sprintf/strcpy.'
          ],
          howItWorks: 'Functions like strlen scan bytes until hitting 0x00, returning length excluding the NUL byte.',
          syntax: 'char buf[16];\nsnprintf(buf, sizeof(buf), "Hi %s", name);\nif (strcmp(a, b) == 0) { /* equal */ }',
          keyRules: ['Always allocate capacity + 1 byte for the null terminator \\0.', 'Compare string contents with strcmp(a, b) == 0, never a == b.', 'Use snprintf(dst, sizeof(dst), ...) to prevent overflow.'],
          commonMistakes: ['Writing if (str1 == str2) expecting character comparison.', 'Using strcpy without checking target buffer size.'],
          terminology: [
            { term: 'NUL Terminator (\\0)', definition: 'Zero byte marking the end of a C character string.' },
            { term: 'snprintf', definition: 'Bounded formatter guaranteeing NUL termination when size > 0.' }
          ],
          code: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n  char msg[24];\n  snprintf(msg, sizeof(msg), "Lang-%s", "C17");\n  printf("%s (len=%zu match=%d)\\n", msg, strlen(msg), strcmp(msg, "Lang-C17") == 0);\n  return 0;\n}',
          expectedOutput: 'Lang-C17 (len=8 match=1)',
          lineByLine: [
            { line: 'char msg[24];', explanation: 'Allocates 24 bytes on stack.' },
            { line: 'snprintf(msg, sizeof(msg), "Lang-%s", "C17");', explanation: 'Formats safely up to 23 chars plus trailing \\0.' },
            { line: 'strlen(msg)', explanation: 'Returns 8 characters before \\0.' },
            { line: 'strcmp(msg, "Lang-C17") == 0', explanation: 'Returns 0 when strings match, so == 0 yields 1.' }
          ],
          exercise: {
            title: 'Safe String Concatenate & Check',
            question: 'Format "User:Ada" into char out[16] using snprintf and print "User:Ada 8".',
            requirements: ['Use snprintf with sizeof(out)', 'Print out and strlen(out)'],
            starterCode: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n  char out[16];\n  // Format and print\n  return 0;\n}',
            hint: 'snprintf(out, sizeof(out), "User:%s", "Ada"); printf("%s %zu\\n", out, strlen(out));',
            testCases: [{ input: '(none)', expectedOutput: 'User:Ada 8' }],
            solutionCode: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n  char out[16];\n  snprintf(out, sizeof(out), "User:%s", "Ada");\n  printf("%s %zu\\n", out, strlen(out));\n  return 0;\n}',
            solutionExplanation: 'snprintf writes User:Ada cleanly and strlen counts all 8 visible bytes.'
          },
          mcqs: [
            { q: 'How many bytes does char s[] = "ABC"; allocate in memory?', opts: ['3', '4', '2', '8'], ans: 1, exp: '"ABC" takes 3 character bytes plus 1 trailing \\0 byte.' },
            { q: 'What does strcmp("abc", "abc") return?', opts: ['1', '-1', '0', 'true'], ans: 2, exp: 'strcmp returns 0 when two strings are identical.' },
            { q: 'Why does str1 == str2 fail for comparing two char[] buffers?', opts: ['Syntax error', 'Compares pointer addresses instead of characters', 'Only compares length', 'Crashes at runtime'], ans: 1, exp: 'Arrays decay to pointers, so == compares memory addresses.' },
            { q: 'Which function safely prevents writing past destination buffer bounds?', opts: ['gets()', 'strcpy()', 'snprintf()', 'strcat()'], ans: 2, exp: 'snprintf accepts destination buffer size and guarantees null termination.' },
            { q: 'Does strlen("Hello") include the trailing \\0?', opts: ['Yes, returns 6', 'No, returns 5', 'Depends on OS', 'Includes whitespace only'], ans: 1, exp: 'strlen counts characters up to (but excluding) \\0.' }
          ]
        },
        {
          id: 'c-if-else',
          title: 'Conditional Statements (if, else if, else)',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Truthy/falsy integers', 'else-if ladders', 'Guard clauses', 'Dangling else'],
          shortSummary: 'Control execution paths cleanly using if, else if, else, and early-return guard clauses.',
          whyImportant: 'Readable branching prevents nested arrow-code and guards edge inputs cleanly.',
          realWorldUse: 'Error validation, HTTP status branching, and threshold triggers.',
          explanation: [
            'In C, zero (0 or NULL) is falsy and any non-zero value is truthy. <stdbool.h> provides true/false/bool cleanly since C99.',
            'Always wrap multi-statement or single-line blocks in { } braces so future edits never cause Apple-goto-fail style indentation bugs.'
          ],
          howItWorks: 'The first condition evaluating non-zero executes its block and skips all remaining else if / else branches.',
          syntax: 'if (score >= 90) {\n  grade = \'A\';\n} else if (score >= 75) {\n  grade = \'B\';\n} else {\n  grade = \'C\';\n}',
          keyRules: ['Always use { } braces even for one-line if bodies.', 'Include <stdbool.h> when declaring bool variables.', 'Remember dangling-else binds to the nearest enclosing if unless braced.'],
          commonMistakes: ['Trailing semicolon if (x > 5); before the block.', 'Comparing floating-point equality (==) directly instead of fabs(a - b) < eps.'],
          terminology: [
            { term: 'Guard Clause', definition: 'An early if-return check at the top of a function rejecting invalid inputs right away.' },
            { term: 'bool (<stdbool.h>)', definition: 'C99 boolean macro expanding to _Bool storing 0 or 1.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int temp = 38;\n  if (temp >= 40) {\n    printf("CRITICAL\\n");\n  } else if (temp >= 30) {\n    printf("WARM\\n");\n  } else {\n    printf("NORMAL\\n");\n  }\n  return 0;\n}',
          expectedOutput: 'WARM',
          lineByLine: [
            { line: 'int temp = 38;', explanation: 'Assigns temperature reading.' },
            { line: 'if (temp >= 40)', explanation: '38 >= 40 is false (0), so first branch is skipped.' },
            { line: 'else if (temp >= 30)', explanation: '38 >= 30 is true (1), so prints WARM and skips else.' }
          ],
          exercise: {
            title: 'Tier Classifier',
            question: 'Given score = 82, print "A" (>=90), "B" (>=80), or "C" otherwise.',
            requirements: ['Use if / else if / else with braces'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int score = 82;\n  // Classify score\n  return 0;\n}',
            hint: 'Check >= 90 first, then >= 80.',
            testCases: [{ input: '(none)', expectedOutput: 'B' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int score = 82;\n  if (score >= 90) {\n    printf("A\\n");\n  } else if (score >= 80) {\n    printf("B\\n");\n  } else {\n    printf("C\\n");\n  }\n  return 0;\n}',
            solutionExplanation: '82 fails >=90 and matches >=80, printing B.'
          },
          mcqs: [
            { q: 'Which value is treated as false in a C if() condition?', opts: ['-1', '0', '1', 'Any negative integer'], ans: 1, exp: 'Only 0 (or 0.0 / NULL) is falsy; negative numbers are truthy!' },
            { q: 'Which header provides bool, true, and false in modern C?', opts: ['<stdio.h>', '<stdint.h>', '<stdbool.h>', '<ctype.h>'], ans: 2, exp: 'ISO C99 added <stdbool.h>.' },
            { q: 'What happens if you accidentally type if (x == 5); { printf("hi"); }?', opts: ['Compile error', '"hi" ALWAYS prints regardless of x', 'Nothing ever prints', 'Infinite loop'], ans: 1, exp: 'The semicolon ends an empty if body, turning { printf("hi"); } into an unconditional block.' },
            { q: 'In an if / else if / else chain, how many branches can run per pass?', opts: ['All matching ones', 'At most one', 'Always two', 'None'], ans: 1, exp: 'Execution stops evaluating after the first matching branch.' },
            { q: 'Why do C style guides mandate braces on single-line if statements?', opts: ['Required by compiler', 'Prevents silent logic bugs when adding a second line later', 'Saves RAM', 'Increases execution speed'], ans: 1, exp: 'Braces prevent dangling statements outside conditional scope.' }
          ]
        },
        {
          id: 'c-switch-case',
          title: 'Multi-Way Branching with switch & enum',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['switch integer/enum expression', 'break fall-through', 'default case', 'Enumerations'],
          shortSummary: 'Dispatch clean integer or enum states using switch-case while avoiding unintended fall-through bugs.',
          whyImportant: 'Compilers optimize switch statements over dense values into O(1) jump tables for state machines.',
          realWorldUse: 'Protocol packet handlers, lexer tokenizers, and embedded finite state machines.',
          explanation: [
            'switch evaluates an integral or enum expression once and jumps directly to the matching case label.',
            'Execution falls through into the next case unless stopped by break or return—always include a default branch.'
          ],
          howItWorks: 'Compiles dense case values into a jump table lookup.',
          syntax: 'enum Role { ADMIN = 1, USER = 2 };\nswitch (role) {\n  case ADMIN: puts("Full"); break;\n  default: puts("Limited"); break;\n}',
          keyRules: ['switch expressions must be integer, char, or enum (never strings or floats).', 'End every non-empty case with break or an intentional /* fallthrough */ comment.', 'Always provide a default branch for unexpected states.'],
          commonMistakes: ['Trying to switch on a char* string in C.', 'Forgetting break and accidentally running the next case block.'],
          terminology: [
            { term: 'Fall-Through', definition: 'Control flowing straight into the subsequent case label when break is omitted.' },
            { term: 'enum', definition: 'Named integer constants improving switch readability.' }
          ],
          code: '#include <stdio.h>\n\nenum Op { ADD = 1, SUB = 2 };\n\nint main(void) {\n  int op = ADD, x = 10, y = 3;\n  switch (op) {\n    case ADD: printf("Result=%d\\n", x + y); break;\n    case SUB: printf("Result=%d\\n", x - y); break;\n    default: printf("Unknown\\n"); break;\n  }\n  return 0;\n}',
          expectedOutput: 'Result=13',
          lineByLine: [
            { line: 'enum Op { ADD = 1, SUB = 2 };', explanation: 'Defines symbolic integer constants ADD=1 and SUB=2.' },
            { line: 'switch (op)', explanation: 'Branches directly on integer value 1.' },
            { line: 'case ADD: ... break;', explanation: 'Prints Result=13 and exits switch immediately.' }
          ],
          exercise: {
            title: 'HTTP Status Dispatcher',
            question: 'Use switch on int code = 404 to print "OK" (200), "NOT_FOUND" (404), or "ERROR" (default).',
            requirements: ['Use switch-case with break', 'Include default branch'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int code = 404;\n  // Switch on code\n  return 0;\n}',
            hint: 'case 404: printf("NOT_FOUND\\n"); break;',
            testCases: [{ input: '(none)', expectedOutput: 'NOT_FOUND' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int code = 404;\n  switch (code) {\n    case 200: printf("OK\\n"); break;\n    case 404: printf("NOT_FOUND\\n"); break;\n    default: printf("ERROR\\n"); break;\n  }\n  return 0;\n}',
            solutionExplanation: 'Matching case 404 executes and breaks cleanly before default.'
          },
          mcqs: [
            { q: 'Which types are allowed inside switch(expr) in C?', opts: ['float and double', 'char* strings', 'Integer types, char, and enum', 'Structs'], ans: 2, exp: 'C requires switch expressions to be integral types.' },
            { q: 'What happens when break is omitted at the end of a case?', opts: ['Compile error', 'Exits main', 'Execution falls through into the next case', 'Jumps to default'], ans: 2, exp: 'Control continues into subsequent statements until break or switch end.' },
            { q: 'Can two cases share the same handler block in C?', opts: ['No', 'Yes, stack case \'a\': case \'A\': together', 'Only in C++', 'Only with goto'], ans: 1, exp: 'Empty case labels stack cleanly onto one shared body.' },
            { q: 'Which value does enum Color { RED, GREEN, BLUE }; assign to BLUE?', opts: ['3', '2', '1', '0'], ans: 1, exp: 'Enums auto-increment starting at 0 unless overridden: RED=0, GREEN=1, BLUE=2.' },
            { q: 'Can you declare a variable immediately as the very first line after case 1: without { } braces in C17?', opts: ['Always fine', 'No—declarations directly after a label before C23 need { } block wrapping', 'Only static', 'Only pointers'], ans: 1, exp: 'In pre-C23 C, labels must precede a statement; wrap case bodies with { } if declaring variables.' }
          ]
        },
        {
          id: 'c-for-loops',
          title: 'for Loops & Counting Patterns',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['init; cond; step header', 'Nested loops', 'Accumulators & factorials', 'Off-by-one safety'],
          shortSummary: 'Execute deterministic count-controlled loops using C for headers and nested pattern grids.',
          whyImportant: 'for loops power array scans, matrix math, and iterative numerical algorithms.',
          realWorldUse: 'Array processing, checksum accumulation, and matrix multiplication.',
          explanation: [
            'The C for header has three clauses: initialization (runs once), condition (checked before every iteration), and post-step (runs after every iteration body).',
            'Since C99 you can declare the loop counter directly inside the header: for (int i = 0; i < n; i++).'
          ],
          howItWorks: 'Condition runs before body execution; if initially false, the body runs zero times.',
          syntax: 'for (int i = 0; i < n; i++) {\n  sum += i;\n}',
          keyRules: ['Use < length (0 to n-1) for 0-based arrays to avoid out-of-bounds reads.', 'Check loop boundaries carefully for off-by-one (< vs <=).', 'Keep loop invariants outside the loop body.'],
          commonMistakes: ['Trailing semicolon after for(int i=0; i<5; i++); running an empty loop.', 'Floating-point loop counters accumulating rounding error.'],
          terminology: [
            { term: 'Off-by-One Error', definition: 'Iterating one time too many or too few (often confusing < with <=).' },
            { term: 'Accumulator', definition: 'Variable initialized outside a loop that aggregates sums or products across iterations.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int sum = 0;\n  for (int i = 1; i <= 5; i++) {\n    sum += i;\n  }\n  printf("Sum1to5=%d\\n", sum);\n  return 0;\n}',
          expectedOutput: 'Sum1to5=15',
          lineByLine: [
            { line: 'int sum = 0;', explanation: 'Accumulator initialized to 0 before looping.' },
            { line: 'for (int i = 1; i <= 5; i++)', explanation: 'Iterates i through 1, 2, 3, 4, 5 inclusive.' },
            { line: 'sum += i;', explanation: 'Accumulates 1+2+3+4+5 = 15.' }
          ],
          exercise: {
            title: 'Factorial Calculator (for Loop)',
            question: 'Compute factorial of n = 5 (5!) using a for loop and print "120".',
            requirements: ['Initialize long res = 1', 'Multiply by i from 2 to 5'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int n = 5;\n  // Compute factorial\n  return 0;\n}',
            hint: 'long res = 1; for (int i = 2; i <= n; i++) res *= i;',
            testCases: [{ input: '(none)', expectedOutput: '120' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int n = 5;\n  long res = 1;\n  for (int i = 2; i <= n; i++) {\n    res *= i;\n  }\n  printf("%ld\\n", res);\n  return 0;\n}',
            solutionExplanation: 'Multiplying 1 * 2 * 3 * 4 * 5 outputs 120.'
          },
          mcqs: [
            { q: 'How many times does for (int i = 0; i < 4; i++) execute its body?', opts: ['3', '4', '5', '0'], ans: 1, exp: 'i runs for 0, 1, 2, and 3 (4 iterations).' },
            { q: 'When is the post-step clause (i++) executed in a for loop?', opts: ['Before the first iteration', 'At the end of each loop iteration', 'Only if break runs', 'Before checking condition'], ans: 1, exp: 'Each pass runs body -> post-step -> next condition check.' },
            { q: 'Which standard introduced for (int i = 0; ...) loop-scoped declarations?', opts: ['C89', 'C99', 'C78', 'C23 only'], ans: 1, exp: 'C99 allowed variable declarations in for initializers.' },
            { q: 'What happens if the condition in for(int i=10; i<5; i++) starts false?', opts: ['Runs once', 'Runs zero times', 'Infinite loop', 'Compile error'], ans: 1, exp: 'for is entry-controlled; false initial conditions skip the body.' },
            { q: 'What is the time complexity of two nested loops each running 0..n-1?', opts: ['O(n)', 'O(n log n)', 'O(n^2)', 'O(1)'], ans: 2, exp: 'n outer passes times n inner passes equals n^2 iterations.' }
          ]
        },
        {
          id: 'c-while-loops',
          title: 'while, do-while, break & continue',
          chapterTitle: 'Chapter 2: Strings & Branching',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Entry-controlled while', 'Exit-controlled do-while', 'break exit', 'continue skip'],
          shortSummary: 'Use condition-driven while and at-least-once do-while loops along with break and continue control.',
          whyImportant: 'Input retry menus, EOF stream reading, and digit-stripping math naturally fit while and do-while loops.',
          realWorldUse: 'Reading sockets until EOF, retrying failed connections, and menu REPL loops.',
          explanation: [
            'while tests the condition before entering; do-while executes its body once before evaluating the condition at the bottom (note the trailing semicolon after while(cond);).',
            'break exits the nearest enclosing loop immediately; continue jumps to the next condition re-evaluation.'
          ],
          howItWorks: 'Both compile down to conditional branch instructions jumping backward.',
          syntax: 'while (n > 0) {\n  digits += n % 10;\n  n /= 10;\n}',
          keyRules: ['Always terminate do { ... } while (cond); with a semicolon.', 'Ensure loop state advances on every path to avoid infinite loops—even when using continue.', 'break exits only the innermost enclosing loop.'],
          commonMistakes: ['Putting continue in a while loop BEFORE incrementing the counter, creating an infinite loop.', 'Forgetting the semicolon at the end of do { ... } while(cond);.'],
          terminology: [
            { term: 'Sentinel Loop', definition: 'A while loop running until a special sentinel value (like -1 or EOF) arrives.' },
            { term: 'do-while Loop', definition: 'Exit-controlled loop guaranteed to run at least once.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int n = 4096, count = 0;\n  do {\n    count++;\n    n /= 10;\n  } while (n > 0);\n  printf("Digits=%d\\n", count);\n  return 0;\n}',
          expectedOutput: 'Digits=4',
          lineByLine: [
            { line: 'do {', explanation: 'Enters body at least once (crucial when n == 0 has 1 digit!).' },
            { line: 'count++; n /= 10;', explanation: 'Strips trailing base-10 digit on each pass.' },
            { line: '} while (n > 0);', explanation: 'Loops until n reaches 0.' }
          ],
          exercise: {
            title: 'Reverse Integer Digits',
            question: 'Reverse num = 1234 using a while loop and print "4321".',
            requirements: ['Use while (num > 0)', 'Accumulate rev = rev * 10 + (num % 10)'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int num = 1234, rev = 0;\n  // Reverse using while\n  return 0;\n}',
            hint: 'Extract last digit with num % 10, shift rev with * 10, divide num /= 10.',
            testCases: [{ input: '(none)', expectedOutput: '4321' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int num = 1234, rev = 0;\n  while (num > 0) {\n    rev = rev * 10 + (num % 10);\n    num /= 10;\n  }\n  printf("%d\\n", rev);\n  return 0;\n}',
            solutionExplanation: 'Successively strips 4, 3, 2, 1 from num and shifts them into rev.'
          },
          mcqs: [
            { q: 'How many times does a do-while loop execute if its condition starts false?', opts: ['0 times', '1 time', 'Infinite times', 'Compile error'], ans: 1, exp: 'do-while evaluates its condition after running the body once.' },
            { q: 'What is required right after } while (cond) in a do-while statement?', opts: ['Nothing', 'A colon :', 'A semicolon ;', 'A return'], ans: 2, exp: 'do { ... } while (cond); requires a trailing semicolon.' },
            { q: 'What does continue do inside a loop?', opts: ['Exits the whole program', 'Terminates the loop forever', 'Skips remainder of current iteration and jumps to next pass', 'Restarts main()'], ans: 2, exp: 'continue advances directly to the next loop condition check/update.' },
            { q: 'What does break do inside an inner nested loop?', opts: ['Breaks out of BOTH inner and outer loops', 'Exits ONLY the inner loop', 'Exits main()', 'Skips one line'], ans: 1, exp: 'break leaves only the single innermost enclosing loop or switch.' },
            { q: 'Why is while ((c = getchar()) != EOF) preferred in C char streams?', opts: ['c must be int because EOF is typically -1', 'getchar returns float', 'EOF is string', 'Faster CPU clock'], ans: 0, exp: 'Assigning getchar() to int prevents confusing 255 byte with EOF (-1).' }
          ]
        },
        {
          id: 'c-functions',
          title: 'Functions, Prototypes & Modular Calls',
          chapterTitle: 'Chapter 3: Functions & Arrays',
          difficulty: 'Beginner',
          estimatedMinutes: 6,
          subtopics: ['Function prototypes', 'Return types & void', 'Modular decomposition', 'Call stack frames'],
          shortSummary: 'Break complex C logic into reusable functions with clear declarations (prototypes) and definitions.',
          whyImportant: 'Functions enable header-based API separation and eliminate duplicated logic.',
          realWorldUse: 'Breaking driver init, packet validation, and CRC checksums into separate testable units.',
          explanation: [
            'In C, a function must be declared (prototyped) before any code calls it. Header files hold prototypes so multiple .c files can share them.',
            'Functions returning nothing use return type void; empty parameter lists in modern C should write (void).'
          ],
          howItWorks: 'Calling a function pushes a stack frame holding return address, parameters, and local variables, popping it on return.',
          syntax: 'int square(int x); // Prototype\nint square(int x) { return x * x; }',
          keyRules: ['Declare prototypes above main or in .h headers.', 'Prefer small single-purpose functions.', 'Match prototype parameter/return types identically with the definition.'],
          commonMistakes: ['Calling an undeclared function after main without a prototype above.', 'Returning pointer to a local stack array from a function (dangling pointer!).'],
          terminology: [
            { term: 'Function Prototype', definition: 'Forward declaration telling the compiler a function name, parameter types, and return type.' },
            { term: 'Stack Frame', definition: 'Per-call activation record holding arguments, saved registers, and local variables.' }
          ],
          code: '#include <stdio.h>\n\nint gcd(int a, int b);\n\nint main(void) {\n  printf("GCD(48,18)=%d\\n", gcd(48, 18));\n  return 0;\n}\n\nint gcd(int a, int b) {\n  while (b != 0) {\n    int r = a % b;\n    a = b;\n    b = r;\n  }\n  return a;\n}',
          expectedOutput: 'GCD(48,18)=6',
          lineByLine: [
            { line: 'int gcd(int a, int b);', explanation: 'Prototype declares gcd before main calls it.' },
            { line: 'while (b != 0)', explanation: 'Euclidean algorithm iteratively replaces (a, b) with (b, a % b).' },
            { line: 'return a;', explanation: 'Returns greatest common divisor once remainder hits 0.' }
          ],
          exercise: {
            title: 'Prime Checker Function',
            question: 'Write int is_prime(int n) returning 1 if n is prime else 0, and print results for 7 and 9: "1 0".',
            requirements: ['Use a separate int is_prime(int n) function', 'Handle n < 2 correctly'],
            starterCode: '#include <stdio.h>\n\nint is_prime(int n) {\n  // Check primality\n  return 0;\n}\n\nint main(void) {\n  printf("%d %d\\n", is_prime(7), is_prime(9));\n  return 0;\n}',
            hint: 'Return 0 for n < 2; loop i * i <= n and return 0 if n % i == 0.',
            testCases: [{ input: '(none)', expectedOutput: '1 0' }],
            solutionCode: '#include <stdio.h>\n\nint is_prime(int n) {\n  if (n < 2) return 0;\n  for (int i = 2; i * i <= n; i++) {\n    if (n % i == 0) return 0;\n  }\n  return 1;\n}\n\nint main(void) {\n  printf("%d %d\\n", is_prime(7), is_prime(9));\n  return 0;\n}',
            solutionExplanation: 'Testing divisors up to sqrt(n) returns 1 for 7 and 0 for 9.'
          },
          mcqs: [
            { q: 'Why are function prototypes placed at the top of a file or in .h headers?', opts: ['So C compiles top-to-bottom knowing parameter types before calls', 'Required for linker optimization', 'To run functions concurrently', 'To allocate heap memory'], ans: 0, exp: 'Single-pass C compilers validate calls against prior prototypes.' },
            { q: 'What is the difference between int f() and int f(void) in ISO C17?', opts: ['Identical meaning', 'int f() takes unspecified args; int f(void) takes strictly zero args', 'int f(void) returns void', 'Compile error'], ans: 1, exp: 'In pre-C23 C, () means unspecified parameters whereas (void) explicitly requires zero arguments.' },
            { q: 'What happens if a function declared int returns nothing (falls off the closing brace)?', opts: ['Returns 0 automatically', 'Undefined behavior if caller uses the value', 'Returns NULL', 'Syntax error'], ans: 1, exp: 'Only main() has an implicit return 0 rule; all other non-void functions must return a value.' },
            { q: 'Where are function local non-static variables allocated?', opts: ['Static data', 'Heap', 'Call stack frame', 'Disk'], ans: 2, exp: 'Local variables reside on the function call stack.' },
            { q: 'Can C functions be nested inside other C functions in standard ISO C?', opts: ['Yes in all C standards', 'No, ISO C does not permit nested functions', 'Only void functions', 'Only static functions'], ans: 1, exp: 'Standard ISO C prohibits nested function definitions (unlike Pascal or GCC extensions).' }
          ]
        },
        {
          id: 'c-scope-params',
          title: 'Pass-by-Value, Scope & Lifetimes',
          chapterTitle: 'Chapter 3: Functions & Arrays',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['Pass-by-value copies', 'Simulating pass-by-reference with pointers', 'Block vs file scope', 'Lifetime rules'],
          shortSummary: 'C always passes arguments by value; pass pointers when a function must mutate caller variables.',
          whyImportant: 'Knowing why swap(a, b) fails without pointers unlocks C pointer parameters and out-parameters.',
          realWorldUse: 'swap routines, multiple return values (status code + *out_result), and stateful APIs.',
          explanation: [
            'Every argument in C is copied into the callee parameter (pass-by-value). Mutating x inside void bump(int x) changes only the local copy.',
            'To modify the caller variable—or avoid copying large structs—pass its address (&var) into a pointer parameter (int *p).'
          ],
          howItWorks: 'The pointer value (an address copy) lets *p read/write the caller variable directly.',
          syntax: 'void swap(int *a, int *b) {\n  int tmp = *a; *a = *b; *b = tmp;\n}',
          keyRules: ['C passes EVERYTHING by value—even pointers (copy of address).', 'Pass const T* when sharing large structs read-only.', 'Never return the address of a local non-static stack variable.'],
          commonMistakes: ['Writing void swap(int a, int b) and wondering why caller variables stay unchanged.', 'Returning &local from a function.'],
          terminology: [
            { term: 'Pass-by-Value', definition: 'Passing a copy of the argument value into the callee parameter.' },
            { term: 'Out Parameter', definition: 'Pointer parameter written by the callee to deliver results back to the caller.' }
          ],
          code: '#include <stdio.h>\n\nvoid swap_ints(int *a, int *b) {\n  int t = *a;\n  *a = *b;\n  *b = t;\n}\n\nint main(void) {\n  int x = 10, y = 25;\n  swap_ints(&x, &y);\n  printf("x=%d y=%d\\n", x, y);\n  return 0;\n}',
          expectedOutput: 'x=25 y=10',
          lineByLine: [
            { line: 'void swap_ints(int *a, int *b)', explanation: 'Takes addresses of two caller ints.' },
            { line: 'int t = *a; *a = *b; *b = t;', explanation: 'Dereferences addresses to exchange values directly in caller memory.' },
            { line: 'swap_ints(&x, &y);', explanation: 'Passes addresses using & operator.' }
          ],
          exercise: {
            title: 'Divide with Remainder Out-Param',
            question: 'Write divmod(int a, int b, int *q, int *r) to set quotient and remainder; for 17 and 5 print "3 2".',
            requirements: ['Store quotient in *q and remainder in *r'],
            starterCode: '#include <stdio.h>\n\nvoid divmod(int a, int b, int *q, int *r) {\n  // Set *q and *r\n}\n\nint main(void) {\n  int q = 0, r = 0;\n  divmod(17, 5, &q, &r);\n  printf("%d %d\\n", q, r);\n  return 0;\n}',
            hint: '*q = a / b; *r = a % b;',
            testCases: [{ input: '(none)', expectedOutput: '3 2' }],
            solutionCode: '#include <stdio.h>\n\nvoid divmod(int a, int b, int *q, int *r) {\n  *q = a / b;\n  *r = a % b;\n}\n\nint main(void) {\n  int q = 0, r = 0;\n  divmod(17, 5, &q, &r);\n  printf("%d %d\\n", q, r);\n  return 0;\n}',
            solutionExplanation: 'Out-parameters *q and *r mutate q and r inside main without extra heap allocation.'
          },
          mcqs: [
            { q: 'Does C support C++-style int &ref pass-by-reference syntax?', opts: ['Yes in C11', 'No, C uses explicit pointers (int *p)', 'Only for arrays', 'Only inside structs'], ans: 1, exp: 'C has only pass-by-value and explicit pointer parameters.' },
            { q: 'What happens if a function returns &local_var (a non-static local)?', opts: ['Works reliably', 'Undefined behavior (dangling pointer to popped stack frame)', 'Automatically promoted to heap', 'Returns 0'], ans: 1, exp: 'Local stack storage is reclaimed as soon as the function returns.' },
            { q: 'How do you pass a 1KB struct into a helper function read-only without copying 1KB?', opts: ['Pass struct by value', 'Pass const struct Data *ptr', 'Use static global only', 'Cast to int'], ans: 1, exp: 'Passing const pointer copies only 4/8 address bytes and enforces read-only safety.' },
            { q: 'Which variable has file scope across an entire .c file?', opts: ['Parameter', 'Local block variable', 'Global variable declared outside functions', 'Loop counter'], ans: 2, exp: 'Variables outside functions have file scope from declaration to EOF.' },
            { q: 'In swap(&x, &y), what type must the parameters of swap have?', opts: ['int a, int b', 'int *a, int *b', 'int **a, int **b', 'void a, void b'], ans: 1, exp: '&x has type int*, matching pointer parameters.' }
          ]
        },
        {
          id: 'c-arrays',
          title: 'Arrays, 2D Matrices & Array Decay',
          chapterTitle: 'Chapter 3: Functions & Arrays',
          difficulty: 'Elementary',
          estimatedMinutes: 7,
          subtopics: ['Contiguous 1D arrays', '2D matrices row-major order', 'Array decay to pointer', 'Passing n explicitly'],
          shortSummary: 'Store fixed contiguous collections in 1D/2D arrays and pass length explicitly when arrays decay to pointers.',
          whyImportant: 'C arrays do not carry a runtime .length property—passing size alongside pointer stops out-of-bounds bugs.',
          realWorldUse: 'Audio sample buffers, pixel grids, lookup tables, and matrix kernels.',
          explanation: [
            'An array int a[5] stores five ints consecutively in memory. Outside sizeof(a) and &a, passing a into a function makes it decay to int* pointing to a[0].',
            'Therefore sizeof(arr) inside a helper function returns pointer size (8 bytes on 64-bit), NOT the array byte length! Always pass size_t len separately.'
          ],
          howItWorks: 'a[i] is syntactic sugar defined directly as *(a + i); 2D arrays int m[R][C] store rows sequentially (row-major).',
          syntax: 'int nums[] = {10, 20, 30};\nsize_t len = sizeof(nums) / sizeof(nums[0]);',
          keyRules: ['Compute static array length ONLY in the scope where array is declared: sizeof(a)/sizeof(a[0]).', 'Always pass length (n) to array-taking functions.', 'C performs zero runtime bounds checking—out-of-bounds writes corrupt stack memory.'],
          commonMistakes: ['Writing sizeof(arr)/sizeof(arr[0]) inside a helper receiving int arr[].', 'Accessing arr[len] instead of arr[len - 1].'],
          terminology: [
            { term: 'Array Decay', definition: 'Implicit conversion of T[N] array expression into a T* pointer to element zero.' },
            { term: 'Row-Major Order', definition: 'Storing 2D matrix elements row after row sequentially in RAM.' }
          ],
          code: '#include <stdio.h>\n\nint max_elem(const int a[], size_t n) {\n  int best = a[0];\n  for (size_t i = 1; i < n; i++) {\n    if (a[i] > best) best = a[i];\n  }\n  return best;\n}\n\nint main(void) {\n  int vals[] = {12, 47, 19, 31};\n  size_t n = sizeof(vals) / sizeof(vals[0]);\n  printf("Max=%d Len=%zu\\n", max_elem(vals, n), n);\n  return 0;\n}',
          expectedOutput: 'Max=47 Len=4',
          lineByLine: [
            { line: 'int max_elem(const int a[], size_t n)', explanation: 'Receives decayed const pointer and explicit length n.' },
            { line: 'size_t n = sizeof(vals) / sizeof(vals[0]);', explanation: 'Computes 4 elements safely in main before decay.' },
            { line: 'if (a[i] > best) best = a[i];', explanation: 'Tracks running maximum across indices 1..3.' }
          ],
          exercise: {
            title: '2D Diagonal Sum',
            question: 'Compute main diagonal sum (0,0 + 1,1 + 2,2) of 3x3 matrix {{1,2,3},{4,5,6},{7,8,9}} and print "15".',
            requirements: ['Use 2D array m[3][3]', 'Loop i from 0 to 2 adding m[i][i]'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int m[3][3] = {{1,2,3},{4,5,6},{7,8,9}};\n  // Sum diagonal\n  return 0;\n}',
            hint: 'int sum = 0; for (int i = 0; i < 3; i++) sum += m[i][i];',
            testCases: [{ input: '(none)', expectedOutput: '15' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int m[3][3] = {{1,2,3},{4,5,6},{7,8,9}};\n  int sum = 0;\n  for (int i = 0; i < 3; i++) sum += m[i][i];\n  printf("%d\\n", sum);\n  return 0;\n}',
            solutionExplanation: 'Main diagonal elements 1 + 5 + 9 equal 15.'
          },
          mcqs: [
            { q: 'Inside void fn(int arr[]), what does sizeof(arr) return on a 64-bit OS?', opts: ['Total array bytes', 'Size of int*', 'Element count', 'Always 4'], ans: 1, exp: 'Parameter int arr[] decays to int*, so sizeof returns pointer size (typically 8 bytes).' },
            { q: 'How are elements of int grid[2][3] arranged in memory?', opts: ['Column-major', 'Row-major: row 0 followed by row 1', 'Linked list nodes', 'Random heap blocks'], ans: 1, exp: 'C stores 2D arrays contiguously in row-major order.' },
            { q: 'What value do omitted elements get in int a[5] = {10};?', opts: ['Garbage', '0', '-1', 'Compile error'], ans: 1, exp: 'Partial brace initialization zero-initializes all remaining elements.' },
            { q: 'How is a[i] formally defined by the C standard?', opts: ['*(a + i)', '*(a * i)', '&a + i', 'a -> i'], ans: 0, exp: 'Array indexing is defined as pointer addition plus dereference.' },
            { q: 'Which idiom calculates element count of a fixed array int x[12] in the same scope?', opts: ['x.length', 'len(x)', 'sizeof(x) / sizeof(x[0])', 'strlen(x)'], ans: 2, exp: 'Total byte size divided by element byte size yields item count.' }
          ]
        }
      ]
    },
    {
      id: 'c-m3-intermediate',
      title: 'Module 3: Pointers, Structs, Bitwise & File I/O',
      description: 'Enums, hash-index tables, recursion, structs/unions, function pointers, callbacks, error checks, and FILE* streams.',
      topics: [
        {
          id: 'c-enums-typedef',
          title: 'Enumerations, typedef & Bitmasks',
          chapterTitle: 'Chapter 4: Composite Types',
          difficulty: 'Elementary',
          estimatedMinutes: 6,
          subtopics: ['typedef aliases', 'Named enum constants', 'Power-of-two bit flags', 'Code clarity'],
          shortSummary: 'Create meaningful domain type aliases with typedef and self-documenting constants with enum.',
          whyImportant: 'Replacing magic numbers like 0, 1, 2 with typed enums prevents API mix-ups.',
          realWorldUse: 'UNIX file permissions (O_RDONLY | O_CREAT), error codes, and parser states.',
          explanation: [
            'typedef creates an alias for an existing type—most commonly shortening struct Point into Point or naming callback function pointer types.',
            'Combining enum constants assigned powers of 2 (1 << 0, 1 << 1, 1 << 2) lets multiple flags pack inside one integer.'
          ],
          howItWorks: 'enum symbols compile away completely into plain integer constants with zero runtime overhead.',
          syntax: 'typedef enum { ERR_OK = 0, ERR_IO = 1 } Status;\ntypedef unsigned int u32;',
          keyRules: ['Avoid overusing typedef to hide pointer asterisks (*), which surprises callers.', 'Prefer explicit integer assignments when enum values cross file/network boundaries.', 'Reserve ALL_CAPS or Prefix_Name for enum constants.'],
          commonMistakes: ['Assuming C enum prevents assigning arbitrary ints—C checks weakly compared to C++ enum class.', 'Forgetting typedef keyword when using a struct name without struct prefix.'],
          terminology: [
            { term: 'Bitmask Flag', definition: 'Power-of-two integer constant combined via bitwise OR (|).' },
            { term: 'typedef', definition: 'Keyword creating a readable synonym for an existing C type.' }
          ],
          code: '#include <stdio.h>\n\ntypedef enum {\n  PERM_READ  = 1 << 0,\n  PERM_WRITE = 1 << 1,\n  PERM_EXEC  = 1 << 2\n} Perm;\n\nint main(void) {\n  int mode = PERM_READ | PERM_WRITE;\n  printf("mask=%d has_write=%d\\n", mode, (mode & PERM_WRITE) != 0);\n  return 0;\n}',
          expectedOutput: 'mask=3 has_write=1',
          lineByLine: [
            { line: 'PERM_READ = 1 << 0', explanation: 'Bit 0 -> 1.' },
            { line: 'PERM_WRITE = 1 << 1', explanation: 'Bit 1 -> 2.' },
            { line: 'int mode = PERM_READ | PERM_WRITE;', explanation: 'Combines 1 | 2 -> 3 (binary 011).' },
            { line: '(mode & PERM_WRITE) != 0', explanation: 'Tests bit 1 cleanly -> 1.' }
          ],
          exercise: {
            title: 'Traffic State typedef Enum',
            question: 'Create typedef enum { RED, YELLOW, GREEN } Light; assign state = GREEN; and print its integer value "2".',
            requirements: ['Use typedef enum', 'Print GREEN without hardcoding 2'],
            starterCode: '#include <stdio.h>\n\n// Define Light enum\n\nint main(void) {\n  // Print GREEN value\n  return 0;\n}',
            hint: 'typedef enum { RED, YELLOW, GREEN } Light; Light state = GREEN; printf("%d\\n", state);',
            testCases: [{ input: '(none)', expectedOutput: '2' }],
            solutionCode: '#include <stdio.h>\n\ntypedef enum { RED, YELLOW, GREEN } Light;\n\nint main(void) {\n  Light state = GREEN;\n  printf("%d\\n", state);\n  return 0;\n}',
            solutionExplanation: 'GREEN automatically receives value 2 after RED=0 and YELLOW=1.'
          },
          mcqs: [
            { q: 'What does typedef unsigned long ulong; do?', opts: ['Creates a new incompatible type', 'Creates alias ulong for unsigned long', 'Allocates heap bytes', 'Defines a macro'], ans: 1, exp: 'typedef defines a compiler-known type alias.' },
            { q: 'Which bitwise expression sets flag PERM_EXEC on int mode?', opts: ['mode &= PERM_EXEC', 'mode |= PERM_EXEC', 'mode ^= PERM_EXEC', 'mode == PERM_EXEC'], ans: 1, exp: 'Bitwise OR (|=) turns the target flag bit on without disturbing other bits.' },
            { q: 'What value does 1 << 3 evaluate to?', opts: ['3', '6', '8', '9'], ans: 2, exp: '1 shifted left by 3 bits equals 2^3 = 8.' },
            { q: 'Given enum E { A = 5, B, C }; what is C?', opts: ['2', '6', '7', '10'], ans: 2, exp: 'Each subsequent uninitialized enumerator adds 1: B=6, C=7.' },
            { q: 'Why are enum constants often preferred over #define numeric macros?', opts: ['Visible in debuggers like gdb with scoped names', 'Uses 8 bytes more RAM', 'Allows floating point', 'Runs faster'], ans: 0, exp: 'Debugger symbol tables retain enum names, unlike preprocessed macros.' }
          ]
        },
        {
          id: 'c-hash-lookup',
          title: 'Lookup Tables & Open-Addressing Hash Map in C',
          chapterTitle: 'Chapter 4: Composite Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Direct-index lookup tables', 'FNV-1a string hashing', 'Linear probing table', 'Zero-allocation static maps'],
          shortSummary: 'Build fast O(1) key-value lookup tables in C using array indexing or open-addressing hash slots.',
          whyImportant: 'Unlike Python/JS, C has no built-in dictionary—knowing lookup tables and linear probing is essential for real C systems.',
          realWorldUse: 'Character classification tables (ctype), ASCII frequency counts, symbol tables, and embedded caches.',
          explanation: [
            'For bounded integer/char keys, an array bucket[256] provides O(1) lookup with a single cache line.',
            'For string keys without dynamic resizing overhead, a fixed struct Entry table[CAP] with linear probing hashes the key with FNV-1a and probes slot = (slot + 1) % CAP.'
          ],
          howItWorks: 'Index = hash(key) % table_size; collisions probe the next free slot cleanly.',
          syntax: 'int freq[256] = {0};\nfor (int i = 0; s[i]; i++) freq[(unsigned char)s[i]]++;',
          keyRules: ['Cast char to (unsigned char) before using it as an array index—negative chars cause out-of-bounds crashes!', 'Initialize lookup tables with {0}.', 'Keep load factor under 0.7 in open-addressing hash tables.'],
          commonMistakes: ['Indexing freq[s[i]] directly on signed char UTF-8 bytes (< 0) causing negative array indexing!', 'Infinite loop when hash table is 100% full during probing.'],
          terminology: [
            { term: 'Direct-Address Table', definition: 'Array indexed straight by key value when key domain is small.' },
            { term: 'Linear Probing', definition: 'Collision resolution checking slot + 1, slot + 2 sequentially.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  const char *s = "banana";\n  int counts[256] = {0};\n  for (int i = 0; s[i] != \'\\0\'; i++) {\n    counts[(unsigned char)s[i]]++;\n  }\n  printf("a=%d n=%d\\n", counts[\'a\'], counts[\'n\']);\n  return 0;\n}',
          expectedOutput: 'a=3 n=2',
          lineByLine: [
            { line: 'int counts[256] = {0};', explanation: 'Allocates zeroed ASCII direct-lookup table.' },
            { line: 'counts[(unsigned char)s[i]]++;', explanation: 'Safely indexes non-negative byte offset and increments.' },
            { line: 'counts[\'a\']', explanation: 'Reads count of \'a\' (3) directly in O(1).' }
          ],
          exercise: {
            title: 'First Duplicate Digit Lookup',
            question: 'Scan {4, 1, 7, 1, 9} using int seen[10] = {0}; and print the first repeated digit "1".',
            requirements: ['Use direct lookup array seen[10]', 'Break as soon as first repeat is seen'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int a[] = {4, 1, 7, 1, 9};\n  int seen[10] = {0};\n  // Find first duplicate\n  return 0;\n}',
            hint: 'if (seen[a[i]]) { printf("%d\\n", a[i]); break; } seen[a[i]] = 1;',
            testCases: [{ input: '(none)', expectedOutput: '1' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int a[] = {4, 1, 7, 1, 9};\n  int seen[10] = {0};\n  for (int i = 0; i < 5; i++) {\n    if (seen[a[i]]) {\n      printf("%d\\n", a[i]);\n      break;\n    }\n    seen[a[i]] = 1;\n  }\n  return 0;\n}',
            solutionExplanation: 'Checking seen[a[i]] detects duplicate 1 in O(n) time and O(1) space.'
          },
          mcqs: [
            { q: 'Why must you cast char c to (unsigned char)c when indexing counts[c]?', opts: ['Faster division', 'Signed char values 128..255 are negative and index before the array', 'Compiler requirement', 'Avoids NUL check'], ans: 1, exp: 'Signed negative chars cause undefined out-of-bounds memory access.' },
            { q: 'What time complexity does direct ASCII array frequency lookup have?', opts: ['O(1) per character', 'O(log n)', 'O(n^2)', 'O(256n)'], ans: 0, exp: 'Array offset calculation happens in constant time.' },
            { q: 'Which hash probing rule checks idx+1, idx+2 on collision?', opts: ['Separate chaining', 'Linear probing', 'Double hashing', 'Binary tree bucket'], ans: 1, exp: 'Linear probing checks consecutive contiguous slots—very cache friendly in C.' },
            { q: 'What happens if an open-addressing hash table fills to 100% with no empty guard?', opts: ['Auto-resizes in C', 'Infinite probing loop', 'Returns NULL automatically', 'Clears oldest key'], ans: 1, exp: 'Without a load limit or full counter, linear probing wraps forever.' },
            { q: 'Does C standard library include a generic hash map type like Python dict?', opts: ['Yes, <dict.h>', 'No, C programmers build or import libraries like uthash/GLib', 'Yes, built into <string.h>', 'Yes in C17'], ans: 1, exp: 'ISO C leaves generic hash tables to user code or libraries (note POSIX hsearch only has 1 global table).' }
          ]
        },
        {
          id: 'c-recursion',
          title: 'Recursion, Stack Depth & Tail Call Awareness',
          chapterTitle: 'Chapter 4: Composite Types',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Base case & recursive step', 'Call stack overflow', 'Fibonacci / binary search recursion', 'Iteration tradeoff'],
          shortSummary: 'Design recursive C functions with strict base cases while guarding stack memory depth.',
          whyImportant: 'Trees, expression parsers, and divide-and-conquer algorithms rely on recursion; deep unguarded recursion crashes the C stack.',
          realWorldUse: 'Directory tree walkers (nftw), quicksort partitioning, and AST compilers.',
          explanation: [
            'Every recursive call pushes a new stack frame containing parameters and local variables until hitting the base case.',
            'Notice GCC/Clang with -O2 can optimize tail recursion into a jump loop, while non-tail recursion (like tree DFS) grows proportionally to recursion depth.'
          ],
          howItWorks: 'Stack unwinding returns values step-by-step from base case back to the initial caller.',
          syntax: 'int sum_digits(int n) {\n  if (n < 10) return n;\n  return (n % 10) + sum_digits(n / 10);\n}',
          keyRules: ['Write and check the base case FIRST inside every recursive function.', 'Ensure each recursive call strictly converges toward the base case.', 'Prefer iterative loops for linear O(n) chains (e.g., n = 1,000,000) to avoid stack overflow.'],
          commonMistakes: ['Missing or unreachable base case causing Segmentation Fault (stack overflow).', 'Exponential naive Fibonacci without memoization.'],
          terminology: [
            { term: 'Base Case', definition: 'Termination condition solved directly without making further recursive calls.' },
            { term: 'Stack Overflow', definition: 'Exhausting OS call-stack memory (typically 1–8 MB) due to excessive recursion depth.' }
          ],
          code: '#include <stdio.h>\n\nlong power(long base, int exp) {\n  if (exp == 0) return 1;\n  long half = power(base, exp / 2);\n  if (exp % 2 == 0) return half * half;\n  return base * half * half;\n}\n\nint main(void) {\n  printf("2^10=%ld\\n", power(2, 10));\n  return 0;\n}',
          expectedOutput: '2^10=1024',
          lineByLine: [
            { line: 'if (exp == 0) return 1;', explanation: 'Base case stops recursion when exponent reaches 0.' },
            { line: 'long half = power(base, exp / 2);', explanation: 'Divides exponent by 2 (O(log exp) stack depth!).' },
            { line: 'return (exp % 2 == 0) ? half * half : base * half * half;', explanation: 'Squares subresult cleanly.' }
          ],
          exercise: {
            title: 'Recursive Sum of Digits',
            question: 'Write int sum_digits(int n) recursively and print sum_digits(947) -> "20".',
            requirements: ['Use recursion without loops', 'Handle single-digit base case n < 10'],
            starterCode: '#include <stdio.h>\n\nint sum_digits(int n) {\n  // Recursive base + step\n  return 0;\n}\n\nint main(void) {\n  printf("%d\\n", sum_digits(947));\n  return 0;\n}',
            hint: 'if (n < 10) return n; return (n % 10) + sum_digits(n / 10);',
            testCases: [{ input: '(none)', expectedOutput: '20' }],
            solutionCode: '#include <stdio.h>\n\nint sum_digits(int n) {\n  if (n < 10) return n;\n  return (n % 10) + sum_digits(n / 10);\n}\n\nint main(void) {\n  printf("%d\\n", sum_digits(947));\n  return 0;\n}',
            solutionExplanation: '7 + sum_digits(94) -> 7 + 4 + 9 = 20.'
          },
          mcqs: [
            { q: 'What error occurs when a C recursive function lacks a reachable base case?', opts: ['Compile error', 'Stack overflow / Segmentation fault', 'Automatic loop conversion', 'Returns 0'], ans: 1, exp: 'Infinite stack frames eventually exhaust the OS stack boundary and trigger SIGSEGV.' },
            { q: 'What is the maximum stack depth of binary exponentiation power(2, 1024)?', opts: ['1024 frames', '11 frames (O(log n))', '512 frames', '1 frame'], ans: 1, exp: 'Halving the exponent each call yields log2(n) stack frames.' },
            { q: 'What is a typical default Linux/Windows user-space C stack size limit?', opts: ['64 KB', '1 MB to 8 MB', '4 GB', 'Unlimited'], ans: 1, exp: 'Windows defaults around 1 MB and Linux around 8 MB.' },
            { q: 'When can compilers turn a recursive call into a jump loop (TCO)?', opts: ['Always', 'When the recursive call is the final operation returned (tail position)', 'Only with void functions', 'Only without pointers'], ans: 1, exp: 'Tail Call Optimization reuses the current stack frame if nothing runs after the call.' },
            { q: 'Which algorithm is naturally O(log n) both in time and space recursively?', opts: ['Naive Fibonacci', 'Binary Search on a sorted array', 'Linear list sum', 'Bubble Sort'], ans: 1, exp: 'Binary search halves search bounds each call.' }
          ]
        },
        {
          id: 'c-pointers',
          title: 'Pointers, Pointer Arithmetic & Dual Indirection',
          chapterTitle: 'Chapter 5: Memory & Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['& address-of & * dereference', 'Scaled pointer arithmetic', 'NULL checks', 'Pointer-to-pointer (T**)'],
          shortSummary: 'Navigate raw memory directly using pointer variables, scaled p + i arithmetic, and double pointers.',
          whyImportant: 'Pointers unlock dynamic buffers, zero-copy parsing, linked structures, and out-pointer APIs.',
          realWorldUse: 'Zero-copy packet slices, argv char**, and modifying caller pointers inside linked-list insert functions.',
          explanation: [
            'A pointer stores the memory address of another object. Adding 1 to an int *p advances by sizeof(int) bytes (typically +4 bytes), NOT +1 byte!',
            'Initialize unassigned pointers to NULL and always verify p != NULL before dereferencing *p.'
          ],
          howItWorks: 'ptr + k computes (uintptr_t)ptr + k * sizeof(*ptr).',
          syntax: 'int x = 42;\nint *p = &x;\nint **pp = &p;\n**pp = 99;',
          keyRules: ['ptr + 1 advances by sizeof(*ptr) bytes automatically.', 'Always set freed or uninitialized pointers to NULL.', 'Use pointer-to-pointer (Node **head) when a helper reassigns the caller pointer itself.'],
          commonMistakes: ['Dereferencing NULL or uninitialized wild pointers.', 'Subtracting pointers belonging to two unrelated arrays (undefined behavior).'],
          terminology: [
            { term: 'Dereference (*p)', definition: 'Reads or writes the value stored at the address inside pointer p.' },
            { term: 'Wild Pointer', definition: 'An uninitialized pointer holding random garbage memory address bytes.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int arr[] = {10, 20, 30, 40};\n  int *p = arr;\n  printf("first=%d third=%d\\n", *p, *(p + 2));\n  return 0;\n}',
          expectedOutput: 'first=10 third=30',
          lineByLine: [
            { line: 'int *p = arr;', explanation: 'arr decays to address of arr[0].' },
            { line: '*p', explanation: 'Dereferences index 0 -> 10.' },
            { line: '*(p + 2)', explanation: 'Advances by 2 * sizeof(int) bytes to element 2 -> 30.' }
          ],
          exercise: {
            title: 'Sum Array via Pointer Walking',
            question: 'Use a pointer int *p walking from nums to nums + 4 (no [] indexing) to sum {5, 10, 15, 20} and print "50".',
            requirements: ['Walk pointer with p < end and p++', 'Dereference *p instead of nums[i]'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int nums[] = {5, 10, 15, 20};\n  // Walk with pointers\n  return 0;\n}',
            hint: 'for (int *p = nums; p < nums + 4; p++) sum += *p;',
            testCases: [{ input: '(none)', expectedOutput: '50' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int nums[] = {5, 10, 15, 20};\n  int sum = 0;\n  for (int *p = nums; p < nums + 4; p++) {\n    sum += *p;\n  }\n  printf("%d\\n", sum);\n  return 0;\n}',
            solutionExplanation: 'One-past-the-end pointer (nums + 4) is explicitly valid to form as a loop limit in ISO C.'
          },
          mcqs: [
            { q: 'If int *p points to address 0x1000 and sizeof(int)==4, what address is p + 3?', opts: ['0x1003', '0x100C (0x1000 + 12 bytes)', '0x1004', '0x1010'], ans: 1, exp: 'Pointer arithmetic scales by sizeof(*p): 3 * 4 = 12 bytes (0xC).' },
            { q: 'Is forming the pointer one element past the end of an array (arr + N) allowed in C?', opts: ['Illegal crash', 'Allowed for comparison, NEVER dereference it', 'Dereferencing it returns 0', 'Only in global arrays'], ans: 1, exp: 'ISO C permits forming &arr[N] for loop bounds but forbids dereferencing it.' },
            { q: 'What is the size of a void* pointer on a standard 64-bit OS?', opts: ['1 byte', '4 bytes', '8 bytes', 'Equals pointed struct size'], ans: 2, exp: 'All object pointers on 64-bit platforms store 64-bit (8-byte) virtual addresses.' },
            { q: 'When do you pass Node **head instead of Node *head to list_push?', opts: ['Always', 'When list_push needs to update the caller head pointer itself', 'Never needed', 'To save stack RAM'], ans: 1, exp: 'Updating the caller pointer variable requires passing a pointer to that pointer.' },
            { q: 'What should you assign to pointer p immediately after calling free(p)?', opts: ['0xFFFF', 'NULL', '-1', 'Leave untouched'], ans: 1, exp: 'Setting p = NULL turns dangling pointer bugs into clean NULL checks.' }
          ]
        },
        {
          id: 'c-structs',
          title: 'Structures (struct), Arrow (->) & Padding',
          chapterTitle: 'Chapter 5: Memory & Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['struct declaration', '. vs -> member access', 'Memory alignment & padding', 'Passing const Struct*'],
          shortSummary: 'Group heterogeneous domain fields into cache-aligned structs accessed via . or pointer ->.',
          whyImportant: 'Structs are C’s backbone for representing records, network packets, and linked nodes.',
          realWorldUse: 'TCP headers, POSIX stat metadata, game entities, and kernel task_struct.',
          explanation: [
            'A struct lays out members sequentially in memory, inserting alignment padding bytes between misaligned fields so CPUs fetch multi-byte fields efficiently.',
            'Ordering struct fields from largest alignment (double/pointers) to smallest (char/bool) minimizes wasted padding RAM.'
          ],
          howItWorks: 'Access fields via dot (s.x) on struct values and arrow (ptr->x, identical to (*ptr).x) on struct pointers.',
          syntax: 'typedef struct {\n  int id;\n  double balance;\n} Account;\nAccount *p = &acc; p->balance += 50;',
          keyRules: ['Use ptr->field on struct pointers and obj.field on struct values.', 'Pass large structs as const Struct *p instead of copying by value.', 'Compare struct equality field-by-field (never memcmp if padding bytes exist!).'],
          commonMistakes: ['Using memcmp(&s1, &s2, sizeof(s1)) when uninitialized padding bytes hold random stack garbage.', 'Forgetting semicolon after struct } definition.'],
          terminology: [
            { term: 'Struct Padding', definition: 'Unused alignment bytes inserted by the compiler between struct members.' },
            { term: 'Arrow Operator (->)', definition: 'Shorthand dereferencing a struct pointer and accessing its field: ptr->x == (*ptr).x.' }
          ],
          code: '#include <stdio.h>\n\ntypedef struct {\n  int id;\n  double price;\n} Item;\n\nvoid apply_discount(Item *it, double rate) {\n  it->price *= (1.0 - rate);\n}\n\nint main(void) {\n  Item laptop = {101, 1000.0};\n  apply_discount(&laptop, 0.20);\n  printf("Item#%d=%.2f\\n", laptop.id, laptop.price);\n  return 0;\n}',
          expectedOutput: 'Item#101=800.00',
          lineByLine: [
            { line: 'typedef struct { int id; double price; } Item;', explanation: 'Defines Item record type.' },
            { line: 'it->price *= (1.0 - rate);', explanation: 'Mutates caller struct field in-place via pointer ->.' },
            { line: 'Item laptop = {101, 1000.0};', explanation: 'Initializes id=101, price=1000.0.' }
          ],
          exercise: {
            title: '2D Point Distance Squared',
            question: 'Create typedef struct { int x; int y; } Point; and int dist2(const Point *a, const Point *b) computing dx*dx + dy*dy for (1,2) and (4,6) -> "25".',
            requirements: ['Accept const Point * parameters', 'Access fields with ->'],
            starterCode: '#include <stdio.h>\n\ntypedef struct { int x; int y; } Point;\n\nint dist2(const Point *a, const Point *b) {\n  // Return squared distance\n  return 0;\n}\n\nint main(void) {\n  Point p1 = {1, 2}, p2 = {4, 6};\n  printf("%d\\n", dist2(&p1, &p2));\n  return 0;\n}',
            hint: 'int dx = b->x - a->x; int dy = b->y - a->y; return dx*dx + dy*dy;',
            testCases: [{ input: '(none)', expectedOutput: '25' }],
            solutionCode: '#include <stdio.h>\n\ntypedef struct { int x; int y; } Point;\n\nint dist2(const Point *a, const Point *b) {\n  int dx = b->x - a->x;\n  int dy = b->y - a->y;\n  return dx * dx + dy * dy;\n}\n\nint main(void) {\n  Point p1 = {1, 2}, p2 = {4, 6};\n  printf("%d\\n", dist2(&p1, &p2));\n  return 0;\n}',
            solutionExplanation: '(4-1)^2 + (6-2)^2 = 9 + 16 = 25.'
          },
          mcqs: [
            { q: 'What is ptr->member completely equivalent to?', opts: ['*ptr.member', '(*ptr).member', '&ptr.member', 'ptr::member'], ans: 1, exp: 'Parentheses are needed because . binds tighter than *.' },
            { q: 'Why might memcmp(&a, &b, sizeof(a)) fail even when every field of structs a and b is identical?', opts: ['memcmp ignores ints', 'Uninitialized alignment padding bytes can differ', 'memcmp reverses byte order', 'Compile error'], ans: 1, exp: 'Compiler padding gaps retain indeterminate values unless zeroed with memset or {0}.' },
            { q: 'How can you minimize struct padding size?', opts: ['Declare fields largest-alignment to smallest-alignment', 'Declare alphabetically', 'Add more static fields', 'Use float instead of char'], ans: 0, exp: 'Grouping doubles/pointers before ints and chars eliminates internal gaps.' },
            { q: 'Does C support struct assignment s2 = s1?', opts: ['No, always memcpy', 'Yes, shallow memberwise copy', 'Only in C++', 'Only for 1 field'], ans: 1, exp: 'C natively performs memberwise shallow copying on struct = struct.' },
            { q: 'Why pass const Record *r to read-only inspection functions?', opts: ['Avoids copying large structs and enforces read-only safety', 'Allows mutating r fields', 'Converts to heap', 'Bypasses alignment'], ans: 0, exp: 'const pointer avoids stack copies while protecting caller data.' }
          ]
        },
        {
          id: 'c-unions-bitfields',
          title: 'Unions, Tagged Unions & Encapsulation Patterns',
          chapterTitle: 'Chapter 5: Memory & Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Shared union memory', 'Tagged variant pattern', 'C opaque pointer encapsulation', 'Byte inspection'],
          shortSummary: 'Overlay multiple interpretations onto one memory address with union and hide private fields via opaque pointers.',
          whyImportant: 'Tagged unions power interpreters and protocol messages; opaque pointers (FILE*) give C true encapsulation.',
          realWorldUse: 'AST variant nodes, network frame payloads, and stdio FILE* handles.',
          explanation: [
            'All fields in a union start at offset 0—sizeof(union) equals the size of its largest field. Writing one field overwrites the others, so production code wraps a union inside a struct alongside an enum tag.',
            'To achieve OOP-style encapsulation in C, declare struct Cache; in the header and keep the struct fields hidden inside cache.c.'
          ],
          howItWorks: 'Only the most recently stored union member holds a valid logical value.',
          syntax: 'typedef struct {\n  enum { VAL_INT, VAL_FLT } kind;\n  union { int i; double d; } data;\n} Variant;',
          keyRules: ['Always track the active union member using an explicit enum tag.', 'sizeof(union) matches its largest member (plus alignment).', 'Use incomplete forward structs in .h headers for opaque encapsulation.'],
          commonMistakes: ['Reading the wrong union member without checking its kind tag.', 'Expecting union to store two fields simultaneously.'],
          terminology: [
            { term: 'Tagged Union', definition: 'Struct combining an enum discriminator tag with a union payload.' },
            { term: 'Opaque Pointer', definition: 'Pointer to a forward-declared struct whose fields stay hidden inside one .c file.' }
          ],
          code: '#include <stdio.h>\n\ntypedef struct {\n  enum { K_INT, K_FLOAT } kind;\n  union { int i; double f; } as;\n} Number;\n\nint main(void) {\n  Number n = { .kind = K_INT, .as.i = 42 };\n  if (n.kind == K_INT) printf("Int=%d\\n", n.as.i);\n  return 0;\n}',
          expectedOutput: 'Int=42',
          lineByLine: [
            { line: 'union { int i; double f; } as;', explanation: 'i and f overlap the same 8-byte storage.' },
            { line: '.kind = K_INT, .as.i = 42', explanation: 'C99 designated initializers populate active variant safely.' }
          ],
          exercise: {
            title: 'Tagged Variant Printer',
            question: 'Create a tagged Number with K_FLOAT holding 3.5 and print "Float=3.5".',
            requirements: ['Use union inside tagged struct', 'Branch on kind'],
            starterCode: '#include <stdio.h>\n\ntypedef struct {\n  enum { K_INT, K_FLOAT } kind;\n  union { int i; double f; } as;\n} Number;\n\nint main(void) {\n  Number n = { .kind = K_FLOAT, .as.f = 3.5 };\n  // Print tagged value\n  return 0;\n}',
            hint: 'Check if (n.kind == K_FLOAT) printf("Float=%.1f\\n", n.as.f);',
            testCases: [{ input: '(none)', expectedOutput: 'Float=3.5' }],
            solutionCode: '#include <stdio.h>\n\ntypedef struct {\n  enum { K_INT, K_FLOAT } kind;\n  union { int i; double f; } as;\n} Number;\n\nint main(void) {\n  Number n = { .kind = K_FLOAT, .as.f = 3.5 };\n  if (n.kind == K_INT) printf("Int=%d\\n", n.as.i);\n  else printf("Float=%.1f\\n", n.as.f);\n  return 0;\n}',
            solutionExplanation: 'Checking kind selects the float format cleanly without misinterpreting integer bits.'
          },
          mcqs: [
            { q: 'Given union U { char c; int i; double d; }; (sizes 1, 4, 8), what is sizeof(union U)?', opts: ['13', '8', '4', '1'], ans: 1, exp: 'A union size equals its largest field (8 bytes), not the sum of fields.' },
            { q: 'Why do C libraries expose typedef struct Engine Engine; in headers without listing fields?', opts: ['Opaque pointer encapsulation prevents caller corruption', 'Smaller binaries', 'Faster loops', 'Avoids malloc'], ans: 0, exp: 'Opaque types prevent callers from accessing or depending on internal struct layout.' },
            { q: 'Where do all fields of a union begin in memory?', opts: ['Sequential offsets', 'Offset 0 (shared memory)', 'Heap addresses', 'Stack bottom'], ans: 1, exp: 'Every union member starts at byte offset 0.' },
            { q: 'Why pair an enum tag with a union?', opts: ['Doubles performance', 'Records which union field is currently active', 'Required by compiler', 'Allocates heap automatically'], ans: 1, exp: 'Without a tag, code cannot tell whether bytes represent int or float.' },
            { q: 'Which standard C type is an iconic example of opaque pointer encapsulation?', opts: ['int', 'FILE*', 'size_t', 'void'], ans: 1, exp: 'Programs use FILE* only via stdio functions without relying on internal struct members.' }
          ]
        },
        {
          id: 'c-composition-polymorphism',
          title: 'Composition & Vtable-Style Polymorphism in C',
          chapterTitle: 'Chapter 5: Memory & Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Embedding structs', 'Function pointer vtables', 'C polymorphism pattern', 'Driver interface abstraction'],
          shortSummary: 'Achieve clean interface polymorphism in plain C by embedding base headers and function pointer vtables inside structs.',
          whyImportant: 'This exact pattern powers Linux file_operations, SQLite VFS drivers, and GObject without C++ runtime bloat.',
          realWorldUse: 'Linux kernel virtual filesystem (open/read/write function pointers), audio plugins, and pluggable storage engines.',
          explanation: [
            'Even though C has no class/virtual keywords, placing a Base struct as the first field lets a Derived* cast cleanly to Base*, and storing function pointers inside a struct gives runtime dispatch.',
            'Every concrete driver plugs in its own compute/draw callback function, letting generic callers run polymorphic behavior.'
          ],
          howItWorks: 'The caller invokes shape->draw(shape); dynamically jumping through the stored function pointer.',
          syntax: 'typedef struct Shape Shape;\nstruct Shape {\n  int (*area)(const Shape *self);\n};',
          keyRules: ['Store function pointers inside an immutable const ops/vtable struct or directly inside small interface structs.', 'Forward-declare structs before self-referential function pointers.', 'Keep Base as the VERY FIRST struct member when embedding for base-pointer casts.'],
          commonMistakes: ['Calling an uninitialized NULL function pointer inside a struct.', 'Placing the embedded Base struct after other fields before casting pointers.'],
          terminology: [
            { term: 'Vtable (Ops Table)', definition: 'Struct of function pointers enabling runtime polymorphism in C.' },
            { term: 'Struct Composition', definition: 'Embedding one struct inside another to reuse fields and behavior.' }
          ],
          code: '#include <stdio.h>\n\ntypedef struct {\n  int w, h;\n  int (*area)(int, int);\n} Rect;\n\nint rect_area(int w, int h) { return w * h; }\n\nint main(void) {\n  Rect r = { 6, 4, rect_area };\n  printf("Area=%d\\n", r.area(r.w, r.h));\n  return 0;\n}',
          expectedOutput: 'Area=24',
          lineByLine: [
            { line: 'int (*area)(int, int);', explanation: 'Struct member storing address of any matching area implementation.' },
            { line: 'Rect r = { 6, 4, rect_area };', explanation: 'Binds rect_area callback directly onto struct instance.' },
            { line: 'r.area(r.w, r.h)', explanation: 'Invokes assigned implementation dynamically -> 24.' }
          ],
          exercise: {
            title: 'Polymorphic Operation Dispatch',
            question: 'Create typedef struct { int (*apply)(int, int); } Op; bind add_fn(a,b) -> a+b and print apply(11, 9) -> "20".',
            requirements: ['Use function pointer member inside Op struct'],
            starterCode: '#include <stdio.h>\n\ntypedef struct { int (*apply)(int, int); } Op;\nint add_fn(int a, int b) { return a + b; }\n\nint main(void) {\n  // Instantiate Op and print result\n  return 0;\n}',
            hint: 'Op op = { add_fn }; printf("%d\\n", op.apply(11, 9));',
            testCases: [{ input: '(none)', expectedOutput: '20' }],
            solutionCode: '#include <stdio.h>\n\ntypedef struct { int (*apply)(int, int); } Op;\nint add_fn(int a, int b) { return a + b; }\n\nint main(void) {\n  Op op = { add_fn };\n  printf("%d\\n", op.apply(11, 9));\n  return 0;\n}',
            solutionExplanation: 'Storing add_fn in op.apply enables swappable runtime strategy execution in C.'
          },
          mcqs: [
            { q: 'How does the Linux kernel implement polymorphic read/write drivers in pure C?', opts: ['C++ templates', 'Structs of function pointers (e.g. file_operations)', 'goto labels', 'Macros only'], ans: 1, exp: 'Each driver assigns its own function pointers into struct file_operations.' },
            { q: 'If Derived embeds Base as its FIRST member, what is guaranteed by ISO C?', opts: ['Separate allocation', '&derived and (Base*)&derived point to the same address', 'Padding always 0', 'Compile warning'], ans: 1, exp: 'ISO C guarantees a pointer to a struct converts safely to a pointer to its first member.' },
            { q: 'What happens if code calls op.apply(1, 2) when op.apply is NULL?', opts: ['Returns 0', 'Segmentation fault (jumps to address 0)', 'Calls default', 'Skips line'], ans: 1, exp: 'Jumping to address 0 crashes; always guard function pointers != NULL.' },
            { q: 'Why group all interface callbacks into a static const Vtable *vptr shared across instances?', opts: ['Saves RAM per object—one pointer instead of N pointers', 'Slows dispatch', 'Required by C89', 'No difference'], ans: 0, exp: 'Sharing one const vtable reduces every object overhead to a single vptr.' },
            { q: 'Can C functions return function pointers?', opts: ['No', 'Yes, especially clean when aliased via typedef', 'Only void*', 'Only static'], ans: 1, exp: 'typedef int (*Handler)(int); makes returning callbacks clean and readable.' }
          ]
        },
        {
          id: 'c-func-ptrs',
          title: 'Function Pointers, Callbacks & qsort',
          chapterTitle: 'Chapter 5: Memory & Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['Function pointer syntax', 'Callbacks', '<stdlib.h> qsort()', 'void* comparators'],
          shortSummary: 'Pass behavior as arguments using function pointers and <stdlib.h> qsort() comparators.',
          whyImportant: 'qsort, bsearch, signal handlers, and thread entry points all require C function pointer callbacks.',
          realWorldUse: 'Sorting custom structs with qsort(), event callbacks, and state dispatch tables.',
          explanation: [
            'A function name evaluates to its machine address. Standard qsort(base, count, elem_size, cmp) uses a comparator int (*cmp)(const void *a, const void *b) returning negative, zero, or positive.',
            'Inside comparators, cast const void* back to const T* and avoid naive (*a - *b) subtraction when INT_MIN/INT_MAX overflow could happen!'
          ],
          howItWorks: 'Avoid integer subtraction overflow inside qsort comparators by writing (x > y) - (x < y).',
          syntax: 'int cmp_asc(const void *a, const void *b) {\n  int x = *(const int*)a, y = *(const int*)b;\n  return (x > y) - (x < y);\n}',
          keyRules: ['Use (x > y) - (x < y) in qsort comparators to prevent signed integer overflow.', 'Use typedef to keep callback parameters readable.', 'Validate callback != NULL before invoking.'],
          commonMistakes: ['Returning a - b in qsort comparator when values can span INT_MIN..INT_MAX.', 'Forgetting const void* signature matching qsort.'],
          terminology: [
            { term: 'void*', definition: 'Generic untyped pointer convertible to/from any object pointer type.' },
            { term: 'Callback', definition: 'Function pointer passed into another function to be invoked later.' }
          ],
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_asc(const void *a, const void *b) {\n  int x = *(const int*)a, y = *(const int*)b;\n  return (x > y) - (x < y);\n}\n\nint main(void) {\n  int arr[] = {30, 5, 12, 1};\n  qsort(arr, 4, sizeof(arr[0]), cmp_asc);\n  printf("%d %d %d %d\\n", arr[0], arr[1], arr[2], arr[3]);\n  return 0;\n}',
          expectedOutput: '1 5 12 30',
          lineByLine: [
            { line: 'int x = *(const int*)a, y = *(const int*)b;', explanation: 'Casts generic const void* back to const int* and dereferences.' },
            { line: 'return (x > y) - (x < y);', explanation: 'Overflow-safe comparator yielding -1, 0, or +1.' },
            { line: 'qsort(arr, 4, sizeof(arr[0]), cmp_asc);', explanation: 'Sorts 4 ints in-place using cmp_asc.' }
          ],
          exercise: {
            title: 'Descending qsort Comparator',
            question: 'Sort {3, 9, 1, 6} descending using qsort and print "9 6 3 1".',
            requirements: ['Implement cmp_desc(const void*, const void*)', 'Use qsort from <stdlib.h>'],
            starterCode: '#include <stdio.h>\n#include <stdlib.h>\n\n// Write cmp_desc\n\nint main(void) {\n  int a[] = {3, 9, 1, 6};\n  // qsort and print\n  return 0;\n}',
            hint: 'Return (y > x) - (y < x); for descending order.',
            testCases: [{ input: '(none)', expectedOutput: '9 6 3 1' }],
            solutionCode: '#include <stdio.h>\n#include <stdlib.h>\n\nint cmp_desc(const void *a, const void *b) {\n  int x = *(const int*)a, y = *(const int*)b;\n  return (y > x) - (y < x);\n}\n\nint main(void) {\n  int a[] = {3, 9, 1, 6};\n  qsort(a, 4, sizeof(a[0]), cmp_desc);\n  printf("%d %d %d %d\\n", a[0], a[1], a[2], a[3]);\n  return 0;\n}',
            solutionExplanation: 'Flipping (y > x) - (y < x) puts larger values first without overflow risk.'
          },
          mcqs: [
            { q: 'Why can return *(int*)a - *(int*)b; break inside a qsort comparator?', opts: ['Too slow', 'Signed integer subtraction can overflow for extreme values (e.g. INT_MIN - 1)', 'Wrong return type', 'Only works on floats'], ans: 1, exp: '(x > y) - (x < y) never overflows.' },
            { q: 'Which header declares qsort() and bsearch()?', opts: ['<stdio.h>', '<string.h>', '<stdlib.h>', '<algorithm>'], ans: 2, exp: 'Both generic C sorting and binary search live in <stdlib.h>.' },
            { q: 'Can you dereference a void* directly without casting?', opts: ['Yes, yields 1 byte', 'No, compiler does not know target type size', 'Yes with -Wall', 'Only on 64-bit'], ans: 1, exp: 'void* has incomplete target type; cast to a typed pointer before dereferencing.' },
            { q: 'Which return value from qsort comparator means "first argument comes before second"?', opts: ['Positive (> 0)', 'Zero (0)', 'Negative (< 0)', 'NULL'], ans: 2, exp: 'Negative indicates a < b, 0 means equal, positive means a > b.' },
            { q: 'Does bsearch() require the array to already be sorted with the same comparator?', opts: ['No', 'Yes, unsorted input yields undefined/wrong lookups', 'Sorts automatically', 'Only for strings'], ans: 1, exp: 'Binary search requires sorted order.' }
          ]
        },
        {
          id: 'c-error-handling',
          title: 'Error Handling, errno, perror & Guard Patterns',
          chapterTitle: 'Chapter 5: Memory & Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['Return error codes', 'errno & strerror()', 'perror()', 'goto cleanup pattern'],
          shortSummary: 'Handle runtime failures deterministically in C using status codes, errno checks, and single-exit cleanup blocks.',
          whyImportant: 'C has no try/catch exceptions—ignoring return values from fopen/malloc/strtol silently corrupts programs.',
          realWorldUse: 'Linux kernel error cleanup (`goto err_free`), safe integer parsing (`strtol`), and POSIX syscalls.',
          explanation: [
            'C signals failures through return values (NULL for fopen/malloc, negative int for POSIX syscalls) and sets thread-local errno.',
            'Unlike atoi() (which returns 0 silently on invalid "abc"), strtol() sets endptr and errno so callers validate every digit.'
          ],
          howItWorks: 'Check return values immediately, inspect errno only after an API fails, and clean resources cleanly using a shared goto cleanup label.',
          syntax: 'errno = 0;\nlong v = strtol(s, &end, 10);\nif (errno != 0 || end == s || *end != \'\\0\') { /* invalid */ }',
          keyRules: ['Always inspect return values of malloc, fopen, and strtol before proceeding.', 'Never use atoi() on untrusted input—use strtol()/strtod().', 'Use goto cleanup; only downward for shared resource teardown.'],
          commonMistakes: ['Checking errno before calling a function or when the function succeeded.', 'Ignoring fopen NULL and immediately calling fgets -> crash.'],
          terminology: [
            { term: 'errno', definition: 'Thread-local error integer defined in <errno.h> populated when standard/POSIX calls fail.' },
            { term: 'strtol', definition: 'Safe string-to-long parser reporting invalid trailing characters via endptr.' }
          ],
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <errno.h>\n\nint parse_port(const char *s, int *out) {\n  errno = 0;\n  char *end = NULL;\n  long val = strtol(s, &end, 10);\n  if (errno != 0 || end == s || *end != \'\\0\' || val < 1 || val > 65535) return -1;\n  *out = (int)val;\n  return 0;\n}\n\nint main(void) {\n  int port = 0;\n  printf("ok=%d port=%d bad=%d\\n", parse_port("8080", &port), port, parse_port("80x", &port));\n  return 0;\n}',
          expectedOutput: 'ok=0 port=8080 bad=-1',
          lineByLine: [
            { line: 'long val = strtol(s, &end, 10);', explanation: 'Parses base-10 integer and stores first non-digit char in end.' },
            { line: '*end != \'\\0\'', explanation: 'Rejects partial strings like "80x" cleanly.' },
            { line: 'return -1;', explanation: 'Signals failure via explicit status code.' }
          ],
          exercise: {
            title: 'Safe Divide Guard',
            question: 'Write int safe_div(int a, int b, int *out) returning -1 when b==0 and 0 otherwise; print status for (10,2) and (10,0): "0:5 -1".',
            requirements: ['Guard b == 0 cleanly', 'Store quotient via *out'],
            starterCode: '#include <stdio.h>\n\nint safe_div(int a, int b, int *out) {\n  // Guard and divide\n  return -1;\n}\n\nint main(void) {\n  int out = 0;\n  int s1 = safe_div(10, 2, &out);\n  int s2 = safe_div(10, 0, &out);\n  printf("%d:%d %d\\n", s1, out, s2);\n  return 0;\n}',
            hint: 'if (b == 0 || !out) return -1; *out = a / b; return 0;',
            testCases: [{ input: '(none)', expectedOutput: '0:5 -1' }],
            solutionCode: '#include <stdio.h>\n\nint safe_div(int a, int b, int *out) {\n  if (b == 0 || !out) return -1;\n  *out = a / b;\n  return 0;\n}\n\nint main(void) {\n  int out = 0;\n  int s1 = safe_div(10, 2, &out);\n  int s2 = safe_div(10, 0, &out);\n  printf("%d:%d %d\\n", s1, out, s2);\n  return 0;\n}',
            solutionExplanation: 'Checking b == 0 before division avoids SIGFPE crashes and returns -1 cleanly.'
          },
          mcqs: [
            { q: 'Why should production C code avoid atoi("abc") for parsing config numbers?', opts: ['Too slow', 'Returns 0 without reporting whether input was invalid or overflowed', 'Allocates memory', 'Deprecated in C89'], ans: 1, exp: 'strtol() reports overflow via errno and trailing characters via endptr.' },
            { q: 'Where is goto widely considered clean idiomatic C?', opts: ['Jumping backwards inside math loops', 'Downward cleanup chain freeing resources at function exit', 'Replacing switch', 'Replacing functions'], ans: 1, exp: 'Downward goto cleanup prevents duplicated free()/fclose() blocks across multiple error checks.' },
            { q: 'When is errno guaranteed to reflect the error of a failed call?', opts: ['Always even on success', 'Immediately after a function that documents setting errno on failure', 'After printf()', 'Only at program start'], ans: 1, exp: 'Successful calls are not required to reset errno; reset errno = 0 beforehand if needed.' },
            { q: 'What header defines strerror()?', opts: ['<errno.h>', '<string.h>', '<stdio.h>', '<stdlib.h>'], ans: 1, exp: 'strerror(errnum) lives in <string.h>, while perror() lives in <stdio.h>.' },
            { q: 'Does standard C have try/catch exceptions?', opts: ['Yes in C17', 'No—errors propagate via return codes and out-params', 'Only for malloc', 'Only on Linux'], ans: 1, exp: 'C intentionally omits exception unwinding.' }
          ]
        },
        {
          id: 'c-file-bitwise',
          title: 'Bitwise Flags, Header Guards & FILE* Handling',
          chapterTitle: 'Chapter 5: Memory & Pointers',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['FILE* fopen/fclose', 'fread/fwrite binary I/O', 'Bitwise & | ^ ~ << >>', 'Header #ifndef guards'],
          shortSummary: 'Persist binary/text streams with fopen/fclose and pack compact hardware flags using bitwise operators.',
          whyImportant: 'Unclosed FILE* descriptors leak OS file handles; bitwise operations control hardware pins and flags at single-bit granularity.',
          realWorldUse: 'Log writers, binary serialized structs, network headers, and embedded GPIO registers.',
          explanation: [
            'fopen(path, mode) returns NULL on failure—always check if (!fp) before calling fprintf, fgets, fread, or fwrite, and close every opened handle with fclose(fp).',
            'Bitwise operators manipulate individual bits directly: OR (|) sets bits, AND (&) masks/tests bits, XOR (^) toggles bits, and ~ inverts bits.'
          ],
          howItWorks: 'fopen reserves an OS file descriptor wrapped in stdio buffering; closing flushes buffered writes to disk.',
          syntax: 'FILE *fp = fopen("data.txt", "r");\nif (!fp) return -1;\n/* read/write */\nfclose(fp);',
          keyRules: ['Check fp != NULL immediately after fopen().', 'Close every opened FILE* with fclose(fp).', 'Use unsigned integers for bitwise shifts (shifting signed negative ints is UB).'],
          commonMistakes: ['Shifting signed int left into the sign bit.', 'Using text mode "w" instead of binary "wb" for binary structs on Windows.'],
          terminology: [
            { term: 'Include Guard', definition: '#ifndef FILE_H / #define FILE_H preventing multiple struct redefinitions.' },
            { term: 'Bit Mask', definition: 'Binary pattern used with & or | to isolate or flip specific bits.' }
          ],
          code: '#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n  uint8_t flags = 0;\n  flags |= (1u << 2);   // Set bit 2 (4)\n  flags |= (1u << 0);   // Set bit 0 (1)\n  flags ^= (1u << 2);   // Toggle bit 2 off\n  printf("flags=%u bit0=%u\\n", flags, flags & 1u);\n  return 0;\n}',
          expectedOutput: 'flags=1 bit0=1',
          lineByLine: [
            { line: 'flags |= (1u << 2);', explanation: 'Sets bit 2 -> decimal 4.' },
            { line: 'flags |= (1u << 0);', explanation: 'Sets bit 0 -> decimal 5.' },
            { line: 'flags ^= (1u << 2);', explanation: 'XOR clears bit 2 -> leaves decimal 1.' }
          ],
          exercise: {
            title: 'Even/Odd Bitwise Test & Power of 2',
            question: 'Write int is_pow2(unsigned n) using (n > 0) && ((n & (n - 1)) == 0), printing results for 16 and 18: "1 0".',
            requirements: ['Use bitwise & without loops'],
            starterCode: '#include <stdio.h>\n\nint is_pow2(unsigned n) {\n  // Single-expression bitwise check\n  return 0;\n}\n\nint main(void) {\n  printf("%d %d\\n", is_pow2(16), is_pow2(18));\n  return 0;\n}',
            hint: 'return n > 0 && (n & (n - 1)) == 0;',
            testCases: [{ input: '(none)', expectedOutput: '1 0' }],
            solutionCode: '#include <stdio.h>\n\nint is_pow2(unsigned n) {\n  return n > 0 && (n & (n - 1)) == 0;\n}\n\nint main(void) {\n  printf("%d %d\\n", is_pow2(16), is_pow2(18));\n  return 0;\n}',
            solutionExplanation: 'n & (n - 1) clears the lowest set bit; powers of two have exactly one set bit so the result is 0.'
          },
          mcqs: [
            { q: 'Which expression toggles bit k of unsigned int flags?', opts: ['flags |= (1u << k)', 'flags &= ~(1u << k)', 'flags ^= (1u << k)', 'flags = 1u << k'], ans: 2, exp: 'XOR with 1 flips the target bit while leaving other bits unchanged.' },
            { q: 'Which fopen mode opens a binary file for writing/overwriting cleanly across Windows and Linux?', opts: ['"w"', '"wb"', '"r+"', '"a"'], ans: 1, exp: '"wb" prevents newline CR/LF translation on Windows binary streams.' },
            { q: 'Why place #ifndef MY_H / #define MY_H / #endif in every header file?', opts: ['Encrypts code', 'Prevents double inclusion errors when multiple headers include the same file', 'Speeds up runtime', 'Required by printf'], ans: 1, exp: 'Include guards ensure struct/typedef definitions are parsed once per translation unit.' },
            { q: 'Why prefer unsigned types for bitwise shifting (<< and >>)?', opts: ['Right-shifting negative signed ints is implementation-defined and left-shifting into sign bit is UB', 'Unsigned shifts are twice as wide', 'Signed ints cannot shift', 'No difference'], ans: 0, exp: 'ISO C leaves bit shifts on negative values risky; unsigned shifts are clean logical shifts.' },
            { q: 'What returns from fopen() when permissions are denied or file is missing in "r" mode?', opts: ['EOF', '-1', 'NULL', '0'], ans: 2, exp: 'fopen returns NULL pointer on failure.' }
          ]
        }
      ]
    },
    {
      id: 'c-m4-advanced',
      title: 'Module 4: Dynamic Memory, Libraries, Concurrency & Production C',
      description: 'Headers/macros, dynamic malloc/realloc, CLI args, regex/time, POSIX threads, SQLite/JSON C, testing, and debugging.',
      topics: [
        {
          id: 'c-modules-headers',
          title: 'Multi-File Modular C, Headers & Static Linkage',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['.h declarations vs .c definitions', 'Header guards', 'extern globals', 'Makefiles / CMake'],
          shortSummary: 'Organize multi-file C applications cleanly with .h interface headers, .c implementation units, and build rules.',
          whyImportant: 'Large C repositories fail linker checks immediately if definitions accidentally live inside .h headers.',
          realWorldUse: 'Modular libraries (math_utils.h + math_utils.c) compiled and linked cleanly across projects.',
          explanation: [
            'Headers (.h) should hold ONLY struct definitions, typedefs, enums, function prototypes, and static inline tiny helpers—never non-inline function bodies or non-extern variable definitions.',
            'Compiling multiple .c units separately and linking them keeps incremental builds fast.'
          ],
          howItWorks: 'gcc -c a.c && gcc -c b.c && gcc a.o b.o -o app links resolved symbols across translation units.',
          syntax: '#ifndef RING_H\n#define RING_H\nvoid ring_init(void);\n#endif',
          keyRules: ['Never put global variable definitions inside .h files (put extern there, define once in .c).', 'Always guard headers with #ifndef ... #endif.', 'Mark internal module helpers static in .c files.'],
          commonMistakes: ['Defining int counter = 0; inside common.h included by two .c files ("multiple definition" linker error).', 'Missing include guard causing redefinition errors.'],
          terminology: [
            { term: 'ODR / Multiple Definition', definition: 'Linker error triggered when two .o files define the same non-static global symbol.' },
            { term: 'Include Guard', definition: 'Preprocessor wrapper ensuring a header parses once per .c unit.' }
          ],
          code: '#include <stdio.h>\n\n/* Simulated header prototype + static module state */\nstatic int module_calls = 0;\nint next_seq(void) { return ++module_calls; }\n\nint main(void) {\n  printf("seq=%d,%d\\n", next_seq(), next_seq());\n  return 0;\n}',
          expectedOutput: 'seq=1,2',
          lineByLine: [
            { line: 'static int module_calls = 0;', explanation: 'Module-private internal state hidden from other translation units.' },
            { line: 'int next_seq(void)', explanation: 'Public API function advancing internal sequence.' }
          ],
          exercise: {
            title: 'Counter API with Internal State',
            question: 'Write static int ticks = 0 with void tick(void) incrementing ticks by 2 and int get_ticks(void); call tick() twice and print "4".',
            requirements: ['Keep ticks file-private with static'],
            starterCode: '#include <stdio.h>\n\n// Add static ticks, tick(), get_ticks()\n\nint main(void) {\n  // Call tick twice and print\n  return 0;\n}',
            hint: 'static int ticks = 0; void tick(void) { ticks += 2; } int get_ticks(void) { return ticks; }',
            testCases: [{ input: '(none)', expectedOutput: '4' }],
            solutionCode: '#include <stdio.h>\n\nstatic int ticks = 0;\nvoid tick(void) { ticks += 2; }\nint get_ticks(void) { return ticks; }\n\nint main(void) {\n  tick();\n  tick();\n  printf("%d\\n", get_ticks());\n  return 0;\n}',
            solutionExplanation: 'Keeping ticks static enforces module encapsulation while public accessors control mutation.'
          },
          mcqs: [
            { q: 'What linker error occurs if two .c files include a header defining int g_count = 0;?', opts: ['Undefined reference', 'Multiple definition of g_count', 'Stack overflow', 'Syntax error'], ans: 1, exp: 'Every .c file generates its own global definition unless extern is used in the header.' },
            { q: 'Where should extern int g_count; go vs int g_count = 0;?', opts: ['Both in .h', 'extern in .h, actual definition once in .c', 'Both in .c', 'Only in main'], ans: 1, exp: 'Header declares extern; one .c file allocates storage.' },
            { q: 'Why do C developers wrap headers in #ifndef FOO_H?', opts: ['Compresses header', 'Prevents duplicate declaration errors on diamond includes', 'Enables debugging', 'Speeds up runtime'], ans: 1, exp: 'Multiple indirect includes parse safely only once per translation unit.' },
            { q: 'Which flag builds an object file without invoking the linker?', opts: ['-o', '-c', '-Wall', '-lm'], ans: 1, exp: 'gcc -c emits .o object files.' },
            { q: 'What does static inline int min_int(int a, int b) inside a header safely allow?', opts: ['Inlining fast helpers without multiple-definition linker conflicts', 'Mutating global variables', 'Bypassing type checks', 'Dynamic dispatch'], ans: 0, exp: 'static inline gives internal linkage per unit while allowing zero-call overhead.' }
          ]
        },
        {
          id: 'c-preprocessor-macros',
          title: 'Preprocessor Directives, Macros & Conditional Compilation',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['#define function macros', 'Parenthesis pitfalls', '#ifdef / #ifndef OS checks', 'Token pasting & stringize'],
          shortSummary: 'Write safe function-like macros, parenthesizing arguments cleanly, and gate platform-specific code with #ifdef.',
          whyImportant: 'Unparenthesized macros like SQR(1+2) expand to 1+2*1+2 = 5 instead of 9, a notorious C bug.',
          realWorldUse: 'OS portability (#ifdef _WIN32), debug-only logging macros, and compile-time static assertions.',
          explanation: [
            'The preprocessor runs pure text substitution before parsing C syntax. Every parameter and entire macro expression MUST be wrapped in parentheses: #define MAX(a, b) ((a) > (b) ? (a) : (b)).',
            'Never pass side-effect expressions like MAX(i++, j) because macros evaluate arguments multiple times—use static inline functions instead when side effects are possible.'
          ],
          howItWorks: '#ifdef / #elif / #endif prune unused platform code before compilation starts.',
          syntax: '#define ARRAY_LEN(a) (sizeof(a) / sizeof((a)[0]))\n#ifdef DEBUG\n  #define LOG(msg) puts(msg)\n#else\n  #define LOG(msg) ((void)0)\n#endif',
          keyRules: ['Wrap every macro parameter AND the outer macro body in parentheses.', 'Never pass i++ into a multi-evaluation macro.', 'Wrap multi-statement macros inside do { ... } while (0).'],
          commonMistakes: ['Writing #define SQ(x) x * x and calling SQ(2 + 3) -> 2 + 3 * 2 + 3 = 11.', 'Using macro instead of inline function when side effects occur.'],
          terminology: [
            { term: 'do { ... } while (0)', definition: 'Standard idiom allowing multi-statement macros to behave safely inside unbraced if/else.' },
            { term: 'Stringizing (#)', definition: 'Macro operator converting a token argument into a C string literal.' }
          ],
          code: '#include <stdio.h>\n\n#define SQR(x) ((x) * (x))\n#define ARR_LEN(a) (sizeof(a) / sizeof((a)[0]))\n\nint main(void) {\n  int data[5] = {1, 2, 3, 4, 5};\n  printf("sqr=%d len=%zu\\n", SQR(2 + 3), ARR_LEN(data));\n  return 0;\n}',
          expectedOutput: 'sqr=25 len=5',
          lineByLine: [
            { line: '#define SQR(x) ((x) * (x))', explanation: 'Parentheses force ((2 + 3) * (2 + 3)) -> 25.' },
            { line: '#define ARR_LEN(a)', explanation: 'Macro computes array count safely at compile time.' }
          ],
          exercise: {
            title: 'Parenthesized CLAMP Macro',
            question: 'Write #define MIN(a,b) (((a) < (b)) ? (a) : (b)) and evaluate MIN(4 + 3, 5 + 1) -> "6".',
            requirements: ['Fully parenthesize macro parameters and outer result'],
            starterCode: '#include <stdio.h>\n\n// Define MIN(a, b)\n\nint main(void) {\n  printf("%d\\n", MIN(4 + 3, 5 + 1));\n  return 0;\n}',
            hint: '#define MIN(a, b) (((a) < (b)) ? (a) : (b))',
            testCases: [{ input: '(none)', expectedOutput: '6' }],
            solutionCode: '#include <stdio.h>\n\n#define MIN(a, b) (((a) < (b)) ? (a) : (b))\n\nint main(void) {\n  printf("%d\\n", MIN(4 + 3, 5 + 1));\n  return 0;\n}',
            solutionExplanation: 'Parentheses ensure 7 < 6 evaluates cleanly and returns 6.'
          },
          mcqs: [
            { q: 'With #define MUL(a,b) a * b, what does MUL(2 + 1, 4) evaluate to?', opts: ['12', '6', '9', 'Compile error'], ans: 1, exp: 'Text expansion produces 2 + 1 * 4 = 2 + 4 = 6!' },
            { q: 'Why wrap multi-line statement macros inside do { ... } while (0)?', opts: ['Loops forever', 'Allows a trailing semicolon without breaking if(...) MACRO(); else ...', 'Optimizes loops', 'Runs faster'], ans: 1, exp: 'Without do-while(0), an unbraced if/else breaks on the trailing semicolon.' },
            { q: 'Why can SQR(i++) produce unexpected behavior?', opts: ['Preprocessor replaces x twice -> ((i++) * (i++)) increments i twice', '++ forbidden in macros', 'Overflow', 'Syntax error'], ans: 0, exp: 'Macro arguments are substituted verbatim, causing double side effects.' },
            { q: 'Which directive disables a block unconditionally regardless of nested /* */ comments?', opts: ['#mute', '#if 0 ... #endif', '#skip', '/*# #*/'], ans: 1, exp: '#if 0 cleanly excludes code containing /* */ comments.' },
            { q: 'What does _Static_assert (C11) allow that macros cannot cleanly check?', opts: ['Compile-time validation of struct sizeof constraints', 'Runtime user input check', 'Dynamic malloc size', 'Network speed'], ans: 0, exp: '_Static_assert checks compile-time invariants directly during compilation.' }
          ]
        },
        {
          id: 'c-cli-args',
          title: 'Command-Line Arguments (argc, argv)',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['int main(int argc, char *argv[])', 'Program name argv[0]', 'Bounds checks argc < 2', 'Flag parsing'],
          shortSummary: 'Read shell flags, filenames, and parameters passed on startup via argc and argv.',
          whyImportant: 'UNIX CLI programs (grep, cp, git) receive every flag and target path through argv.',
          realWorldUse: 'CLI build tools, log analyzers, and UNIX pipeline filters.',
          explanation: [
            'When OS launches a C program, main(int argc, char *argv[]) receives argument count argc (>= 1) and array of C-strings argv, where argv[0] is the command name and argv[argc] is guaranteed NULL.',
            'Always inspect argc BEFORE accessing argv[1] or argv[2] to avoid reading NULL/out-of-bounds!'
          ],
          howItWorks: 'Shell splits command-line arguments and copies strings into process startup memory.',
          syntax: 'int main(int argc, char *argv[]) {\n  if (argc < 2) { fprintf(stderr, "Usage: %s <arg>\\n", argv[0]); return 1; }\n}',
          keyRules: ['Always check argc > idx before reading argv[idx].', 'argv[0] holds the executable name; user args start at argv[1].', 'Print usage errors to stderr and return non-zero on bad flags.'],
          commonMistakes: ['Reading argv[1] unconditionally even when argc == 1 (NULL dereference!).', 'Using == instead of strcmp() on argv flags like "-v".'],
          terminology: [
            { term: 'argc', definition: 'Argument count passed to main (>= 1).' },
            { term: 'argv', definition: 'NULL-terminated array of C strings holding command-line tokens.' }
          ],
          code: '#include <stdio.h>\n#include <string.h>\n\nint process_args(int argc, const char *argv[]) {\n  int verbose = 0;\n  for (int i = 1; i < argc; i++) {\n    if (strcmp(argv[i], "-v") == 0) verbose = 1;\n  }\n  return verbose;\n}\n\nint main(void) {\n  const char *mock[] = {"app", "-v", "file.txt"};\n  printf("verbose=%d\\n", process_args(3, mock));\n  return 0;\n}',
          expectedOutput: 'verbose=1',
          lineByLine: [
            { line: 'for (int i = 1; i < argc; i++)', explanation: 'Skips argv[0] program name and inspects flags safely.' },
            { line: 'strcmp(argv[i], "-v") == 0', explanation: 'Detects flag cleanly with strcmp.' }
          ],
          exercise: {
            title: 'Count User CLI Flags',
            question: 'Write int count_flags(int argc, const char *argv[]) counting entries after index 0 starting with \'-\'; for {"app","-a","in","-b"} print "2".',
            requirements: ['Start loop at index 1', 'Check argv[i][0] == \'-\''],
            starterCode: '#include <stdio.h>\n\nint count_flags(int argc, const char *argv[]) {\n  // Count leading -\n  return 0;\n}\n\nint main(void) {\n  const char *args[] = {"app", "-a", "in", "-b"};\n  printf("%d\\n", count_flags(4, args));\n  return 0;\n}',
            hint: 'for (int i = 1; i < argc; i++) if (argv[i][0] == \'-\') cnt++;',
            testCases: [{ input: '(none)', expectedOutput: '2' }],
            solutionCode: '#include <stdio.h>\n\nint count_flags(int argc, const char *argv[]) {\n  int cnt = 0;\n  for (int i = 1; i < argc; i++) {\n    if (argv[i][0] == \'-\') cnt++;\n  }\n  return cnt;\n}\n\nint main(void) {\n  const char *args[] = {"app", "-a", "in", "-b"};\n  printf("%d\\n", count_flags(4, args));\n  return 0;\n}',
            solutionExplanation: 'Inspects indices 1..argc-1 and counts "-a" and "-b".'
          },
          mcqs: [
            { q: 'When invoking ./app alpha beta, what are argc and argv[1]?', opts: ['argc=2, argv[1]="beta"', 'argc=3, argv[1]="alpha"', 'argc=2, argv[1]="alpha"', 'argc=3, argv[1]="./app"'], ans: 1, exp: 'argv[0]="./app", argv[1]="alpha", argv[2]="beta", so argc=3.' },
            { q: 'What is guaranteed at index argv[argc] by ISO C?', opts: ['Garbage', 'NULL pointer', 'Empty string ""', '"EOF"'], ans: 1, exp: 'argv[argc] is always a NULL pointer.' },
            { q: 'Why check if (argc < 2) before touching argv[1]?', opts: ['Saves CPU', 'Prevents passing NULL to strcmp/strtol and crashing', 'Only needed in C89', 'Prints argv[0] faster'], ans: 1, exp: 'When no args are passed, argv[1] is NULL.' },
            { q: 'How should CLI argument usage errors be exited?', opts: ['return 0', 'Print to stderr and return non-zero (e.g. 1)', 'Call printf("")', 'Infinite wait'], ans: 1, exp: 'Non-zero exit status notifies shell scripts that invocation failed.' },
            { q: 'How do you parse a numeric CLI argument argv[1] reliably?', opts: ['Cast (int)argv[1]', 'strtol(argv[1], &end, 10) with validation', 'atoi without checks', 'scanf'], ans: 1, exp: 'strtol converts string digits cleanly with error detection.' }
          ]
        },
        {
          id: 'c-date-time',
          title: 'Date, Time (<time.h>) & Benchmarking',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 6,
          subtopics: ['time_t & time(NULL)', 'localtime & struct tm', 'strftime formatting', 'clock_gettime / clock()'],
          shortSummary: 'Work with epoch timestamps, struct tm breakdown, strftime formatting, and monotonic timers in C.',
          whyImportant: 'Wait timeouts, log ISO timestamps, and microbenchmarks require understanding epoch time vs monotonic clocks.',
          realWorldUse: 'Rotating log filenames, JWT expiry validation, and latency profiling.',
          explanation: [
            '<time.h> represents UNIX epoch seconds as time_t and calendar fields in struct tm (note: tm_year is years since 1900 and tm_mon is 0–11!).',
            'Use strftime to format struct tm safely into strings, and clock() or C11 timespec_get / POSIX clock_gettime(CLOCK_MONOTONIC) for elapsed timing.'
          ],
          howItWorks: 'gmtime() converts epoch to UTC struct tm; localtime() applies system TZ rules.',
          syntax: 'time_t now = time(NULL);\nstruct tm *utc = gmtime(&now);\nchar buf[32];\nstrftime(buf, sizeof(buf), "%Y-%m-%d", utc);',
          keyRules: ['In struct tm, tm_year stores (year - 1900) and tm_mon is 0-indexed (0 = January)!', 'Use CLOCK_MONOTONIC / monotonic clocks for elapsed durations (never wall-clock time which can jump on NTP!).', 'Prefer gmtime_r/localtime_r (POSIX) where thread safety matters because gmtime shares static storage.'],
          commonMistakes: ['Printing tm->tm_year directly (shows 126 instead of 2026!) or tm_mon without +1.', 'Calling gmtime() twice before copying the first static struct tm*.'],
          terminology: [
            { term: 'time_t', definition: 'Arithmetic epoch timestamp typically measuring seconds since 1970-01-01 UTC.' },
            { term: 'strftime', definition: 'Bounded calendar formatter converting struct tm into custom date strings.' }
          ],
          code: '#include <stdio.h>\n#include <time.h>\n\nint main(void) {\n  struct tm dt = { .tm_year = 2026 - 1900, .tm_mon = 11, .tm_mday = 11 };\n  char buf[32];\n  strftime(buf, sizeof(buf), "%Y-%m-%d", &dt);\n  printf("Date=%s\\n", buf);\n  return 0;\n}',
          expectedOutput: 'Date=2026-12-11',
          lineByLine: [
            { line: '.tm_year = 2026 - 1900, .tm_mon = 11', explanation: 'tm_year is offset from 1900; tm_mon 11 represents December.' },
            { line: 'strftime(buf, sizeof(buf), "%Y-%m-%d", &dt);', explanation: 'Formats YYYY-MM-DD cleanly into buf.' }
          ],
          exercise: {
            title: 'ISO Month Day Formatter',
            question: 'Construct struct tm for 2025-01-15 (.tm_year = 125, .tm_mon = 0, .tm_mday = 15) and format "%Y-%m-%d" -> "2025-01-15".',
            requirements: ['Use strftime with <time.h>', 'Zero-initialize unused fields via designated initializers'],
            starterCode: '#include <stdio.h>\n#include <time.h>\n\nint main(void) {\n  struct tm dt = { .tm_year = 125, .tm_mon = 0, .tm_mday = 15 };\n  char out[16];\n  // Format and print\n  return 0;\n}',
            hint: 'strftime(out, sizeof(out), "%Y-%m-%d", &dt); printf("%s\\n", out);',
            testCases: [{ input: '(none)', expectedOutput: '2025-01-15' }],
            solutionCode: '#include <stdio.h>\n#include <time.h>\n\nint main(void) {\n  struct tm dt = { .tm_year = 125, .tm_mon = 0, .tm_mday = 15 };\n  char out[16];\n  strftime(out, sizeof(out), "%Y-%m-%d", &dt);\n  printf("%s\\n", out);\n  return 0;\n}',
            solutionExplanation: 'tm_year=125 adds 1900->2025, tm_mon=0 formats 01.'
          },
          mcqs: [
            { q: 'What value does struct tm.tm_year hold for year 2026?', opts: ['2026', '26', '126', '20260'], ans: 2, exp: 'tm_year counts years since 1900 (2026 - 1900 = 126).' },
            { q: 'Which tm_mon number represents January in <time.h>?', opts: ['1', '0', '12', '-1'], ans: 1, exp: 'tm_mon runs 0..11 cleanly matching month lookup arrays.' },
            { q: 'Why are monotonic clocks better than wall-clock time() for measuring request latency?', opts: ['Wall clock can jump backwards on NTP sync or DST changes', 'time() does not exist on Windows', 'Monotonic clocks use fewer bits', 'Wall clock only tracks days'], ans: 0, exp: 'Monotonic clocks always tick forward uniformly.' },
            { q: 'What thread-safety pitfall exists with standard gmtime() / localtime()?', opts: ['Memory leak', 'Returns pointer to shared static struct overwritten by subsequent calls', 'Takes hours to run', 'Only handles 1999'], ans: 1, exp: 'Multiple threads calling gmtime() overwrite each other unless gmtime_r/gmtime_s is used.' },
            { q: 'Which function computes elapsed CPU ticks between two clock() timestamps?', opts: ['clock() - start / CLOCKS_PER_SEC', '(double)(end - start) / CLOCKS_PER_SEC', 'time_diff()', 'strftime()'], ans: 1, exp: 'Subtract clock_t values and cast to double before dividing by CLOCKS_PER_SEC.' }
          ]
        },
        {
          id: 'c-regex-parsing',
          title: 'Pattern Matching, ctype.h & POSIX Regex in C',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['<ctype.h> character classes', 'Hand-written scanners', 'POSIX <regex.h> regcomp/regexec', 'PCRE2 overview'],
          shortSummary: 'Validate formatted text using <ctype.h> deterministic scanners and POSIX <regex.h> compilation.',
          whyImportant: 'ISO C omits built-in regex—knowing lightweight <ctype.h> state scanners and POSIX regcomp/regexec solves validation cleanly.',
          realWorldUse: 'Validating IP addresses, log timestamps, CLI tokens, and lightweight protocols.',
          explanation: [
            'Most lightweight C parsers run faster and safer with explicit <ctype.h> checks (isdigit, isalpha, isalnum) casting char to (unsigned char) first.',
            'On POSIX systems, <regex.h> compiles patterns once via regcomp(), tests matches with regexec(), and frees compiled buffers via regfree().'
          ],
          howItWorks: 'Scanning character-by-character visits each byte once in deterministic O(n) time without backtracking ReDoS risk.',
          syntax: 'int is_hex_digit(unsigned char c) { return isxdigit(c); }',
          keyRules: ['Always cast char to (unsigned char) when passing to <ctype.h> functions!', 'ISO C standard library does not include regex—POSIX provides <regex.h>; portable parsers use <ctype.h> or PCRE2.', 'Always free compiled regex_t with regfree() to avoid leaks.'],
          commonMistakes: ['Passing signed char directly into isdigit(s[i]) (undefined behavior for bytes > 127).', 'Calling regcomp inside a tight inner loop instead of compiling once.'],
          terminology: [
            { term: 'Scanner / Lexer', definition: 'Single-pass character loop classifying tokens deterministically.' },
            { term: 'ReDoS', definition: 'Catastrophic regex backtracking slowdown triggered by nested quantifiers.' }
          ],
          code: '#include <stdio.h>\n#include <ctype.h>\n\nint is_valid_id(const char *s) {\n  if (!s || !isalpha((unsigned char)s[0])) return 0;\n  for (int i = 1; s[i]; i++) {\n    if (!isalnum((unsigned char)s[i]) && s[i] != \'_\') return 0;\n  }\n  return 1;\n}\n\nint main(void) {\n  printf("ok=%d bad=%d\\n", is_valid_id("user_2"), is_valid_id("2bad"));\n  return 0;\n}',
          expectedOutput: 'ok=1 bad=0',
          lineByLine: [
            { line: 'isalpha((unsigned char)s[0])', explanation: 'Verifies first character is alphabetic safely.' },
            { line: '!isalnum((unsigned char)s[i]) && s[i] != \'_\'', explanation: 'Subsequent bytes allow alphanumeric or underscore.' }
          ],
          exercise: {
            title: 'PIN Digit Validator',
            question: 'Write int is_pin(const char *s) returning 1 iff s has exactly 4 ASCII digits; print results for "4829" and "48a9" -> "1 0".',
            requirements: ['Use isdigit((unsigned char)...) from <ctype.h>', 'Check exact length 4'],
            starterCode: '#include <stdio.h>\n#include <ctype.h>\n\nint is_pin(const char *s) {\n  // Check exactly 4 digits\n  return 0;\n}\n\nint main(void) {\n  printf("%d %d\\n", is_pin("4829"), is_pin("48a9"));\n  return 0;\n}',
            hint: 'Loop i from 0; fail if !isdigit((unsigned char)s[i]); check i == 4 at end.',
            testCases: [{ input: '(none)', expectedOutput: '1 0' }],
            solutionCode: '#include <stdio.h>\n#include <ctype.h>\n\nint is_pin(const char *s) {\n  if (!s) return 0;\n  int i = 0;\n  for (; s[i] != \'\\0\'; i++) {\n    if (!isdigit((unsigned char)s[i])) return 0;\n  }\n  return i == 4;\n}\n\nint main(void) {\n  printf("%d %d\\n", is_pin("4829"), is_pin("48a9"));\n  return 0;\n}',
            solutionExplanation: 'Single-pass loop guarantees all characters are digits and total count equals 4.'
          },
          mcqs: [
            { q: 'Why must s[i] be cast to (unsigned char) before passing to isalpha() / isdigit()?', opts: ['Compiler error otherwise', 'Negative signed char values cause undefined behavior in ctype lookup tables', 'Converts lowercase to uppercase', 'Faster CPU pipeline'], ans: 1, exp: '<ctype.h> requires values representable as unsigned char or EOF.' },
            { q: 'Which header provides regcomp() and regexec() on POSIX platforms?', opts: ['<string.h>', '<regex.h>', '<re.h>', '<ctype.h>'], ans: 1, exp: 'POSIX specifies <regex.h> (note MSVC/Windows lacks built-in regex.h).' },
            { q: 'Why are hand-written <ctype.h> state loops often chosen over regex in C?', opts: ['Guaranteed O(n) speed, portable across Windows/Linux/embedded, zero heap allocations', 'Regex is illegal in C', 'Hand loops ignore NUL bytes', 'Produces smaller floats'], ans: 0, exp: 'Deterministic scanners avoid allocation and backtracking vulnerabilities.' },
            { q: 'Which POSIX function frees memory allocated by regcomp()?', opts: ['free()', 'regfree()', 'regclear()', 'fclose()'], ans: 1, exp: 'regfree(&compiled) releases compiled regex buffers.' },
            { q: 'What does isalnum(\'_\') return?', opts: ['Non-zero (true)', '0 (false)', '-1', 'EOF'], ans: 1, exp: 'Underscore is punctuation, not alphanumeric, so check s[i] == \'_\' explicitly.' }
          ]
        },
        {
          id: 'c-ds-linked-stack',
          title: 'Data Structures in C: Linked Lists & Stacks',
          chapterTitle: 'Chapter 7: Memory & Systems',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['Self-referential struct Node', 'Prepending / traversing', 'Array-backed stack', 'Proper node cleanup'],
          shortSummary: 'Build singly linked lists and fixed/dynamic LIFO stacks cleanly in C with zero memory leaks.',
          whyImportant: 'Since C omits STL/Collections, engineers write custom linked lists, ring queues, and stacks regularly.',
          realWorldUse: 'OS ready queues, Linux list_head intrusive lists, and expression evaluators.',
          explanation: [
            'A struct cannot embed itself directly (infinite size!), so linked structures store a pointer struct Node *next.',
            'Array-backed stacks store top index and buffer[CAP], giving better cache locality than per-node malloc when capacity is bounded.'
          ],
          howItWorks: 'Prepending sets node->next = head; head = node in O(1); freeing walks next before freeing current.',
          syntax: 'typedef struct Node {\n  int val;\n  struct Node *next;\n} Node;',
          keyRules: ['Save next = curr->next BEFORE calling free(curr)!', 'Use typedef struct Node { ... struct Node *next; } Node; because the alias Node does not exist yet inside the braces.', 'Prefer contiguous array stacks/vectors over linked lists when performance matters.'],
          commonMistakes: ['Calling free(curr) and then reading curr->next (Use-After-Free crash!).', 'Forgetting struct keyword inside self-referential pointer before typedef finishes.'],
          terminology: [
            { term: 'Self-Referential Struct', definition: 'Struct holding a pointer to its own struct type.' },
            { term: 'Use-After-Free', definition: 'Reading or writing heap memory after free() was already called on it.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  int stack[8];\n  int top = 0;\n  stack[top++] = 10;\n  stack[top++] = 20;\n  stack[top++] = 30;\n  printf("pop1=%d pop2=%d\\n", stack[--top], stack[--top]);\n  return 0;\n}',
          expectedOutput: 'pop1=30 pop2=20',
          lineByLine: [
            { line: 'int top = 0;', explanation: 'Points to next available slot (also current stack size).' },
            { line: 'stack[top++] = 30;', explanation: 'Pushes value then advances top index.' },
            { line: 'stack[--top]', explanation: 'Decrements top first then returns top-most item.' }
          ],
          exercise: {
            title: 'LIFO Stack Sum Remaining',
            question: 'Push 4, 8, 12 onto an array stack, pop one element, then sum remaining items -> "12".',
            requirements: ['Use int stack[4] and int top = 0', 'Check underflow before pop'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int stack[4], top = 0;\n  // Push 4, 8, 12, pop 1, print sum of rest\n  return 0;\n}',
            hint: 'Pop once (if top > 0 top--;), then loop i from 0..top-1 summing stack[i].',
            testCases: [{ input: '(none)', expectedOutput: '12' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int stack[4], top = 0;\n  stack[top++] = 4;\n  stack[top++] = 8;\n  stack[top++] = 12;\n  if (top > 0) top--;\n  int sum = 0;\n  for (int i = 0; i < top; i++) sum += stack[i];\n  printf("%d\\n", sum);\n  return 0;\n}',
            solutionExplanation: 'Popping 12 leaves 4 + 8 = 12.'
          },
          mcqs: [
            { q: 'Why must Node *next inside typedef struct Node { int val; struct Node *next; } Node; include "struct"?', opts: ['Style only', 'The typedef alias Node is not visible until after the closing } Node;', 'Saves 4 bytes', 'Only in C89'], ans: 1, exp: 'Self-referential members must use the struct tag inside the definition.' },
            { q: 'What bug occurs if free_list runs free(curr); curr = curr->next;?', opts: ['Memory leak', 'Use-after-free undefined behavior', 'Double free', 'Stack overflow'], ans: 1, exp: 'Save struct Node *next = curr->next; before calling free(curr).' },
            { q: 'Why are array-backed stacks usually faster than malloc linked stacks?', opts: ['L1 CPU cache locality and zero per-push allocator overhead', 'Arrays use recursion', 'Linked stacks cannot push ints', 'Arrays auto-free OS memory'], ans: 0, exp: 'Contiguous memory maximizes cache hits.' },
            { q: 'In a FIFO ring-buffer queue of capacity CAP, what condition detects empty vs full safely without losing a slot?', opts: ['Check front == rear only', 'Track explicit count == 0 and count == CAP', 'Check buf[0] == 0', 'Always use NULL'], ans: 1, exp: 'Tracking count cleanly distinguishes empty from full when head == tail.' },
            { q: 'What is the time complexity of prepending a node to a singly linked list head?', opts: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'], ans: 0, exp: 'Updating newNode->next and *head takes constant pointer assignments.' }
          ]
        },
        {
          id: 'c-structs-malloc',
          title: 'Dynamic Heap Memory (malloc, calloc, realloc, free)',
          chapterTitle: 'Chapter 7: Memory & Systems',
          difficulty: 'Advanced',
          estimatedMinutes: 9,
          subtopics: ['Stack vs Heap', 'malloc & calloc zeroing', 'Safe realloc pattern', 'Double-free & leaks'],
          shortSummary: 'Allocate, resize, and release heap buffers dynamically without leaking or losing pointers on OOM.',
          whyImportant: 'Dynamic arrays, trees, and file buffers exceed fixed compile-time sizes and require careful heap ownership.',
          realWorldUse: 'Dynamic vector growth, large image/audio processing, and database buffer pools.',
          explanation: [
            'malloc(bytes) returns uninitialized heap memory (or NULL on failure); calloc(count, size) zeroes every byte safely checking multiplication overflow.',
            'When growing a buffer with realloc, ALWAYS capture into a temporary pointer (void *tmp = realloc(p, new_sz)) first—assigning directly back into p overwrites p with NULL on failure and leaks the old block!'
          ],
          howItWorks: 'Heap blocks stay alive across function returns until explicitly freed once via free(ptr);.',
          syntax: 'int *arr = calloc(cap, sizeof *arr);\nint *tmp = realloc(arr, new_cap * sizeof *arr);\nif (!tmp) { free(arr); return -1; }\narr = tmp;\nfree(arr); arr = NULL;',
          keyRules: ['Always check pointer != NULL after malloc/calloc/realloc.', 'Capture realloc() into a temporary variable before reassigning.', 'Pair every allocation with exactly one free(), then set pointer to NULL.'],
          commonMistakes: ['Writing p = realloc(p, sz) directly (leaks original p if realloc returns NULL).', 'Forgetting * sizeof(*p) and allocating only element count bytes.'],
          terminology: [
            { term: 'Heap', definition: 'Dynamic OS-backed process memory managed explicitly with malloc/free.' },
            { term: 'Double Free', definition: 'Calling free() twice on the same heap address, corrupting allocator metadata.' }
          ],
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n  int *buf = calloc(3, sizeof *buf);\n  if (!buf) return 1;\n  buf[0] = 10; buf[1] = 20; buf[2] = 30;\n  int *bigger = realloc(buf, 4 * sizeof *buf);\n  if (!bigger) { free(buf); return 1; }\n  buf = bigger;\n  buf[3] = 40;\n  printf("last=%d\\n", buf[3]);\n  free(buf);\n  buf = NULL;\n  return 0;\n}',
          expectedOutput: 'last=40',
          lineByLine: [
            { line: 'int *buf = calloc(3, sizeof *buf);', explanation: 'Allocates 3 zeroed ints without repeating the type name.' },
            { line: 'int *bigger = realloc(buf, 4 * sizeof *buf);', explanation: 'Safely captures resized address in tmp before overwriting buf.' },
            { line: 'free(buf); buf = NULL;', explanation: 'Releases heap block once and clears dangling pointer.' }
          ],
          exercise: {
            title: 'Dynamic Array Average',
            question: 'Allocate 3 ints on heap via malloc(3 * sizeof(int)), fill {10, 20, 30}, print average "20", and free(arr).',
            requirements: ['Check NULL return', 'Call free() before exit'],
            starterCode: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n  // Allocate 3 ints, fill {10,20,30}, print avg, free\n  return 0;\n}',
            hint: 'int *a = malloc(3 * sizeof *a); if (!a) return 1; ... free(a);',
            testCases: [{ input: '(none)', expectedOutput: '20' }],
            solutionCode: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n  int *a = malloc(3 * sizeof *a);\n  if (!a) return 1;\n  a[0] = 10; a[1] = 20; a[2] = 30;\n  printf("%d\\n", (a[0] + a[1] + a[2]) / 3);\n  free(a);\n  return 0;\n}',
            solutionExplanation: 'Allocates 3 * sizeof(int), computes average 20, and frees cleanly.'
          },
          mcqs: [
            { q: 'Which difference separates calloc(n, sz) from malloc(n * sz)?', opts: ['calloc allocates on stack', 'calloc zeroes every byte and checks count*size multiplication', 'malloc is C++ only', 'calloc cannot be freed'], ans: 1, exp: 'calloc zero-initializes memory safely.' },
            { q: 'Why is ptr = realloc(ptr, new_sz); dangerous if allocation fails?', opts: ['Crashes CPU immediately', 'Overwrites ptr with NULL while old block remains allocated and unreachable (leak)', 'Frees old memory automatically', 'Doubles pointer size'], ans: 1, exp: 'Use a temporary pointer so you can still free(ptr) if realloc fails.' },
            { q: 'What happens when free(NULL) is called?', opts: ['Segmentation fault', 'Guaranteed safe no-op by ISO C', 'Frees stack', 'Compile error'], ans: 1, exp: 'ISO C guarantees free(NULL) performs no operation.' },
            { q: 'Why write int *p = malloc(n * sizeof *p); instead of sizeof(int)?', opts: ['Avoids bug if pointer type changes later (e.g. int* to long*)', 'Required by C11', 'Saves 8 bytes', 'Makes memory static'], ans: 0, exp: 'sizeof *p automatically tracks the pointed type.' },
            { q: 'Which bug is triggered by freeing the same non-NULL pointer twice without setting it to NULL?', opts: ['Stack overflow', 'Double free heap corruption', 'Integer truncation', 'Memory leak'], ans: 1, exp: 'Double free corrupts allocator free-lists and enables exploits.' }
          ]
        },
        {
          id: 'c-concurrency-pthreads',
          title: 'Multithreading (POSIX pthreads / C11 threads.h) & Mutexes',
          chapterTitle: 'Chapter 7: Memory & Systems',
          difficulty: 'Advanced',
          estimatedMinutes: 8,
          subtopics: ['Threads share process memory', 'Data races', 'pthread_mutex_t / mtx_t', 'pthread_join / atomics'],
          shortSummary: 'Run concurrent worker threads safely in C using mutex locks or <stdatomic.h> without race conditions.',
          whyImportant: 'Two threads doing counter++ simultaneously lose updates because load-add-store is not atomic.',
          realWorldUse: 'Thread-pool HTTP servers, audio/video encoding workers, and lock-free ring buffers.',
          explanation: [
            'Threads within one process share heap and static memory—giving fast communication, at the risk of data races when reading/writing shared state concurrently.',
            'Guard critical sections with mutexes (pthread_mutex_lock/unlock or C11 <threads.h> mtx_lock), or use C11 <stdatomic.h> atomic_fetch_add for lock-free counters.'
          ],
          howItWorks: 'Always join spawned threads before destroying mutexes or exiting main.',
          syntax: 'pthread_mutex_lock(&mu);\nshared_counter++;\npthread_mutex_unlock(&mu);',
          keyRules: ['Protect every shared mutable variable accessed by multiple threads with a mutex or _Atomic.', 'Always acquire multiple mutexes in a consistent global order to prevent deadlocks.', 'Join threads before freeing shared state or mutexes.'],
          commonMistakes: ['Incrementing a plain global int from two threads without a mutex or _Atomic (data race UB).', 'Locking mutex A then B in Thread 1, and B then A in Thread 2 (deadlock!).'],
          terminology: [
            { term: 'Data Race', definition: 'Unsynchronized concurrent access by >=2 threads where at least one writes.' },
            { term: 'Mutex', definition: 'Mutual exclusion lock allowing only one thread inside a critical section at once.' }
          ],
          code: '#include <stdio.h>\n#include <stdatomic.h>\n\nint main(void) {\n  atomic_int requests = 0;\n  atomic_fetch_add(&requests, 1);\n  atomic_fetch_add(&requests, 1);\n  printf("Atomic count=%d\\n", atomic_load(&requests));\n  return 0;\n}',
          expectedOutput: 'Atomic count=2',
          lineByLine: [
            { line: '#include <stdatomic.h>', explanation: 'Standard C11 lock-free atomic operations header.' },
            { line: 'atomic_fetch_add(&requests, 1);', explanation: 'Atomically increments shared counter at hardware instruction level.' }
          ],
          exercise: {
            title: 'Atomic Reference Counter Simulation',
            question: 'Use C11 atomic_int refs = 1; increment by 2, decrement by 1, and print atomic_load(&refs) -> "2".',
            requirements: ['Include <stdatomic.h>', 'Use atomic_fetch_add / atomic_fetch_sub'],
            starterCode: '#include <stdio.h>\n#include <stdatomic.h>\n\nint main(void) {\n  atomic_int refs = 1;\n  // Adjust and print\n  return 0;\n}',
            hint: 'atomic_fetch_add(&refs, 2); atomic_fetch_sub(&refs, 1);',
            testCases: [{ input: '(none)', expectedOutput: '2' }],
            solutionCode: '#include <stdio.h>\n#include <stdatomic.h>\n\nint main(void) {\n  atomic_int refs = 1;\n  atomic_fetch_add(&refs, 2);\n  atomic_fetch_sub(&refs, 1);\n  printf("%d\\n", atomic_load(&refs));\n  return 0;\n}',
            solutionExplanation: 'Atomic hardware instructions avoid torn reads/writes under multi-core execution.'
          },
          mcqs: [
            { q: 'Why is counter++ unsafe when executed concurrently by two C threads without synchronization?', opts: ['C forbids globals', 'Read-modify-write splits into separate CPU instructions causing lost updates (data race)', 'Integers overflow at 100', 'Only mutexes support addition'], ans: 1, exp: 'Two threads can load the same value and overwrite each other.' },
            { q: 'Which C11 header provides standard lock-free atomic integers like atomic_int?', opts: ['<mutex.h>', '<stdatomic.h>', '<stdint.h>', '<threads.h>'], ans: 1, exp: '<stdatomic.h> was standardized in ISO C11.' },
            { q: 'How do systems prevent AB/BA deadlocks when locking two mutexes?', opts: ['Sleep 1ms', 'Always lock mutexes in one strict global order', 'Use malloc', 'Skip unlock'], ans: 1, exp: 'Consistent lock ordering breaks circular wait.' },
            { q: 'Which pthread function waits for a worker thread to finish before continuing?', opts: ['pthread_wait()', 'pthread_join()', 'pthread_sleep()', 'pthread_free()'], ans: 1, exp: 'pthread_join blocks until the target thread exits and collects its result.' },
            { q: 'What memory do two threads in the same C process share vs keep private?', opts: ['Share nothing', 'Share heap/globals; each keeps its own call stack and registers', 'Share stack; private heap', 'Only share constants'], ans: 1, exp: 'Threads share process virtual address space while holding private stacks.' }
          ]
        },
        {
          id: 'c-database-sqlite',
          title: 'Embedded Databases in C (SQLite C API & Prepared Statements)',
          chapterTitle: 'Chapter 7: Memory & Systems',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['sqlite3_open / close', 'Prepared sqlite3_stmt', 'Parameter binding', 'Zero SQL injection'],
          shortSummary: 'Connect C programs directly to SQLite using parameterized prepared statements without SQL injection risk.',
          whyImportant: 'SQLite is shipped as C source (sqlite3.c) and embedded in nearly every phone, browser, and desktop app.',
          realWorldUse: 'Embedded telemetry storage, offline desktop indexes, and Edge IoT state.',
          explanation: [
            'Never build SQL queries using sprintf("SELECT * FROM users WHERE name=\'%s\'", input)! That enables SQL injection.',
            'Instead use sqlite3_prepare_v2(db, "SELECT ... WHERE id = ?", -1, &stmt, NULL), bind inputs cleanly via sqlite3_bind_int / sqlite3_bind_text, step rows via sqlite3_step, and clean up with sqlite3_finalize(stmt).'
          ],
          howItWorks: 'Prepared statements compile SQL bytecode once and treat bound values strictly as data parameters.',
          syntax: 'sqlite3_prepare_v2(db, "SELECT bal FROM acct WHERE id=?", -1, &stmt, NULL);\nsqlite3_bind_int(stmt, 1, user_id);\nsqlite3_step(stmt); sqlite3_finalize(stmt);',
          keyRules: ['Always use sqlite3_bind_* parameter placeholders (?), never sprintf.', 'Always call sqlite3_finalize(stmt) and sqlite3_close(db) cleanly.', 'Check return codes against SQLITE_OK / SQLITE_ROW / SQLITE_DONE.'],
          commonMistakes: ['Formatting SQL with snprintf from user input.', 'Forgetting sqlite3_finalize(stmt), leaving locks open and leaking statement memory.'],
          terminology: [
            { term: 'Prepared Statement', definition: 'Pre-parsed parameterized SQL query separating syntax from bound user values.' },
            { term: 'SQLITE_TRANSIENT', definition: 'Flag telling SQLite to copy string bytes immediately before binding returns.' }
          ],
          code: '#include <stdio.h>\n\n/* Simulated parameterized bind flow showing safe placeholder separation */\ntypedef struct { int id; const char *name; } UserRow;\n\nint find_by_id(const UserRow *rows, int n, int bound_id) {\n  for (int i = 0; i < n; i++) if (rows[i].id == bound_id) return i;\n  return -1;\n}\n\nint main(void) {\n  UserRow db[] = {{1, "Ada"}, {2, "Linus"}};\n  int idx = find_by_id(db, 2, 2);\n  printf("Bound Row=%s\\n", idx >= 0 ? db[idx].name : "NONE");\n  return 0;\n}',
          expectedOutput: 'Bound Row=Linus',
          lineByLine: [
            { line: 'int bound_id', explanation: 'Models strongly typed bound parameter (cannot inject SQL syntax).' },
            { line: 'find_by_id(db, 2, 2)', explanation: 'Looks up record id=2 cleanly.' }
          ],
          exercise: {
            title: 'Safe Query Parameter Count',
            question: 'Write int count_gt(const int ids[], int n, int min_bound) filtering rows >= min_bound; for {10,25,40,15} with bound 20 print "2".',
            requirements: ['Filter strictly with parameterized integer comparison'],
            starterCode: '#include <stdio.h>\n\nint count_gt(const int ids[], int n, int min_bound) {\n  // Filter rows\n  return 0;\n}\n\nint main(void) {\n  int ids[] = {10, 25, 40, 15};\n  printf("%d\\n", count_gt(ids, 4, 20));\n  return 0;\n}',
            hint: 'Increment count whenever ids[i] >= min_bound.',
            testCases: [{ input: '(none)', expectedOutput: '2' }],
            solutionCode: '#include <stdio.h>\n\nint count_gt(const int ids[], int n, int min_bound) {\n  int c = 0;\n  for (int i = 0; i < n; i++) {\n    if (ids[i] >= min_bound) c++;\n  }\n  return c;\n}\n\nint main(void) {\n  int ids[] = {10, 25, 40, 15};\n  printf("%d\\n", count_gt(ids, 4, 20));\n  return 0;\n}',
            solutionExplanation: '25 and 40 match bound >= 20, printing 2.'
          },
          mcqs: [
            { q: 'Why must sqlite3_prepare_v2 + sqlite3_bind_text be used instead of sprintf SQL queries?', opts: ['Prevents SQL injection and syntax crashes on quotes', 'Shorter SQL code only', 'Skips disk writes', 'Only works in C++'], ans: 0, exp: 'Bound values cannot alter the compiled SQL AST.' },
            { q: 'Which SQLite C function releases a prepared sqlite3_stmt?', opts: ['free(stmt)', 'sqlite3_finalize(stmt)', 'fclose(stmt)', 'sqlite3_drop(stmt)'], ans: 1, exp: 'sqlite3_finalize prevents statement leaks and database lock retention.' },
            { q: 'What status code does sqlite3_step(stmt) return when a result row is ready to read?', opts: ['SQLITE_OK', 'SQLITE_ROW', 'SQLITE_DONE', '0'], ans: 1, exp: 'SQLITE_ROW indicates row columns are ready via sqlite3_column_*.' },
            { q: 'Index numbering for sqlite3_bind_* parameter placeholders (?) starts at:', opts: ['0', '1', '-1', 'Depends on OS'], ans: 1, exp: 'Unlike C arrays, SQLite bind indices are 1-based.' },
            { q: 'When closing SQLite handles cleanly in C, which order is safe?', opts: ['Close db first then finalize', 'Finalize all statements BEFORE calling sqlite3_close(db)', 'Only free memory', 'Exit without closing'], ans: 1, exp: 'sqlite3_close fails with SQLITE_BUSY if unfinalized statements remain.' }
          ]
        },
        {
          id: 'c-api-json',
          title: 'HTTP Clients (libcurl) & Safe JSON Generation/Parsing in C',
          chapterTitle: 'Chapter 7: Memory & Systems',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['libcurl response callbacks', 'cJSON / jsmn parsing', 'Escaping strings safely', 'Bounded serialization'],
          shortSummary: 'Integrate REST APIs and JSON payloads in C cleanly using cJSON/libcurl patterns and bounded serialization.',
          whyImportant: 'Modern telemetry agents and embedded gateways talk JSON over HTTPS directly from C.',
          realWorldUse: 'IoT sensor reporting via libcurl, Prometheus metrics exporters, and embedded config loaders.',
          explanation: [
            'C uses specialized libraries like libcurl (write callback buffering chunks via realloc) for HTTPS requests and zero-dependency parsers like cJSON or jsmn for JSON.',
            'When generating JSON manually with snprintf, ALWAYS escape quotes (") and backslashes (\\) inside string values.'
          ],
          howItWorks: 'Streaming HTTP callbacks append incoming bytes into a growable heap buffer before parsing JSON.',
          syntax: 'snprintf(json, sizeof(json), "{\\"id\\":%d,\\"ok\\":true}", id);',
          keyRules: ['Check curl_easy_perform() return code and HTTP status code (>= 200 < 300).', 'Validate cJSON_IsNumber / cJSON_IsString before reading parsed JSON fields.', 'Free parsed cJSON trees with cJSON_Delete(root) and curl handles with curl_easy_cleanup.'],
          commonMistakes: ['Assuming parsed JSON field pointer is always non-NULL or matches expected type.', 'Concatenating unescaped user strings inside JSON literals.'],
          terminology: [
            { term: 'cJSON', definition: 'Lightweight single-file MIT C JSON parser and builder.' },
            { term: 'Write Callback', definition: 'Function passed to libcurl CURLOPT_WRITEFUNCTION accumulating streamed response bytes.' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  char payload[64];\n  int status = 200;\n  const char *service = "auth";\n  snprintf(payload, sizeof(payload), "{\\"service\\":\\"%s\\",\\"code\\":%d}", service, status);\n  printf("%s\\n", payload);\n  return 0;\n}',
          expectedOutput: '{"service":"auth","code":200}',
          lineByLine: [
            { line: 'char payload[64];', explanation: 'Fixed-size JSON response buffer.' },
            { line: 'snprintf(payload, sizeof(payload), ...);', explanation: 'Serializes bounded JSON safely without overflowing.' }
          ],
          exercise: {
            title: 'Bounded JSON Telemetry Builder',
            question: 'Serialize node="edge1" and load=42 into char buf[64] using snprintf and print {"node":"edge1","load":42}.',
            requirements: ['Use snprintf with sizeof(buf)'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  char buf[64];\n  // Build JSON payload\n  return 0;\n}',
            hint: 'snprintf(buf, sizeof(buf), "{\\"node\\":\\"%s\\",\\"load\\":%d}", "edge1", 42);',
            testCases: [{ input: '(none)', expectedOutput: '{"node":"edge1","load":42}' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  char buf[64];\n  snprintf(buf, sizeof(buf), "{\\"node\\":\\"%s\\",\\"load\\":%d}", "edge1", 42);\n  printf("%s\\n", buf);\n  return 0;\n}',
            solutionExplanation: 'snprintf writes valid JSON safely bounded by sizeof(buf).'
          },
          mcqs: [
            { q: 'Why do real C JSON generators avoid raw strcat loops?', opts: ['strcat scans from index 0 repeatedly (O(n^2)) and has no destination limit', 'strcat is C++ only', 'JSON forbids strings', 'Too secure'], ans: 0, exp: 'Track buffer offset or use cJSON/snprintf bounds cleanly.' },
            { q: 'Which function releases a cJSON AST after reading fields?', opts: ['free(root)', 'cJSON_Delete(root)', 'fclose(root)', 'curl_free()'], ans: 1, exp: 'cJSON_Delete recursively frees child JSON nodes.' },
            { q: 'Before reading cJSON_GetObjectItemCaseSensitive(obj, "port")->valueint, what must code verify?', opts: ['Nothing', 'Item is non-NULL AND cJSON_IsNumber(item) is true', 'File exists', 'Array length'], ans: 1, exp: 'Null or wrong-type JSON fields cause crashes without type checks.' },
            { q: 'What happens inside a libcurl CURLOPT_WRITEFUNCTION callback?', opts: ['Receives response chunks as they stream over TCP', 'Sends headers only', 'Compiles CSS', 'Allocates stack only'], ans: 0, exp: 'HTTP responses may arrive split across many TCP packets.' },
            { q: 'Why must user-supplied strings be escaped before embedding in JSON?', opts: ['Embedded quotes or newlines corrupt JSON syntax', 'Faster TCP', 'Smaller headers', 'Required by libc'], ans: 0, exp: 'Unescaped quotes break JSON framing and allow injection.' }
          ]
        },
        {
          id: 'c-testing-debugging',
          title: 'Testing, <assert.h>, AddressSanitizer & GDB',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Intermediate',
          estimatedMinutes: 7,
          subtopics: ['<assert.h> unit tests', 'AddressSanitizer (-fsanitize=address,undefined)', 'Valgrind leak checks', 'Debugging with gdb -g'],
          shortSummary: 'Catch memory leaks, buffer overflows, and undefined behavior automatically with ASan, UBSan, and unit assertions.',
          whyImportant: 'Sanitizers expose hidden memory corruption immediately in testing rather than silently in production.',
          realWorldUse: 'CI fuzzing, regression suites, and memory-leak detection in systems packages.',
          explanation: [
            'Compile debug builds with -g -fsanitize=address,undefined so buffer overflows, use-after-free, and signed overflow abort with exact source line traces.',
            'Include <assert.h> to write zero-dependency unit tests in C; remember NDEBUG strips assert() in release builds—never put side effects inside assert(fn())!'
          ],
          howItWorks: 'AddressSanitizer injects shadow-memory poison bytes around stack/heap allocations to catch off-by-one writes.',
          syntax: 'gcc -g -O1 -fsanitize=address,undefined test.c -o test && ./test',
          keyRules: ['Never place side-effect calls (like malloc or increment) inside assert(...), since -DNDEBUG removes assert() in release builds!', 'Run AddressSanitizer + UBSan in CI on every C commit.', 'Compile with -g to get source filenames and line numbers in gdb/sanitizers.'],
          commonMistakes: ['Writing assert(read_packet() == OK) and finding release builds skip reading packets completely!', 'Ignoring -Wall warnings about uninitialized variables.'],
          terminology: [
            { term: 'AddressSanitizer (ASan)', definition: 'Compiler runtime detecting heap/stack out-of-bounds access, use-after-free, and leaks.' },
            { term: 'NDEBUG', definition: 'Macro disabling assert() statements in release builds.' }
          ],
          code: '#include <stdio.h>\n#include <assert.h>\n\nint clamp(int v, int lo, int hi) {\n  if (v < lo) return lo;\n  if (v > hi) return hi;\n  return v;\n}\n\nint main(void) {\n  assert(clamp(-5, 0, 10) == 0);\n  assert(clamp(5, 0, 10) == 5);\n  assert(clamp(99, 0, 10) == 10);\n  printf("All 3 unit tests passed\\n");\n  return 0;\n}',
          expectedOutput: 'All 3 unit tests passed',
          lineByLine: [
            { line: '#include <assert.h>', explanation: 'Enables diagnostic unit test assertions.' },
            { line: 'assert(clamp(-5, 0, 10) == 0);', explanation: 'Aborts immediately with file/line info if clamp fails.' }
          ],
          exercise: {
            title: 'Write & Pass Unit Assertions',
            question: 'Write int abs_val(int x) and add 3 assert() checks covering -7, 0, and 9, then print "Tests OK".',
            requirements: ['Use <assert.h> with zero side-effect expressions'],
            starterCode: '#include <stdio.h>\n#include <assert.h>\n\nint abs_val(int x) { return x < 0 ? -x : x; }\n\nint main(void) {\n  // Add 3 assertions and print\n  return 0;\n}',
            hint: 'assert(abs_val(-7) == 7); assert(abs_val(0) == 0); assert(abs_val(9) == 9);',
            testCases: [{ input: '(none)', expectedOutput: 'Tests OK' }],
            solutionCode: '#include <stdio.h>\n#include <assert.h>\n\nint abs_val(int x) { return x < 0 ? -x : x; }\n\nint main(void) {\n  assert(abs_val(-7) == 7);\n  assert(abs_val(0) == 0);\n  assert(abs_val(9) == 9);\n  printf("Tests OK\\n");\n  return 0;\n}',
            solutionExplanation: 'Assertions test negative, boundary zero, and positive cases cleanly.'
          },
          mcqs: [
            { q: 'Why must you NEVER write assert(init_db() == 0); in C?', opts: ['Slows CPU', 'Defining -DNDEBUG disables assert() completely, skipping init_db()', 'Syntax error', 'Frees heap'], ans: 1, exp: 'Release builds compile with -DNDEBUG, stripping the entire assert expression.' },
            { q: 'Which compiler flag pair enables AddressSanitizer and UndefinedBehaviorSanitizer?', opts: ['-O3 -Wall', '-fsanitize=address,undefined', '-std=c17 -lm', '-c -S'], ans: 1, exp: 'ASan + UBSan catch memory and UB issues immediately.' },
            { q: 'What extra info does -g add for gdb and sanitizers?', opts: ['Optimization', 'Debug symbols mapping addresses to source lines and variable names', 'Static linking', 'Multithreading'], ans: 1, exp: '-g preserves DWARF debug info.' },
            { q: 'Which gdb command sets a breakpoint at line 14 of main.c?', opts: ['stop 14', 'break main.c:14', 'pause 14', 'watch 14'], ans: 1, exp: 'break file:line pauses execution right before line 14.' },
            { q: 'Which tool checks uninitialized reads and memory leaks on compiled Linux binaries without recompiling sanitizers?', opts: ['gdb', 'valgrind --leak-check=full', 'make', 'ld'], ans: 1, exp: 'Valgrind Memcheck instruments binaries dynamically.' }
          ]
        },
        {
          id: 'c-best-practices',
          title: 'Defensive C Best Practices & Clean Code',
          chapterTitle: 'Chapter 6: Libraries & Tooling',
          difficulty: 'Advanced',
          estimatedMinutes: 7,
          subtopics: ['const correctness', 'Bounds & null checks', 'Single responsibility', 'Compiler warning hygiene'],
          shortSummary: 'Write defensive, maintainable systems C using const-correctness, explicit bounds, and zero warnings.',
          whyImportant: 'Discipline separates resilient production C from CVEs and silent memory corruption.',
          realWorldUse: 'NASA Power-of-10 rules, Linux subsystem reviews, and embedded MISRA-C compliance.',
          explanation: [
            'Good C code treats compiler warnings (-Wall -Wextra -Wconversion) as hard errors, enforces const on read-only pointers, initializes every variable upon declaration, and pairs pointer + size_t length everywhere.',
            'Functions stay concise and single-purpose with shallow nesting via early guard returns.'
          ],
          howItWorks: 'Static analyzers (clang-tidy, cppcheck) plus strict warnings prevent common bugs at build time.',
          syntax: 'int sum_safe(const int *arr, size_t len, long *out);',
          keyRules: ['Mark read-only pointer parameters const T*.', 'Always validate pointers != NULL and length bounds at API boundaries.', 'Initialize variables at declaration—zero-initialize structs via = {0}.'],
          commonMistakes: ['Returning silently from functions ignoring errors.', 'Omitting const on input arrays, forcing callers into awkward casts.'],
          terminology: [
            { term: 'const Correctness', definition: 'Consistently marking immutable parameters and data const to let the compiler reject unintended writes.' },
            { term: 'Defensive Programming', definition: 'Checking pointer nulls, arithmetic overflow, and array bounds before operating.' }
          ],
          code: '#include <stdio.h>\n#include <stddef.h>\n\nint safe_mean(const int *arr, size_t n, int *out) {\n  if (!arr || !out || n == 0) return -1;\n  long sum = 0;\n  for (size_t i = 0; i < n; i++) sum += arr[i];\n  *out = (int)(sum / (long)n);\n  return 0;\n}\n\nint main(void) {\n  int a[] = {10, 30, 50}, avg = 0;\n  if (safe_mean(a, 3, &avg) == 0) printf("avg=%d\\n", avg);\n  return 0;\n}',
          expectedOutput: 'avg=30',
          lineByLine: [
            { line: 'if (!arr || !out || n == 0) return -1;', explanation: 'Early guard prevents NULL dereference and divide-by-zero.' },
            { line: 'long sum = 0;', explanation: 'Uses wider accumulator to guard intermediate int addition overflow.' }
          ],
          exercise: {
            title: 'Null-Safe String Copy Bounded',
            question: 'Write int copy_safe(char *dst, size_t cap, const char *src) rejecting NULL/cap==0 and truncating safely; copy "CodePulse" into char b[5] -> "Code".',
            requirements: ['Guard NULL pointers and cap == 0', 'Always NUL-terminate dst'],
            starterCode: '#include <stdio.h>\n#include <stddef.h>\n\nint copy_safe(char *dst, size_t cap, const char *src) {\n  // Copy up to cap-1 and NUL terminate\n  return -1;\n}\n\nint main(void) {\n  char b[5];\n  copy_safe(b, sizeof(b), "CodePulse");\n  printf("%s\\n", b);\n  return 0;\n}',
            hint: 'Loop i < cap - 1 && src[i] != \'\\0\', then dst[i] = \'\\0\'.',
            testCases: [{ input: '(none)', expectedOutput: 'Code' }],
            solutionCode: '#include <stdio.h>\n#include <stddef.h>\n\nint copy_safe(char *dst, size_t cap, const char *src) {\n  if (!dst || !src || cap == 0) return -1;\n  size_t i = 0;\n  while (i + 1 < cap && src[i] != \'\\0\') {\n    dst[i] = src[i];\n    i++;\n  }\n  dst[i] = \'\\0\';\n  return 0;\n}\n\nint main(void) {\n  char b[5];\n  copy_safe(b, sizeof(b), "CodePulse");\n  printf("%s\\n", b);\n  return 0;\n}',
            solutionExplanation: 'Copies up to 4 characters ("Code") and guarantees trailing NUL in slot 4.'
          },
          mcqs: [
            { q: 'Why accumulate int array sums into a long long accumulator before dividing?', opts: ['Prevents signed integer overflow while summing large positive elements', 'Required for printf', 'Faster cache only', 'Reduces binary size'], ans: 0, exp: 'Sum of two ints can exceed INT_MAX while the final average fits.' },
            { q: 'What does passing const char *src prevent inside a helper function?', opts: ['Reading characters', 'Modifying characters through src', 'Passing string literals', 'Checking NULL'], ans: 1, exp: 'const protects caller buffers from accidental writes.' },
            { q: 'How do you zero-initialize every member (and padding) of struct Config cfg; cleanly in C?', opts: ['Config cfg = {0};', 'Config cfg;', 'Config cfg = NULL;', 'free(&cfg);'], ans: 0, exp: '{0} zero-initializes all fields cleanly.' },
            { q: 'Why return -1 or an error enum instead of calling exit(1) inside reusable library functions?', opts: ['Callers decide how to recover or clean up resources', 'exit() is not in ISO C', 'Faster compilation', 'No stack frames'], ans: 0, exp: 'Libraries should report errors cleanly rather than killing the host process.' },
            { q: 'Which deprecated C string function has no destination length bound?', opts: ['snprintf', 'fgets', 'strcpy / gets', 'memcpy'], ans: 2, exp: 'strcpy and gets lack bounds checking.' }
          ]
        }
      ]
    },
    {
      id: 'c-m5-projects',
      title: 'Module 5: Projects & Interview Prep',
      description: 'Systems C interview mastery plus guided beginner, intermediate, and capstone projects.',
      topics: [
        {
          id: 'c-interview-prep',
          title: 'Top C Systems Interview Questions & Traps',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 8,
          subtopics: ['volatile keyword', 'stack vs heap', 'dangling vs wild pointers', 'endianness & const*'],
          shortSummary: 'Master high-frequency systems interview concepts: volatile, static, const pointers, endianness, and memory bugs.',
          whyImportant: 'Embedded, OS, and systems engineering interviews heavily test subtle C semantics.',
          realWorldUse: 'Firmware, compiler, kernel, and systems C technical interviews.',
          explanation: [
            'Interviewers routinely check whether you distinguish const int *p (pointer to constant int) vs int *const p (constant pointer to mutable int), why volatile disables caching reads of hardware registers, and how dangling pointers differ from memory leaks.',
            'Always explain concrete UB triggers cleanly: uninitialized locals, out-of-bounds indexing, use-after-free, and signed overflow.'
          ],
          howItWorks: 'Read pointer declarations right-to-left around the identifier: const int *p = pointer to const int; int * const p = const pointer to int.',
          syntax: 'volatile uint32_t *const HW_REG = (volatile uint32_t*)0x4000;\nconst int *p1; // read-only target\nint *const p2 = &x; // fixed address',
          keyRules: ['volatile stops compiler register caching for memory-mapped hardware or signals—it is NOT an atomic mutex!', 'const int *p locks value; int *const p locks pointer address.', 'Endianness swaps byte order in multi-byte integers (network order is big-endian).'],
          commonMistakes: ['Claiming volatile guarantees thread safety between CPU cores (it does NOT!).', 'Confusing memory leak (lost pointer) with dangling pointer (freed address).'],
          terminology: [
            { term: 'volatile', definition: 'Qualifier forcing every read/write to hit memory directly (e.g. MMIO registers).' },
            { term: 'Little-Endian', definition: 'Byte order storing the least significant byte at the lowest address (x86-64).' }
          ],
          code: '#include <stdio.h>\n\nint main(void) {\n  unsigned int x = 0x12345678u;\n  unsigned char first_byte = *(unsigned char *)&x;\n  printf("Endian=%s\\n", (first_byte == 0x78u) ? "Little" : "Big");\n  return 0;\n}',
          expectedOutput: 'Endian=Little',
          lineByLine: [
            { line: 'unsigned int x = 0x12345678u;', explanation: '32-bit integer with distinct MSB 0x12 and LSB 0x78.' },
            { line: '*(unsigned char *)&x', explanation: 'Safely inspects lowest byte via unsigned char* (explicitly allowed by strict aliasing!).' }
          ],
          exercise: {
            title: 'const Pointer Rules Check',
            question: 'Create int val = 10; int *const fixed = &val; mutate *fixed = 25; and print "25".',
            requirements: ['Use int *const fixed pointer syntax'],
            starterCode: '#include <stdio.h>\n\nint main(void) {\n  int val = 10;\n  // Declare int *const fixed and update *fixed\n  return 0;\n}',
            hint: 'int *const fixed = &val; *fixed = 25; printf("%d\\n", val);',
            testCases: [{ input: '(none)', expectedOutput: '25' }],
            solutionCode: '#include <stdio.h>\n\nint main(void) {\n  int val = 10;\n  int *const fixed = &val;\n  *fixed = 25;\n  printf("%d\\n", val);\n  return 0;\n}',
            solutionExplanation: 'int *const locks the pointer target address while permitting writes to *fixed.'
          },
          mcqs: [
            { q: 'In a multi-threaded C app, is volatile int flag = 0; enough to synchronize two CPU cores?', opts: ['Yes always', 'No—volatile does not guarantee atomicity or memory barriers; use <stdatomic.h> or mutexes', 'Yes on x86 only', 'Only in C89'], ans: 1, exp: 'volatile is for hardware MMIO/signals, not cross-core thread synchronization.' },
            { q: 'What does const int *ptr disallow?', opts: ['Reassigning ptr = &other', 'Writing *ptr = 5', 'Reading *ptr', 'Taking sizeof(ptr)'], ans: 1, exp: 'Target *ptr is const, while ptr itself can be repointed.' },
            { q: 'Which pointer type is permitted to inspect raw bytes of any object without violating strict aliasing?', opts: ['float*', 'unsigned char*', 'double*', 'short*'], ans: 1, exp: 'ISO C explicitly permits char*/unsigned char* byte inspection.' },
            { q: 'What is a dangling pointer?', opts: ['Pointer never assigned', 'Pointer still holding an address after free() or stack return', 'NULL pointer', 'Pointer to global'], ans: 1, exp: 'Dangling pointers point to reclaimed memory.' },
            { q: 'What is network byte order used in TCP/IP protocols?', opts: ['Little-Endian', 'Big-Endian (handled via htons/htonl)', 'Host random order', 'Middle-Endian'], ans: 1, exp: 'Internet protocols standardize on big-endian byte order.' }
          ]
        },
        {
          id: 'c-project-beginner',
          title: 'Project 1 (Beginner): CLI Scientific & Bitwise Calculator',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Beginner',
          estimatedMinutes: 10,
          subtopics: ['Dispatch functions', 'Input guards', 'Modular calculator ops', 'Error status codes'],
          shortSummary: 'Build a modular command-line calculator supporting arithmetic, modulo, power, and safe divide-by-zero handling.',
          whyImportant: 'Combines functions, enums/switch, loops, and error guards into a concrete CLI binary.',
          realWorldUse: 'Unit converters, embedded keypads, and CLI calculators.',
          explanation: [
            'Designing calc_exec() as a pure function returning status code + *out lets you test every operator independently from scanf/printf UI code.',
            'Guard division and modulo by zero cleanly before evaluating.'
          ],
          howItWorks: 'calc_exec switches on op character and writes computed result to out pointer.',
          syntax: 'int calc_exec(char op, int a, int b, int *out);',
          keyRules: ['Keep calculation logic decoupled from stdio input/output.', 'Always guard b == 0 in / and % operations.', 'Validate operator character in default case.'],
          commonMistakes: ['Performing a / b before checking b == 0.', 'Mixing printf directly inside business math helpers.'],
          terminology: [
            { term: 'Separation of Concerns', definition: 'Keeping pure math computation separate from terminal I/O.' },
            { term: 'Dispatch Table', definition: 'Switch or function-pointer table routing operator codes to handlers.' }
          ],
          code: '#include <stdio.h>\n\nint calc_exec(char op, int a, int b, int *out) {\n  switch (op) {\n    case \'+\': *out = a + b; return 0;\n    case \'-\': *out = a - b; return 0;\n    case \'*\': *out = a * b; return 0;\n    case \'/\': if (b == 0) return -1; *out = a / b; return 0;\n    default: return -2;\n  }\n}\n\nint main(void) {\n  int res = 0;\n  if (calc_exec(\'*\', 6, 7, &res) == 0) printf("6*7=%d\\n", res);\n  return 0;\n}',
          expectedOutput: '6*7=42',
          lineByLine: [
            { line: 'int calc_exec(char op, int a, int b, int *out)', explanation: 'Pure math dispatcher returning 0 on success or negative error.' },
            { line: 'case \'/\': if (b == 0) return -1;', explanation: 'Safely blocks zero division.' }
          ],
          exercise: {
            title: 'Extend Calculator with Modulo (%)',
            question: 'Support case \'%\': guarding b==0 cleanly, then run (17 % 5) and print "17%5=2".',
            requirements: ['Guard b == 0 in modulo', 'Return 0 on valid op'],
            starterCode: '#include <stdio.h>\n\nint calc_mod(int a, int b, int *out) {\n  // Guard b==0 and compute a % b\n  return -1;\n}\n\nint main(void) {\n  int r = 0;\n  if (calc_mod(17, 5, &r) == 0) printf("17%%5=%d\\n", r);\n  return 0;\n}',
            hint: 'if (b == 0) return -1; *out = a % b; return 0;',
            testCases: [{ input: '(none)', expectedOutput: '17%5=2' }],
            solutionCode: '#include <stdio.h>\n\nint calc_mod(int a, int b, int *out) {\n  if (b == 0 || !out) return -1;\n  *out = a % b;\n  return 0;\n}\n\nint main(void) {\n  int r = 0;\n  if (calc_mod(17, 5, &r) == 0) printf("17%%5=%d\\n", r);\n  return 0;\n}',
            solutionExplanation: 'Guarded modulo evaluates 17 % 5 = 2 safely.'
          },
          mcqs: [
            { q: 'Why should calc_exec() write its result into int *out and return an error code?', opts: ['Faster CPU math', 'Cleanly separates success/failure status from the numerical answer (e.g. valid result -1 vs error)', 'Uses fewer pointers', 'Required by printf'], ans: 1, exp: 'When -1 can be a legitimate math result, status return + out-pointer avoids ambiguity.' },
            { q: 'Which two operators MUST check right operand b != 0 before running?', opts: ['+ and -', '* and &', '/ and %', '<< and >>'], ans: 2, exp: 'Division and modulo by 0 trigger undefined behavior / SIGFPE.' },
            { q: 'How do you print a single literal % inside printf("%d%%...", a, b)?', opts: ['\\%', '%%', '$%', '/%'], ans: 1, exp: '%% emits one literal % character.' },
            { q: 'Why put calc_exec in its own function instead of inside main()?', opts: ['Enables automated assert() unit testing', 'Uses static RAM', 'Allows floating point in switch', 'Skips prototypes'], ans: 0, exp: 'Decoupled pure functions are trivial to unit test.' },
            { q: 'What happens if an unrecognized operator \'@\' hits switch without default?', opts: ['Returns 0 automatically', 'Skips switch leaving *out stale unless guarded', 'Throws exception', 'Reboots shell'], ans: 1, exp: 'Always include default returning an explicit error code.' }
          ]
        },
        {
          id: 'c-project-intermediate',
          title: 'Project 2 (Intermediate): Dynamic Student Record Store',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Intermediate',
          estimatedMinutes: 12,
          subtopics: ['Dynamic array (capacity doubling)', 'Struct records', 'Search & GPA stats', 'Clean teardown'],
          shortSummary: 'Implement a heap-backed growable array of Student structs with append, search, and leak-free cleanup.',
          whyImportant: 'Growable dynamic tables (realloc doubling) are the universal foundation of real C applications.',
          realWorldUse: 'In-memory database rows, contact books, and telemetry batches.',
          explanation: [
            'Instead of hardcoding Student list[10], wrap Student *items, size_t len, and size_t cap inside a RecordStore struct.',
            'When len == cap, double capacity cleanly via a temporary realloc pointer.'
          ],
          howItWorks: 'Amortized O(1) push appends records and releases the entire array in store_free().',
          syntax: 'typedef struct { Student *items; size_t len, cap; } Store;',
          keyRules: ['Double cap (new_cap = cap ? cap * 2 : 4) for O(1) amortized growth.', 'Check realloc return value in a temporary pointer before reassigning items.', 'Provide store_free() to release heap array and zero struct fields.'],
          commonMistakes: ['Growing by +1 each insert -> O(n^2) total copies.', 'Leaving dangling items pointer after free().'],
          terminology: [
            { term: 'Dynamic Array / Vector', definition: 'Heap buffer storing length and capacity that grows geometrically via realloc.' },
            { term: 'Amortized O(1)', definition: 'Average constant cost per insertion across geometric capacity doublings.' }
          ],
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\ntypedef struct { int id; char name[24]; double gpa; } Student;\ntypedef struct { Student *data; size_t len, cap; } Store;\n\nint store_push(Store *s, int id, const char *name, double gpa) {\n  if (s->len == s->cap) {\n    size_t ncap = s->cap ? s->cap * 2 : 2;\n    Student *tmp = realloc(s->data, ncap * sizeof *tmp);\n    if (!tmp) return -1;\n    s->data = tmp; s->cap = ncap;\n  }\n  Student *dst = &s->data[s->len++];\n  dst->id = id; dst->gpa = gpa;\n  snprintf(dst->name, sizeof(dst->name), "%s", name);\n  return 0;\n}\n\nint main(void) {\n  Store st = {0};\n  store_push(&st, 1, "Maya", 3.9);\n  store_push(&st, 2, "Liam", 3.7);\n  printf("Count=%zu Top=%s\\n", st.len, st.data[0].name);\n  free(st.data);\n  return 0;\n}',
          expectedOutput: 'Count=2 Top=Maya',
          lineByLine: [
            { line: 'Store st = {0};', explanation: 'Zero-initializes data=NULL, len=0, cap=0 safely.' },
            { line: 'Student *tmp = realloc(...);', explanation: 'Grows capacity from 0 -> 2 without losing data on failure.' },
            { line: 'free(st.data);', explanation: 'Frees entire heap table cleanly.' }
          ],
          exercise: {
            title: 'Find Top-GPA Student',
            question: 'Write Student* best_student(Store *s) returning pointer to highest GPA student; for (Ada 3.6, Kai 3.95) print "Kai".',
            requirements: ['Guard s->len == 0 returning NULL', 'Loop over s->data[0..len-1]'],
            starterCode: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { const char *name; double gpa; } Stud;\nint best_idx(const Stud *a, size_t n) {\n  // Return index of max gpa or -1\n  return -1;\n}\nint main(void) {\n  Stud list[] = {{"Ada", 3.6}, {"Kai", 3.95}};\n  int idx = best_idx(list, 2);\n  if (idx >= 0) printf("%s\\n", list[idx].name);\n  return 0;\n}',
            hint: 'Start best=0; update best=i whenever a[i].gpa > a[best].gpa.',
            testCases: [{ input: '(none)', expectedOutput: 'Kai' }],
            solutionCode: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { const char *name; double gpa; } Stud;\nint best_idx(const Stud *a, size_t n) {\n  if (!a || n == 0) return -1;\n  size_t best = 0;\n  for (size_t i = 1; i < n; i++) {\n    if (a[i].gpa > a[best].gpa) best = i;\n  }\n  return (int)best;\n}\nint main(void) {\n  Stud list[] = {{"Ada", 3.6}, {"Kai", 3.95}};\n  int idx = best_idx(list, 2);\n  if (idx >= 0) printf("%s\\n", list[idx].name);\n  return 0;\n}',
            solutionExplanation: 'Scanning indices 1..n-1 finds Kai (3.95) cleanly with empty guard.'
          },
          mcqs: [
            { q: 'Why double dynamic array capacity rather than adding +1 slot per push?', opts: ['Smaller structs', 'Reduces copying cost across N inserts from O(N^2) to O(N)', 'Avoids realloc()', 'Only 1 heap page'], ans: 1, exp: 'Geometric growth ensures amortized O(1) push time.' },
            { q: 'What does Store st = {0}; guarantee before calling store_push?', opts: ['data is NULL, len is 0, cap is 0 cleanly', 'Allocates 10 slots', 'Frees memory', 'Unusable until malloc'], ans: 0, exp: 'Zero-initialization prevents passing garbage to realloc().' },
            { q: 'Why does realloc(NULL, sz) work safely on the very first insertion?', opts: ['ISO C specifies realloc(NULL, sz) behaves identically to malloc(sz)', 'Creates stack array', 'Crashes without init', 'Sets sz to 0'], ans: 0, exp: 'Passing NULL to realloc behaves like malloc cleanly.' },
            { q: 'Why use snprintf(dst->name, sizeof(dst->name), "%s", name) instead of strcpy?', opts: ['Prevents buffer overflow on long names', 'Formats numbers only', 'Faster hash', 'Allocates heap'], ans: 0, exp: 'snprintf truncates safely inside array bounds and NUL-terminates.' },
            { q: 'What must store_free(Store *s) do after calling free(s->data)?', opts: ['Leave s->data untouched', 'Reset data=NULL, len=0, cap=0 to prevent use-after-free', 'Call exit(0)', 'Free s itself always'], ans: 1, exp: 'Zeroing handle fields makes accidental post-free access safe and detectable.' }
          ]
        },
        {
          id: 'c-project-capstone',
          title: 'Project 3 (Capstone): Arena Bump Allocator & Ring Log Engine',
          chapterTitle: 'Chapter 8: Assessments & Projects',
          difficulty: 'Advanced',
          estimatedMinutes: 14,
          subtopics: ['Custom Arena allocator', 'Alignment math', 'Zero-fragmentation reset', 'High-throughput systems'],
          shortSummary: 'Build a real-world aligned Arena (bump) memory allocator that frees thousands of objects in O(1) time.',
          whyImportant: 'Game engines, compilers, and HTTP servers use Arena allocators to replace slow per-object malloc/free loops.',
          realWorldUse: 'Per-request HTTP memory arenas in Nginx, Clang AST memory pools, and game frame scratchpads.',
          explanation: [
            'An Arena allocates one contiguous slab upfront and hands out slices simply by rounding up an offset pointer to 8-byte alignment.',
            'Instead of calling free() 10,000 times at request end, arena_reset() simply sets offset = 0 in 1 CPU cycle!'
          ],
          howItWorks: 'Aligned offset = (offset + align - 1) & ~(align - 1); check offset + bytes <= cap.',
          syntax: 'size_t aligned = (a->offset + 7) & ~(size_t)7;',
          keyRules: ['Always round bump offset up to target alignment (e.g. 8 bytes) before allocating!', 'Return NULL gracefully when offset + bytes exceeds arena capacity.', 'Check for integer overflow before adding offset + size.'],
          commonMistakes: ['Returning unaligned pointers causing alignment faults or slow memory reads.', 'Computing offset + size without overflow checks.'],
          terminology: [
            { term: 'Arena / Bump Allocator', definition: 'Pre-allocated buffer serving allocations by incrementing an aligned offset.' },
            { term: 'Power-of-Two Alignment', definition: 'Rounding addresses up cleanly using bitmask (x + A - 1) & ~(A - 1).' }
          ],
          code: '#include <stdio.h>\n#include <stdint.h>\n#include <stddef.h>\n\ntypedef struct { uint8_t buf[128]; size_t offset; } Arena;\n\nvoid *arena_alloc(Arena *a, size_t sz) {\n  size_t aligned = (a->offset + 7u) & ~(size_t)7u;\n  if (sz > sizeof(a->buf) - aligned) return NULL;\n  void *ptr = &a->buf[aligned];\n  a->offset = aligned + sz;\n  return ptr;\n}\n\nint main(void) {\n  Arena a = {0};\n  int *x = arena_alloc(&a, sizeof(int));\n  if (x) *x = 777;\n  printf("val=%d used=%zu\\n", x ? *x : 0, a.offset);\n  a.offset = 0; // O(1) bulk free!\n  return 0;\n}',
          expectedOutput: 'val=777 used=4',
          lineByLine: [
            { line: 'size_t aligned = (a->offset + 7u) & ~(size_t)7u;', explanation: 'Rounds current offset up to 8-byte boundary using bitwise mask.' },
            { line: 'if (sz > sizeof(a->buf) - aligned) return NULL;', explanation: 'Overflow-safe capacity check.' },
            { line: 'a.offset = 0;', explanation: 'Reclaims all allocations instantly in O(1) without individual free calls.' }
          ],
          exercise: {
            title: 'Arena Allocation & O(1) Reset',
            question: 'Allocate a 1-byte char (\'Z\') then a 4-byte int (99) from an Arena, print "Z 99", and observe aligned offset.',
            requirements: ['Use 8-byte alignment formula before second alloc'],
            starterCode: '#include <stdio.h>\n#include <stdint.h>\n#include <stddef.h>\n\ntypedef struct { uint8_t buf[64]; size_t offset; } Arena;\nvoid *arena_alloc(Arena *a, size_t sz) {\n  // Implement 8-byte aligned bump alloc\n  return NULL;\n}\nint main(void) {\n  Arena a = {0};\n  char *c = arena_alloc(&a, 1);\n  int *n = arena_alloc(&a, sizeof(int));\n  if (c && n) { *c = \'Z\'; *n = 99; printf("%c %d\\n", *c, *n); }\n  return 0;\n}',
            hint: 'aligned = (a->offset + 7u) & ~(size_t)7u; return &a->buf[aligned];',
            testCases: [{ input: '(none)', expectedOutput: 'Z 99' }],
            solutionCode: '#include <stdio.h>\n#include <stdint.h>\n#include <stddef.h>\n\ntypedef struct { uint8_t buf[64]; size_t offset; } Arena;\nvoid *arena_alloc(Arena *a, size_t sz) {\n  size_t aligned = (a->offset + 7u) & ~(size_t)7u;\n  if (sz > sizeof(a->buf) - aligned) return NULL;\n  void *p = &a->buf[aligned];\n  a->offset = aligned + sz;\n  return p;\n}\nint main(void) {\n  Arena a = {0};\n  char *c = arena_alloc(&a, 1);\n  int *n = arena_alloc(&a, sizeof(int));\n  if (c && n) { *c = \'Z\'; *n = 99; printf("%c %d\\n", *c, *n); }\n  return 0;\n}',
            solutionExplanation: 'c gets offset 0 (next offset 1); aligning up places int n cleanly at offset 8.'
          },
          mcqs: [
            { q: 'What is the time complexity of freeing 50,000 objects allocated inside a single Arena?', opts: ['O(n)', 'O(n log n)', 'O(1) by resetting offset = 0', 'O(n^2)'], ans: 2, exp: 'Resetting offset = 0 discards the entire arena batch immediately.' },
            { q: 'Why write if (sz > cap - aligned) instead of if (aligned + sz > cap)?', opts: ['aligned + sz could integer-overflow size_t on huge sz values', 'Faster subtraction', 'Required by C89', 'Smaller assembly'], ans: 0, exp: 'Subtracting from cap guarantees overflow-free bounds checks.' },
            { q: 'Why round Arena offsets up to 8 or 16 bytes?', opts: ['Matches CPU alignment requirements (doubles, pointers, int64_t)', 'Makes Arena smaller', 'Converts char to int', 'Prevents NUL bytes'], ans: 0, exp: 'Natural alignment prevents unaligned hardware faults and split cache reads.' },
            { q: 'Which real-world C systems rely heavily on Arena / Pool allocators?', opts: ['Nginx per-request pools and compiler AST nodes', 'Standard Python scripts', 'Browser CSS selectors', 'SQL keywords'], ans: 0, exp: 'High-throughput C servers minimize per-object malloc/free overhead via arenas.' },
            { q: 'When is an Arena allocator a bad fit?', opts: ['Short-lived request lifetimes', 'When individual items have wildly different, unpredictable free lifetimes', 'Compiler AST building', 'Game frame scratchpads'], ans: 1, exp: 'Arenas do not reclaim individual items until the whole arena resets.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'c-proj-calc',
      title: 'CLI Scientific & Bitwise Calculator',
      difficulty: 'Beginner',
      overview: 'Build a modular command-line calculator supporting arithmetic, modulo, power, and bitwise flags with strict zero-division guards.',
      objectives: ['Decouple pure C calculation helpers from I/O', 'Validate input bounds cleanly'],
      requiredConcepts: ['Functions', 'switch-case', 'Bitwise ops', 'Error status codes'],
      steps: [
        'Define status return codes and pure calc_exec(char op, int a, int b, int *out).',
        'Handle +, -, *, /, %, and bitwise &, |, ^ cleanly.',
        'Guard zero divisors and print results from main().'
      ],
      sourceCode: '#include <stdio.h>\nint calc_exec(char op, int a, int b, int *out) {\n  switch(op) {\n    case \'+\': *out = a + b; return 0;\n    case \'-\': *out = a - b; return 0;\n    case \'*\': *out = a * b; return 0;\n    case \'/\': if (!b) return -1; *out = a / b; return 0;\n    case \'%\': if (!b) return -1; *out = a % b; return 0;\n    default: return -2;\n  }\n}\nint main(void){ int r=0; calc_exec(\'*\',6,7,&r); printf("%d\\n",r); return 0; }',
      expectedResult: '42',
      explanation: 'Demonstrates clean C error-code propagation and guarded arithmetic.',
      extensions: ['Add strtol CLI argument parsing from argc/argv.', 'Add floating-point scientific helpers from <math.h>.'],
      languageLabel: 'C'
    },
    {
      id: 'c-proj-student-mgmt',
      title: 'Dynamic Student Record Manager (Structs & File I/O)',
      difficulty: 'Intermediate',
      overview: 'Implement a growable heap Store of Student structs supporting append, lookup, CSV export/import, and clean memory release.',
      objectives: ['Manage realloc geometric capacity doubling', 'Serialize struct fields safely with snprintf/fopen'],
      requiredConcepts: ['Structs', 'realloc', 'FILE* I/O', 'Bounds checks'],
      steps: [
        'Define Student and Store wrapper structs with length and capacity.',
        'Implement safe realloc doubling inside store_push().',
        'Add CSV persistence via fopen("students.csv", "w") and fclose().'
      ],
      sourceCode: '#include <stdio.h>\n#include <stdlib.h>\ntypedef struct { int id; char name[24]; double gpa; } Student;\nint main(void){ Student s={1,"Maya",3.9}; printf("%d,%s,%.1f\\n",s.id,s.name,s.gpa); return 0; }',
      expectedResult: '1,Maya,3.9',
      explanation: 'Combines heap-allocated records with clean formatted persistence.',
      extensions: ['Sort records by GPA with qsort().', 'Load saved CSV rows cleanly on startup.'],
      languageLabel: 'C'
    },
    {
      id: 'c-proj-arena',
      title: 'Zero-Fragmentation Arena Allocator & HTTP Log Engine',
      difficulty: 'Advanced',
      overview: 'Architect an aligned bump Arena allocator for high-throughput request processing with O(1) reset.',
      objectives: ['Apply bitwise alignment math', 'Guard integer overflows', 'Eliminate per-object heap fragmentation'],
      requiredConcepts: ['Pointers', 'Bitwise Alignment', 'Structs', 'Size_t overflow safety'],
      steps: [
        'Create Arena struct backed by fixed or heap slab buffer.',
        'Compute 8-byte aligned offset via (offset + 7u) & ~(size_t)7u.',
        'Validate size bounds safely without overflow and support O(1) arena_reset().'
      ],
      sourceCode: '#include <stdio.h>\n#include <stdint.h>\ntypedef struct { uint8_t buf[128]; size_t off; } Arena;\nvoid* a_alloc(Arena* a, size_t n){ size_t al=(a->off+7u)&~(size_t)7u; if(n>128-al) return NULL; a->off=al+n; return &a->buf[al]; }\nint main(void){ Arena a={0}; int* p=a_alloc(&a,sizeof*p); *p=777; printf("%d\\n",*p); return 0; }',
      expectedResult: '777',
      explanation: 'Demonstrates industry-grade C systems memory pooling used in Nginx and game engines.',
      extensions: ['Chain linked slabs dynamically when the first block fills.', 'Integrate AddressSanitizer in tests.'],
      languageLabel: 'C'
    }
  ]
};
