import type { Track } from '../../types/curriculum';

export const cAndCppTracks: Track[] = [
  {
    id: 'c',
    name: 'C Programming',
    shortName: 'C',
    courseTitle: 'Complete C Systems Programming Mastery',
    tagline: 'From compiler execution and pointers to dynamic heap allocation, file I/O, bitwise logic, and C data structures.',
    category: 'systems',
    badge: '10 Comprehensive Modules',
    description:
      'Master C from program structure and compilation through storage classes, pointer arithmetic, structs/unions, malloc/free, file handling, preprocessor macros, bitwise operations, CLI arguments, and linked data structures.',
    highlights: ['Pointers & Memory', 'Structs, Unions & Files', 'Bitwise & Systems'],
    finalAssessment: [
      {
        id: 'c-final-1',
        question: 'Which operator retrieves the memory address of a variable x in C?',
        options: ['*', '&', '->', 'sizeof'],
        correctIndex: 1,
        explanation: 'The unary address-of operator & returns the memory address of a variable.'
      },
      {
        id: 'c-final-2',
        question: 'Which standard library function allocates zero-initialized contiguous heap memory for an array?',
        options: ['malloc()', 'calloc()', 'realloc()', 'alloca()'],
        correctIndex: 1,
        explanation: 'calloc(n, size) allocates n elements and initializes every byte to zero.'
      },
      {
        id: 'c-final-3',
        question: 'What happens if free() is never called on dynamically allocated heap memory in a long-running C server?',
        options: ['Stack overflow', 'Memory leak', 'Compile error', 'Automatic garbage collection'],
        correctIndex: 1,
        explanation: 'C has no garbage collector; unfreed heap blocks remain reserved until process termination, causing memory leaks.'
      }
    ],
    modules: [
      {
        id: 'c-m1-basics',
        title: 'Module 1: Program Structure, Types & Control Flow',
        description: 'Compilation pipeline, constants, data types, operators, conditionals, loops, and pattern programming.',
        chapterTest: [
          {
            id: 'c-m1-test-1',
            question: 'Which stage of GCC converts preprocessed C source (.i) into assembly code (.s)?',
            options: ['Preprocessor', 'Compiler', 'Assembler', 'Linker'],
            correctIndex: 1,
            explanation: 'The compiler translates preprocessed C code into target architecture assembly instructions.'
          },
          {
            id: 'c-m1-test-2',
            question: 'What is the result of integer division 7 / 2 in C?',
            options: ['3.5', '3', '4', 'Compile error'],
            correctIndex: 1,
            explanation: 'Dividing two int operands truncates the fractional part toward zero, yielding 3.'
          }
        ],
        lessons: [
          {
            id: 'c-hello',
            stepNumber: 1,
            title: 'Program Structure, Compiler & Execution',
            chapterTitle: 'Chapter 1: Getting Started with C',
            subtopics: ['Preprocessor #include', 'main() entry point', 'GCC 4-stage compilation', 'Exit status codes'],
            shortSummary: 'Understand how C source files are preprocessed, compiled, assembled, linked, and executed from main().',
            difficulty: 'Beginner',
            estimatedMinutes: 6,
            published: true,
            detailedExplanation: [
              'Every executable C program starts execution at the main() function and returns an integer status code to the operating system.',
              'Before running, GCC runs four distinct stages: Preprocessing (#include/#define expansion), Compilation (C to assembly), Assembly (machine object .o), and Linking (combining stdio library code).'
            ],
            keyTakeaways: [
              '#include <stdio.h> provides printf and scanf declarations.',
              'return 0 signals successful completion to the OS shell.',
              'Every C statement ends with a semicolon (;).'
            ],
            realWorldUse: 'Linux kernel boot code, embedded microcontroller firmware, and system CLI tools.',
            languageLabel: 'C',
            runnerKind: 'simulated',
            code: `#include <stdio.h>

int main(void) {
  printf("Hello, World!\\n");
  return 0;
}`,
            expectedOutput: `Hello, World!`,
            intro: {
              whatIsIt: 'The foundational skeleton of every C program—preprocessor headers, main() entry point, and return status.',
              whyImportant: 'Knowing how C compiles and links explains linker errors, missing header warnings, and how native binaries run on OS hardware.',
              whereUsed: 'Operating system kernels (Linux/Windows drivers), IoT firmware, Git, Redis, and Python CPython runtime.',
              prerequisites: ['Basic familiarity with using a text editor and terminal.']
            },
            explanation: {
              simpleDefinition: 'A C program is a collection of functions starting at main(), compiled directly into native CPU machine code.',
              detailedExplanation: [
                'Lines beginning with # are handled by the C Preprocessor before compilation. #include <stdio.h> pastes standard input/output declarations into your translation unit.',
                'The operating system loader calls main(void). Returning 0 communicates zero errors; non-zero exit codes indicate failure in shell scripts and CI pipelines.'
              ],
              howItWorks: 'gcc main.c -o app runs cpp (preprocessor) -> cc1 (compiler) -> as (assembler) -> ld (linker) to produce an executable binary.',
              importantRules: [
                'Always declare return type int on main() in standard ISO C.',
                'Include <stdio.h> before calling printf().',
                'Escape special characters inside strings (\\n for newline, \\\\ for backslash).'
              ],
              syntax: `#include <header.h>\n\nint main(void) {\n  /* statements */\n  return 0;\n}`,
              terminology: [
                { term: 'Translation Unit', definition: 'A .c source file after all #include headers and #define macros are expanded.' },
                { term: 'Linker (ld)', definition: 'Combines compiled .o object files and external libraries into a single binary.' }
              ]
            },
            examples: [
              {
                id: 'c-hello-ex1',
                level: 'Basic',
                title: 'Minimal Hello World',
                code: `#include <stdio.h>\n\nint main(void) {\n  printf("Hello, World!\\n");\n  return 0;\n}`,
                expectedOutput: 'Hello, World!',
                lineByLine: [
                  { line: '#include <stdio.h>', explanation: 'Imports standard I/O declarations including printf.' },
                  { line: 'int main(void) {', explanation: 'Program entry point accepting no arguments.' },
                  { line: 'printf("Hello, World!\\n");', explanation: 'Prints formatted text followed by a newline.' },
                  { line: 'return 0;', explanation: 'Returns exit code 0 (success) to the OS.' }
                ],
                observations: ['printf does not automatically append a newline unless \\n is included.']
              },
              {
                id: 'c-hello-ex2',
                level: 'Intermediate',
                title: 'Multi-line Formatted Diagnostics',
                code: `#include <stdio.h>\n\nint main(void) {\n  printf("Service: %s\\nPort: %d\\n", "auth-daemon", 8080);\n  return 0;\n}`,
                expectedOutput: 'Service: auth-daemon\nPort: 8080',
                lineByLine: [
                  { line: 'printf("Service: %s\\nPort: %d\\n", "auth-daemon", 8080);', explanation: 'Replaces %s with a string literal and %d with an integer.' }
                ],
                observations: ['Format specifiers must match argument types in order.']
              },
              {
                id: 'c-hello-ex3',
                level: 'Real-World',
                title: 'CLI Banner with Compile Timestamp Macro',
                code: `#include <stdio.h>\n\nint main(void) {\n  printf("Build Ready | ISO C Standard: %ld\\n", __STDC_VERSION__);\n  return 0;\n}`,
                expectedOutput: 'Build Ready | ISO C Standard: 201710',
                lineByLine: [
                  { line: '__STDC_VERSION__', explanation: 'Predefined compiler macro reporting the active ISO C standard version.' }
                ],
                observations: ['Compilers expose predefined macros like __FILE__, __LINE__, and __STDC_VERSION__ for logging.']
              }
            ],
            exercises: [
              {
                id: 'c-hello-exer-1',
                difficulty: 'Beginner',
                title: 'Print System Info Header',
                question: 'Write a C program that prints your name on line 1 and "Language: C" on line 2.',
                requirements: ['Include <stdio.h>', 'Use two printf calls or one with \\n', 'Return 0'],
                inputFormat: 'None',
                outputFormat: 'Two lines of text',
                starterCode: `#include <stdio.h>\n\nint main(void) {\n  // Print two lines here\n  return 0;\n}`,
                testCases: [{ input: '', expectedOutput: 'Dev\nLanguage: C' }],
                hint: 'Remember to put \\n at the end of the first string.',
                solutionCode: `#include <stdio.h>\n\nint main(void) {\n  printf("Dev\\n");\n  printf("Language: C\\n");\n  return 0;\n}`,
                solutionExplanation: 'Two printf calls with \\n output each phrase on its own line.'
              },
              {
                id: 'c-hello-exer-2',
                difficulty: 'Intermediate',
                title: 'Formatted Version Output',
                question: 'Print "Kernel v2.4 (64-bit)" using %d and %s format specifiers.',
                requirements: ['Use %s for name and %d for major/minor integers'],
                inputFormat: 'None',
                outputFormat: 'Kernel v2.4 (64-bit)',
                starterCode: `#include <stdio.h>\nint main(void) {\n  return 0;\n}`,
                testCases: [{ input: '', expectedOutput: 'Kernel v2.4 (64-bit)' }],
                hint: 'printf("%s v%d.%d (%d-bit)\\n", ...)',
                solutionCode: `#include <stdio.h>\nint main(void) {\n  printf("%s v%d.%d (%d-bit)\\n", "Kernel", 2, 4, 64);\n  return 0;\n}`,
                solutionExplanation: 'Positional %s and %d placeholders substitute string and integer arguments cleanly.'
              },
              {
                id: 'c-hello-exer-3',
                difficulty: 'Advanced',
                title: 'Return Non-Zero Failure Status',
                question: 'Simulate a startup health check where port <= 0 returns exit code 1 and prints an error.',
                requirements: ['Check int port = 0;', 'Print "Invalid port" and return 1 when port <= 0'],
                inputFormat: 'Hardcoded port = 0',
                outputFormat: 'Invalid port',
                starterCode: `#include <stdio.h>\nint main(void) {\n  int port = 0;\n  return 0;\n}`,
                testCases: [{ input: '', expectedOutput: 'Invalid port' }],
                hint: 'Use if (port <= 0) { printf(...); return 1; }',
                solutionCode: `#include <stdio.h>\nint main(void) {\n  int port = 0;\n  if (port <= 0) {\n    printf("Invalid port\\n");\n    return 1;\n  }\n  return 0;\n}`,
                solutionExplanation: 'Returning 1 alerts parent shells and CI runners that the check failed.'
              }
            ],
            practicePrograms: [
              {
                id: 'c-pp-mult',
                difficulty: 'Beginner',
                title: 'Multiplication Table (5x)',
                problem: 'Print the multiplication table for n = 5 from 1 to 10.',
                code: `#include <stdio.h>\nint main(void) {\n  for (int i = 1; i <= 5; i++) printf("5 x %d = %d\\n", i, 5 * i);\n  return 0;\n}`,
                expectedOutput: `5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25`,
                explanation: 'Loops from 1 to 5 multiplying n * i each iteration.'
              },
              {
                id: 'c-pp-fact',
                difficulty: 'Beginner',
                title: 'Factorial of N',
                problem: 'Compute 5! iteratively using a long long accumulator.',
                code: `#include <stdio.h>\nint main(void) {\n  long long f = 1;\n  for (int i = 2; i <= 5; i++) f *= i;\n  printf("5! = %lld\\n", f);\n  return 0;\n}`,
                expectedOutput: `5! = 120`,
                explanation: 'Using long long prevents 32-bit overflow up to 20!.'
              },
              {
                id: 'c-pp-reverse',
                difficulty: 'Beginner',
                title: 'Reverse Digits of an Integer',
                problem: 'Reverse 1234 into 4321 using % 10 and / 10.',
                code: `#include <stdio.h>\nint main(void) {\n  int n = 1234, rev = 0;\n  while (n > 0) { rev = rev * 10 + (n % 10); n /= 10; }\n  printf("%d\\n", rev);\n  return 0;\n}`,
                expectedOutput: `4321`,
                explanation: 'Extracts the last digit with n % 10 and shifts rev left in base 10.'
              },
              {
                id: 'c-pp-palindrome',
                difficulty: 'Intermediate',
                title: 'Check Palindrome Number',
                problem: 'Verify whether 1221 reads the same forwards and backwards.',
                code: `#include <stdio.h>\nint main(void) {\n  int n = 1221, orig = n, rev = 0;\n  while (n > 0) { rev = rev * 10 + (n % 10); n /= 10; }\n  printf("%s\\n", orig == rev ? "Palindrome" : "Not");\n  return 0;\n}`,
                expectedOutput: `Palindrome`,
                explanation: 'Compare reversed integer against the preserved orig copy.'
              },
              {
                id: 'c-pp-armstrong',
                difficulty: 'Intermediate',
                title: 'Check Armstrong Number (153)',
                problem: 'Verify whether sum of cubes of digits of 153 equals 153.',
                code: `#include <stdio.h>\nint main(void) {\n  int n = 153, orig = n, sum = 0;\n  while (n > 0) { int d = n % 10; sum += d * d * d; n /= 10; }\n  printf("%s\\n", sum == orig ? "Armstrong" : "Not");\n  return 0;\n}`,
                expectedOutput: `Armstrong`,
                explanation: '1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.'
              },
              {
                id: 'c-pp-fib',
                difficulty: 'Intermediate',
                title: 'Fibonacci Series (First 6 Terms)',
                problem: 'Print the first 6 Fibonacci numbers iteratively in O(1) space.',
                code: `#include <stdio.h>\nint main(void) {\n  int a = 0, b = 1;\n  for (int i = 0; i < 6; i++) { printf("%d ", a); int nxt = a + b; a = b; b = nxt; }\n  return 0;\n}`,
                expectedOutput: `0 1 1 2 3 5`,
                explanation: 'Advances two rolling variables (a, b) without recursion overhead.'
              },
              {
                id: 'c-pp-floyd',
                difficulty: 'Advanced',
                title: "Floyd's Triangle Pattern",
                problem: 'Print 4 rows of sequential integers forming Floyd’s Triangle.',
                code: `#include <stdio.h>\nint main(void) {\n  int val = 1;\n  for (int r = 1; r <= 4; r++) {\n    for (int c = 1; c <= r; c++) printf("%d ", val++);\n    printf("\\n");\n  }\n  return 0;\n}`,
                expectedOutput: `1 \n2 3 \n4 5 6 \n7 8 9 10`,
                explanation: 'Row r prints r consecutive numbers incrementing val++.'
              },
              {
                id: 'c-pp-pascal',
                difficulty: 'Advanced',
                title: "Pascal's Triangle (4 Rows)",
                problem: 'Compute binomial coefficients row-by-row without factorials.',
                code: `#include <stdio.h>\nint main(void) {\n  for (int r = 0; r < 4; r++) {\n    int coef = 1;\n    for (int c = 0; c <= r; c++) {\n      printf("%d ", coef);\n      coef = coef * (r - c) / (c + 1);\n    }\n    printf("\\n");\n  }\n  return 0;\n}`,
                expectedOutput: `1 \n1 1 \n1 2 1 \n1 3 3 1`,
                explanation: 'Updates C(r, c+1) = C(r, c) * (r - c) / (c + 1) in O(1) per element.'
              }
            ],
            assessments: {
              mcqs: [
                {
                  id: 'c-hello-mcq-1',
                  question: 'Which header file must be included to use printf() in standard C?',
                  options: ['<stdlib.h>', '<stdio.h>', '<string.h>', '<math.h>'],
                  correctIndex: 1,
                  explanation: '<stdio.h> declares standard I/O functions such as printf, fprintf, and scanf.'
                },
                {
                  id: 'c-hello-mcq-2',
                  question: 'What does returning 0 from main() indicate to the operating system?',
                  options: ['Program crashed', 'Zero bytes allocated', 'Program succeeded without errors', 'Infinite loop'],
                  correctIndex: 2,
                  explanation: 'By POSIX and C convention, exit status 0 means success; non-zero indicates an error.'
                },
                {
                  id: 'c-hello-mcq-3',
                  question: 'Which GCC stage expands #include and #define directives?',
                  options: ['Linker', 'Assembler', 'Preprocessor', 'Optimizer'],
                  correctIndex: 2,
                  explanation: 'The C Preprocessor (cpp) handles all # directives before actual compilation.'
                },
                {
                  id: 'c-hello-mcq-4',
                  question: 'Which escape sequence moves output to the next line?',
                  options: ['\\t', '\\n', '\\0', '\\r'],
                  correctIndex: 1,
                  explanation: '\\n is the newline escape character; \\0 is the null string terminator.'
                },
                {
                  id: 'c-hello-mcq-5',
                  question: 'What is the entry point function required in every hosted C executable?',
                  options: ['start()', 'init()', 'main()', 'run()'],
                  correctIndex: 2,
                  explanation: 'The C runtime startup code invokes main().'
                }
              ],
              outputPredictions: [
                {
                  id: 'c-hello-op-1',
                  code: `printf("A");\nprintf("B\\nC");`,
                  expectedOutput: 'AB\nC',
                  explanation: 'The first printf has no newline, so B prints immediately after A before \\n breaks to C.'
                },
                {
                  id: 'c-hello-op-2',
                  code: `printf("100%% ready");`,
                  expectedOutput: '100% ready',
                  explanation: '%% prints a literal percent sign in printf format strings.'
                },
                {
                  id: 'c-hello-op-3',
                  code: `printf("%d + %d = %d", 2, 3, 2 + 3);`,
                  expectedOutput: '2 + 3 = 5',
                  explanation: 'Expressions like 2 + 3 are evaluated before passing to printf.'
                }
              ],
              findErrors: [
                {
                  id: 'c-hello-err-1',
                  buggyCode: `int main() {\n  printf("Hi")\n  return 0;\n}`,
                  errorDescription: 'Missing semicolon after printf("Hi") and missing #include <stdio.h>.',
                  fixedCode: `#include <stdio.h>\nint main(void) {\n  printf("Hi");\n  return 0;\n}`
                },
                {
                  id: 'c-hello-err-2',
                  buggyCode: `#include <stdio.h>\nint main(void) {\n  printf('Hello');\n  return 0;\n}`,
                  errorDescription: "Single quotes denote a char literal in C, not a string literal.",
                  fixedCode: `#include <stdio.h>\nint main(void) {\n  printf("Hello");\n  return 0;\n}`
                }
              ],
              shortAnswers: [
                {
                  question: 'Why does C require a linking stage after compiling .c files to .o object files?',
                  sampleAnswer: 'Object files contain unresolved calls like printf(). The linker resolves those symbols against the C standard library (libc) and other project object files.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'What is the difference between #include <stdio.h> and #include "myheader.h"?',
                  answer: 'Angle brackets search standard system include directories first, while double quotes search the current project directory first before falling back to system paths.'
                }
              ]
            }
          },
          {
            id: 'c-vars-loops',
            stepNumber: 2,
            title: 'Data Types, Type Conversion & Loops',
            chapterTitle: 'Chapter 2: Types, Operators & Iteration',
            subtopics: ['int, float, double, char', 'const & #define', 'Explicit casting', 'for, while & nested loops'],
            shortSummary: 'Choose exact-width types, avoid integer-division bugs via explicit casts, and iterate arrays cleanly.',
            difficulty: 'Beginner',
            estimatedMinutes: 7,
            published: true,
            detailedExplanation: [
              'C is statically typed: every variable declares its memory size and representation upfront (char, int, float, double).',
              'Implicit type promotion and explicit casts like (double)total / count prevent silent precision loss.'
            ],
            keyTakeaways: [
              'Use double for floating-point precision over float.',
              'Cast at least one operand to double before division to avoid truncation.',
              'for loops combine init, condition, and step cleanly.'
            ],
            realWorldUse: 'Sensor scaling, audio DSP loops, embedded PWM calculations.',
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
            expectedOutput: `Sum: 43`,
            intro: {
              whatIsIt: 'Primitive value representations, type casting rules, and iterative loop constructs in C.',
              whyImportant: 'Choosing wrong integer widths causes overflow bugs; forgetting explicit casts causes silent integer division.',
              whereUsed: 'Numerical kernels, microcontroller register math, array iteration.',
              prerequisites: ['C Hello World & printf format specifiers']
            },
            explanation: {
              simpleDefinition: 'Variables reserve typed bytes on the stack; loops repeat statements until a termination condition becomes false.',
              detailedExplanation: [
                'C provides int (typically 32-bit), char (8-bit), float (32-bit IEEE-754), and double (64-bit). Modern C (<stdint.h>) also provides exact widths like int32_t and uint8_t.',
                'When two ints are divided, C truncates decimals. Casting (double)sum / n promotes the division to floating point.'
              ],
              howItWorks: 'for (init; cond; step) evaluates init once, checks cond before each body execution, and executes step after each iteration.',
              importantRules: [
                'Uninitialized local variables contain garbage stack memory—always initialize them.',
                'sizeof(type) returns byte size at compile time.',
                'Use const for read-only variables to let the compiler enforce immutability.'
              ],
              syntax: `const double PI = 3.14159;\ndouble ratio = (double)a / b;`,
              terminology: [
                { term: 'Type Casting', definition: 'Explicitly converting a value to another type with (target_type)expr.' },
                { term: 'Integer Overflow', definition: 'Exceeding the maximum value representable by an integer width.' }
              ]
            },
            examples: [
              {
                id: 'c-vars-ex1',
                level: 'Basic',
                title: 'Average with Explicit Cast',
                code: `#include <stdio.h>\nint main(void) {\n  int total = 7, count = 2;\n  double avg = (double)total / count;\n  printf("Avg: %.1f\\n", avg);\n  return 0;\n}`,
                expectedOutput: 'Avg: 3.5',
                lineByLine: [
                  { line: 'double avg = (double)total / count;', explanation: 'Casts total to double so division produces 3.5 instead of 3.' }
                ],
                observations: ['%.1f formats a double to 1 decimal place.']
              },
              {
                id: 'c-vars-ex2',
                level: 'Intermediate',
                title: 'Nested Loop Right-Triangle Pattern',
                code: `#include <stdio.h>\nint main(void) {\n  for (int i = 1; i <= 3; i++) {\n    for (int j = 0; j < i; j++) printf("*");\n    printf("\\n");\n  }\n  return 0;\n}`,
                expectedOutput: '*\n**\n***',
                lineByLine: [
                  { line: 'for (int j = 0; j < i; j++)', explanation: 'Prints i asterisks on row i.' }
                ],
                observations: ['Outer loop controls rows; inner loop controls columns.']
              },
              {
                id: 'c-vars-ex3',
                level: 'Real-World',
                title: 'Bounded Retry Polling Loop',
                code: `#include <stdio.h>\nint main(void) {\n  int attempts = 0, ready = 0;\n  while (attempts < 3 && !ready) {\n    attempts++;\n    if (attempts == 2) ready = 1;\n  }\n  printf("Ready on attempt %d\\n", attempts);\n  return 0;\n}`,
                expectedOutput: 'Ready on attempt 2',
                lineByLine: [
                  { line: 'while (attempts < 3 && !ready)', explanation: 'Stops immediately once device is ready or max retries hit.' }
                ],
                observations: ['Always cap hardware polling loops with a max attempt bound to avoid hangs.']
              }
            ],
            exercises: [
              {
                id: 'c-vars-exer-1',
                difficulty: 'Beginner',
                title: 'Celsius to Fahrenheit',
                question: 'Convert 25°C to Fahrenheit using floating-point division (9.0 / 5.0 * c + 32).',
                requirements: ['Print Fahrenheit with 1 decimal place'],
                inputFormat: 'int c = 25',
                outputFormat: '77.0',
                starterCode: `#include <stdio.h>\nint main(void) {\n  int c = 25;\n  return 0;\n}`,
                testCases: [{ input: '', expectedOutput: '77.0' }],
                hint: 'Use 9.0 / 5.0 instead of 9 / 5.',
                solutionCode: `#include <stdio.h>\nint main(void) {\n  int c = 25;\n  printf("%.1f\\n", (9.0 / 5.0) * c + 32);\n  return 0;\n}`,
                solutionExplanation: '9.0 / 5.0 evaluates as 1.8 in double precision.'
              },
              {
                id: 'c-vars-exer-2',
                difficulty: 'Intermediate',
                title: 'Sum Even Numbers',
                question: 'Sum all even integers from 1 to 10 inclusive.',
                requirements: ['Use a for loop and % modulo operator'],
                inputFormat: '1..10',
                outputFormat: '30',
                starterCode: `#include <stdio.h>\nint main(void) {\n  int sum = 0;\n  return 0;\n}`,
                testCases: [{ input: '', expectedOutput: '30' }],
                hint: 'if (i % 2 == 0) sum += i;',
                solutionCode: `#include <stdio.h>\nint main(void) {\n  int sum = 0;\n  for (int i = 1; i <= 10; i++) if (i % 2 == 0) sum += i;\n  printf("%d\\n", sum);\n  return 0;\n}`,
                solutionExplanation: '2 + 4 + 6 + 8 + 10 equals 30.'
              },
              {
                id: 'c-vars-exer-3',
                difficulty: 'Advanced',
                title: 'Prime Number Check',
                question: 'Check if n = 29 is prime using a loop up to i * i <= n.',
                requirements: ['Print "Prime" or "Not Prime"'],
                inputFormat: 'int n = 29',
                outputFormat: 'Prime',
                starterCode: `#include <stdio.h>\nint main(void) {\n  int n = 29;\n  return 0;\n}`,
                testCases: [{ input: '', expectedOutput: 'Prime' }],
                hint: 'Loop i from 2 while i * i <= n.',
                solutionCode: `#include <stdio.h>\nint main(void) {\n  int n = 29, isPrime = n > 1;\n  for (int i = 2; i * i <= n; i++) {\n    if (n % i == 0) { isPrime = 0; break; }\n  }\n  printf("%s\\n", isPrime ? "Prime" : "Not Prime");\n  return 0;\n}`,
                solutionExplanation: 'Testing divisors up to sqrt(n) runs in O(sqrt(n)) time.'
              }
            ],
            practicePrograms: [
              {
                id: 'c-pp-mult',
                difficulty: 'Beginner',
                title: 'Multiplication Table (5x)',
                problem: 'Print the multiplication table for n = 5 from 1 to 10.',
                code: `#include <stdio.h>\nint main(void) {\n  for (int i = 1; i <= 5; i++) printf("5 x %d = %d\\n", i, 5 * i);\n  return 0;\n}`,
                expectedOutput: `5 x 1 = 5\n5 x 2 = 10\n5 x 3 = 15\n5 x 4 = 20\n5 x 5 = 25`,
                explanation: 'Loops from 1 to 5 multiplying n * i each iteration.'
              },
              {
                id: 'c-pp-fact',
                difficulty: 'Beginner',
                title: 'Factorial of N',
                problem: 'Compute 5! iteratively using a long long accumulator.',
                code: `#include <stdio.h>\nint main(void) {\n  long long f = 1;\n  for (int i = 2; i <= 5; i++) f *= i;\n  printf("5! = %lld\\n", f);\n  return 0;\n}`,
                expectedOutput: `5! = 120`,
                explanation: 'Using long long prevents 32-bit overflow up to 20!.'
              },
              {
                id: 'c-pp-reverse',
                difficulty: 'Beginner',
                title: 'Reverse Digits of an Integer',
                problem: 'Reverse 1234 into 4321 using % 10 and / 10.',
                code: `#include <stdio.h>\nint main(void) {\n  int n = 1234, rev = 0;\n  while (n > 0) { rev = rev * 10 + (n % 10); n /= 10; }\n  printf("%d\\n", rev);\n  return 0;\n}`,
                expectedOutput: `4321`,
                explanation: 'Extracts the last digit with n % 10 and shifts rev left in base 10.'
              },
              {
                id: 'c-pp-palindrome',
                difficulty: 'Intermediate',
                title: 'Check Palindrome Number',
                problem: 'Verify whether 1221 reads the same forwards and backwards.',
                code: `#include <stdio.h>\nint main(void) {\n  int n = 1221, orig = n, rev = 0;\n  while (n > 0) { rev = rev * 10 + (n % 10); n /= 10; }\n  printf("%s\\n", orig == rev ? "Palindrome" : "Not");\n  return 0;\n}`,
                expectedOutput: `Palindrome`,
                explanation: 'Compare reversed integer against the preserved orig copy.'
              },
              {
                id: 'c-pp-armstrong',
                difficulty: 'Intermediate',
                title: 'Check Armstrong Number (153)',
                problem: 'Verify whether sum of cubes of digits of 153 equals 153.',
                code: `#include <stdio.h>\nint main(void) {\n  int n = 153, orig = n, sum = 0;\n  while (n > 0) { int d = n % 10; sum += d * d * d; n /= 10; }\n  printf("%s\\n", sum == orig ? "Armstrong" : "Not");\n  return 0;\n}`,
                expectedOutput: `Armstrong`,
                explanation: '1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153.'
              },
              {
                id: 'c-pp-fib',
                difficulty: 'Intermediate',
                title: 'Fibonacci Series (First 6 Terms)',
                problem: 'Print the first 6 Fibonacci numbers iteratively in O(1) space.',
                code: `#include <stdio.h>\nint main(void) {\n  int a = 0, b = 1;\n  for (int i = 0; i < 6; i++) { printf("%d ", a); int nxt = a + b; a = b; b = nxt; }\n  return 0;\n}`,
                expectedOutput: `0 1 1 2 3 5`,
                explanation: 'Advances two rolling variables (a, b) without recursion overhead.'
              },
              {
                id: 'c-pp-floyd',
                difficulty: 'Advanced',
                title: "Floyd's Triangle Pattern",
                problem: 'Print 4 rows of sequential integers forming Floyd’s Triangle.',
                code: `#include <stdio.h>\nint main(void) {\n  int val = 1;\n  for (int r = 1; r <= 4; r++) {\n    for (int c = 1; c <= r; c++) printf("%d ", val++);\n    printf("\\n");\n  }\n  return 0;\n}`,
                expectedOutput: `1 \n2 3 \n4 5 6 \n7 8 9 10`,
                explanation: 'Row r prints r consecutive numbers incrementing val++.'
              },
              {
                id: 'c-pp-pascal',
                difficulty: 'Advanced',
                title: "Pascal's Triangle (4 Rows)",
                problem: 'Compute binomial coefficients row-by-row without factorials.',
                code: `#include <stdio.h>\nint main(void) {\n  for (int r = 0; r < 4; r++) {\n    int coef = 1;\n    for (int c = 0; c <= r; c++) {\n      printf("%d ", coef);\n      coef = coef * (r - c) / (c + 1);\n    }\n    printf("\\n");\n  }\n  return 0;\n}`,
                expectedOutput: `1 \n1 1 \n1 2 1 \n1 3 3 1`,
                explanation: 'Updates C(r, c+1) = C(r, c) * (r - c) / (c + 1) in O(1) per element.'
              }
            ],
            assessments: {
              mcqs: [
                {
                  id: 'c-vars-mcq-1',
                  question: 'What is the output of printf("%d", 5 / 2); in C?',
                  options: ['2.5', '2', '3', 'Undefined'],
                  correctIndex: 1,
                  explanation: 'Integer division discards the remainder and evaluates to 2.'
                },
                {
                  id: 'c-vars-mcq-2',
                  question: 'Which loop is guaranteed to execute its body at least once?',
                  options: ['for', 'while', 'do...while', 'switch'],
                  correctIndex: 2,
                  explanation: 'do...while checks its condition at the bottom after running the body once.'
                },
                {
                  id: 'c-vars-mcq-3',
                  question: 'What does sizeof(char) always evaluate to in ISO C?',
                  options: ['1 byte', '2 bytes', '4 bytes', 'Depends on CPU'],
                  correctIndex: 0,
                  explanation: 'By C standard definition, sizeof(char) is always 1.'
                },
                {
                  id: 'c-vars-mcq-4',
                  question: 'Which operator has higher precedence in C?',
                  options: ['=', '+', '*', '&&'],
                  correctIndex: 2,
                  explanation: 'Multiplication (*) binds tighter than addition (+), logical AND (&&), and assignment (=).'
                },
                {
                  id: 'c-vars-mcq-5',
                  question: 'What happens when a local non-static int variable is declared without initialization?',
                  options: ['Set to 0', 'Set to -1', 'Contains indeterminate garbage value', 'Compile error'],
                  correctIndex: 2,
                  explanation: 'Automatic stack variables hold indeterminate bytes until explicitly assigned.'
                }
              ],
              outputPredictions: [
                {
                  id: 'c-vars-op-1',
                  code: `int x = 5; printf("%d %d", x++, ++x);`,
                  expectedOutput: 'Undefined behavior (avoid multiple unsequenced increments)',
                  explanation: 'Modifying the same scalar twice without a sequence point is undefined behavior in C.'
                },
                {
                  id: 'c-vars-op-2',
                  code: `int a = 10; printf("%d", a == 10);`,
                  expectedOutput: '1',
                  explanation: 'Relational expressions in C evaluate to 1 for true and 0 for false.'
                },
                {
                  id: 'c-vars-op-3',
                  code: `for (int i = 0; i < 3; i++) continue; printf("done");`,
                  expectedOutput: 'done',
                  explanation: 'continue skips to the next increment step; done prints once after the loop.'
                }
              ],
              findErrors: [
                {
                  id: 'c-vars-err-1',
                  buggyCode: `int x = 5;\nif (x = 10) printf("Equal");`,
                  errorDescription: 'Used assignment (=) instead of equality comparison (==), so condition is always true (10).',
                  fixedCode: `int x = 5;\nif (x == 10) printf("Equal");`
                },
                {
                  id: 'c-vars-err-2',
                  buggyCode: `double r = 1 / 2;\nprintf("%f", r);`,
                  errorDescription: '1 / 2 performs integer division yielding 0 before assigning to double.',
                  fixedCode: `double r = 1.0 / 2.0;\nprintf("%f", r);`
                }
              ],
              fillInBlanks: [
                {
                  id: 'c-vars-fib-1',
                  promptWithBlank: 'In C, the ________ operator returns the byte size of a type or variable at compile time.',
                  answer: 'sizeof',
                  explanation: 'sizeof(int) returns 4 on standard 32/64-bit LP64/LLP64 systems.'
                },
                {
                  id: 'c-vars-fib-2',
                  promptWithBlank: 'A ________ loop always runs its body at least once before evaluating the condition.',
                  answer: 'do...while',
                  explanation: 'do { ... } while (cond); checks cond at the bottom of the loop.'
                }
              ],
              trueFalse: [
                {
                  id: 'c-vars-tf-1',
                  statement: 'In ISO C, uninitialized local automatic variables are automatically zero-initialized.',
                  isTrue: false,
                  explanation: 'False. Automatic stack variables contain indeterminate garbage bytes unless explicitly initialized.'
                },
                {
                  id: 'c-vars-tf-2',
                  statement: 'Casting (double)a / b forces floating-point division even when both a and b are integers.',
                  isTrue: true,
                  explanation: 'True. Promoting one operand to double converts the division to double precision.'
                }
              ],
              multiSelectMcqs: [
                {
                  id: 'c-vars-ms-1',
                  question: 'Which of the following are valid loop keywords in C? (Select all that apply)',
                  options: ['for', 'while', 'foreach', 'do...while'],
                  correctIndices: [0, 1, 3],
                  explanation: 'C supports for, while, and do...while; C has no foreach keyword.'
                }
              ],
              shortAnswers: [
                {
                  question: 'When should you prefer const int over #define MAX 100?',
                  sampleAnswer: 'const variables obey scope rules, carry a concrete data type for compiler checks, and appear in debuggers, whereas #define is a raw text substitution.'
                }
              ],
              longAnswers: [
                {
                  question: 'Explain integer promotion, explicit casting, and overflow pitfalls in C arithmetic.',
                  keyPoints: ['Integer division truncation', 'Signed overflow is UB', 'Use <stdint.h> fixed widths & explicit casts'],
                  sampleAnswer: 'C promotes narrow integer types (char/short) to int during arithmetic. Dividing two ints truncates toward zero unless one operand is cast to double. Signed integer overflow is undefined behavior, so choose int64_t or check bounds before multiplying.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain the static storage class inside a C function vs at file scope.',
                  answer: 'Inside a function, static preserves the variable value across calls. At file scope, static restricts linkage to the current translation unit (internal linkage).'
                }
              ]
            }
          },
          {
            id: 'c-pointers',
            stepNumber: 3,
            title: 'Pointers, Pointer Arithmetic & Arrays',
            chapterTitle: 'Chapter 3: Pointers & Memory Addresses',
            subtopics: ['& and * operators', 'Pass-by-reference', 'Pointer arithmetic', 'Array-pointer decay'],
            shortSummary: 'Pass variables by reference, walk arrays via pointer arithmetic, and prevent null dereferences.',
            difficulty: 'Intermediate',
            estimatedMinutes: 8,
            published: true,
            detailedExplanation: [
              'A pointer holds the virtual memory address of another variable. Dereferencing (*ptr) reads or mutates the target memory cell directly.',
              'Incrementing an int* pointer by +1 advances the address by sizeof(int) bytes—the exact foundation of array indexing.'
            ],
            keyTakeaways: [
              'arr[i] is syntactic sugar for *(arr + i).',
              'Initialize unused pointers to NULL and check before dereferencing.',
              'Functions use pointers to modify caller state or return multiple values.'
            ],
            realWorldUse: 'Zero-copy buffer parsing, OS kernel linked lists, swap/sort routines.',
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
            expectedOutput: `25 10`,
            assessments: {
              mcqs: [
                {
                  id: 'c-ptr-mcq-1',
                  question: 'If int *p points to address 0x1000 and sizeof(int) is 4, what address does p + 2 point to?',
                  options: ['0x1002', '0x1004', '0x1008', '0x1010'],
                  correctIndex: 2,
                  explanation: 'Pointer arithmetic scales by sizeof(*p): 2 * 4 = 8 bytes -> 0x1008.'
                },
                {
                  id: 'c-ptr-mcq-2',
                  question: 'Which expression is equivalent to arr[3]?',
                  options: ['*arr + 3', '*(arr + 3)', '&arr[3]', 'arr + 3'],
                  correctIndex: 1,
                  explanation: 'Array indexing arr[i] is defined as *(arr + i).'
                },
                {
                  id: 'c-ptr-mcq-3',
                  question: 'What happens when you dereference a NULL pointer?',
                  options: ['Returns 0', 'Undefined behavior / Segmentation fault', 'Allocates memory', 'No-op'],
                  correctIndex: 1,
                  explanation: 'Dereferencing NULL triggers a hardware page fault (SIGSEGV) on protected OSes.'
                },
                {
                  id: 'c-ptr-mcq-4',
                  question: 'Why does sizeof(arr) change inside void fn(int arr[])?',
                  options: ['Compiler bug', 'Array decays to a pointer parameter', 'Stack shrinks', 'Static optimization'],
                  correctIndex: 1,
                  explanation: 'Arrays passed to functions decay to int*, so sizeof returns pointer size (4 or 8 bytes).'
                },
                {
                  id: 'c-ptr-mcq-5',
                  question: 'What does const int *p prevent?',
                  options: ['Reassigning p', 'Modifying *p through p', 'Passing p to functions', 'Freeing p'],
                  correctIndex: 1,
                  explanation: 'const int *p is a pointer to constant int: you cannot modify *p via p.'
                }
              ],
              outputPredictions: [
                {
                  id: 'c-ptr-op-1',
                  code: `int a = 5, *p = &a; *p += 10; printf("%d", a);`,
                  expectedOutput: '15',
                  explanation: 'Modifying *p mutates variable a directly.'
                },
                {
                  id: 'c-ptr-op-2',
                  code: `int arr[] = {10, 20, 30}; printf("%d", *(arr + 1));`,
                  expectedOutput: '20',
                  explanation: '*(arr + 1) reads index 1 of the array.'
                },
                {
                  id: 'c-ptr-op-3',
                  code: `int a = 4, b = 9; int *p = &a; p = &b; printf("%d", *p);`,
                  expectedOutput: '9',
                  explanation: 'Reassigning p points it to b without modifying a.'
                }
              ],
              findErrors: [
                {
                  id: 'c-ptr-err-1',
                  buggyCode: `int *p;\n*p = 42;`,
                  errorDescription: 'Wild (uninitialized) pointer dereference.',
                  fixedCode: `int val = 0;\nint *p = &val;\n*p = 42;`
                },
                {
                  id: 'c-ptr-err-2',
                  buggyCode: `int* getLocal() {\n  int x = 5;\n  return &x;\n}`,
                  errorDescription: 'Returning address of a stack local variable causes a dangling pointer.',
                  fixedCode: `int getVal(void) { return 5; }`
                }
              ],
              shortAnswers: [
                {
                  question: 'What is a dangling pointer?',
                  sampleAnswer: 'A pointer referencing memory that has already been freed or gone out of scope.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Contrast const int *p, int * const p, and const int * const p.',
                  answer: 'const int *p: data is const, pointer mutable. int * const p: pointer is const, data mutable. const int * const p: both pointer and data are read-only.'
                }
              ]
            }
          },
          {
            id: 'c-structs-malloc',
            stepNumber: 4,
            title: 'Structs, Unions, Bitwise & Dynamic Memory (malloc/free)',
            chapterTitle: 'Chapter 4: Composite Types, Heap & Bitwise',
            subtopics: ['typedef struct & union', 'malloc, calloc, realloc, free', 'Bitwise & | ^ << >>', 'File I/O & CLI argc/argv'],
            shortSummary: 'Allocate heap structures safely, inspect union memory sharing, and manipulate hardware bits.',
            difficulty: 'Advanced',
            estimatedMinutes: 8,
            published: true,
            detailedExplanation: [
              'Dynamic memory allocation lets C programs size buffers and linked nodes at runtime using malloc, calloc, realloc, and free.',
              'Bitwise operators (&, |, ^, ~, <<, >>) manipulate individual hardware flags and bitmasks in a single CPU instruction.'
            ],
            keyTakeaways: [
              'Always verify malloc != NULL and pair every malloc with free.',
              'struct members get separate memory; union members overlap at offset 0.',
              'Bitmasking (flags & MASK) checks hardware/permission flags in O(1).'
            ],
            realWorldUse: 'Custom memory arenas, network protocol headers, device registers.',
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
            expectedOutput: `Node 1: 99`,
            assessments: {
              mcqs: [
                {
                  id: 'c-mem-mcq-1',
                  question: 'What is the size of a C union containing an int (4B) and a double (8B)?',
                  options: ['12 bytes', '8 bytes', '4 bytes', '16 bytes'],
                  correctIndex: 1,
                  explanation: 'A union shares memory among its fields, so its size equals its largest member (plus alignment), here 8 bytes.'
                },
                {
                  id: 'c-mem-mcq-2',
                  question: 'Which bitwise expression sets bit 2 (0-indexed) of flags without altering other bits?',
                  options: ['flags & (1 << 2)', 'flags | (1 << 2)', 'flags ^ (1 << 2)', 'flags >> 2'],
                  correctIndex: 1,
                  explanation: 'Bitwise OR with (1 << 2) turns bit 2 on while preserving all other bits.'
                },
                {
                  id: 'c-mem-mcq-3',
                  question: 'What is the difference between malloc() and calloc()?',
                  options: ['malloc zeroes memory', 'calloc zeroes allocated memory', 'calloc allocates on stack', 'No difference'],
                  correctIndex: 1,
                  explanation: 'malloc leaves bytes uninitialized; calloc initializes all bytes to 0.'
                },
                {
                  id: 'c-mem-mcq-4',
                  question: 'In int main(int argc, char *argv[]), what is argv[0]?',
                  options: ['First user flag', 'Program invocation name', 'Environment path', 'Exit code'],
                  correctIndex: 1,
                  explanation: 'argv[0] conventionally holds the executable program name.'
                },
                {
                  id: 'c-mem-mcq-5',
                  question: 'Which operator accesses a struct field through a pointer?',
                  options: ['.', '->', '::', '&'],
                  correctIndex: 1,
                  explanation: 'ptr->field is shorthand for (*ptr).field.'
                }
              ],
              outputPredictions: [
                {
                  id: 'c-mem-op-1',
                  code: `printf("%d", 5 & 3);`,
                  expectedOutput: '1',
                  explanation: '0101 & 0011 = 0001 (1).'
                },
                {
                  id: 'c-mem-op-2',
                  code: `printf("%d", 1 << 4);`,
                  expectedOutput: '16',
                  explanation: 'Left-shifting 1 by 4 positions computes 2^4 = 16.'
                },
                {
                  id: 'c-mem-op-3',
                  code: `printf("%d", 6 ^ 6);`,
                  expectedOutput: '0',
                  explanation: 'Any number XOR itself equals 0.'
                }
              ],
              findErrors: [
                {
                  id: 'c-mem-err-1',
                  buggyCode: `int *p = malloc(sizeof(int));\nfree(p);\nfree(p);`,
                  errorDescription: 'Double free corrupts heap metadata.',
                  fixedCode: `int *p = malloc(sizeof(int));\nfree(p);\np = NULL;`
                },
                {
                  id: 'c-mem-err-2',
                  buggyCode: `FILE *f = fopen("data.txt", "r");\nfscanf(f, "%d", &x);`,
                  errorDescription: 'Missing NULL check on fopen() before reading.',
                  fixedCode: `FILE *f = fopen("data.txt", "r");\nif (f) { fscanf(f, "%d", &x); fclose(f); }`
                }
              ],
              shortAnswers: [
                {
                  question: 'Why should pointers be set to NULL immediately after calling free(ptr)?',
                  sampleAnswer: 'Setting ptr = NULL turns any accidental reuse or second free() into a safe no-op instead of a dangerous use-after-free or double-free bug.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Explain struct padding and alignment in C.',
                  answer: 'Compilers insert unused padding bytes between struct members so each field aligns on an address multiple of its natural alignment (e.g., 4 bytes for int), maximizing CPU memory bus speed.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'cpp',
    name: 'C++ Programming',
    shortName: 'C++',
    courseTitle: 'Modern C++20 & STL Engineering',
    tagline: 'From iostream and OOP polymorphism to templates, STL containers, smart pointers, and competitive C++.',
    category: 'systems',
    badge: 'Comprehensive Track',
    description:
      'Master C++ syntax, function overloading, references, classes/constructors, virtual polymorphism, templates, exceptions, STL vectors/maps/iterators, smart pointers, and competitive programming.',
    highlights: ['OOP & Virtual Polymorphism', 'Templates & STL', 'RAII & Smart Pointers'],
    modules: [
      {
        id: 'cpp-m1-oop',
        title: 'Module 1: Modern C++, OOP, STL & Smart Pointers',
        description: 'I/O, references, OOP inheritance/virtual dispatch, templates, STL containers, and unique_ptr.',
        lessons: [
          {
            id: 'cpp-hello',
            stepNumber: 1,
            title: 'C++ Syntax, References & Function Overloading',
            chapterTitle: 'Chapter 1: I/O, References & Overloads',
            subtopics: ['std::cout / cin', 'Lvalue references &', 'Function overloading', 'Default arguments'],
            shortSummary: 'Stream output with std::cout, pass aliases safely via references, and overload functions by signature.',
            difficulty: 'Beginner',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'C++ adds type-safe references (T&), namespaces, and compile-time function overloading on top of C.',
              'Passing large objects by const T& avoids expensive copies while preventing mutation.'
            ],
            keyTakeaways: [
              'A reference cannot be NULL and must be bound at initialization.',
              'Overloaded functions share a name but differ in parameter types or arity.'
            ],
            realWorldUse: 'Game engines, robotics middleware, low-latency trading.',
            languageLabel: 'C++',
            runnerKind: 'simulated',
            code: `#include <iostream>

int add(int a, int b) { return a + b; }
double add(double a, double b) { return a + b; }

int main() {
  std::cout << add(2, 3) << " " << add(1.5, 2.5) << std::endl;
  return 0;
}`,
            expectedOutput: `5 4`,
            assessments: {
              mcqs: [
                {
                  id: 'cpp-ref-mcq-1',
                  question: 'Which statement accurately distinguishes a C++ reference from a pointer?',
                  options: ['References can be null', 'References must be initialized and cannot be rebound', 'Pointers cannot be null', 'References always allocate heap memory'],
                  correctIndex: 1,
                  explanation: 'A C++ reference is a non-null alias permanently bound at initialization.'
                },
                {
                  id: 'cpp-ref-mcq-2',
                  question: 'Can two overloaded C++ functions differ ONLY by return type?',
                  options: ['Yes', 'No, parameter list must differ', 'Only in templates', 'Only for void'],
                  correctIndex: 1,
                  explanation: 'Overload resolution requires distinct parameter types or counts.'
                },
                {
                  id: 'cpp-ref-mcq-3',
                  question: 'Why pass std::string by const std::string&?',
                  options: ['Allows mutation', 'Avoids copying heap buffers while forbidding edits', 'Converts to C string', 'Required by main()'],
                  correctIndex: 1,
                  explanation: 'const reference avoids deep copies and enforces immutability.'
                },
                {
                  id: 'cpp-ref-mcq-4',
                  question: 'Which namespace contains cout, cin, and vector?',
                  options: ['core', 'sys', 'std', 'cpp'],
                  correctIndex: 2,
                  explanation: 'The C++ Standard Library lives in namespace std.'
                },
                {
                  id: 'cpp-ref-mcq-5',
                  question: 'Where must default arguments be placed in a C++ function signature?',
                  options: ['At the beginning', 'Trailing (rightmost) parameters', 'Anywhere', 'Only inside classes'],
                  correctIndex: 1,
                  explanation: 'Parameters with default values must appear after all non-default parameters.'
                }
              ],
              outputPredictions: [
                {
                  id: 'cpp-ref-op-1',
                  code: `int x = 10; int& r = x; r = 20; std::cout << x;`,
                  expectedOutput: '20',
                  explanation: 'r aliases x directly, so assigning r updates x.'
                },
                {
                  id: 'cpp-ref-op-2',
                  code: `int f(int a, int b = 5) { return a * b; }\nstd::cout << f(3);`,
                  expectedOutput: '15',
                  explanation: 'b defaults to 5 when omitted.'
                },
                {
                  id: 'cpp-ref-op-3',
                  code: `std::cout << std::boolalpha << (3 < 5);`,
                  expectedOutput: 'true',
                  explanation: 'std::boolalpha prints booleans as true/false instead of 1/0.'
                }
              ],
              findErrors: [
                {
                  id: 'cpp-ref-err-1',
                  buggyCode: `int& r;`,
                  errorDescription: 'Reference declared without an initializer.',
                  fixedCode: `int x = 0;\nint& r = x;`
                },
                {
                  id: 'cpp-ref-err-2',
                  buggyCode: `void log(int a = 1, int b) {}`,
                  errorDescription: 'Default argument on non-trailing parameter.',
                  fixedCode: `void log(int b, int a = 1) {}`
                }
              ],
              shortAnswers: [
                {
                  question: 'What is name mangling in C++?',
                  sampleAnswer: 'The compiler encodes parameter types into internal linker symbol names so overloaded functions with the same name link without collision.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Why avoid "using namespace std;" in C++ header files?',
                  answer: 'It pollutes the global namespace of every source file including that header, causing silent symbol ambiguities.'
                }
              ]
            }
          },
          {
            id: 'cpp-vector-sort',
            stepNumber: 2,
            title: 'STL Containers, Iterators & Algorithms',
            chapterTitle: 'Chapter 2: Standard Template Library (STL)',
            subtopics: ['std::vector & emplace_back', 'std::unordered_map', 'Iterators', 'std::sort & lambdas'],
            shortSummary: 'Store dynamic collections with std::vector and std::unordered_map and sort in O(n log n).',
            difficulty: 'Intermediate',
            estimatedMinutes: 7,
            published: true,
            detailedExplanation: [
              'The STL separates data containers (vector, list, map, unordered_map, set) from generic algorithms (sort, lower_bound, accumulate) via iterators.'
            ],
            keyTakeaways: [
              'vector gives contiguous O(1) indexing and amortized O(1) push_back.',
              'unordered_map gives O(1) average lookup; map keeps keys sorted in O(log n).',
              'Use std::sort(v.begin(), v.end(), comparator) for custom ordering.'
            ],
            realWorldUse: 'Competitive programming, search engines, graphics geometry.',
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
            expectedOutput: `2 4 7 9`,
            assessments: {
              mcqs: [
                {
                  id: 'cpp-stl-mcq-1',
                  question: 'Which STL container stores keys in sorted order using a Red-Black Tree?',
                  options: ['std::unordered_map', 'std::map', 'std::vector', 'std::deque'],
                  correctIndex: 1,
                  explanation: 'std::map maintains sorted keys in O(log n) via a balanced tree; unordered_map uses hashing.'
                },
                {
                  id: 'cpp-stl-mcq-2',
                  question: 'What is the time complexity of std::sort?',
                  options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
                  correctIndex: 1,
                  explanation: 'std::sort uses Introsort (Quicksort + Heapsort + Insertion Sort) guaranteeing O(n log n).'
                },
                {
                  id: 'cpp-stl-mcq-3',
                  question: 'Which method adds an element to the end of a vector without creating a temporary copy?',
                  options: ['insert_back', 'emplace_back', 'append', 'add'],
                  correctIndex: 1,
                  explanation: 'emplace_back constructs the object in-place inside the vector buffer.'
                },
                {
                  id: 'cpp-stl-mcq-4',
                  question: 'What does v.at(i) do compared to v[i] when i is out of bounds?',
                  options: ['Undefined behavior', 'Throws std::out_of_range', 'Returns 0', 'Resizes vector'],
                  correctIndex: 1,
                  explanation: 'at() performs bounds checking and throws std::out_of_range.'
                },
                {
                  id: 'cpp-stl-mcq-5',
                  question: 'Which algorithm finds the first element >= target in a sorted vector?',
                  options: ['std::find', 'std::lower_bound', 'std::count', 'std::unique'],
                  correctIndex: 1,
                  explanation: 'std::lower_bound performs binary search in O(log n).'
                }
              ],
              outputPredictions: [
                {
                  id: 'cpp-stl-op-1',
                  code: `std::vector<int> v = {1, 2, 3}; v.pop_back(); std::cout << v.size();`,
                  expectedOutput: '2',
                  explanation: 'pop_back removes the last element, leaving size 2.'
                },
                {
                  id: 'cpp-stl-op-2',
                  code: `std::set<int> s = {3, 1, 3, 2}; std::cout << s.size();`,
                  expectedOutput: '3',
                  explanation: 'std::set deduplicates values and stores {1, 2, 3}.'
                },
                {
                  id: 'cpp-stl-op-3',
                  code: `std::unordered_map<std::string, int> m; std::cout << m["missing"];`,
                  expectedOutput: '0',
                  explanation: 'operator[] default-inserts a 0 int for a missing key.'
                }
              ],
              findErrors: [
                {
                  id: 'cpp-stl-err-1',
                  buggyCode: `std::vector<int> v = {5, 1, 3};\nsort(v);`,
                  errorDescription: 'std::sort requires iterator range (v.begin(), v.end()) in C++17 or std::ranges::sort(v) in C++20.',
                  fixedCode: `std::sort(v.begin(), v.end());`
                },
                {
                  id: 'cpp-stl-err-2',
                  buggyCode: `for (auto x : v) x *= 2;`,
                  errorDescription: 'Iterating by value copies elements; mutations do not update vector v.',
                  fixedCode: `for (auto& x : v) x *= 2;`
                }
              ],
              shortAnswers: [
                {
                  question: 'When might push_back invalidate iterators in std::vector?',
                  sampleAnswer: 'Whenever size exceeds capacity, vector reallocates a larger contiguous buffer and invalidates all pointers and iterators to old elements.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Why does std::unordered_map.find(k) outperform m[k] for read-only lookups?',
                  answer: 'find(k) does not mutate the map if the key is absent, whereas operator[] inserts a default-constructed value on miss.'
                }
              ]
            }
          },
          {
            id: 'cpp-smart-ptr',
            stepNumber: 3,
            title: 'OOP Virtual Polymorphism, Templates & Smart Pointers',
            chapterTitle: 'Chapter 3: Polymorphism, Generics & RAII',
            subtopics: ['virtual & override', 'Templates', 'RAII destructors', 'unique_ptr & shared_ptr'],
            shortSummary: 'Build polymorphic interfaces with virtual/override, generic templates, and leak-free RAII memory.',
            difficulty: 'Advanced',
            estimatedMinutes: 8,
            published: true,
            detailedExplanation: [
              'Marking base methods virtual and derived methods override enables runtime polymorphism via vtables, while virtual destructors guarantee derived cleanup.',
              'RAII (Resource Acquisition Is Initialization) ties heap lifetimes to stack objects like std::unique_ptr so resources are freed deterministically.'
            ],
            keyTakeaways: [
              'Always give polymorphic base classes a virtual ~Base() = default; destructor.',
              'Prefer std::make_unique<T>() over raw new/delete.',
              'Templates generate zero-overhead type-specific code at compile time.'
            ],
            realWorldUse: 'Unreal Engine C++, Chromium, LLVM, high-performance databases.',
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
            expectedOutput: `Running: Auth`,
            assessments: {
              mcqs: [
                {
                  id: 'cpp-oop-mcq-1',
                  question: 'What happens if a base class lacks a virtual destructor when deleting a derived object through Base*?',
                  options: ['Derived destructor runs automatically', 'Undefined behavior / partial destruction', 'Compile error', 'Memory doubles'],
                  correctIndex: 1,
                  explanation: 'Deleting a derived object via Base* without a virtual destructor is undefined behavior in C++.'
                },
                {
                  id: 'cpp-oop-mcq-2',
                  question: 'Which smart pointer enforces exclusive single ownership and cannot be copied?',
                  options: ['std::shared_ptr', 'std::unique_ptr', 'std::weak_ptr', 'raw T*'],
                  correctIndex: 1,
                  explanation: 'std::unique_ptr is move-only and transfers sole ownership via std::move.'
                },
                {
                  id: 'cpp-oop-mcq-3',
                  question: 'Which smart pointer breaks circular reference cycles between shared_ptrs?',
                  options: ['std::unique_ptr', 'std::weak_ptr', 'std::auto_ptr', 'std::span'],
                  correctIndex: 1,
                  explanation: 'std::weak_ptr observes a shared_ptr without incrementing its strong reference count.'
                },
                {
                  id: 'cpp-oop-mcq-4',
                  question: 'What does the override keyword verify?',
                  options: ['Static dispatch', 'That the method actually overrides a base virtual function', 'Inlining', 'Friend access'],
                  correctIndex: 1,
                  explanation: 'override makes the compiler catch signature typos against the base virtual declaration.'
                },
                {
                  id: 'cpp-oop-mcq-5',
                  question: 'What makes a C++ class "abstract"?',
                  options: ['Using struct', 'Containing at least one pure virtual function (= 0)', 'Private constructor', 'Having templates'],
                  correctIndex: 1,
                  explanation: 'At least one virtual void fn() = 0; makes a class abstract so it cannot be instantiated directly.'
                }
              ],
              outputPredictions: [
                {
                  id: 'cpp-oop-op-1',
                  code: `auto p = std::make_unique<int>(42); std::cout << *p;`,
                  expectedOutput: '42',
                  explanation: 'Dereferencing unique_ptr accesses the managed int 42.'
                },
                {
                  id: 'cpp-oop-op-2',
                  code: `template<typename T> T mx(T a, T b) { return a > b ? a : b; }\nstd::cout << mx(3, 9);`,
                  expectedOutput: '9',
                  explanation: 'Template instantiates mx<int>(3, 9) returning 9.'
                },
                {
                  id: 'cpp-oop-op-3',
                  code: `auto s1 = std::make_shared<int>(5); auto s2 = s1; std::cout << s1.use_count();`,
                  expectedOutput: '2',
                  explanation: 'Copying shared_ptr increments the reference count to 2.'
                }
              ],
              findErrors: [
                {
                  id: 'cpp-oop-err-1',
                  buggyCode: `auto p1 = std::make_unique<int>(10);\nauto p2 = p1;`,
                  errorDescription: 'Cannot copy a std::unique_ptr.',
                  fixedCode: `auto p1 = std::make_unique<int>(10);\nauto p2 = std::move(p1);`
                },
                {
                  id: 'cpp-oop-err-2',
                  buggyCode: `class Base { public: ~Base() {} };\nclass Sub : public Base {};`,
                  errorDescription: 'Polymorphic base destructor should be virtual.',
                  fixedCode: `class Base { public: virtual ~Base() = default; };`
                }
              ],
              shortAnswers: [
                {
                  question: 'What does RAII stand for and why is it central to modern C++?',
                  sampleAnswer: 'Resource Acquisition Is Initialization: acquiring resources (memory, locks, sockets) in constructors and releasing them in destructors guarantees exception-safe cleanup.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'How does C++ implement virtual functions at runtime?',
                  answer: 'Each polymorphic class has a static vtable of function pointers, and each instance holds a hidden vptr pointing to its dynamic class vtable for O(1) indirect dispatch.'
                }
              ]
            }
          }
        ]
      }
    ]
  }
];
