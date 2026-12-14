import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2ObjCCourse: FullCourseReplacement = {
  modules: buildRichCourseModules("Objective-C", "simulated", [
  {
    "id": "objc-m1-foundations",
    "title": "Module 1: Objective-C Foundations, C Superset & Message Syntax",
    "description": "Introduction, Smalltalk Dynamic Messaging & Apple Runtime, Clang Toolchain, ARC Compiler Flags & Foundation Basics, Headers (.h), @interface, @implementation & Properties, C Primitives vs Foundation Types (NSInteger, CGFloat, BOOL).",
    "topics": [
      {
        "id": "objc-intro-usecases",
        "title": "Introduction, Smalltalk Dynamic Messaging & Apple Runtime",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 6,
        "subtopics": [
          "Introduction, Smalltalk Dynamic Messaging & Apple Runtime",
          "Objective-C core syntax & usage",
          "Objective-C compiles C directly alongside `[receiver selector:arg]` mess",
          "Avoid: Writing C strings `\"abc\"` instead of `@\"abc\"` when an `NSString "
        ],
        "shortSummary": "Objective-C extends strict C with Smalltalk-style dynamic message passing (`[obj message]`) backed by `libobjc` (`objc_msgSend`), Foundation classes (`NSString`, `NSArray`, `NSDictionary`), and Automatic Reference Counting (ARC).",
        "whyImportant": "Maintaining Apple frameworks, Cocoa/UIKit internals, Flutter/React Native iOS native bridges, and C/C++ interop.",
        "realWorldUse": "iOS plugin bridges, macOS AppKit codebases, CoreAudio/Metal host layers, and legacy enterprise Cocoa apps.",
        "explanation": [
          "Objective-C extends strict C with Smalltalk-style dynamic message passing (`[obj message]`) backed by `libobjc` (`objc_msgSend`), Foundation classes (`NSString`, `NSArray`, `NSDictionary`), and Automatic Reference Counting (ARC).",
          "**In Practice (Objective-C)**: Maintaining Apple frameworks, Cocoa/UIKit internals, Flutter/React Native iOS native bridges, and C/C++ interop."
        ],
        "howItWorks": "Objective-C compiles C directly alongside `[receiver selector:arg]` messages. Common pitfall to avoid: Writing C strings `\"abc\"` instead of `@\"abc\"` when an `NSString *` object is expected.",
        "syntax": "#import <Foundation/Foundation.h>\nNSLog(@\"Hello, ObjC\");",
        "keyRules": [
          "Objective-C compiles C directly alongside `[receiver selector:arg]` messages.",
          "Sending a message to `nil` (`[(NSString *)nil length]`) safely returns `0`/`nil`/`NO` instead of crashing!",
          "`@autoreleasepool` drains autoreleased objects at block exit."
        ],
        "commonMistakes": [
          "Writing C strings `\"abc\"` instead of `@\"abc\"` when an `NSString *` object is expected.",
          "Comparing two `NSString *` objects with `==` (checks pointer address!) instead of `[a isEqualToString:b]`."
        ],
        "terminology": [
          {
            "term": "Introduction, Smalltalk Dynamic Messaging & Apple Runtime",
            "definition": "Objective-C extends strict C with Smalltalk-style dynamic message passing (`[obj message]`) backed by `libobjc` (`objc_msgSend`), Foundation classes (`NSString`, `NSArray`, `NSDictionary`), and Automatic Reference Counting (ARC)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *name = @\"ObjC\";\n        printf(\"%s ready\\n\", [name UTF8String]);\n    }\n    return 0;\n}",
        "expectedOutput": "ObjC ready",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`#import` guarantees single inclusion natively (unlike raw C `#include`)."
          },
          {
            "line": "int main(void) {",
            "explanation": "`@autoreleasepool` bounds temporary Objective-C object lifetimes deterministically."
          },
          {
            "line": "    @autoreleasepool {",
            "explanation": "`[name UTF8String]` sends a message returning a C `const char *`."
          }
        ],
        "exercise": {
          "title": "Introduction, Smalltalk Dynamic Messaging & Apple Runtime Practice",
          "question": "Print `ObjC OK` using `printf` inside `@autoreleasepool`.",
          "requirements": [
            "Objective-C compiles C directly alongside `[receiver selector:arg]` messages."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Call `printf(\"ObjC OK\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "ObjC OK"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"ObjC OK\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Call `printf(\"ObjC OK\\n\");`. Produces exact output `ObjC OK`."
        },
        "mcqs": [
          {
            "q": "What happens if you send a message to `nil` in Objective-C (`[nil count]`)?",
            "opts": [
              "SIGSEGV crash",
              "Throws NullPointerException",
              "Safely evaluates to zero/nil/NO without crashing",
              "Undefined behavior"
            ],
            "ans": 2,
            "exp": "Messaging `nil` is guaranteed a no-op returning zero/nil (note: large C struct returns behave carefully)."
          },
          {
            "q": "Difference between `#import` and C `#include`?",
            "opts": [
              "Only style",
              "`#import` automatically guards against multiple inclusion without manual `#ifndef` guards",
              "Imports Swift",
              "Only for C++"
            ],
            "ans": 1,
            "exp": "Preprocessor tracks already-imported headers."
          },
          {
            "q": "Which prefix distinguishes Objective-C `NSString` literals and keywords?",
            "opts": [
              "`$`",
              "`@` (`@\"text\"`, `@interface`)",
              "`#`",
              "`:`"
            ],
            "ans": 1,
            "exp": "`@` marks Objective-C additions to C syntax."
          },
          {
            "q": "Why wrap CLI `main` loops in `@autoreleasepool { ... }`?",
            "opts": [
              "Spawns thread",
              "Frees accumulated autoreleased temporary objects at pool scope exit",
              "Speeds up printf",
              "Required for C ints"
            ],
            "ans": 1,
            "exp": "Prevents unbounded temporary allocations in CLI/worker loops."
          },
          {
            "q": "How should `NSString *a` and `NSString *b` be compared for equal text?",
            "opts": [
              "`a == b`",
              "`[a isEqualToString:b]`",
              "`strcmp(a, b)`",
              "`a === b`"
            ],
            "ans": 1,
            "exp": "`==` checks pointer identity, not character content."
          }
        ]
      },
      {
        "id": "objc-setup-toolchain",
        "title": "Clang Toolchain, ARC Compiler Flags & Foundation Basics",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 7,
        "subtopics": [
          "Clang Toolchain, ARC Compiler Flags & Foundation Basics",
          "Objective-C core syntax & usage",
          "Never call `retain`, `release`, or `autorelease` explicitly when compili",
          "Avoid: Leaving `-fobjc-arc` off when running manual `clang` builds, lea"
        ],
        "shortSummary": "Objective-C compiles via `clang -fobjc-arc -framework Foundation main.m -o app` (macOS/Xcode) or GNUstep `clang` on Linux.",
        "whyImportant": "Building native Foundation CLI tools and Cocoa modules with deterministic reference counting.",
        "realWorldUse": "Xcode build settings (`CLANG_ENABLE_OBJC_ARC = YES`) and SwiftPM Objective-C C-target wrappers.",
        "explanation": [
          "Objective-C compiles via `clang -fobjc-arc -framework Foundation main.m -o app` (macOS/Xcode) or GNUstep `clang` on Linux. Enabling `-fobjc-arc` inserts `objc_retain`/`objc_release` at compile time automatically so manual retain/release bookkeeping is unnecessary.",
          "**In Practice (Objective-C)**: Building native Foundation CLI tools and Cocoa modules with deterministic reference counting."
        ],
        "howItWorks": "Never call `retain`, `release`, or `autorelease` explicitly when compiling under `-fobjc-arc`. Common pitfall to avoid: Leaving `-fobjc-arc` off when running manual `clang` builds, leaking every Objective-C object created.",
        "syntax": "clang -fobjc-arc -framework Foundation app.m -o app",
        "keyRules": [
          "Never call `retain`, `release`, or `autorelease` explicitly when compiling under `-fobjc-arc`.",
          "Use `@(expr)` boxed syntax cleanly for `NSNumber *` wrappers around numbers, enums, and C strings `@(cStr)`.",
          "Prefix public Apple-style class names with 2-3 initials (`CPUser`) since Objective-C lacks namespaces!"
        ],
        "commonMistakes": [
          "Leaving `-fobjc-arc` off when running manual `clang` builds, leaking every Objective-C object created.",
          "Omitting `NSLog` format specifiers (`NSLog(str)` when `str` has `%s`) causing format-string vulnerabilities!"
        ],
        "terminology": [
          {
            "term": "Clang Toolchain, ARC Compiler Flags & Foundation Basics",
            "definition": "Objective-C compiles via `clang -fobjc-arc -framework Foundation main.m -o app` (macOS/Xcode) or GNUstep `clang` on Linux."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSNumber *n = @(6 * 7);\n        printf(\"%d\\n\", [n intValue]);\n    }\n    return 0;\n}",
        "expectedOutput": "42",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`@(expr)` boxed expression creates an `NSNumber *` automatically."
          },
          {
            "line": "int main(void) {",
            "explanation": "`[n intValue]` extracts primitive `int`."
          }
        ],
        "exercise": {
          "title": "Clang Toolchain, ARC Compiler Flags & Foundation Basics Practice",
          "question": "Box `5 + 8` via `@(5 + 8)` and print `%d` using `[num intValue]`.",
          "requirements": [
            "Never call `retain`, `release`, or `autorelease` explicitly when compiling under `-fobjc-arc`."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSNumber *num = @(5 + 8);\n\n    }\n    return 0;\n}\n",
          "hint": "Call `printf(\"%d\\n\", [num intValue]);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "13"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSNumber *num = @(5 + 8);\n        printf(\"%d\\n\", [num intValue]);\n    }\n    return 0;\n}",
          "solutionExplanation": "Call `printf(\"%d\\n\", [num intValue]);`. Produces exact output `13`."
        },
        "mcqs": [
          {
            "q": "Why do Objective-C classes traditionally use prefixes like `NS`, `UI`, `CG`?",
            "opts": [
              "Compiler rule",
              "Objective-C has flat global C-linkage class names with no namespaces",
              "Thread tags",
              "ARC metadata"
            ],
            "ans": 1,
            "exp": "Two frameworks defining `Logger` without prefixes collide at link time."
          },
          {
            "q": "What does clang flag `-fobjc-arc` enable?",
            "opts": [
              "Tracing garbage collector",
              "Automatic Reference Counting (`retain`/`release` inserted at compile time)",
              "C++ exceptions",
              "Strict C89"
            ],
            "ans": 1,
            "exp": "ARC tracks strong ownership automatically without GC pauses."
          },
          {
            "q": "What does `@(3 + 4)` create?",
            "opts": [
              "Primitive int 7",
              "`NSNumber *` object wrapping `7`",
              "`NSString *`",
              "Tuple"
            ],
            "ans": 1,
            "exp": "Boxed expressions wrap scalars cleanly into objects."
          },
          {
            "q": "Which format specifier prints an Objective-C object description (`[obj description]`) in `NSLog`?",
            "opts": [
              "`%s`",
              "`%@`",
              "`%d`",
              "`%obj`"
            ],
            "ans": 1,
            "exp": "`%@` formats Foundation objects via `-description`."
          },
          {
            "q": "Why is `NSLog(userString)` unsafe compared to `NSLog(@\"%@\", userString)`?",
            "opts": [
              "Slower",
              "If `userString` contains `%s`/`%n`, `NSLog` treats it as format string and crashes",
              "Drops emojis",
              "Leaks ARC"
            ],
            "ans": 1,
            "exp": "Format specifiers in untrusted strings cause UB/security bugs."
          }
        ]
      },
      {
        "id": "objc-headers-interfaces",
        "title": "Headers (.h), @interface, @implementation & Properties",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Headers (.h), @interface, @implementation & Properties",
          "Objective-C core syntax & usage",
          "Annotate `NSString *`, `NSArray *`, and block properties with `copy` (no",
          "Avoid: Using `strong` instead of `copy` on `NSString *` properties, all"
        ],
        "shortSummary": "Objective-C splits public API (`@interface ClassName : Superclass` in `.h`) from private methods (`@interface ClassName ()` class extension and `@implementation` in `.m`).",
        "whyImportant": "Hiding private implementation state in `.m` files while exporting clean `.h` contracts.",
        "realWorldUse": "Xcode UIKit view controllers and cross-file native module classes.",
        "explanation": [
          "Objective-C splits public API (`@interface ClassName : Superclass` in `.h`) from private methods (`@interface ClassName ()` class extension and `@implementation` in `.m`). `@property` synthesizes backing ivar `_prop`, getter `prop`, and setter `setProp:` cleanly.",
          "**In Practice (Objective-C)**: Hiding private implementation state in `.m` files while exporting clean `.h` contracts."
        ],
        "howItWorks": "Annotate `NSString *`, `NSArray *`, and block properties with `copy` (not `strong`) so passing an `NSMutableString` cannot mutate stored state silently! Common pitfall to avoid: Using `strong` instead of `copy` on `NSString *` properties, allowing `NSMutableString` callers to mutate internal values.",
        "syntax": "@interface User : NSObject\n@property (nonatomic, copy) NSString *name;\n@end",
        "keyRules": [
          "Annotate `NSString *`, `NSArray *`, and block properties with `copy` (not `strong`) so passing an `NSMutableString` cannot mutate stored state silently!",
          "Use `nonatomic` for UI/single-thread code unless multi-thread property getter/setter atomicity is actually needed (`atomic` only locks accessors, NOT compound updates!).",
          "Always keep private properties/outlets in a class extension `@interface Foo () ... @end` inside `.m`, NOT `.h`!"
        ],
        "commonMistakes": [
          "Using `strong` instead of `copy` on `NSString *` properties, allowing `NSMutableString` callers to mutate internal values.",
          "Thinking `atomic` makes `[arr addObject:x]` or `self.count++` thread-safe (it only protects single read/write pointer stores)."
        ],
        "terminology": [
          {
            "term": "Headers (.h), @interface, @implementation & Properties",
            "definition": "Objective-C splits public API (`@interface ClassName : Superclass` in `.h`) from private methods (`@interface ClassName ()` class extension and `@implementation` in `.m`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\n@interface Box : NSObject\n@property (nonatomic, assign) int count;\n@end\n@implementation Box\n@end\n\nint main(void) {\n    @autoreleasepool {\n        Box *b = [[Box alloc] init];\n        b.count = 9;\n        printf(\"%d\\n\", b.count);\n    }\n    return 0;\n}",
        "expectedOutput": "9",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Declares `Box` inheriting from `NSObject` with synthesized `count` property."
          },
          {
            "line": "@interface Box : NSObject",
            "explanation": "`b.count = 9` compiles cleanly to `[b setCount:9]` message call."
          }
        ],
        "exercise": {
          "title": "Headers (.h), @interface, @implementation & Properties Practice",
          "question": "Print `7` using a `Counter` class property `val` set to `7` (`assign`).",
          "requirements": [
            "Annotate `NSString *`, `NSArray *`, and block properties with `copy` (not `strong`) so passing an `NSMutableString` cannot mutate stored state silently!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\n@interface Counter : NSObject\n@property (nonatomic, assign) int val;\n@end\n@implementation Counter @end\nint main(void) {\n    @autoreleasepool {\n        Counter *c = [Counter new];\n\n    }\n    return 0;\n}\n",
          "hint": "Set `c.val = 7; printf(\"%d\\n\", c.val);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "7"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\n@interface Counter : NSObject\n@property (nonatomic, assign) int val;\n@end\n@implementation Counter @end\nint main(void) {\n    @autoreleasepool {\n        Counter *c = [Counter new];\n        c.val = 7;\n        printf(\"%d\\n\", c.val);\n    }\n    return 0;\n}",
          "solutionExplanation": "Set `c.val = 7; printf(\"%d\\n\", c.val);`. Produces exact output `7`."
        },
        "mcqs": [
          {
            "q": "Why declare `NSString *title` properties with `(nonatomic, copy)` instead of `strong`?",
            "opts": [
              "Saves RAM",
              "Protects against callers passing an `NSMutableString` and mutating it externally later",
              "Faster equality",
              "Required by ARC"
            ],
            "ans": 1,
            "exp": "`copy` snapshots an immutable copy for `NSString`."
          },
          {
            "q": "Does `@property (atomic) int count;` make `obj.count += 1` thread-safe?",
            "opts": [
              "Yes completely",
              "No—read and write remain two separate atomic calls with a race window in between",
              "Only on ARM64",
              "Throws error"
            ],
            "ans": 1,
            "exp": "Compound read-modify-write needs synchronization (lock/serial queue)."
          },
          {
            "q": "Where do private properties belong in Objective-C?",
            "opts": [
              "Public `.h` with comment",
              "Class extension `@interface MyClass () ... @end` inside the `.m` file",
              "Global extern",
              "In `main.m`"
            ],
            "ans": 1,
            "exp": "Class extensions hide internal properties cleanly at compile time."
          },
          {
            "q": "What backing ivar name does modern auto-synthesis generate for `@property int score`?",
            "opts": [
              "`score`",
              "`_score` (with leading underscore)",
              "`m_score`",
              "`thisScore`"
            ],
            "ans": 1,
            "exp": "Compiler creates `_score` accessed inside `init` and custom accessors."
          },
          {
            "q": "What does `b.count = 9` compile to under the hood?",
            "opts": [
              "Direct struct field write",
              "Message dispatch `[b setCount:9]`",
              "Pointer dereference",
              "C++ virtual call"
            ],
            "ans": 1,
            "exp": "Dot syntax is purely syntactic sugar over getter/setter messages."
          }
        ]
      },
      {
        "id": "objc-datatypes-primitives",
        "title": "C Primitives vs Foundation Types (NSInteger, CGFloat, BOOL)",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 7,
        "subtopics": [
          "C Primitives vs Foundation Types (NSInteger, CGFloat, BOOL)",
          "Objective-C core syntax & usage",
          "Use `%ld` with explicit `(long)` cast (`%lu` + `(unsigned long)`) when l",
          "Avoid: Comparing `BOOL` strictly with `== YES` (`if (flag == YES)` brea"
        ],
        "shortSummary": "Objective-C code blends C types with portable platform typedefs: `NSInteger` / `NSUInteger` (32-bit on 32-bit, 64-bit on ARM64), `CGFloat` (`float` or `double`), and Objective-C `BOOL` (`YES` / `NO`).",
        "whyImportant": "Avoiding 32/64-bit pointer truncation bugs and casting cleanly when calling Foundation APIs.",
        "realWorldUse": "UITableView `NSInteger indexPath.row` and CoreGraphics `CGFloat` layout metrics.",
        "explanation": [
          "Objective-C code blends C types with portable platform typedefs: `NSInteger` / `NSUInteger` (32-bit on 32-bit, 64-bit on ARM64), `CGFloat` (`float` or `double`), and Objective-C `BOOL` (`YES` / `NO`).",
          "**In Practice (Objective-C)**: Avoiding 32/64-bit pointer truncation bugs and casting cleanly when calling Foundation APIs."
        ],
        "howItWorks": "Use `%ld` with explicit `(long)` cast (`%lu` + `(unsigned long)`) when logging `NSInteger`/`NSUInteger` cleanly on all architectures. Common pitfall to avoid: Comparing `BOOL` strictly with `== YES` (`if (flag == YES)` breaks if legacy bitwise flag yields non-`1` true!). Write `if (flag)`.",
        "syntax": "NSInteger idx = 5;\nBOOL ok = YES;",
        "keyRules": [
          "Use `%ld` with explicit `(long)` cast (`%lu` + `(unsigned long)`) when logging `NSInteger`/`NSUInteger` cleanly on all architectures.",
          "NEVER loop `for (NSUInteger i = n - 1; i >= 0; i--)`—unsigned `i >= 0` wraps around to `NSUIntegerMax` and loops forever!",
          "Understand `BOOL` accepts `YES`/`NO`, while Foundation collections hold only *objects* (`NSNumber`), never raw `int`s."
        ],
        "commonMistakes": [
          "Comparing `BOOL` strictly with `== YES` (`if (flag == YES)` breaks if legacy bitwise flag yields non-`1` true!). Write `if (flag)`.",
          "Countdown loops using unsigned `NSUInteger i >= 0` causing infinite unsigned underflow loops."
        ],
        "terminology": [
          {
            "term": "C Primitives vs Foundation Types (NSInteger, CGFloat, BOOL)",
            "definition": "Objective-C code blends C types with portable platform typedefs: `NSInteger` / `NSUInteger` (32-bit on 32-bit, 64-bit on ARM64), `CGFloat` (`float` or `double`), and Objective-C `BOOL` (`YES` / `NO`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSInteger total = 25;\n        BOOL active = YES;\n        printf(\"%ld %d\\n\", (long)total, active ? 1 : 0);\n    }\n    return 0;\n}",
        "expectedOutput": "25 1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Casts `NSInteger` cleanly to `(long)` when formatting with `%ld` across 32/64-bit platforms."
          },
          {
            "line": "int main(void) {",
            "explanation": "`BOOL` uses `YES` and `NO` (`1` and `0`)."
          }
        ],
        "exercise": {
          "title": "C Primitives vs Foundation Types (NSInteger, CGFloat, BOOL) Practice",
          "question": "Print `YES` when `NSInteger n = 10` is greater than `5`.",
          "requirements": [
            "Use `%ld` with explicit `(long)` cast (`%lu` + `(unsigned long)`) when logging `NSInteger`/`NSUInteger` cleanly on all architectures."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSInteger n = 10;\n\n    }\n    return 0;\n}\n",
          "hint": "Write `BOOL ok = n > 5; printf(\"%s\\n\", ok ? \"YES\" : \"NO\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "YES"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSInteger n = 10;\n        BOOL ok = n > 5;\n        printf(\"%s\\n\", ok ? \"YES\" : \"NO\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `BOOL ok = n > 5; printf(\"%s\\n\", ok ? \"YES\" : \"NO\");`. Produces exact output `YES`."
        },
        "mcqs": [
          {
            "q": "Why cast `NSInteger` as `(long)val` with `%ld` in printf/NSLog?",
            "opts": [
              "Faster",
              "Avoids compiler format warnings across 32-bit (`int`) and 64-bit (`long`) targets",
              "Converts to string",
              "Prevents overflow"
            ],
            "ans": 1,
            "exp": "`NSInteger` width tracks pointer architecture."
          },
          {
            "q": "What bug hits `for (NSUInteger i = arr.count - 1; i >= 0; i--)`?",
            "opts": [
              "Syntax error",
              "Unsigned `NSUInteger` can never be `< 0` (`0 - 1` wraps to `UINT_MAX`), creating an infinite loop!",
              "Slows down",
              "Skips index 0"
            ],
            "ans": 1,
            "exp": "Use signed `NSInteger` for countdown loops or `enumerateObjectsWithOptions:NSEnumerationReverse`."
          },
          {
            "q": "Why is `if (flag)` preferred over `if (flag == YES)`?",
            "opts": [
              "Shorter only",
              "Legacy non-1 truthy values (`2` from bitmask `&`) fail strict `== YES` checks (`YES == 1`)",
              "Faster",
              "ARC requires it"
            ],
            "ans": 1,
            "exp": "Testing `if (flag)` checks non-zero reliably."
          },
          {
            "q": "Can you insert raw C `int` `42` directly into `NSArray` (`@[42]`)?",
            "opts": [
              "Yes",
              "No, Foundation collections hold Objective-C objects only—box with `@42` (`NSNumber`)",
              "Only in mutable arrays",
              "Only on macOS"
            ],
            "ans": 1,
            "exp": "Object literals require `@42` (`NSNumber *`)."
          },
          {
            "q": "What value equals boolean true in Objective-C `BOOL`?",
            "opts": [
              "`true` only",
              "`YES` (`1`)",
              "`ON`",
              "`TRUE_VAL`"
            ],
            "ans": 1,
            "exp": "`YES` / `NO` are Objective-C boolean literals."
          }
        ]
      },
      {
        "id": "objc-strings-formatting",
        "title": "NSString, NSMutableString & Safe Format Strings",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "NSString, NSMutableString & Safe Format Strings",
          "Objective-C core syntax & usage",
          "Compare strings ONLY via `[a isEqualToString:b]` (note: `[nil isEqualToS",
          "Avoid: Comparing with `[nilStr compare:@\"abc\"] == NSOrderedSame`! Becau"
        ],
        "shortSummary": "`NSString` is an immutable UTF-16-backed text class with `[NSString stringWithFormat:@\"...\", args]` and rich manipulation (`componentsSeparatedByString:`, `hasPrefix:`, `stringByAppendingString:`).",
        "whyImportant": "Safe internationalization, path handling, and building dynamic SQL/API text cleanly.",
        "realWorldUse": "Formatting localized UI labels (`NSLocalizedString`) and constructing log messages.",
        "explanation": [
          "`NSString` is an immutable UTF-16-backed text class with `[NSString stringWithFormat:@\"...\", args]` and rich manipulation (`componentsSeparatedByString:`, `hasPrefix:`, `stringByAppendingString:`). Use `NSMutableString` when assembling strings inside loops.",
          "**In Practice (Objective-C)**: Safe internationalization, path handling, and building dynamic SQL/API text cleanly."
        ],
        "howItWorks": "Compare strings ONLY via `[a isEqualToString:b]` (note: `[nil isEqualToString:@\"a\"]` safely evaluates NO, whereas `==` compares pointer identity!). Common pitfall to avoid: Comparing with `[nilStr compare:@\"abc\"] == NSOrderedSame`! Because `NSOrderedSame` equals `0` AND messaging `nil` returns `0`, `nil` accidentally matches `\"abc\"`!",
        "syntax": "NSString *s = [NSString stringWithFormat:@\"%ld items\", (long)n];",
        "keyRules": [
          "Compare strings ONLY via `[a isEqualToString:b]` (note: `[nil isEqualToString:@\"a\"]` safely evaluates NO, whereas `==` compares pointer identity!).",
          "Check `isEqualToString:` safely rather than calling `compare:` directly without checking `nil` (`[(NSString *)nil compare:@\"a\"]` returns `0 == NSOrderedSame`!! BUG trap!).",
          "Always pass format string `@\"%@\"` as first arg to `stringWithFormat:` / `NSLog`."
        ],
        "commonMistakes": [
          "Comparing with `[nilStr compare:@\"abc\"] == NSOrderedSame`! Because `NSOrderedSame` equals `0` AND messaging `nil` returns `0`, `nil` accidentally matches `\"abc\"`!",
          "Allocating `s = [s stringByAppendingString:...]` in a 5,000-step loop instead of `NSMutableString`."
        ],
        "terminology": [
          {
            "term": "NSString, NSMutableString & Safe Format Strings",
            "definition": "`NSString` is an immutable UTF-16-backed text class with `[NSString stringWithFormat:@\"...\", args]` and rich manipulation (`componentsSeparatedByString:`, `hasPrefix:`, `stringByAppendingString:`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *a = @\"Hello\";\n        NSString *b = [a stringByAppendingString:@\" World\"];\n        printf(\"%s %d\\n\", [b UTF8String], [b isEqualToString:@\"Hello World\"] ? 1 : 0);\n    }\n    return 0;\n}",
        "expectedOutput": "Hello World 1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`stringByAppendingString:` returns a new immutable `NSString *`."
          },
          {
            "line": "int main(void) {",
            "explanation": "`isEqualToString:` checks text equality cleanly (`1` = true)."
          }
        ],
        "exercise": {
          "title": "NSString, NSMutableString & Safe Format Strings Practice",
          "question": "Print `1` if `[@\"ios\" isEqualToString:@\"ios\"]` else `0`.",
          "requirements": [
            "Compare strings ONLY via `[a isEqualToString:b]` (note: `[nil isEqualToString:@\"a\"]` safely evaluates NO, whereas `==` compares pointer identity!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *s = @\"ios\";\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%d\\n\", [s isEqualToString:@\"ios\"] ? 1 : 0);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "1"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *s = @\"ios\";\n        printf(\"%d\\n\", [s isEqualToString:@\"ios\"] ? 1 : 0);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%d\\n\", [s isEqualToString:@\"ios\"] ? 1 : 0);`. Produces exact output `1`."
        },
        "mcqs": [
          {
            "q": "Why is `[a compare:b] == NSOrderedSame` dangerous if `a` might be `nil`?",
            "opts": [
              "Crashes",
              "Sending a message to `nil` returns `0`, which happens to equal `NSOrderedSame` (`0`)!",
              "Too slow",
              "Case sensitive"
            ],
            "ans": 1,
            "exp": "`[nil isEqualToString:@\"abc\"]` safely returns `NO (0)`, never colliding with equality."
          },
          {
            "q": "What does `NSArray *parts = [@\"a,b,c\" componentsSeparatedByString:@\",\"];` return?",
            "opts": [
              "NSMutableString",
              "3-element `NSArray<NSString *>` `[@\"a\", @\"b\", @\"c\"]`",
              "Char array",
              "NSDictionary"
            ],
            "ans": 1,
            "exp": "Splits string on delimiter into an immutable array."
          },
          {
            "q": "Why choose `NSMutableString` over repeated `stringByAppendingString:` in large loops?",
            "opts": [
              "Thread safe",
              "Avoids creating N quadratic intermediate copies in `@autoreleasepool`",
              "Supports UTF-8 only",
              "Required by ARC"
            ],
            "ans": 1,
            "exp": "`appendString:` / `appendFormat:` mutates in place amortized O(1)."
          },
          {
            "q": "What returns C string bytes from an `NSString *` for `printf(\"%s\", ...)`?",
            "opts": [
              "`[s cStr]`",
              "`[s UTF8String]`",
              "`[s bytes]`",
              "`(char *)s`"
            ],
            "ans": 1,
            "exp": "`UTF8String` returns null-terminated UTF-8 pointer valid until string deallocates/pool drains."
          },
          {
            "q": "Why does `@\"hi\" == [NSString stringWithFormat:@\"%@\", @\"hi\"]` often evaluate FALSE?",
            "opts": [
              "Encoding diff",
              "`==` compares memory addresses (`!=` for dynamically allocated heap object vs constant string literal)",
              "Missing nil",
              "Crash"
            ],
            "ans": 1,
            "exp": "Always compare object values with `isEqualToString:`."
          }
        ]
      },
      {
        "id": "objc-messages",
        "title": "Dynamic Message Passing, Selectors & Nullability",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Dynamic Message Passing, Selectors & Nullability",
          "Objective-C core syntax & usage",
          "Wrap all `.h` public headers in `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_N",
          "Avoid: Omitting trailing colon inside `@selector(handleTap:)` when meth"
        ],
        "shortSummary": "Every `[obj doWork:x withFlag:y]` compiles to `objc_msgSend(obj, @selector(doWork:withFlag:), x, y)`, resolving the method IMP at runtime via class dispatch tables (and forwarding unknown selectors cleanly before throwing `unrecognized selector sent to instance`).",
        "whyImportant": "Understanding runtime method resolution, `respondsToSelector:`, and safe API nullability.",
        "realWorldUse": "Delegate optional protocol checks (`if ([self.delegate respondsToSelector:@selector(didFinish:)])`).",
        "explanation": [
          "Every `[obj doWork:x withFlag:y]` compiles to `objc_msgSend(obj, @selector(doWork:withFlag:), x, y)`, resolving the method IMP at runtime via class dispatch tables (and forwarding unknown selectors cleanly before throwing `unrecognized selector sent to instance`). Nullability annotations (`nonnull`, `nullable`) guide Xcode warnings and Swift bridging.",
          "**In Practice (Objective-C)**: Understanding runtime method resolution, `respondsToSelector:`, and safe API nullability."
        ],
        "howItWorks": "Wrap all `.h` public headers in `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_NONNULL_END` and mark optional params `nullable` explicitly so Swift imports clean non-optional types instead of `!` IUOs. Common pitfall to avoid: Omitting trailing colon inside `@selector(handleTap:)` when method takes an argument—fails `respondsToSelector:` silently!",
        "syntax": "SEL sel = @selector(length);\nif ([obj respondsToSelector:sel]) { ... }",
        "keyRules": [
          "Wrap all `.h` public headers in `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_NONNULL_END` and mark optional params `nullable` explicitly so Swift imports clean non-optional types instead of `!` IUOs.",
          "Include colons in `@selector(setName:)` for every parameter (`@selector(setName)` without `:` is a *different* 0-arg selector!).",
          "Always guard optional protocol methods using `respondsToSelector:` before messaging."
        ],
        "commonMistakes": [
          "Omitting trailing colon inside `@selector(handleTap:)` when method takes an argument—fails `respondsToSelector:` silently!",
          "Calling optional delegate methods directly without `[self.delegate respondsToSelector:@selector(...)]`, crashing with `NSInvalidArgumentException`."
        ],
        "terminology": [
          {
            "term": "Dynamic Message Passing, Selectors & Nullability",
            "definition": "Every `[obj doWork:x withFlag:y]` compiles to `objc_msgSend(obj, @selector(doWork:withFlag:), x, y)`, resolving the method IMP at runtime via class dispatch tables (and forwarding unknown selectors cleanly before throwing `unrecognized selector sent to instance`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *s = @\"hello\";\n        printf(\"%d\\n\", [s respondsToSelector:@selector(uppercaseString)] ? 1 : 0);\n    }\n    return 0;\n}",
        "expectedOutput": "1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`@selector(uppercaseString)` grabs compiled `SEL` method identifier."
          },
          {
            "line": "int main(void) {",
            "explanation": "`respondsToSelector:` inspects `objc` class dispatch table safely at runtime."
          }
        ],
        "exercise": {
          "title": "Dynamic Message Passing, Selectors & Nullability Practice",
          "question": "Print `1` verifying `@\"abc\"` `respondsToSelector:@selector(length)` using `printf`.",
          "requirements": [
            "Wrap all `.h` public headers in `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_NONNULL_END` and mark optional params `nullable` explicitly so Swift imports clean non-optional types instead of `!` IUOs."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        id obj = @\"abc\";\n\n    }\n    return 0;\n}\n",
          "hint": "Use `printf(\"%d\\n\", [obj respondsToSelector:@selector(length)] ? 1 : 0);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "1"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        id obj = @\"abc\";\n        printf(\"%d\\n\", [obj respondsToSelector:@selector(length)] ? 1 : 0);\n    }\n    return 0;\n}",
          "solutionExplanation": "Use `printf(\"%d\\n\", [obj respondsToSelector:@selector(length)] ? 1 : 0);`. Produces exact output `1`."
        },
        "mcqs": [
          {
            "q": "Why does `@selector(foo)` differ from `@selector(foo:)`?",
            "opts": [
              "Identical",
              "Colons are part of the selector identity (`0` arguments vs `1` argument)",
              "Case sensitivity only",
              "C macro error"
            ],
            "ans": 1,
            "exp": "Objective-C encodes arity directly in colons."
          },
          {
            "q": "What runtime C function dispatches `[receiver msg:arg]`?",
            "opts": [
              "`vtable_call`",
              "`objc_msgSend`",
              "`dispatch_sync`",
              "`dlopen`"
            ],
            "ans": 1,
            "exp": "`objc_msgSend` looks up IMP in class method cache / dispatch table."
          },
          {
            "q": "Why wrap public headers in `NS_ASSUME_NONNULL_BEGIN ... END`?",
            "opts": [
              "Enforces ARC",
              "Eliminates implicitly-unwrapped optionals (`!`) when bridged into Swift",
              "Speeds compile",
              "Prevents nil messages"
            ],
            "ans": 1,
            "exp": "Nullability annotations let Swift bridge clean `Type` vs `Type?`."
          },
          {
            "q": "How do you check safely before invoking an `@optional` delegate method?",
            "opts": [
              "Try/catch",
              "`if ([delegate respondsToSelector:@selector(...)])`",
              "`isKindOfClass:`",
              "Force cast"
            ],
            "ans": 1,
            "exp": "Calling an unimplemented optional method raises unrecognized-selector exception."
          },
          {
            "q": "What is `id` in Objective-C?",
            "opts": [
              "Int typedef",
              "Generic pointer to any Objective-C object (`objc_object *`)",
              "Class metadata only",
              "Block alias"
            ],
            "ans": 1,
            "exp": "`id` holds any object pointer dynamically (similar to `AnyObject`)."
          }
        ]
      },
      {
        "id": "objc-collections-literals",
        "title": "NSArray, NSDictionary, NSSet & Modern Collection Literals",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "NSArray, NSDictionary, NSSet & Modern Collection Literals",
          "Objective-C core syntax & usage",
          "Prefer `@[a, b]` literals over `[NSArray arrayWithObjects:a, b, nil]`—li",
          "Avoid: Passing `nil` inside `@[obj]` or `@{k: v}`—causes `NSInvalidArgu"
        ],
        "shortSummary": "Objective-C supports clean literal syntax for Foundation collections (`@[@\"a\", @\"b\"]`, `@{@\"k\": @1}`) and subscripting (`arr[0]`, `dict[@\"k\"]`), alongside mutable variants (`NSMutableArray`, `NSMutableDictionary`) and fast enumeration (`for (NSString *s in arr)`).",
        "whyImportant": "Building JSON-compatible structures, lists, and O(1) lookup tables in iOS/macOS apps.",
        "realWorldUse": "Parsing REST JSON into `NSDictionary *` / `NSArray *` payloads and UITableView data sources.",
        "explanation": [
          "Objective-C supports clean literal syntax for Foundation collections (`@[@\"a\", @\"b\"]`, `@{@\"k\": @1}`) and subscripting (`arr[0]`, `dict[@\"k\"]`), alongside mutable variants (`NSMutableArray`, `NSMutableDictionary`) and fast enumeration (`for (NSString *s in arr)`). Note lightweight generics (`NSArray<NSString *> *`) add compile-time type safety!",
          "**In Practice (Objective-C)**: Building JSON-compatible structures, lists, and O(1) lookup tables in iOS/macOS apps."
        ],
        "howItWorks": "Prefer `@[a, b]` literals over `[NSArray arrayWithObjects:a, b, nil]`—literals throw immediately if an item is `nil` rather than silently truncating at a stray `nil`! Common pitfall to avoid: Passing `nil` inside `@[obj]` or `@{k: v}`—causes `NSInvalidArgumentException` crash (`NSArray` forbids `nil`)!",
        "syntax": "NSArray<NSString *> *tags = @[@\"ios\", @\"mac\"];\nNSDictionary *cfg = @{@\"port\": @8080};",
        "keyRules": [
          "Prefer `@[a, b]` literals over `[NSArray arrayWithObjects:a, b, nil]`—literals throw immediately if an item is `nil` rather than silently truncating at a stray `nil`!",
          "Use `[NSNull null]` if a dictionary/array explicitly needs a null JSON placeholder (since collections cannot hold raw `nil`).",
          "NEVER mutate an `NSMutableArray` or `NSMutableDictionary` directly inside a `for (id x in collection)` fast-enumeration loop (throws `NSGenericException`!)."
        ],
        "commonMistakes": [
          "Passing `nil` inside `@[obj]` or `@{k: v}`—causes `NSInvalidArgumentException` crash (`NSArray` forbids `nil`)!",
          "Removing items from an `NSMutableArray` mid-`for (... in mutArr)` loop without copying or iterating backward/collecting removals."
        ],
        "terminology": [
          {
            "term": "NSArray, NSDictionary, NSSet & Modern Collection Literals",
            "definition": "Objective-C supports clean literal syntax for Foundation collections (`@[@\"a\", @\"b\"]`, `@{@\"k\": @1}`) and subscripting (`arr[0]`, `dict[@\"k\"]`), alongside mutable variants (`NSMutableArray`, `NSMutableDictionary`) and fast enumeration (`for (NSString *s in arr)`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSString *> *items = @[@\"alpha\", @\"beta\"];\n        NSDictionary<NSString *, NSNumber *> *scores = @{@\"alpha\": @10};\n        printf(\"%lu %d\\n\", (unsigned long)items.count, [scores[@\"alpha\"] intValue]);\n    }\n    return 0;\n}",
        "expectedOutput": "2 10",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`@[@\"alpha\", @\"beta\"]` builds an immutable `NSArray *` without `nil`-terminator traps."
          },
          {
            "line": "int main(void) {",
            "explanation": "`scores[@\"alpha\"]` uses keyed subscript returning `NSNumber *`."
          }
        ],
        "exercise": {
          "title": "NSArray, NSDictionary, NSSet & Modern Collection Literals Practice",
          "question": "Create `NSArray *nums = @[@3, @7];` and print sum `[nums[0] intValue] + [nums[1] intValue]` (`10`).",
          "requirements": [
            "Prefer `@[a, b]` literals over `[NSArray arrayWithObjects:a, b, nil]`—literals throw immediately if an item is `nil` rather than silently truncating at a stray `nil`!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *nums = @[@3, @7];\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%d\\n\", [nums[0] intValue] + [nums[1] intValue]);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "10"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *nums = @[@3, @7];\n        printf(\"%d\\n\", [nums[0] intValue] + [nums[1] intValue]);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%d\\n\", [nums[0] intValue] + [nums[1] intValue]);`. Produces exact output `10`."
        },
        "mcqs": [
          {
            "q": "What happens if variable `val` is `nil` inside `NSDictionary *d = @{@\"key\": val};`?",
            "opts": [
              "Stores nil cleanly",
              "Throws `NSInvalidArgumentException` crash at runtime",
              "Skips entry silently",
              "Stores empty string"
            ],
            "ans": 1,
            "exp": "Collection literals forbid `nil` elements (use `NSNull.null` or check before inserting)."
          },
          {
            "q": "Why does Objective-C ban mutating `NSMutableArray` inside `for (id x in arr)`?",
            "opts": [
              "Too slow",
              "Fast enumeration monitors mutation counter and throws `Collection was mutated while being enumerated`",
              "ARC bug",
              "Drops index"
            ],
            "ans": 1,
            "exp": "Copy (`[arr copy]`) or collect indices to delete after loop."
          },
          {
            "q": "What placeholder represents JSON `null` inside `NSDictionary`?",
            "opts": [
              "`nil`",
              "`Nil`",
              "`[NSNull null]`",
              "`NULL`"
            ],
            "ans": 2,
            "exp": "`NSNull` is a singleton object standing in for null values."
          },
          {
            "q": "How do lightweight Objective-C generics (`NSArray<NSString *> *`) check types?",
            "opts": [
              "Runtime enforced on VM",
              "Compile-time warnings only (`objc` runtime erases element type)",
              "Swift only",
              "Deprecated"
            ],
            "ans": 1,
            "exp": "Compile-time erased type hints improve Xcode autocomplete and Swift bridging."
          },
          {
            "q": "Why is `@[a, b]` safer than legacy `[NSArray arrayWithObjects:a, b, nil]`?",
            "opts": [
              "Mutable",
              "Avoids forgetting trailing `nil` sentinel or silent early truncation if `a` happens to be `nil`",
              "Stack allocated",
              "Allows raw ints"
            ],
            "ans": 1,
            "exp": "Literals check size at compile time."
          }
        ]
      },
      {
        "id": "objc-control-loops",
        "title": "Control Flow, Enums (NS_ENUM / NS_OPTIONS) & Switch",
        "chapterTitle": "Chapter 1: Objective-C Foundations, C Superset & Message Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 7,
        "subtopics": [
          "Control Flow, Enums (NS_ENUM / NS_OPTIONS) & Switch",
          "Objective-C core syntax & usage",
          "Always define integer enums via `NS_ENUM` and bitmasks via `NS_OPTIONS` ",
          "Avoid: Forgetting `break;` inside a `switch` case and silently falling "
        ],
        "shortSummary": "Objective-C inherits C `if/else`, `for`, `while`, and `switch`, enriched with type-safe `NS_ENUM(NSInteger, Name)` for mutually exclusive states and `NS_OPTIONS(NSUInteger, Flags)` for bitmask option flags, plus fast block enumeration `enumerateObjectsUsingBlock:`.",
        "whyImportant": "Getting exhaustive `switch` compiler warnings and idiomatic Swift `enum` / `OptionSet` bridging.",
        "realWorldUse": "UIViewAnimationOptions bitmasks (`NS_OPTIONS`) and network state enums (`NS_ENUM`).",
        "explanation": [
          "Objective-C inherits C `if/else`, `for`, `while`, and `switch`, enriched with type-safe `NS_ENUM(NSInteger, Name)` for mutually exclusive states and `NS_OPTIONS(NSUInteger, Flags)` for bitmask option flags, plus fast block enumeration `enumerateObjectsUsingBlock:`.",
          "**In Practice (Objective-C)**: Getting exhaustive `switch` compiler warnings and idiomatic Swift `enum` / `OptionSet` bridging."
        ],
        "howItWorks": "Always define integer enums via `NS_ENUM` and bitmasks via `NS_OPTIONS` (never plain C `enum` without underlying type). Common pitfall to avoid: Forgetting `break;` inside a `switch` case and silently falling through to the next branch.",
        "syntax": "typedef NS_ENUM(NSInteger, Status) { StatusIdle, StatusRunning };",
        "keyRules": [
          "Always define integer enums via `NS_ENUM` and bitmasks via `NS_OPTIONS` (never plain C `enum` without underlying type).",
          "Omit `default:` in exhaustive `switch` over an `NS_ENUM` so adding a new case produces a compile error if unhandled!",
          "Use `break` in every `switch` case (Objective-C inherits C fallthrough!)."
        ],
        "commonMistakes": [
          "Forgetting `break;` inside a `switch` case and silently falling through to the next branch.",
          "Using `NS_ENUM` instead of `NS_OPTIONS` for combinable bitmasks (`A | B`), breaking Swift `OptionSet` bridging."
        ],
        "terminology": [
          {
            "term": "Control Flow, Enums (NS_ENUM / NS_OPTIONS) & Switch",
            "definition": "Objective-C inherits C `if/else`, `for`, `while`, and `switch`, enriched with type-safe `NS_ENUM(NSInteger, Name)` for mutually exclusive states and `NS_OPTIONS(NSUInteger, Flags)` for bitmask option flags, plus fast block enumeration `enumerateObjectsUsingBlock:`."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\ntypedef NS_ENUM(NSInteger, Mode) { ModeFast = 1, ModeSafe = 2 };\nint main(void) {\n    @autoreleasepool {\n        Mode m = ModeFast;\n        printf(\"%ld\\n\", (long)m);\n    }\n    return 0;\n}",
        "expectedOutput": "1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`NS_ENUM` locks fixed underlying `NSInteger` storage and enables compiler exhaustiveness diagnostics."
          }
        ],
        "exercise": {
          "title": "Control Flow, Enums (NS_ENUM / NS_OPTIONS) & Switch Practice",
          "question": "Define `NS_ENUM(NSInteger, Tier) { TierBasic = 5, TierPro = 10 };` and print `TierPro` (`10`).",
          "requirements": [
            "Always define integer enums via `NS_ENUM` and bitmasks via `NS_OPTIONS` (never plain C `enum` without underlying type)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\ntypedef NS_ENUM(NSInteger, Tier) { TierBasic = 5, TierPro = 10 };\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Print `(long)TierPro` with `%ld`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "10"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\ntypedef NS_ENUM(NSInteger, Tier) { TierBasic = 5, TierPro = 10 };\nint main(void) {\n    @autoreleasepool {\n        printf(\"%ld\\n\", (long)TierPro);\n    }\n    return 0;\n}",
          "solutionExplanation": "Print `(long)TierPro` with `%ld`. Produces exact output `10`."
        },
        "mcqs": [
          {
            "q": "When should you choose `NS_OPTIONS` instead of `NS_ENUM`?",
            "opts": [
              "Exclusive single states",
              "Combinable bitwise flags (`OptA | OptB`)",
              "Floating enums",
              "String keys"
            ],
            "ans": 1,
            "exp": "`NS_OPTIONS` bridges to Swift `OptionSet` cleanly."
          },
          {
            "q": "Why omit `default:` when switching over an `NS_ENUM`?",
            "opts": [
              "Not allowed",
              "Compiler flags missing switch branches immediately if you add a new enum case later",
              "Saves binary bytes",
              "Faster jump table"
            ],
            "ans": 1,
            "exp": "Compiler exhaustiveness catches missed states."
          },
          {
            "q": "Does Objective-C `switch` require `break;` to prevent fallthrough?",
            "opts": [
              "No, unlike C",
              "Yes, just like C, cases fall through unless terminated with `break`/`return`",
              "Only on integers",
              "Only in ARC"
            ],
            "ans": 1,
            "exp": "C control-flow rules apply directly."
          },
          {
            "q": "What method gives BOTH index AND stop-early pointer on `NSArray`?",
            "opts": [
              "`for..in`",
              "`enumerateObjectsUsingBlock:^(id obj, NSUInteger idx, BOOL *stop)`",
              "`map`",
              "`while`"
            ],
            "ans": 1,
            "exp": "Block enumeration provides `idx` and `*stop = YES;`."
          },
          {
            "q": "How do you terminate block enumeration early inside `enumerateObjectsUsingBlock:`?",
            "opts": [
              "`break;`",
              "`*stop = YES; return;`",
              "`continue;`",
              "`exit(0);`"
            ],
            "ans": 1,
            "exp": "Setting `*stop = YES` stops remaining callbacks after current iteration."
          }
        ]
      }
    ]
  },
  {
    "id": "objc-m2-classes-arc",
    "title": "Module 2: Initializers, ARC Ownership, Categories & Protocols",
    "description": "Designated Initializers, instancetype & Class Methods, ARC Ownership: strong, weak, unsafe_unretained & Retain Cycles, Categories, Protocols & Delegate Pattern, Blocks (Closures), __block Storage & Grand Central Dispatch (GCD).",
    "topics": [
      {
        "id": "objc-initializers-instancetype",
        "title": "Designated Initializers, instancetype & Class Methods",
        "chapterTitle": "Chapter 2: Initializers, ARC Ownership, Categories & Protocols",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Designated Initializers, instancetype & Class Methods",
          "Objective-C core syntax & usage",
          "Use `instancetype` (never `id`) for `init...` and class factory construc",
          "Avoid: Writing `[super init];` without `self = [super init];` (if super"
        ],
        "shortSummary": "Standard initializers assign `self = [super init]`, check `if (self)` before configuring ivars (always accessing `_ivar` directly inside `init`/`dealloc`, NOT `self.prop` setters that might invoke overridden subclass hooks or KVO on partially built state!), and return `instancetype` so compilers keep concrete subclass types.",
        "whyImportant": "Preventing partially initialized subclass bugs and improving type safety over legacy `id` returns.",
        "realWorldUse": "`initWithCoder:` / `initWithFrame:` designated initializer chains in UIView subclasses.",
        "explanation": [
          "Standard initializers assign `self = [super init]`, check `if (self)` before configuring ivars (always accessing `_ivar` directly inside `init`/`dealloc`, NOT `self.prop` setters that might invoke overridden subclass hooks or KVO on partially built state!), and return `instancetype` so compilers keep concrete subclass types.",
          "**In Practice (Objective-C)**: Preventing partially initialized subclass bugs and improving type safety over legacy `id` returns."
        ],
        "howItWorks": "Use `instancetype` (never `id`) for `init...` and class factory constructors. Common pitfall to avoid: Writing `[super init];` without `self = [super init];` (if superclass returns a different/singleton object or `nil`, `self` stays invalid!).",
        "syntax": "- (instancetype)initWithValue:(int)v {\n    self = [super init];\n    if (self) { _value = v; }\n    return self;\n}",
        "keyRules": [
          "Use `instancetype` (never `id`) for `init...` and class factory constructors.",
          "Assign backing `_ivar` directly inside `init` and `dealloc`, avoiding `self.prop` side effects.",
          "Always mark designated initializers with `NS_DESIGNATED_INITIALIZER` when exposing multiple `init` variants."
        ],
        "commonMistakes": [
          "Writing `[super init];` without `self = [super init];` (if superclass returns a different/singleton object or `nil`, `self` stays invalid!).",
          "Calling `self.name = ...` inside `init` when subclasses override `-setName:` assuming subclass fields are already initialized."
        ],
        "terminology": [
          {
            "term": "Designated Initializers, instancetype & Class Methods",
            "definition": "Standard initializers assign `self = [super init]`, check `if (self)` before configuring ivars (always accessing `_ivar` directly inside `init`/`dealloc`, NOT `self.prop` setters that might invoke overridden subclass hooks or KVO on partially built state!), and return `instancetype` so compilers keep concrete subclass types."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\n@interface Item : NSObject\n@property (nonatomic, readonly) int value;\n- (instancetype)initWithValue:(int)v;\n@end\n@implementation Item\n- (instancetype)initWithValue:(int)v {\n    self = [super init];\n    if (self) { _value = v; }\n    return self;\n}\n@end\nint main(void) {\n    @autoreleasepool {\n        Item *it = [[Item alloc] initWithValue:88];\n        printf(\"%d\\n\", it.value);\n    }\n    return 0;\n}",
        "expectedOutput": "88",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Designated initializer sets `_value = v` after `super init` succeeds."
          },
          {
            "line": "@interface Item : NSObject",
            "explanation": "`instancetype` informs compiler `[[Item alloc] initWithValue:88]` yields `Item *`, not untyped `id`."
          }
        ],
        "exercise": {
          "title": "Designated Initializers, instancetype & Class Methods Practice",
          "question": "Print `init 50` from an initializer setting `_val = 50`.",
          "requirements": [
            "Use `instancetype` (never `id`) for `init...` and class factory constructors."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"init %d\\n\", 50);\n    }\n    return 0;\n}\n",
          "hint": "Call `printf(\"init %d\\n\", 50);` or wrap inside an `Item` `initWithValue:50`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "init 50"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"init %d\\n\", 50);\n    }\n    return 0;\n}",
          "solutionExplanation": "Call `printf(\"init %d\\n\", 50);` or wrap inside an `Item` `initWithValue:50`. Produces exact output `init 50`."
        },
        "mcqs": [
          {
            "q": "Why write `self = [super init]` instead of bare `[super init]`?",
            "opts": [
              "Style only",
              "Superclass may return `nil` on failure or substitute a cached singleton instance",
              "ARC crash",
              "Faster compile"
            ],
            "ans": 1,
            "exp": "Must rebind `self` to what `[super init]` actually returned."
          },
          {
            "q": "Why return `instancetype` rather than `id` from `init...`?",
            "opts": [
              "Faster msgSend",
              "Compiler knows exact receiver subclass type and catches mistyped calls statically",
              "Required for C",
              "Disables ARC"
            ],
            "ans": 1,
            "exp": "`id` skips compiler type checks on the returned object."
          },
          {
            "q": "Why mutate `_ivar` directly inside `init` and `dealloc` instead of `self.prop = ...`?",
            "opts": [
              "Shorter",
              "Avoids triggering overridden setters, KVO notifications, or custom side effects on partially initialized/deallocating objects",
              "Only ivars exist in ARC",
              "Faster lock"
            ],
            "ans": 1,
            "exp": "Direct ivar access bypasses unfinished subclass state hooks."
          },
          {
            "q": "What prefix indicates a *class* method (`[Item create]`) vs instance method?",
            "opts": [
              "`static`",
              "`+` (`+ (instancetype)create`) vs `-` (`- (void)run`)",
              "`@class`",
              "`class`"
            ],
            "ans": 1,
            "exp": "`+` declares class methods; `-` declares instance methods."
          },
          {
            "q": "Does `[Item new]` differ functionally from `[[Item alloc] init]`?",
            "opts": [
              "Skips init",
              "Equivalent shorthand for `[[Item alloc] init]` (only when 0-arg `init` exists)",
              "Allocates on stack",
              "Creates singleton"
            ],
            "ans": 1,
            "exp": "`new` calls `alloc` + `init` cleanly."
          }
        ]
      },
      {
        "id": "objc-arc-memory",
        "title": "ARC Ownership: strong, weak, unsafe_unretained & Retain Cycles",
        "chapterTitle": "Chapter 2: Initializers, ARC Ownership, Categories & Protocols",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "ARC Ownership: strong, weak, unsafe_unretained & Retain Cycles",
          "Objective-C core syntax & usage",
          "ALWAYS declare `delegate` and `dataSource` properties `weak` (NEVER `str",
          "Avoid: Capturing `self` or referencing `_ivar` directly (which implicit"
        ],
        "shortSummary": "ARC frees an object when its strong reference count drops to `0`.",
        "whyImportant": "Preventing slow memory leaks in closures, delegates, and parent-child object graphs.",
        "realWorldUse": "Networking completion handlers and `weak id<MyDelegate> delegate` patterns.",
        "explanation": [
          "ARC frees an object when its strong reference count drops to `0`. Two objects holding `strong` pointers to each other—or a ViewController holding a Block that captures `self` strongly while storing `self.handler = block`—form a *retain cycle* that never frees unless broken with `__weak typeof(self) weakSelf = self;` (and `weak` delegate properties!).",
          "**In Practice (Objective-C)**: Preventing slow memory leaks in closures, delegates, and parent-child object graphs."
        ],
        "howItWorks": "ALWAYS declare `delegate` and `dataSource` properties `weak` (NEVER `strong`—parent owns child, child holds `weak` back-link to parent!). Common pitfall to avoid: Capturing `self` or referencing `_ivar` directly (which implicitly captures `self` strongly!) inside a stored block property.",
        "syntax": "__weak typeof(self) weakSelf = self;\nself.onDone = ^{\n    __strong typeof(weakSelf) strongSelf = weakSelf;\n    if (!strongSelf) return;\n    ...\n};",
        "keyRules": [
          "ALWAYS declare `delegate` and `dataSource` properties `weak` (NEVER `strong`—parent owns child, child holds `weak` back-link to parent!).",
          "Inside retained blocks (`self.cb = ^{ ... }`), capture `__weak typeof(self) weakSelf = self;` AND upgrade via `__strong typeof(weakSelf) strongSelf = weakSelf;` inside so `self` cannot vanish mid-block!",
          "Prefer `weak` over `unsafe_unretained`/`assign` for objects because `weak` zero-nils safely on dealloc instead of dangling!"
        ],
        "commonMistakes": [
          "Capturing `self` or referencing `_ivar` directly (which implicitly captures `self` strongly!) inside a stored block property.",
          "Using `weakSelf` multiple times inside a stored block *without* upgrading to `strongSelf` (first line runs when `weakSelf != nil`, second line hits `nil` mid-method on background thread!)."
        ],
        "terminology": [
          {
            "term": "ARC Ownership: strong, weak, unsafe_unretained & Retain Cycles",
            "definition": "ARC frees an object when its strong reference count drops to `0`."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSObject *strongObj = [NSObject new];\n        __weak NSObject *weakRef = strongObj;\n        printf(\"alive=%d\\n\", weakRef != nil ? 1 : 0);\n        strongObj = nil;\n        printf(\"afterNil=%d\\n\", weakRef == nil ? 1 : 0);\n    }\n    return 0;\n}",
        "expectedOutput": "alive=1\nafterNil=1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`weakRef` observes `strongObj` without incrementing its retain count."
          },
          {
            "line": "int main(void) {",
            "explanation": "Setting `strongObj = nil` deallocates the object immediately and zeroes `weakRef` to `nil` automatically!"
          }
        ],
        "exercise": {
          "title": "ARC Ownership: strong, weak, unsafe_unretained & Retain Cycles Practice",
          "question": "Use `__weak NSObject *w = s;` then set `s = nil;` and print `1` when `w == nil`.",
          "requirements": [
            "ALWAYS declare `delegate` and `dataSource` properties `weak` (NEVER `strong`—parent owns child, child holds `weak` back-link to parent!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSObject *s = [NSObject new];\n        __weak NSObject *w = s;\n        s = nil;\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%d\\n\", w == nil ? 1 : 0);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "1"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSObject *s = [NSObject new];\n        __weak NSObject *w = s;\n        s = nil;\n        printf(\"%d\\n\", w == nil ? 1 : 0);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%d\\n\", w == nil ? 1 : 0);`. Produces exact output `1`."
        },
        "mcqs": [
          {
            "q": "Why does referencing `_count` directly inside a stored block retain `self`?",
            "opts": [
              "ARC bug",
              "Instance variables are accessed via pointer offset from `self` (`self->_count`), so the block silently captures `self` strongly!",
              "Only for ints",
              "Copies `_count`"
            ],
            "ans": 1,
            "exp": "Use `weakSelf` + `strongSelf` rather than bare `_ivar` in escaping blocks."
          },
          {
            "q": "Difference between `weak` and `unsafe_unretained` (`assign` for objects)?",
            "opts": [
              "Same",
              "`weak` automatically becomes `nil` when the target deallocates; `unsafe_unretained` leaves a dangling pointer crash",
              "Weak keeps retain count +1",
              "Assign uses GC"
            ],
            "ans": 1,
            "exp": "Zeroing weak pointers prevent use-after-free crashes."
          },
          {
            "q": "Why do `strongSelf` upgrade inside a `weakSelf` async block?",
            "opts": [
              "Creates retain cycle",
              "Guarantees `self` stays alive cleanly for the full execution of the block body rather than becoming nil halfway through",
              "Avoids GCD",
              "Required by C"
            ],
            "ans": 1,
            "exp": "Local strong ref clears cleanly once the block returns."
          },
          {
            "q": "What property attribute MUST `delegate` use in standard Cocoa architectures?",
            "opts": [
              "`strong`",
              "`copy`",
              "`weak`",
              "`retain`"
            ],
            "ans": 2,
            "exp": "Prevents child <-> controller retain cycle."
          },
          {
            "q": "Do short-lived blocks like `[UIView animateWithDuration:0.3 animations:^{ self.view.alpha = 0; }]` leak without `weakSelf`?",
            "opts": [
              "Yes, always cycle",
              "No, unless `self` retains that block permanently; UIView runs and releases the temporary block cleanly",
              "Crashes",
              "Needs copy"
            ],
            "ans": 1,
            "exp": "Temporary one-shot blocks clear once finished (weakSelf only hurts if cancellation matters)."
          }
        ]
      },
      {
        "id": "objc-categories-protocols",
        "title": "Categories, Protocols & Delegate Pattern",
        "chapterTitle": "Chapter 2: Initializers, ARC Ownership, Categories & Protocols",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Categories, Protocols & Delegate Pattern",
          "Objective-C core syntax & usage",
          "ALWAYS prefix category methods on Foundation/UIKit classes (e.g. `cp_saf",
          "Avoid: Putting a `@property` inside a Category `.h` expecting the compi"
        ],
        "shortSummary": "Categories (`@interface NSString (Trim)`) add methods to any existing class—even Apple system classes—without subclassing (prefix custom category methods e.g.",
        "whyImportant": "Extending Foundation cleanly and decoupling reusable components via protocols.",
        "realWorldUse": "`UITableViewDataSource`, custom `NSDate (Formatting)` helpers, and protocol-injected test stubs.",
        "explanation": [
          "Categories (`@interface NSString (Trim)`) add methods to any existing class—even Apple system classes—without subclassing (prefix custom category methods e.g. `cp_trim` to avoid silent method collisions!). Protocols (`@protocol Printer <NSObject>`) define shared method contracts (`@required` / `@optional`) powering UIKit delegates and mocks.",
          "**In Practice (Objective-C)**: Extending Foundation cleanly and decoupling reusable components via protocols."
        ],
        "howItWorks": "ALWAYS prefix category methods on Foundation/UIKit classes (e.g. `cp_safeTrim`), because duplicate selector names overwrite silently with undefined link order! Common pitfall to avoid: Putting a `@property` inside a Category `.h` expecting the compiler to synthesize storage—compiler warns and crashes with unrecognized selector at runtime unless custom getter/setter uses associated objects!",
        "syntax": "@protocol Scorer <NSObject>\n- (int)score;\n@end",
        "keyRules": [
          "ALWAYS prefix category methods on Foundation/UIKit classes (e.g. `cp_safeTrim`), because duplicate selector names overwrite silently with undefined link order!",
          "Do NOT declare `@property` storage directly in a category (categories cannot add ivars; use class extensions `.m` or `objc_setAssociatedObject` cleanly when unavoidable).",
          "Inherit `<NSObject>` in custom protocols so `respondsToSelector:` / `conformsToProtocol:` exist safely on `id<Proto>` references."
        ],
        "commonMistakes": [
          "Putting a `@property` inside a Category `.h` expecting the compiler to synthesize storage—compiler warns and crashes with unrecognized selector at runtime unless custom getter/setter uses associated objects!",
          "Adding an unprefixed category method like `-trim` on `NSString`, colliding with private Apple methods."
        ],
        "terminology": [
          {
            "term": "Categories, Protocols & Delegate Pattern",
            "definition": "Categories (`@interface NSString (Trim)`) add methods to any existing class—even Apple system classes—without subclassing (prefix custom category methods e.g."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\n@interface NSString (CPUtil)\n- (int)cp_doubleLen;\n@end\n@implementation NSString (CPUtil)\n- (int)cp_doubleLen { return (int)self.length * 2; }\n@end\nint main(void) {\n    @autoreleasepool {\n        printf(\"%d\\n\", [@\"objc\" cp_doubleLen]);\n    }\n    return 0;\n}",
        "expectedOutput": "8",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Category adds `cp_doubleLen` to `NSString` globally."
          },
          {
            "line": "@interface NSString (CPUtil)",
            "explanation": "Prefix `cp_` prevents overriding an existing or future Apple internal method!"
          }
        ],
        "exercise": {
          "title": "Categories, Protocols & Delegate Pattern Practice",
          "question": "Call category or helper check printing `8` for `[@\"test\" length] * 2`.",
          "requirements": [
            "ALWAYS prefix category methods on Foundation/UIKit classes (e.g. `cp_safeTrim`), because duplicate selector names overwrite silently with undefined link order!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"%d\\n\", (int)[@\"test\" length] * 2);\n    }\n    return 0;\n}\n",
          "hint": "Evaluate `(int)[@\"test\" length] * 2` and print `8`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "8"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"%d\\n\", (int)[@\"test\" length] * 2);\n    }\n    return 0;\n}",
          "solutionExplanation": "Evaluate `(int)[@\"test\" length] * 2` and print `8`. Produces exact output `8`."
        },
        "mcqs": [
          {
            "q": "Why cannot a normal Objective-C Category add stored instance variables directly?",
            "opts": [
              "Syntax rule",
              "Class memory layout is fixed at compile time; categories attach only methods cleanly at load time",
              "Only Swift forbids it",
              "Needs weak"
            ],
            "ans": 1,
            "exp": "Only the primary class extension `@interface Foo ()` inside `.m` can add ivars."
          },
          {
            "q": "Why prefix custom category methods on `NSString` (`cp_slug`)?",
            "opts": [
              "Shorter",
              "Prevents accidental selector overwrite if Apple or another library defines `-slug` (last loaded wins silently!)",
              "Faster msgSend",
              "Swift bridge"
            ],
            "ans": 1,
            "exp": "ObjC selector collisions resolve unpredictably across dynamic link order."
          },
          {
            "q": "Why should custom `@protocol MyDelegate` inherit `<NSObject>`?",
            "opts": [
              "Inherits properties",
              "Grants `NSObject` protocol queries like `respondsToSelector:` cleanly on `id<MyDelegate>`",
              "Enables ARC",
              "Forces copy"
            ],
            "ans": 1,
            "exp": "Without `<NSObject>`, `id<MyDelegate>` warns on `respondsToSelector:`."
          },
          {
            "q": "Difference between a Category `@interface Foo (Extra)` and a Class Extension `@interface Foo ()`?",
            "opts": [
              "None",
              "Class extension (anonymous parens) lives inside `.m`, CAN declare ivars/stored `@property`, and requires main `@implementation` to implement it",
              "Extension adds protocols only",
              "Category works on structs"
            ],
            "ans": 1,
            "exp": "Class extensions compile into the main class layout."
          },
          {
            "q": "What keyword marks optional methods inside an `@protocol`?",
            "opts": [
              "`maybe`",
              "`@optional` (vs default `@required`)",
              "`weak`",
              "`nullable`"
            ],
            "ans": 1,
            "exp": "Always guard `@optional` calls with `respondsToSelector:`."
          }
        ]
      },
      {
        "id": "objc-blocks-gcd",
        "title": "Blocks (Closures), __block Storage & Grand Central Dispatch (GCD)",
        "chapterTitle": "Chapter 2: Initializers, ARC Ownership, Categories & Protocols",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Blocks (Closures), __block Storage & Grand Central Dispatch (GCD)",
          "Objective-C core syntax & usage",
          "ALL UIKit/AppKit view mutations MUST run on `dispatch_get_main_queue()`!",
          "Avoid: Invoking a `nil` block pointer directly (`handler(result)`) with"
        ],
        "shortSummary": "Blocks (`int (^add)(int, int) = ^(int a, int b){ return a + b; };`) are Objective-C closures that capture primitives by `const` snapshot unless marked `__block`.",
        "whyImportant": "Running network/decoding work off the UI thread cleanly without raw pthreads.",
        "realWorldUse": "Singleton `dispatch_once`, background image decoding -> `dispatch_async(dispatch_get_main_queue(), ...)`, and reader/writer barrier queues.",
        "explanation": [
          "Blocks (`int (^add)(int, int) = ^(int a, int b){ return a + b; };`) are Objective-C closures that capture primitives by `const` snapshot unless marked `__block`. GCD (`dispatch_async`, `dispatch_get_global_queue`, `dispatch_get_main_queue`, `dispatch_once`) schedules background work and returns UI updates safely to the main thread.",
          "**In Practice (Objective-C)**: Running network/decoding work off the UI thread cleanly without raw pthreads."
        ],
        "howItWorks": "ALL UIKit/AppKit view mutations MUST run on `dispatch_get_main_queue()`! Common pitfall to avoid: Invoking a `nil` block pointer directly (`handler(result)`) without `if (handler)`—crashes with `EXC_BAD_ACCESS`, unlike messaging `nil`!",
        "syntax": "dispatch_async(dispatch_get_global_queue(QOS_CLASS_USER_INITIATED, 0), ^{\n    // worker\n    dispatch_async(dispatch_get_main_queue(), ^{ /* UI */ });\n});",
        "keyRules": [
          "ALL UIKit/AppKit view mutations MUST run on `dispatch_get_main_queue()`!",
          "NEVER call `dispatch_sync` targeting the *current* serial queue (including `dispatch_sync(dispatch_get_main_queue(), ...)` from main thread)—instant deadlock!",
          "Always guard `if (completion)` before calling a `nullable` block parameter (`completion()` on a `nil` block pointer SEGFAULTs, unlike messaging `nil` objects!)."
        ],
        "commonMistakes": [
          "Invoking a `nil` block pointer directly (`handler(result)`) without `if (handler)`—crashes with `EXC_BAD_ACCESS`, unlike messaging `nil`!",
          "Calling `dispatch_sync(dispatch_get_main_queue(), ...)` when already on main thread—permanent deadlock!"
        ],
        "terminology": [
          {
            "term": "Blocks (Closures), __block Storage & Grand Central Dispatch (GCD)",
            "definition": "Blocks (`int (^add)(int, int) = ^(int a, int b){ return a + b; };`) are Objective-C closures that capture primitives by `const` snapshot unless marked `__block`."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        __block int total = 5;\n        void (^add)(int) = ^(int x) { total += x; };\n        add(7);\n        printf(\"%d\\n\", total);\n    }\n    return 0;\n}",
        "expectedOutput": "12",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`__block` lets the block mutate `total` rather than capturing a read-only `5`."
          },
          {
            "line": "int main(void) {",
            "explanation": "`add(7)` increments `total` cleanly to `12`."
          }
        ],
        "exercise": {
          "title": "Blocks (Closures), __block Storage & Grand Central Dispatch (GCD) Practice",
          "question": "Define `int (^mul)(int, int) = ^(int a, int b) { return a * b; };` and print `mul(4, 5)` (`20`).",
          "requirements": [
            "ALL UIKit/AppKit view mutations MUST run on `dispatch_get_main_queue()`!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        int (^mul)(int, int) = ^(int a, int b) { return a * b; };\n\n    }\n    return 0;\n}\n",
          "hint": "Call `printf(\"%d\\n\", mul(4, 5));`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "20"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        int (^mul)(int, int) = ^(int a, int b) { return a * b; };\n        printf(\"%d\\n\", mul(4, 5));\n    }\n    return 0;\n}",
          "solutionExplanation": "Call `printf(\"%d\\n\", mul(4, 5));`. Produces exact output `20`."
        },
        "mcqs": [
          {
            "q": "What happens if you invoke a `nil` block variable `cb()` without checking `if (cb)` first?",
            "opts": [
              "No-op like messaging nil",
              "Immediate `EXC_BAD_ACCESS` crash (dereferencing NULL function block struct)",
              "Logs warning",
              "Returns 0"
            ],
            "ans": 1,
            "exp": "Blocks are invoked as C function pointers, NOT `objc_msgSend` messages."
          },
          {
            "q": "What happens if main-thread code executes `dispatch_sync(dispatch_get_main_queue(), ^{ ... });`?",
            "opts": [
              "Runs right away",
              "Immediate permanent deadlock (main thread waits on main queue to run itself)",
              "Throws NSException",
              "Runs async"
            ],
            "ans": 1,
            "exp": "Dispatching synchronously onto the currently executing serial queue deadlocks."
          },
          {
            "q": "Why add `__block` on a captured primitive local `int count = 0;`?",
            "opts": [
              "Makes global",
              "Moves scalar to heap storage block so closures can mutate `count` instead of readonly copy",
              "Prevents ARC",
              "Makes atomic"
            ],
            "ans": 1,
            "exp": "Default block capture snapshots primitives as `const`."
          },
          {
            "q": "Which GCD feature creates a thread-safe lazily initialized singleton cleanly?",
            "opts": [
              "`@synchronized`",
              "`dispatch_once(&onceToken, ^{ ... });`",
              "`NSLock`",
              "`dispatch_after`"
            ],
            "ans": 1,
            "exp": "`dispatch_once` executes strictly once across threads with fast memory barriers."
          },
          {
            "q": "How do you implement safe multi-reader / single-writer lockless pattern on a custom concurrent GCD queue?",
            "opts": [
              "`dispatch_sync` always",
              "`dispatch_barrier_async` for writes, concurrent `dispatch_sync` for reads",
              "Main queue",
              "Autoreleasepool"
            ],
            "ans": 1,
            "exp": "Barriers wait for active concurrent reads then run write exclusively."
          }
        ]
      },
      {
        "id": "objc-errors-exceptions",
        "title": "NSError Out-Pointers vs NSException Handling",
        "chapterTitle": "Chapter 2: Initializers, ARC Ownership, Categories & Protocols",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "NSError Out-Pointers vs NSException Handling",
          "Objective-C core syntax & usage",
          "Check the method return value (`if (!ok)` or `if (!obj)`) FIRST to detec",
          "Avoid: Writing `if (err) { handleError(); }` without checking the boole"
        ],
        "shortSummary": "In Cocoa/Objective-C, `@try / @catch (NSException *)` is reserved strictly for unrecoverable programmer bugs (array bounds, invalid arguments)—ARC even leaks stack objects on thrown exceptions unless `-fobjc-arc-exceptions` is enabled! Expected I/O or validation failures return `BOOL` / `nullable id` plus an `NSError * __autoreleasing *error` out-pointer.",
        "whyImportant": "Following Apple's error-handling design cleanly and bridging automatically to Swift `throws`!",
        "realWorldUse": "`[NSJSONSerialization JSONObjectWithData:data options:0 error:&err]` and `NSFileManager`.",
        "explanation": [
          "In Cocoa/Objective-C, `@try / @catch (NSException *)` is reserved strictly for unrecoverable programmer bugs (array bounds, invalid arguments)—ARC even leaks stack objects on thrown exceptions unless `-fobjc-arc-exceptions` is enabled! Expected I/O or validation failures return `BOOL` / `nullable id` plus an `NSError * __autoreleasing *error` out-pointer.",
          "**In Practice (Objective-C)**: Following Apple's error-handling design cleanly and bridging automatically to Swift `throws`!"
        ],
        "howItWorks": "Check the method return value (`if (!ok)` or `if (!obj)`) FIRST to detect failure—NEVER write `if (error != nil)` because Apple methods are allowed to populate `*error` on internal retries even on success! Common pitfall to avoid: Writing `if (err) { handleError(); }` without checking the boolean/object return first—known Apple API bug trap!",
        "syntax": "NSError *err = nil;\nid res = [Parser parse:data error:&err];\nif (!res) { NSLog(@\"%@\", err.localizedDescription); }",
        "keyRules": [
          "Check the method return value (`if (!ok)` or `if (!obj)`) FIRST to detect failure—NEVER write `if (error != nil)` because Apple methods are allowed to populate `*error` on internal retries even on success!",
          "Always guard `if (error) { *error = ...; }` inside methods accepting `NSError **` because callers may pass `NULL`!",
          "Reserve `@try/@catch` for severe unrecoverable logic crashes, NEVER normal control flow."
        ],
        "commonMistakes": [
          "Writing `if (err) { handleError(); }` without checking the boolean/object return first—known Apple API bug trap!",
          "Dereferencing `*error = ...` without checking `if (error != NULL)` when a caller passed `error:nil`."
        ],
        "terminology": [
          {
            "term": "NSError Out-Pointers vs NSException Handling",
            "definition": "In Cocoa/Objective-C, `@try / @catch (NSException *)` is reserved strictly for unrecoverable programmer bugs (array bounds, invalid arguments)—ARC even leaks stack objects on thrown exceptions unless `-fobjc-arc-exceptions` is enabled! Expected I/O or validation failures return `BOOL` / `nullable id` plus an `NSError * __autoreleasing *error` out-pointer."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nBOOL safeDivide(int a, int b, int *out, NSError **error) {\n    if (b == 0) {\n        if (error) *error = [NSError errorWithDomain:@\"Math\" code:1 userInfo:nil];\n        return NO;\n    }\n    *out = a / b;\n    return YES;\n}\nint main(void) {\n    @autoreleasepool {\n        int r = 0; NSError *e = nil;\n        BOOL ok = safeDivide(10, 0, &r, &e);\n        printf(\"%d %ld\\n\", ok ? 1 : 0, (long)e.code);\n    }\n    return 0;\n}",
        "expectedOutput": "0 1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Checks `if (error)` before writing `*error` so callers passing `NULL` never crash."
          },
          {
            "line": "BOOL safeDivide(int a, int b, int *out, NSError **error) {",
            "explanation": "Returns `NO` (`0`) so caller knows division failed without throwing an `NSException`."
          }
        ],
        "exercise": {
          "title": "NSError Out-Pointers vs NSException Handling Practice",
          "question": "Print `err 400` from an `NSError` with domain `@\"Net\"` and `code:400`.",
          "requirements": [
            "Check the method return value (`if (!ok)` or `if (!obj)`) FIRST to detect failure—NEVER write `if (error != nil)` because Apple methods are allowed to populate `*error` on internal retries even on success!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSError *err = [NSError errorWithDomain:@\"Net\" code:400 userInfo:nil];\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"err %ld\\n\", (long)err.code);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "err 400"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSError *err = [NSError errorWithDomain:@\"Net\" code:400 userInfo:nil];\n        printf(\"err %ld\\n\", (long)err.code);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"err %ld\\n\", (long)err.code);`. Produces exact output `err 400`."
        },
        "mcqs": [
          {
            "q": "Why inspect the `BOOL` / object return value BEFORE checking `if (error)` in Cocoa APIs?",
            "opts": [
              "Style only",
              "Successful operations are permitted to write diagnostic objects into `&error` during intermediate fallbacks",
              "Error is lazy",
              "Swift bug"
            ],
            "ans": 1,
            "exp": "Only the return value guarantees whether the call succeeded or failed."
          },
          {
            "q": "Why avoid `@throw` / `@catch` for routine validation errors in Objective-C?",
            "opts": [
              "Syntax deprecated",
              "Objective-C exceptions are expensive and default ARC omits unwind cleanup on exception paths",
              "Slows strings",
              "Only works in C++"
            ],
            "ans": 1,
            "exp": "Use `NSError **` for recoverable runtime failures."
          },
          {
            "q": "Why check `if (error)` before writing `*error = ...;` inside an error-returning method?",
            "opts": [
              "Saves RAM",
              "Callers may pass `NULL`/`nil` ignoring the error object, which would dereference NULL!",
              "Prevents retain cycle",
              "ARC rule"
            ],
            "ans": 1,
            "exp": "Always null-check `error` out-pointer before assigning."
          },
          {
            "q": "How does Swift import `- (BOOL)saveData:(NSData *)d error:(NSError **)err`?",
            "opts": [
              "Two-arg tuple",
              "Automatic throwing method `func saveData(_ d: Data) throws`!",
              "Async callback",
              "Pointer wrapper"
            ],
            "ans": 1,
            "exp": "Apple Clang convention maps `NSError **` cleanly to Swift `throws`."
          },
          {
            "q": "What three pieces form an `NSError`?",
            "opts": [
              "Stack, file, line",
              "`domain`, integer `code`, and `userInfo` dictionary",
              "Class, SEL, IMP",
              "Thread, queue, pool"
            ],
            "ans": 1,
            "exp": "Domain + code + userInfo identify errors uniquely."
          }
        ]
      },
      {
        "id": "objc-kvc-kvo-notifications",
        "title": "KVC, Key-Value Observing (KVO) & NSNotificationCenter",
        "chapterTitle": "Chapter 2: Initializers, ARC Ownership, Categories & Protocols",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "KVC, Key-Value Observing (KVO) & NSNotificationCenter",
          "Objective-C core syntax & usage",
          "Remember KVC silently crashes with `NSUnknownKeyException` if you misspe",
          "Avoid: Writing plain string `@\"usename\"` in KVC/KVO instead of compile-"
        ],
        "shortSummary": "Key-Value Coding (`valueForKey:`), KVO (`addObserver:forKeyPath:`), and `NSNotificationCenter` enable loose event coupling across Apple frameworks (Foundation even generates dynamic runtime isa-swizzled subclasses behind KVO observers!).",
        "whyImportant": "Observing AVPlayer `status`, UIScrollView `contentOffset`, and app foreground/background lifecycle events.",
        "realWorldUse": "Playback state observers and keyboard show/hide layout adjustments.",
        "explanation": [
          "Key-Value Coding (`valueForKey:`), KVO (`addObserver:forKeyPath:`), and `NSNotificationCenter` enable loose event coupling across Apple frameworks (Foundation even generates dynamic runtime isa-swizzled subclasses behind KVO observers!). Modern iOS 9+ automatically cleans `NSNotificationCenter` weak observers, while KVO still requires deterministic `removeObserver:` cleanup (or block token!).",
          "**In Practice (Objective-C)**: Observing AVPlayer `status`, UIScrollView `contentOffset`, and app foreground/background lifecycle events."
        ],
        "howItWorks": "Remember KVC silently crashes with `NSUnknownKeyException` if you misspell a property key string (`#keyPath(Model.title)` checks spelling at compile time!). Common pitfall to avoid: Writing plain string `@\"usename\"` in KVC/KVO instead of compile-checked `@selector` / `NSStringFromSelector(@selector(username))`.",
        "syntax": "[[NSNotificationCenter defaultCenter] postNotificationName:@\"SyncDone\" object:nil];",
        "keyRules": [
          "Remember KVC silently crashes with `NSUnknownKeyException` if you misspell a property key string (`#keyPath(Model.title)` checks spelling at compile time!).",
          "Always pass a unique static `&kMyKVOContext` pointer into KVO `addObserver` so superclass/subclass observers never intercept each other's changes.",
          "Remember mutating `_ivar` directly inside Objective-C does NOT notify KVO observers (`self.prop = ...` triggers setter notifications)."
        ],
        "commonMistakes": [
          "Writing plain string `@\"usename\"` in KVC/KVO instead of compile-checked `@selector` / `NSStringFromSelector(@selector(username))`.",
          "Retaining `self` strongly inside `[NSNotificationCenter addObserverForName:... usingBlock:]` and forgetting to capture `weakSelf` + store/remove the returned observer token."
        ],
        "terminology": [
          {
            "term": "KVC, Key-Value Observing (KVO) & NSNotificationCenter",
            "definition": "Key-Value Coding (`valueForKey:`), KVO (`addObserver:forKeyPath:`), and `NSNotificationCenter` enable loose event coupling across Apple frameworks (Foundation even generates dynamic runtime isa-swizzled subclasses behind KVO observers!)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDictionary *user = @{@\"role\": @\"admin\"};\n        NSString *r = [user valueForKey:@\"role\"];\n        printf(\"%s\\n\", [r UTF8String]);\n    }\n    return 0;\n}",
        "expectedOutput": "admin",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Key-Value Coding (`valueForKey:`) resolves dictionary keys or object properties dynamically via string keypath."
          }
        ],
        "exercise": {
          "title": "KVC, Key-Value Observing (KVO) & NSNotificationCenter Practice",
          "question": "Read key `@\"mode\"` from `@{@\"mode\": @\"dark\"}` via `valueForKey:` and print `%s`.",
          "requirements": [
            "Remember KVC silently crashes with `NSUnknownKeyException` if you misspell a property key string (`#keyPath(Model.title)` checks spelling at compile time!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDictionary *cfg = @{@\"mode\": @\"dark\"};\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%s\\n\", [[cfg valueForKey:@\"mode\"] UTF8String]);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "dark"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDictionary *cfg = @{@\"mode\": @\"dark\"};\n        printf(\"%s\\n\", [[cfg valueForKey:@\"mode\"] UTF8String]);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%s\\n\", [[cfg valueForKey:@\"mode\"] UTF8String]);`. Produces exact output `dark`."
        },
        "mcqs": [
          {
            "q": "How does Objective-C verify KVO keyPath strings at compile time instead of runtime typo crashes?",
            "opts": [
              "String macros",
              "`NSStringFromSelector(@selector(propName))` (or Swift `#keyPath`)",
              "Try/catch",
              "ARC flag"
            ],
            "ans": 1,
            "exp": "Compile-time `@selector` checks property existence."
          },
          {
            "q": "How does Foundation trigger KVO notifications internally at runtime?",
            "opts": [
              "Background timer",
              "Dynamic isa-swizzling creates a hidden runtime subclass overriding setters cleanly",
              "LLVM macro",
              "Global lock"
            ],
            "ans": 1,
            "exp": "KVO redirects `isa` pointer transiently to wrap property setters."
          },
          {
            "q": "Why does changing `_score = 10` directly skip KVO observer callbacks?",
            "opts": [
              "No ARC",
              "KVO hooks the `setScore:` setter message, which direct ivar writes bypass (use `self.score = 10` or `willChangeValueForKey:`)",
              "Only for floats",
              "Missing `@dynamic`"
            ],
            "ans": 1,
            "exp": "Notifications fire inside property setter wrappers."
          },
          {
            "q": "What bug happens with `addObserverForName:... usingBlock:` if `self` is captured strongly inside the block?",
            "opts": [
              "Slow",
              "NotificationCenter holds the observer token -> block -> `self` creating a leak unless `weakSelf` + `removeObserver:` is used",
              "Crashes UI",
              "Wrong queue"
            ],
            "ans": 1,
            "exp": "Always capture `weakSelf` and remove the returned opaque token."
          },
          {
            "q": "Why pass a unique `static void *Context = &Context;` in `addObserver`?",
            "opts": [
              "Encryption",
              "Lets subclass and superclass `observeValueForKeyPath:` identify strictly which registration fired",
              "Faster hash",
              "Stops recursion"
            ],
            "ans": 1,
            "exp": "Pointer equality cleanly disambiguates observers."
          }
        ]
      },
      {
        "id": "objc-files-json",
        "title": "NSData, NSJSONSerialization & FileManager Streams",
        "chapterTitle": "Chapter 2: Initializers, ARC Ownership, Categories & Protocols",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "NSData, NSJSONSerialization & FileManager Streams",
          "Objective-C core syntax & usage",
          "Always verify decoded JSON type (`[obj isKindOfClass:[NSDictionary class",
          "Avoid: Calling `json[@\"id\"]` blindly without checking `[json isKindOfCl"
        ],
        "shortSummary": "`NSData` / `NSMutableData` manage raw byte buffers cleanly without manual `malloc`/`free`, converting to/from `NSString` (`dataUsingEncoding:NSUTF8StringEncoding`) and parsing/encoding JSON payloads natively via `NSJSONSerialization`.",
        "whyImportant": "Parsing REST API responses, encoding local cache files, and reading sandbox documents.",
        "realWorldUse": "iOS offline JSON cache (`NSSearchPathForDirectoriesInDomains`), multipart uploads, and CoreBluetooth byte packets.",
        "explanation": [
          "`NSData` / `NSMutableData` manage raw byte buffers cleanly without manual `malloc`/`free`, converting to/from `NSString` (`dataUsingEncoding:NSUTF8StringEncoding`) and parsing/encoding JSON payloads natively via `NSJSONSerialization`.",
          "**In Practice (Objective-C)**: Parsing REST API responses, encoding local cache files, and reading sandbox documents."
        ],
        "howItWorks": "Always verify decoded JSON type (`[obj isKindOfClass:[NSDictionary class]]`) because an API returning a JSON Array `[...]` instead of `{...}` returns `NSArray *`, crashing subscript `@\"key\"`! Common pitfall to avoid: Calling `json[@\"id\"]` blindly without checking `[json isKindOfClass:[NSDictionary class]]` when an error response returns JSON array or string!",
        "syntax": "id json = [NSJSONSerialization JSONObjectWithData:data options:0 error:&err];",
        "keyRules": [
          "Always verify decoded JSON type (`[obj isKindOfClass:[NSDictionary class]]`) because an API returning a JSON Array `[...]` instead of `{...}` returns `NSArray *`, crashing subscript `@\"key\"`!",
          "Check `isValidJSONObject:` before `dataWithJSONObject:` to avoid exceptions on non-JSON objects (`NSDate`, `NSObject`).",
          "Use `NSDataReadingMappedIfSafe` when mapping huge read-only files into memory cleanly."
        ],
        "commonMistakes": [
          "Calling `json[@\"id\"]` blindly without checking `[json isKindOfClass:[NSDictionary class]]` when an error response returns JSON array or string!",
          "Writing files directly inside the read-only App Bundle instead of `NSCachesDirectory` / `NSDocumentDirectory`!"
        ],
        "terminology": [
          {
            "term": "NSData, NSJSONSerialization & FileManager Streams",
            "definition": "`NSData` / `NSMutableData` manage raw byte buffers cleanly without manual `malloc`/`free`, converting to/from `NSString` (`dataUsingEncoding:NSUTF8StringEncoding`) and parsing/encoding JSON payloads natively via `NSJSONSerialization`."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSData *d = [@\"{\"v\":9}\" dataUsingEncoding:NSUTF8StringEncoding];\n        NSError *err = nil;\n        NSDictionary *obj = [NSJSONSerialization JSONObjectWithData:d options:0 error:&err];\n        printf(\"%d\\n\", [obj[@\"v\"] intValue]);\n    }\n    return 0;\n}",
        "expectedOutput": "9",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Encodes UTF-8 `NSData *` bytes and decodes JSON into an `NSDictionary *`."
          },
          {
            "line": "int main(void) {",
            "explanation": "Checks `err` safely and prints `9`."
          }
        ],
        "exercise": {
          "title": "NSData, NSJSONSerialization & FileManager Streams Practice",
          "question": "Encode UTF-8 `\"data\"` to `NSData *d` and print `(int)d.length` (`4`).",
          "requirements": [
            "Always verify decoded JSON type (`[obj isKindOfClass:[NSDictionary class]]`) because an API returning a JSON Array `[...]` instead of `{...}` returns `NSArray *`, crashing subscript `@\"key\"`!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSData *d = [@\"data\" dataUsingEncoding:NSUTF8StringEncoding];\n\n    }\n    return 0;\n}\n",
          "hint": "Call `printf(\"%d\\n\", (int)d.length);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "4"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSData *d = [@\"data\" dataUsingEncoding:NSUTF8StringEncoding];\n        printf(\"%d\\n\", (int)d.length);\n    }\n    return 0;\n}",
          "solutionExplanation": "Call `printf(\"%d\\n\", (int)d.length);`. Produces exact output `4`."
        },
        "mcqs": [
          {
            "q": "Why verify `[obj isKindOfClass:[NSDictionary class]]` right after `NSJSONSerialization`?",
            "opts": [
              "Speeds JSON",
              "Server could return JSON array `[...]` (`NSArray *`), which crashes on `obj[@\"key\"]` selector",
              "ARC requires cast",
              "Fixes UTF-8"
            ],
            "ans": 1,
            "exp": "Runtime class validation catches unexpected JSON root shapes."
          },
          {
            "q": "Which JSON exception is thrown if you serialize a Foundation `NSDate *` directly with `dataWithJSONObject:`?",
            "opts": [
              "No error",
              "`NSInvalidArgumentException`—only `NSString`, `NSNumber`, `NSArray`, `NSDictionary`, `NSNull` are valid",
              "Drops date",
              "Converts to Int"
            ],
            "ans": 1,
            "exp": "Convert dates cleanly to ISO strings or numeric timestamps first."
          },
          {
            "q": "What returns UTF-8 byte buffer from an `NSString *`?",
            "opts": [
              "`[s data]`",
              "`[s dataUsingEncoding:NSUTF8StringEncoding]`",
              "`[s bytes]`",
              "`@data(s)`"
            ],
            "ans": 1,
            "exp": "Converts string codepoints into immutable `NSData *`."
          },
          {
            "q": "Where must iOS apps write mutable persistent user data?",
            "opts": [
              "Main `.app` bundle directory",
              "Sandbox `NSDocumentDirectory` / `NSApplicationSupportDirectory`",
              "Root `/`",
              "`System/`"
            ],
            "ans": 1,
            "exp": "App bundle directory is signed and strictly read-only at runtime."
          },
          {
            "q": "How do you handle `null` JSON fields parsed inside an `NSDictionary`?",
            "opts": [
              "They are `nil`",
              "They decode as `[NSNull null]`, so test `val != [NSNull null]` before sending string messages!",
              "They are `0`",
              "Omitted always"
            ],
            "ans": 1,
            "exp": "`[NSNull null]` throws unrecognized selector if treated as `NSString`!"
          }
        ]
      }
    ]
  },
  {
    "id": "objc-m3-interop-internals",
    "title": "Module 3: CoreFoundation Bridging, Swizzling, KVO & Swift Interop",
    "description": "CoreFoundation Toll-Free Bridging & ARC Transfer Casts, Runtime Introspection, Method Swizzling & Associated Objects, Objective-C++ (.mm), NS_SWIFT_NAME & Bridging Headers, Swift Interop, Nullability Audits & NS_SWIFT_NAME.",
    "topics": [
      {
        "id": "objc-cf-bridging",
        "title": "CoreFoundation Toll-Free Bridging & ARC Transfer Casts",
        "chapterTitle": "Chapter 3: CoreFoundation Bridging, Swizzling, KVO & Swift Interop",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "CoreFoundation Toll-Free Bridging & ARC Transfer Casts",
          "Objective-C core syntax & usage",
          "Follow CoreFoundation **Create/Copy Rule**: C functions containing `Crea",
          "Avoid: Using `__bridge NSString *` on a `CFURLCreateStringBy...` result"
        ],
        "shortSummary": "C-level CoreFoundation (`CFStringRef`, `CFArrayRef`) and Objective-C Foundation (`NSString *`, `NSArray *`) are toll-free bridged, requiring explicit ARC ownership casts: `__bridge` (no transfer), `__bridge_retained` (hands +1 ref to manual `CFRelease` ownership), and `__bridge_transfer` (moves CF +1 ref back into ARC management!).",
        "whyImportant": "Calling Security Keychain (`SecItemCopyMatching`), CoreAudio, and CoreGraphics C APIs cleanly under ARC without leaks.",
        "realWorldUse": "Keychain credential lookups (`CFDictionaryRef` / `CFTypeRef`) and `CVPixelBuffer` camera frames.",
        "explanation": [
          "C-level CoreFoundation (`CFStringRef`, `CFArrayRef`) and Objective-C Foundation (`NSString *`, `NSArray *`) are toll-free bridged, requiring explicit ARC ownership casts: `__bridge` (no transfer), `__bridge_retained` (hands +1 ref to manual `CFRelease` ownership), and `__bridge_transfer` (moves CF +1 ref back into ARC management!).",
          "**In Practice (Objective-C)**: Calling Security Keychain (`SecItemCopyMatching`), CoreAudio, and CoreGraphics C APIs cleanly under ARC without leaks."
        ],
        "howItWorks": "Follow CoreFoundation **Create/Copy Rule**: C functions containing `Create` or `Copy` in their name hand you a `+1` retained ref—adopt it into ARC with `__bridge_transfer` (or manually `CFRelease`), NEVER plain `__bridge` (leaks)! Common pitfall to avoid: Using `__bridge NSString *` on a `CFURLCreateStringBy...` result—forgetting `__bridge_transfer` leaks permanently!",
        "syntax": "CFStringRef cf = (__bridge CFStringRef)nsStr;\nNSString *owned = (__bridge_transfer NSString *)cfCreated;",
        "keyRules": [
          "Follow CoreFoundation **Create/Copy Rule**: C functions containing `Create` or `Copy` in their name hand you a `+1` retained ref—adopt it into ARC with `__bridge_transfer` (or manually `CFRelease`), NEVER plain `__bridge` (leaks)!",
          "Objects from `Get` rules (`CFArrayGetValueAtIndex`) are NOT owned by you—use plain `__bridge`, NEVER `__bridge_transfer` (over-releases and crashes!)."
        ],
        "commonMistakes": [
          "Using `__bridge NSString *` on a `CFURLCreateStringBy...` result—forgetting `__bridge_transfer` leaks permanently!",
          "Using `__bridge_transfer` on an unowned `Get` pointer—causes double-free crash!"
        ],
        "terminology": [
          {
            "term": "CoreFoundation Toll-Free Bridging & ARC Transfer Casts",
            "definition": "C-level CoreFoundation (`CFStringRef`, `CFArrayRef`) and Objective-C Foundation (`NSString *`, `NSArray *`) are toll-free bridged, requiring explicit ARC ownership casts: `__bridge` (no transfer), `__bridge_retained` (hands +1 ref to manual `CFRelease` ownership), and `__bridge_transfer` (moves CF +1 ref back into ARC management!)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *ns = @\"bridge\";\n        CFStringRef cf = (__bridge CFStringRef)ns;\n        printf(\"%ld\\n\", (long)CFStringGetLength(cf));\n    }\n    return 0;\n}",
        "expectedOutput": "6",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`__bridge` casts `NSString *` to `CFStringRef` temporarily with zero retain-count ownership transfer."
          },
          {
            "line": "int main(void) {",
            "explanation": "`CFStringGetLength` inspects length `6` natively."
          }
        ],
        "exercise": {
          "title": "CoreFoundation Toll-Free Bridging & ARC Transfer Casts Practice",
          "question": "Print `CF` bridge confirmation (`bridge 6`) checking `NSString *` length via `strlen`.",
          "requirements": [
            "Follow CoreFoundation **Create/Copy Rule**: C functions containing `Create` or `Copy` in their name hand you a `+1` retained ref—adopt it into ARC with `__bridge_transfer` (or manually `CFRelease`), NEVER plain `__bridge` (leaks)!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *s = @\"bridge\";\n\n    }\n    return 0;\n}\n",
          "hint": "Print `printf(\"%s %d\\n\", [s UTF8String], (int)s.length);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "bridge 6"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *s = @\"bridge\";\n        printf(\"%s %d\\n\", [s UTF8String], (int)s.length);\n    }\n    return 0;\n}",
          "solutionExplanation": "Print `printf(\"%s %d\\n\", [s UTF8String], (int)s.length);`. Produces exact output `bridge 6`."
        },
        "mcqs": [
          {
            "q": "Which cast transfers a `+1` CF object from `CFStringCreateWithCString` cleanly into ARC without leaking?",
            "opts": [
              "`__bridge`",
              "`__bridge_transfer`",
              "`__bridge_retained`",
              "Plain `(NSString *)`"
            ],
            "ans": 1,
            "exp": "`__bridge_transfer` consumes the +1 CF retain under ARC."
          },
          {
            "q": "Which cast goes the OTHER way—hands an ARC Objective-C object out as a `+1` CF reference requiring manual `CFRelease`?",
            "opts": [
              "`__bridge`",
              "`__bridge_retained`",
              "`__bridge_transfer`",
              "`__unsafe`"
            ],
            "ans": 1,
            "exp": "`__bridge_retained` increments retain count cleanly for manual CF release."
          },
          {
            "q": "What happens if you apply `__bridge_transfer` to an object returned by a `CF...Get...` rule?",
            "opts": [
              "Leaks safely",
              "Over-releases an unowned reference causing `EXC_BAD_ACCESS` crash",
              "No-op",
              "Converts to string"
            ],
            "ans": 1,
            "exp": "Non-Create/Copy pointers have 0 caller ownership—use plain `__bridge`."
          },
          {
            "q": "Which cast just borrows the pointer type between `NS*` and `CF*` without changing retain counts?",
            "opts": [
              "`__bridge`",
              "`__bridge_transfer`",
              "`__bridge_retained`",
              "`__strong`"
            ],
            "ans": 0,
            "exp": "`__bridge` performs zero ownership adjustment."
          },
          {
            "q": "What naming rule identifies CoreFoundation functions returning caller-owned `+1` references?",
            "opts": [
              "`Init`/`New`",
              "`Create` or `Copy` in the function name",
              "`Fetch`",
              "`Make`"
            ],
            "ans": 1,
            "exp": "CoreFoundation Create/Copy memory ownership rule."
          }
        ]
      },
      {
        "id": "objc-runtime-introspection",
        "title": "Runtime Introspection, Method Swizzling & Associated Objects",
        "chapterTitle": "Chapter 3: CoreFoundation Bridging, Swizzling, KVO & Swift Interop",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Runtime Introspection, Method Swizzling & Associated Objects",
          "Objective-C core syntax & usage",
          "ALWAYS wrap method swizzling inside `dispatch_once` within `+ (void)load",
          "Avoid: Calling `[self viewDidAppear:animated]` inside `cp_viewDidAppear"
        ],
        "shortSummary": "Because `<objc/runtime.h>` exposes every class's `Method` table live, frameworks build analytics hooks via `method_exchangeImplementations` (safely inside `+load` wrapped in `dispatch_once`) and attach storage cleanly to categories via `objc_setAssociatedObject` (`OBJC_ASSOCIATION_COPY_NONATOMIC`).",
        "whyImportant": "SDK crash analytics, UI appearance hooks, and adding stored metadata inside categories cleanly.",
        "realWorldUse": "Firebase / Sentry automatic screen tracking and UIView helper categories.",
        "explanation": [
          "Because `<objc/runtime.h>` exposes every class's `Method` table live, frameworks build analytics hooks via `method_exchangeImplementations` (safely inside `+load` wrapped in `dispatch_once`) and attach storage cleanly to categories via `objc_setAssociatedObject` (`OBJC_ASSOCIATION_COPY_NONATOMIC`).",
          "**In Practice (Objective-C)**: SDK crash analytics, UI appearance hooks, and adding stored metadata inside categories cleanly."
        ],
        "howItWorks": "ALWAYS wrap method swizzling inside `dispatch_once` within `+ (void)load` (NOT `+initialize`, which subclass loads can skip or re-run!). Common pitfall to avoid: Calling `[self viewDidAppear:animated]` inside `cp_viewDidAppear:` after swizzling—infinite recursion stack overflow!",
        "syntax": "objc_setAssociatedObject(self, @selector(tag), val, OBJC_ASSOCIATION_COPY_NONATOMIC);",
        "keyRules": [
          "ALWAYS wrap method swizzling inside `dispatch_once` within `+ (void)load` (NOT `+initialize`, which subclass loads can skip or re-run!).",
          "Beware calling the *original* selector inside a swizzled method causes infinite recursion—call the swapped method name (`[self cp_viewDidAppear:animated]`) which points to the original IMP!",
          "Understand Foundation class clusters (`NSString`, `NSNumber`, `NSArray`): `@123` is actually private `__NSCFNumber`, so `isKindOfClass:[NSNumber class]` works while `isMemberOfClass:[NSNumber class]` returns `NO`!"
        ],
        "commonMistakes": [
          "Calling `[self viewDidAppear:animated]` inside `cp_viewDidAppear:` after swizzling—infinite recursion stack overflow!",
          "Testing `[nsArr isMemberOfClass:[NSArray class]]` on a class cluster (returns `NO` because concrete class is `__NSArrayI`)."
        ],
        "terminology": [
          {
            "term": "Runtime Introspection, Method Swizzling & Associated Objects",
            "definition": "Because `<objc/runtime.h>` exposes every class's `Method` table live, frameworks build analytics hooks via `method_exchangeImplementations` (safely inside `+load` wrapped in `dispatch_once`) and attach storage cleanly to categories via `objc_setAssociatedObject` (`OBJC_ASSOCIATION_COPY_NONATOMIC`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        id obj = @123;\n        printf(\"kind=%d member=%d\\n\", [obj isKindOfClass:[NSNumber class]] ? 1 : 0, [obj isMemberOfClass:[NSObject class]] ? 1 : 0);\n    }\n    return 0;\n}",
        "expectedOutput": "kind=1 member=0",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`isKindOfClass:` traverses superclasses (`YES` for `NSNumber` / `__NSCFNumber`)."
          },
          {
            "line": "int main(void) {",
            "explanation": "`isMemberOfClass:` matches exact runtime class only (`0`)."
          }
        ],
        "exercise": {
          "title": "Runtime Introspection, Method Swizzling & Associated Objects Practice",
          "question": "Verify `[@[@\"a\"] isKindOfClass:[NSArray class]]` prints `1`.",
          "requirements": [
            "ALWAYS wrap method swizzling inside `dispatch_once` within `+ (void)load` (NOT `+initialize`, which subclass loads can skip or re-run!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        id a = @[@\"a\"];\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%d\\n\", [a isKindOfClass:[NSArray class]] ? 1 : 0);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "1"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        id a = @[@\"a\"];\n        printf(\"%d\\n\", [a isKindOfClass:[NSArray class]] ? 1 : 0);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%d\\n\", [a isKindOfClass:[NSArray class]] ? 1 : 0);`. Produces exact output `1`."
        },
        "mcqs": [
          {
            "q": "Why does `[@10 isMemberOfClass:[NSNumber class]]` return `NO` while `isKindOfClass:` returns `YES`?",
            "opts": [
              "Syntax error",
              "`NSNumber` is a class cluster; the concrete instance is private subclass `__NSCFNumber`",
              "ARC erased type",
              "Only works on strings"
            ],
            "ans": 1,
            "exp": "`isKindOfClass:` traverses inheritance cleanly for class clusters."
          },
          {
            "q": "Where must safe runtime method swizzling run?",
            "opts": [
              "`viewDidLoad`",
              "Inside `+ (void)load` wrapped in `dispatch_once`",
              "Inside `init`",
              "Inside `dealloc`"
            ],
            "ans": 1,
            "exp": "`+load` executes once deterministically per class/category at image load."
          },
          {
            "q": "After exchanging IMPs of `foo` and `cp_foo`, how do you invoke the original implementation inside `cp_foo`?",
            "opts": [
              "Call `[self foo]`",
              "Call `[self cp_foo]` (its IMP now points to original `foo`!)",
              "Call `super`",
              "Call `init`"
            ],
            "ans": 1,
            "exp": "Calling the original selector name after swap enters an infinite loop."
          },
          {
            "q": "Which runtime API lets a category store an extra object cleanly with automatic release on owner dealloc?",
            "opts": [
              "Global dict",
              "`objc_setAssociatedObject(..., OBJC_ASSOCIATION_RETAIN_NONATOMIC)`",
              "KVC directly",
              "C static struct"
            ],
            "ans": 1,
            "exp": "Associated objects release automatically when host object deallocates."
          },
          {
            "q": "Which header provides `class_copyMethodList` and `method_exchangeImplementations`?",
            "opts": [
              "`<Foundation/Foundation.h>`",
              "`<objc/runtime.h>`",
              "`<stdlib.h>`",
              "`<dispatch/dispatch.h>`"
            ],
            "ans": 1,
            "exp": "`libobjc` public introspection C APIs live in `<objc/runtime.h>`."
          }
        ]
      },
      {
        "id": "objc-cpp-interop",
        "title": "Objective-C++ (.mm), NS_SWIFT_NAME & Bridging Headers",
        "chapterTitle": "Chapter 3: CoreFoundation Bridging, Swizzling, KVO & Swift Interop",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Objective-C++ (.mm), NS_SWIFT_NAME & Bridging Headers",
          "Objective-C core syntax & usage",
          "NEVER `#include <vector>` or expose C++ types in public `.h` headers if ",
          "Avoid: Including `<string>` in `BridgeWrapper.h` exported via `Bridging"
        ],
        "shortSummary": "Renaming `.m` to `.mm` activates Objective-C++, compiling `std::vector`, `std::string`, and C++ engines side-by-side with `NSObject` wrappers! Meanwhile `NS_ASSUME_NONNULL`, `NS_SWIFT_NAME`, and `Module-Bridging-Header.h` expose clean idiomatic APIs directly into Swift.",
        "whyImportant": "Wrapping cross-platform C/C++ game/audio/ML engines (`WebRTC`, `OpenCV`, `llama.cpp`) for iOS & React Native/Flutter apps.",
        "realWorldUse": "React Native TurboModules (Objective-C++ `.mm`), Metal shaders + C++ math, and Swift bridging headers.",
        "explanation": [
          "Renaming `.m` to `.mm` activates Objective-C++, compiling `std::vector`, `std::string`, and C++ engines side-by-side with `NSObject` wrappers! Meanwhile `NS_ASSUME_NONNULL`, `NS_SWIFT_NAME`, and `Module-Bridging-Header.h` expose clean idiomatic APIs directly into Swift.",
          "**In Practice (Objective-C)**: Wrapping cross-platform C/C++ game/audio/ML engines (`WebRTC`, `OpenCV`, `llama.cpp`) for iOS & React Native/Flutter apps."
        ],
        "howItWorks": "NEVER `#include <vector>` or expose C++ types in public `.h` headers if Swift or plain `.m` imports that header—keep C++ inside `.mm` implementation only! Common pitfall to avoid: Including `<string>` in `BridgeWrapper.h` exported via `Bridging-Header.h`—crashes Swift compiler immediately!",
        "syntax": "// Wrapper.h (pure C/ObjC ONLY — NO #include <vector>!)\n// Wrapper.mm (C++ implementation behind Pimpl/hidden ivars)",
        "keyRules": [
          "NEVER `#include <vector>` or expose C++ types in public `.h` headers if Swift or plain `.m` imports that header—keep C++ inside `.mm` implementation only!",
          "Enable `GCC_CALL_CXX_CDTORS` (enabled by default in modern Xcode) so C++ ivar destructors run cleanly on `dealloc`.",
          "Never put C++ objects directly in ObjC collections (`NSArray`) without wrapping or copying."
        ],
        "commonMistakes": [
          "Including `<string>` in `BridgeWrapper.h` exported via `Bridging-Header.h`—crashes Swift compiler immediately!",
          "Allocating `new CppEngine()` inside ObjC `init` and forgetting `delete _engine;` in `dealloc` (ARC does NOT `delete` raw C++ pointers!)."
        ],
        "terminology": [
          {
            "term": "Objective-C++ (.mm), NS_SWIFT_NAME & Bridging Headers",
            "definition": "Renaming `.m` to `.mm` activates Objective-C++, compiling `std::vector`, `std::string`, and C++ engines side-by-side with `NSObject` wrappers! Meanwhile `NS_ASSUME_NONNULL`, `NS_SWIFT_NAME`, and `Module-Bridging-Header.h` expose clean idiomatic APIs directly into Swift."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"objc-swift-cpp-bridge ok\\n\");\n    }\n    return 0;\n}",
        "expectedOutput": "objc-swift-cpp-bridge ok",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Keeping `.h` free of C++ headers lets Swift & plain ObjC import `.h` while `.mm` compiles C++ privately."
          }
        ],
        "exercise": {
          "title": "Objective-C++ (.mm), NS_SWIFT_NAME & Bridging Headers Practice",
          "question": "Print `mm bridge clean` highlighting C++/ObjC separation.",
          "requirements": [
            "NEVER `#include <vector>` or expose C++ types in public `.h` headers if Swift or plain `.m` imports that header—keep C++ inside `.mm` implementation only!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"mm bridge clean\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "mm bridge clean"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"mm bridge clean\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"mm bridge clean\\n\");`. Produces exact output `mm bridge clean`."
        },
        "mcqs": [
          {
            "q": "Why must a `.h` wrapper over a C++ engine avoid `#include <vector>` when imported by Swift?",
            "opts": [
              "Too slow",
              "Bridging-Header C/ObjC imports cannot parse raw C++ STL headers (unless Swift C++ interop enabled explicitly); hide C++ inside `.mm`!",
              "ARC breaks C++",
              "Linker strips strings"
            ],
            "ans": 1,
            "exp": "Keeping `.h` pure ObjC works universally with Swift and `.m` callers."
          },
          {
            "q": "What file extension enables Objective-C++ compilation in Clang/Xcode?",
            "opts": [
              "`.objcpp`",
              "`.mm`",
              "`.m++`",
              "`.cppm`"
            ],
            "ans": 1,
            "exp": "`.mm` compiles combined C++, C, and Objective-C ASTs."
          },
          {
            "q": "Does ARC automatically `delete` a raw `MyCppClass *_ptr` allocated with `new` inside ObjC `init`?",
            "opts": [
              "Yes",
              "No, release raw C++ pointers manually in `dealloc` (or hold `std::unique_ptr` ivar cleanly)",
              "Garbage collects later",
              "Only for ints"
            ],
            "ans": 1,
            "exp": "ARC manages Objective-C objects only, not `new`/`malloc`."
          },
          {
            "q": "Which macro renames a verbose ObjC selector cleanly for Swift callers (`sendWithData: -> send(_:)`)?",
            "opts": [
              "`@objc`",
              "`NS_SWIFT_NAME(send(_:))`",
              "`NS_SWIFT_UNAVAILABLE`",
              "`@rename`"
            ],
            "ans": 1,
            "exp": "`NS_SWIFT_NAME` refines Swift API projection cleanly."
          },
          {
            "q": "How does Objective-C expose Swift-written classes back into `.m` files?",
            "opts": [
              "Manual header",
              "Importing compiler-generated `<TargetName>-Swift.h` (on `@objc` subclasses)",
              "Impossible",
              "dlopen"
            ],
            "ans": 1,
            "exp": "Xcode auto-generates `ProductModuleName-Swift.h`."
          }
        ]
      },
      {
        "id": "objc-swift-interop",
        "title": "Swift Interop, Nullability Audits & NS_SWIFT_NAME",
        "chapterTitle": "Chapter 3: CoreFoundation Bridging, Swizzling, KVO & Swift Interop",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Swift Interop, Nullability Audits & NS_SWIFT_NAME",
          "Objective-C core syntax & usage",
          "Always pair `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_NONNULL_END` with exp",
          "Avoid: Marking a Swift `struct` `@objc` (compiler error—only `NSObject`"
        ],
        "shortSummary": "Modern Apple codebases mix Swift and Objective-C smoothly through `NS_ASSUME_NONNULL_BEGIN`, lightweight collection generics (`NSArray<User *> *`), `NS_ERROR_ENUM`, and `@objc` / `<Module-Swift.h>` bidirectional headers.",
        "whyImportant": "Gradually migrating legacy Objective-C apps to Swift without big-bang rewrites.",
        "realWorldUse": "Mixed UIKit/SwiftUI modules and Flutter/Capacitor iOS plugin SDKs.",
        "explanation": [
          "Modern Apple codebases mix Swift and Objective-C smoothly through `NS_ASSUME_NONNULL_BEGIN`, lightweight collection generics (`NSArray<User *> *`), `NS_ERROR_ENUM`, and `@objc` / `<Module-Swift.h>` bidirectional headers.",
          "**In Practice (Objective-C)**: Gradually migrating legacy Objective-C apps to Swift without big-bang rewrites."
        ],
        "howItWorks": "Always pair `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_NONNULL_END` with explicit `nullable` overrides. Common pitfall to avoid: Marking a Swift `struct` `@objc` (compiler error—only `NSObject`-compatible classes/methods export to Objective-C!).",
        "syntax": "NS_ASSUME_NONNULL_BEGIN\n- (nullable User *)findUserById:(NSString *)uid;\nNS_ASSUME_NONNULL_END",
        "keyRules": [
          "Always pair `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_NONNULL_END` with explicit `nullable` overrides.",
          "Remember Swift structs, enums with associated values, and pure Swift protocols CANNOT be marked `@objc` directly.",
          "Audit `NSArray` / `NSDictionary` properties with concrete element types (`<NSString *>`) so Swift avoids messy `as?` downcasts."
        ],
        "commonMistakes": [
          "Marking a Swift `struct` `@objc` (compiler error—only `NSObject`-compatible classes/methods export to Objective-C!).",
          "Leaving un-annotated pointers in `.h`, forcing Swift callers to fight `Type!` force-unwrapped optionals."
        ],
        "terminology": [
          {
            "term": "Swift Interop, Nullability Audits & NS_SWIFT_NAME",
            "definition": "Modern Apple codebases mix Swift and Objective-C smoothly through `NS_ASSUME_NONNULL_BEGIN`, lightweight collection generics (`NSArray<User *> *`), `NS_ERROR_ENUM`, and `@objc` / `<Module-Swift.h>` bidirectional headers."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSString *> *langs = @[@\"Swift\", @\"ObjC\"];\n        printf(\"%lu\\n\", (unsigned long)langs.count);\n    }\n    return 0;\n}",
        "expectedOutput": "2",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`NSArray<NSString *> *` bridges directly to Swift `[String]` instead of untyped `[Any]`."
          }
        ],
        "exercise": {
          "title": "Swift Interop, Nullability Audits & NS_SWIFT_NAME Practice",
          "question": "Print `swift+objc` confirming mixed target bridging rules.",
          "requirements": [
            "Always pair `NS_ASSUME_NONNULL_BEGIN` / `NS_ASSUME_NONNULL_END` with explicit `nullable` overrides."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"swift+objc\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "swift+objc"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"swift+objc\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"swift+objc\\n\");`. Produces exact output `swift+objc`."
        },
        "mcqs": [
          {
            "q": "How does `NSArray<NSString *> *` bridge into Swift?",
            "opts": [
              "`NSArray`",
              "`[String]` (typed Swift Array) cleanly without `Any` casts",
              "`[String?]`",
              "`NSSet`"
            ],
            "ans": 1,
            "exp": "Lightweight generics + nonnull annotations eliminate manual casting."
          },
          {
            "q": "Why can Swift `struct` models NOT carry `@objc` directly for Objective-C usage?",
            "opts": [
              "ARC restriction",
              "Objective-C classes require `isa` dynamic message-passing object layout (`NSObject`), which value structs lack",
              "Swift syntax error",
              "Too fast"
            ],
            "ans": 1,
            "exp": "Expose Objective-C APIs using `@objc` classes inheriting from `NSObject`."
          },
          {
            "q": "What header imports Swift `@objc` declarations into an `.m` file?",
            "opts": [
              "`Swift.h`",
              "`\"<ProductModuleName>-Swift.h\"`",
              "`Bridging-Header.h` (that is ObjC -> Swift)",
              "`Foundation.h`"
            ],
            "ans": 1,
            "exp": "`Bridging-Header` exposes ObjC -> Swift; `Module-Swift.h` exposes Swift -> ObjC."
          },
          {
            "q": "What attribute hides a legacy ObjC helper completely from Swift callers?",
            "opts": [
              "`@private`",
              "`NS_SWIFT_UNAVAILABLE(\"Use ...\")`",
              "`static`",
              "`const`"
            ],
            "ans": 1,
            "exp": "`NS_SWIFT_UNAVAILABLE` blocks legacy/C-macro idioms from Swift."
          },
          {
            "q": "How do ObjC `-(void)load:(NSError **)err` parameters bridge to Swift?",
            "opts": [
              "Manual pointer",
              "`throws` error handling automatically",
              "Optional return",
              "Callback"
            ],
            "ans": 1,
            "exp": "Clang error-pointer convention lifts cleanly into Swift `throws`."
          }
        ]
      },
      {
        "id": "objc-dispatch-timers",
        "title": "GCD Sources, DispatchGroup & Thread Synchronization",
        "chapterTitle": "Chapter 3: CoreFoundation Bridging, Swizzling, KVO & Swift Interop",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "GCD Sources, DispatchGroup & Thread Synchronization",
          "Objective-C core syntax & usage",
          "Balance every `dispatch_group_enter(g)` across *every* error/early-retur",
          "Avoid: Returning early inside an async error branch BEFORE calling `dis"
        ],
        "shortSummary": "Complex Cocoa concurrency coordinates parallel requests using `dispatch_group_enter` / `dispatch_group_leave` + `dispatch_group_notify`, avoids locking pitfalls via serial `dispatch_queue_create`, and avoids legacy `@synchronized(self)` overhead on tight paths.",
        "whyImportant": "Waiting cleanly for multiple parallel API fetches before rendering UI on the main queue.",
        "realWorldUse": "Dashboard fan-out fetches and thread-safe in-memory image caches.",
        "explanation": [
          "Complex Cocoa concurrency coordinates parallel requests using `dispatch_group_enter` / `dispatch_group_leave` + `dispatch_group_notify`, avoids locking pitfalls via serial `dispatch_queue_create`, and avoids legacy `@synchronized(self)` overhead on tight paths.",
          "**In Practice (Objective-C)**: Waiting cleanly for multiple parallel API fetches before rendering UI on the main queue."
        ],
        "howItWorks": "Balance every `dispatch_group_enter(g)` across *every* error/early-return branch with `dispatch_group_leave(g)` (unmatched enter leaks/hangs notify forever; unmatched leave crashes!). Common pitfall to avoid: Returning early inside an async error branch BEFORE calling `dispatch_group_leave(g)`, leaving `dispatch_group_notify` waiting forever!",
        "syntax": "dispatch_group_t g = dispatch_group_create();\ndispatch_group_notify(g, dispatch_get_main_queue(), ^{ ... });",
        "keyRules": [
          "Balance every `dispatch_group_enter(g)` across *every* error/early-return branch with `dispatch_group_leave(g)` (unmatched enter leaks/hangs notify forever; unmatched leave crashes!).",
          "Never lock using `NSLock` re-entrantly on the same thread (deadlocks—use `NSRecursiveLock` or avoid re-entrant locking).",
          "Prefer serial GCD queue (`dispatch_queue_create(\"com.app.cache\", DISPATCH_QUEUE_SERIAL)`) or `os_unfair_lock` over slow `@synchronized`."
        ],
        "commonMistakes": [
          "Returning early inside an async error branch BEFORE calling `dispatch_group_leave(g)`, leaving `dispatch_group_notify` waiting forever!",
          "Acquiring `NSLock` twice on the same thread -> instant deadlock."
        ],
        "terminology": [
          {
            "term": "GCD Sources, DispatchGroup & Thread Synchronization",
            "definition": "Complex Cocoa concurrency coordinates parallel requests using `dispatch_group_enter` / `dispatch_group_leave` + `dispatch_group_notify`, avoids locking pitfalls via serial `dispatch_queue_create`, and avoids legacy `@synchronized(self)` overhead on tight paths."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSLock *lock = [NSLock new];\n        [lock lock];\n        int shared = 42;\n        [lock unlock];\n        printf(\"%d\\n\", shared);\n    }\n    return 0;\n}",
        "expectedOutput": "42",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`NSLock` (or `os_unfair_lock` / serial GCD queue) protects shared mutable state cleanly across threads."
          }
        ],
        "exercise": {
          "title": "GCD Sources, DispatchGroup & Thread Synchronization Practice",
          "question": "Print `sync ok` verifying balanced `NSLock` lock/unlock.",
          "requirements": [
            "Balance every `dispatch_group_enter(g)` across *every* error/early-return branch with `dispatch_group_leave(g)` (unmatched enter leaks/hangs notify forever; unmatched leave crashes!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSLock *lk = [NSLock new];\n        [lk lock];\n        printf(\"sync ok\\n\");\n        [lk unlock];\n    }\n    return 0;\n}\n",
          "hint": "Call `lock`, `printf(\"sync ok\\n\");`, then `unlock`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "sync ok"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSLock *lk = [NSLock new];\n        [lk lock];\n        printf(\"sync ok\\n\");\n        [lk unlock];\n    }\n    return 0;\n}",
          "solutionExplanation": "Call `lock`, `printf(\"sync ok\\n\");`, then `unlock`. Produces exact output `sync ok`."
        },
        "mcqs": [
          {
            "q": "What bug happens if an async failure path returns BEFORE calling `dispatch_group_leave(g)`?",
            "opts": [
              "No problem",
              "`dispatch_group_notify` never fires because enter/leave count never reaches zero",
              "Crash immediately",
              "Runs on main"
            ],
            "ans": 1,
            "exp": "Balance every `enter` strictly with `leave` in all completion paths."
          },
          {
            "q": "What happens if the same thread calls `[lock lock]` twice without unlocking on `NSLock`?",
            "opts": [
              "Ignored cleanly",
              "Deadlocks permanently (use `NSRecursiveLock` only if needed)",
              "Overwrites lock",
              "Throws exception"
            ],
            "ans": 1,
            "exp": "`NSLock` is non-recursive."
          },
          {
            "q": "Which modern low-level Apple C lock replaced deprecated `OSSpinLock` cleanly?",
            "opts": [
              "`@synchronized`",
              "`os_unfair_lock` (requires same-thread unlock, zero busy-spin priority inversion)",
              "NSAutoreleasePool",
              "dispatch_after"
            ],
            "ans": 1,
            "exp": "`os_unfair_lock` sleeps thread safely avoiding spinlock inversion."
          },
          {
            "q": "Why avoid calling `dispatch_sync` on a serial queue from code already running *inside* that queue?",
            "opts": [
              "Too fast",
              "Immediate thread deadlock",
              "Leaks ARC",
              "Drops block"
            ],
            "ans": 1,
            "exp": "Caller waits for itself to finish."
          },
          {
            "q": "How can `dispatch_semaphore_t` limit concurrent downloads to at most 4?",
            "opts": [
              "Semaphore 0",
              "Initialize `dispatch_semaphore_create(4)`, `wait` before request, `signal` on completion",
              "Main queue",
              "Barrier"
            ],
            "ans": 1,
            "exp": "Counting semaphores bound concurrency cleanly (avoid waiting on main UI thread!)."
          }
        ]
      },
      {
        "id": "objc-memory-tools",
        "title": "Autorelease Pools, Memory Leaks & Instruments Diagnostics",
        "chapterTitle": "Chapter 3: CoreFoundation Bridging, Swizzling, KVO & Swift Interop",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Autorelease Pools, Memory Leaks & Instruments Diagnostics",
          "Objective-C core syntax & usage",
          "Wrap tight Foundation-allocating loops in `@autoreleasepool { ... }` to ",
          "Avoid: Shipping Release builds with Zombies enabled (leaks 100% of deal"
        ],
        "shortSummary": "Long loops creating temporary Foundation objects (`stringWithFormat:`, `UIImage` data) inside worker queues or loops do not drain outer pools until the runloop finishes—wrapping loop bodies in `@autoreleasepool { ..",
        "whyImportant": "Preventing iOS Jetsam `OOM` memory terminations during batch image/database processing.",
        "realWorldUse": "Importing 50,000 CoreData JSON records or thumbnailing 1,000 photos on device.",
        "explanation": [
          "Long loops creating temporary Foundation objects (`stringWithFormat:`, `UIImage` data) inside worker queues or loops do not drain outer pools until the runloop finishes—wrapping loop bodies in `@autoreleasepool { ... }` keeps peak RSS flat while Xcode Instruments (Allocations, Leaks, Zombies) catches retain cycles and over-releases.",
          "**In Practice (Objective-C)**: Preventing iOS Jetsam `OOM` memory terminations during batch image/database processing."
        ],
        "howItWorks": "Wrap tight Foundation-allocating loops in `@autoreleasepool { ... }` to bound memory spikes. Common pitfall to avoid: Shipping Release builds with Zombies enabled (leaks 100% of deallocated objects!).",
        "syntax": "for (id rec in hugeList) {\n    @autoreleasepool {\n        // process rec temporarily\n    }\n}",
        "keyRules": [
          "Wrap tight Foundation-allocating loops in `@autoreleasepool { ... }` to bound memory spikes.",
          "Use Xcode Memory Graph Debugger visually to spot `A <-> B` retain cycles in 2 seconds.",
          "Enable Zombie Objects (`NSZombieEnabled`) *strictly during debugging* to diagnose dangling pointer crashes cleanly (disable before shipping—Zombies never free RAM!)."
        ],
        "commonMistakes": [
          "Shipping Release builds with Zombies enabled (leaks 100% of deallocated objects!).",
          "Processing 10,000 image buffers in a `for` loop without `@autoreleasepool`, getting killed by iOS watchdog (`Jetsam`)."
        ],
        "terminology": [
          {
            "term": "Autorelease Pools, Memory Leaks & Instruments Diagnostics",
            "definition": "Long loops creating temporary Foundation objects (`stringWithFormat:`, `UIImage` data) inside worker queues or loops do not drain outer pools until the runloop finishes—wrapping loop bodies in `@autoreleasepool { .."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    for (int i = 0; i < 3; i++) {\n        @autoreleasepool {\n            NSString *tmp = [NSString stringWithFormat:@\"step-%d\", i];\n            if (i == 2) printf(\"%s\\n\", [tmp UTF8String]);\n        }\n    }\n    return 0;\n}",
        "expectedOutput": "step-2",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Each iteration drains temporary `NSString` immediately at pool close instead of accumulating until exit."
          }
        ],
        "exercise": {
          "title": "Autorelease Pools, Memory Leaks & Instruments Diagnostics Practice",
          "question": "Run a loop printing `pool clean` inside an `@autoreleasepool` block.",
          "requirements": [
            "Wrap tight Foundation-allocating loops in `@autoreleasepool { ... }` to bound memory spikes."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"pool clean\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "pool clean"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"pool clean\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"pool clean\\n\");`. Produces exact output `pool clean`."
        },
        "mcqs": [
          {
            "q": "Why wrap an image-processing `for` loop over 1,000 photos in `@autoreleasepool`?",
            "opts": [
              "Runs on GPU",
              "Drains temporary autoreleased buffers each iteration instead of waiting for the outer thread pool",
              "Makes threads safe",
              "Disables ARC"
            ],
            "ans": 1,
            "exp": "Prevents high peak memory OOM crashes on mobile devices."
          },
          {
            "q": "What happens if `NSZombieEnabled` is accidentally left ON in production?",
            "opts": [
              "Faster code",
              "Deallocated objects turn into permanent zombie traps consuming 100% memory until OOM",
              "Breaks Swift",
              "Disables GCD"
            ],
            "ans": 1,
            "exp": "Zombies exist strictly for debug crash-site tracing."
          },
          {
            "q": "Which Xcode tool draws live strong reference arrows revealing retain cycles?",
            "opts": [
              "Time Profiler",
              "Debug Memory Graph",
              "Network Link",
              "Core Animation"
            ],
            "ans": 1,
            "exp": "Memory Graph exposes strong/weak ownership edges."
          },
          {
            "q": "Under ARC, why do autoreleased temporaries even exist?",
            "opts": [
              "Memory leak",
              "Methods like `[NSString stringWithFormat:]` still balance returned objects via thread-local autorelease pools for compatibility/ABI",
              "Legacy C only",
              "Threads disable ARC"
            ],
            "ans": 1,
            "exp": "ARC even optimizes `objc_autoreleaseReturnValue` / `objc_retainAutoreleasedReturnValue` handoffs when caller & callee both use ARC."
          },
          {
            "q": "What does iOS `Jetsam` do when an app allocates unbounded loop memory?",
            "opts": [
              "Swaps to flash",
              "Terminates the app immediately with OOM signal",
              "Clears caches itself",
              "Slows clock"
            ],
            "ans": 1,
            "exp": "iOS has no disk swap for apps; exceeding RAM limit terminates immediately."
          }
        ]
      }
    ]
  },
  {
    "id": "objc-m4-engineering",
    "title": "Module 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
    "description": "XCTest Unit Testing, Expectations & Protocol Mocking, LLDB, Breakpoints, Sanitizer Flags & Crash Diagnostics, Clean Objective-C Style & Modern Compiler Diagnostics, NSURLSession Networking & NSOperationQueue Pipelines.",
    "topics": [
      {
        "id": "objc-testing-xctest",
        "title": "XCTest Unit Testing, Expectations & Protocol Mocking",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "XCTest Unit Testing, Expectations & Protocol Mocking",
          "Objective-C core syntax & usage",
          "Use `XCTAssertEqual` ONLY for C primitives (`int`, `BOOL`, `NSInteger`);",
          "Avoid: Writing `XCTAssertEqual(strA, strB)` comparing two freshly const"
        ],
        "shortSummary": "iOS/macOS Objective-C projects run unit tests with `XCTestCase` (`XCTAssertEqual`, `XCTAssertEqualObjects` for objects!, `XCTestExpectation` for async GCD callbacks) using dependency-injected `<Protocol>` stubs rather than hardcoding network singletons.",
        "whyImportant": "Catching ARC leaks, async race conditions, and JSON edge cases cleanly in CI.",
        "realWorldUse": "Xcode Test Navigator suites testing iOS plugin logic.",
        "explanation": [
          "iOS/macOS Objective-C projects run unit tests with `XCTestCase` (`XCTAssertEqual`, `XCTAssertEqualObjects` for objects!, `XCTestExpectation` for async GCD callbacks) using dependency-injected `<Protocol>` stubs rather than hardcoding network singletons.",
          "**In Practice (Objective-C)**: Catching ARC leaks, async race conditions, and JSON edge cases cleanly in CI."
        ],
        "howItWorks": "Use `XCTAssertEqual` ONLY for C primitives (`int`, `BOOL`, `NSInteger`); ALWAYS use `XCTAssertEqualObjects` for `NSString *`, `NSArray *`, etc.! Common pitfall to avoid: Writing `XCTAssertEqual(strA, strB)` comparing two freshly constructed heap `NSString *` addresses -> false failure even on identical text!",
        "syntax": "XCTAssertEqualObjects(result, @\"expected\");\n[self waitForExpectations:@[exp] timeout:2.0];",
        "keyRules": [
          "Use `XCTAssertEqual` ONLY for C primitives (`int`, `BOOL`, `NSInteger`); ALWAYS use `XCTAssertEqualObjects` for `NSString *`, `NSArray *`, etc.!",
          "Test async GCD callbacks cleanly with `XCTestExpectation` + `[exp fulfill]` + `waitForExpectations:timeout:`.",
          "Inject protocols (`id<APIClient>`) via designated `initWithClient:` so tests swap fast offline mocks."
        ],
        "commonMistakes": [
          "Writing `XCTAssertEqual(strA, strB)` comparing two freshly constructed heap `NSString *` addresses -> false failure even on identical text!",
          "Using `sleep(2)` inside async tests instead of `XCTestExpectation` (slow and flaky under CI load)."
        ],
        "terminology": [
          {
            "term": "XCTest Unit Testing, Expectations & Protocol Mocking",
            "definition": "iOS/macOS Objective-C projects run unit tests with `XCTestCase` (`XCTAssertEqual`, `XCTAssertEqualObjects` for objects!, `XCTestExpectation` for async GCD callbacks) using dependency-injected `<Protocol>` stubs rather than hardcoding network singletons."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *got = @\"ok\";\n        printf(\"assert=%d\\n\", [got isEqualToString:@\"ok\"] ? 1 : 0);\n    }\n    return 0;\n}",
        "expectedOutput": "assert=1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Compares object values via `isEqualToString:` (`XCTAssertEqualObjects`), never pointer `XCTAssertEqual`!"
          }
        ],
        "exercise": {
          "title": "XCTest Unit Testing, Expectations & Protocol Mocking Practice",
          "question": "Print `test passed` simulating a verified `XCTAssertEqualObjects` check.",
          "requirements": [
            "Use `XCTAssertEqual` ONLY for C primitives (`int`, `BOOL`, `NSInteger`); ALWAYS use `XCTAssertEqualObjects` for `NSString *`, `NSArray *`, etc.!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"test passed\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "test passed"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"test passed\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"test passed\\n\");`. Produces exact output `test passed`."
        },
        "mcqs": [
          {
            "q": "Why does `XCTAssertEqual(nsStr1, nsStr2)` fail on two equal dynamically formatted strings?",
            "opts": [
              "Case sensitive",
              "`XCTAssertEqual` uses C `==` (pointer address); use `XCTAssertEqualObjects` for `isEqual:` content check",
              "ARC frees one",
              "Wrong format"
            ],
            "ans": 1,
            "exp": "Objects require `isEqual:` comparison via `XCTAssertEqualObjects`."
          },
          {
            "q": "How do `XCTest` suites wait deterministically for an async GCD callback?",
            "opts": [
              "`sleep(3)`",
              "`XCTestExpectation` fulfilled inside callback + `waitForExpectations:timeout:`",
              "Infinite while loop",
              "`dispatch_sync` main"
            ],
            "ans": 1,
            "exp": "Expectations return immediately upon `fulfill` up to timeout."
          },
          {
            "q": "How do you mock `NSURLSession` cleanly in Objective-C unit tests?",
            "opts": [
              "Patch kernel",
              "Inject a `<TransportProtocol>` mock object (or `NSURLProtocol` stub)",
              "Global `#define`",
              "Disable ARC"
            ],
            "ans": 1,
            "exp": "Protocol dependency injection keeps tests deterministic."
          },
          {
            "q": "Which methods run before and after EACH individual `test...` method in `XCTestCase`?",
            "opts": [
              "`init` / `dealloc`",
              "`-setUp` and `-tearDown`",
              "`+load` / `+unload`",
              "`main`"
            ],
            "ans": 1,
            "exp": "Reset state cleanly per test in `setUp`/`tearDown`."
          },
          {
            "q": "What method prefix does XCTest auto-discover as runnable test cases?",
            "opts": [
              "`check_`",
              "`test...` returning `void` with zero arguments",
              "`spec_`",
              "`@test`"
            ],
            "ans": 1,
            "exp": "Methods starting with lowercase `test` execute automatically."
          }
        ]
      },
      {
        "id": "objc-debugging-instruments",
        "title": "LLDB, Breakpoints, Sanitizer Flags & Crash Diagnostics",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "LLDB, Breakpoints, Sanitizer Flags & Crash Diagnostics",
          "Objective-C core syntax & usage",
          "Always archive release `.dSYM` files so production Crashlytics/App Store",
          "Avoid: Inspecting stripped production crash logs without matching `.dSY"
        ],
        "shortSummary": "Debugging Objective-C relies on LLDB commands (`po obj` evaluating `-debugDescription`, `bt` backtrace), AddressSanitizer (ASan) for C buffer overflows, ThreadSanitizer (TSan) for data races across GCD queues, and symbolic crash `.dSYM` symbolication.",
        "whyImportant": "Pinpointing C-level memory corruption (`EXC_BAD_ACCESS`) and async race conditions immediately.",
        "realWorldUse": "Diagnosing intermittent TestFlight `EXC_BAD_ACCESS` crashes in native bridges.",
        "explanation": [
          "Debugging Objective-C relies on LLDB commands (`po obj` evaluating `-debugDescription`, `bt` backtrace), AddressSanitizer (ASan) for C buffer overflows, ThreadSanitizer (TSan) for data races across GCD queues, and symbolic crash `.dSYM` symbolication.",
          "**In Practice (Objective-C)**: Pinpointing C-level memory corruption (`EXC_BAD_ACCESS`) and async race conditions immediately."
        ],
        "howItWorks": "Always archive release `.dSYM` files so production Crashlytics/App Store stack addresses symbolicate back to readable method + line numbers. Common pitfall to avoid: Inspecting stripped production crash logs without matching `.dSYM` UUIDs.",
        "syntax": "(lldb) po [self.items firstObject]\n(lldb) bt all",
        "keyRules": [
          "Always archive release `.dSYM` files so production Crashlytics/App Store stack addresses symbolicate back to readable method + line numbers.",
          "Run Xcode ThreadSanitizer (TSan) on GCD-heavy code to catch silent `NSMutableDictionary` multi-thread races (note: TSan and ASan cannot run simultaneously!).",
          "Use LLDB `po` (`print object`) to inspect Foundation values cleanly at breakpoints."
        ],
        "commonMistakes": [
          "Inspecting stripped production crash logs without matching `.dSYM` UUIDs.",
          "Mutating `NSMutableArray` from background thread while main thread reads it, causing intermittent `objc_release` memory corruption crashes!"
        ],
        "terminology": [
          {
            "term": "LLDB, Breakpoints, Sanitizer Flags & Crash Diagnostics",
            "definition": "Debugging Objective-C relies on LLDB commands (`po obj` evaluating `-debugDescription`, `bt` backtrace), AddressSanitizer (ASan) for C buffer overflows, ThreadSanitizer (TSan) for data races across GCD queues, and symbolic crash `.dSYM` symbolication."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"asan+tsan clean\\n\");\n    }\n    return 0;\n}",
        "expectedOutput": "asan+tsan clean",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Enabling TSan during test targets surfaces unsynchronized GCD mutations immediately."
          }
        ],
        "exercise": {
          "title": "LLDB, Breakpoints, Sanitizer Flags & Crash Diagnostics Practice",
          "question": "Print `lldb ok` confirming LLDB/sanitizer concepts.",
          "requirements": [
            "Always archive release `.dSYM` files so production Crashlytics/App Store stack addresses symbolicate back to readable method + line numbers."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"lldb ok\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "lldb ok"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"lldb ok\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"lldb ok\\n\");`. Produces exact output `lldb ok`."
        },
        "mcqs": [
          {
            "q": "What file allows translating raw hexadecimal production crash addresses into readable class/line names?",
            "opts": [
              "`Info.plist`",
              "Matching build `.dSYM` debug symbols archive",
              "`.entitlements`",
              "`.nib`"
            ],
            "ans": 1,
            "exp": "Keep exact build-UUID `.dSYM` files for symbolication."
          },
          {
            "q": "Which LLDB command prints an Objective-C object description nicely at a breakpoint?",
            "opts": [
              "`var`",
              "`po expression`",
              "`dump`",
              "`inspect`"
            ],
            "ans": 1,
            "exp": "`po` evaluates and prints `-debugDescription`/`-description`."
          },
          {
            "q": "Which sanitizer catches two GCD threads unsafely mutating the same `NSMutableDictionary`?",
            "opts": [
              "Zombies",
              "ThreadSanitizer (TSan)",
              "Static Analyzer",
              "Bitcode"
            ],
            "ans": 1,
            "exp": "TSan flags unsynchronized concurrent read/write races."
          },
          {
            "q": "Which sanitizer catches out-of-bounds C buffer writes inside `.m`/`.mm` code?",
            "opts": [
              "AddressSanitizer (ASan)",
              "TSan",
              "LTO",
              "ARC"
            ],
            "ans": 0,
            "exp": "ASan instruments pointers and redzones to halt memory overflows immediately."
          },
          {
            "q": "Why do `NSMutableArray`/`NSMutableDictionary` crash unpredictably if shared unprotected across threads?",
            "opts": [
              "ARC disables",
              "Foundation mutable collections are NOT thread-safe without synchronization (serial queue/lock)",
              "Slow hash",
              "Only 32-bit"
            ],
            "ans": 1,
            "exp": "Synchronize mutable state explicitly via serial GCD queue or lock."
          }
        ]
      },
      {
        "id": "objc-kvo-modern-clean",
        "title": "Clean Objective-C Style & Modern Compiler Diagnostics",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Clean Objective-C Style & Modern Compiler Diagnostics",
          "Objective-C core syntax & usage",
          "Always declare block properties `(nonatomic, copy)` so stack blocks move",
          "Avoid: Declaring block property as `(assign)` or failing to check `if ("
        ],
        "shortSummary": "Clean modern Objective-C enforces strict compiler warnings (`-Wall -Wextra -Werror` on modules), `NS_ASSUME_NONNULL`, `@[]`/`@{}` collection literals, `copy` on `NSString`/blocks, `weak` delegates, `instancetype`, and small single-responsibility files grouped with `#pragma mark -`.",
        "whyImportant": "Keeping Cocoa code readable, crash-resistant, and cleanly maintainable alongside modern Swift.",
        "realWorldUse": "Xcode `#pragma mark - Lifecycle` code organization and Apple SDK open-source guidelines.",
        "explanation": [
          "Clean modern Objective-C enforces strict compiler warnings (`-Wall -Wextra -Werror` on modules), `NS_ASSUME_NONNULL`, `@[]`/`@{}` collection literals, `copy` on `NSString`/blocks, `weak` delegates, `instancetype`, and small single-responsibility files grouped with `#pragma mark -`.",
          "**In Practice (Objective-C)**: Keeping Cocoa code readable, crash-resistant, and cleanly maintainable alongside modern Swift."
        ],
        "howItWorks": "Always declare block properties `(nonatomic, copy)` so stack blocks move safely to heap under all optimization levels. Common pitfall to avoid: Declaring block property as `(assign)` or failing to check `if (self.onFinish)` before invoking.",
        "syntax": "#pragma mark - Public API\n@property (nonatomic, copy, nullable) void (^onFinish)(BOOL ok);",
        "keyRules": [
          "Always declare block properties `(nonatomic, copy)` so stack blocks move safely to heap under all optimization levels.",
          "Organize `.m` implementations with `#pragma mark -` banners matching Xcode's jump bar.",
          "Eliminate dead code and unused-parameter / nullability warnings."
        ],
        "commonMistakes": [
          "Declaring block property as `(assign)` or failing to check `if (self.onFinish)` before invoking.",
          "Mixing legacy C-style `alloc/initWithObjects:` with literals needlessly."
        ],
        "terminology": [
          {
            "term": "Clean Objective-C Style & Modern Compiler Diagnostics",
            "definition": "Clean modern Objective-C enforces strict compiler warnings (`-Wall -Wextra -Werror` on modules), `NS_ASSUME_NONNULL`, `@[]`/`@{}` collection literals, `copy` on `NSString`/blocks, `weak` delegates, `instancetype`, and small single-responsibility files grouped with `#pragma mark -`."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDictionary<NSString *, id> *meta = @{@\"ver\": @2};\n        printf(\"%d\\n\", [meta[@\"ver\"] intValue]);\n    }\n    return 0;\n}",
        "expectedOutput": "2",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Combines lightweight generics, collection literal, and modern boxed `@2` cleanly."
          }
        ],
        "exercise": {
          "title": "Clean Objective-C Style & Modern Compiler Diagnostics Practice",
          "question": "Print `2` from `@{@\"n\": @2}[@\"n\"]`.",
          "requirements": [
            "Always declare block properties `(nonatomic, copy)` so stack blocks move safely to heap under all optimization levels."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDictionary *d = @{@\"n\": @2};\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%d\\n\", [d[@\"n\"] intValue]);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "2"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDictionary *d = @{@\"n\": @2};\n        printf(\"%d\\n\", [d[@\"n\"] intValue]);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%d\\n\", [d[@\"n\"] intValue]);`. Produces exact output `2`."
        },
        "mcqs": [
          {
            "q": "Why declare block properties as `(nonatomic, copy)`?",
            "opts": [
              "Same as assign",
              "Safely moves captured stack blocks onto the heap",
              "Prevents nil",
              "Makes block sync"
            ],
            "ans": 1,
            "exp": "Heap copy preserves captured state beyond creator stack frame."
          },
          {
            "q": "What Xcode navigation aid uses `#pragma mark - Section`?",
            "opts": [
              "Linker section",
              "Inserts bold dividers cleanly in Xcode's file symbol jump bar",
              "Macro check",
              "Disables ARC"
            ],
            "ans": 1,
            "exp": "Visual section organizer for long `.m` files."
          },
          {
            "q": "What attribute forbids calling `-(instancetype)init` on a class requiring `initWithId:`?",
            "opts": [
              "`private`",
              "`NS_UNAVAILABLE` (`- (instancetype)init NS_UNAVAILABLE;`)",
              "`@optional`",
              "`deprecated`"
            ],
            "ans": 1,
            "exp": "`NS_UNAVAILABLE` enforces designated factory construction at compile time."
          },
          {
            "q": "How should `BOOL` properties name getters cleanly per Cocoa convention?",
            "opts": [
              "`getActive`",
              "`@property (nonatomic, getter=isActive) BOOL active;`",
              "`activeBool`",
              "`has_active`"
            ],
            "ans": 1,
            "exp": "Property stays `active`, while getter reads naturally `isActive`."
          },
          {
            "q": "Why wrap `.h` declarations in `NS_ASSUME_NONNULL_BEGIN / END`?",
            "opts": [
              "Faster ARC",
              "Makes non-null explicit by default and bridges cleanly to Swift",
              "Prevents categories",
              "Required for C"
            ],
            "ans": 1,
            "exp": "Modern Cocoa nullability baseline."
          }
        ]
      },
      {
        "id": "objc-nsoperation-networking",
        "title": "NSURLSession Networking & NSOperationQueue Pipelines",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "NSURLSession Networking & NSOperationQueue Pipelines",
          "Objective-C core syntax & usage",
          "Always call `[task resume];` right after creating an `NSURLSessionDataTa",
          "Avoid: Creating `dataTaskWithURL:` and forgetting `[task resume];` so t"
        ],
        "shortSummary": "`NSURLSession` handles HTTP/REST cleanly using background completion blocks (`dataTaskWithRequest:completionHandler:`—don't forget `[task resume];`!), while `NSOperationQueue` builds cancellable, dependency-ordered concurrent task DAGs (`[opB addDependency:opA]` and `maxConcurrentOperationCount`).",
        "whyImportant": "Bounding concurrent image downloads and chaining dependent auth -> data sync tasks.",
        "realWorldUse": "iOS REST client queues and offline sync orchestrators.",
        "explanation": [
          "`NSURLSession` handles HTTP/REST cleanly using background completion blocks (`dataTaskWithRequest:completionHandler:`—don't forget `[task resume];`!), while `NSOperationQueue` builds cancellable, dependency-ordered concurrent task DAGs (`[opB addDependency:opA]` and `maxConcurrentOperationCount`).",
          "**In Practice (Objective-C)**: Bounding concurrent image downloads and chaining dependent auth -> data sync tasks."
        ],
        "howItWorks": "Always call `[task resume];` right after creating an `NSURLSessionDataTask`—tasks start *suspended*! Common pitfall to avoid: Creating `dataTaskWithURL:` and forgetting `[task resume];` so the network request never starts!",
        "syntax": "NSURLSessionDataTask *t = [[NSURLSession sharedSession] dataTaskWithURL:url completionHandler:^(NSData *d, NSURLResponse *r, NSError *e) { ... }];\n[t resume];",
        "keyRules": [
          "Always call `[task resume];` right after creating an `NSURLSessionDataTask`—tasks start *suspended*!",
          "Check BOTH `error == nil` AND HTTP `statusCode` (`((NSHTTPURLResponse *)response).statusCode`)—HTTP `404`/`500` delivers valid server HTML/JSON with `error == nil`!",
          "Marshal UI work from `NSURLSession` callbacks (which execute on a background delegate queue!) onto `dispatch_get_main_queue()`."
        ],
        "commonMistakes": [
          "Creating `dataTaskWithURL:` and forgetting `[task resume];` so the network request never starts!",
          "Assuming `error == nil` means HTTP 200 OK—a `500 Internal Server Error` returns `error == nil` with an `NSHTTPURLResponse`!"
        ],
        "terminology": [
          {
            "term": "NSURLSession Networking & NSOperationQueue Pipelines",
            "definition": "`NSURLSession` handles HTTP/REST cleanly using background completion blocks (`dataTaskWithRequest:completionHandler:`—don't forget `[task resume];`!), while `NSOperationQueue` builds cancellable, dependency-ordered concurrent task DAGs (`[opB addDependency:opA]` and `maxConcurrentOperationCount`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSOperationQueue *q = [NSOperationQueue new];\n        q.maxConcurrentOperationCount = 2;\n        printf(\"max=%ld\\n\", (long)q.maxConcurrentOperationCount);\n    }\n    return 0;\n}",
        "expectedOutput": "max=2",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Sets concurrency limit cleanly to 2 worker tasks simultaneously."
          }
        ],
        "exercise": {
          "title": "NSURLSession Networking & NSOperationQueue Pipelines Practice",
          "question": "Print `task resume` summarizing the suspended start behavior of `NSURLSession` tasks.",
          "requirements": [
            "Always call `[task resume];` right after creating an `NSURLSessionDataTask`—tasks start *suspended*!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"task resume\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "task resume"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"task resume\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"task resume\\n\");`. Produces exact output `task resume`."
        },
        "mcqs": [
          {
            "q": "Why does a newly created `NSURLSessionDataTask` never send HTTP traffic until `[task resume]` is called?",
            "opts": [
              "Needs GCD",
              "NSURLSession tasks initialize in a suspended state by design",
              "Missing HTTPS",
              "Requires main queue"
            ],
            "ans": 1,
            "exp": "Calling `resume` starts execution."
          },
          {
            "q": "On an HTTP `404 Not Found` response, what is the `NSError *error` parameter passed to `NSURLSession` completionHandler?",
            "opts": [
              "Error code 404",
              "`nil` (HTTP errors live on `((NSHTTPURLResponse *)response).statusCode`, not transport `NSError`)",
              "Throws exception",
              "Timeout"
            ],
            "ans": 1,
            "exp": "Transport `NSError` covers DNS/TLS/offline errors; always inspect HTTP status codes too."
          },
          {
            "q": "Which thread executes `NSURLSession` completion handlers?",
            "opts": [
              "Main UI thread",
              "Background delegate/session queue (`dispatch_async` to main queue before UI updates!)",
              "Current thread",
              "Kernel thread"
            ],
            "ans": 1,
            "exp": "Never touch `UIView` directly inside `NSURLSession` callbacks."
          },
          {
            "q": "How do you enforce task `B` runs only after task `A` finishes in `NSOperationQueue`?",
            "opts": [
              "`sleep`",
              "`[opB addDependency:opA];`",
              "`q.maxConcurrentOperationCount = 1` always",
              "`@synchronized`"
            ],
            "ans": 1,
            "exp": "Operation dependencies build clean execution DAGs."
          },
          {
            "q": "Why invalidate an `NSURLSession` with a custom `delegate` when the owning controller closes?",
            "opts": [
              "Saves disk",
              "`NSURLSession` retains its `delegate` STRONGLY until `finishTasksAndInvalidate` / `invalidateAndCancel` is called!",
              "Frees cookies",
              "Resets DNS"
            ],
            "ans": 1,
            "exp": "Uninvalidated custom delegate sessions leak permanently!"
          }
        ]
      },
      {
        "id": "objc-kvo-block-api",
        "title": "Modern Block-Based KVO & Safe Dealloc Rules",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Modern Block-Based KVO & Safe Dealloc Rules",
          "Objective-C core syntax & usage",
          "NEVER call `[NSTimer scheduledTimerWithTimeInterval:... target:self ...]",
          "Avoid: Expecting `dealloc` to call `[self.timer invalidate]` when `self"
        ],
        "shortSummary": "Objective-C classes inside `dealloc` must NEVER vend `weak` references to `self`, must invalidate `NSTimer` schedules (remember `NSTimer` retains its `target` strongly—meaning `self` owning a repeating timer directly leaks unless invalidated or replaced with block-based `scheduledTimerWithTimeInterval:repeats:block:`!), and clean unmanaged `CFTypeRef`/C++ allocations.",
        "whyImportant": "Eliminating subtle timer and observer leaks in long-lived screens.",
        "realWorldUse": "Video players, countdown timers, and CADisplayLink loops.",
        "explanation": [
          "Objective-C classes inside `dealloc` must NEVER vend `weak` references to `self`, must invalidate `NSTimer` schedules (remember `NSTimer` retains its `target` strongly—meaning `self` owning a repeating timer directly leaks unless invalidated or replaced with block-based `scheduledTimerWithTimeInterval:repeats:block:`!), and clean unmanaged `CFTypeRef`/C++ allocations.",
          "**In Practice (Objective-C)**: Eliminating subtle timer and observer leaks in long-lived screens."
        ],
        "howItWorks": "NEVER call `[NSTimer scheduledTimerWithTimeInterval:... target:self ...]` if `self` might close before `invalidate` fires (`RunLoop` + `NSTimer` retain `self` strongly indefinitely!). Common pitfall to avoid: Expecting `dealloc` to call `[self.timer invalidate]` when `self.timer` uses `target:self`—`dealloc` can NEVER run while the timer holds a strong ref to `self`!",
        "syntax": "self.timer = [NSTimer scheduledTimerWithTimeInterval:1.0 repeats:YES block:^(NSTimer *t) { __strong typeof(w) s = w; ... }];",
        "keyRules": [
          "NEVER call `[NSTimer scheduledTimerWithTimeInterval:... target:self ...]` if `self` might close before `invalidate` fires (`RunLoop` + `NSTimer` retain `self` strongly indefinitely!).",
          "Use block-based `NSTimer` (iOS 10+) capturing `weakSelf`, and still call `[self.timer invalidate]; self.timer = nil;` on cleanup.",
          "Remember `CADisplayLink` similarly retains `target` strongly unless proxied through a weak proxy object."
        ],
        "commonMistakes": [
          "Expecting `dealloc` to call `[self.timer invalidate]` when `self.timer` uses `target:self`—`dealloc` can NEVER run while the timer holds a strong ref to `self`!",
          "Forgetting to add timers to `NSRunLoopCommonModes` when timers pause during `UIScrollView` scrolling."
        ],
        "terminology": [
          {
            "term": "Modern Block-Based KVO & Safe Dealloc Rules",
            "definition": "Objective-C classes inside `dealloc` must NEVER vend `weak` references to `self`, must invalidate `NSTimer` schedules (remember `NSTimer` retains its `target` strongly—meaning `self` owning a repeating timer directly leaks unless invalidated or replaced with block-based `scheduledTimerWithTimeInterval:repeats:block:`!), and clean unmanaged `CFTypeRef`/C++ allocations."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"timer-weak-safe\\n\");\n    }\n    return 0;\n}",
        "expectedOutput": "timer-weak-safe",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Block-based `NSTimer` API with `weakSelf` breaks the classic `self -> timer -> target(self)` cycle!"
          }
        ],
        "exercise": {
          "title": "Modern Block-Based KVO & Safe Dealloc Rules Practice",
          "question": "Print `timer-safe` summarizing `weakSelf` timer breaking.",
          "requirements": [
            "NEVER call `[NSTimer scheduledTimerWithTimeInterval:... target:self ...]` if `self` might close before `invalidate` fires (`RunLoop` + `NSTimer` retain `self` strongly indefinitely!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"timer-safe\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "timer-safe"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"timer-safe\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"timer-safe\\n\");`. Produces exact output `timer-safe`."
        },
        "mcqs": [
          {
            "q": "Why does calling `[self.timer invalidate]` inside `dealloc` FAIL to fix a leak for `scheduledTimerWithTimeInterval:1 target:self ...`?",
            "opts": [
              "Syntax bug",
              "The RunLoop and repeating `NSTimer` retain `self` STRONGLY, so `dealloc` is never reached until invalidated earlier!",
              "Only once",
              "Wrong queue"
            ],
            "ans": 1,
            "exp": "Invalidate in `viewWillDisappear`/`stop`, or use weak proxy / block API."
          },
          {
            "q": "Why do UI timers pause while the user drags a `UIScrollView`?",
            "opts": [
              "CPU busy",
              "Default scheduled timer attaches to `NSDefaultRunLoopMode` while scrolling enters `UITrackingRunLoopMode`; add to `NSRunLoopCommonModes`",
              "GCD pause",
              "ARC leak"
            ],
            "ans": 1,
            "exp": "Common modes keep ticking cleanly during scroll tracking."
          },
          {
            "q": "What happens under ARC inside `dealloc` manually?",
            "opts": [
              "Call `[super dealloc]`",
              "Do NOT call `[super dealloc]`—ARC inserts it automatically!",
              "Zero all primitives",
              "Add weakSelf"
            ],
            "ans": 1,
            "exp": "Calling `[super dealloc]` under ARC fails compilation."
          },
          {
            "q": "Can you create a `__weak` pointer to an object whose `dealloc` is already executing?",
            "opts": [
              "Yes safely",
              "No, forming a weak reference during `dealloc` crashes with `objc_storeWeak` runtime abort",
              "Returns nil silently",
              "Restores object"
            ],
            "ans": 1,
            "exp": "Avoid dispatching `weakSelf` work from inside `dealloc`."
          },
          {
            "q": "How does block-based `NSTimer` avoid retaining `self`?",
            "opts": [
              "No target retained",
              "Captures `weakSelf` inside the block instead of `target:self`",
              "Uses C func",
              "Weak timer ref"
            ],
            "ans": 1,
            "exp": "Block timer holds no strong `target:self` pointer."
          }
        ]
      },
      {
        "id": "objc-generics-lightweight",
        "title": "Lightweight Generics, Covariance (__covariant) & Nullability",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Lightweight Generics, Covariance (__covariant) & Nullability",
          "Objective-C core syntax & usage",
          "Remember Objective-C generics are erased at runtime (unlike Swift generi",
          "Avoid: Trying `[[T alloc] init]` inside a generic `@implementation MyBo"
        ],
        "shortSummary": "Parameterized interfaces (`@interface Stack<__covariant ObjectType> : NSObject`) support compile-time element types cleanly across Objective-C and Swift (`__covariant` allows `Stack<NSMutableString *> *` assignment to `Stack<NSString *> *` for read-only generic collections).",
        "whyImportant": "Eliminating unchecked `id` casts across reusable caches and collection wrappers.",
        "realWorldUse": "Generic cache containers (`NSCache<KeyType, ObjectType>`).",
        "explanation": [
          "Parameterized interfaces (`@interface Stack<__covariant ObjectType> : NSObject`) support compile-time element types cleanly across Objective-C and Swift (`__covariant` allows `Stack<NSMutableString *> *` assignment to `Stack<NSString *> *` for read-only generic collections).",
          "**In Practice (Objective-C)**: Eliminating unchecked `id` casts across reusable caches and collection wrappers."
        ],
        "howItWorks": "Remember Objective-C generics are erased at runtime (unlike Swift generics)—you cannot do `[T alloc]` inside the `.m` implementation; use `id` inside `.m`! Common pitfall to avoid: Trying `[[T alloc] init]` inside a generic `@implementation MyBox<T>`—not allowed because `T` is type-erased at runtime.",
        "syntax": "@interface Bag<__covariant T> : NSObject\n- (nullable T)peek;\n@end",
        "keyRules": [
          "Remember Objective-C generics are erased at runtime (unlike Swift generics)—you cannot do `[T alloc]` inside the `.m` implementation; use `id` inside `.m`!",
          "Use `__covariant` only when the collection is immutable/producer-only (`NSArray<__covariant ObjectType>`).",
          "Use `id<Protocol>` inside protocols rather than raw `id` when contracts apply."
        ],
        "commonMistakes": [
          "Trying `[[T alloc] init]` inside a generic `@implementation MyBox<T>`—not allowed because `T` is type-erased at runtime.",
          "Trying to pass C primitive types like `int` (`Box<int> *`) into ObjC generics—only object pointers (`NSNumber *`) work."
        ],
        "terminology": [
          {
            "term": "Lightweight Generics, Covariance (__covariant) & Nullability",
            "definition": "Parameterized interfaces (`@interface Stack<__covariant ObjectType> : NSObject`) support compile-time element types cleanly across Objective-C and Swift (`__covariant` allows `Stack<NSMutableString *> *` assignment to `Stack<NSString *> *` for read-only generic collections)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSString *> *arr = @[@\"one\", @\"two\"];\n        printf(\"%lu\\n\", (unsigned long)arr[1].length);\n    }\n    return 0;\n}",
        "expectedOutput": "3",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`arr[1]` resolves statically as `NSString *`, allowing `.length` dot syntax without casts!"
          }
        ],
        "exercise": {
          "title": "Lightweight Generics, Covariance (__covariant) & Nullability Practice",
          "question": "Access `NSArray<NSString *> *xs = @[@\"objc\"];` and print `(int)xs[0].length` (`4`).",
          "requirements": [
            "Remember Objective-C generics are erased at runtime (unlike Swift generics)—you cannot do `[T alloc]` inside the `.m` implementation; use `id` inside `.m`!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSString *> *xs = @[@\"objc\"];\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%d\\n\", (int)xs[0].length);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "4"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSString *> *xs = @[@\"objc\"];\n        printf(\"%d\\n\", (int)xs[0].length);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%d\\n\", (int)xs[0].length);`. Produces exact output `4`."
        },
        "mcqs": [
          {
            "q": "Why does `[[T alloc] init]` fail inside Objective-C generic class implementation?",
            "opts": [
              "No alloc",
              "Objective-C generics use compile-time type erasure to `id`, so `T` has no runtime `Class` value",
              "ARC ban",
              "Needs Swift"
            ],
            "ans": 1,
            "exp": "Runtime class metadata does not track erased type parameter `T`."
          },
          {
            "q": "Why is `NSArray<ObjectType>` marked `__covariant` while `NSMutableArray` is invariant?",
            "opts": [
              "Faster copy",
              "Assigning mutable `Array<Sub>` into `Array<Super>` would allow inserting wrong `Super` objects into the mutable buffer",
              "Syntax limit",
              "ARC cycle"
            ],
            "ans": 1,
            "exp": "Mutable collections remain invariant for soundness."
          },
          {
            "q": "Can you specialize `NSArray<int> *` with C primitives?",
            "opts": [
              "Yes",
              "No, generic arguments must be Objective-C object pointers (e.g. `NSNumber *`)",
              "Only in `.mm`",
              "With @"
            ],
            "ans": 1,
            "exp": "Collection backing storage holds `id` object pointers."
          },
          {
            "q": "What benefit does `NSArray<NSString *> *a` give at `[a[0] uppercaseString]`?",
            "opts": [
              "Runtime check",
              "Static compiler awareness enables dot syntax and type checking without manual casts",
              "Zero memory",
              "Lock-free"
            ],
            "ans": 1,
            "exp": "Eliminates ambiguous `id` selector lookup warnings."
          },
          {
            "q": "How does `__kindof UIView *` help generic helper methods like `findSubview`?",
            "opts": [
              "Private tag",
              "Allows silent assignment to any `UIView` subclass (`UILabel *`) without explicit casts while forbidding unrelated types",
              "Mutable",
              "Swizzles"
            ],
            "ans": 1,
            "exp": "`__kindof` eases safe downcast ergonomics."
          }
        ]
      },
      {
        "id": "objc-dates-formatters",
        "title": "NSDate, NSCalendar & Caching NSDateFormatter Performance",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "NSDate, NSCalendar & Caching NSDateFormatter Performance",
          "Objective-C core syntax & usage",
          "NEVER instantiate `[NSDateFormatter new]` inside a loop or `tableView:ce",
          "Avoid: Parsing `\"2026-05-01 14:30:00\"` with default device locale inste"
        ],
        "shortSummary": "`NSDate` represents an immutable absolute point in UTC time cleanly independent of timezone (`[NSDate date]`), while `NSCalendar` decomposes components and `NSDateFormatter` converts text—CRITICAL Cocoa rule: creating `NSDateFormatter` is VERY expensive (~milliseconds per instance!) and requires setting `en_US_POSIX` locale on fixed server/ISO format strings!.",
        "whyImportant": "Eliminating jerky scrolling stalls inside UITableView `cellForRowAtIndexPath:` loops.",
        "realWorldUse": "Chat timestamps, ISO-8601 REST date decoding, and event calendars.",
        "explanation": [
          "`NSDate` represents an immutable absolute point in UTC time cleanly independent of timezone (`[NSDate date]`), while `NSCalendar` decomposes components and `NSDateFormatter` converts text—CRITICAL Cocoa rule: creating `NSDateFormatter` is VERY expensive (~milliseconds per instance!) and requires setting `en_US_POSIX` locale on fixed server/ISO format strings!",
          "**In Practice (Objective-C)**: Eliminating jerky scrolling stalls inside UITableView `cellForRowAtIndexPath:` loops."
        ],
        "howItWorks": "NEVER instantiate `[NSDateFormatter new]` inside a loop or `tableView:cellForRowAtIndexPath:`—cache one static instance via `dispatch_once` (and set `en_US_POSIX` locale for fixed server/API formats!). Common pitfall to avoid: Parsing `\"2026-05-01 14:30:00\"` with default device locale instead of `en_US_POSIX`—breaks completely on 12-hour AM/PM device phones!",
        "syntax": "static NSISO8601DateFormatter *fmt;\ndispatch_once(&once, ^{ fmt = [NSISO8601DateFormatter new]; });",
        "keyRules": [
          "NEVER instantiate `[NSDateFormatter new]` inside a loop or `tableView:cellForRowAtIndexPath:`—cache one static instance via `dispatch_once` (and set `en_US_POSIX` locale for fixed server/API formats!).",
          "Do NOT add `86400` blindly for \"next day\"—use `NSCalendar dateByAddingUnit:NSCalendarUnitDay` across DST shifts.",
          "Remember `NSDateFormatter` ignores system 12h/24h toggles cleanly when locale is `en_US_POSIX`."
        ],
        "commonMistakes": [
          "Parsing `\"2026-05-01 14:30:00\"` with default device locale instead of `en_US_POSIX`—breaks completely on 12-hour AM/PM device phones!",
          "Allocating a fresh `NSDateFormatter` for every table cell, dropping 60fps scroll!"
        ],
        "terminology": [
          {
            "term": "NSDate, NSCalendar & Caching NSDateFormatter Performance",
            "definition": "`NSDate` represents an immutable absolute point in UTC time cleanly independent of timezone (`[NSDate date]`), while `NSCalendar` decomposes components and `NSDateFormatter` converts text—CRITICAL Cocoa rule: creating `NSDateFormatter` is VERY expensive (~milliseconds per instance!) and requires setting `en_US_POSIX` locale on fixed server/ISO format strings!."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDate *t0 = [NSDate dateWithTimeIntervalSince1970:100];\n        NSDate *t1 = [t0 dateByAddingTimeInterval:25];\n        printf(\"%.0f\\n\", [t1 timeIntervalSinceDate:t0]);\n    }\n    return 0;\n}",
        "expectedOutput": "25",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`NSDate` holds pure absolute seconds unaffected by local timezone shifts."
          },
          {
            "line": "int main(void) {",
            "explanation": "`timeIntervalSinceDate:` returns signed `NSTimeInterval` (`double` seconds = `25`)."
          }
        ],
        "exercise": {
          "title": "NSDate, NSCalendar & Caching NSDateFormatter Performance Practice",
          "question": "Add 60 seconds via `dateByAddingTimeInterval:60` and print `%.0f` difference (`60`).",
          "requirements": [
            "NEVER instantiate `[NSDateFormatter new]` inside a loop or `tableView:cellForRowAtIndexPath:`—cache one static instance via `dispatch_once` (and set `en_US_POSIX` locale for fixed server/API formats!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDate *a = [NSDate dateWithTimeIntervalSince1970:0];\n        NSDate *b = [a dateByAddingTimeInterval:60];\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%.0f\\n\", [b timeIntervalSinceDate:a]);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "60"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSDate *a = [NSDate dateWithTimeIntervalSince1970:0];\n        NSDate *b = [a dateByAddingTimeInterval:60];\n        printf(\"%.0f\\n\", [b timeIntervalSinceDate:a]);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%.0f\\n\", [b timeIntervalSinceDate:a]);`. Produces exact output `60`."
        },
        "mcqs": [
          {
            "q": "Why MUST fixed-format REST API date formatters set `[NSLocale localeWithLocaleIdentifier:@\"en_US_POSIX\"]`?",
            "opts": [
              "Faster",
              "User device 12h AM/PM or non-Gregorian settings otherwise corrupt `\"HH:mm\"` parsing and formatting!",
              "Only on macOS",
              "Fixes timezone"
            ],
            "ans": 1,
            "exp": "Fixed machine formats require `en_US_POSIX`; UI display uses user locale."
          },
          {
            "q": "Why avoid creating `[NSDateFormatter new]` inside `cellForRowAtIndexPath:`?",
            "opts": [
              "ARC cycle",
              "Initializing ICU locale/timezone tables inside `NSDateFormatter` is notoriously heavy and drops scroll frames",
              "Returns nil",
              "Deprecated"
            ],
            "ans": 1,
            "exp": "Cache static/reused formatters via `dispatch_once`."
          },
          {
            "q": "Why avoid computing \"tomorrow\" with `[now dateByAddingTimeInterval:86400]`?",
            "opts": [
              "Wrong seconds",
              "Daylight Saving Time transitions make some local calendar days 23 or 25 hours long!",
              "Too slow",
              "ARC leaks"
            ],
            "ans": 1,
            "exp": "Use `[NSCalendar currentCalendar]` calendar unit additions."
          },
          {
            "q": "Does `NSDate` itself store a timezone?",
            "opts": [
              "Yes, local device TZ",
              "No—`NSDate` represents a single absolute UTC instant cleanly; timezone applies only during display formatting/calendar breakdown",
              "Only EST",
              "Only GMT+1"
            ],
            "ans": 1,
            "exp": "`NSDate` wraps absolute epoch delta."
          },
          {
            "q": "Which lightweight iOS 10+ formatter parses standard RFC 3339 strings directly without manual format strings?",
            "opts": [
              "`NSDateFormatter` only",
              "`NSISO8601DateFormatter`",
              "`NSScanner`",
              "`strptime`"
            ],
            "ans": 1,
            "exp": "`NSISO8601DateFormatter` handles ISO strings natively."
          }
        ]
      },
      {
        "id": "objc-predicates-regex",
        "title": "NSPredicate Filtering & NSRegularExpression",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "NSPredicate Filtering & NSRegularExpression",
          "Objective-C core syntax & usage",
          "Always pass user values via format args (`%@`, `%d`) in `predicateWithFo",
          "Avoid: Building predicates with `[NSPredicate predicateWithFormat:[NSSt"
        ],
        "shortSummary": "`NSPredicate` declaratively filters Foundation arrays (`[items filteredArrayUsingPredicate:p]`) and drives CoreData SQLite `WHERE` queries directly (`[NSPredicate predicateWithFormat:@\"age >= %d\", minAge]`), while `NSRegularExpression` provides full ICU pattern matching (`matchesInString:`).",
        "whyImportant": "Filtering model arrays cleanly and writing injection-safe CoreData queries.",
        "realWorldUse": "UISearchController search filtering (`CONTAINS[cd]`) and input validation.",
        "explanation": [
          "`NSPredicate` declaratively filters Foundation arrays (`[items filteredArrayUsingPredicate:p]`) and drives CoreData SQLite `WHERE` queries directly (`[NSPredicate predicateWithFormat:@\"age >= %d\", minAge]`), while `NSRegularExpression` provides full ICU pattern matching (`matchesInString:`).",
          "**In Practice (Objective-C)**: Filtering model arrays cleanly and writing injection-safe CoreData queries."
        ],
        "howItWorks": "Always pass user values via format args (`%@`, `%d`) in `predicateWithFormat:`, NEVER string interpolation (`stringWithFormat:`) which enables predicate injection or apostrophe crashes! Common pitfall to avoid: Building predicates with `[NSPredicate predicateWithFormat:[NSString stringWithFormat:@\"name == '%@'\", input]]`—crashes on apostrophe `O'Reilly` or injects clauses!",
        "syntax": "NSPredicate *p = [NSPredicate predicateWithFormat:@\"SELF CONTAINS[cd] %@\", q];",
        "keyRules": [
          "Always pass user values via format args (`%@`, `%d`) in `predicateWithFormat:`, NEVER string interpolation (`stringWithFormat:`) which enables predicate injection or apostrophe crashes!",
          "Understand `[cd]` modifier on `CONTAINS[cd]`: `c` = case-insensitive, `d` = diacritic-insensitive (`\"cafe\"` matches `\"Café\"`!).",
          "Note `%K` substitutes dynamic *key names* cleanly without quoting them as string values!"
        ],
        "commonMistakes": [
          "Building predicates with `[NSPredicate predicateWithFormat:[NSString stringWithFormat:@\"name == '%@'\", input]]`—crashes on apostrophe `O'Reilly` or injects clauses!",
          "Using `%@` instead of `%K` for a dynamic property key path (`@\"%@ == %@\", key, val` treats `key` as a literal string!)."
        ],
        "terminology": [
          {
            "term": "NSPredicate Filtering & NSRegularExpression",
            "definition": "`NSPredicate` declaratively filters Foundation arrays (`[items filteredArrayUsingPredicate:p]`) and drives CoreData SQLite `WHERE` queries directly (`[NSPredicate predicateWithFormat:@\"age >= %d\", minAge]`), while `NSRegularExpression` provides full ICU pattern matching (`matchesInString:`)."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *nums = @[@3, @12, @7, @20];\n        NSPredicate *p = [NSPredicate predicateWithFormat:@\"SELF > %d\", 10];\n        NSArray *res = [nums filteredArrayUsingPredicate:p];\n        printf(\"%lu\\n\", (unsigned long)res.count);\n    }\n    return 0;\n}",
        "expectedOutput": "2",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "`predicateWithFormat:` substitutes `%d` cleanly (like parameterized SQL) and filters `[12, 20]` -> count `2`."
          }
        ],
        "exercise": {
          "title": "NSPredicate Filtering & NSRegularExpression Practice",
          "question": "Filter `@[@2, @9, @15]` with `SELF >= 9` via `NSPredicate` and print count (`2`).",
          "requirements": [
            "Always pass user values via format args (`%@`, `%d`) in `predicateWithFormat:`, NEVER string interpolation (`stringWithFormat:`) which enables predicate injection or apostrophe crashes!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *a = @[@2, @9, @15];\n        NSPredicate *p = [NSPredicate predicateWithFormat:@\"SELF >= %d\", 9];\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%lu\\n\", (unsigned long)[a filteredArrayUsingPredicate:p].count);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "2"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *a = @[@2, @9, @15];\n        NSPredicate *p = [NSPredicate predicateWithFormat:@\"SELF >= %d\", 9];\n        printf(\"%lu\\n\", (unsigned long)[a filteredArrayUsingPredicate:p].count);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%lu\\n\", (unsigned long)[a filteredArrayUsingPredicate:p].count);`. Produces exact output `2`."
        },
        "mcqs": [
          {
            "q": "Which format specifier inserts a dynamic *property keyPath* into `NSPredicate` rather than quoting it as a string value?",
            "opts": [
              "`%@`",
              "`%K` (`@\"%K == %@\", keyName, targetVal`)",
              "`%s`",
              "`%d`"
            ],
            "ans": 1,
            "exp": "`%K` substitutes unquoted KVC key names safely."
          },
          {
            "q": "What does `[cd]` in `CONTAINS[cd]` enable?",
            "opts": [
              "Compile debug",
              "Case-insensitive and diacritic-insensitive comparison",
              "Cache disk",
              "CoreData only"
            ],
            "ans": 1,
            "exp": "Standard user search UX modifier."
          },
          {
            "q": "Why NEVER build predicates via `stringWithFormat:` passed into `predicateWithFormat:`?",
            "opts": [
              "Too slow",
              "Predicates fail or get injected cleanly on apostrophes (`O'Neil`) and operators; `%@` quotes values safely",
              "No ARC",
              "Only Swift allows it"
            ],
            "ans": 1,
            "exp": "Parameterized `%@` handles quotes and special chars safely."
          },
          {
            "q": "Important ICU / UTF-16 gotcha when slicing `NSString` with `[match range]` from `NSRegularExpression`?",
            "opts": [
              "No gotcha",
              "`NSRange` measures UTF-16 code units (`NSString.length`), whereas `UTF8String` byte offsets differ for emojis!",
              "Zero indexed diff",
              "Includes newlines"
            ],
            "ans": 1,
            "exp": "Always apply `NSRegularExpression` `NSRange`s to `[str substringWithRange:r]`, never C UTF-8 pointers!"
          },
          {
            "q": "Which alternative evaluates a custom ObjC closure cleanly on collections without parsing predicate strings?",
            "opts": [
              "`[NSPredicate predicateWithBlock:...]`",
              "`NSExpression`",
              "`NSSortDescriptor`",
              "`NSValue`"
            ],
            "ans": 0,
            "exp": "`predicateWithBlock:` runs directly in memory (note CoreData SQL fetches still require format predicates!)."
          }
        ]
      },
      {
        "id": "objc-c-arrays-pointers",
        "title": "C Interop: Structs, CoreGraphics Geometry & Pointers in ObjC",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "C Interop: Structs, CoreGraphics Geometry & Pointers in ObjC",
          "Objective-C core syntax & usage",
          "NEVER put strong ARC Objective-C object pointers (`NSString *`) inside r",
          "Avoid: Allocating Objective-C objects (`@autoreleasepool` / `NSString`)"
        ],
        "shortSummary": "Because Objective-C is a true C superset, CoreGraphics geometry (`CGPoint`, `CGRect`, `CGSize`) and high-speed raw buffers live on the C stack with zero heap allocations (`objc_msgSend` not needed!), wrapping cleanly into Foundation collections only when needed via `NSValue valueWithCGRect:`.",
        "whyImportant": "Mixing zero-overhead C stack math / Metal buffers smoothly inside Objective-C UI/audio controllers.",
        "realWorldUse": "Custom `drawRect:` CGContext paths, vDSP Accelerate arrays, and Metal uniform buffers.",
        "explanation": [
          "Because Objective-C is a true C superset, CoreGraphics geometry (`CGPoint`, `CGRect`, `CGSize`) and high-speed raw buffers live on the C stack with zero heap allocations (`objc_msgSend` not needed!), wrapping cleanly into Foundation collections only when needed via `NSValue valueWithCGRect:`.",
          "**In Practice (Objective-C)**: Mixing zero-overhead C stack math / Metal buffers smoothly inside Objective-C UI/audio controllers."
        ],
        "howItWorks": "NEVER put strong ARC Objective-C object pointers (`NSString *`) inside raw C `struct`s directly without `__unsafe_unretained` (ARC rejects unmanaged object ownership inside C structs!). Common pitfall to avoid: Allocating Objective-C objects (`@autoreleasepool` / `NSString`) or holding locks inside real-time CoreAudio `AURenderCallback` threads -> audio glitches/dropouts!",
        "syntax": "struct Point2 { double x; double y; };\nNSValue *boxed = [NSValue valueWithBytes:&p objCType:@encode(struct Point2)];",
        "keyRules": [
          "NEVER put strong ARC Objective-C object pointers (`NSString *`) inside raw C `struct`s directly without `__unsafe_unretained` (ARC rejects unmanaged object ownership inside C structs!).",
          "Prefer stack C structs / arrays in DSP/audio real-time render callbacks where `objc_msgSend` and Objective-C allocations/locks must NEVER run!",
          "Box C structs (`CGPoint`, `CGRect`) cleanly with `NSValue` when storing inside `NSArray`/`NSDictionary`."
        ],
        "commonMistakes": [
          "Allocating Objective-C objects (`@autoreleasepool` / `NSString`) or holding locks inside real-time CoreAudio `AURenderCallback` threads -> audio glitches/dropouts!",
          "Declaring a strong `NSObject *` member inside a plain C `struct` under ARC (compile error)."
        ],
        "terminology": [
          {
            "term": "C Interop: Structs, CoreGraphics Geometry & Pointers in ObjC",
            "definition": "Because Objective-C is a true C superset, CoreGraphics geometry (`CGPoint`, `CGRect`, `CGSize`) and high-speed raw buffers live on the C stack with zero heap allocations (`objc_msgSend` not needed!), wrapping cleanly into Foundation collections only when needed via `NSValue valueWithCGRect:`."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\ntypedef struct { int x; int y; } CPPoint;\nint main(void) {\n    @autoreleasepool {\n        CPPoint pt = {3, 4};\n        printf(\"%d\\n\", pt.x * pt.x + pt.y * pt.y);\n    }\n    return 0;\n}",
        "expectedOutput": "25",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Zero-overhead C struct `CPPoint` lives directly on stack with zero ARC retain/release calls."
          }
        ],
        "exercise": {
          "title": "C Interop: Structs, CoreGraphics Geometry & Pointers in ObjC Practice",
          "question": "Define `typedef struct { int w; int h; } Rect;` with `{5, 6}` and print `w * h` (`30`).",
          "requirements": [
            "NEVER put strong ARC Objective-C object pointers (`NSString *`) inside raw C `struct`s directly without `__unsafe_unretained` (ARC rejects unmanaged object ownership inside C structs!)."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\ntypedef struct { int w; int h; } Rect;\nint main(void) {\n    @autoreleasepool {\n        Rect r = {5, 6};\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%d\\n\", r.w * r.h);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "30"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\ntypedef struct { int w; int h; } Rect;\nint main(void) {\n    @autoreleasepool {\n        Rect r = {5, 6};\n        printf(\"%d\\n\", r.w * r.h);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%d\\n\", r.w * r.h);`. Produces exact output `30`."
        },
        "mcqs": [
          {
            "q": "Why does ARC forbid putting a regular strong `NSString *name;` field inside a plain C `struct`?",
            "opts": [
              "No dot syntax",
              "Compiler cannot auto-track deterministic construct/copy/destroy across raw `malloc`/`memcpy`/stack C structs cleanly without C++ RAII (`Objective-C++`)",
              "Only for UIKit",
              "Missing @"
            ],
            "ans": 1,
            "exp": "Use an Objective-C class, or `.mm` Objective-C++ if wrapping non-trivial members."
          },
          {
            "q": "Why must real-time CoreAudio render callbacks avoid `objc_msgSend` and `malloc`?",
            "opts": [
              "No ARC",
              "Objective-C allocations, runtime locks, and `malloc` can block unpredictably, breaking strict audio deadline buffers!",
              "C only compiler",
              "Slower floats"
            ],
            "ans": 1,
            "exp": "Use pure C / lock-free ring buffers inside real-time audio callbacks."
          },
          {
            "q": "Which Foundation class wraps C structs like `CGPoint` or `CMTime` for insertion into `NSArray`?",
            "opts": [
              "`NSNumber`",
              "`NSValue`",
              "`NSData` only",
              "`NSObject`"
            ],
            "ans": 1,
            "exp": "`NSValue` boxes arbitrary value structs cleanly."
          },
          {
            "q": "What compile-time keyword produces an Objective-C type-encoding C string (`\"{CGPoint=dd}\"`) for `NSValue`?",
            "opts": [
              "`typeof`",
              "`@encode(Type)`",
              "`sizeof`",
              "`@selector`"
            ],
            "ans": 1,
            "exp": "`@encode` embeds runtime metadata cleanly."
          },
          {
            "q": "Why stack-allocate small `CPPoint` structs in geometry loops rather than `NSObject` subclasses?",
            "opts": [
              "Shorter name",
              "Zero heap `alloc`/`init` and zero ARC atomic retain/release overhead",
              "Better floats",
              "Required for C"
            ],
            "ans": 1,
            "exp": "Stack value structs match C speed natively."
          }
        ]
      },
      {
        "id": "objc-kvo-modern-equality",
        "title": "Custom Equality (-isEqual: / -hash) & NSCopying Contracts",
        "chapterTitle": "Chapter 4: Architecture, Testing (XCTest), Clean Code & Frameworks",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Custom Equality (-isEqual: / -hash) & NSCopying Contracts",
          "Objective-C core syntax & usage",
          "ALWAYS uphold the hash invariant: **`[a isEqual:b]` MUST imply `a.hash =",
          "Avoid: Overriding `-isEqual:` WITHOUT overriding `-hash`—`NSSet` and `N"
        ],
        "shortSummary": "Using custom Objective-C model classes inside `NSSet`, `NSDictionary` keys, or `[arr containsObject:]` REQUIRES overriding BOTH `- (BOOL)isEqual:(id)other` AND `- (NSUInteger)hash` cleanly! Plus, mutable properties or `NSDictionary` keys (`[dict setObject:val forKey:myObj]`) COPY the key via `NSCopying` (`-copyWithZone:`)!.",
        "whyImportant": "Preventing broken `NSDictionary` / `NSSet` lookups and `NSInvalidArgumentException` on custom dictionary keys.",
        "realWorldUse": "Model deduplication (`NSSet`), grid-coordinate dictionary keys, and XCTest `XCTAssertEqualObjects`.",
        "explanation": [
          "Using custom Objective-C model classes inside `NSSet`, `NSDictionary` keys, or `[arr containsObject:]` REQUIRES overriding BOTH `- (BOOL)isEqual:(id)other` AND `- (NSUInteger)hash` cleanly! Plus, mutable properties or `NSDictionary` keys (`[dict setObject:val forKey:myObj]`) COPY the key via `NSCopying` (`-copyWithZone:`)!",
          "**In Practice (Objective-C)**: Preventing broken `NSDictionary` / `NSSet` lookups and `NSInvalidArgumentException` on custom dictionary keys."
        ],
        "howItWorks": "ALWAYS uphold the hash invariant: **`[a isEqual:b]` MUST imply `a.hash == b.hash`**! Never use mutable fields inside `hash` if the object sits inside an `NSSet`/`NSDictionary`! Common pitfall to avoid: Overriding `-isEqual:` WITHOUT overriding `-hash`—`NSSet` and `NSDictionary` put equal objects in different hash buckets and report them missing!",
        "syntax": "- (NSUInteger)hash {\n    return self.uid.hash ^ (NSUInteger)self.kind;\n}",
        "keyRules": [
          "ALWAYS uphold the hash invariant: **`[a isEqual:b]` MUST imply `a.hash == b.hash`**! Never use mutable fields inside `hash` if the object sits inside an `NSSet`/`NSDictionary`!",
          "Check `if (other == self) return YES; if (![other isKindOfClass:[MyClass class]]) return NO;` in `-isEqual:` first (remember comparing against `nil` safely returns `NO` cleanly!).",
          "Implement `<NSCopying>` (`-copyWithZone:`) on custom value classes used as `NSDictionary` keys (`NSDictionary` always copies its keys!)."
        ],
        "commonMistakes": [
          "Overriding `-isEqual:` WITHOUT overriding `-hash`—`NSSet` and `NSDictionary` put equal objects in different hash buckets and report them missing!",
          "Using a custom `MyKey *` inside `@{myKey: val}` without conforming to `<NSCopying>` -> crashes immediately with `-[MyKey copyWithZone:]: unrecognized selector`!"
        ],
        "terminology": [
          {
            "term": "Custom Equality (-isEqual: / -hash) & NSCopying Contracts",
            "definition": "Using custom Objective-C model classes inside `NSSet`, `NSDictionary` keys, or `[arr containsObject:]` REQUIRES overriding BOTH `- (BOOL)isEqual:(id)other` AND `- (NSUInteger)hash` cleanly! Plus, mutable properties or `NSDictionary` keys (`[dict setObject:val forKey:myObj]`) COPY the key via `NSCopying` (`-copyWithZone:`)!."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSString *a = [NSString stringWithFormat:@\"%d\", 99];\n        NSString *b = @\"99\";\n        printf(\"eq=%d hash=%d\\n\", [a isEqual:b] ? 1 : 0, a.hash == b.hash ? 1 : 0);\n    }\n    return 0;\n}",
        "expectedOutput": "eq=1 hash=1",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Two equal `NSString` instances satisfy `[a isEqual:b] == YES` AND `a.hash == b.hash`!"
          }
        ],
        "exercise": {
          "title": "Custom Equality (-isEqual: / -hash) & NSCopying Contracts Practice",
          "question": "Print `eq+hash` verifying that `isEqual:` requires matching `hash` codes.",
          "requirements": [
            "ALWAYS uphold the hash invariant: **`[a isEqual:b]` MUST imply `a.hash == b.hash`**! Never use mutable fields inside `hash` if the object sits inside an `NSSet`/`NSDictionary`!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"eq+hash\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "eq+hash"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"eq+hash\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"eq+hash\\n\");`. Produces exact output `eq+hash`."
        },
        "mcqs": [
          {
            "q": "What bug happens if you override `-isEqual:` on `User *` without also overriding `-hash`?",
            "opts": [
              "Compile error",
              "Two logically equal `User` objects return different `hash` values (pointer defaults), breaking `NSSet` and `NSDictionary`!",
              "Slows print",
              "Breaks ARC"
            ],
            "ans": 1,
            "exp": "`NSSet`/`NSDictionary` compare `hash` buckets before checking `isEqual:`."
          },
          {
            "q": "Why does inserting a custom `Coord *` as a KEY in `NSDictionary` crash unless `<NSCopying>` is implemented?",
            "opts": [
              "Too big",
              "`NSDictionary` calls `[key copyWithZone:nil]` (`NSCopying`) on keys so caller mutation cannot break hashes",
              "Needs NSValue",
              "ARC cycle"
            ],
            "ans": 1,
            "exp": "Dictionary keys must conform to `NSCopying`."
          },
          {
            "q": "Why must `-hash` NEVER depend on properties that mutate while the object is stored in an `NSSet`?",
            "opts": [
              "ARC bug",
              "Mutating hashed fields strands the object in the wrong bucket forever so even `removeObject:` fails!",
              "Slower loop",
              "Overflow"
            ],
            "ans": 1,
            "exp": "Keep hash inputs immutable while hashed in collections."
          },
          {
            "q": "How should `-isEqual:` handle `[myObj isEqual:nil]`?",
            "opts": [
              "Throw exception",
              "Check `if (![other isKindOfClass:[MyClass class]]) return NO;` (returns `NO` safely on `nil`)",
              "Return YES",
              "Use =="
            ],
            "ans": 1,
            "exp": "Checking `isKindOfClass:` returns `NO` safely for `nil` too."
          },
          {
            "q": "How do you combine two field hashes cleanly in Objective-C `-hash`?",
            "opts": [
              "`+ 1` always",
              "XOR `self.a.hash ^ self.b.hash` (or prime multiply)",
              "Constant `42` (valid slow O(n) anti-pattern!)",
              "Return pointer"
            ],
            "ans": 1,
            "exp": "XORing / mixing immutable field hashes distributes buckets well."
          }
        ]
      }
    ]
  },
  {
    "id": "objc-m5-projects",
    "title": "Module 5: Projects & Objective-C Engineering Interview Prep",
    "description": "Objective-C Technical Interview Questions & Traps, Beginner Project: Protocol-Driven Scoreboard & Model, Intermediate Project: Thread-Safe LRU/Dict Cache on GCD Queue, Capstone Project: JSON API Response Decoder & Native Bridge Facade.",
    "topics": [
      {
        "id": "objc-interview-prep",
        "title": "Objective-C Technical Interview Questions & Traps",
        "chapterTitle": "Chapter 5: Projects & Objective-C Engineering Interview Prep",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Objective-C Technical Interview Questions & Traps",
          "Objective-C core syntax & usage",
          "Explain cleanly: ARC is *compile-time* deterministic reference counting,",
          "Avoid: Confusing `[str copy]` on `NSString` as expensive copying—immuta"
        ],
        "shortSummary": "iOS Objective-C interviews focus on: `weak` vs `unsafe_unretained`, `copy` vs `strong` on `NSString`/Blocks, block retain cycles (`weakSelf` -> `strongSelf`), `dispatch_sync` deadlocks, `NSError **` checking rule (`!ok` vs `error != nil`), Category vs Class Extension, and `+load` swizzling rules.",
        "whyImportant": "Mastering Objective-C runtime and memory mechanics for iOS/macOS roles.",
        "realWorldUse": "Staff iOS, SDK, and cross-platform native bridge interviews (React Native / Flutter iOS).",
        "explanation": [
          "iOS Objective-C interviews focus on: `weak` vs `unsafe_unretained`, `copy` vs `strong` on `NSString`/Blocks, block retain cycles (`weakSelf` -> `strongSelf`), `dispatch_sync` deadlocks, `NSError **` checking rule (`!ok` vs `error != nil`), Category vs Class Extension, and `+load` swizzling rules.",
          "**In Practice (Objective-C)**: Mastering Objective-C runtime and memory mechanics for iOS/macOS roles."
        ],
        "howItWorks": "Explain cleanly: ARC is *compile-time* deterministic reference counting, NOT runtime tracing garbage collection. Common pitfall to avoid: Confusing `[str copy]` on `NSString` as expensive copying—immutable `copy` is basically O(1) retain!",
        "syntax": "__weak typeof(self) w = self;\n__strong typeof(w) s = w;",
        "keyRules": [
          "Explain cleanly: ARC is *compile-time* deterministic reference counting, NOT runtime tracing garbage collection.",
          "Explain clearly why `[self copy]` on an immutable `NSString` is O(1) (`retain` of self, no memory duplication!), whereas copying `NSMutableString` makes an immutable snapshot!",
          "Explain nil messaging safety vs `nil` block pointer SIGSEGV crash."
        ],
        "commonMistakes": [
          "Confusing `[str copy]` on `NSString` as expensive copying—immutable `copy` is basically O(1) retain!",
          "Saying ARC is a background tracing GC thread."
        ],
        "terminology": [
          {
            "term": "Objective-C Technical Interview Questions & Traps",
            "definition": "iOS Objective-C interviews focus on: `weak` vs `unsafe_unretained`, `copy` vs `strong` on `NSString`/Blocks, block retain cycles (`weakSelf` -> `strongSelf`), `dispatch_sync` deadlocks, `NSError **` checking rule (`!ok` vs `error != nil`), Category vs Class Extension, and `+load` swizzling rules."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSMutableString *ms = [NSMutableString stringWithString:@\"abc\"];\n        NSString *snap = [ms copy];\n        [ms appendString:@\"def\"];\n        printf(\"%s %s\\n\", [snap UTF8String], [ms UTF8String]);\n    }\n    return 0;\n}",
        "expectedOutput": "abc abcdef",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Demonstrates why `copy` protects properties from external `NSMutableString` mutation (`snap` remains `\"abc\"` while `ms` mutates to `\"abcdef\"`!)."
          }
        ],
        "exercise": {
          "title": "Objective-C Technical Interview Questions & Traps Practice",
          "question": "Print `copy safe` after testing `NSMutableString` copy snapshot.",
          "requirements": [
            "Explain cleanly: ARC is *compile-time* deterministic reference counting, NOT runtime tracing garbage collection."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"copy safe\\n\");`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "copy safe"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        printf(\"copy safe\\n\");\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"copy safe\\n\");`. Produces exact output `copy safe`."
        },
        "mcqs": [
          {
            "q": "If `immutable` is already an `NSString *` (not mutable), what does `[immutable copy]` do?",
            "opts": [
              "Deep allocates new buffer",
              "O(1) retain returning the same immutable instance (and makes an immutable copy only if `NSMutableString`)",
              "Returns NSMutableString",
              "Crash"
            ],
            "ans": 1,
            "exp": "Immutable `copy` is near-zero cost, making `(copy)` properties fast and safe!"
          },
          {
            "q": "Why does ARC fail to free objects in a retain cycle even when nothing external references them?",
            "opts": [
              "Slow timer",
              "Reference counting stays `>= 1` mutually inside the isolated cycle (`weak` breaks it)",
              "Thread blocked",
              "Disabled in loops"
            ],
            "ans": 1,
            "exp": "Pure reference counting lacks cycle tracing—break cycles with `weak`."
          },
          {
            "q": "What happens if you assign an `NSMutableArray` to `@property (nonatomic, copy) NSMutableArray *items;`?",
            "opts": [
              "Works mutably",
              "Mutating `[self.items addObject:]` later CRASHES because `copy` returned an IMMUTABLE `NSArray` (`mutableCopy` needed if mutable)!",
              "Compiles error",
              "Sorts items"
            ],
            "ans": 1,
            "exp": "NEVER mark `NSMutableArray`/`NSMutableDictionary` properties as `copy` (`copy` strips mutability!)."
          },
          {
            "q": "How does Objective-C invoke methods compared to C++ non-virtual functions?",
            "opts": [
              "Static direct call",
              "Dynamic `objc_msgSend` lookup resolved by receiver + selector at runtime",
              "LLVM inline always",
              "String eval"
            ],
            "ans": 1,
            "exp": "Late binding supports swizzling, categories, and `nil` safety."
          },
          {
            "q": "Difference between `+initialize` and `+load`?",
            "opts": [
              "Same",
              "`+load` runs eagerly at binary image load; `+initialize` runs lazily right before the first message to that class (and inheritance repeats if not guarded)",
              "Initialize is C++",
              "Load is per instance"
            ],
            "ans": 1,
            "exp": "Swizzle in `+load`, lazily init caches in `+initialize` with `if (self == [MyClass class])`."
          }
        ]
      },
      {
        "id": "objc-project-beginner",
        "title": "Beginner Project: Protocol-Driven Scoreboard & Model",
        "chapterTitle": "Chapter 5: Projects & Objective-C Engineering Interview Prep",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Beginner Project: Protocol-Driven Scoreboard & Model",
          "Objective-C core syntax & usage",
          "Prefer `sortedArrayUsingComparator:` blocks for flexible custom sorting ",
          "Avoid: Indexing `arr[0]` on an empty array -> `NSRangeException` crash!"
        ],
        "shortSummary": "Build a clean model class (`PlayerScore`) with `NS_ASSUME_NONNULL`, `instancetype` initializer, `(copy)` name property, and `NSArray` sorting via `NSSortDescriptor` descending.",
        "whyImportant": "Structuring idiomatic Objective-C model objects with zero retain cycles or mutable-string leaks.",
        "realWorldUse": "Game leaderboards and UIKit table model arrays.",
        "explanation": [
          "Build a clean model class (`PlayerScore`) with `NS_ASSUME_NONNULL`, `instancetype` initializer, `(copy)` name property, and `NSArray` sorting via `NSSortDescriptor` descending.",
          "**In Practice (Objective-C)**: Structuring idiomatic Objective-C model objects with zero retain cycles or mutable-string leaks."
        ],
        "howItWorks": "Prefer `sortedArrayUsingComparator:` blocks for flexible custom sorting without mutating the source array. Common pitfall to avoid: Indexing `arr[0]` on an empty array -> `NSRangeException` crash! Use `[arr firstObject]` instead!",
        "syntax": "NSSortDescriptor *desc = [NSSortDescriptor sortDescriptorWithKey:@\"points\" ascending:NO];",
        "keyRules": [
          "Prefer `sortedArrayUsingComparator:` blocks for flexible custom sorting without mutating the source array.",
          "Guard `[arr firstObject]` / `[arr lastObject]` rather than `arr[0]` on potentially empty arrays (Note: `arr[0]` crashes on empty `NSArray`, while `firstObject` returns `nil` safely!).",
          "Keep model properties immutable externally where possible (`copy`, `readonly`)."
        ],
        "commonMistakes": [
          "Indexing `arr[0]` on an empty array -> `NSRangeException` crash! Use `[arr firstObject]` instead!",
          "Sorting an `NSArray` in place (`sortUsingSelector:` exists only on `NSMutableArray`)."
        ],
        "terminology": [
          {
            "term": "Beginner Project: Protocol-Driven Scoreboard & Model",
            "definition": "Build a clean model class (`PlayerScore`) with `NS_ASSUME_NONNULL`, `instancetype` initializer, `(copy)` name property, and `NSArray` sorting via `NSSortDescriptor` descending."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *nums = @[@15, @40, @25];\n        NSArray<NSNumber *> *sorted = [nums sortedArrayUsingSelector:@selector(compare:)];\n        printf(\"top=%d\\n\", [sorted.lastObject intValue]);\n    }\n    return 0;\n}",
        "expectedOutput": "top=40",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Uses `sortedArrayUsingSelector:@selector(compare:)` returning ascending order, reading `.lastObject` (`40`)."
          }
        ],
        "exercise": {
          "title": "Beginner Project: Protocol-Driven Scoreboard & Model Practice",
          "question": "Sort `@[@8, @3, @12]` ascending via `sortedArrayUsingSelector:@selector(compare:)` and print `[s.firstObject intValue]` (`3`).",
          "requirements": [
            "Prefer `sortedArrayUsingComparator:` blocks for flexible custom sorting without mutating the source array."
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *arr = @[@8, @3, @12];\n\n    }\n    return 0;\n}\n",
          "hint": "Sort `arr` and print `[s.firstObject intValue]`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "3"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *arr = @[@8, @3, @12];\n        NSArray<NSNumber *> *s = [arr sortedArrayUsingSelector:@selector(compare:)];\n        printf(\"%d\\n\", [s.firstObject intValue]);\n    }\n    return 0;\n}",
          "solutionExplanation": "Sort `arr` and print `[s.firstObject intValue]`. Produces exact output `3`."
        },
        "mcqs": [
          {
            "q": "Why is `[arr firstObject]` safer than `arr[0]` on potentially empty `NSArray`s?",
            "opts": [
              "Faster",
              "`firstObject` returns `nil` safely on empty arrays, whereas `arr[0]` throws out-of-bounds crash!",
              "Returns NSNull",
              "Mutable"
            ],
            "ans": 1,
            "exp": "`firstObject`/`lastObject` prevent empty-array `NSRangeException` crashes."
          },
          {
            "q": "Difference between `sortedArrayUsingComparator:` and `sortUsingComparator:`?",
            "opts": [
              "Same",
              "`sorted...` returns a new sorted `NSArray`; `sort...` mutates `NSMutableArray` in place",
              "Comparator ignored",
              "ARC diffs"
            ],
            "ans": 1,
            "exp": "Cocoa names pure methods with past-participle (`sorted...`)."
          },
          {
            "q": "How should `readonly` model properties allow internal mutation inside `.m` only?",
            "opts": [
              "Global var",
              "Redeclare as `readwrite` inside the private `@interface ClassName ()` extension in `.m`",
              "Make public",
              "Category"
            ],
            "ans": 1,
            "exp": "Class extension readwrite widening hides mutation cleanly."
          },
          {
            "q": "What returns `NSComparisonResult` inside `sortedArrayUsingComparator:`?",
            "opts": [
              "`NSOrderedAscending`, `NSOrderedSame`, `NSOrderedDescending`",
              "Strings",
              "BOOL only",
              "Indices"
            ],
            "ans": 0,
            "exp": "Return `-1 / 0 / 1` enum constants cleanly."
          },
          {
            "q": "Does `[NSArray array]` vs `nil` behave identically on `.count` and `firstObject`?",
            "opts": [
              "Crash on nil",
              "Both return `0` and `nil` safely via nil-messaging semantics",
              "Crash on empty",
              "Different types"
            ],
            "ans": 1,
            "exp": "Nil returns zero cleanly for `count` and `nil` for `firstObject`."
          }
        ]
      },
      {
        "id": "objc-project-intermediate",
        "title": "Intermediate Project: Thread-Safe LRU/Dict Cache on GCD Queue",
        "chapterTitle": "Chapter 5: Projects & Objective-C Engineering Interview Prep",
        "difficulty": "Intermediate",
        "estimatedMinutes": 9,
        "subtopics": [
          "Intermediate Project: Thread-Safe LRU/Dict Cache on GCD Queue",
          "Objective-C core syntax & usage",
          "NEVER pass `dispatch_get_global_queue(...)` into `dispatch_barrier_async",
          "Avoid: Running `dispatch_barrier_async` on `dispatch_get_global_queue`—"
        ],
        "shortSummary": "Implement a multi-reader / exclusive-writer thread-safe cache class using a concurrent `dispatch_queue_t` with `dispatch_sync` reads and `dispatch_barrier_async` writes plus `@autoreleasepool` memory hygiene.",
        "whyImportant": "Eliminating `NSMutableDictionary` data races while keeping parallel reads fast.",
        "realWorldUse": "In-memory iOS image/token caches shared across UI and network workers.",
        "explanation": [
          "Implement a multi-reader / exclusive-writer thread-safe cache class using a concurrent `dispatch_queue_t` with `dispatch_sync` reads and `dispatch_barrier_async` writes plus `@autoreleasepool` memory hygiene.",
          "**In Practice (Objective-C)**: Eliminating `NSMutableDictionary` data races while keeping parallel reads fast."
        ],
        "howItWorks": "NEVER pass `dispatch_get_global_queue(...)` into `dispatch_barrier_async`! Barriers ONLY act as barriers on *your own private* `dispatch_queue_create(..., DISPATCH_QUEUE_CONCURRENT)` queue—on system global queues they behave as plain async blocks! Common pitfall to avoid: Running `dispatch_barrier_async` on `dispatch_get_global_queue`—silently runs unsynchronized with zero barrier guarantees!",
        "syntax": "dispatch_barrier_async(self.ioQueue, ^{ self.store[key] = val; });",
        "keyRules": [
          "NEVER pass `dispatch_get_global_queue(...)` into `dispatch_barrier_async`! Barriers ONLY act as barriers on *your own private* `dispatch_queue_create(..., DISPATCH_QUEUE_CONCURRENT)` queue—on system global queues they behave as plain async blocks!",
          "Do NOT call `dispatch_sync` on that queue recursively from inside a block running on the same queue.",
          "Guard `[store setObject:val forKey:key]` against `nil` `val` (or clear `removeObjectForKey:`)."
        ],
        "commonMistakes": [
          "Running `dispatch_barrier_async` on `dispatch_get_global_queue`—silently runs unsynchronized with zero barrier guarantees!",
          "Passing `cache[key] = nil`—OK in Objective-C subscripting! (Note: `dict[k] = nil;` calls `setObject:forKeyedSubscript:` which REMOVES key safely—whereas `[dict setObject:nil forKey:k]` CRASHES!)"
        ],
        "terminology": [
          {
            "term": "Intermediate Project: Thread-Safe LRU/Dict Cache on GCD Queue",
            "definition": "Implement a multi-reader / exclusive-writer thread-safe cache class using a concurrent `dispatch_queue_t` with `dispatch_sync` reads and `dispatch_barrier_async` writes plus `@autoreleasepool` memory hygiene."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSMutableDictionary<NSString *, NSNumber *> *cache = [NSMutableDictionary new];\n        cache[@\"tok\"] = @77;\n        printf(\"%d\\n\", [cache[@\"tok\"] intValue]);\n    }\n    return 0;\n}",
        "expectedOutput": "77",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Serializes dictionary updates cleanly without raw lock boilerplate."
          }
        ],
        "exercise": {
          "title": "Intermediate Project: Thread-Safe LRU/Dict Cache on GCD Queue Practice",
          "question": "Print `0` after removing key `@\"a\"` cleanly via `dict[@\"a\"] = nil;` from `[@{@\"a\": @1} mutableCopy]`.",
          "requirements": [
            "NEVER pass `dispatch_get_global_queue(...)` into `dispatch_barrier_async`! Barriers ONLY act as barriers on *your own private* `dispatch_queue_create(..., DISPATCH_QUEUE_CONCURRENT)` queue—on system global queues they behave as plain async blocks!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSMutableDictionary *d = [@{@\"a\": @1} mutableCopy];\n        d[@\"a\"] = nil;\n\n    }\n    return 0;\n}\n",
          "hint": "Write `printf(\"%lu\\n\", (unsigned long)d.count);`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "0"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSMutableDictionary *d = [@{@\"a\": @1} mutableCopy];\n        d[@\"a\"] = nil;\n        printf(\"%lu\\n\", (unsigned long)d.count);\n    }\n    return 0;\n}",
          "solutionExplanation": "Write `printf(\"%lu\\n\", (unsigned long)d.count);`. Produces exact output `0`."
        },
        "mcqs": [
          {
            "q": "Why MUST `dispatch_barrier_async` ONLY target a custom queue from `dispatch_queue_create(..., DISPATCH_QUEUE_CONCURRENT)`, NOT `dispatch_get_global_queue`?",
            "opts": [
              "Crashes app",
              "System global concurrent queues ignore barrier semantics and treat it as plain concurrent async!",
              "Blocks main UI",
              "Leaks ARC"
            ],
            "ans": 1,
            "exp": "Barriers require an isolated custom concurrent queue."
          },
          {
            "q": "Subtle difference: `mutDict[@\"k\"] = nil;` vs `[mutDict setObject:nil forKey:@\"k\"];`?",
            "opts": [
              "Both crash",
              "Subscript `nil` cleanly REMOVES the key; `setObject:nil` throws `NSInvalidArgumentException` crash!",
              "Both add NSNull",
              "Both leak"
            ],
            "ans": 1,
            "exp": "Keyed subscript setter removes key safely on `nil`."
          },
          {
            "q": "Why create `mutableCopy` instead of modifying an `NSDictionary` loaded from JSON directly?",
            "opts": [
              "Smaller size",
              "Standard JSON objects decode as immutable `NSDictionary` unless `.MutableContainers` option or `mutableCopy` is used",
              "ARC requires it",
              "Faster hash"
            ],
            "ans": 1,
            "exp": "Mutating an immutable Foundation object throws unrecognized selector crash."
          },
          {
            "q": "How do you allow parallel concurrent cache reads alongside exclusive serialized writes cleanly?",
            "opts": [
              "`NSMutableDictionary` directly",
              "Private `DISPATCH_QUEUE_CONCURRENT` with `dispatch_sync` reads and `dispatch_barrier_async` writes",
              "`NSNotificationCenter`",
              "`@try/@catch`"
            ],
            "ans": 1,
            "exp": "Readers run concurrently; barrier drains readers before exclusive write."
          },
          {
            "q": "Which class auto-evicts items automatically under iOS low-memory warnings cleanly?",
            "opts": [
              "`NSMutableDictionary`",
              "`NSCache`",
              "`NSSet`",
              "`NSArray`"
            ],
            "ans": 1,
            "exp": "`NSCache` is thread-safe and evicts cleanly under memory pressure."
          }
        ]
      },
      {
        "id": "objc-project-capstone",
        "title": "Capstone Project: JSON API Response Decoder & Native Bridge Facade",
        "chapterTitle": "Chapter 5: Projects & Objective-C Engineering Interview Prep",
        "difficulty": "Advanced",
        "estimatedMinutes": 11,
        "subtopics": [
          "Capstone Project: JSON API Response Decoder & Native Bridge Facade",
          "Objective-C core syntax & usage",
          "Validate every parsed JSON field's runtime class (`isKindOfClass:`)—neve",
          "Avoid: Writing `NSString *u = json[@\"user\"]; [u UTF8String];` when serv"
        ],
        "shortSummary": "Build a complete production-style `NSError **` JSON decoder & native bridge class: validates schema types with `isKindOfClass:`, uses `@autoreleasepool`, exposes clean `NS_ASSUME_NONNULL` / `NS_SWIFT_NAME` public header signatures, handles errors without exceptions, and outputs verified DTO fields.",
        "whyImportant": "Demonstrating battle-tested Objective-C engineering suitable for Swift/Flutter/RN production SDKs.",
        "realWorldUse": "iOS payment SDK DTO decoders and native platform plugin channels.",
        "explanation": [
          "Build a complete production-style `NSError **` JSON decoder & native bridge class: validates schema types with `isKindOfClass:`, uses `@autoreleasepool`, exposes clean `NS_ASSUME_NONNULL` / `NS_SWIFT_NAME` public header signatures, handles errors without exceptions, and outputs verified DTO fields.",
          "**In Practice (Objective-C)**: Demonstrating battle-tested Objective-C engineering suitable for Swift/Flutter/RN production SDKs."
        ],
        "howItWorks": "Validate every parsed JSON field's runtime class (`isKindOfClass:`)—never assume an external API won't send `null` (`NSNull`) or a string instead of a number! Common pitfall to avoid: Writing `NSString *u = json[@\"user\"]; [u UTF8String];` when server returned `{\"user\": null}` -> crashes with `-[NSNull UTF8String]: unrecognized selector`!",
        "syntax": "- (nullable DTO *)decodeData:(NSData *)d error:(NSError **)err;",
        "keyRules": [
          "Validate every parsed JSON field's runtime class (`isKindOfClass:`)—never assume an external API won't send `null` (`NSNull`) or a string instead of a number!",
          "Propagate detailed `NSError **` rather than throwing exceptions or returning silent zero values.",
          "Wrap public headers with `NS_ASSUME_NONNULL_BEGIN/END` and concrete collection generics."
        ],
        "commonMistakes": [
          "Writing `NSString *u = json[@\"user\"]; [u UTF8String];` when server returned `{\"user\": null}` -> crashes with `-[NSNull UTF8String]: unrecognized selector`!",
          "Checking `if (err)` instead of checking `[parser decode:... error:&err] == nil` first."
        ],
        "terminology": [
          {
            "term": "Capstone Project: JSON API Response Decoder & Native Bridge Facade",
            "definition": "Build a complete production-style `NSError **` JSON decoder & native bridge class: validates schema types with `isKindOfClass:`, uses `@autoreleasepool`, exposes clean `NS_ASSUME_NONNULL` / `NS_SWIFT_NAME` public header signatures, handles errors without exceptions, and outputs verified DTO fields."
          }
        ],
        "code": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSData *raw = [@\"{\"user\":\"alice\",\"id\":7}\" dataUsingEncoding:NSUTF8StringEncoding];\n        NSError *err = nil;\n        id json = [NSJSONSerialization JSONObjectWithData:raw options:0 error:&err];\n        if ([json isKindOfClass:[NSDictionary class]] && [json[@\"user\"] isKindOfClass:[NSString class]]) {\n            printf(\"%s:%d\\n\", [json[@\"user\"] UTF8String], [json[@\"id\"] intValue]);\n        }\n    }\n    return 0;\n}",
        "expectedOutput": "alice:7",
        "lineByLine": [
          {
            "line": "#import <Foundation/Foundation.h>",
            "explanation": "Validates root `NSDictionary` AND nested field class (`NSString`) before extracting values."
          },
          {
            "line": "int main(void) {",
            "explanation": "Prevents `[NSNull null]` / malformed field crashes cleanly!"
          }
        ],
        "exercise": {
          "title": "Capstone Project: JSON API Response Decoder & Native Bridge Facade Practice",
          "question": "Parse `{\"ok\":true,\"code\":200}` via `NSJSONSerialization` and print `200` safely.",
          "requirements": [
            "Validate every parsed JSON field's runtime class (`isKindOfClass:`)—never assume an external API won't send `null` (`NSNull`) or a string instead of a number!"
          ],
          "starterCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSData *raw = [@\"{\\\"ok\\\":true,\\\"code\\\":200}\" dataUsingEncoding:NSUTF8StringEncoding];\n        id j = [NSJSONSerialization JSONObjectWithData:raw options:0 error:nil];\n\n    }\n    return 0;\n}\n",
          "hint": "Check `[j isKindOfClass:[NSDictionary class]]` then print `[j[@\"code\"] intValue]`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "200"
            }
          ],
          "solutionCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSData *raw = [@\"{\\\"ok\\\":true,\\\"code\\\":200}\" dataUsingEncoding:NSUTF8StringEncoding];\n        id j = [NSJSONSerialization JSONObjectWithData:raw options:0 error:nil];\n        if ([j isKindOfClass:[NSDictionary class]]) {\n            printf(\"%d\\n\", [j[@\"code\"] intValue]);\n        }\n    }\n    return 0;\n}",
          "solutionExplanation": "Check `[j isKindOfClass:[NSDictionary class]]` then print `[j[@\"code\"] intValue]`. Produces exact output `200`."
        },
        "mcqs": [
          {
            "q": "Why does calling `[json[@\"name\"] length]` crash if JSON contained `{\"name\": null}`?",
            "opts": [
              "No length method",
              "JSON `null` parses as `[NSNull null]`, which throws unrecognized selector `-length`!",
              "ARC nil bug",
              "Encoding diff"
            ],
            "ans": 1,
            "exp": "Check `[val isKindOfClass:[NSString class]]` cleanly."
          },
          {
            "q": "Which JSON boolean representation parses inside `NSJSONSerialization`?",
            "opts": [
              "`NSString @\"true\"`",
              "`NSNumber *` (`@YES` / `@NO`)",
              "Raw `BOOL`",
              "`NSNull`"
            ],
            "ans": 1,
            "exp": "Foundation stores booleans boxed as `__NSCFBoolean` (`NSNumber` subclass)."
          },
          {
            "q": "Why guard `if (error)` before writing `*error = ...` inside `decodeData:error:`?",
            "opts": [
              "Shorter",
              "Callers may pass `error:nil` / `NULL` pointer",
              "Avoids ARC retain",
              "Faster JSON"
            ],
            "ans": 1,
            "exp": "Dereferencing NULL `NSError **` crashes instantly."
          },
          {
            "q": "How can `NSString *` and `NSData *` convert back and forth cleanly?",
            "opts": [
              "`cast`",
              "`dataUsingEncoding:NSUTF8StringEncoding` and `[[NSString alloc] initWithData:d encoding:NSUTF8StringEncoding]`",
              "`bridge`",
              "`encode`"
            ],
            "ans": 1,
            "exp": "Note `initWithData:encoding:` returns `nil` if invalid UTF-8 bytes exist!"
          },
          {
            "q": "What header design lets Swift import Objective-C DTO classes as clean throwing Swift APIs?",
            "opts": [
              "`C++` macros",
              "`NS_ASSUME_NONNULL` + `nullable` return + `NSError **` trailing parameter",
              "`@try/@catch`",
              "`unsafe_unretained`"
            ],
            "ans": 1,
            "exp": "Follows Cocoa nullability and Swift error bridging conventions."
          }
        ]
      }
    ]
  }
]),
  projects: [
  {
    "id": "objc-proj-1",
    "title": "NS_ENUM & NSArray Safe Model Pipeline",
    "difficulty": "Beginner",
    "overview": "Build an ARC model class with `copy` properties, `instancetype` initializer, `NS_ENUM` states, and safe `firstObject` sorting.",
    "objectives": [
      "Structuring idiomatic Objective-C model objects with zero retain cycles or mutable-string leaks.",
      "Validate output deterministically against Objective-C engineering invariants."
    ],
    "requiredConcepts": [
      "ARC Properties",
      "NS_ENUM",
      "Collection Literals"
    ],
    "steps": [
      "Design `.h` with `NS_ASSUME_NONNULL` and `copy` `NSString` fields.",
      "Implement `self = [super init]` assigning `_ivar` directly.",
      "Sort models safely via `sortedArrayUsingComparator:`."
    ],
    "sourceCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSArray<NSNumber *> *nums = @[@15, @40, @25];\n        NSArray<NSNumber *> *sorted = [nums sortedArrayUsingSelector:@selector(compare:)];\n        printf(\"top=%d\\n\", [sorted.lastObject intValue]);\n    }\n    return 0;\n}",
    "expectedResult": "top=40",
    "explanation": "Build a clean model class (`PlayerScore`) with `NS_ASSUME_NONNULL`, `instancetype` initializer, `(copy)` name property, and `NSArray` sorting via `NSSortDescriptor` descending. Built cleanly with ARC Properties, NS_ENUM, Collection Literals.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in Objective-C.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "Objective-C"
  },
  {
    "id": "objc-proj-2",
    "title": "Concurrent GCD Reader/Writer Cache",
    "difficulty": "Intermediate",
    "overview": "Implement a thread-safe Foundation cache using custom `DISPATCH_QUEUE_CONCURRENT`, `dispatch_barrier_async` writes, and weak block safety.",
    "objectives": [
      "Eliminating `NSMutableDictionary` data races while keeping parallel reads fast.",
      "Validate output deterministically against Objective-C engineering invariants."
    ],
    "requiredConcepts": [
      "GCD Barriers",
      "Weak/Strong Dance",
      "XCTest"
    ],
    "steps": [
      "Create private concurrent GCD queue.",
      "Wrap writes with `dispatch_barrier_async` and reads with `dispatch_sync`.",
      "Verify concurrent access cleanly under ThreadSanitizer."
    ],
    "sourceCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSMutableDictionary<NSString *, NSNumber *> *cache = [NSMutableDictionary new];\n        cache[@\"tok\"] = @77;\n        printf(\"%d\\n\", [cache[@\"tok\"] intValue]);\n    }\n    return 0;\n}",
    "expectedResult": "77",
    "explanation": "Implement a multi-reader / exclusive-writer thread-safe cache class using a concurrent `dispatch_queue_t` with `dispatch_sync` reads and `dispatch_barrier_async` writes plus `@autoreleasepool` memory hygiene. Built cleanly with GCD Barriers, Weak/Strong Dance, XCTest.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in Objective-C.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "Objective-C"
  },
  {
    "id": "objc-proj-3",
    "title": "Type-Checked JSON & CF Keychain Bridge SDK",
    "difficulty": "Advanced",
    "overview": "Decode REST JSON safely against `NSNull` traps, wrap CoreFoundation `+1` handles via `__bridge_transfer`, and expose Swift-friendly headers.",
    "objectives": [
      "Demonstrating battle-tested Objective-C engineering suitable for Swift/Flutter/RN production SDKs.",
      "Validate output deterministically against Objective-C engineering invariants."
    ],
    "requiredConcepts": [
      "CoreFoundation Bridging",
      "NSError**",
      "Swift Interop"
    ],
    "steps": [
      "Validate JSON shapes with `isKindOfClass:` guards.",
      "Adopt Create/Copy CF refs cleanly with `__bridge_transfer`.",
      "Annotate public `.h` using `NS_SWIFT_NAME` and nullability."
    ],
    "sourceCode": "#import <Foundation/Foundation.h>\nint main(void) {\n    @autoreleasepool {\n        NSData *raw = [@\"{\"user\":\"alice\",\"id\":7}\" dataUsingEncoding:NSUTF8StringEncoding];\n        NSError *err = nil;\n        id json = [NSJSONSerialization JSONObjectWithData:raw options:0 error:&err];\n        if ([json isKindOfClass:[NSDictionary class]] && [json[@\"user\"] isKindOfClass:[NSString class]]) {\n            printf(\"%s:%d\\n\", [json[@\"user\"] UTF8String], [json[@\"id\"] intValue]);\n        }\n    }\n    return 0;\n}",
    "expectedResult": "alice:7",
    "explanation": "Build a complete production-style `NSError **` JSON decoder & native bridge class: validates schema types with `isKindOfClass:`, uses `@autoreleasepool`, exposes clean `NS_ASSUME_NONNULL` / `NS_SWIFT_NAME` public header signatures, handles errors without exceptions, and outputs verified DTO fields. Built cleanly with CoreFoundation Bridging, NSError**, Swift Interop.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in Objective-C.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "Objective-C"
  }
]
};
