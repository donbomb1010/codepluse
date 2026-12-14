import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2AssemblyCourse: FullCourseReplacement = {
  modules: buildRichCourseModules("Assembly", "simulated", [
  {
    "id": "asm-m1-foundations",
    "title": "Module 1: CPU Architecture, Registers, Data Sizes & Syscalls",
    "description": "Introduction, ISA Layers & Why Assembly Matters, x86-64 Registers, Sub-Register Widths & Zero-Extension Rule, Memory Addressing, Little-Endian & Memory Sizes, ALU Arithmetic, Bitwise Ops & Fast LEA Addressing.",
    "topics": [
      {
        "id": "asm-intro-usecases",
        "title": "Introduction, ISA Layers & Why Assembly Matters",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Beginner",
        "estimatedMinutes": 6,
        "subtopics": [
          "Introduction, ISA Layers & Why Assembly Matters",
          "Assembly core syntax & usage",
          "Always know whether code uses **Intel syntax** (`mov rax, rbx` — NASM/MA",
          "Avoid: Reading `mov eax, ebx` backwards (confusing AT&T `src, dst` with"
        ],
        "shortSummary": "Assembly language provides a human-readable 1-to-1 mnemonic mapping (`mov`, `add`, `cmp`, `jmp`) onto machine opcodes executed directly by CPU cores.",
        "whyImportant": "Debugging crash dumps, writing OS bootloaders/context switches, ultra-hot SIMD codecs, and reverse engineering.",
        "realWorldUse": "Linux kernel entry code, FFmpeg AVX2/NEON video kernels, JIT compilers, and embedded firmware startup.",
        "explanation": [
          "Assembly language provides a human-readable 1-to-1 mnemonic mapping (`mov`, `add`, `cmp`, `jmp`) onto machine opcodes executed directly by CPU cores. Mastering x86-64 and ARM64 assembly clarifies calling conventions, stack frames, compiler optimizations, SIMD vectorization, and systems security.",
          "**In Practice (Assembly)**: Debugging crash dumps, writing OS bootloaders/context switches, ultra-hot SIMD codecs, and reverse engineering."
        ],
        "howItWorks": "Always know whether code uses **Intel syntax** (`mov rax, rbx` — NASM/MASM/Godbolt Intel) vs **AT&T syntax** (`movq %rbx, %rax` — `%reg`, `$imm`, reversed operands!). Common pitfall to avoid: Reading `mov eax, ebx` backwards (confusing AT&T `src, dst` with Intel `dst, src`!).",
        "syntax": "; x86-64 NASM Intel syntax: dst, src\nmov rax, 42",
        "keyRules": [
          "Always know whether code uses **Intel syntax** (`mov rax, rbx` — NASM/MASM/Godbolt Intel) vs **AT&T syntax** (`movq %rbx, %rax` — `%reg`, `$imm`, reversed operands!).",
          "Assembly instructions execute linearly unless redirected by branches, calls, traps/syscalls, or interrupts.",
          "Registers are CPU-internal storage (~sub-nanosecond); RAM loads take hundreds of cycles unless L1-cached."
        ],
        "commonMistakes": [
          "Reading `mov eax, ebx` backwards (confusing AT&T `src, dst` with Intel `dst, src`!).",
          "Exiting `main` in raw bare-metal ASM without calling `sys_exit` (`syscall` 60), falling off into invalid memory and segfaulting!"
        ],
        "terminology": [
          {
            "term": "Introduction, ISA Layers & Why Assembly Matters",
            "definition": "Assembly language provides a human-readable 1-to-1 mnemonic mapping (`mov`, `add`, `cmp`, `jmp`) onto machine opcodes executed directly by CPU cores."
          }
        ],
        "code": "; Intel syntax (x86-64 Linux NASM)\nmov rax, 60      ; sys_exit syscall\nmov rdi, 0       ; exit status 0\nsyscall          ; trap to kernel",
        "expectedOutput": "Exit code 0",
        "lineByLine": [
          {
            "line": "; Intel syntax (x86-64 Linux NASM)",
            "explanation": "Intel syntax puts destination FIRST (`mov dst, src`); AT&T puts destination LAST (`movq $60, %rax`)."
          },
          {
            "line": "mov rax, 60      ; sys_exit syscall",
            "explanation": "Loads Linux x86-64 syscall number `60` (`sys_exit`) into `rax` and exit code `0` into `rdi`."
          }
        ],
        "exercise": {
          "title": "Introduction, ISA Layers & Why Assembly Matters Practice",
          "question": "Print `ISA` or load `mov rax, 10` leaving `rax=10`.",
          "requirements": [
            "Always know whether code uses **Intel syntax** (`mov rax, rbx` — NASM/MASM/Godbolt Intel) vs **AT&T syntax** (`movq %rbx, %rax` — `%reg`, `$imm`, reversed operands!)."
          ],
          "starterCode": "; Intel syntax x86-64\nmov rax, 10\n",
          "hint": "Use `mov rax, 10` to load 10 into `rax`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rax=10"
            }
          ],
          "solutionCode": "mov rax, 10\n; rax == 10",
          "solutionExplanation": "Use `mov rax, 10` to load 10 into `rax`. Produces exact output `rax=10`."
        },
        "mcqs": [
          {
            "q": "In Intel syntax (`mov rax, rbx`), which register gets overwritten?",
            "opts": [
              "`rbx`",
              "`rax` (destination is FIRST in Intel syntax; AT&T reverses operand order!)",
              "Both",
              "Neither"
            ],
            "ans": 1,
            "exp": "Intel is `op dst, src`; AT&T is `op src, dst`."
          },
          {
            "q": "How does AT&T syntax distinguish registers and immediate constants visually?",
            "opts": [
              "`@` and `#`",
              "`%` prefix on registers (`%rax`) and `$` on immediates (`$42`)",
              "`$` registers",
              "Quotes"
            ],
            "ans": 1,
            "exp": "AT&T marks registers `%` and literals `$`."
          },
          {
            "q": "Why do raw Linux assembly programs invoke `syscall` 60 (`sys_exit`) at completion?",
            "opts": [
              "Flushes cache",
              "Without exiting via OS syscall, CPU instruction pointer (`rip`) executes straight past code bytes into `SIGSEGV`!",
              "Clears registers",
              "Enables 64-bit"
            ],
            "ans": 1,
            "exp": "There is no implicit C `return` cleanup unless called by CRT."
          },
          {
            "q": "Why is accessing CPU registers far faster than RAM variables?",
            "opts": [
              "Larger width",
              "Registers reside directly inside CPU core pipelines (~0-1 cycle vs ~100-300 cycle DRAM miss)",
              "Encrypted",
              "Cached on SSD"
            ],
            "ans": 1,
            "exp": "Register file has direct execution unit wiring."
          },
          {
            "q": "Which tool turns human `.asm` mnemonics into binary machine code bytes?",
            "opts": [
              "Linker only",
              "Assembler (e.g. `nasm`, `gas`/`as`)",
              "Interpreter",
              "Preprocessor"
            ],
            "ans": 1,
            "exp": "Assembler emits object machine code (`.o`), then linker (`ld`) builds ELF/Mach-O."
          }
        ]
      },
      {
        "id": "asm-registers-syscall",
        "title": "x86-64 Registers, Sub-Register Widths & Zero-Extension Rule",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "x86-64 Registers, Sub-Register Widths & Zero-Extension Rule",
          "Assembly core syntax & usage",
          "32-bit writes (`eax`, `ecx`, `r8d`) zero-extend into full 64-bit registe",
          "Avoid: Writing `mov al, 5` expecting `rax` upper 56 bits to become zero"
        ],
        "shortSummary": "x86-64 exposes 16 general-purpose 64-bit registers (`rax..r15`), each sliced cleanly into smaller widths: 64-bit `rax`, 32-bit `eax`, 16-bit `ax`, and 8-bit `al`/`ah`.",
        "whyImportant": "Understanding why compilers emit `xor eax, eax` (`2 bytes`) instead of `mov rax, 0` (`7-10 bytes`) to zero 64-bit `rax`!",
        "realWorldUse": "Code density optimization and eliminating false upper-bit dependencies (`movzx`).",
        "explanation": [
          "x86-64 exposes 16 general-purpose 64-bit registers (`rax..r15`), each sliced cleanly into smaller widths: 64-bit `rax`, 32-bit `eax`, 16-bit `ax`, and 8-bit `al`/`ah`. CRUCIAL CPU RULE: writing a 32-bit register like `mov eax, 5` automatically *zero-extends* all upper 32 bits of `rax` to `0`, whereas writing 16-bit `ax` or 8-bit `al` leaves upper bits untouched!",
          "**In Practice (Assembly)**: Understanding why compilers emit `xor eax, eax` (`2 bytes`) instead of `mov rax, 0` (`7-10 bytes`) to zero 64-bit `rax`!"
        ],
        "howItWorks": "32-bit writes (`eax`, `ecx`, `r8d`) zero-extend into full 64-bit registers automatically! Common pitfall to avoid: Writing `mov al, 5` expecting `rax` upper 56 bits to become zero—upper 56 bits hold leftover garbage!",
        "syntax": "xor eax, eax   ; zeroes FULL 64-bit rax cleanly in 2 bytes!",
        "keyRules": [
          "32-bit writes (`eax`, `ecx`, `r8d`) zero-extend into full 64-bit registers automatically!",
          "8/16-bit writes (`al`, `ax`) preserve upper bits AND can incur partial-register stalls on older/some microarchitectures—prefer `movzx eax, byte [mem]`!",
          "Know special architectural roles: `rsp` = stack pointer, `rip` = instruction pointer (cannot `mov rip, ...` directly!)."
        ],
        "commonMistakes": [
          "Writing `mov al, 5` expecting `rax` upper 56 bits to become zero—upper 56 bits hold leftover garbage!",
          "Loading an 8-bit char into `al` then using `rax` directly as an array offset (`arr[rax]`) without zero-extending via `movzx`!"
        ],
        "terminology": [
          {
            "term": "x86-64 Registers, Sub-Register Widths & Zero-Extension Rule",
            "definition": "x86-64 exposes 16 general-purpose 64-bit registers (`rax..r15`), each sliced cleanly into smaller widths: 64-bit `rax`, 32-bit `eax`, 16-bit `ax`, and 8-bit `al`/`ah`."
          }
        ],
        "code": "mov rax, 0x1122334455667788\nmov eax, 1       ; upper 32 bits become 0!\n; rax is now 0x0000000000000001",
        "expectedOutput": "rax=1",
        "lineByLine": [
          {
            "line": "mov rax, 0x1122334455667788",
            "explanation": "Sets all 64 bits of `rax`."
          },
          {
            "line": "mov eax, 1       ; upper 32 bits become 0!",
            "explanation": "32-bit write to `eax` clears upper 32 bits of `rax` cleanly to zero!"
          }
        ],
        "exercise": {
          "title": "x86-64 Registers, Sub-Register Widths & Zero-Extension Rule Practice",
          "question": "Zero `rax` cleanly via `xor eax, eax` then set `eax` to `9` (`rax=9`).",
          "requirements": [
            "32-bit writes (`eax`, `ecx`, `r8d`) zero-extend into full 64-bit registers automatically!"
          ],
          "starterCode": "xor eax, eax\nmov eax, 9\n",
          "hint": "Write `xor eax, eax` then `mov eax, 9`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rax=9"
            }
          ],
          "solutionCode": "xor eax, eax\nmov eax, 9\n; rax == 9",
          "solutionExplanation": "Write `xor eax, eax` then `mov eax, 9`. Produces exact output `rax=9`."
        },
        "mcqs": [
          {
            "q": "Why do GCC and Clang emit `xor eax, eax` instead of `mov rax, 0` to zero `rax`?",
            "opts": [
              "Same size",
              "`xor eax, eax` zeroes ALL 64 bits of `rax`, takes fewer machine-code bytes, and breaks dependency chains in CPU renamers",
              "Only clears 32 bits",
              "Faster on ARM only"
            ],
            "ans": 1,
            "exp": "Idiomatic zeroing idiom recognized specially by CPU hardware."
          },
          {
            "q": "If `rax = 0xFFFFFFFFFFFFFFFF` and you run `mov al, 0`, what is `rax` now?",
            "opts": [
              "`0`",
              "`0xFFFFFFFFFFFFFF00` (8-bit writes leave upper 56 bits untouched!)",
              "`0xFF`",
              "Crash"
            ],
            "ans": 1,
            "exp": "Only 32-bit register writes implicitly zero-extend upper 32 bits."
          },
          {
            "q": "Which instruction safely loads a single byte from memory and zeroes upper 56 bits of `rax`?",
            "opts": [
              "`mov al, [rsi]`",
              "`movzx eax, byte [rsi]`",
              "`lea rax, [rsi]`",
              "`push [rsi]`"
            ],
            "ans": 1,
            "exp": "`movzx` zero-extends cleanly to 32/64 bits."
          },
          {
            "q": "What is `rsp` dedicated to on x86-64?",
            "opts": [
              "Return value",
              "Current top of the call stack",
              "Syscall ID",
              "Loop count"
            ],
            "ans": 1,
            "exp": "`rsp` points to the bottom-most/top stack item (`push`/`pop`/`call`/`ret`)."
          },
          {
            "q": "Which register always holds the next instruction address?",
            "opts": [
              "`rbp`",
              "`rip`",
              "`rsi`",
              "`rdx`"
            ],
            "ans": 1,
            "exp": "`rip` is the 64-bit Instruction Pointer (`pc` on ARM)."
          }
        ]
      },
      {
        "id": "asm-data-endianness",
        "title": "Memory Addressing, Little-Endian & Memory Sizes",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Memory Addressing, Little-Endian & Memory Sizes",
          "Assembly core syntax & usage",
          "x86-64 prohibits memory-to-memory `mov [rdi], [rsi]` directly—load throu",
          "Avoid: Writing `mov [rbx], 0` without `byte`/`dword`/`qword` size speci"
        ],
        "shortSummary": "Both x86-64 and modern ARM64 Linux/macOS/Windows run **little-endian**: the *least significant byte* sits at the lowest memory address (`0x12345678` lays out in RAM as `78 56 34 12`).",
        "whyImportant": "Parsing binary network packets (`ntohl` big-endian <-> little-endian), struct offsets, and array strides cleanly.",
        "realWorldUse": "ELF/PE binary parsers, TCP/IP packet decoders, and JIT code patching.",
        "explanation": [
          "Both x86-64 and modern ARM64 Linux/macOS/Windows run **little-endian**: the *least significant byte* sits at the lowest memory address (`0x12345678` lays out in RAM as `78 56 34 12`). Memory operands specify exact access widths (`byte`, `word`=2B, `dword`=4B, `qword`=8B) and Scale-Index-Base addressing `[base + index*scale + disp]`.",
          "**In Practice (Assembly)**: Parsing binary network packets (`ntohl` big-endian <-> little-endian), struct offsets, and array strides cleanly."
        ],
        "howItWorks": "x86-64 prohibits memory-to-memory `mov [rdi], [rsi]` directly—load through a register or string op. Common pitfall to avoid: Writing `mov [rbx], 0` without `byte`/`dword`/`qword` size specifier (assembler error: operation size not specified!).",
        "syntax": "mov eax, dword [rbx + rcx*4 + 8]  ; scale in {1, 2, 4, 8}",
        "keyRules": [
          "x86-64 prohibits memory-to-memory `mov [rdi], [rsi]` directly—load through a register or string op.",
          "SIB scale factor MUST be `1, 2, 4, or 8` (`[rax + rbx*3]` is invalid syntax!).",
          "Specify explicit width on immediate-to-memory moves (`mov dword [rsp], 0`), otherwise assembler rejects ambiguous width!"
        ],
        "commonMistakes": [
          "Writing `mov [rbx], 0` without `byte`/`dword`/`qword` size specifier (assembler error: operation size not specified!).",
          "Confusing network byte order (big-endian) with host x86 memory bytes (little-endian)."
        ],
        "terminology": [
          {
            "term": "Memory Addressing, Little-Endian & Memory Sizes",
            "definition": "Both x86-64 and modern ARM64 Linux/macOS/Windows run **little-endian**: the *least significant byte* sits at the lowest memory address (`0x12345678` lays out in RAM as `78 56 34 12`)."
          }
        ],
        "code": "; Array of 4-byte ints at rbx, index rcx:\n; mov eax, [rbx + rcx*4]\n; Note little-endian: 0x0102 stores [02, 01] at lowest addr -> higher",
        "expectedOutput": "little-endian byte 0 = LSB",
        "lineByLine": [
          {
            "line": "; Array of 4-byte ints at rbx, index rcx:",
            "explanation": "Hardware SIB addressing computes `base + index * scale + disp` in one cycle (valid scales: `1, 2, 4, 8` ONLY!)."
          },
          {
            "line": "; mov eax, [rbx + rcx*4]",
            "explanation": "Lowest address holds least-significant byte (`0x02`)."
          }
        ],
        "exercise": {
          "title": "Memory Addressing, Little-Endian & Memory Sizes Practice",
          "question": "Given little-endian bytes `[0x34, 0x12]` at low->high addresses, state the 16-bit value (`0x1234`).",
          "requirements": [
            "x86-64 prohibits memory-to-memory `mov [rdi], [rsi]` directly—load through a register or string op."
          ],
          "starterCode": "; Compute 16-bit LE value of bytes 0x34 (addr 0), 0x12 (addr 1)\n",
          "hint": "Low byte = LSB (`0x34`), high byte = MSB (`0x12`), yielding `0x1234`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "0x1234"
            }
          ],
          "solutionCode": "; byte[0]=0x34 LSB, byte[1]=0x12 MSB -> 0x1234",
          "solutionExplanation": "Low byte = LSB (`0x34`), high byte = MSB (`0x12`), yielding `0x1234`. Produces exact output `0x1234`."
        },
        "mcqs": [
          {
            "q": "If 32-bit `0xAABBCCDD` is stored in little-endian RAM starting at `0x1000`, what byte sits at `0x1000`?",
            "opts": [
              "`0xAA`",
              "`0xDD` (Least Significant Byte at lowest address)",
              "`0xBB`",
              "`0x00`"
            ],
            "ans": 1,
            "exp": "Little-endian stores least-significant byte first."
          },
          {
            "q": "Why does `mov [rdi], 5` fail NASM assembly without `dword`/`qword`?",
            "opts": [
              "Cannot write constants to RAM",
              "Both operands lack an explicit byte width (1B? 4B? 8B?)",
              "Requires `lea`",
              "`rdi` is read-only"
            ],
            "ans": 1,
            "exp": "Write `mov qword [rdi], 5` explicitly."
          },
          {
            "q": "Which scale multipliers are valid in x86 SIB `[base + idx*scale]` addressing?",
            "opts": [
              "Any integer 1..16",
              "Strictly `{1, 2, 4, 8}` matching byte/word/dword/qword widths",
              "`{2, 4, 8, 16}`",
              "Powers of 3"
            ],
            "ans": 1,
            "exp": "Hardware shifts index by 0, 1, 2, or 3 bits."
          },
          {
            "q": "Can a single x86 `mov` copy directly from RAM `[rsi]` to RAM `[rdi]`?",
            "opts": [
              "Yes always",
              "No, at most one operand may access memory (`mov eax, [rsi]; mov [rdi], eax`)",
              "Only with AT&T syntax",
              "Only in 16-bit mode"
            ],
            "ans": 1,
            "exp": "CISC allows reg-mem or mem-reg, never mem-mem in plain `mov`."
          },
          {
            "q": "How many bytes is `qword` in x86 assembly terminology?",
            "opts": [
              "2 bytes",
              "4 bytes",
              "8 bytes (quad word, because x86 word = 16 bits!)",
              "16 bytes"
            ],
            "ans": 2,
            "exp": "16-bit historical \"word\" -> dword=32-bit, qword=64-bit."
          }
        ]
      },
      {
        "id": "asm-registers-alu",
        "title": "ALU Arithmetic, Bitwise Ops & Fast LEA Addressing",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "ALU Arithmetic, Bitwise Ops & Fast LEA Addressing",
          "Assembly core syntax & usage",
          "Use **`sar`** (Arithmetic Shift Right, preserves sign bit!) for *signed*",
          "Avoid: Running `div rbx` without zeroing `rdx` (`xor edx, edx`) first—l"
        ],
        "shortSummary": "Integer ALU instructions (`add`, `sub`, `imul`, `and`, `or`, `xor`, `shl`, `sar`) update CPU `RFLAGS` (`ZF`, `SF`, `CF`, `OF`), whereas **`lea` (Load Effective Address)** computes `[base + index*scale + disp]` purely as fast integer arithmetic (`lea rax, [rdi + rdi*2]` = `3 * rdi`!) *without* touching RAM or `RFLAGS`!.",
        "whyImportant": "Executing multiplications by 3, 5, 9 (`x + x*8`) and three-operand `a + b + c` adds in one cycle without clobbering flags!",
        "realWorldUse": "Compiler-generated pointer arithmetic and branchless loop bounds math.",
        "explanation": [
          "Integer ALU instructions (`add`, `sub`, `imul`, `and`, `or`, `xor`, `shl`, `sar`) update CPU `RFLAGS` (`ZF`, `SF`, `CF`, `OF`), whereas **`lea` (Load Effective Address)** computes `[base + index*scale + disp]` purely as fast integer arithmetic (`lea rax, [rdi + rdi*2]` = `3 * rdi`!) *without* touching RAM or `RFLAGS`!",
          "**In Practice (Assembly)**: Executing multiplications by 3, 5, 9 (`x + x*8`) and three-operand `a + b + c` adds in one cycle without clobbering flags!"
        ],
        "howItWorks": "Use **`sar`** (Arithmetic Shift Right, preserves sign bit!) for *signed* `/ 2^k` and **`shr`** (Logical Shift Right, fills `0`) for *unsigned*! Common pitfall to avoid: Running `div rbx` without zeroing `rdx` (`xor edx, edx`) first—leftover `rdx` overflows into Floating Point Exception crash (`SIGFPE`)!",
        "syntax": "lea rax, [rdi + rdi*4]   ; rax = rdi * 5, zero memory read!",
        "keyRules": [
          "Use **`sar`** (Arithmetic Shift Right, preserves sign bit!) for *signed* `/ 2^k` and **`shr`** (Logical Shift Right, fills `0`) for *unsigned*!",
          "CRITICAL `div`/`idiv` rule: `idiv rcx` divides the 128-bit pair **`rdx:rax`** by `rcx` (`rax`=quotient, `rdx`=remainder)—ALWAYS clear `rdx` (`xor edx, edx` unsigned or `cqo` signed!) before `div`/`idiv` or garbage in `rdx` causes `SIGFPE` crash!",
          "`lea` NEVER accesses memory and NEVER modifies `RFLAGS`."
        ],
        "commonMistakes": [
          "Running `div rbx` without zeroing `rdx` (`xor edx, edx`) first—leftover `rdx` overflows into Floating Point Exception crash (`SIGFPE`)!",
          "Using unsigned `shr` on a negative signed integer thinking it halves toward zero (`sar` shifts sign bit!)."
        ],
        "terminology": [
          {
            "term": "ALU Arithmetic, Bitwise Ops & Fast LEA Addressing",
            "definition": "Integer ALU instructions (`add`, `sub`, `imul`, `and`, `or`, `xor`, `shl`, `sar`) update CPU `RFLAGS` (`ZF`, `SF`, `CF`, `OF`), whereas **`lea` (Load Effective Address)** computes `[base + index*scale + disp]` purely as fast integer arithmetic (`lea rax, [rdi + rdi*2]` = `3 * rdi`!) *without* touching RAM or `RFLAGS`!."
          }
        ],
        "code": "mov rdi, 7\nlea rax, [rdi + rdi*2]   ; 7 + 14 = 21\nadd rax, 4               ; 25\n; rax == 25",
        "expectedOutput": "rax=25",
        "lineByLine": [
          {
            "line": "mov rdi, 7",
            "explanation": "`lea` multiplies `rdi` by 3 without executing an `imul` or dereferencing address `21`!"
          },
          {
            "line": "lea rax, [rdi + rdi*2]   ; 7 + 14 = 21",
            "explanation": "Adds `4` leaving `rax = 25`."
          }
        ],
        "exercise": {
          "title": "ALU Arithmetic, Bitwise Ops & Fast LEA Addressing Practice",
          "question": "Compute `rdi * 5` via `lea rax, [rdi + rdi*4]` when `rdi = 6` (`rax=30`).",
          "requirements": [
            "Use **`sar`** (Arithmetic Shift Right, preserves sign bit!) for *signed* `/ 2^k` and **`shr`** (Logical Shift Right, fills `0`) for *unsigned*!"
          ],
          "starterCode": "mov rdi, 6\nlea rax, [rdi + rdi*4]\n",
          "hint": "Write `lea rax, [rdi + rdi*4]` computing `6 + 24 = 30`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rax=30"
            }
          ],
          "solutionCode": "mov rdi, 6\nlea rax, [rdi + rdi*4]\n; rax == 30",
          "solutionExplanation": "Write `lea rax, [rdi + rdi*4]` computing `6 + 24 = 30`. Produces exact output `rax=30`."
        },
        "mcqs": [
          {
            "q": "Does `lea rax, [rdi + 8]` read memory at address `rdi + 8`?",
            "opts": [
              "Yes",
              "No, `lea` computes the effective address value directly into `rax` without any memory read or flag modification",
              "Only if aligned",
              "Only on ARM"
            ],
            "ans": 1,
            "exp": "`lea` computes `base + index*scale + disp` cleanly in the AGU."
          },
          {
            "q": "What MUST be initialized before executing 64-bit unsigned `div rcx`?",
            "opts": [
              "`rsp`",
              "`rdx` (`xor edx, edx`) because `div` divides 128-bit `rdx:rax` by `rcx`!",
              "`rsi`",
              "`rbp`"
            ],
            "ans": 1,
            "exp": "For signed `idiv`, use `cqo` (sign-extend `rax` into `rdx:rax`)."
          },
          {
            "q": "Difference between `shr` and `sar` on a negative 2's-complement integer?",
            "opts": [
              "Identical",
              "`shr` shifts in leading `0` bits (unsigned); `sar` replicates the MSB sign bit (signed)",
              "Sar rotates",
              "Shr sets carry only"
            ],
            "ans": 1,
            "exp": "`sar` preserves signed negativity."
          },
          {
            "q": "What value does `lea rax, [rdi + rdi*8]` compute?",
            "opts": [
              "`rdi * 8`",
              "`rdi * 9`",
              "`rdi + 8`",
              "Address fault"
            ],
            "ans": 1,
            "exp": "`rdi + 8*rdi = 9*rdi` cleanly in 1 instruction."
          },
          {
            "q": "Which flag turns `1` when an operation produces zero (`sub eax, eax`)?",
            "opts": [
              "`CF`",
              "`ZF` (Zero Flag)",
              "`OF`",
              "`PF`"
            ],
            "ans": 1,
            "exp": "`ZF` indicates zero result."
          }
        ]
      },
      {
        "id": "asm-cmp-branches",
        "title": "RFLAGS, Signed vs Unsigned Branches & Conditional Moves (cmov)",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "RFLAGS, Signed vs Unsigned Branches & Conditional Moves (cmov)",
          "Assembly core syntax & usage",
          "Remember: **Signed (`jg`/`jge`/`jl`/`jle`) vs Unsigned (`ja`/`jae`/`jb`/",
          "Avoid: Mixing signed `jl`/`jg` with unsigned pointers/sizes (`ja`/`jb`!"
        ],
        "shortSummary": "`cmp a, b` subtracts `a - b` updating flags without saving the result, while `test a, a` checks zero (`a & a`) cleanly.",
        "whyImportant": "Eliminating subtle signed/unsigned overflow comparison bugs and CPU pipeline stalls via branchless `cmov`.",
        "realWorldUse": "Bounds checks, branchless `max(a, b)`, and cryptographic constant-time selects (`cmov`).",
        "explanation": [
          "`cmp a, b` subtracts `a - b` updating flags without saving the result, while `test a, a` checks zero (`a & a`) cleanly. CRITICAL RULE: signed jumps use `jg`/`jl` (`Greater/Less`, inspecting `SF`/`OF`), whereas unsigned jumps use `ja`/`jb` (`Above/Below`, inspecting `CF`)! Short branches also avoid CPU branch mispredictions via `cmov` (`cmovg`, `cmove`).",
          "**In Practice (Assembly)**: Eliminating subtle signed/unsigned overflow comparison bugs and CPU pipeline stalls via branchless `cmov`."
        ],
        "howItWorks": "Remember: **Signed (`jg`/`jge`/`jl`/`jle`) vs Unsigned (`ja`/`jae`/`jb`/`jbe`)**! Using `jg` for array lengths allows negative values (`0xFFFFFFFF`) to bypass `length` checks falsely (`jl 0`!) — classic security bug! Common pitfall to avoid: Mixing signed `jl`/`jg` with unsigned pointers/sizes (`ja`/`jb`!).",
        "syntax": "cmp rax, rbx\ncmovl rax, rbx    ; rax = min(rax, rbx) branchlessly!",
        "keyRules": [
          "Remember: **Signed (`jg`/`jge`/`jl`/`jle`) vs Unsigned (`ja`/`jae`/`jb`/`jbe`)**! Using `jg` for array lengths allows negative values (`0xFFFFFFFF`) to bypass `length` checks falsely (`jl 0`!) — classic security bug!",
          "Prefer `test reg, reg` over `cmp reg, 0` (shorter machine encoding!).",
          "Note `cmov` requires BOTH operands valid (`cmov` on pointer deref `cmovne rax, [rbx]` STILL dereferences `[rbx]` even if condition false—only register/safe sources!)."
        ],
        "commonMistakes": [
          "Mixing signed `jl`/`jg` with unsigned pointers/sizes (`ja`/`jb`!).",
          "Writing `cmovne rax, [nullablePtr]` thinking it skips reading memory when condition is false—CPU still evaluates `[nullablePtr]` and crashes on NULL!"
        ],
        "terminology": [
          {
            "term": "RFLAGS, Signed vs Unsigned Branches & Conditional Moves (cmov)",
            "definition": "`cmp a, b` subtracts `a - b` updating flags without saving the result, while `test a, a` checks zero (`a & a`) cleanly."
          }
        ],
        "code": "mov rax, 10\nmov rbx, 25\ncmp rax, rbx\ncmovl rax, rbx    ; if rax < rbx -> rax = rbx (25)\n; rax == 25",
        "expectedOutput": "rax=25",
        "lineByLine": [
          {
            "line": "mov rax, 10",
            "explanation": "`cmp rax, rbx` sets signed flags for `rax - rbx`."
          },
          {
            "line": "mov rbx, 25",
            "explanation": "`cmovl` copies `rbx` into `rax` *without any jump instruction*—zero branch misprediction penalty!"
          }
        ],
        "exercise": {
          "title": "RFLAGS, Signed vs Unsigned Branches & Conditional Moves (cmov) Practice",
          "question": "Compute branchless max of `rax = 4, rbx = 9` using `cmp` + `cmovl` (`rax=9`).",
          "requirements": [
            "Remember: **Signed (`jg`/`jge`/`jl`/`jle`) vs Unsigned (`ja`/`jae`/`jb`/`jbe`)**! Using `jg` for array lengths allows negative values (`0xFFFFFFFF`) to bypass `length` checks falsely (`jl 0`!) — classic security bug!"
          ],
          "starterCode": "mov rax, 4\nmov rbx, 9\ncmp rax, rbx\n",
          "hint": "Write `cmovl rax, rbx`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rax=9"
            }
          ],
          "solutionCode": "mov rax, 4\nmov rbx, 9\ncmp rax, rbx\ncmovl rax, rbx",
          "solutionExplanation": "Write `cmovl rax, rbx`. Produces exact output `rax=9`."
        },
        "mcqs": [
          {
            "q": "Which conditional jump is meant for *unsigned* comparisons (`0xFFFFFFFF > 5`)?",
            "opts": [
              "`jg` (Jump Greater)",
              "`ja` (Jump Above)",
              "`jl`",
              "`js`"
            ],
            "ans": 1,
            "exp": "`Above/Below` check unsigned carry; `Greater/Less` check signed overflow+sign."
          },
          {
            "q": "Why do compilers emit `test rdi, rdi; jz fail` instead of `cmp rdi, 0; je fail`?",
            "opts": [
              "Different behavior",
              "Identical flags, smaller 3-byte opcode without an immediate `0`",
              "Unsigned only",
              "Avoids CF"
            ],
            "ans": 1,
            "exp": "`test r, r` checks zero cleanly in fewer bytes."
          },
          {
            "q": "What huge hazard hides inside `cmp rbx, 0; cmovne rax, [rbx]`?",
            "opts": [
              "Slow",
              "CPU STILL loads `[rbx]` unconditionally even when `rbx == 0`, triggering NULL `SIGSEGV`!",
              "Syntax error",
              "Skips ZF"
            ],
            "ans": 1,
            "exp": "`cmov` only makes the *register write* conditional, NOT memory reads!"
          },
          {
            "q": "Why does constant-time cryptographic code prefer `cmov` over `if / jmp`?",
            "opts": [
              "Smaller binary",
              "Branchless execution eliminates branch-predictor timing side-channel leaks",
              "More registers",
              "Uses SIMD"
            ],
            "ans": 1,
            "exp": "Zero branch-history dependency leaks secret bits."
          },
          {
            "q": "What instruction sets `RFLAGS` using `a & b` without modifying either operand?",
            "opts": [
              "`and`",
              "`test`",
              "`cmp`",
              "`xor`"
            ],
            "ans": 1,
            "exp": "`test` computes bitwise AND solely for flags (`cmp` computes subtraction)."
          }
        ]
      },
      {
        "id": "asm-stack-abi",
        "title": "Stack Frames, SysV AMD64 vs Win64 ABI & 16-Byte Alignment",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Stack Frames, SysV AMD64 vs Win64 ABI & 16-Byte Alignment",
          "Assembly core syntax & usage",
          "In SysV AMD64: callee MUST preserve `rbx, rbp, r12, r13, r14, r15` (`cal",
          "Avoid: Calling `printf` from an assembly function without `sub rsp, 8` "
        ],
        "shortSummary": "On x86-64, the stack grows *downward* toward lower addresses (`push` subtracts 8 from `rsp`; `call` pushes return address `rip`; `ret` pops it back).",
        "whyImportant": "Calling C libc (`printf`) or being called from C/Rust without random SSE `movaps` crashes!",
        "realWorldUse": "FFI stubs, JIT trampolines, and reading crash stack backtraces.",
        "explanation": [
          "On x86-64, the stack grows *downward* toward lower addresses (`push` subtracts 8 from `rsp`; `call` pushes return address `rip`; `ret` pops it back). **System V AMD64 ABI** (Linux/macOS) passes args 1..6 in `rdi, rsi, rdx, rcx, r8, r9`, returns in `rax`, and REQUIRES `rsp % 16 == 0` right *before* every `call` (meaning `rsp` is 16-byte aligned + 8 upon entry!).",
          "**In Practice (Assembly)**: Calling C libc (`printf`) or being called from C/Rust without random SSE `movaps` crashes!"
        ],
        "howItWorks": "In SysV AMD64: callee MUST preserve `rbx, rbp, r12, r13, r14, r15` (`callee-saved`); caller must save `rax, rcx, rdx, rsi, rdi, r8..r11` across calls (`caller-saved`). Common pitfall to avoid: Calling `printf` from an assembly function without `sub rsp, 8` / matching odd pushes—crashes immediately inside glibc with `movaps` alignment fault!",
        "syntax": "; Before `call printf`, ensure rsp % 16 == 0 (and `al = 0` for varargs!)\npush rbp          ; aligns stack +8 (from +8 entry -> 16B aligned!)\nmov rbp, rsp",
        "keyRules": [
          "In SysV AMD64: callee MUST preserve `rbx, rbp, r12, r13, r14, r15` (`callee-saved`); caller must save `rax, rcx, rdx, rsi, rdi, r8..r11` across calls (`caller-saved`).",
          "ALWAYS keep `rsp` 16-byte aligned before `call`: unaligned `rsp` crashes inside glibc `printf` / `malloc` on SSE `movaps` aligned vector spills!",
          "Before calling SysV varargs like `printf`, set **`al` = number of XMM vector args passed** (`xor eax, eax` for pure integer/string args!)!"
        ],
        "commonMistakes": [
          "Calling `printf` from an assembly function without `sub rsp, 8` / matching odd pushes—crashes immediately inside glibc with `movaps` alignment fault!",
          "Forgetting `xor eax, eax` before `call printf` (`rax` stale nonzero tells `printf` to dump garbage XMM float regs onto stack!)."
        ],
        "terminology": [
          {
            "term": "Stack Frames, SysV AMD64 vs Win64 ABI & 16-Byte Alignment",
            "definition": "On x86-64, the stack grows *downward* toward lower addresses (`push` subtracts 8 from `rsp`; `call` pushes return address `rip`; `ret` pops it back)."
          }
        ],
        "code": "; Entry of function: rsp ends in ...8 (return addr pushed by `call`)\n; push rbx  -> now rsp ends in ...0 (16-byte aligned!)\n; ... callee-saved rbx preserved ...\n; pop rbx\n; ret",
        "expectedOutput": "16-byte aligned before call",
        "lineByLine": [
          {
            "line": "; Entry of function: rsp ends in ...8 (return addr pushed by `call`)",
            "explanation": "Caller `call fn` aligns `rsp` cleanly to 16B then pushes 8-byte return addr -> callee entry sees `rsp % 16 == 8`."
          },
          {
            "line": "; push rbx  -> now rsp ends in ...0 (16-byte aligned!)",
            "explanation": "One odd `push` (`push rbp` or `sub rsp, 8`) restores `rsp % 16 == 0` cleanly before calling child C functions!"
          }
        ],
        "exercise": {
          "title": "Stack Frames, SysV AMD64 vs Win64 ABI & 16-Byte Alignment Practice",
          "question": "List the first 3 integer argument registers in Linux SysV AMD64 (`rdi rsi rdx`).",
          "requirements": [
            "In SysV AMD64: callee MUST preserve `rbx, rbp, r12, r13, r14, r15` (`callee-saved`); caller must save `rax, rcx, rdx, rsi, rdi, r8..r11` across calls (`caller-saved`)."
          ],
          "starterCode": "; SysV AMD64 args 1, 2, 3\n",
          "hint": "SysV first three integer registers are `rdi`, `rsi`, `rdx`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rdi rsi rdx"
            }
          ],
          "solutionCode": "; SysV first 3 integer args: rdi rsi rdx",
          "solutionExplanation": "SysV first three integer registers are `rdi`, `rsi`, `rdx`. Produces exact output `rdi rsi rdx`."
        },
        "mcqs": [
          {
            "q": "Why does calling `printf` with `rsp % 16 != 0` crash inside glibc on x86-64 Linux?",
            "opts": [
              "Kernel trap",
              "Glibc prologue emits `movaps` 16-byte aligned XMM register spills which fault on unaligned addresses",
              "Too few args",
              "Wrong syntax"
            ],
            "ans": 1,
            "exp": "ABI requires 16-byte stack alignment prior to `call`."
          },
          {
            "q": "First 4 integer argument registers in **Linux/macOS SysV AMD64** vs **Windows x64 ABI**?",
            "opts": [
              "Both use rdi,rsi,rdx,rcx",
              "SysV: `rdi, rsi, rdx, rcx`; Win64: `rcx, rdx, r8, r9` (plus 32B shadow space!)",
              "Both push stack",
              "Reversed rax"
            ],
            "ans": 1,
            "exp": "Know your OS ABI before writing assembly FFI!"
          },
          {
            "q": "Which registers MUST a called function restore before `ret` (`callee-saved`)?",
            "opts": [
              "`rax, rdi, rsi`",
              "`rbx, rbp, r12, r13, r14, r15` (and `rsp`)",
              "`rcx, rdx`",
              "`r8, r9, r10, r11`"
            ],
            "ans": 1,
            "exp": "Preserving non-volatile registers protects caller state."
          },
          {
            "q": "Why emit `xor eax, eax` right before calling variadic `printf(fmt, val)` on SysV?",
            "opts": [
              "Zero return",
              "`al` tells variadic SysV callees how many XMM float vector registers hold args (avoids unnecessary/faulty XMM stack spills!)",
              "Clears error",
              "Aligns stack"
            ],
            "ans": 1,
            "exp": "SysV varargs ABI inspects `al` (`0..8`)."
          },
          {
            "q": "What direction does the stack grow on `push rax` on x86-64 and ARM64?",
            "opts": [
              "Upward (`rsp += 8`)",
              "Downward toward lower addresses (`rsp -= 8`)",
              "Circular",
              "Heap"
            ],
            "ans": 1,
            "exp": "`push` decrements `rsp` then writes."
          }
        ]
      },
      {
        "id": "asm-memory-simd",
        "title": "SIMD Vectorization: SSE/AVX Lanes & Horizontal Ops",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "SIMD Vectorization: SSE/AVX Lanes & Horizontal Ops",
          "Assembly core syntax & usage",
          "Prefer unaligned loads (`movups` / `vmovdqu`) on modern CPUs rather than",
          "Avoid: Using aligned `movaps` / `vmovdqa` on arbitrary heap/stack point"
        ],
        "shortSummary": "SIMD (Single Instruction, Multiple Data) operates on 4/8/16 parallel lanes in one instruction using 128-bit `xmm0..15` (SSE2 baseline on ALL x86-64!), 256-bit `ymm0..15` (AVX2), or 128-bit `v0..31` (ARM64 NEON): `addps`, `vpaddd`, and `vfmadd`.",
        "whyImportant": "Speeding matrix dot products, image filters, UTF-8 scanning, and audio mixing 4x-16x per core.",
        "realWorldUse": "`memcpy`, Chromium Skia graphics, `simdjson` (GB/s JSON parsing!), and PyTorch/BLAS.",
        "explanation": [
          "SIMD (Single Instruction, Multiple Data) operates on 4/8/16 parallel lanes in one instruction using 128-bit `xmm0..15` (SSE2 baseline on ALL x86-64!), 256-bit `ymm0..15` (AVX2), or 128-bit `v0..31` (ARM64 NEON): `addps`, `vpaddd`, and `vfmadd`.",
          "**In Practice (Assembly)**: Speeding matrix dot products, image filters, UTF-8 scanning, and audio mixing 4x-16x per core."
        ],
        "howItWorks": "Prefer unaligned loads (`movups` / `vmovdqu`) on modern CPUs rather than crashing on unaligned `movaps` (`SIGSEGV` if not 16B/32B aligned!). Common pitfall to avoid: Using aligned `movaps` / `vmovdqa` on arbitrary heap/stack pointers without guaranteeing 16B/32B alignment -> crash!",
        "syntax": "vpaddd ymm0, ymm1, ymm2   ; 8 parallel 32-bit integer additions in 1 op!",
        "keyRules": [
          "Prefer unaligned loads (`movups` / `vmovdqu`) on modern CPUs rather than crashing on unaligned `movaps` (`SIGSEGV` if not 16B/32B aligned!).",
          "Watch AVX-to-SSE transition stalls on Intel: call `vzeroupper` after `ymm`/`zmm` AVX code before legacy non-VEX SSE library code!",
          "Always pair SIMD main loops with a scalar tail loop (`while (i < n)`) handling `n % lanes` leftovers."
        ],
        "commonMistakes": [
          "Using aligned `movaps` / `vmovdqa` on arbitrary heap/stack pointers without guaranteeing 16B/32B alignment -> crash!",
          "Forgetting scalar tail cleanup when array length is not divisible by 4 or 8."
        ],
        "terminology": [
          {
            "term": "SIMD Vectorization: SSE/AVX Lanes & Horizontal Ops",
            "definition": "SIMD (Single Instruction, Multiple Data) operates on 4/8/16 parallel lanes in one instruction using 128-bit `xmm0..15` (SSE2 baseline on ALL x86-64!), 256-bit `ymm0..15` (AVX2), or 128-bit `v0..31` (ARM64 NEON): `addps`, `vpaddd`, and `vfmadd`."
          }
        ],
        "code": "; SSE2 baseline exists on EVERY x86-64 CPU:\n; addps xmm0, xmm1  -> 4x float32 added in parallel\n; paddd xmm0, xmm1  -> 4x int32 added in parallel",
        "expectedOutput": "4 lanes per XMM op",
        "lineByLine": [
          {
            "line": "; SSE2 baseline exists on EVERY x86-64 CPU:",
            "explanation": "128-bit XMM holds four 32-bit `float`s (`addps`) or two 64-bit `double`s (`addpd`) or sixteen `uint8_t` bytes (`paddb`)."
          }
        ],
        "exercise": {
          "title": "SIMD Vectorization: SSE/AVX Lanes & Horizontal Ops Practice",
          "question": "State how many 32-bit floats fit inside a 256-bit AVX `ymm` register (`8`).",
          "requirements": [
            "Prefer unaligned loads (`movups` / `vmovdqu`) on modern CPUs rather than crashing on unaligned `movaps` (`SIGSEGV` if not 16B/32B aligned!)."
          ],
          "starterCode": "; 256 / 32 = ?\n",
          "hint": "256 bits / 32 bits per float = 8 lanes.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "8"
            }
          ],
          "solutionCode": "; 8 float32 lanes per 256-bit ymm register",
          "solutionExplanation": "256 bits / 32 bits per float = 8 lanes. Produces exact output `8`."
        },
        "mcqs": [
          {
            "q": "How many 32-bit `float` values execute in parallel in one AVX 256-bit `vaddps ymm0, ymm1, ymm2`?",
            "opts": [
              "4",
              "8",
              "16",
              "2"
            ],
            "ans": 1,
            "exp": "256 / 32 = 8 float32 lanes (4 for SSE `xmm`, 16 for AVX-512 `zmm`)."
          },
          {
            "q": "Why does `movaps xmm0, [rdi]` crash when `rdi` is offset by +4 bytes while `movups` works?",
            "opts": [
              "Read-only RAM",
              "`movaps` requires 16-byte address alignment; `movups` handles arbitrary unaligned pointers safely",
              "Needs stack",
              "Only float64"
            ],
            "ans": 1,
            "exp": "On modern CPUs, unaligned `movups` matches aligned speed whenever data doesn't split cache lines."
          },
          {
            "q": "Which SIMD instruction set is guaranteed to exist on EVERY x86-64 processor?",
            "opts": [
              "AVX-512",
              "SSE2 (128-bit XMM)",
              "AVX2",
              "NEON"
            ],
            "ans": 1,
            "exp": "x86-64 ABI mandates SSE2 baseline everywhere."
          },
          {
            "q": "Why emit `vzeroupper` when transitioning out of `ymm` 256-bit AVX routines into legacy SSE libraries?",
            "opts": [
              "Frees RAM",
              "Clears upper 128 bits cleanly avoiding false state dependencies / transition stall penalties",
              "Flushes L1",
              "Zeroes rax"
            ],
            "ans": 1,
            "exp": "Prevents AVX-SSE dirty upper-half save penalties."
          },
          {
            "q": "What MUST handle remaining elements when array length `N = 19` runs an 8-wide AVX loop?",
            "opts": [
              "Over-read past buffer",
              "Masked tail or scalar epilogue loop handling final 3 elements cleanly",
              "Pad caller array",
              "Skip"
            ],
            "ans": 1,
            "exp": "Never read past end of allocation without page-alignment proof."
          }
        ]
      },
      {
        "id": "asm-arm64-compare",
        "title": "ARM64 (AArch64) Architecture: RISC Load/Store & Link Register",
        "chapterTitle": "Chapter 1: CPU Architecture, Registers, Data Sizes & Syscalls",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "ARM64 (AArch64) Architecture: RISC Load/Store & Link Register",
          "Assembly core syntax & usage",
          "ARM64 ALU instructions NEVER touch memory directly (load with `ldr` / `l",
          "Avoid: Calling nested `bl subfunc` inside an ARM64 routine without savi"
        ],
        "shortSummary": "ARM64 (Apple Silicon, mobile phones, AWS Graviton) uses fixed 32-bit instruction encoding, 31 general 64-bit registers (`x0..x30`, `w0..w30` for 32-bit zero-extended), true 3-operand ALU (`add x0, x1, x2`), **Link Register `x30` (`lr`)** for calls (`bl` does NOT push return address to stack automatically!), `xzr`/`wzr` hardware zero register, and strict **Load/Store** (`ldr`/`str`) separation.",
        "whyImportant": "Understanding Apple M-series / Android ARM64 ABI differences compared to x86-64.",
        "realWorldUse": "iOS crash traces (`x0..x8`, `lr`, `sp`, `pc`), Apple Silicon SIMD (`NEON`), and mobile NDK kernels.",
        "explanation": [
          "ARM64 (Apple Silicon, mobile phones, AWS Graviton) uses fixed 32-bit instruction encoding, 31 general 64-bit registers (`x0..x30`, `w0..w30` for 32-bit zero-extended), true 3-operand ALU (`add x0, x1, x2`), **Link Register `x30` (`lr`)** for calls (`bl` does NOT push return address to stack automatically!), `xzr`/`wzr` hardware zero register, and strict **Load/Store** (`ldr`/`str`) separation.",
          "**In Practice (Assembly)**: Understanding Apple M-series / Android ARM64 ABI differences compared to x86-64."
        ],
        "howItWorks": "ARM64 ALU instructions NEVER touch memory directly (load with `ldr` / `ldp`, compute on registers, store with `str` / `stp`). Common pitfall to avoid: Calling nested `bl subfunc` inside an ARM64 routine without saving `lr` (`x30`)—returning jumps back to the inner call site endlessly!",
        "syntax": "add x0, x1, x2      // x0 = x1 + x2\nstp x29, x30, [sp, #-16]!  // push fp, lr",
        "keyRules": [
          "ARM64 ALU instructions NEVER touch memory directly (load with `ldr` / `ldp`, compute on registers, store with `str` / `stp`).",
          "In non-leaf ARM64 functions (`bl helper`), ALWAYS save `x29` (`fp`) and `x30` (`lr`) onto the stack (`stp x29, x30, [sp, #-16]!`)—otherwise nested `bl` overwrites `x30` causing infinite loop on `ret`!",
          "Stack pointer `sp` on ARM64 hardware MUST remain 16-byte aligned *at every dereference* (hardware enforces 16B SP alignment!)."
        ],
        "commonMistakes": [
          "Calling nested `bl subfunc` inside an ARM64 routine without saving `lr` (`x30`)—returning jumps back to the inner call site endlessly!",
          "Adjusting ARM64 `sp` by 8 bytes instead of 16 bytes (raises immediate hardware SP alignment fault when dereferencing `[sp]`)."
        ],
        "terminology": [
          {
            "term": "ARM64 (AArch64) Architecture: RISC Load/Store & Link Register",
            "definition": "ARM64 (Apple Silicon, mobile phones, AWS Graviton) uses fixed 32-bit instruction encoding, 31 general 64-bit registers (`x0..x30`, `w0..w30` for 32-bit zero-extended), true 3-operand ALU (`add x0, x1, x2`), **Link Register `x30` (`lr`)** for calls (`bl` does NOT push return address to stack automatically!), `xzr`/`wzr` hardware zero register, and strict **Load/Store** (`ldr`/`str`) separation."
          }
        ],
        "code": "// AArch64 add(a, b): args x0, x1 -> return x0\nadd x0, x0, x1\nret",
        "expectedOutput": "x0 = a + b",
        "lineByLine": [
          {
            "line": "// AArch64 add(a, b): args x0, x1 -> return x0",
            "explanation": "`add x0, x0, x1` stores sum directly into return register `x0`."
          },
          {
            "line": "add x0, x0, x1",
            "explanation": "`ret` jumps cleanly to link register `x30` (`lr`) without touching stack for leaf functions!"
          }
        ],
        "exercise": {
          "title": "ARM64 (AArch64) Architecture: RISC Load/Store & Link Register Practice",
          "question": "Write ARM64 3-operand instruction multiplying-unrelated `sub x0, x1, x2` comment (`x0 = x1 - x2`).",
          "requirements": [
            "ARM64 ALU instructions NEVER touch memory directly (load with `ldr` / `ldp`, compute on registers, store with `str` / `stp`)."
          ],
          "starterCode": "// ARM64 subtract x2 from x1 into x0\n",
          "hint": "`sub x0, x1, x2`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "x0 = x1 - x2"
            }
          ],
          "solutionCode": "sub x0, x1, x2  // x0 = x1 - x2",
          "solutionExplanation": "`sub x0, x1, x2`. Produces exact output `x0 = x1 - x2`."
        },
        "mcqs": [
          {
            "q": "Unlike x86 `call`, how does ARM64 `bl func` save the return address?",
            "opts": [
              "Pushes onto `[sp]` automatically",
              "Stores return address into register **`x30` (`lr`)** without touching stack",
              "Saves in `pc`",
              "Saves in `x0`"
            ],
            "ans": 1,
            "exp": "Leaf functions skip stack push/pop completely; non-leaf functions save `x29, x30` cleanly."
          },
          {
            "q": "Hardware restriction unique to `sp` on ARM64 whenever dereferenced (`ldr x0, [sp]`)?",
            "opts": [
              "8-byte aligned",
              "Strictly 16-byte aligned in hardware (hardware alignment fault otherwise!)",
              "Zeroed",
              "Read-only"
            ],
            "ans": 1,
            "exp": "AArch64 requires `sp % 16 == 0` on memory accesses through `sp`."
          },
          {
            "q": "What is register `xzr` on ARM64?",
            "opts": [
              "Return code",
              "Hardware zero register (always reads 0, discards writes cleanly)",
              "Stack base",
              "Flags"
            ],
            "ans": 1,
            "exp": "`str xzr, [x0]` writes 8 zero bytes directly."
          },
          {
            "q": "Why does writing `w0` clear upper 32 bits of `x0` on ARM64?",
            "opts": [
              "Bug",
              "Identical to x86-64 `eax` rule: 32-bit register writes zero-extend cleanly to 64 bits",
              "Only on Apple M1",
              "Needs `uxtw`"
            ],
            "ans": 1,
            "exp": "Zero-extension avoids partial register stalls."
          },
          {
            "q": "Which registers pass args 1..8 and return values on standard AArch64 ABI?",
            "opts": [
              "`rdi..r9`",
              "`x0..x7` (`x0` returns)",
              "`r0..r3`",
              "`a0..a7`"
            ],
            "ans": 1,
            "exp": "ARM64 passes up to 8 integer/pointer parameters cleanly in registers."
          }
        ]
      }
    ]
  },
  {
    "id": "asm-m2-control-loops-abi",
    "title": "Module 2: Loops, String Ops, Recursion & Syscall Mechanics",
    "description": "Counting Loops, Bottom-Tested Loops & Branch Prediction, Traversing Arrays, Strides & Base+Index Addressing, String Instructions (rep movsb), C Strings & Zero Terminators, Call/Ret, Red Zone, Leaf Optimizations & Tail-Call Elimination.",
    "topics": [
      {
        "id": "asm-loops-counters",
        "title": "Counting Loops, Bottom-Tested Loops & Branch Prediction",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Counting Loops, Bottom-Tested Loops & Branch Prediction",
          "Assembly core syntax & usage",
          "NEVER confuse `loop` x86 legacy opcode (`loop label`) as fast—`dec rcx; ",
          "Avoid: Emitting the legacy x86 `loop` instruction in tight code (slow m"
        ],
        "shortSummary": "Compilers transform `for (i = 0; i < n; i++)` into **bottom-tested (do-while) loops** guarded by one initial check (`test n, n; jle done`), eliminating the extra unconditional backward jump every iteration so hot loops stay a tight single conditional branch (`inc rcx; cmp rcx, rdi; jl loop`).",
        "whyImportant": "Minimizing instruction fetch and branch-predictor overhead in tight loops.",
        "realWorldUse": "Hash functions, compression decoders, and array reductions.",
        "explanation": [
          "Compilers transform `for (i = 0; i < n; i++)` into **bottom-tested (do-while) loops** guarded by one initial check (`test n, n; jle done`), eliminating the extra unconditional backward jump every iteration so hot loops stay a tight single conditional branch (`inc rcx; cmp rcx, rdi; jl loop`).",
          "**In Practice (Assembly)**: Minimizing instruction fetch and branch-predictor overhead in tight loops."
        ],
        "howItWorks": "NEVER confuse `loop` x86 legacy opcode (`loop label`) as fast—`dec rcx; jnz label` is dramatically faster on modern x86 CPUs than the slow microcoded `loop` instruction! Common pitfall to avoid: Emitting the legacy x86 `loop` instruction in tight code (slow microcode penalty!).",
        "syntax": "    xor eax, eax\n    test ecx, ecx\n    jle done\nloop_top:\n    add eax, ecx\n    dec ecx\n    jnz loop_top\ndone:",
        "keyRules": [
          "NEVER confuse `loop` x86 legacy opcode (`loop label`) as fast—`dec rcx; jnz label` is dramatically faster on modern x86 CPUs than the slow microcoded `loop` instruction!",
          "Prefer bottom-tested loops (`if (n > 0) do { ... } while (--n)`) so the loop footer uses 1 conditional jump instead of 2 jumps per iteration.",
          "Remember `inc`/`dec` preserve `CF` (Carry Flag) while updating `ZF`/`SF`/`OF`!"
        ],
        "commonMistakes": [
          "Emitting the legacy x86 `loop` instruction in tight code (slow microcode penalty!).",
          "Entering a bottom-tested loop without checking `n <= 0` first (wraps unsigned `n=0` to 4 billion iterations!)."
        ],
        "terminology": [
          {
            "term": "Counting Loops, Bottom-Tested Loops & Branch Prediction",
            "definition": "Compilers transform `for (i = 0; i < n; i++)` into **bottom-tested (do-while) loops** guarded by one initial check (`test n, n; jle done`), eliminating the extra unconditional backward jump every iteration so hot loops stay a tight single conditional branch (`inc rcx; cmp rcx, rdi; jl loop`)."
          }
        ],
        "code": "; Sum 1..4 cleanly using countdown loop:\nmov ecx, 4\nxor eax, eax\n; iter1: eax=4, ecx=3; iter2: 7,2; iter3: 9,1; iter4: 10,0\n; result eax=10",
        "expectedOutput": "eax=10",
        "lineByLine": [
          {
            "line": "; Sum 1..4 cleanly using countdown loop:",
            "explanation": "`dec ecx; jnz` sets `ZF=1` cleanly right on `dec` reaching 0—saving a separate `cmp` instruction!"
          }
        ],
        "exercise": {
          "title": "Counting Loops, Bottom-Tested Loops & Branch Prediction Practice",
          "question": "Trace `sum 1..5` (`5+4+3+2+1`) leaving `eax = 15` (`eax=15`).",
          "requirements": [
            "NEVER confuse `loop` x86 legacy opcode (`loop label`) as fast—`dec rcx; jnz label` is dramatically faster on modern x86 CPUs than the slow microcoded `loop` instruction!"
          ],
          "starterCode": "; Sum 1..5 into eax\n; 5 + 4 + 3 + 2 + 1\n",
          "hint": "Countdown `ecx = 5..1` accumulates `15` cleanly into `eax`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "eax=15"
            }
          ],
          "solutionCode": "; ecx=5..1 -> eax = 15",
          "solutionExplanation": "Countdown `ecx = 5..1` accumulates `15` cleanly into `eax`. Produces exact output `eax=15`."
        },
        "mcqs": [
          {
            "q": "Why do compilers avoid the x86 `loop label` instruction in favor of `dec rcx; jnz label`?",
            "opts": [
              "32-bit only",
              "`dec + jnz` fuses into a single macro-op at 1 cycle, whereas legacy `loop` runs slowly via microcode",
              "Uses wrong reg",
              "Modifies rsp"
            ],
            "ans": 1,
            "exp": "Macro-op fusion executes `dec/cmp + jcc` in one slot."
          },
          {
            "q": "What happens if a bottom-tested `dec rcx; jnz top` loop runs when `rcx == 0` on entry?",
            "opts": [
              "Exits immediately",
              "Underflows `0 -> 0xFFFFFFFFFFFFFFFF` and executes `2^64` iterations!",
              "Throws fault",
              "Runs once only"
            ],
            "ans": 1,
            "exp": "Always guard empty entry with `test rcx, rcx; jz done`."
          },
          {
            "q": "Why rotate `while (cond) { body; }` to `if (cond) do { body; } while (cond);` in assembly?",
            "opts": [
              "Fewer bytes always",
              "Cuts dynamic jumps per iteration from 2 (conditional + jmp) down to 1",
              "Prevents overflow",
              "Uses stack"
            ],
            "ans": 1,
            "exp": "Removes unconditional backward `jmp` from hot path."
          },
          {
            "q": "Which flag does `dec` deliberately NOT touch compared to `sub rcx, 1`?",
            "opts": [
              "`ZF`",
              "`CF` (Carry Flag stays intact for multi-precision loops!)",
              "`SF`",
              "`OF`"
            ],
            "ans": 1,
            "exp": "`inc`/`dec` preserve `CF` so `adc` multi-word loops remain clean."
          },
          {
            "q": "What is macro-op fusion?",
            "opts": [
              "Combining functions",
              "CPU frontend fusing `cmp`/`test`/`dec` + adjacent `jcc` into one single micro-operation",
              "SIMD linking",
              "Inline macro"
            ],
            "ans": 1,
            "exp": "Modern x86 decoders fuse flag-setter + jump."
          }
        ]
      },
      {
        "id": "asm-arrays-pointers",
        "title": "Traversing Arrays, Strides & Base+Index Addressing",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Traversing Arrays, Strides & Base+Index Addressing",
          "Assembly core syntax & usage",
          "ALWAYS compare memory addresses with **unsigned** branches (`jb`/`ja`), ",
          "Avoid: Comparing high virtual pointer addresses (`0xFFFF...`) using sig"
        ],
        "shortSummary": "Traversing typed arrays (`int32_t *`, `int64_t *`) uses SIB scale addressing `[base + idx*4]` / `[base + idx*8]` or pointer increments `add rdi, 8`.",
        "whyImportant": "Scanning buffers quickly with minimal register pressure.",
        "realWorldUse": "Summing typed buffers, strlen zero-byte scanning, and ring-buffer indexing.",
        "explanation": [
          "Traversing typed arrays (`int32_t *`, `int64_t *`) uses SIB scale addressing `[base + idx*4]` / `[base + idx*8]` or pointer increments `add rdi, 8`. Comparing pointers (`cmp ptr, endPtr`) matches modern C++ iterator loops with zero index register.",
          "**In Practice (Assembly)**: Scanning buffers quickly with minimal register pressure."
        ],
        "howItWorks": "ALWAYS compare memory addresses with **unsigned** branches (`jb`/`ja`), NEVER signed `jl`/`jg`! Common pitfall to avoid: Comparing high virtual pointer addresses (`0xFFFF...`) using signed `jl` instead of unsigned `jb`!",
        "syntax": "mov eax, [rdi + rcx*4]  ; arr[i] for int32_t*",
        "keyRules": [
          "ALWAYS compare memory addresses with **unsigned** branches (`jb`/`ja`), NEVER signed `jl`/`jg`!",
          "Precompute `endPtr = base + n * elemSize` with `lea rdx, [rdi + rsi*8]` before looping to avoid multiplying inside the loop body.",
          "Respect `sizeof` alignment padding when computing struct member offsets manually."
        ],
        "commonMistakes": [
          "Comparing high virtual pointer addresses (`0xFFFF...`) using signed `jl` instead of unsigned `jb`!",
          "Incrementing `rdi` by `1` instead of `4` or `8` on typed arrays, producing misaligned garbage reads!"
        ],
        "terminology": [
          {
            "term": "Traversing Arrays, Strides & Base+Index Addressing",
            "definition": "Traversing typed arrays (`int32_t *`, `int64_t *`) uses SIB scale addressing `[base + idx*4]` / `[base + idx*8]` or pointer increments `add rdi, 8`."
          }
        ],
        "code": "; Sum array using pointer + end pointer:\n; loop: add rax, [rdi]; add rdi, 8; cmp rdi, rsi; jb loop",
        "expectedOutput": "pointer traversal uses jb unsigned",
        "lineByLine": [
          {
            "line": "; Sum array using pointer + end pointer:",
            "explanation": "Advances `rdi` by `8` bytes (`int64_t` stride) per element."
          },
          {
            "line": "; loop: add rax, [rdi]; add rdi, 8; cmp rdi, rsi; jb loop",
            "explanation": "Compares addresses cleanly using unsigned `jb` (`Jump Below`), NEVER signed `jl` (kernel/high half addresses have sign bit 1!)."
          }
        ],
        "exercise": {
          "title": "Traversing Arrays, Strides & Base+Index Addressing Practice",
          "question": "Given `base = 0x1000` of 8-byte `int64_t` elements, compute byte offset of index `3` (`24`).",
          "requirements": [
            "ALWAYS compare memory addresses with **unsigned** branches (`jb`/`ja`), NEVER signed `jl`/`jg`!"
          ],
          "starterCode": "; index 3 * 8 bytes = ?\n",
          "hint": "3 * 8 = 24 bytes (address `0x1018`).",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "24"
            }
          ],
          "solutionCode": "; offset = 3 * 8 = 24",
          "solutionExplanation": "3 * 8 = 24 bytes (address `0x1018`). Produces exact output `24`."
        },
        "mcqs": [
          {
            "q": "Why MUST virtual memory addresses be compared using `jb`/`ja` instead of `jl`/`jg`?",
            "opts": [
              "No diff",
              "Addresses above 2^63 (kernel/high space) look negative as signed ints, reversing `jl`!",
              "Signed is slower",
              "Assembler rejects `jl`"
            ],
            "ans": 1,
            "exp": "Memory addresses are strictly unsigned 64-bit integers."
          },
          {
            "q": "What computes `end = ptr + len * 8` cleanly without `imul` or modifying flags?",
            "opts": [
              "`mov`",
              "`lea rdx, [rdi + rsi*8]`",
              "`add`",
              "`push`"
            ],
            "ans": 1,
            "exp": "`lea` folds scaled offset arithmetic cleanly."
          },
          {
            "q": "How many bytes advance per `int32_t` array element?",
            "opts": [
              "1",
              "4",
              "8",
              "16"
            ],
            "ans": 1,
            "exp": "32-bit int spans 4 bytes (`scale = 4`)."
          },
          {
            "q": "What happens if a struct contains `{ char a; int64_t b; }` under standard System V ABI alignment?",
            "opts": [
              "9 bytes total",
              "7 bytes of padding inserted after `a` so `b` sits cleanly at 8-byte aligned offset `8` (`sizeof == 16`)",
              "No padding",
              "Reverse order"
            ],
            "ans": 1,
            "exp": "Fields naturally align to their own width."
          },
          {
            "q": "What x86-64 instruction scans strings cleanly (`repne scasb`) vs AVX2?",
            "opts": [
              "`repne scasb` beats AVX2",
              "Modern `pcmpeqb` / `vpcmpeqb` SIMD scans 16-32 bytes per cycle, beating legacy `repne scasb` massively!",
              "Same speed",
              "SSE invalid on strings"
            ],
            "ans": 1,
            "exp": "Vectorized libc `strlen`/`memchr` outpaces byte-at-a-time string instructions."
          }
        ]
      },
      {
        "id": "asm-strings-memory-ops",
        "title": "String Instructions (rep movsb), C Strings & Zero Terminators",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "String Instructions (rep movsb), C Strings & Zero Terminators",
          "Assembly core syntax & usage",
          "If a privileged/handler routine ever sets Direction Flag (`std` for back",
          "Avoid: Using `std` (backward copy) and forgetting `cld` before `ret`—br"
        ],
        "shortSummary": "Null-terminated C strings store ASCII/UTF-8 bytes ending at `0x00`.",
        "whyImportant": "Understanding libc `memcpy`/`memset` hardware fast-paths and null-terminator scanning.",
        "realWorldUse": "Kernel copy loops (`copy_to_user`) and inline `memset` zeroing.",
        "explanation": [
          "Null-terminated C strings store ASCII/UTF-8 bytes ending at `0x00`. Legacy `rep movsb` (Enhanced FSRM on modern x86 CPUs) copies `rcx` bytes from `[rsi]` to `[rdi]` cleanly when Direction Flag `DF = 0` (`cld`, ALWAYS cleared by SysV/Win64 ABIs!).",
          "**In Practice (Assembly)**: Understanding libc `memcpy`/`memset` hardware fast-paths and null-terminator scanning."
        ],
        "howItWorks": "If a privileged/handler routine ever sets Direction Flag (`std` for backward overlap `memmove`), ALWAYS restore `cld` immediately before returning or calling ABI functions! Common pitfall to avoid: Using `std` (backward copy) and forgetting `cld` before `ret`—breaks every downstream library function!",
        "syntax": "cld             ; DF=0 -> increment rsi/rdi upward\nrep movsb       ; copy rcx bytes [rsi] -> [rdi]",
        "keyRules": [
          "If a privileged/handler routine ever sets Direction Flag (`std` for backward overlap `memmove`), ALWAYS restore `cld` immediately before returning or calling ABI functions!",
          "Check `test al, al` (`cmp byte [rdi], 0`) cleanly on byte loads `movzx` rather than reading past buffer bounds!",
          "Do NOT use unaligned arbitrary `rep movsb` blindly on overlapping buffers `[rsi] -> [rsi+4]` going forward (`DF=0` clobbers src before reading!)."
        ],
        "commonMistakes": [
          "Using `std` (backward copy) and forgetting `cld` before `ret`—breaks every downstream library function!",
          "Using `rep movsb` blindly on forward-overlapping `memmove` regions."
        ],
        "terminology": [
          {
            "term": "String Instructions (rep movsb), C Strings & Zero Terminators",
            "definition": "Null-terminated C strings store ASCII/UTF-8 bytes ending at `0x00`."
          }
        ],
        "code": "; memset([rdi], 0, rcx) cleanly:\n; xor eax, eax\n; rep stosb",
        "expectedOutput": "DF=0 guaranteed on ABI calls",
        "lineByLine": [
          {
            "line": "; memset([rdi], 0, rcx) cleanly:",
            "explanation": "`rep stosb` fills `rcx` bytes at `[rdi]` with `al` cleanly (`0` when `xor eax, eax`)."
          },
          {
            "line": "; xor eax, eax",
            "explanation": "System V and Win64 ABIs mandate `DF == 0` across every function boundary!"
          }
        ],
        "exercise": {
          "title": "String Instructions (rep movsb), C Strings & Zero Terminators Practice",
          "question": "State which flag (`DF`) must always be `0` across ABI function calls (`DF=0`).",
          "requirements": [
            "If a privileged/handler routine ever sets Direction Flag (`std` for backward overlap `memmove`), ALWAYS restore `cld` immediately before returning or calling ABI functions!"
          ],
          "starterCode": "; Direction flag ABI rule\n",
          "hint": "Cleared via `cld`, `DF=0`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "DF=0"
            }
          ],
          "solutionCode": "; cld guarantees DF=0 across function calls",
          "solutionExplanation": "Cleared via `cld`, `DF=0`. Produces exact output `DF=0`."
        },
        "mcqs": [
          {
            "q": "What MUST the Direction Flag (`DF`) equal upon calling or returning from C/OS functions?",
            "opts": [
              "1",
              "`0` (cleared via `cld` so string ops move forward in memory)",
              "Undefined",
              "Matches ZF"
            ],
            "ans": 1,
            "exp": "Both SysV AMD64 and Win64 mandate `DF = 0`."
          },
          {
            "q": "In `rep stosb`, which three registers control destination, fill byte, and count?",
            "opts": [
              "`rsi`, `ebx`, `rdx`",
              "`rdi` (dst), `al` (byte value), `rcx` (count)",
              "`rax`, `rdi`, `rsi`",
              "`rsp`, `al`, `rbp`"
            ],
            "ans": 1,
            "exp": "Mnemonic: **DI** = Destination Index, **SI** = Source Index, **CX** = Counter."
          },
          {
            "q": "Why does `memmove` copy BACKWARD (`std`) when `dst > src` and regions overlap?",
            "opts": [
              "Faster",
              "Forward copy overwrites trailing source bytes before they get read!",
              "Hardware bug",
              "Saves rcx"
            ],
            "ans": 1,
            "exp": "Backward copy preserves untouched high-address overlap bytes."
          },
          {
            "q": "What marks the end of a standard C/ASCII string in memory?",
            "opts": [
              "Length header word",
              "Null byte `0x00` (`'\\0'`)",
              "0xFF",
              "Newline"
            ],
            "ans": 1,
            "exp": "Zero byte terminator terminates `strlen`/`puts` scans."
          },
          {
            "q": "Why do modern x86 CPUs include ERMSB/FSRM hardware support?",
            "opts": [
              "Removes MMU",
              "Accelerates `rep movsb`/`stosb` internally in cache-line/wide chunks cleanly",
              "Replaces AVX",
              "Disables interrupts"
            ],
            "ans": 1,
            "exp": "Fast Short Rep Mov lets simple `rep movsb` compete with vector loops."
          }
        ]
      },
      {
        "id": "asm-calls-recursion",
        "title": "Call/Ret, Red Zone, Leaf Optimizations & Tail-Call Elimination",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Call/Ret, Red Zone, Leaf Optimizations & Tail-Call Elimination",
          "Assembly core syntax & usage",
          "Linux kernel & OS interrupt handlers MUST compile with **`-mno-red-zone`",
          "Avoid: Using `[rsp - 16]` red-zone scratch memory inside a *non-leaf* f"
        ],
        "shortSummary": "A `call` pushes 8-byte return `rip` and jumps; `ret` pops it cleanly.",
        "whyImportant": "Writing zero-overhead recursion and understanding why kernel/Windows code disables the Red Zone (`-mno-red-zone`).",
        "realWorldUse": "OS interrupt handlers (red zone corrupts if hardware pushes stack frames directly at `rsp`!) and functional tail-recursion in LLVM.",
        "explanation": [
          "A `call` pushes 8-byte return `rip` and jumps; `ret` pops it cleanly. **Leaf functions** (calling no subroutines) skip prologue frame setup completely—and on Linux/macOS SysV, can even use the **128-byte Red Zone** *below* `rsp` without moving `rsp`! Meanwhile **tail-call optimization** replaces `call f; ret` with a plain `jmp f` sharing the stack frame!",
          "**In Practice (Assembly)**: Writing zero-overhead recursion and understanding why kernel/Windows code disables the Red Zone (`-mno-red-zone`)."
        ],
        "howItWorks": "Linux kernel & OS interrupt handlers MUST compile with **`-mno-red-zone`** because hardware interrupt frames overwrite `[rsp - 128 .. rsp]` immediately! Common pitfall to avoid: Using `[rsp - 16]` red-zone scratch memory inside a *non-leaf* function that then executes `call child`—`call` pushes return address right onto `[rsp - 8]` and clobbers `[rsp - 16]`!",
        "syntax": "; Tail call `return helper(x);`:\n; Clean stack / restore callee regs, then `jmp helper` instead of `call helper; ret`!",
        "keyRules": [
          "Linux kernel & OS interrupt handlers MUST compile with **`-mno-red-zone`** because hardware interrupt frames overwrite `[rsp - 128 .. rsp]` immediately!",
          "Windows x64 ABI has NO red zone (instead caller reserves 32-byte shadow/home space *above* return addr).",
          "Never execute `jmp target` for tail calls until *all* local pushes (`pop rbp`) have been undone (`rsp` must point right at caller's return address!)."
        ],
        "commonMistakes": [
          "Using `[rsp - 16]` red-zone scratch memory inside a *non-leaf* function that then executes `call child`—`call` pushes return address right onto `[rsp - 8]` and clobbers `[rsp - 16]`!",
          "Running `jmp nextFunc` before popping `rbp`/`rbx`—callee returns directly into caller with garbage stack!"
        ],
        "terminology": [
          {
            "term": "Call/Ret, Red Zone, Leaf Optimizations & Tail-Call Elimination",
            "definition": "A `call` pushes 8-byte return `rip` and jumps; `ret` pops it cleanly."
          }
        ],
        "code": "; Leaf function: int square(int x) { return x * x; }\n; mov eax, edi\n; imul eax, edi\n; ret   -> ZERO stack push/pop!",
        "expectedOutput": "zero stack overhead leaf",
        "lineByLine": [
          {
            "line": "; Leaf function: int square(int x) { return x * x; }",
            "explanation": "`square` receives `edi`, multiplies `eax *= edi`, and executes `ret` using zero stack slots!"
          }
        ],
        "exercise": {
          "title": "Call/Ret, Red Zone, Leaf Optimizations & Tail-Call Elimination Practice",
          "question": "State the byte size of the System V AMD64 Red Zone below `rsp` (`128`).",
          "requirements": [
            "Linux kernel & OS interrupt handlers MUST compile with **`-mno-red-zone`** because hardware interrupt frames overwrite `[rsp - 128 .. rsp]` immediately!"
          ],
          "starterCode": "; SysV AMD64 Red Zone size in bytes\n",
          "hint": "128 bytes below `rsp`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "128"
            }
          ],
          "solutionCode": "; SysV AMD64 Red Zone = 128 bytes",
          "solutionExplanation": "128 bytes below `rsp`. Produces exact output `128`."
        },
        "mcqs": [
          {
            "q": "Why MUST OS kernel C/ASM code compile with `-mno-red-zone` on x86-64?",
            "opts": [
              "Slows syscalls",
              "Hardware exceptions/interrupts in ring-0 push CPU state directly at `rsp`, clobbering any red-zone locals below `rsp`!",
              "No `rbp`",
              "Not supported by clang"
            ],
            "ans": 1,
            "exp": "Interrupt stack push occurs using current `rsp` when no privilege switch happens."
          },
          {
            "q": "Why can ONLY *leaf* functions safely keep data in the 128-byte SysV Red Zone without adjusting `rsp`?",
            "opts": [
              "Smaller regs",
              "Calling another function (`call` or signal-unsafe pushes) immediately overwrites memory right below `rsp`",
              "Only Linux",
              "Faster branch"
            ],
            "ans": 1,
            "exp": "Subroutine calls grow stack directly downward into the red zone."
          },
          {
            "q": "What transforms `return helper(x);` into O(1) stack space in assembly?",
            "opts": [
              "Loop unrolling",
              "Tail-call optimization: restoring frame then executing `jmp helper` instead of `call helper; ret`",
              "Inlining always",
              "Red zone"
            ],
            "ans": 1,
            "exp": "`jmp` reuses the caller's return address already on stack."
          },
          {
            "q": "Which single instruction does `ret` perform?",
            "opts": [
              "`jmp rbp`",
              "Pops 8-byte return address from `[rsp]` into `rip` (and increments `rsp += 8`)",
              "Zeroes `rax`",
              "Exits kernel"
            ],
            "ans": 1,
            "exp": "Symmetric inverse of `call`."
          },
          {
            "q": "Does Windows x64 ABI include a 128-byte Red Zone below `rsp`?",
            "opts": [
              "Yes, identical",
              "No—Win64 has NO red zone (caller instead allocates 32-byte home space above return address)",
              "Only 64 bytes",
              "Only for floats"
            ],
            "ans": 1,
            "exp": "Win64 SEH/stack walking forbids unallocated writes below `rsp`."
          }
        ]
      },
      {
        "id": "asm-floating-point-xmm",
        "title": "Scalar Floating-Point ABI (XMM Registers) & Conversions",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Scalar Floating-Point ABI (XMM Registers) & Conversions",
          "Assembly core syntax & usage",
          "In SysV AMD64: integer registers (`rdi..r9`) and float registers (`xmm0.",
          "Avoid: Confusing Win64 positional slots (`xmm1` for 2nd arg even if 1st"
        ],
        "shortSummary": "Forget legacy x87 `fld/fstp` stack registers: 64-bit x86-64 performs ALL IEEE-754 float math inside `xmm0..xmm7` (`addss`/`addsd` = scalar single/double).",
        "whyImportant": "Calling math routines cleanly across ABI boundaries and reading float disassembly accurately.",
        "realWorldUse": "Game engine vector math, DSP audio callbacks, and compiler diagnostics.",
        "explanation": [
          "Forget legacy x87 `fld/fstp` stack registers: 64-bit x86-64 performs ALL IEEE-754 float math inside `xmm0..xmm7` (`addss`/`addsd` = scalar single/double). Under SysV AMD64, floating arguments use `xmm0..xmm7` independently from integer `rdi..r9` (`foo(int a, double b)` passes `a` in `edi` and `b` in `xmm0`, NOT `xmm1`!).",
          "**In Practice (Assembly)**: Calling math routines cleanly across ABI boundaries and reading float disassembly accurately."
        ],
        "howItWorks": "In SysV AMD64: integer registers (`rdi..r9`) and float registers (`xmm0..xmm7`) count *independently*! (`void f(int a, double b)` puts `a` in `edi`, `b` in `xmm0`!). Common pitfall to avoid: Confusing Win64 positional slots (`xmm1` for 2nd arg even if 1st arg was `int`) vs SysV independent queues (`xmm0` for 1st float arg!).",
        "syntax": "addsd xmm0, xmm1       ; scalar double x0 += x1\ncvtsi2sd xmm0, rdi     ; convert int64 rdi -> float64 xmm0",
        "keyRules": [
          "In SysV AMD64: integer registers (`rdi..r9`) and float registers (`xmm0..xmm7`) count *independently*! (`void f(int a, double b)` puts `a` in `edi`, `b` in `xmm0`!).",
          "In Win64 ABI: float/int arguments share *positional slots* (`f(int a, double b)` puts `a` in `ecx`, `b` in `xmm1`, skipping `xmm0`!).",
          "Compare NaN-aware floats with `ucomisd` and check Parity Flag `PF` (`jp`) before `ja`/`jb` because NaN sets `ZF=1, PF=1, CF=1`!"
        ],
        "commonMistakes": [
          "Confusing Win64 positional slots (`xmm1` for 2nd arg even if 1st arg was `int`) vs SysV independent queues (`xmm0` for 1st float arg!).",
          "Using bare `je` after `ucomisd` without checking `jp` (NaN sets `ZF=1` alongside `PF=1`, making plain `je` say `NaN == NaN` unless `jp` guards it!)."
        ],
        "terminology": [
          {
            "term": "Scalar Floating-Point ABI (XMM Registers) & Conversions",
            "definition": "Forget legacy x87 `fld/fstp` stack registers: 64-bit x86-64 performs ALL IEEE-754 float math inside `xmm0..xmm7` (`addss`/`addsd` = scalar single/double)."
          }
        ],
        "code": "; double mix(int n, double x): n -> edi, x -> xmm0, return -> xmm0\n; cvtsi2sd xmm1, edi\n; addsd xmm0, xmm1\n; ret",
        "expectedOutput": "float arg 1 in xmm0",
        "lineByLine": [
          {
            "line": "; double mix(int n, double x): n -> edi, x -> xmm0, return -> xmm0",
            "explanation": "Integer and float register banks track parameter indices *independently* in SysV AMD64!"
          },
          {
            "line": "; cvtsi2sd xmm1, edi",
            "explanation": "`cvtsi2sd` converts signed integer to scalar double IEEE-754."
          }
        ],
        "exercise": {
          "title": "Scalar Floating-Point ABI (XMM Registers) & Conversions Practice",
          "question": "State which XMM register holds `double b` in SysV `void f(int a, double b)` (`xmm0`).",
          "requirements": [
            "In SysV AMD64: integer registers (`rdi..r9`) and float registers (`xmm0..xmm7`) count *independently*! (`void f(int a, double b)` puts `a` in `edi`, `b` in `xmm0`!)."
          ],
          "starterCode": "; SysV float reg for double b in f(int a, double b)\n",
          "hint": "SysV counts float regs separately -> `xmm0`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "xmm0"
            }
          ],
          "solutionCode": "; SysV: int a -> edi, double b -> xmm0",
          "solutionExplanation": "SysV counts float regs separately -> `xmm0`. Produces exact output `xmm0`."
        },
        "mcqs": [
          {
            "q": "In Linux SysV AMD64 `double calc(int n, double x)`, which registers hold `n` and `x`?",
            "opts": [
              "`edi` and `xmm1`",
              "`edi` and `xmm0` (int and float register counts advance independently!)",
              "`rdi` and `rsi`",
              "`xmm0` and `xmm1`"
            ],
            "ans": 1,
            "exp": "Win64 pairs slot 1=`rcx`, slot 2=`xmm1`; SysV keeps separate counters."
          },
          {
            "q": "Why check Parity Flag (`jp`) right after `ucomisd` when comparing floating-point numbers?",
            "opts": [
              "Checks odd ints",
              "An unordered `NaN` comparison sets `ZF=1, CF=1, PF=1`, fooling bare `je` if `jp` isn't checked first!",
              "Aligns double",
              "Saves flags"
            ],
            "ans": 1,
            "exp": "`PF == 1` catches unordered `NaN` cleanly."
          },
          {
            "q": "Which suffix distinguishes Scalar Double (64-bit) vs Scalar Single (32-bit) SSE ops?",
            "opts": [
              "`pd` vs `ps`",
              "`sd` (`addsd`) vs `ss` (`addss`)",
              "`qd` vs `qs`",
              "`f64` vs `f32`"
            ],
            "ans": 1,
            "exp": "`s` = scalar (`sd`/`ss`), `p` = packed vector (`pd`/`ps`)."
          },
          {
            "q": "Which register returns a `double` from a function on x86-64 (both SysV and Win64)?",
            "opts": [
              "`rax`",
              "`xmm0`",
              "`st0`",
              "`v0`"
            ],
            "ans": 1,
            "exp": "Both ABIs return float/double in `xmm0`."
          },
          {
            "q": "What does `cvttsd2si eax, xmm0` do compared to `cvtsd2si`?",
            "opts": [
              "Unsigned only",
              "Extra `t` truncates toward zero (matching C `(int)x` cast!), whereas `cvtsd2si` uses MXCSR rounding mode",
              "Doubles value",
              "Throws trap"
            ],
            "ans": 1,
            "exp": "C float-to-int truncation uses `cvtt*`."
          }
        ]
      },
      {
        "id": "asm-syscalls-os",
        "title": "Linux Syscalls vs Libc Wrappers & Kernel Boundaries",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Linux Syscalls vs Libc Wrappers & Kernel Boundaries",
          "Assembly core syntax & usage",
          "Linux `syscall` arg order: `rdi, rsi, rdx, r10, r8, r9` (**`r10` instead",
          "Avoid: Passing the 4th syscall argument in `rcx` by C-ABI habit instead"
        ],
        "shortSummary": "User-mode programs invoke OS services directly via `syscall` (Linux x86-64: syscall number in `rax`, args in `rdi, rsi, rdx, r10, r8, r9`, clobbering `rcx` & `r11`!).",
        "whyImportant": "Understanding kernel entry/exit register rules and why syscalls save/restore state differently from C calls.",
        "realWorldUse": "Writing minimal zero-dependency static ELF tools, strace debugging, and seccomp auditing.",
        "explanation": [
          "User-mode programs invoke OS services directly via `syscall` (Linux x86-64: syscall number in `rax`, args in `rdi, rsi, rdx, r10, r8, r9`, clobbering `rcx` & `r11`!). Notice arg 4 uses **`r10`** instead of `rcx` because the CPU overwrites `rcx` with the saved `rip` during `syscall`!",
          "**In Practice (Assembly)**: Understanding kernel entry/exit register rules and why syscalls save/restore state differently from C calls."
        ],
        "howItWorks": "Linux `syscall` arg order: `rdi, rsi, rdx, r10, r8, r9` (**`r10` instead of `rcx`!**). Common pitfall to avoid: Passing the 4th syscall argument in `rcx` by C-ABI habit instead of `r10` (`rcx` gets wiped to return address `rip` on entry!).",
        "syntax": "; write(1, msg, len):\nmov rax, 1     ; sys_write\nmov rdi, 1     ; stdout fd\nmov rsi, msg\nmov rdx, len\nsyscall",
        "keyRules": [
          "Linux `syscall` arg order: `rdi, rsi, rdx, r10, r8, r9` (**`r10` instead of `rcx`!**).",
          "A Linux `syscall` returns negative errno directly in `rax` (`-4095 .. -1`, e.g. `-2` = `-ENOENT`) rather than setting thread-local `errno` (libc wrapper negates and sets `errno`).",
          "Expect `syscall` to overwrite `rcx` (with `rip`) and `r11` (with `rflags`), so never rely on `rcx` surviving `syscall`!"
        ],
        "commonMistakes": [
          "Passing the 4th syscall argument in `rcx` by C-ABI habit instead of `r10` (`rcx` gets wiped to return address `rip` on entry!).",
          "Checking `errno` after raw `syscall` instead of testing `rax` in `-4095..-1` (`cmp rax, -4096; ja err`)."
        ],
        "terminology": [
          {
            "term": "Linux Syscalls vs Libc Wrappers & Kernel Boundaries",
            "definition": "User-mode programs invoke OS services directly via `syscall` (Linux x86-64: syscall number in `rax`, args in `rdi, rsi, rdx, r10, r8, r9`, clobbering `rcx` & `r11`!)."
          }
        ],
        "code": "; Linux x86-64 sys_write = 1, sys_exit = 60\n; Syscall clobbers ONLY rcx and r11 (preserving rbx,rbp,r12..r15 AND rdi,rsi,rdx,r10,r8,r9!)",
        "expectedOutput": "syscall arg4 uses r10",
        "lineByLine": [
          {
            "line": "; Linux x86-64 sys_write = 1, sys_exit = 60",
            "explanation": "User-space C calls pass 4th arg in `rcx`, while Linux `syscall` uses `r10` cleanly."
          }
        ],
        "exercise": {
          "title": "Linux Syscalls vs Libc Wrappers & Kernel Boundaries Practice",
          "question": "State the 4th argument register used by Linux x86-64 `syscall` (`r10`).",
          "requirements": [
            "Linux `syscall` arg order: `rdi, rsi, rdx, r10, r8, r9` (**`r10` instead of `rcx`!**)."
          ],
          "starterCode": "; Linux syscall arg 4 register (instead of rcx)\n",
          "hint": "`syscall` replaces `rcx` with `r10`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "r10"
            }
          ],
          "solutionCode": "; 4th arg of Linux syscall = r10",
          "solutionExplanation": "`syscall` replaces `rcx` with `r10`. Produces exact output `r10`."
        },
        "mcqs": [
          {
            "q": "Why does Linux x86-64 `syscall` pass its 4th parameter in `r10` instead of C ABI's `rcx`?",
            "opts": [
              "No rcx in kernel",
              "The x86-64 `syscall` hardware instruction overwrites `rcx` with return `rip` and `r11` with `rflags`!",
              "Faster decode",
              "Reserved for PID"
            ],
            "ans": 1,
            "exp": "Hardware `syscall` uses `rcx` internally for return address."
          },
          {
            "q": "How does raw Linux `syscall` signal an error like `ENOENT` (errno 2)?",
            "opts": [
              "Throws signal",
              "Returns negative value `-2` directly in `rax` (`-4095 .. -1`)",
              "Sets CF only",
              "Writes global errno"
            ],
            "ans": 1,
            "exp": "Libc syscall stubs check `rax >= -4095UL` and copy `-rax` to `errno` returning `-1`."
          },
          {
            "q": "On Linux x86-64, what syscall numbers invoke `read`, `write`, `exit`?",
            "opts": [
              "3, 4, 1 (32-bit int 0x80!)",
              "`0` (read), `1` (write), `60` (exit)",
              "10, 11, 12",
              "200, 201, 202"
            ],
            "ans": 1,
            "exp": "Beware confusing 32-bit `int 0x80` numbers with 64-bit `syscall` numbers!"
          },
          {
            "q": "Can macOS user programs hardcode raw Mach/BSD syscall numbers reliably across OS versions?",
            "opts": [
              "Yes safely",
              "No, Apple does not stabilize raw syscall numbers across macOS upgrades—link `libSystem`!",
              "Identical to Linux",
              "Requires AT&T"
            ],
            "ans": 1,
            "exp": "Unlike Linux's stable syscall ABI, macOS/Windows stabilize C user libraries (`libSystem` / `ntdll`), not raw syscall tables."
          },
          {
            "q": "Which two registers are clobbered directly by the `syscall` opcode hardware itself?",
            "opts": [
              "`rdi`, `rsi`",
              "`rcx` and `r11` (plus return `rax`)",
              "`rsp`, `rbp`",
              "`r12`, `r13`"
            ],
            "ans": 1,
            "exp": "Kernel preserves everything else."
          }
        ]
      },
      {
        "id": "asm-pic-relocations",
        "title": "Position-Independent Code (PIC), RIP-Relative Addressing & Inline ASM",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Position-Independent Code (PIC), RIP-Relative Addressing & Inline ASM",
          "Assembly core syntax & usage",
          "Put `default rel` at the top of modern NASM x86-64 files so `[sym]` uses",
          "Avoid: Using `mov rdi, msg` absolute 64-bit relocations inside an ELF s"
        ],
        "shortSummary": "Modern OS binaries run ASLR (Address Space Layout Randomization) using **RIP-relative addressing** (`lea rsi, [rel msg]`), allowing shared `.so`/`.dylib` libraries to execute at any virtual base address without text-section patching! In C/C++, **GCC extended inline assembly** declares explicit input/output/clobber constraints so the optimizer never breaks surrounding variables.",
        "whyImportant": "Making position-independent shared libraries (`.so`) cleanly and avoiding silent GCC inline-ASM clobber bugs.",
        "realWorldUse": "ASLR PIE executables, shared libraries, and Linux kernel `asm volatile` barrier/atomic helpers.",
        "explanation": [
          "Modern OS binaries run ASLR (Address Space Layout Randomization) using **RIP-relative addressing** (`lea rsi, [rel msg]`), allowing shared `.so`/`.dylib` libraries to execute at any virtual base address without text-section patching! In C/C++, **GCC extended inline assembly** declares explicit input/output/clobber constraints so the optimizer never breaks surrounding variables.",
          "**In Practice (Assembly)**: Making position-independent shared libraries (`.so`) cleanly and avoiding silent GCC inline-ASM clobber bugs."
        ],
        "howItWorks": "Put `default rel` at the top of modern NASM x86-64 files so `[sym]` uses RIP-relative ASLR-safe addressing! Common pitfall to avoid: Using `mov rdi, msg` absolute 64-bit relocations inside an ELF shared library (`-fPIC`) -> linker error `relocation R_X86_64_32S cannot be used when making a PIE object`!",
        "syntax": "lea rsi, [rel msg]   ; NASM RIP-relative load (ASLR / PIE safe!)",
        "keyRules": [
          "Put `default rel` at the top of modern NASM x86-64 files so `[sym]` uses RIP-relative ASLR-safe addressing!",
          "In C/C++ inline `asm`, NEVER read/write fixed registers without listing them in output/input/clobber lists (`\"cc\"`, `\"memory\"`), and prefer compiler intrinsics (`<immintrin.h>`) whenever possible!",
          "Understand PLT/GOT stubs for calls across shared-library boundaries (`call puts wrt ..plt` cleanly in ELF PIC)."
        ],
        "commonMistakes": [
          "Using `mov rdi, msg` absolute 64-bit relocations inside an ELF shared library (`-fPIC`) -> linker error `relocation R_X86_64_32S cannot be used when making a PIE object`!",
          "Writing GCC inline `asm(\"xor eax, eax\")` without telling GCC `eax` is clobbered—corrupts C locals silently under `-O2`!"
        ],
        "terminology": [
          {
            "term": "Position-Independent Code (PIC), RIP-Relative Addressing & Inline ASM",
            "definition": "Modern OS binaries run ASLR (Address Space Layout Randomization) using **RIP-relative addressing** (`lea rsi, [rel msg]`), allowing shared `.so`/`.dylib` libraries to execute at any virtual base address without text-section patching! In C/C++, **GCC extended inline assembly** declares explicit input/output/clobber constraints so the optimizer never breaks surrounding variables."
          }
        ],
        "code": "; NASM default rel (or explicit [rel sym]) enables PIE/ASLR cleanly:\n; lea rdi, [rel message]\n; GCC inline: asm volatile(\"pause\" ::: \"memory\");",
        "expectedOutput": "default rel PIE safe",
        "lineByLine": [
          {
            "line": "; NASM default rel (or explicit [rel sym]) enables PIE/ASLR cleanly:",
            "explanation": "`[rel msg]` emits PC-relative displacement instead of hardcoded 64-bit absolute link address (`[msg]`)."
          }
        ],
        "exercise": {
          "title": "Position-Independent Code (PIC), RIP-Relative Addressing & Inline ASM Practice",
          "question": "Write the NASM RIP-relative instruction directive (`default rel`).",
          "requirements": [
            "Put `default rel` at the top of modern NASM x86-64 files so `[sym]` uses RIP-relative ASLR-safe addressing!"
          ],
          "starterCode": "; Enable RIP-relative addressing globally in NASM\n",
          "hint": "Directive is `default rel`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "default rel"
            }
          ],
          "solutionCode": "default rel",
          "solutionExplanation": "Directive is `default rel`. Produces exact output `default rel`."
        },
        "mcqs": [
          {
            "q": "Why does linker reject `mov rdi, my_str` under `-fPIC` / PIE builds?",
            "opts": [
              "Wrong register",
              "Embeds an absolute address requiring writable text relocations; use `lea rdi, [rel my_str]` instead",
              "Too large",
              "ARM only"
            ],
            "ans": 1,
            "exp": "RIP-relative addressing shifts transparently with ASLR base randomization."
          },
          {
            "q": "What does `default rel` do in NASM x86-64?",
            "opts": [
              "Relaxes loops",
              "Defaults symbolic memory references `[label]` to RIP-relative offsets automatically",
              "Relative jumps only",
              "Disables labels"
            ],
            "ans": 1,
            "exp": "Keeps shared objects cleanly position-independent."
          },
          {
            "q": "In GCC extended inline assembly, what tells the compiler an `asm` block reads/writes arbitrary RAM?",
            "opts": [
              "`volatile` alone",
              "`\"memory\"` in the clobber list (plus `volatile`)",
              "`\"ram\"`",
              "`register` keyword"
            ],
            "ans": 1,
            "exp": "Memory clobber prevents reordering/caching RAM values across the block."
          },
          {
            "q": "Why prefer C SIMD intrinsics (`_mm256_add_ps`) over raw GCC inline assembly?",
            "opts": [
              "Same machine ops",
              "Compiler handles register allocation, scheduling, inlining, and ABI constraints safely without fragile inline constraints",
              "Uses fewer cycles automatically",
              "Skips AVX"
            ],
            "ans": 1,
            "exp": "Intrinsics expose exact SIMD opcodes cleanly to the optimizer."
          },
          {
            "q": "What redirects calls cleanly to dynamic shared-library `.so` symbols under ASLR?",
            "opts": [
              "Direct absolute jump",
              "PLT (Procedure Linkage Table) + GOT (Global Offset Table)",
              "Static archive only",
              "Heap copy"
            ],
            "ans": 1,
            "exp": "Dynamic linker resolves GOT slots lazily or via `BIND_NOW`."
          }
        ]
      },
      {
        "id": "asm-atomic-memory-barriers",
        "title": "Atomics, LOCK Prefix, Memory Ordering & CAS",
        "chapterTitle": "Chapter 2: Loops, String Ops, Recursion & Syscall Mechanics",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Atomics, LOCK Prefix, Memory Ordering & CAS",
          "Assembly core syntax & usage",
          "ONLY valid read-modify-write instructions allow `lock` prefix (`add`, `s",
          "Avoid: Writing `inc [counter]` across threads without `lock`—loses upda"
        ],
        "shortSummary": "Plain `inc qword [rdi]` is NOT thread-safe across CPU cores (read + add + write interleaves!).",
        "whyImportant": "Implementing spinlocks, lock-free queues, reference counters (`ARC`!), and memory barriers safely.",
        "realWorldUse": "Linux kernel `atomic_inc`, C++ `std::atomic`, and Swift/ObjC `retain`/`release`.",
        "explanation": [
          "Plain `inc qword [rdi]` is NOT thread-safe across CPU cores (read + add + write interleaves!). Prefixing **`lock`** (`lock add`, `lock xadd`, `lock cmpxchg`) enforces cache-coherent atomicity + full memory fence on x86, whereas ARM64 provides separate `ldaxr`/`stlxr` (LL/SC) or LSE `ldaddal` atomics with explicit Acquire/Release fences (`dmb ish`).",
          "**In Practice (Assembly)**: Implementing spinlocks, lock-free queues, reference counters (`ARC`!), and memory barriers safely."
        ],
        "howItWorks": "ONLY valid read-modify-write instructions allow `lock` prefix (`add`, `sub`, `xadd`, `cmpxchg`, `btc`, etc.)—putting `lock` on `mov` raises Invalid Opcode `#UD`! Common pitfall to avoid: Writing `inc [counter]` across threads without `lock`—loses updates silently under multi-core contention!",
        "syntax": "lock xadd [rdi], eax     ; atomic fetch_add!\nlock cmpxchg [rdi], rcx  ; compare rax == [rdi], swap rcx if equal",
        "keyRules": [
          "ONLY valid read-modify-write instructions allow `lock` prefix (`add`, `sub`, `xadd`, `cmpxchg`, `btc`, etc.)—putting `lock` on `mov` raises Invalid Opcode `#UD`!",
          "ALWAYS emit **`pause`** inside x86 spinlock wait loops (`yield` / `wfe` on ARM64) to cut power and prevent memory-order pipeline flushes on lock release!",
          "Know the TSO vs Weak ordering distinction: x86-64 TSO guarantees store-store/load-load order (only StoreLoad needs `mfence` / `lock`!), whereas ARM64 weakly reorders both loads and stores unless Acquire/Release (`ldar`/`stlr`) or `dmb` enforces order!"
        ],
        "commonMistakes": [
          "Writing `inc [counter]` across threads without `lock`—loses updates silently under multi-core contention!",
          "Writing lock-free ring buffers verified on x86-64 TSO without adding acquire/release fences—crashes mysteriously on Apple Silicon / ARM64 weakly-ordered cores!"
        ],
        "terminology": [
          {
            "term": "Atomics, LOCK Prefix, Memory Ordering & CAS",
            "definition": "Plain `inc qword [rdi]` is NOT thread-safe across CPU cores (read + add + write interleaves!)."
          }
        ],
        "code": "; Atomic increment without data race:\n; lock inc qword [rdi]\n; Spinloop backoff: `pause` (prevents pipeline memory-order clear stalls + cuts power!)",
        "expectedOutput": "lock prefix makes RMW atomic",
        "lineByLine": [
          {
            "line": "; Atomic increment without data race:",
            "explanation": "`lock` asserts cache-line ownership/bus lock across cores for read-modify-write ops."
          },
          {
            "line": "; lock inc qword [rdi]",
            "explanation": "`pause` yields SMT execution resources inside busy-wait spinloops cleanly."
          }
        ],
        "exercise": {
          "title": "Atomics, LOCK Prefix, Memory Ordering & CAS Practice",
          "question": "State the x86 spinloop hint instruction that cuts power & avoids pipeline stalls (`pause`).",
          "requirements": [
            "ONLY valid read-modify-write instructions allow `lock` prefix (`add`, `sub`, `xadd`, `cmpxchg`, `btc`, etc.)—putting `lock` on `mov` raises Invalid Opcode `#UD`!"
          ],
          "starterCode": "; x86 spinlock wait hint opcode\n",
          "hint": "Emit `pause` inside spin loops.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "pause"
            }
          ],
          "solutionCode": "pause",
          "solutionExplanation": "Emit `pause` inside spin loops. Produces exact output `pause`."
        },
        "mcqs": [
          {
            "q": "Why does a lock-free ring buffer tested only on x86-64 often corrupt data on ARM64?",
            "opts": [
              "Endianness",
              "x86-64 uses strong TSO memory ordering, while ARM64 is weakly ordered and reorders loads/stores without explicit Acquire/Release (`ldar`/`stlr`/`dmb`)",
              "No CAS on ARM",
              "Different cache line"
            ],
            "ans": 1,
            "exp": "Weak ARM64 ordering catches missing memory fences brutally."
          },
          {
            "q": "What happens if you attach `lock` prefix to `lock mov rax, [rdi]`?",
            "opts": [
              "Atomic load",
              "CPU raises Invalid Opcode exception (`#UD`)—only specific RMW instructions permit `lock`",
              "Slow fence",
              "Ignored"
            ],
            "ans": 1,
            "exp": "Aligned `mov` up to 64-bit is naturally single-copy atomic without `lock`; only RMWs accept `lock`."
          },
          {
            "q": "Why include `pause` inside an x86 busy-wait spinlock loop?",
            "opts": [
              "Sleeps 1ms",
              "Hints hyperthread/out-of-order pipeline to avoid speculative memory-order violations and reduces power",
              "Clears flags",
              "Disables interrupts"
            ],
            "ans": 1,
            "exp": "Dramatically speeds lock handoff on Intel/AMD."
          },
          {
            "q": "Which implicit register MUST hold the expected old value before executing `lock cmpxchg [rdi], rdx`?",
            "opts": [
              "`rcx`",
              "`rax` (`al`/`eax`/`rax`)",
              "`rsi`",
              "`r8`"
            ],
            "ans": 1,
            "exp": "`cmpxchg` hardcodes comparison against `rax` and stores original `[rdi]` into `rax` on failure!"
          },
          {
            "q": "What is `xchg` special rule on x86 with memory operand (`xchg eax, [rdi]`)?",
            "opts": [
              "Needs lock",
              "`xchg` with a memory operand ALWAYS asserts `lock` implicitly even without writing `lock`!",
              "Not atomic",
              "Clobbers rdx"
            ],
            "ans": 1,
            "exp": "Implicit lock semantics on `xchg mem, reg`."
          }
        ]
      }
    ]
  },
  {
    "id": "asm-m3-security-compiler",
    "title": "Module 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
    "description": "Reading Compiler Assembly: Magic Division & Strength Reduction, Binary Security: NX, Stack Canaries, ASLR & CFI, ELF Sections (.text/.rodata/.bss), Linker & GDB Assembly TUI, Cross-Platform Calling Conventions (SysV vs Win64 vs ARM64).",
    "topics": [
      {
        "id": "asm-reading-compiler",
        "title": "Reading Compiler Assembly: Magic Division & Strength Reduction",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Reading Compiler Assembly: Magic Division & Strength Reduction",
          "Assembly core syntax & usage",
          "Recognize strength-reduction idioms: `imul` by bizarre huge hex constant",
          "Avoid: Mistaking signed `x / 2` right shift—compilers add `(sign >> 31)"
        ],
        "shortSummary": "Optimizing compilers (GCC/Clang `-O2`) rarely emit slow `idiv` for constant divisors like `x / 10`—instead they multiply by a reciprocal fixed-point magic constant + `sar` shift! Similarly small dense `switch` blocks compile to O(1) **jump tables** (`jmp [r8 + rax*8]`) or `bsr`/`tzcnt` bit tricks.",
        "whyImportant": "Decoding real disassembly from `objdump` / Compiler Explorer (`godbolt.org`) without confusion.",
        "realWorldUse": "Performance profiling hotspots in `perf record` and verifying auto-vectorization.",
        "explanation": [
          "Optimizing compilers (GCC/Clang `-O2`) rarely emit slow `idiv` for constant divisors like `x / 10`—instead they multiply by a reciprocal fixed-point magic constant + `sar` shift! Similarly small dense `switch` blocks compile to O(1) **jump tables** (`jmp [r8 + rax*8]`) or `bsr`/`tzcnt` bit tricks.",
          "**In Practice (Assembly)**: Decoding real disassembly from `objdump` / Compiler Explorer (`godbolt.org`) without confusion."
        ],
        "howItWorks": "Recognize strength-reduction idioms: `imul` by bizarre huge hex constant + `sar` = exact integer division by a constant! Common pitfall to avoid: Mistaking signed `x / 2` right shift—compilers add `(sign >> 31)` bias (`add eax, edx; sar eax, 1`) because C truncates `-3 / 2` toward `0` (`-1`), whereas raw `sar` rounds toward `-inf` (`-2`)!",
        "syntax": "; Compiler turns `x / 3` into multiply-high by 0x55555556 + shift!",
        "keyRules": [
          "Recognize strength-reduction idioms: `imul` by bizarre huge hex constant + `sar` = exact integer division by a constant!",
          "Recognize `jmp [rax*8 + .Ltable]` = compiled dense `switch` jump table.",
          "Recognize `sub rsp, N` alignment + `rep stosb` = zero-initialized large stack array."
        ],
        "commonMistakes": [
          "Mistaking signed `x / 2` right shift—compilers add `(sign >> 31)` bias (`add eax, edx; sar eax, 1`) because C truncates `-3 / 2` toward `0` (`-1`), whereas raw `sar` rounds toward `-inf` (`-2`)!",
          "Assuming `imul` by `0x55555556` in disassembly means an actual user multiply rather than `x / 3` division."
        ],
        "terminology": [
          {
            "term": "Reading Compiler Assembly: Magic Division & Strength Reduction",
            "definition": "Optimizing compilers (GCC/Clang `-O2`) rarely emit slow `idiv` for constant divisors like `x / 10`—instead they multiply by a reciprocal fixed-point magic constant + `sar` shift! Similarly small dense `switch` blocks compile to O(1) **jump tables** (`jmp [r8 + rax*8]`) or `bsr`/`tzcnt` bit tricks."
          }
        ],
        "code": "; Unsigned x / 8 compiles to `shr rdi, 3` (1 cycle vs ~25 cycles for `div`!)\nmov rax, 40\nshr rax, 3\n; rax == 5",
        "expectedOutput": "rax=5",
        "lineByLine": [
          {
            "line": "; Unsigned x / 8 compiles to `shr rdi, 3` (1 cycle vs ~25 cycles for `div`!)",
            "explanation": "`40 >> 3 == 5` runs in 1 cycle instead of a multi-cycle divider stall!"
          }
        ],
        "exercise": {
          "title": "Reading Compiler Assembly: Magic Division & Strength Reduction Practice",
          "question": "Compute unsigned `64 / 16` via bit shift `shr rax, 4` (`rax=4`).",
          "requirements": [
            "Recognize strength-reduction idioms: `imul` by bizarre huge hex constant + `sar` = exact integer division by a constant!"
          ],
          "starterCode": "mov rax, 64\nshr rax, 4\n",
          "hint": "Right-shifting by 4 divides by 16 -> `4`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rax=4"
            }
          ],
          "solutionCode": "mov rax, 64\nshr rax, 4",
          "solutionExplanation": "Right-shifting by 4 divides by 16 -> `4`. Produces exact output `rax=4`."
        },
        "mcqs": [
          {
            "q": "Why does Clang compile signed `x / 2` to `mov edx, eax; shr edx, 31; add eax, edx; sar eax, 1` instead of plain `sar eax, 1`?",
            "opts": [
              "Bug",
              "C division rounds `-3 / 2` toward ZERO (`-1`), while raw `sar` rounds toward `-infinity` (`-2`)!",
              "Unsigned trick",
              "AVX helper"
            ],
            "ans": 1,
            "exp": "Adds `1` before shift solely when negative."
          },
          {
            "q": "Why do GCC `-O2` assemblies multiply `x` by `0xCCCCCCCD` + shift when dividing unsigned `x / 10`?",
            "opts": [
              "Encryption",
              "Integer division takes ~20-40 cycles; reciprocal fixed-point multiply + shift achieves exact division in ~4 cycles!",
              "Float cast",
              "Overflow trap"
            ],
            "ans": 1,
            "exp": "Barrett / Granlund-Montgomery constant division strength reduction."
          },
          {
            "q": "What source construct typically compiles to `cmp eax, 7; ja .default; lea rdx, [rel .Ltab]; jmp [rdx + rax*8]`?",
            "opts": [
              "While loop",
              "Dense `switch` statement lowered to O(1) jump table (plus bounds check!)",
              "Virtual C++ table",
              "Signal handler"
            ],
            "ans": 1,
            "exp": "Upper-bound unsigned `ja` guards jump-table indexing cleanly."
          },
          {
            "q": "Why look at `perf annotate` / Godbolt `-O2` output instead of `-O0`?",
            "opts": [
              "Shorter colors",
              "`-O0` spills every variable to stack RAM hiding real register & SIMD patterns",
              "Works only on C++",
              "Smaller disk"
            ],
            "ans": 1,
            "exp": "Unoptimized `-O0` emits heavy stack traffic for debugger visibility."
          },
          {
            "q": "What C idiom often emits `lzcnt` / `tzcnt` / `popcnt` instructions?",
            "opts": [
              "Printf",
              "Bit-scan / `__builtin_popcount` / power-of-two checks",
              "Heap alloc",
              "File open"
            ],
            "ans": 1,
            "exp": "Hardware bit-manipulation instructions accelerate bitsets hugely."
          }
        ]
      },
      {
        "id": "asm-mitigations-abi",
        "title": "Binary Security: NX, Stack Canaries, ASLR & CFI",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Binary Security: NX, Stack Canaries, ASLR & CFI",
          "Assembly core syntax & usage",
          "Always include `section .note.GNU-stack noalloc noexec nowrite progbits`",
          "Avoid: Linking a custom NASM `.o` without `.note.GNU-stack noexec`, sil"
        ],
        "shortSummary": "Modern native binaries protect control flow against buffer-overflow exploits cleanly using hardware **NX/DEP** (non-executable stack/heap pages), **Stack Canaries** (`fs:[0x28]` cookie verified before `ret` -> `__stack_chk_fail`), **ASLR/PIE**, and **Shadow Stack / ARM PAC (`paciasp`/`autiasp`)** Pointer Authentication!.",
        "whyImportant": "Understanding modern defensive assembly prologues/epilogues in shipped OS executables.",
        "realWorldUse": "Apple ARM64 `PAC` authenticated return addresses and Linux GCC `-fstack-protector-strong`.",
        "explanation": [
          "Modern native binaries protect control flow against buffer-overflow exploits cleanly using hardware **NX/DEP** (non-executable stack/heap pages), **Stack Canaries** (`fs:[0x28]` cookie verified before `ret` -> `__stack_chk_fail`), **ASLR/PIE**, and **Shadow Stack / ARM PAC (`paciasp`/`autiasp`)** Pointer Authentication!",
          "**In Practice (Assembly)**: Understanding modern defensive assembly prologues/epilogues in shipped OS executables."
        ],
        "howItWorks": "Always include `section .note.GNU-stack noalloc noexec nowrite progbits` in custom Linux NASM `.asm` objects—without it, `ld` warns or turns the ENTIRE stack executable (`RWE`), breaking NX! Common pitfall to avoid: Linking a custom NASM `.o` without `.note.GNU-stack noexec`, silently flagging the whole C program stack executable!",
        "syntax": "; Prologue checks fs:0x28 canary -> stored at [rbp-8] -> verified before ret!",
        "keyRules": [
          "Always include `section .note.GNU-stack noalloc noexec nowrite progbits` in custom Linux NASM `.asm` objects—without it, `ld` warns or turns the ENTIRE stack executable (`RWE`), breaking NX!",
          "Do NOT jump past function epilogues bypassing stack canary checks (`__stack_chk_fail`).",
          "Understand ARM64 **PAC** (`paciasp` signs `lr` with key + `sp` before store; `autiasp` verifies before `ret`)."
        ],
        "commonMistakes": [
          "Linking a custom NASM `.o` without `.note.GNU-stack noexec`, silently flagging the whole C program stack executable!",
          "Misreading `fs:[0x28]` in x86-64 disassembly as an arbitrary user pointer rather than Thread-Local Storage stack canary."
        ],
        "terminology": [
          {
            "term": "Binary Security: NX, Stack Canaries, ASLR & CFI",
            "definition": "Modern native binaries protect control flow against buffer-overflow exploits cleanly using hardware **NX/DEP** (non-executable stack/heap pages), **Stack Canaries** (`fs:[0x28]` cookie verified before `ret` -> `__stack_chk_fail`), **ASLR/PIE**, and **Shadow Stack / ARM PAC (`paciasp`/`autiasp`)** Pointer Authentication!."
          }
        ],
        "code": "; Disassembly pattern:\n; mov rax, qword ptr fs:[0x28]\n; mov qword ptr [rbp - 8], rax  -> checked before `ret`!",
        "expectedOutput": "fs:0x28 canary verified before ret",
        "lineByLine": [
          {
            "line": "; Disassembly pattern:",
            "explanation": "Reads randomized thread-local canary cookie via TLS segment register `fs:[0x28]` on Linux x86-64."
          },
          {
            "line": "; mov rax, qword ptr fs:[0x28]",
            "explanation": "Buffer overflow smashing saved `rbp`/`rip` overwrites `[rbp-8]`, triggering `__stack_chk_fail` before `ret` jumps to attacker address!"
          }
        ],
        "exercise": {
          "title": "Binary Security: NX, Stack Canaries, ASLR & CFI Practice",
          "question": "State the NASM section preventing executable stacks when linking with C (`.note.GNU-stack`).",
          "requirements": [
            "Always include `section .note.GNU-stack noalloc noexec nowrite progbits` in custom Linux NASM `.asm` objects—without it, `ld` warns or turns the ENTIRE stack executable (`RWE`), breaking NX!"
          ],
          "starterCode": "; Missing ELF section triggers executable stack warning in ld\n",
          "hint": "`.note.GNU-stack` (`noalloc noexec nowrite progbits`).",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": ".note.GNU-stack"
            }
          ],
          "solutionCode": "; section .note.GNU-stack noalloc noexec nowrite progbits",
          "solutionExplanation": "`.note.GNU-stack` (`noalloc noexec nowrite progbits`). Produces exact output `.note.GNU-stack`."
        },
        "mcqs": [
          {
            "q": "Why does `mov rax, fs:[0x28]` appear at the top of hardened x86-64 Linux C functions?",
            "opts": [
              "Heap pointer",
              "Loads Thread-Local Stack Canary cookie to detect stack buffer overflows before `ret`",
              "Errno address",
              "Red zone"
            ],
            "ans": 1,
            "exp": "Stack protector stores `fs:[0x28]` right above locals and checks it at exit."
          },
          {
            "q": "What security regression happens if a NASM `.asm` object omits `.note.GNU-stack noexec` when linked with Linux executables?",
            "opts": [
              "Build crash",
              "Linker `ld` marks the entire process stack `RWX` (Executable!), defeating hardware NX protection",
              "Zeroes `rax`",
              "Breaks C++"
            ],
            "ans": 1,
            "exp": "Include `.note.GNU-stack noalloc noexec nowrite progbits` explicitly."
          },
          {
            "q": "How does Apple/ARM64 hardware **PAC** (`paciasp` / `autiasp`) stop ROP return-address tampering?",
            "opts": [
              "Encrypts heap",
              "Signs `lr` (`x30`) in unused upper bits using secret key + `sp` modifier and authenticates before `ret`",
              "Randomizes syscall ID",
              "Uses shadow file"
            ],
            "ans": 1,
            "exp": "Forged stack pointers fail cryptographic tag authentication."
          },
          {
            "q": "What segment registers provide base TLS addressing on 64-bit x86-64 (unlike zeroed `cs/ds/es/ss`)?",
            "opts": [
              "`ds` and `es`",
              "`fs` (Linux TLS) and `gs` (Windows TEB / Linux kernel)",
              "`ss`",
              "`cs`"
            ],
            "ans": 1,
            "exp": "Only `fs` and `gs` retain non-zero base addresses in long mode."
          },
          {
            "q": "What stops shellcode bytes written onto the stack from executing even without ASLR?",
            "opts": [
              "Canaries",
              "Hardware **NX / XD** bit in page table entries (Non-Executable data pages)",
              "PIE",
              "PLT"
            ],
            "ans": 1,
            "exp": "CPU instruction fetch faults immediately on non-executable pages."
          }
        ]
      },
      {
        "id": "asm-elf-debugging",
        "title": "ELF Sections (.text/.rodata/.bss), Linker & GDB Assembly TUI",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "ELF Sections (.text/.rodata/.bss), Linker & GDB Assembly TUI",
          "Assembly core syntax & usage",
          "Place immutable strings and lookup tables in `.rodata` (read-only shared",
          "Avoid: Putting `times 1000000 db 0` in `.data` bloating binary by 1MB i"
        ],
        "shortSummary": "Assemblers organize binaries into distinct memory-permission sections: `.text` (RX executable instructions), `.rodata` (R read-only strings/constants), `.data` (RW initialized mutable globals), and `.bss` (RW zero-initialized globals taking **0 bytes** inside the disk binary!).",
        "whyImportant": "Keeping `.rodata` constants immutable cleanly and stepping single instructions during crash triage.",
        "realWorldUse": "Reducing firmware flash footprint via `.bss` and tracing `SIGSEGV` faults cleanly in GDB/LLDB.",
        "explanation": [
          "Assemblers organize binaries into distinct memory-permission sections: `.text` (RX executable instructions), `.rodata` (R read-only strings/constants), `.data` (RW initialized mutable globals), and `.bss` (RW zero-initialized globals taking **0 bytes** inside the disk binary!). Inspect live instructions cleanly in GDB using `layout asm`, `layout regs`, and `si` (`stepi`).",
          "**In Practice (Assembly)**: Keeping `.rodata` constants immutable cleanly and stepping single instructions during crash triage."
        ],
        "howItWorks": "Place immutable strings and lookup tables in `.rodata` (read-only shared across processes!), NEVER `.text` or `.data`. Common pitfall to avoid: Putting `times 1000000 db 0` in `.data` bloating binary by 1MB instead of `resb 1000000` in `.bss`!",
        "syntax": "section .rodata\n    msg db \"hi\", 10\nsection .bss\n    buf resb 256   ; 0 disk bytes!",
        "keyRules": [
          "Place immutable strings and lookup tables in `.rodata` (read-only shared across processes!), NEVER `.text` or `.data`.",
          "Put large uninitialized buffers cleanly in `.bss` (`resb 4096`) instead of `.data` (`times 4096 db 0` bloats disk file by 4KB!).",
          "Step exact machine opcodes in GDB using `si` (`stepi`, enters calls) and `ni` (`nexti`, steps over calls), NOT C-line `s`/`n`!"
        ],
        "commonMistakes": [
          "Putting `times 1000000 db 0` in `.data` bloating binary by 1MB instead of `resb 1000000` in `.bss`!",
          "Attempting to write self-modifying bytes into `.text` or `.rodata`—immediate `SIGSEGV` on modern W^X OSes!"
        ],
        "terminology": [
          {
            "term": "ELF Sections (.text/.rodata/.bss), Linker & GDB Assembly TUI",
            "definition": "Assemblers organize binaries into distinct memory-permission sections: `.text` (RX executable instructions), `.rodata` (R read-only strings/constants), `.data` (RW initialized mutable globals), and `.bss` (RW zero-initialized globals taking **0 bytes** inside the disk binary!)."
          }
        ],
        "code": "; .rodata is Read-Only -> writing to `.rodata` throws immediate SIGSEGV!\n; .bss reserves zeroed RAM at load time without bloating binary on disk.",
        "expectedOutput": ".bss takes 0 disk bytes",
        "lineByLine": [
          {
            "line": "; .rodata is Read-Only -> writing to `.rodata` throws immediate SIGSEGV!",
            "explanation": "`.rodata` maps read-only pages (`SIGSEGV` if mutated); `.bss` uses OS zero-demand pages costing 0 file bytes."
          }
        ],
        "exercise": {
          "title": "ELF Sections (.text/.rodata/.bss), Linker & GDB Assembly TUI Practice",
          "question": "Name the zero-initialized section that consumes 0 bytes in the ELF disk file (`.bss`).",
          "requirements": [
            "Place immutable strings and lookup tables in `.rodata` (read-only shared across processes!), NEVER `.text` or `.data`."
          ],
          "starterCode": "; Section for zero-initialized globals with 0 file bytes\n",
          "hint": "`.bss` stores only size metadata in section header.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": ".bss"
            }
          ],
          "solutionCode": "; .bss reserves zeroed memory at load with 0 file bytes",
          "solutionExplanation": "`.bss` stores only size metadata in section header. Produces exact output `.bss`."
        },
        "mcqs": [
          {
            "q": "Why allocate a 10MB zeroed scratch buffer in `.bss` (`resb`) instead of `.data` (`times ... db 0`)?",
            "opts": [
              "Faster CPU cache",
              "`.bss` records only section size in header and uses **0 bytes** on disk until demand-zeroed by OS",
              "Executable",
              "Read-only"
            ],
            "ans": 1,
            "exp": "Saves executable disk space and load I/O."
          },
          {
            "q": "What fault triggers if code attempts `mov byte [rel msg], 65` when `msg` sits in `.rodata`?",
            "opts": [
              "Silent overwrite",
              "`SIGSEGV` page protection fault (read-only mapping)",
              "Modifies disk",
              "Clears cache"
            ],
            "ans": 1,
            "exp": "`.rodata` is mapped Read-Only (`PROT_READ`)."
          },
          {
            "q": "In GDB, difference between `n` (`next`) and `ni` (`nexti`)?",
            "opts": [
              "Identical",
              "`n` advances one source C line; `ni` advances one single machine instruction (`si` steps inside `call`)",
              "Inspects ELF",
              "Sets watchpoint"
            ],
            "ans": 1,
            "exp": "Use `si`/`ni` with `display/i $pc` or `layout asm`."
          },
          {
            "q": "What enforces **W^X** (\"Write XOR Execute\") security?",
            "opts": [
              "Canaries",
              "Memory pages may be writable (`.data`) OR executable (`.text`), never both simultaneously (except JIT `mprotect` transitions)",
              "PIE",
              "Red zone"
            ],
            "ans": 1,
            "exp": "Prevents injecting + executing payload bytes directly."
          },
          {
            "q": "Which tool dumps ELF disassembled machine opcodes alongside sections (`objdump -d -M intel binary`)?",
            "opts": [
              "`readelf` only",
              "`objdump -d -M intel`",
              "`chmod`",
              "`ldd`"
            ],
            "ans": 1,
            "exp": "`-M intel` renders readable Intel syntax disassembly."
          }
        ]
      },
      {
        "id": "asm-calling-win64-vs-sysv",
        "title": "Cross-Platform Calling Conventions (SysV vs Win64 vs ARM64)",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Cross-Platform Calling Conventions (SysV vs Win64 vs ARM64)",
          "Assembly core syntax & usage",
          "On Windows x64: ALWAYS reserve 32 bytes (`sub rsp, 32`, even for 0-argum",
          "Avoid: Porting Linux NASM using `rdi`/`rsi` freely inside a Win64 DLL f"
        ],
        "shortSummary": "Writing portable assembly requires matching exact ABI contracts: **SysV AMD64** (Linux/macOS x64: `rdi,rsi,rdx,rcx,r8,r9`, no shadow space, 128B red zone, callee-saved `rbx,rbp,r12..r15`), **Windows x64** (`rcx,rdx,r8,r9`, mandatory 32-byte shadow space reserved *above* `rsp` by caller, PLUS callee-saved `rsi,rdi` AND `xmm6..xmm15`!), and **AAPCS64/ARM64** (`x0..x7`).",
        "whyImportant": "Avoiding mysterious corruption when porting native x86-64 assembly between Linux and Windows.",
        "realWorldUse": "Cross-platform codecs (`x264`, `dav1d`, `OpenSSL`) using multi-ABI yasm/nasm macros.",
        "explanation": [
          "Writing portable assembly requires matching exact ABI contracts: **SysV AMD64** (Linux/macOS x64: `rdi,rsi,rdx,rcx,r8,r9`, no shadow space, 128B red zone, callee-saved `rbx,rbp,r12..r15`), **Windows x64** (`rcx,rdx,r8,r9`, mandatory 32-byte shadow space reserved *above* `rsp` by caller, PLUS callee-saved `rsi,rdi` AND `xmm6..xmm15`!), and **AAPCS64/ARM64** (`x0..x7`).",
          "**In Practice (Assembly)**: Avoiding mysterious corruption when porting native x86-64 assembly between Linux and Windows."
        ],
        "howItWorks": "On Windows x64: ALWAYS reserve 32 bytes (`sub rsp, 32`, even for 0-argument callees!) right before `call`, and preserve `rsi`, `rdi`, AND `xmm6..xmm15` if touched! Common pitfall to avoid: Porting Linux NASM using `rdi`/`rsi` freely inside a Win64 DLL function without `push rdi; push rsi`—corrupts Windows caller state!",
        "syntax": "; Win64 caller reserves 32-byte shadow space BEFORE `call`:\nsub rsp, 32\ncall WinFunc\nadd rsp, 32",
        "keyRules": [
          "On Windows x64: ALWAYS reserve 32 bytes (`sub rsp, 32`, even for 0-argument callees!) right before `call`, and preserve `rsi`, `rdi`, AND `xmm6..xmm15` if touched!",
          "On Linux SysV: remember `rdi` and `rsi` are caller-saved scratch registers, NOT callee-saved!",
          "Keep `rsp` 16-byte aligned prior to `call` across *both* x86-64 ABIs."
        ],
        "commonMistakes": [
          "Porting Linux NASM using `rdi`/`rsi` freely inside a Win64 DLL function without `push rdi; push rsi`—corrupts Windows caller state!",
          "Calling Windows `GetStdHandle` / `printf` without allocating 32 bytes shadow space (`sub rsp, 32`), letting callee overwrite your own stack locals/return!"
        ],
        "terminology": [
          {
            "term": "Cross-Platform Calling Conventions (SysV vs Win64 vs ARM64)",
            "definition": "Writing portable assembly requires matching exact ABI contracts: **SysV AMD64** (Linux/macOS x64: `rdi,rsi,rdx,rcx,r8,r9`, no shadow space, 128B red zone, callee-saved `rbx,rbp,r12..r15`), **Windows x64** (`rcx,rdx,r8,r9`, mandatory 32-byte shadow space reserved *above* `rsp` by caller, PLUS callee-saved `rsi,rdi` AND `xmm6..xmm15`!), and **AAPCS64/ARM64** (`x0..x7`)."
          }
        ],
        "code": "; Win64 unique gotchas vs Linux:\n; 1. First 4 args: rcx, rdx, r8, r9\n; 2. RSI, RDI, AND XMM6..XMM15 are CALLEE-SAVED on Windows!\n; 3. Always sub rsp, 32 shadow space + keep 16B aligned!",
        "expectedOutput": "Win64 saves rdi,rsi,xmm6..15",
        "lineByLine": [
          {
            "line": "; Win64 unique gotchas vs Linux:",
            "explanation": "Linux SysV treats `rdi, rsi` and all `xmm` regs as scratch/caller-saved—Windows makes `rdi, rsi, xmm6..15` callee-saved!"
          }
        ],
        "exercise": {
          "title": "Cross-Platform Calling Conventions (SysV vs Win64 vs ARM64) Practice",
          "question": "State how many bytes of shadow/home space a Win64 caller must allocate before `call` (`32`).",
          "requirements": [
            "On Windows x64: ALWAYS reserve 32 bytes (`sub rsp, 32`, even for 0-argument callees!) right before `call`, and preserve `rsi`, `rdi`, AND `xmm6..xmm15` if touched!"
          ],
          "starterCode": "; Win64 shadow space size in bytes\n",
          "hint": "Four 8-byte register spill slots = 32 bytes.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "32"
            }
          ],
          "solutionCode": "; Win64 shadow space = 32 bytes (4 x 8B)",
          "solutionExplanation": "Four 8-byte register spill slots = 32 bytes. Produces exact output `32`."
        },
        "mcqs": [
          {
            "q": "Which two GPRs are volatile/scratch on Linux x86-64 yet MUST be preserved (`callee-saved`) on Windows x64?",
            "opts": [
              "`r8, r9`",
              "`rdi` and `rsi` (plus `xmm6..xmm15`!)",
              "`rax, rdx`",
              "`rcx, rdx`"
            ],
            "ans": 1,
            "exp": "Win64 protects `rdi`/`rsi` and upper `xmm6..15`."
          },
          {
            "q": "Why must Win64 callers execute `sub rsp, 32` even when calling a 1-argument function?",
            "opts": [
              "Red zone",
              "Callee is legally allowed to spill all 4 parameter registers (`rcx, rdx, r8, r9`) into that 32-byte home space!",
              "Alignment only",
              "Varargs only"
            ],
            "ans": 1,
            "exp": "32B shadow space sits immediately above return address."
          },
          {
            "q": "In Win64 `void fn(int a, double b)`, which register holds `b`?",
            "opts": [
              "`xmm0`",
              "`xmm1` (positional slot 2 matches `rdx`/`xmm1`, unlike Linux `xmm0`!)",
              "`rdx`",
              "`rdi`"
            ],
            "ans": 1,
            "exp": "Win64 pairs arg indices 1..4 across GPR/XMM slots."
          },
          {
            "q": "Which ABI gives the largest integer parameter register count without stack spills (8 regs `x0..x7`)?",
            "opts": [
              "x86 32-bit cdecl",
              "ARM64 (AAPCS64)",
              "Win64 (4)",
              "SysV AMD64 (6)"
            ],
            "ans": 1,
            "exp": "ARM64 uses `x0..x7` + `v0..v7`."
          },
          {
            "q": "Why do codecs like `dav1d`/`x264` wrap assembly registers in NASM macros (`r0..r6`)?",
            "opts": [
              "Speeds ops",
              "Writes one algorithm body compiling across Linux SysV AND Windows x64 ABI seamlessly!",
              "Skips linker",
              "Enables AVX"
            ],
            "ans": 1,
            "exp": "Abstraction layer (`x86inc.asm`) maps `r0, r1...` per target ABI."
          }
        ]
      },
      {
        "id": "asm-clean-idioms",
        "title": "Clean Assembly Engineering, Structs & Debugging Hygiene",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Clean Assembly Engineering, Structs & Debugging Hygiene",
          "Assembly core syntax & usage",
          "Write critical paths first in clean C/Rust with `-O2`/`-O3` and intrinsi",
          "Avoid: Leaving mismatched `push` before a conditional jump `je error_ex"
        ],
        "shortSummary": "Maintainable assembly looks clean and well-documented: define symbolic constants (`equ`) and `struc` offsets instead of mystery numbers like `[rsp+24]`, annotate ABI invariants (`; callee-saved: rbx`), avoid self-modifying text, and start from C + `-O2` baselines before hand-writing assembly only for proven SIMD/ABI bottlenecks.",
        "whyImportant": "Keeping rare assembly modules readable, portable, and safely auditable months later.",
        "realWorldUse": "Cryptographic assembly kernels (`OpenSSL` / `BoringSSL`) and hardware startup files.",
        "explanation": [
          "Maintainable assembly looks clean and well-documented: define symbolic constants (`equ`) and `struc` offsets instead of mystery numbers like `[rsp+24]`, annotate ABI invariants (`; callee-saved: rbx`), avoid self-modifying text, and start from C + `-O2` baselines before hand-writing assembly only for proven SIMD/ABI bottlenecks.",
          "**In Practice (Assembly)**: Keeping rare assembly modules readable, portable, and safely auditable months later."
        ],
        "howItWorks": "Write critical paths first in clean C/Rust with `-O2`/`-O3` and intrinsics; write raw `.asm` ONLY when benchmarks or OS ABI invariants truly require it. Common pitfall to avoid: Leaving mismatched `push` before a conditional jump `je error_exit`, unaligning and corrupting `ret`!",
        "syntax": "BUF_SIZE equ 64\nSYS_WRITE equ 1",
        "keyRules": [
          "Write critical paths first in clean C/Rust with `-O2`/`-O3` and intrinsics; write raw `.asm` ONLY when benchmarks or OS ABI invariants truly require it.",
          "Comment register liveness (`; rdi=ptr, rsi=end, rax=acc`) at every function header and non-obvious loop.",
          "Pair every `push` with a clear matching `pop` on *every* branch/early-exit path!"
        ],
        "commonMistakes": [
          "Leaving mismatched `push` before a conditional jump `je error_exit`, unaligning and corrupting `ret`!",
          "Hardcoding raw offsets like `[rdi + 24]` across files without symbolic constants."
        ],
        "terminology": [
          {
            "term": "Clean Assembly Engineering, Structs & Debugging Hygiene",
            "definition": "Maintainable assembly looks clean and well-documented: define symbolic constants (`equ`) and `struc` offsets instead of mystery numbers like `[rsp+24]`, annotate ABI invariants (`; callee-saved: rbx`), avoid self-modifying text, and start from C + `-O2` baselines before hand-writing assembly only for proven SIMD/ABI bottlenecks."
          }
        ],
        "code": "; Symbolic constants beat magic numbers:\n; SYS_EXIT equ 60\n; mov rax, SYS_EXIT",
        "expectedOutput": "SYS_EXIT equ 60 clean",
        "lineByLine": [
          {
            "line": "; Symbolic constants beat magic numbers:",
            "explanation": "Named `equ` constants eliminate fragile magic numbers across instructions."
          }
        ],
        "exercise": {
          "title": "Clean Assembly Engineering, Structs & Debugging Hygiene Practice",
          "question": "Define symbolic NASM constant `EXIT_OK equ 0` (`EXIT_OK equ 0`).",
          "requirements": [
            "Write critical paths first in clean C/Rust with `-O2`/`-O3` and intrinsics; write raw `.asm` ONLY when benchmarks or OS ABI invariants truly require it."
          ],
          "starterCode": "; Symbolic constant definition\n",
          "hint": "`EXIT_OK equ 0`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "EXIT_OK equ 0"
            }
          ],
          "solutionCode": "EXIT_OK equ 0",
          "solutionExplanation": "`EXIT_OK equ 0`. Produces exact output `EXIT_OK equ 0`."
        },
        "mcqs": [
          {
            "q": "What fatal bug happens if `push rbx` runs at function entry and an early error branch executes `ret` without `pop rbx`?",
            "opts": [
              "Memory leak",
              "`ret` pops the saved value of `rbx` as the instruction pointer `rip` and jumps into garbage / SEGFAULT!",
              "Compiler catches it",
              "Only slow"
            ],
            "ans": 1,
            "exp": "Every exit path must unwind pushed stack items identically."
          },
          {
            "q": "Why replace magic offsets like `mov rax, [rdi + 16]` with NASM `struc` or `equ` symbols?",
            "opts": [
              "Smaller binary",
              "Documents layout clearly and updates cleanly from one place if struct changes",
              "Faster load",
              "Prevents PIC error"
            ],
            "ans": 1,
            "exp": "Symbolic constants avoid brittle manual offset errors."
          },
          {
            "q": "When should engineers choose raw `.asm` over C compiler intrinsics?",
            "opts": [
              "For every `for` loop",
              "Boot/context switches, exact OS ABI trampolines, or rare cryptographic constant-time / custom instruction sequences where compiler codegen falls short",
              "Always faster",
              "GUI handlers"
            ],
            "ans": 1,
            "exp": "Modern compilers optimize normal C/C++/Rust idioms extraordinarily well."
          },
          {
            "q": "How can `nasm` constants compute string lengths automatically without counting manually?",
            "opts": [
              "`strlen()`",
              "`msg db \"hi\", 10` followed by `len equ $ - msg`",
              "`sizeof(msg)`",
              "`len(msg)`"
            ],
            "ans": 1,
            "exp": "`$` is current assembly offset minus label `msg` start!"
          },
          {
            "q": "What directive embeds readable documentation comments cleanly in NASM?",
            "opts": [
              "`//`",
              "`; comment`",
              "`# comment`",
              "`/* */`"
            ],
            "ans": 1,
            "exp": "NASM uses semicolon `;` (`//` in GAS/ARM64 C-preprocessed `.S`)."
          }
        ]
      },
      {
        "id": "asm-bit-manipulation",
        "title": "Bit Manipulation, Rotation & Hardware BMI Instructions",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Bit Manipulation, Rotation & Hardware BMI Instructions",
          "Assembly core syntax & usage",
          "ALWAYS remember legacy `bsf`/`bsr` produce *undefined* destination conte",
          "Avoid: Calling `bsf eax, ecx` when `ecx` might be `0` without jumping o"
        ],
        "shortSummary": "Low-level drivers and compression codecs pack bitfields using `and`, `or`, `xor`, bit-test `bt`/`bts`/`btr`, bit rotations `rol`/`ror`, plus hardware bit-counting instructions (`popcnt` counts set `1` bits; `tzcnt`/`bsf` finds lowest set bit index).",
        "whyImportant": "Fast bitset iteration (`while (mask) { idx = ctz(mask); mask &= mask - 1; }`) and power-of-2 flags.",
        "realWorldUse": "Memory allocator bitmaps, chess bitboards, and CPU core affinity masks.",
        "explanation": [
          "Low-level drivers and compression codecs pack bitfields using `and`, `or`, `xor`, bit-test `bt`/`bts`/`btr`, bit rotations `rol`/`ror`, plus hardware bit-counting instructions (`popcnt` counts set `1` bits; `tzcnt`/`bsf` finds lowest set bit index).",
          "**In Practice (Assembly)**: Fast bitset iteration (`while (mask) { idx = ctz(mask); mask &= mask - 1; }`) and power-of-2 flags."
        ],
        "howItWorks": "ALWAYS remember legacy `bsf`/`bsr` produce *undefined* destination contents if input is `0`, whereas modern `tzcnt`/`lzcnt` deterministically return bit width (`32`/`64`) and set `CF`! Common pitfall to avoid: Calling `bsf eax, ecx` when `ecx` might be `0` without jumping on `ZF=1` first—destination register keeps stale garbage!",
        "syntax": "bsf rax, rdi      ; lowest 1-bit index (UNDEFINED if rdi == 0! — `tzcnt` returns 64 cleanly)",
        "keyRules": [
          "ALWAYS remember legacy `bsf`/`bsr` produce *undefined* destination contents if input is `0`, whereas modern `tzcnt`/`lzcnt` deterministically return bit width (`32`/`64`) and set `CF`!",
          "Use `test rdi, 1` to check odd/even parity without modifying `rdi`.",
          "Never confuse `and reg, mask` (modifies `reg` AND flags) with `test reg, mask` (flags only!)."
        ],
        "commonMistakes": [
          "Calling `bsf eax, ecx` when `ecx` might be `0` without jumping on `ZF=1` first—destination register keeps stale garbage!",
          "Using slow loop shifts to count `1` bits when `popcnt` executes in 1-3 cycles!"
        ],
        "terminology": [
          {
            "term": "Bit Manipulation, Rotation & Hardware BMI Instructions",
            "definition": "Low-level drivers and compression codecs pack bitfields using `and`, `or`, `xor`, bit-test `bt`/`bts`/`btr`, bit rotations `rol`/`ror`, plus hardware bit-counting instructions (`popcnt` counts set `1` bits; `tzcnt`/`bsf` finds lowest set bit index)."
          }
        ],
        "code": "; Clear lowest set bit trick: x & (x - 1)\n; Count trailing zeros: tzcnt rax, rdi\nmov eax, 0b10110\nand eax, 0b00100   ; isolate bit 2 -> 4",
        "expectedOutput": "eax=4",
        "lineByLine": [
          {
            "line": "; Clear lowest set bit trick: x & (x - 1)",
            "explanation": "Bitwise mask isolates bit 2 (`0b100 == 4`)."
          }
        ],
        "exercise": {
          "title": "Bit Manipulation, Rotation & Hardware BMI Instructions Practice",
          "question": "Compute bitwise mask `0b1101 & 0b0110` (`4`) using `and eax, 6` (`eax=4`).",
          "requirements": [
            "ALWAYS remember legacy `bsf`/`bsr` produce *undefined* destination contents if input is `0`, whereas modern `tzcnt`/`lzcnt` deterministically return bit width (`32`/`64`) and set `CF`!"
          ],
          "starterCode": "mov eax, 13\nand eax, 6\n",
          "hint": "`13 (1101) & 6 (0110) = 4 (0100)`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "eax=4"
            }
          ],
          "solutionCode": "mov eax, 13\nand eax, 6",
          "solutionExplanation": "`13 (1101) & 6 (0110) = 4 (0100)`. Produces exact output `eax=4`."
        },
        "mcqs": [
          {
            "q": "Critical edge case when calling legacy `bsf rax, rcx` with `rcx == 0`?",
            "opts": [
              "Sets rax=-1",
              "Destination `rax` is architecturally UNDEFINED (`ZF=1` indicates invalid; use `tzcnt` or check `jz`)!",
              "Returns 0",
              "Throws #UD"
            ],
            "ans": 1,
            "exp": "Check Zero Flag `ZF` after `bsf`/`bsr`, or use BMI1 `tzcnt` cleanly."
          },
          {
            "q": "What single x86 instruction counts all set `1` bits inside a 64-bit integer?",
            "opts": [
              "`bsf`",
              "`popcnt`",
              "`rol`",
              "`bt`"
            ],
            "ans": 1,
            "exp": "`popcnt` returns Hamming weight cleanly."
          },
          {
            "q": "What does `x & (x - 1)` do in one bitwise step?",
            "opts": [
              "Sets all bits",
              "Clears the lowest set `1` bit (used to test power-of-two `== 0` or iterate set bits!)",
              "Swaps endian",
              "Multiplies by 2"
            ],
            "ans": 1,
            "exp": "BMI1 even implements this directly as `blsr`."
          },
          {
            "q": "How does `ror eax, 4` differ from `shr eax, 4`?",
            "opts": [
              "Identical",
              "`ror` rotates shifted-out low bits back into top bits cleanly without losing data",
              "Zeroes top bits",
              "Sign-extends"
            ],
            "ans": 1,
            "exp": "Rotations preserve all bit values cyclically."
          },
          {
            "q": "Which instruction checks bit 3 of `rax` into Carry Flag `CF` without altering `rax`?",
            "opts": [
              "`and rax, 8`",
              "`bt rax, 3` (Bit Test)",
              "`btc` (toggles bit)",
              "`btr` (clears bit)"
            ],
            "ans": 1,
            "exp": "`bt` copies tested bit straight to `CF`."
          }
        ]
      },
      {
        "id": "asm-stack-frame-rbp",
        "title": "Base Frame Pointer (RBP) vs Stack Unwind Tables (.eh_frame)",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Base Frame Pointer (RBP) vs Stack Unwind Tables (.eh_frame)",
          "Assembly core syntax & usage",
          "When preserving `rbp` frame pointer, notice `push rbp` ALREADY fixes the",
          "Avoid: Pushing `rbp` AND subtracting `sub rsp, 8` (misaligns stack back"
        ],
        "shortSummary": "Traditional prologues save `push rbp; mov rbp, rsp` to form a linked-list stack chain for debuggers, whereas modern `-O2 -fomit-frame-pointer` frees `rbp` as a 15th scratch register and lets profilers unwind via DWARF `.eh_frame` metadata (unless `-fno-omit-frame-pointer` is enabled cleanly for `perf` / eBPF stack sampling!).",
        "whyImportant": "Understanding how crash backtracers (`gdb`, `perf`, `lldb`) walk frames and why frame pointers matter for fast sampling profilers.",
        "realWorldUse": "Linux/Fedora enabling `-fno-omit-frame-pointer` globally for fleet-wide production profiling.",
        "explanation": [
          "Traditional prologues save `push rbp; mov rbp, rsp` to form a linked-list stack chain for debuggers, whereas modern `-O2 -fomit-frame-pointer` frees `rbp` as a 15th scratch register and lets profilers unwind via DWARF `.eh_frame` metadata (unless `-fno-omit-frame-pointer` is enabled cleanly for `perf` / eBPF stack sampling!).",
          "**In Practice (Assembly)**: Understanding how crash backtracers (`gdb`, `perf`, `lldb`) walk frames and why frame pointers matter for fast sampling profilers."
        ],
        "howItWorks": "When preserving `rbp` frame pointer, notice `push rbp` ALREADY fixes the post-`call` `rsp % 16 == 8` alignment back to `rsp % 16 == 0`—so any further `sub rsp, K` MUST allocate a multiple of 16 (`16, 32, 48...`)! Common pitfall to avoid: Pushing `rbp` AND subtracting `sub rsp, 8` (misaligns stack back to `% 16 == 8` right before `call`!).",
        "syntax": "push rbp\nmov rbp, rsp\nsub rsp, 32    ; keeps 16-byte alignment!\n...\nleave          ; restores mov rsp, rbp; pop rbp!\nret",
        "keyRules": [
          "When preserving `rbp` frame pointer, notice `push rbp` ALREADY fixes the post-`call` `rsp % 16 == 8` alignment back to `rsp % 16 == 0`—so any further `sub rsp, K` MUST allocate a multiple of 16 (`16, 32, 48...`)!",
          "Pair prologue `push rbp; mov rbp, rsp` symmetrically with `leave; ret` (or `pop rbp; ret` when `sub rsp` wasn't used).",
          "In leaf/simple `-O2` functions without frame pointer, `rbp` behaves as a regular callee-saved register."
        ],
        "commonMistakes": [
          "Pushing `rbp` AND subtracting `sub rsp, 8` (misaligns stack back to `% 16 == 8` right before `call`!).",
          "Assuming `perf` stack traces work without frame pointers or DWARF symbols on stripped binaries."
        ],
        "terminology": [
          {
            "term": "Base Frame Pointer (RBP) vs Stack Unwind Tables (.eh_frame)",
            "definition": "Traditional prologues save `push rbp; mov rbp, rsp` to form a linked-list stack chain for debuggers, whereas modern `-O2 -fomit-frame-pointer` frees `rbp` as a 15th scratch register and lets profilers unwind via DWARF `.eh_frame` metadata (unless `-fno-omit-frame-pointer` is enabled cleanly for `perf` / eBPF stack sampling!)."
          }
        ],
        "code": "; `leave` is exact shorthand for:\n;   mov rsp, rbp\n;   pop rbp\n; Fast cleanup for functions with dynamic `alloca` / VLA stack allocations!",
        "expectedOutput": "leave unwinds mov rsp,rbp; pop rbp",
        "lineByLine": [
          {
            "line": "; `leave` is exact shorthand for:",
            "explanation": "`leave` resets `rsp` straight back to saved `rbp` cleanly even if variable stack space was allocated dynamically (`alloca`)."
          }
        ],
        "exercise": {
          "title": "Base Frame Pointer (RBP) vs Stack Unwind Tables (.eh_frame) Practice",
          "question": "State the single x86 opcode equivalent to `mov rsp, rbp; pop rbp` (`leave`).",
          "requirements": [
            "When preserving `rbp` frame pointer, notice `push rbp` ALREADY fixes the post-`call` `rsp % 16 == 8` alignment back to `rsp % 16 == 0`—so any further `sub rsp, K` MUST allocate a multiple of 16 (`16, 32, 48...`)!"
          ],
          "starterCode": "; Opcode equivalent to mov rsp, rbp; pop rbp\n",
          "hint": "One-word instruction: `leave`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "leave"
            }
          ],
          "solutionCode": "leave",
          "solutionExplanation": "One-word instruction: `leave`. Produces exact output `leave`."
        },
        "mcqs": [
          {
            "q": "What two operations does `leave` execute atomically?",
            "opts": [
              "`pop rbx; ret`",
              "`mov rsp, rbp; pop rbp`",
              "`push rbp; call`",
              "`xor esp, esp; ret`"
            ],
            "ans": 1,
            "exp": "`leave` tears down an `rbp` stack frame cleanly."
          },
          {
            "q": "After `call fn` and `push rbp; mov rbp, rsp`, which `sub rsp, N` keeps `rsp` 16-byte aligned prior to nested calls?",
            "opts": [
              "`sub rsp, 8`",
              "`sub rsp, 16` (or any multiple of 16 bytes!)",
              "`sub rsp, 24`",
              "`sub rsp, 4`"
            ],
            "ans": 1,
            "exp": "Caller aligned -> `call` -8 -> `push rbp` -8 -> back at `0 mod 16`, so reserve multiples of 16."
          },
          {
            "q": "Why do production profiling fleets re-enable `-fno-omit-frame-pointer` despite losing one register?",
            "opts": [
              "Smaller binary",
              "Walks `[rbp]` chain in nanoseconds inside eBPF/perf without slow DWARF `.eh_frame` table decoding",
              "Enables AVX",
              "Fixes endianness"
            ],
            "ans": 1,
            "exp": "Frame pointer chaining gives ultra-cheap live stack sampling."
          },
          {
            "q": "Why must variable-length stack arrays (`alloca`) ALWAYS use an `rbp` frame pointer?",
            "opts": [
              "Faster",
              "`rsp` moves dynamically at runtime, so locals/saved regs need stable anchor `rbp` to restore stack via `leave`!",
              "Needs red zone",
              "Win64 rule"
            ],
            "ans": 1,
            "exp": "Dynamic `rsp` shifts prevent fixed `rsp + offset` addressing."
          },
          {
            "q": "Where do function arguments 7+ sit relative to `rbp` right after `push rbp; mov rbp, rsp` in SysV AMD64?",
            "opts": [
              "`[rbp - 8]`",
              "`[rbp + 16]` (`[rbp]`=saved rbp, `[rbp+8]`=return rip, `[rbp+16]`=arg 7!)",
              "`[rbp + 8]`",
              "`[rbp + 0]`"
            ],
            "ans": 1,
            "exp": "Stack params pushed by caller sit above return address and saved `rbp`."
          }
        ]
      },
      {
        "id": "asm-structs-alignment",
        "title": "Struct Memory Layout, Padding & Cache-Line Alignment",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Struct Memory Layout, Padding & Cache-Line Alignment",
          "Assembly core syntax & usage",
          "Order struct fields cleanly from largest alignment (`8B`) down to smalle",
          "Avoid: Forgetting tail padding when calculating array stride `[base + i"
        ],
        "shortSummary": "CPUs read memory efficiently along **natural alignment** (`4-byte` int on 4B boundary, `8-byte` pointer on 8B boundary) inside **64-byte cache lines**.",
        "whyImportant": "Squeezing array memory footprint and preventing multi-core false sharing.",
        "realWorldUse": "High-frequency trading packet structs, Linux `task_struct` hot fields, and Data-Oriented ECS arrays.",
        "explanation": [
          "CPUs read memory efficiently along **natural alignment** (`4-byte` int on 4B boundary, `8-byte` pointer on 8B boundary) inside **64-byte cache lines**. Reordering C struct fields from `{ uint8_t a; uint64_t b; uint8_t c; }` (24 bytes!) to `{ uint64_t b; uint8_t a; uint8_t c; }` (16 bytes!) eliminates wasted padding bytes and fits 33% more structs in L1 cache!",
          "**In Practice (Assembly)**: Squeezing array memory footprint and preventing multi-core false sharing."
        ],
        "howItWorks": "Order struct fields cleanly from largest alignment (`8B`) down to smallest (`1B`) to minimize internal padding automatically. Common pitfall to avoid: Forgetting tail padding when calculating array stride `[base + idx * sizeof(Struct)]` in assembly!",
        "syntax": "; NASM struct offsets matching C `{ int64_t id; int32_t count; uint8_t flag; }` (16 bytes total)",
        "keyRules": [
          "Order struct fields cleanly from largest alignment (`8B`) down to smallest (`1B`) to minimize internal padding automatically.",
          "Understand **Tail Padding**: total `sizeof(Struct)` is rounded UP to a multiple of `alignof(Struct)`!",
          "Avoid unaligned 64-byte cache-line **split loads** and avoid adjacent mutable per-thread counters sharing the same 64B line (**false sharing** -> align threads 64 bytes apart!)."
        ],
        "commonMistakes": [
          "Forgetting tail padding when calculating array stride `[base + idx * sizeof(Struct)]` in assembly!",
          "Using `__attribute__((packed))` indiscriminately on hot arrays (forces slow multi-cycle unaligned loads and breaks ARM/atomic alignment guarantees!)."
        ],
        "terminology": [
          {
            "term": "Struct Memory Layout, Padding & Cache-Line Alignment",
            "definition": "CPUs read memory efficiently along **natural alignment** (`4-byte` int on 4B boundary, `8-byte` pointer on 8B boundary) inside **64-byte cache lines**."
          }
        ],
        "code": "; Struct field offsets for { uint8_t a; uint64_t b; uint8_t c; }:\n; a at +0 (1B), 7B padding (+1..+7), b at +8 (8B), c at +16 (1B), 7B tail pad -> sizeof == 24!\n; Reordering { b; a; c; } shrinks sizeof cleanly to 16 bytes!",
        "expectedOutput": "reordering shrinks 24B -> 16B",
        "lineByLine": [
          {
            "line": "; Struct field offsets for { uint8_t a; uint64_t b; uint8_t c; }:",
            "explanation": "Tail padding expands total `sizeof` to a multiple of the strictest field alignment (`8`) so `arr[1]` remains aligned too!"
          }
        ],
        "exercise": {
          "title": "Struct Memory Layout, Padding & Cache-Line Alignment Practice",
          "question": "Compute padded `sizeof` for C `{ char a; int64_t b; char c; }` (`24`).",
          "requirements": [
            "Order struct fields cleanly from largest alignment (`8B`) down to smallest (`1B`) to minimize internal padding automatically."
          ],
          "starterCode": "; sizeof({ char a; int64_t b; char c; }) = ?\n",
          "hint": "1 + 7 pad + 8 + 1 + 7 tail pad = 24 bytes.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "24"
            }
          ],
          "solutionCode": "; sizeof = 24 bytes",
          "solutionExplanation": "1 + 7 pad + 8 + 1 + 7 tail pad = 24 bytes. Produces exact output `24`."
        },
        "mcqs": [
          {
            "q": "What is `sizeof` `{ uint8_t a; uint64_t b; uint8_t c; }` on standard 64-bit C/ABI vs `{ uint64_t b; uint8_t a; uint8_t c; }`?",
            "opts": [
              "Both 10B",
              "24 bytes vs 16 bytes (eliminating 8 wasted padding bytes per element!)",
              "16B vs 10B",
              "Both 24B"
            ],
            "ans": 1,
            "exp": "Sorting largest fields first packs `a` and `c` inside the same tail alignment block."
          },
          {
            "q": "Why does `{ int64_t b; uint8_t a; }` still occupy 16 bytes instead of 9?",
            "opts": [
              "Stack minimum",
              "Tail padding rounds `sizeof` up to a multiple of strictest alignment (`8`) so array elements `s[1]` stay aligned!",
              "Debugger header",
              "Compiler bug"
            ],
            "ans": 1,
            "exp": "Array elements sit contiguously at stride `sizeof(S)`."
          },
          {
            "q": "What is typical CPU L1 cache line size on both modern x86-64 and Apple/ARM64?",
            "opts": [
              "8 bytes",
              "16 bytes",
              "64 bytes (128B on Apple Silicon L1 prefetch/M-series coherency granules!)",
              "4096 bytes"
            ],
            "ans": 2,
            "exp": "64-byte cache lines are standard x86-64 coherency unit (`alignas(64)` separates hot per-core atomics)."
          },
          {
            "q": "What risk comes with `#pragma pack(1)` / `__attribute__((packed))` outside network serialization?",
            "opts": [
              "Larger RAM",
              "Causes misaligned atomics faults, kills SIMD vector loads, and drops hardware access efficiency",
              "Removes strings",
              "Disables syscalls"
            ],
            "ans": 1,
            "exp": "Keep in-memory hot structs naturally aligned; pack ONLY serialized wire/disk layouts."
          },
          {
            "q": "How do Data-Oriented Structure-of-Arrays (SoA) beat Array-of-Structs (AoS) in SIMD assembly?",
            "opts": [
              "Fewer pointers",
              "Packs identical fields (all `x` floats, all `y` floats) contiguously so `vmovups` loads 8 `x`s directly without gather/shuffle!",
              "Avoids heap",
              "Skips stack"
            ],
            "ans": 1,
            "exp": "SoA aligns directly with SIMD vector lanes cleanly."
          }
        ]
      },
      {
        "id": "asm-avx-fma",
        "title": "AVX2, FMA3 Multiply-Add & Predicated AVX-512 Masks",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "AVX2, FMA3 Multiply-Add & Predicated AVX-512 Masks",
          "Assembly core syntax & usage",
          "Prefer `vfmadd231*` in dot-product loops so accumulator stays undisturbe",
          "Avoid: Using only ONE accumulator `ymm0` in a 1-million FMA loop—serial"
        ],
        "shortSummary": "Modern x86-64 adds 3-operand non-destructive AVX2 vectors (`vaddps ymm0, ymm1, ymm2` leaves inputs intact!), **FMA3 (`vfmadd231ps a, b, c`)** computing `a = a + b * c` in ONE instruction with single float rounding, and AVX-512 **mask registers `k1..k7`** handling loop tails cleanly without branching!.",
        "whyImportant": "Maximizing FLOPS throughput in matrix multiply (`GEMM`) and neural inference kernels.",
        "realWorldUse": "OpenBLAS / BLIS DGEMM kernels and GGUF `llama.cpp` AVX2/AVX-512 dot products.",
        "explanation": [
          "Modern x86-64 adds 3-operand non-destructive AVX2 vectors (`vaddps ymm0, ymm1, ymm2` leaves inputs intact!), **FMA3 (`vfmadd231ps a, b, c`)** computing `a = a + b * c` in ONE instruction with single float rounding, and AVX-512 **mask registers `k1..k7`** handling loop tails cleanly without branching!",
          "**In Practice (Assembly)**: Maximizing FLOPS throughput in matrix multiply (`GEMM`) and neural inference kernels."
        ],
        "howItWorks": "Prefer `vfmadd231*` in dot-product loops so accumulator stays undisturbed in `reg1` while streaming memory/operands into `2` and `3`! Common pitfall to avoid: Using only ONE accumulator `ymm0` in a 1-million FMA loop—serializing every step on 4-cycle FMA latency and running at 25% of peak CPU FLOPS!",
        "syntax": "vfmadd231ps ymm0, ymm1, ymm2  ; ymm0 += ymm1 * ymm2 (FMA3!)",
        "keyRules": [
          "Prefer `vfmadd231*` in dot-product loops so accumulator stays undisturbed in `reg1` while streaming memory/operands into `2` and `3`!",
          "Check CPUID feature bits at runtime (or compiler `ifunc` target dispatch) before running AVX2/AVX-512 binaries—executing an unsupported opcode crashes with Illegal Instruction `SIGILL`!",
          "Use multiple independent accumulators (`ymm0..ymm3`) in tight dot-product loops to hide 4-5 cycle FMA pipeline latency (ILP!)."
        ],
        "commonMistakes": [
          "Using only ONE accumulator `ymm0` in a 1-million FMA loop—serializing every step on 4-cycle FMA latency and running at 25% of peak CPU FLOPS!",
          "Executing AVX-512 / AVX2 opcodes unconditionally on older CPUs without CPUID check (`SIGILL`)."
        ],
        "terminology": [
          {
            "term": "AVX2, FMA3 Multiply-Add & Predicated AVX-512 Masks",
            "definition": "Modern x86-64 adds 3-operand non-destructive AVX2 vectors (`vaddps ymm0, ymm1, ymm2` leaves inputs intact!), **FMA3 (`vfmadd231ps a, b, c`)** computing `a = a + b * c` in ONE instruction with single float rounding, and AVX-512 **mask registers `k1..k7`** handling loop tails cleanly without branching!."
          }
        ],
        "code": "; FMA operand mnemonic 231:\n; vfmadd231ps dest(1), srcA(2), srcB(3)  -> dest = srcA * srcB + dest\n; Accumulator register stays in operand 1 (`dest`) across loop iterations!",
        "expectedOutput": "vfmadd231ps accumulates += b*c",
        "lineByLine": [
          {
            "line": "; FMA operand mnemonic 231:",
            "explanation": "Numbers `231` name which operands multiply (`2 * 3`) and add (`+ 1` accumulator)."
          }
        ],
        "exercise": {
          "title": "AVX2, FMA3 Multiply-Add & Predicated AVX-512 Masks Practice",
          "question": "State which hardware exception kills a binary executing an unsupported AVX2 opcode on an older CPU (`SIGILL`).",
          "requirements": [
            "Prefer `vfmadd231*` in dot-product loops so accumulator stays undisturbed in `reg1` while streaming memory/operands into `2` and `3`!"
          ],
          "starterCode": "; Linux signal on invalid CPU opcode\n",
          "hint": "Illegal Instruction signal = `SIGILL`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "SIGILL"
            }
          ],
          "solutionCode": "; SIGILL (Illegal Instruction)",
          "solutionExplanation": "Illegal Instruction signal = `SIGILL`. Produces exact output `SIGILL`."
        },
        "mcqs": [
          {
            "q": "Why do high-performance matrix-multiply loops maintain 4+ separate `vfmadd231ps` accumulators (`ymm0..ymm3`) instead of summing into just `ymm0`?",
            "opts": [
              "Avoids overflow",
              "FMA has ~4-5 cycle latency; multiple independent accumulators overlap in the out-of-order pipeline hitting full throughput!",
              "Fewer registers",
              "Mandatory AVX2 rule"
            ],
            "ans": 1,
            "exp": "Exposing Instruction-Level Parallelism hides pipeline latency."
          },
          {
            "q": "What happens if a binary compiled with `-mavx2` executes an AVX2 opcode on a CPU lacking AVX2?",
            "opts": [
              "Slows gracefully",
              "Kernel kills the process immediately with **`SIGILL` (Illegal Instruction)**",
              "Falls back to SSE",
              "Returns NaN"
            ],
            "ans": 1,
            "exp": "Dispatch via CPUID (`__builtin_cpu_supports(\"avx2\")`) at runtime for portable binaries."
          },
          {
            "q": "Besides throughput, what numerical accuracy win does FMA (`vfmadd231ps`) give over `vmulps` + `vaddps`?",
            "opts": [
              "Uses 64-bit",
              "FMA rounds ONLY ONCE after infinite-precision multiply+add instead of twice!",
              "Clamps NaNs",
              "Zeroes underflow"
            ],
            "ans": 1,
            "exp": "Eliminates intermediate multiplication rounding error."
          },
          {
            "q": "How does AVX-512 simplify short remainder tails compared to AVX2?",
            "opts": [
              "Faster RAM",
              "Dedicated `k1..k7` bitmask predicates mask individual lanes cleanly on loads/stores (`{k1}`) without scalar tails!",
              "Drops bytes",
              "No ymm"
            ],
            "ans": 1,
            "exp": "Predicated memory ops skip masked lanes cleanly without page faults."
          },
          {
            "q": "In `vfmadd231ps ymm0, ymm1, ymm2`, which operation executes?",
            "opts": [
              "`ymm0 = ymm0 * ymm1 + ymm2`",
              "`ymm0 = ymm1 * ymm2 + ymm0` (operands 2 * 3 + 1)",
              "`ymm2 = ymm0 + ymm1`",
              "Subtract"
            ],
            "ans": 1,
            "exp": "Mnemonic digits `2-3-1` specify exact multiply/add positions."
          }
        ]
      },
      {
        "id": "asm-dynamic-plt-got",
        "title": "Dynamic Linking Internals: PLT, GOT, Lazy Binding & RELRO",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Dynamic Linking Internals: PLT, GOT, Lazy Binding & RELRO",
          "Assembly core syntax & usage",
          "In NASM ELF `-f elf64` linking C symbols dynamically (`puts`, `printf`),",
          "Avoid: Running `call puts` directly without `wrt ..plt` in NASM inside "
        ],
        "shortSummary": "Dynamic shared executables cannot hardcode external library addresses (`puts`, `malloc`) at compile time under ASLR.",
        "whyImportant": "Decoding shared-library disassemblies and understanding ELF security hardening.",
        "realWorldUse": "ELF `LD_PRELOAD` hooking, `-Wl,-z,relro,-z,now` hardening, and `-fno-plt` direct GOT calls.",
        "explanation": [
          "Dynamic shared executables cannot hardcode external library addresses (`puts`, `malloc`) at compile time under ASLR. Calls branch into read-only **PLT stubs** (`call puts@PLT`) which jump indirectly through writable **GOT** function-pointer tables resolved dynamically by `ld.so` (protected cleanly from GOT overwrite exploits via **Full RELRO** `BIND_NOW` + read-only `.got`!).",
          "**In Practice (Assembly)**: Decoding shared-library disassemblies and understanding ELF security hardening."
        ],
        "howItWorks": "In NASM ELF `-f elf64` linking C symbols dynamically (`puts`, `printf`), invoke **`call printf wrt ..plt`** (so `ld` works cleanly in PIE executables without text relocations!). Common pitfall to avoid: Running `call puts` directly without `wrt ..plt` in NASM inside a PIE-enabled Ubuntu/Fedora `gcc` link -> linker relocation error!",
        "syntax": "call puts wrt ..plt   ; NASM ELF shared call stub",
        "keyRules": [
          "In NASM ELF `-f elf64` linking C symbols dynamically (`puts`, `printf`), invoke **`call printf wrt ..plt`** (so `ld` works cleanly in PIE executables without text relocations!).",
          "Understand Partial vs Full RELRO: Partial leaves `.got.plt` writable for lazy resolving; **Full RELRO (`-z,now`)** resolves eagerly at launch and locks GOT read-only!",
          "Remember `LD_PRELOAD` overrides PLT/GOT lookups cleanly unless symbols are resolved statically or compiled hidden (`-fvisibility=hidden`)."
        ],
        "commonMistakes": [
          "Running `call puts` directly without `wrt ..plt` in NASM inside a PIE-enabled Ubuntu/Fedora `gcc` link -> linker relocation error!",
          "Assuming GOT entries stay read-only when Lazy Binding (`-z,lazy`) is enabled."
        ],
        "terminology": [
          {
            "term": "Dynamic Linking Internals: PLT, GOT, Lazy Binding & RELRO",
            "definition": "Dynamic shared executables cannot hardcode external library addresses (`puts`, `malloc`) at compile time under ASLR."
          }
        ],
        "code": "; Standard PLT call: `call puts@PLT` -> jumps via `[rel puts@GOT]`\n; Full RELRO resolves ALL symbols at startup (`ld.so`) then mprotects GOT Read-Only!",
        "expectedOutput": "Full RELRO locks GOT read-only",
        "lineByLine": [
          {
            "line": "; Standard PLT call: `call puts@PLT` -> jumps via `[rel puts@GOT]`",
            "explanation": "PLT stub performs indirect jump through GOT pointer."
          },
          {
            "line": "; Full RELRO resolves ALL symbols at startup (`ld.so`) then mprotects GOT Read-Only!",
            "explanation": "Full RELRO resolves symbols up front so GOT becomes immutable (`PROT_READ`), stopping GOT hijack exploits."
          }
        ],
        "exercise": {
          "title": "Dynamic Linking Internals: PLT, GOT, Lazy Binding & RELRO Practice",
          "question": "State the NASM suffix required when calling libc functions dynamically inside PIE ELF (`wrt ..plt`).",
          "requirements": [
            "In NASM ELF `-f elf64` linking C symbols dynamically (`puts`, `printf`), invoke **`call printf wrt ..plt`** (so `ld` works cleanly in PIE executables without text relocations!)."
          ],
          "starterCode": "; NASM PIE external call syntax: call puts ...\n",
          "hint": "Write `call puts wrt ..plt`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "wrt ..plt"
            }
          ],
          "solutionCode": "; call puts wrt ..plt",
          "solutionExplanation": "Write `call puts wrt ..plt`. Produces exact output `wrt ..plt`."
        },
        "mcqs": [
          {
            "q": "Why does Full RELRO (`-Wl,-z,relro,-z,now`) disable lazy symbol resolution?",
            "opts": [
              "Faster startup",
              "Must resolve all dynamic GOT pointers at load time so `ld.so` can mark the GOT read-only before `main` runs!",
              "Saves disk",
              "Shrinks stack"
            ],
            "ans": 1,
            "exp": "Lazy binding requires runtime writes into `.got.plt`."
          },
          {
            "q": "Why does `gcc` reject bare `call printf` from a NASM object unless written `call printf wrt ..plt` (on PIE defaults)?",
            "opts": [
              "No libc",
              "Direct 32-bit relative call cannot resolve an external shared-library address cleanly inside ASLR PIE; PLT stub bridges via GOT!",
              "Syntax error",
              "Needs Win64"
            ],
            "ans": 1,
            "exp": "`wrt ..plt` tells ELF linker to route through PLT."
          },
          {
            "q": "How does `LD_PRELOAD=/path/hook.so ./app` intercept `malloc` calls?",
            "opts": [
              "Patches binary file",
              "Dynamic linker searches `LD_PRELOAD` libraries FIRST before standard `libc.so`, binding GOT entries to hook functions",
              "Kernel trap",
              "Recompiles app"
            ],
            "ans": 1,
            "exp": "Dynamic symbol interposition resolves GOT slots to preloaded definitions."
          },
          {
            "q": "What flag eliminates the extra PLT trampoline jump entirely (`call [rip + func@GOTPCREL]`)?",
            "opts": [
              "`-O0`",
              "`gcc -fno-plt`",
              "`-nostdlib`",
              "`-shared`"
            ],
            "ans": 1,
            "exp": "`-fno-plt` emits direct indirect call through GOT (fast under BIND_NOW)."
          },
          {
            "q": "Why do `.got` and `.plt` live in different memory permissions?",
            "opts": [
              "No diff",
              "`.plt` contains RX executable stub code, while `.got` holds data address slots",
              "`.got` is zero bytes",
              "Stack vs heap"
            ],
            "ans": 1,
            "exp": "Preserves W^X separation between instructions and resolved addresses."
          }
        ]
      },
      {
        "id": "asm-interrupts-priv",
        "title": "Privilege Rings, Interrupts, Context Switch & Sysret Mechanics",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Privilege Rings, Interrupts, Context Switch & Sysret Mechanics",
          "Assembly core syntax & usage",
          "NEVER invoke privileged instructions (`hlt`, `mov cr3, rax`, `cli`, `in/",
          "Avoid: Using plain `ret` instead of `iretq` at the end of a hardware in"
        ],
        "shortSummary": "CPUs isolate applications (**Ring 3** user mode / EL0 on ARM64) from OS kernels (**Ring 0** / EL1) using hardware MMU page tables and privileged control registers (`cr3` page table base, `rsp` stack swap via `TSS` / `swapgs`).",
        "whyImportant": "Understanding how OS kernels preempt threads, handle page faults (`#PF` in `cr2`), and mitigate Spectre/Meltdown (`KPTI`).",
        "realWorldUse": "Linux scheduler `__switch_to`, OSDev bare-metal kernels, and hypervisor VMMs.",
        "explanation": [
          "CPUs isolate applications (**Ring 3** user mode / EL0 on ARM64) from OS kernels (**Ring 0** / EL1) using hardware MMU page tables and privileged control registers (`cr3` page table base, `rsp` stack swap via `TSS` / `swapgs`). Context switching saves GPRs/flags onto the thread's kernel stack, swaps `rsp` (and `cr3` across processes!), and resumes via `iretq`/`sysretq`.",
          "**In Practice (Assembly)**: Understanding how OS kernels preempt threads, handle page faults (`#PF` in `cr2`), and mitigate Spectre/Meltdown (`KPTI`)."
        ],
        "howItWorks": "NEVER invoke privileged instructions (`hlt`, `mov cr3, rax`, `cli`, `in/out`) in Ring 3 user programs—triggers immediate General Protection Fault `#GP` (`SIGSEGV`)! Common pitfall to avoid: Using plain `ret` instead of `iretq` at the end of a hardware interrupt service routine (fails to restore `RFLAGS`, privilege level `CS`/`SS`, and old `RSP`!).",
        "syntax": "; Exception vector / interrupt frame swaps kernel stack cleanly and returns via `iretq` (x86) or `eret` (ARM64).",
        "keyRules": [
          "NEVER invoke privileged instructions (`hlt`, `mov cr3, rax`, `cli`, `in/out`) in Ring 3 user programs—triggers immediate General Protection Fault `#GP` (`SIGSEGV`)!",
          "Remember **`cr2`** holds the faulting linear address when handling a Page Fault (`#PF`), while **`cr3`** holds the active physical page-directory root.",
          "Interrupt handlers MUST save *every* register they touch (including caller-saved `rax, rcx, rdi...`), because asynchronous IRQs pause code mid-expression!"
        ],
        "commonMistakes": [
          "Using plain `ret` instead of `iretq` at the end of a hardware interrupt service routine (fails to restore `RFLAGS`, privilege level `CS`/`SS`, and old `RSP`!).",
          "Clobbering caller-saved `rax`/`rdx` inside an asynchronous ISR without saving them first."
        ],
        "terminology": [
          {
            "term": "Privilege Rings, Interrupts, Context Switch & Sysret Mechanics",
            "definition": "CPUs isolate applications (**Ring 3** user mode / EL0 on ARM64) from OS kernels (**Ring 0** / EL1) using hardware MMU page tables and privileged control registers (`cr3` page table base, `rsp` stack swap via `TSS` / `swapgs`)."
          }
        ],
        "code": "; Linux context switch invariant:\n; 1. Timer/IRQ preempts thread A -> enters Ring 0 on thread A kernel stack\n; 2. Switch saves callee-saved GPRs + switches `rsp` cleanly to thread B kernel stack\n; 3. Restores regs and returns via `iretq`/`sysret` into thread B!",
        "expectedOutput": "iretq/eret restores user privilege",
        "lineByLine": [
          {
            "line": "; Linux context switch invariant:",
            "explanation": "Context switches swap kernel stack pointers (`rsp`), returning cleanly to whichever thread owns that stack!"
          }
        ],
        "exercise": {
          "title": "Privilege Rings, Interrupts, Context Switch & Sysret Mechanics Practice",
          "question": "Name the x86 control register holding the faulting virtual address on a Page Fault (`cr2`).",
          "requirements": [
            "NEVER invoke privileged instructions (`hlt`, `mov cr3, rax`, `cli`, `in/out`) in Ring 3 user programs—triggers immediate General Protection Fault `#GP` (`SIGSEGV`)!"
          ],
          "starterCode": "; x86 control register containing faulting virtual address during #PF\n",
          "hint": "`cr2` stores page fault linear address; `cr3` holds page table root.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "cr2"
            }
          ],
          "solutionCode": "; cr2 holds faulting virtual address; cr3 holds PML4 base",
          "solutionExplanation": "`cr2` stores page fault linear address; `cr3` holds page table root. Produces exact output `cr2`."
        },
        "mcqs": [
          {
            "q": "Why MUST an asynchronous Interrupt Service Routine (`ISR`) save caller-saved registers (`rax, rcx, rdx`) too, unlike normal C callees?",
            "opts": [
              "ABI bug",
              "An IRQ preempts interrupted code arbitrarily mid-instruction rather than at a planned `call` site!",
              "SysV rule",
              "No red zone"
            ],
            "ans": 1,
            "exp": "Interrupted code had live scratch state inside every register."
          },
          {
            "q": "Which x86-64 control register holds the active process Page Table physical base (`PML4`) vs the faulting #PF virtual address?",
            "opts": [
              "`cr0` and `cr4`",
              "`cr3` (page table root) vs `cr2` (faulting #PF address)",
              "`rip` and `rsp`",
              "`fs` and `gs`"
            ],
            "ans": 1,
            "exp": "`cr3` switches address spaces; `cr2` diagnoses page faults."
          },
          {
            "q": "Why do OS kernels isolate Ring 3 user pages from Ring 0 kernel pages (`KPTI`) via separate/split mappings?",
            "opts": [
              "More RAM",
              "Prevents speculative side-channel leakage (Meltdown) of kernel RAM from user space",
              "Faster syscalls",
              "Enables AVX"
            ],
            "ans": 1,
            "exp": "Unmapping sensitive kernel pages in user mode blocks Meltdown reads."
          },
          {
            "q": "Which instruction returns from an x86-64 hardware interrupt/exception handler vs ARM64 exception?",
            "opts": [
              "`ret`",
              "`iretq` (x86-64) / `eret` (ARM64)",
              "`syscall`",
              "`leave`"
            ],
            "ans": 1,
            "exp": "Exception returns atomically restore PC, flags, stack pointer, and privilege level."
          },
          {
            "q": "What exception fires if user-space Ring 3 code attempts `hlt` or `mov rax, cr3`?",
            "opts": [
              "`DivideByZero`",
              "General Protection Fault (`#GP`) delivered to Linux process as `SIGSEGV`",
              "Page fault",
              "Ignored"
            ],
            "ans": 1,
            "exp": "CPU hardware blocks Ring 0 opcodes in user mode."
          }
        ]
      },
      {
        "id": "asm-cache-prefetch",
        "title": "CPU Cache Hierarchy, Branch Prediction & False Sharing Avoidance",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "CPU Cache Hierarchy, Branch Prediction & False Sharing Avoidance",
          "Assembly core syntax & usage",
          "Keep `if/jcc` (NOT `cmov`) on highly predictable `99%/1%` fast paths (`i",
          "Avoid: Blindly replacing every predictable `if` with `cmov` (introduces"
        ],
        "shortSummary": "Assembly speed depends less on instruction count and far more on avoiding **L1/L3 cache misses** (~1ns L1 hit vs ~80ns DRAM fetch!) and **branch mispredictions** (~15-20 wasted pipeline cycles!).",
        "whyImportant": "Making data structures and assembly loops hardware-friendly.",
        "realWorldUse": "B-tree node sizing (`64B` cache lines) vs pointer-chasing linked lists.",
        "explanation": [
          "Assembly speed depends less on instruction count and far more on avoiding **L1/L3 cache misses** (~1ns L1 hit vs ~80ns DRAM fetch!) and **branch mispredictions** (~15-20 wasted pipeline cycles!). Sequential strides leverage hardware prefetcher automatically, while unpredictable indirect branches/linked-lists stall.",
          "**In Practice (Assembly)**: Making data structures and assembly loops hardware-friendly."
        ],
        "howItWorks": "Keep `if/jcc` (NOT `cmov`) on highly predictable `99%/1%` fast paths (`if (!error)`): branch prediction lets CPU speculate past predictable branches with zero data-dependency chain! Common pitfall to avoid: Blindly replacing every predictable `if` with `cmov` (introduces a true data dependency blocking out-of-order speculation on fast paths!).",
        "syntax": "cmp rax, rbx\ncmovg rax, rbx   ; replaces unpredictable 50/50 branch with 1-cycle data move!",
        "keyRules": [
          "Keep `if/jcc` (NOT `cmov`) on highly predictable `99%/1%` fast paths (`if (!error)`): branch prediction lets CPU speculate past predictable branches with zero data-dependency chain!",
          "Switch to `cmov` ONLY when branch predictability drops near `50%` (unsorted search, random hash checks).",
          "Prefer contiguous arrays over pointer-linked lists in hot loops so CPU hardware prefetchers stream upcoming cache lines ahead of execution."
        ],
        "commonMistakes": [
          "Blindly replacing every predictable `if` with `cmov` (introduces a true data dependency blocking out-of-order speculation on fast paths!).",
          "Sprinkling manual `prefetcht0` everywhere blindly (hurts modern hardware prefetchers on sequential streams unless pointer-chasing randomly!)."
        ],
        "terminology": [
          {
            "term": "CPU Cache Hierarchy, Branch Prediction & False Sharing Avoidance",
            "definition": "Assembly speed depends less on instruction count and far more on avoiding **L1/L3 cache misses** (~1ns L1 hit vs ~80ns DRAM fetch!) and **branch mispredictions** (~15-20 wasted pipeline cycles!)."
          }
        ],
        "code": "; Hardware insight:\n; Predictable loop jump (99.9% taken): ~0 cycle branch cost!\n; Unpredictable 50/50 random `if (rand() % 2)`: ~18 cycles/element mispredict -> `cmov` eliminates!",
        "expectedOutput": "cmov beats 50/50 unpredictable branches",
        "lineByLine": [
          {
            "line": "; Hardware insight:",
            "explanation": "Predictable branches (`for` loops, sorted data) beat `cmov` cleanly via speculation; chaotic 50/50 branches favor `cmov`!"
          }
        ],
        "exercise": {
          "title": "CPU Cache Hierarchy, Branch Prediction & False Sharing Avoidance Practice",
          "question": "State whether `if/jcc` or `cmov` wins on a 99.9% predictable error-guard branch (`jcc`).",
          "requirements": [
            "Keep `if/jcc` (NOT `cmov`) on highly predictable `99%/1%` fast paths (`if (!error)`): branch prediction lets CPU speculate past predictable branches with zero data-dependency chain!"
          ],
          "starterCode": "; On 99.9% predictable branch: cmov or jcc?\n",
          "hint": "Highly predictable branches favor speculative `jcc` over data-dependent `cmov`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "jcc"
            }
          ],
          "solutionCode": "; jcc wins on 99.9% predictable branches",
          "solutionExplanation": "Highly predictable branches favor speculative `jcc` over data-dependent `cmov`. Produces exact output `jcc`."
        },
        "mcqs": [
          {
            "q": "Why can replacing a 99.9% predictable `if (unlikely_error)` branch with `cmov` actually SLOW code down?",
            "opts": [
              "More bytes",
              "`cmov` evaluates BOTH branches and forces a true register data dependency, blocking CPU speculative execution past the check!",
              "Flushes cache",
              "Uses stack"
            ],
            "ans": 1,
            "exp": "Speculative `jcc` resolves early without waiting on the uncommon path dependency."
          },
          {
            "q": "When DOES `cmov` dramatically beat conditional branching (`jcc`)?",
            "opts": [
              "Loop ends",
              "When the branch goes ~50/50 unpredictably (unsorted threshold/median tests), saving ~15-20 cycle pipeline flushes",
              "Only on floats",
              "Never"
            ],
            "ans": 1,
            "exp": "Branchless select wins on unpredictable conditions."
          },
          {
            "q": "Approximately how expensive is a full DRAM main-memory miss vs L1 cache hit?",
            "opts": [
              "2x",
              "~100x slower (~1ns L1 hit vs ~80-100ns DRAM latency)",
              "1.1x",
              "Same"
            ],
            "ans": 1,
            "exp": "Hundreds of CPU cycles stall waiting on DRAM."
          },
          {
            "q": "Why do sequential array scans outpace linked-list walks 10x+ in native assembly even at identical instruction counts?",
            "opts": [
              "Fewer instructions only",
              "Contiguous cache lines trigger hardware spatial prefetchers automatically cleanly",
              "Uses SIMD always",
              "Saves rax"
            ],
            "ans": 1,
            "exp": "Pointer chasing introduces dependent L3/DRAM serialization."
          },
          {
            "q": "When can `prefetcht0` actually help performance cleanly?",
            "opts": [
              "Sequential for-loops",
              "Independent pointer-chasing / hash-bucket steps known several iterations ahead of access",
              "Small strings",
              "Inside syscalls"
            ],
            "ans": 1,
            "exp": "Hardware already prefetches sequential and simple strided patterns."
          }
        ]
      },
      {
        "id": "asm-linker-scripts-boot",
        "title": "Linker Symbols, Static Archives vs Shared SO & Bare-Metal Vector Tables",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Linker Symbols, Static Archives vs Shared SO & Bare-Metal Vector Tables",
          "Assembly core syntax & usage",
          "ALWAYS zero `.bss` `[__bss_start, __bss_end)` inside bare-metal startup ",
          "Avoid: Jumping into C `kmain()` on bare metal before zeroing `.bss` or "
        ],
        "shortSummary": "At the bare-metal / kernel boundary, custom **linker scripts (`linker.ld`)** control exact physical/virtual load addresses (`.text`, `.rodata`, `.data`, `__bss_start`..`__bss_end`), letting startup assembly (`crt0.s`) zero `.bss` cleanly with `rep stosq` and align stack before calling `kernel_main()`.",
        "whyImportant": "Booting OS kernels, microcontrollers (ARM Cortex-M / RISC-V), and embedded bare-metal images.",
        "realWorldUse": "STM32 `startup.s`, OSDev Limine/Multiboot stubs, and Linux early assembly boot.",
        "explanation": [
          "At the bare-metal / kernel boundary, custom **linker scripts (`linker.ld`)** control exact physical/virtual load addresses (`.text`, `.rodata`, `.data`, `__bss_start`..`__bss_end`), letting startup assembly (`crt0.s`) zero `.bss` cleanly with `rep stosq` and align stack before calling `kernel_main()`.",
          "**In Practice (Assembly)**: Booting OS kernels, microcontrollers (ARM Cortex-M / RISC-V), and embedded bare-metal images."
        ],
        "howItWorks": "ALWAYS zero `.bss` `[__bss_start, __bss_end)` inside bare-metal startup assembly—C guarantees global/static variables without initializers start at `0`! Common pitfall to avoid: Jumping into C `kmain()` on bare metal before zeroing `.bss` or setting `sp`—static flags hold uninitialized SRAM garbage!",
        "syntax": "; linker.ld exports `__bss_start` & `__bss_end`\n; startup assembly zeros [__bss_start .. __bss_end) BEFORE calling kmain()!",
        "keyRules": [
          "ALWAYS zero `.bss` `[__bss_start, __bss_end)` inside bare-metal startup assembly—C guarantees global/static variables without initializers start at `0`!",
          "Initialize a valid 16-byte aligned stack pointer (`mov rsp, stack_top`) FIRST before calling *any* C function or pushing onto stack!",
          "On flash-ROM microcontrollers (XIP), copy `.data` initial values from flash LMA to SRAM VMA during startup too!"
        ],
        "commonMistakes": [
          "Jumping into C `kmain()` on bare metal before zeroing `.bss` or setting `sp`—static flags hold uninitialized SRAM garbage!",
          "Remembering wrong static-archive link order: on static `.a` libs, `ld` resolves symbols left-to-right (caller `.o` BEFORE `libfoo.a`!)."
        ],
        "terminology": [
          {
            "term": "Linker Symbols, Static Archives vs Shared SO & Bare-Metal Vector Tables",
            "definition": "At the bare-metal / kernel boundary, custom **linker scripts (`linker.ld`)** control exact physical/virtual load addresses (`.text`, `.rodata`, `.data`, `__bss_start`..`__bss_end`), letting startup assembly (`crt0.s`) zero `.bss` cleanly with `rep stosq` and align stack before calling `kernel_main()`."
          }
        ],
        "code": "; Bare-metal boot sequence:\n; 1. Set initial stack pointer `rsp` (16B aligned!)\n; 2. Zero `.bss` section using linker boundary symbols!\n; 3. Jump/call `kmain()` cleanly!",
        "expectedOutput": "startup zeroes .bss before kmain",
        "lineByLine": [
          {
            "line": "; Bare-metal boot sequence:",
            "explanation": "Without an OS loader on bare metal, startup assembly MUST initialize `sp` and zero `.bss` itself before any C variable works!"
          }
        ],
        "exercise": {
          "title": "Linker Symbols, Static Archives vs Shared SO & Bare-Metal Vector Tables Practice",
          "question": "State which two steps bare-metal startup ASM must do before `kmain` (`set sp + zero bss`).",
          "requirements": [
            "ALWAYS zero `.bss` `[__bss_start, __bss_end)` inside bare-metal startup assembly—C guarantees global/static variables without initializers start at `0`!"
          ],
          "starterCode": "; Essential bare-metal boot setup steps\n",
          "hint": "Initialize aligned stack pointer and zero `.bss` (`set sp + zero bss`).",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "set sp + zero bss"
            }
          ],
          "solutionCode": "; set sp + zero bss",
          "solutionExplanation": "Initialize aligned stack pointer and zero `.bss` (`set sp + zero bss`). Produces exact output `set sp + zero bss`."
        },
        "mcqs": [
          {
            "q": "Why MUST bare-metal startup assembly explicitly zero `.bss` before calling C `kmain()`?",
            "opts": [
              "Faster RAM",
              "Hardware SRAM powers up with random garbage, violating C's guarantee that uninitialized globals start at `0` (and no OS loader exists on bare metal!)",
              "Enables interrupts",
              "Aligns text"
            ],
            "ans": 1,
            "exp": "C relies on zeroed `.bss` for global/static defaults."
          },
          {
            "q": "Why MUST static libraries (`libfoo.a`) follow caller objects (`gcc main.o -lfoo`) on GNU `ld` command lines?",
            "opts": [
              "Style only",
              "Traditional static linker scans `.a` archives once left-to-right extracting only objects satisfying unresolved symbols seen SO FAR!",
              "Faster compile",
              "ASLR requirement"
            ],
            "ans": 1,
            "exp": "Putting `-lfoo` before `main.o` leaves `main.o` symbols unresolved!"
          },
          {
            "q": "In ROM/Flash microcontrollers, why must startup copy `.data` from Flash (LMA) into SRAM (VMA) while leaving `.rodata` in Flash?",
            "opts": [
              "No diff",
              "`.data` holds mutable initialized globals requiring writable RAM; `.rodata` is immutable constants readable straight from Flash!",
              "RAM is faster only",
              "Linker error"
            ],
            "ans": 1,
            "exp": "Separates writable mutable state from read-only constants."
          },
          {
            "q": "What sets the exact physical load address of kernel sections on bare metal?",
            "opts": [
              "`nasm -f`",
              "A custom linker script (`linker.ld` passed via `-T`)",
              "GDB command",
              "Kernel header"
            ],
            "ans": 1,
            "exp": "Linker scripts lay out VMA/LMA memory maps cleanly."
          },
          {
            "q": "Why set stack pointer `sp = stack_top` (HIGH address of buffer) instead of `stack_base`?",
            "opts": [
              "Upward growth",
              "Stacks grow DOWNWARD toward lower addresses on x86 and ARM!",
              "Shorter symbol",
              "DMA rule"
            ],
            "ans": 1,
            "exp": "Initial SP begins at top end of reserved stack array."
          }
        ]
      },
      {
        "id": "asm-crypto-consttime",
        "title": "Constant-Time Cryptographic Assembly & Side-Channel Hygiene",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Constant-Time Cryptographic Assembly & Side-Channel Hygiene",
          "Assembly core syntax & usage",
          "NEVER exit HMAC/signature verification early on the first mismatched byt",
          "Avoid: Using standard `memcmp(sig1, sig2, 32)` for HMAC token checks—st"
        ],
        "shortSummary": "Standard C compilers optimize boolean/branch operations aggressively, sometimes turning constant-time source C into secret-dependent branches or cache-indexed table lookups! Production cryptography writes verified assembly kernels avoiding: (1) secret-dependent branches (`jcc`), (2) secret-dependent array indices (`sbox[secret]` cache timing!), and (3) variable-time integer `div` on secrets!.",
        "whyImportant": "Protecting AES, ChaCha20, Curve25519, and HMAC tag comparisons against timing & cache-side-channel attacks.",
        "realWorldUse": "BoringSSL / BearSSL / libsodium constant-time `sodium_memcmp` and Montgomery ladders.",
        "explanation": [
          "Standard C compilers optimize boolean/branch operations aggressively, sometimes turning constant-time source C into secret-dependent branches or cache-indexed table lookups! Production cryptography writes verified assembly kernels avoiding: (1) secret-dependent branches (`jcc`), (2) secret-dependent array indices (`sbox[secret]` cache timing!), and (3) variable-time integer `div` on secrets!",
          "**In Practice (Assembly)**: Protecting AES, ChaCha20, Curve25519, and HMAC tag comparisons against timing & cache-side-channel attacks."
        ],
        "howItWorks": "NEVER exit HMAC/signature verification early on the first mismatched byte—accumulate `diff |= a[i] ^ b[i]` over all bytes! Common pitfall to avoid: Using standard `memcmp(sig1, sig2, 32)` for HMAC token checks—standard libc AVX2 `memcmp` exits early on first mismatch, leaking token bytes over HTTP timing!",
        "syntax": "; Constant-time conditional swap (`cswap`):\n; Build all-ones mask from condition bit `neg rax`, then XOR-mask swaps cleanly with ZERO branches!",
        "keyRules": [
          "NEVER exit HMAC/signature verification early on the first mismatched byte—accumulate `diff |= a[i] ^ b[i]` over all bytes!",
          "NEVER index lookup tables (`sbox[secretByte]`) with secret key bytes on CPU caches—use bit-sliced SIMD or AES-NI hardware instructions (`aesenc`)!",
          "Remember integer **`div`/`idiv`** execution latency varies by operand value on many CPUs—avoid `div` on secret cryptographic scalars!"
        ],
        "commonMistakes": [
          "Using standard `memcmp(sig1, sig2, 32)` for HMAC token checks—standard libc AVX2 `memcmp` exits early on first mismatch, leaking token bytes over HTTP timing!",
          "Writing clever branchless C ternary expressions without verifying final compiled assembly (LLVM `-O2` sometimes turns mask tricks BACK into conditional jumps!)."
        ],
        "terminology": [
          {
            "term": "Constant-Time Cryptographic Assembly & Side-Channel Hygiene",
            "definition": "Standard C compilers optimize boolean/branch operations aggressively, sometimes turning constant-time source C into secret-dependent branches or cache-indexed table lookups! Production cryptography writes verified assembly kernels avoiding: (1) secret-dependent branches (`jcc`), (2) secret-dependent array indices (`sbox[secret]` cache timing!), and (3) variable-time integer `div` on secrets!."
          }
        ],
        "code": "; Constant-time 16-byte equality test intuition:\n; `acc |= a[i] ^ b[i]` across ALL bytes -> NO early exit `je`/`jne` inside loop!",
        "expectedOutput": "zero secret branches or table lookups",
        "lineByLine": [
          {
            "line": "; Constant-time 16-byte equality test intuition:",
            "explanation": "Never return early on the first differing HMAC byte—accumulate XOR across ALL bytes and reduce branchlessly!"
          }
        ],
        "exercise": {
          "title": "Constant-Time Cryptographic Assembly & Side-Channel Hygiene Practice",
          "question": "State why standard libc `memcmp` fails constant-time HMAC verification (`early exit`).",
          "requirements": [
            "NEVER exit HMAC/signature verification early on the first mismatched byte—accumulate `diff |= a[i] ^ b[i]` over all bytes!"
          ],
          "starterCode": "; Security pitfall of standard memcmp on HMAC verification\n",
          "hint": "Libc `memcmp` exits early on the first differing chunk (`early exit`), leaking timing side channels.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "early exit"
            }
          ],
          "solutionCode": "; memcmp leaks via early exit on mismatch",
          "solutionExplanation": "Libc `memcmp` exits early on the first differing chunk (`early exit`), leaking timing side channels. Produces exact output `early exit`."
        },
        "mcqs": [
          {
            "q": "Why must HMAC/token comparison NEVER call standard `memcmp`?",
            "opts": [
              "Case-sensitive",
              "`memcmp` short-circuits on the first differing byte/chunk (`early exit`), enabling byte-by-byte timing attacks!",
              "Slows down",
              "Needs null byte"
            ],
            "ans": 1,
            "exp": "Constant-time XOR accumulator scans every byte identically regardless of mismatch offset."
          },
          {
            "q": "Which THREE operations can leak secrets inside cryptographic assembly kernels?",
            "opts": [
              "`add`, `xor`, `and`",
              "Secret-dependent branches (`jcc`), secret-indexed memory/table loads (`[table + secret]`), and operand-dependent `div`!",
              "`mov`, `lea`, `nop`",
              "`pshufd`, `aesenc`"
            ],
            "ans": 1,
            "exp": "Branch predictor, L1 cache lines, and non-constant dividers leak side-channel timing."
          },
          {
            "q": "How can `xor` + mask execute a constant-time conditional swap (`cswap(a, b, bit)`) with ZERO jumps?",
            "opts": [
              "`cmp` + `je`",
              "Form all-ones/zeros mask (`neg bit`), `t = mask & (a ^ b); a ^= t; b ^= t;`",
              "Use stack",
              "Impossible"
            ],
            "ans": 1,
            "exp": "Arithmetic negation turns `{0, 1}` into `{0x00..., 0xFF...}` mask cleanly."
          },
          {
            "q": "Why inspect compiled assembly (`objdump`/Valgrind ctgrind) even when writing constant-time C?",
            "opts": [
              "No reason",
              "Optimizing compilers legally recognize and turn branchless C ternary expressions BACK into secret-dependent conditional jumps!",
              "Fixes endianness",
              "Strips symbols"
            ],
            "ans": 1,
            "exp": "Compilers optimize for speed, not timing side-channel secrecy."
          },
          {
            "q": "Which x86 AES instruction suite executes constant-time hardware rounds without cache-table lookups?",
            "opts": [
              "MMX",
              "AES-NI (`aesenc`, `aesdec`)",
              "x87 FPU",
              "REP MOVSB"
            ],
            "ans": 1,
            "exp": "Dedicated hardware crypto instructions bypass S-box cache timing."
          }
        ]
      },
      {
        "id": "asm-dwarf-unwind-eh",
        "title": "C++ Exceptions (.eh_frame), CFI Directives & Zero-Cost Unwinding",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "C++ Exceptions (.eh_frame), CFI Directives & Zero-Cost Unwinding",
          "Assembly core syntax & usage",
          "Remember calling C++ throwing functions through hand-written assembly wi",
          "Avoid: Omitting `.cfi_*` directives in a C-callable `.S` trampoline, ma"
        ],
        "shortSummary": "Modern x86-64/ARM64 achieves \"zero-cost\" C++/Rust exceptions and debugging stack traces without saving `rbp` frame chains via **DWARF Call Frame Information (`.cfi_*`)** stored in `.eh_frame`.",
        "whyImportant": "Keeping hand-written assembly transparent to GDB backtraces, profilers, and Rust/C++ stack unwinders.",
        "realWorldUse": "libc CRT / Go runtime / Rust asm Trampolines using `.cfi_startproc` / `.cfi_endproc`.",
        "explanation": [
          "Modern x86-64/ARM64 achieves \"zero-cost\" C++/Rust exceptions and debugging stack traces without saving `rbp` frame chains via **DWARF Call Frame Information (`.cfi_*`)** stored in `.eh_frame`. In raw assembly functions that push stack slots or call functions that unwind/panic, adding `.cfi_def_cfa_offset` lets GDB and C++ stack unwinders trace cleanly!",
          "**In Practice (Assembly)**: Keeping hand-written assembly transparent to GDB backtraces, profilers, and Rust/C++ stack unwinders."
        ],
        "howItWorks": "Remember calling C++ throwing functions through hand-written assembly without `.cfi_*` unwind metadata causes `std::terminate()` abort crashes during exception unwinding! Common pitfall to avoid: Omitting `.cfi_*` directives in a C-callable `.S` trampoline, making GDB `bt` print `??` and breaking C++ unwinders.",
        "syntax": ".cfi_startproc\npush rbp\n.cfi_def_cfa_offset 16\n...\n.cfi_endproc",
        "keyRules": [
          "Remember calling C++ throwing functions through hand-written assembly without `.cfi_*` unwind metadata causes `std::terminate()` abort crashes during exception unwinding!",
          "Pair `.cfi_startproc` cleanly with `.cfi_endproc` in GAS `.S` functions, updating `.cfi_def_cfa_offset` right after every stack push/sub.",
          "Remember \"zero-cost\" C++ exceptions still incur *significant* binary size (`.eh_frame` tables) and slow *throw* latency (~microseconds) while normal non-throwing execution stays fast!"
        ],
        "commonMistakes": [
          "Omitting `.cfi_*` directives in a C-callable `.S` trampoline, making GDB `bt` print `??` and breaking C++ unwinders.",
          "Thinking zero-cost exceptions cost zero when thrown (only the happy non-throwing path costs near-zero!)."
        ],
        "terminology": [
          {
            "term": "C++ Exceptions (.eh_frame), CFI Directives & Zero-Cost Unwinding",
            "definition": "Modern x86-64/ARM64 achieves \"zero-cost\" C++/Rust exceptions and debugging stack traces without saving `rbp` frame chains via **DWARF Call Frame Information (`.cfi_*`)** stored in `.eh_frame`."
          }
        ],
        "code": "; Without `.cfi_*` metadata in raw GAS `.S` files, GDB backtraces stop dead inside custom assembly frames!\n; GAS emits `.eh_frame` entries automatically from `.cfi_startproc` .. `.cfi_endproc`.",
        "expectedOutput": "CFI unwinds without frame pointer",
        "lineByLine": [
          {
            "line": "; Without `.cfi_*` metadata in raw GAS `.S` files, GDB backtraces stop dead inside custom assembly frames!",
            "explanation": "`.cfi_*` directives annotate stack-pointer offsets zero runtime cycles unless an unwind actually walks the frame."
          }
        ],
        "exercise": {
          "title": "C++ Exceptions (.eh_frame), CFI Directives & Zero-Cost Unwinding Practice",
          "question": "Name the ELF unwind table section read by GDB and C++ exceptions (`.eh_frame`).",
          "requirements": [
            "Remember calling C++ throwing functions through hand-written assembly without `.cfi_*` unwind metadata causes `std::terminate()` abort crashes during exception unwinding!"
          ],
          "starterCode": "; ELF section storing DWARF unwind metadata\n",
          "hint": "`.eh_frame` stores Call Frame Information.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": ".eh_frame"
            }
          ],
          "solutionCode": "; .eh_frame stores DWARF unwind info",
          "solutionExplanation": "`.eh_frame` stores Call Frame Information. Produces exact output `.eh_frame`."
        },
        "mcqs": [
          {
            "q": "What does \"zero-cost\" mean for modern table-driven `.eh_frame` exception handling?",
            "opts": [
              "No memory used anywhere",
              "Zero runtime instructions executed on the normal non-throwing happy path (unwind work pays ONLY if an exception is actually thrown!)",
              "Throwing is 1 cycle",
              "Skips destructors"
            ],
            "ans": 1,
            "exp": "Metadata lives cold in `.eh_frame`."
          },
          {
            "q": "What happens if hand-written assembly omits `.cfi_*` metadata (and frame pointers) and a debugger takes a backtrace mid-function?",
            "opts": [
              "Works anyway",
              "GDB/unwinder fails to find caller stack frame offset cleanly (`??` truncated backtrace)",
              "Faster code",
              "Crashes CPU"
            ],
            "ans": 1,
            "exp": "`.cfi_*` directives describe CFA offsets across instructions."
          },
          {
            "q": "In GAS `.S` assembly, which pair encloses unwind metadata cleanly for one function?",
            "opts": [
              "`.begin` / `.end`",
              "`.cfi_startproc` and `.cfi_endproc`",
              "`push` / `pop`",
              "`section`"
            ],
            "ans": 1,
            "exp": "GAS synthesizes `.eh_frame` FDEs between `.cfi_startproc` and `.cfi_endproc`."
          },
          {
            "q": "Right after `push rbx` upon function entry, what does CFA offset from `rsp` change from `8` to?",
            "opts": [
              "0",
              "`16` (8B return address + 8B pushed `rbx`)",
              "32",
              "4"
            ],
            "ans": 1,
            "exp": "`.cfi_adjust_cfa_offset 8` (or `.cfi_def_cfa_offset 16`) tracks push depth."
          },
          {
            "q": "Which flag disables C++ exception unwind tables completely in bare-metal/embedded C++ builds (`-fno-exceptions`)?",
            "opts": [
              "`-O3`",
              "`-fno-exceptions` (plus `-fno-asynchronous-unwind-tables` to shrink `.eh_frame`)",
              "`-Wall`",
              "`-fPIC`"
            ],
            "ans": 1,
            "exp": "Embedded firmware strips `.eh_frame` bytes when exceptions aren't used."
          }
        ]
      },
      {
        "id": "asm-jit-w-xor-x",
        "title": "JIT Code Emission & Dynamic Memory Protection (mmap/W^X)",
        "chapterTitle": "Chapter 3: Compiler Output, Mitigations, ELF/Mach-O & Debugging",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "JIT Code Emission & Dynamic Memory Protection (mmap/W^X)",
          "Assembly core syntax & usage",
          "NEVER leave pages mapped simultaneously Writable AND Executable (`RWX`)—",
          "Avoid: Writing a cross-platform JIT tested on x86-64 (works automatical"
        ],
        "shortSummary": "JIT engines (V8, HotSpot, LuaJIT, QEMU) emit raw x86/ARM64 opcodes dynamically into memory at runtime—because modern kernels strictly enforce **W^X**, a JIT allocates RW pages via `mmap(..., PROT_READ|PROT_WRITE)`, writes machine opcodes cleanly, flips permissions via `mprotect(..., PROT_READ|PROT_EXEC)`, and on **ARM64/Apple Silicon** MUST flush data cache + invalidate instruction cache (`__builtin___clear_cache`) because ARM I-cache is NOT coherent with D-cache!.",
        "whyImportant": "Building safe dynamic JITs, emulators, and FFI libffi trampolines without mystery ARM64/W^X crashes.",
        "realWorldUse": "LuaJIT / V8 Sparkplug / Apple `MAP_JIT` (`pthread_jit_write_protect_np`) on M-series Macs.",
        "explanation": [
          "JIT engines (V8, HotSpot, LuaJIT, QEMU) emit raw x86/ARM64 opcodes dynamically into memory at runtime—because modern kernels strictly enforce **W^X**, a JIT allocates RW pages via `mmap(..., PROT_READ|PROT_WRITE)`, writes machine opcodes cleanly, flips permissions via `mprotect(..., PROT_READ|PROT_EXEC)`, and on **ARM64/Apple Silicon** MUST flush data cache + invalidate instruction cache (`__builtin___clear_cache`) because ARM I-cache is NOT coherent with D-cache!",
          "**In Practice (Assembly)**: Building safe dynamic JITs, emulators, and FFI libffi trampolines without mystery ARM64/W^X crashes."
        ],
        "howItWorks": "NEVER leave pages mapped simultaneously Writable AND Executable (`RWX`)—allocate RW, emit bytes, switch to RX (`W^X`), or use `MAP_JIT` + per-thread `pthread_jit_write_protect_np` on Apple Silicon! Common pitfall to avoid: Writing a cross-platform JIT tested on x86-64 (works automatically due to snooped I-cache!) and porting to ARM64/Android without `__builtin___clear_cache` -> random `SIGILL` crashes!",
        "syntax": "// 1. mmap RW -> write opcodes\n// 2. mprotect RX -> __builtin___clear_cache(buf, end) (CRITICAL on ARM64!)",
        "keyRules": [
          "NEVER leave pages mapped simultaneously Writable AND Executable (`RWX`)—allocate RW, emit bytes, switch to RX (`W^X`), or use `MAP_JIT` + per-thread `pthread_jit_write_protect_np` on Apple Silicon!",
          "ALWAYS call **`__builtin___clear_cache(start, end)`** before calling freshly written JIT instructions on ARM64/RISC-V!",
          "Understand macOS Hardened Runtime forbids plain `RWX` without `com.apple.security.cs.allow-jit` entitlement + `MAP_JIT`."
        ],
        "commonMistakes": [
          "Writing a cross-platform JIT tested on x86-64 (works automatically due to snooped I-cache!) and porting to ARM64/Android without `__builtin___clear_cache` -> random `SIGILL` crashes!",
          "Calling `mprotect(RWX)` under iOS/macOS hardened security policies."
        ],
        "terminology": [
          {
            "term": "JIT Code Emission & Dynamic Memory Protection (mmap/W^X)",
            "definition": "JIT engines (V8, HotSpot, LuaJIT, QEMU) emit raw x86/ARM64 opcodes dynamically into memory at runtime—because modern kernels strictly enforce **W^X**, a JIT allocates RW pages via `mmap(..., PROT_READ|PROT_WRITE)`, writes machine opcodes cleanly, flips permissions via `mprotect(..., PROT_READ|PROT_EXEC)`, and on **ARM64/Apple Silicon** MUST flush data cache + invalidate instruction cache (`__builtin___clear_cache`) because ARM I-cache is NOT coherent with D-cache!."
          }
        ],
        "code": "; Critical CPU difference:\n; x86-64: coherent I-cache/D-cache snoop writes automatically!\n; ARM64: separate non-coherent I-cache! Executing newly written JIT bytes WITHOUT `__builtin___clear_cache` runs stale NOPs/garbage!",
        "expectedOutput": "ARM64 needs __builtin___clear_cache",
        "lineByLine": [
          {
            "line": "; Critical CPU difference:",
            "explanation": "ARM64 requires explicit D-cache clean (`dc cvau`) + I-cache invalidate (`ic ivau`) + `isb` via `__builtin___clear_cache` before branching into dynamically written code."
          }
        ],
        "exercise": {
          "title": "JIT Code Emission & Dynamic Memory Protection (mmap/W^X) Practice",
          "question": "Name the GCC/Clang builtin required on ARM64 after emitting dynamic JIT code before executing it (`__builtin___clear_cache`).",
          "requirements": [
            "NEVER leave pages mapped simultaneously Writable AND Executable (`RWX`)—allocate RW, emit bytes, switch to RX (`W^X`), or use `MAP_JIT` + per-thread `pthread_jit_write_protect_np` on Apple Silicon!"
          ],
          "starterCode": "; Required ARM64 cache-sync intrinsic after writing JIT machine bytes\n",
          "hint": "`__builtin___clear_cache(start, end)`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "__builtin___clear_cache"
            }
          ],
          "solutionCode": "; __builtin___clear_cache",
          "solutionExplanation": "`__builtin___clear_cache(start, end)`. Produces exact output `__builtin___clear_cache`."
        },
        "mcqs": [
          {
            "q": "Why does a JIT emitter written on x86-64 mysteriously execute stale garbage bytes on ARM64/Apple Silicon?",
            "opts": [
              "Endianness",
              "ARM64 Instruction Cache (`I-cache`) is NOT coherent with Data Cache (`D-cache`); you MUST call `__builtin___clear_cache` before jumping to new code!",
              "32-bit registers",
              "Missing syscall"
            ],
            "ans": 1,
            "exp": "x86-64 snoops self-modifying writes transparently; ARM requires explicit I-cache invalidation."
          },
          {
            "q": "What does W^X (\"Write XOR Execute\") policy require from JIT memory pages?",
            "opts": [
              "Only stack",
              "Never allow both Write AND Execute permissions simultaneously; emit into RW, then transition to RX (`mprotect`)",
              "Encrypt bytes",
              "Use `.rodata`"
            ],
            "ans": 1,
            "exp": "Prevents code-injection overwrite attacks on writable JIT pages."
          },
          {
            "q": "How does Apple Silicon macOS handle fast per-thread JIT switching safely under W^X?",
            "opts": [
              "Global RWX heap",
              "Allocate page with `MAP_JIT`, toggle thread-local W vs X fast via `pthread_jit_write_protect_np`!",
              "Disable SIP",
              "Interpreted only"
            ],
            "ans": 1,
            "exp": "Hardware `APR` / `SPRR` switches thread page execution vs write cleanly without syscall `mprotect` overhead."
          },
          {
            "q": "Why cannot you emit machine bytes into a normal `malloc` buffer and cast `((void(*)())buf)()` directly on modern Linux/macOS/Windows?",
            "opts": [
              "Unaligned",
              "`malloc` heap maps non-executable (`NX`), triggering immediate `SIGSEGV`!",
              "Needs C++",
              "Wrong ABI"
            ],
            "ans": 1,
            "exp": "Heap pages omit `PROT_EXEC` by OS default."
          },
          {
            "q": "Which standard POSIX syscall allocates dynamic pages capable of holding JIT code?",
            "opts": [
              "`brk`",
              "`mmap(..., MAP_ANONYMOUS | MAP_PRIVATE, ...)` + `mprotect`",
              "`sbrk`",
              "`calloc`"
            ],
            "ans": 1,
            "exp": "Page-aligned virtual allocations come from `mmap` (`VirtualAlloc` on Windows)."
          }
        ]
      }
    ]
  },
  {
    "id": "asm-m4-projects-interview",
    "title": "Module 4 & 5: Systems Projects & Assembly Interview Prep",
    "description": "Systems & Assembly Engineering Interview Questions, Beginner Project: Minimal Zero-Libc ELF Exit & Write, Intermediate Project: Leaf String Length & Uppercase Kernel, Capstone Project: SIMD Branchless Max-Reduce & Tail Loop.",
    "topics": [
      {
        "id": "asm-interview-prep",
        "title": "Systems & Assembly Engineering Interview Questions",
        "chapterTitle": "Chapter 4: Systems Projects & Assembly Interview Prep",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Systems & Assembly Engineering Interview Questions",
          "Assembly core syntax & usage",
          "Explain cleanly: `call` pushes 8B return addr, decrementing an already 1",
          "Avoid: Saying `mov eax, 1` preserves upper 32 bits of `rax` (false—32-b"
        ],
        "shortSummary": "Low-level engineering interviews test: Intel vs AT&T syntax, `xor eax, eax` upper-32-bit zeroing, SysV vs Win64 ABI (`rdi..r9` vs `rcx..r9` + 32B shadow), 16B stack alignment before `call`, Red Zone `-mno-red-zone`, signed (`jg/jl`) vs unsigned (`ja/jb`), TSO vs ARM64 weak ordering, and `mov` vs `lea`.",
        "whyImportant": "Passing kernel, compiler, embedded, security, and firmware technical screens.",
        "realWorldUse": "Linux/RTOS firmware engineers, compiler teams, and browser JIT roles.",
        "explanation": [
          "Low-level engineering interviews test: Intel vs AT&T syntax, `xor eax, eax` upper-32-bit zeroing, SysV vs Win64 ABI (`rdi..r9` vs `rcx..r9` + 32B shadow), 16B stack alignment before `call`, Red Zone `-mno-red-zone`, signed (`jg/jl`) vs unsigned (`ja/jb`), TSO vs ARM64 weak ordering, and `mov` vs `lea`.",
          "**In Practice (Assembly)**: Passing kernel, compiler, embedded, security, and firmware technical screens."
        ],
        "howItWorks": "Explain cleanly: `call` pushes 8B return addr, decrementing an already 16B-aligned stack -> callee enters at `rsp % 16 == 8`, so odd push aligns back to `% 16 == 0`! Common pitfall to avoid: Saying `mov eax, 1` preserves upper 32 bits of `rax` (false—32-bit writes ALWAYS zero upper 32 bits on x86-64!).",
        "syntax": "lea rax, [rdi + rdi*2]   ; 3x without memory read\nxor eax, eax             ; zeroes full 64-bit rax",
        "keyRules": [
          "Explain cleanly: `call` pushes 8B return addr, decrementing an already 16B-aligned stack -> callee enters at `rsp % 16 == 8`, so odd push aligns back to `% 16 == 0`!",
          "Explain `div`/`idiv` pairing with `rdx:rax` (`xor edx, edx` or `cqo`).",
          "Explain `r10` replacing `rcx` for Linux `syscall` arg 4."
        ],
        "commonMistakes": [
          "Saying `mov eax, 1` preserves upper 32 bits of `rax` (false—32-bit writes ALWAYS zero upper 32 bits on x86-64!).",
          "Confusing `lea` as reading memory."
        ],
        "terminology": [
          {
            "term": "Systems & Assembly Engineering Interview Questions",
            "definition": "Low-level engineering interviews test: Intel vs AT&T syntax, `xor eax, eax` upper-32-bit zeroing, SysV vs Win64 ABI (`rdi..r9` vs `rcx..r9` + 32B shadow), 16B stack alignment before `call`, Red Zone `-mno-red-zone`, signed (`jg/jl`) vs unsigned (`ja/jb`), TSO vs ARM64 weak ordering, and `mov` vs `lea`."
          }
        ],
        "code": "; Key check:\n; Does `mov eax, 1` touch upper 32 bits of `rax`? YES -> clears them to 0!\n; Does `mov al, 1` touch upper 56 bits? NO -> leaves leftover garbage!",
        "expectedOutput": "32-bit clears upper; 8/16-bit preserves",
        "lineByLine": [
          {
            "line": "; Key check:",
            "explanation": "Core architectural distinction on all x86-64 hardware."
          }
        ],
        "exercise": {
          "title": "Systems & Assembly Engineering Interview Questions Practice",
          "question": "Write the 64-bit signed extension instruction preparing `rax` into `rdx:rax` before `idiv` (`cqo`).",
          "requirements": [
            "Explain cleanly: `call` pushes 8B return addr, decrementing an already 16B-aligned stack -> callee enters at `rsp % 16 == 8`, so odd push aligns back to `% 16 == 0`!"
          ],
          "starterCode": "; Sign-extend rax into rdx:rax before idiv\n",
          "hint": "Single opcode: `cqo` (or `cdq` for 32-bit `edx:eax`).",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "cqo"
            }
          ],
          "solutionCode": "cqo",
          "solutionExplanation": "Single opcode: `cqo` (or `cdq` for 32-bit `edx:eax`). Produces exact output `cqo`."
        },
        "mcqs": [
          {
            "q": "Upon entering a normal C function via `call`, what is `rsp % 16` in System V AMD64?",
            "opts": [
              "0",
              "`8` (because caller had `rsp % 16 == 0` and `call` pushed an 8-byte return address!)",
              "4",
              "12"
            ],
            "ans": 1,
            "exp": "One 8-byte `push rbp` (or `sub rsp, 8`) aligns `rsp` back to `0 mod 16`!"
          },
          {
            "q": "Which 2-byte instruction zeroes ALL 64 bits of `rax` cleanly?",
            "opts": [
              "`mov al, 0`",
              "`xor eax, eax`",
              "`mov ax, 0`",
              "`and rax, 0`"
            ],
            "ans": 1,
            "exp": "32-bit write zero-extends automatically."
          },
          {
            "q": "What prepares `rdx:rax` for *signed* 64-bit `idiv rcx` when `rax = -10`?",
            "opts": [
              "`xor edx, edx` (WRONGLY makes it huge positive!)",
              "`cqo` (copies sign bit of `rax` across every bit of `rdx`)",
              "`lea`",
              "`neg`"
            ],
            "ans": 1,
            "exp": "Signed division requires sign extension via `cqo`."
          },
          {
            "q": "Which instruction reads NO memory at all?",
            "opts": [
              "`mov rax, [rbx]`",
              "`lea rax, [rbx + 16]`",
              "`add rax, [rbx]`",
              "`pop rax`"
            ],
            "ans": 1,
            "exp": "`lea` computes effective address purely."
          },
          {
            "q": "Why do embedded/ARM64 kernels save `x30` (`lr`) explicitly in non-leaf functions?",
            "opts": [
              "Red zone",
              "`bl` overwrites `lr` in-place rather than pushing onto the stack",
              "Alignment",
              "Taints flags"
            ],
            "ans": 1,
            "exp": "Calling any nested subroutine clobbers `x30` unless saved first."
          }
        ]
      },
      {
        "id": "asm-project-beginner",
        "title": "Beginner Project: Minimal Zero-Libc ELF Exit & Write",
        "chapterTitle": "Chapter 4: Systems Projects & Assembly Interview Prep",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Beginner Project: Minimal Zero-Libc ELF Exit & Write",
          "Assembly core syntax & usage",
          "Use `_start` as linker entrypoint when linking raw with `ld` (no `libc`)",
          "Avoid: Writing `ret` at the end of `_start` (kernel jumped straight to "
        ],
        "shortSummary": "Write a standalone Linux x86-64 NASM program containing zero C runtime (`crt0` / libc): store `\"Hello\\n\"` cleanly in `.rodata` with `len equ $ - msg`, invoke `sys_write` (`rax=1`) with RIP-relative `[rel msg]`, and terminate cleanly with `sys_exit` (`rax=60`).",
        "whyImportant": "Understanding the exact bare OS userland entry point (`_start`) underneath `main()`.",
        "realWorldUse": "Minimal scratch containers (~1KB static ELF binary!) and custom loaders.",
        "explanation": [
          "Write a standalone Linux x86-64 NASM program containing zero C runtime (`crt0` / libc): store `\"Hello\\n\"` cleanly in `.rodata` with `len equ $ - msg`, invoke `sys_write` (`rax=1`) with RIP-relative `[rel msg]`, and terminate cleanly with `sys_exit` (`rax=60`).",
          "**In Practice (Assembly)**: Understanding the exact bare OS userland entry point (`_start`) underneath `main()`."
        ],
        "howItWorks": "Use `_start` as linker entrypoint when linking raw with `ld` (no `libc`), NOT `main`. Common pitfall to avoid: Writing `ret` at the end of `_start` (kernel jumped straight to `_start`; stack top holds `argc`, NOT a return address -> immediate SIGSEGV!).",
        "syntax": "global _start\n_start:\n    mov rax, 1\n    syscall",
        "keyRules": [
          "Use `_start` as linker entrypoint when linking raw with `ld` (no `libc`), NOT `main`.",
          "Always finish `_start` with `sys_exit` (`rax=60`)—there is NO caller to `ret` back to!",
          "Include `.note.GNU-stack noexec` cleanly when linking with C objects."
        ],
        "commonMistakes": [
          "Writing `ret` at the end of `_start` (kernel jumped straight to `_start`; stack top holds `argc`, NOT a return address -> immediate SIGSEGV!).",
          "Passing `-` / forgetting `[rel msg]` PIE addressing."
        ],
        "terminology": [
          {
            "term": "Beginner Project: Minimal Zero-Libc ELF Exit & Write",
            "definition": "Write a standalone Linux x86-64 NASM program containing zero C runtime (`crt0` / libc): store `\"Hello\\n\"` cleanly in `.rodata` with `len equ $ - msg`, invoke `sys_write` (`rax=1`) with RIP-relative `[rel msg]`, and terminate cleanly with `sys_exit` (`rax=60`)."
          }
        ],
        "code": "default rel\nsection .rodata\n    msg db \"Hello\", 10\n    len equ $ - msg\nsection .text\nglobal _start\n_start:\n    mov rax, 1\n    mov rdi, 1\n    lea rsi, [rel msg]\n    mov rdx, len\n    syscall\n    mov rax, 60\n    xor edi, edi\n    syscall",
        "expectedOutput": "Hello",
        "lineByLine": [
          {
            "line": "default rel",
            "explanation": "Enters kernel user-mode entrypoint `_start` directly (`main` requires libc CRT!)."
          },
          {
            "line": "section .rodata",
            "explanation": "Writes `\"Hello\\n\"` via FD `1` (`stdout`), then exits cleanly with code `0`."
          }
        ],
        "exercise": {
          "title": "Beginner Project: Minimal Zero-Libc ELF Exit & Write Practice",
          "question": "Print `Hello` or list `global _start` entrypoint used in standalone NASM ELF (`_start`).",
          "requirements": [
            "Use `_start` as linker entrypoint when linking raw with `ld` (no `libc`), NOT `main`."
          ],
          "starterCode": "; Standalone Linux linker entrypoint name\n",
          "hint": "Standalone OS programs begin at `_start`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "_start"
            }
          ],
          "solutionCode": "; global _start",
          "solutionExplanation": "Standalone OS programs begin at `_start`. Produces exact output `_start`."
        },
        "mcqs": [
          {
            "q": "Why does executing `ret` at the end of raw `_start` crash with SIGSEGV?",
            "opts": [
              "Red zone",
              "Kernel pushed `argc`/`argv` onto the initial stack—there is NO caller return address (`ret` jumps to `argc` value 1!)",
              "Stack unaligned",
              "Writable .text"
            ],
            "ans": 1,
            "exp": "Raw `_start` must terminate via `sys_exit` (`60`), never `ret`."
          },
          {
            "q": "What computes string length automatically at assembly time in `msg db \"OK\", 10; len equ $ - msg`?",
            "opts": [
              "Linker loop",
              "Assembler subtracts address of `msg` from current location counter `$`",
              "CPU instruction",
              "Kernel"
            ],
            "ans": 1,
            "exp": "Evaluate `len` immediately after `msg`!"
          },
          {
            "q": "What argument order prints `\"msg\"` to stdout (`fd = 1`) via Linux x86-64 `sys_write`?",
            "opts": [
              "`rax=4, rbx=1`",
              "`rax=1, rdi=1, rsi=ptr, rdx=len`",
              "`rax=0, rdi=1`",
              "`rcx=1`"
            ],
            "ans": 1,
            "exp": "Syscall 1 = write, fd 1 = stdout."
          },
          {
            "q": "How small can a standalone zero-libc `nasm` + `ld` ELF binary be compared to static Go/Rust/C?",
            "opts": [
              "5 MB",
              "A few hundred bytes to ~1-4 KB on disk",
              "500 KB",
              "20 MB"
            ],
            "ans": 1,
            "exp": "Zero runtime overhead."
          },
          {
            "q": "If linked *with* C `gcc` instead of raw `ld`, what symbol does C CRT expect instead of `_start`?",
            "opts": [
              "`entry`",
              "`main` (where `ret` cleanly returns exit code in `eax` to CRT!)",
              "`init`",
              "`start64`"
            ],
            "ans": 1,
            "exp": "`gcc` supplies `_start` in `crt1.o` which calls `main` and passes return `eax` to `exit`."
          }
        ]
      },
      {
        "id": "asm-project-intermediate",
        "title": "Intermediate Project: Leaf String Length & Uppercase Kernel",
        "chapterTitle": "Chapter 4: Systems Projects & Assembly Interview Prep",
        "difficulty": "Intermediate",
        "estimatedMinutes": 9,
        "subtopics": [
          "Intermediate Project: Leaf String Length & Uppercase Kernel",
          "Assembly core syntax & usage",
          "Use strictly caller-saved scratch regs (`rax, rcx, rdx, rdi, rsi, r8..r1",
          "Avoid: Writing `add eax, [rdi]` into 32-bit `eax` when sum overflows `4"
        ],
        "shortSummary": "Write an ABI-compliant C-callable leaf function `uint64_t fast_sum_u32(const uint32_t *arr, uint64_t n)` in SysV AMD64 assembly: check empty `n == 0` upfront, accumulate `u32` elements cleanly zero-extended via `mov eax, [rdi + rcx*4]` (`add rax`!), and return `rax` with zero stack frame overhead.",
        "whyImportant": "Writing drop-in native acceleration kernels callable seamlessly from C, Rust, or Python ctypes.",
        "realWorldUse": "Custom CRC32, array reductions, and bitpacking FFI routines.",
        "explanation": [
          "Write an ABI-compliant C-callable leaf function `uint64_t fast_sum_u32(const uint32_t *arr, uint64_t n)` in SysV AMD64 assembly: check empty `n == 0` upfront, accumulate `u32` elements cleanly zero-extended via `mov eax, [rdi + rcx*4]` (`add rax`!), and return `rax` with zero stack frame overhead.",
          "**In Practice (Assembly)**: Writing drop-in native acceleration kernels callable seamlessly from C, Rust, or Python ctypes."
        ],
        "howItWorks": "Use strictly caller-saved scratch regs (`rax, rcx, rdx, rdi, rsi, r8..r11`) inside simple leaf helpers to avoid any `push`/`pop` overhead. Common pitfall to avoid: Writing `add eax, [rdi]` into 32-bit `eax` when sum overflows `4.29B` (`uint64_t` return gets truncated at 32 bits!).",
        "syntax": "fast_sum_u32:\n    xor eax, eax\n    test rsi, rsi\n    jz .done\n.loop:\n    mov edx, [rdi]\n    add rax, rdx\n    add rdi, 4\n    dec rsi\n    jnz .loop\n.done:\n    ret",
        "keyRules": [
          "Use strictly caller-saved scratch regs (`rax, rcx, rdx, rdi, rsi, r8..r11`) inside simple leaf helpers to avoid any `push`/`pop` overhead.",
          "Guard `n == 0` *before* entering `.loop`!",
          "Always zero-extend unsigned 32-bit loads (`mov edx, [rdi]`) cleanly when summing into 64-bit `rax` (`add rax, rdx`)."
        ],
        "commonMistakes": [
          "Writing `add eax, [rdi]` into 32-bit `eax` when sum overflows `4.29B` (`uint64_t` return gets truncated at 32 bits!).",
          "Using `rbx` inside a tiny helper without `push rbx` / `pop rbx`."
        ],
        "terminology": [
          {
            "term": "Intermediate Project: Leaf String Length & Uppercase Kernel",
            "definition": "Write an ABI-compliant C-callable leaf function `uint64_t fast_sum_u32(const uint32_t *arr, uint64_t n)` in SysV AMD64 assembly: check empty `n == 0` upfront, accumulate `u32` elements cleanly zero-extended via `mov eax, [rdi + rcx*4]` (`add rax`!), and return `rax` with zero stack frame overhead."
          }
        ],
        "code": "; C signature: uint64_t sum_u32(const uint32_t *p, uint64_t n)\n; Args: rdi = p, rsi = n, return: rax\n; Only uses caller-saved rax, rdx, rdi, rsi -> ZERO stack pushes needed!",
        "expectedOutput": "zero callee-saved spills",
        "lineByLine": [
          {
            "line": "; C signature: uint64_t sum_u32(const uint32_t *p, uint64_t n)",
            "explanation": "`mov edx, [rdi]` zero-extends the 32-bit element cleanly into 64-bit `rdx`, preventing negative sign extension (`movsxd`) before `add rax, rdx`!"
          }
        ],
        "exercise": {
          "title": "Intermediate Project: Leaf String Length & Uppercase Kernel Practice",
          "question": "Trace `sum_u32([10, 20, 30], 3)` returning `60` in `rax` (`rax=60`).",
          "requirements": [
            "Use strictly caller-saved scratch regs (`rax, rcx, rdx, rdi, rsi, r8..r11`) inside simple leaf helpers to avoid any `push`/`pop` overhead."
          ],
          "starterCode": "; Trace 10 + 20 + 30 in rax\n",
          "hint": "`10 + 20 + 30 = 60` stored cleanly in 64-bit `rax`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rax=60"
            }
          ],
          "solutionCode": "; rax == 60",
          "solutionExplanation": "`10 + 20 + 30 = 60` stored cleanly in 64-bit `rax`. Produces exact output `rax=60`."
        },
        "mcqs": [
          {
            "q": "Why does `mov edx, [rdi]; add rax, rdx` avoid 32-bit overflow when summing huge `uint32_t` arrays?",
            "opts": [
              "Faster load",
              "Zero-extends each 32-bit item to 64 bits in `rdx` then accumulates full 64 bits into `rax`",
              "Signed extend",
              "Uses carry flag"
            ],
            "ans": 1,
            "exp": "Summing directly into `eax` would overflow at `4.29B` and wipe upper bits."
          },
          {
            "q": "Why did `fast_sum_u32` need zero `push`/`pop` instructions?",
            "opts": [
              "No red zone",
              "Leaf function used ONLY caller-saved volatile registers (`rax, rdx, rdi, rsi`) and never called subroutines",
              "Small array",
              "Win64 rule"
            ],
            "ans": 1,
            "exp": "Caller-saved registers need no preservation."
          },
          {
            "q": "If `p` is NULL when `n == 0`, does guarding `test rsi, rsi; jz .done` prevent a NULL dereference?",
            "opts": [
              "No",
              "Yes, checks `n == 0` BEFORE any `[rdi]` memory read!",
              "Needs alignment",
              "Crashes on ret"
            ],
            "ans": 1,
            "exp": "Matches C zero-length range safety."
          },
          {
            "q": "Which instruction in `.loop` handles pointer advancement for `uint32_t`?",
            "opts": [
              "`add rdi, 1`",
              "`add rdi, 4`",
              "`add rdi, 8`",
              "`inc rdi`"
            ],
            "ans": 1,
            "exp": "`sizeof(uint32_t) == 4` bytes."
          },
          {
            "q": "What happens on ARM64 equivalent `sum_u32(const uint32_t *p, size_t n)`?",
            "opts": [
              "Uses `rdi, rsi`",
              "Args arrive in `x0` (`p`) and `x1` (`n`), loading `ldr w2, [x0], #4` post-index!",
              "Uses stack",
              "Needs 32B shadow"
            ],
            "ans": 1,
            "exp": "ARM64 post-index addressing folds pointer increment cleanly into `ldr`!"
          }
        ]
      },
      {
        "id": "asm-project-capstone",
        "title": "Capstone Project: SIMD Branchless Max-Reduce & Tail Loop",
        "chapterTitle": "Chapter 4: Systems Projects & Assembly Interview Prep",
        "difficulty": "Advanced",
        "estimatedMinutes": 11,
        "subtopics": [
          "Capstone Project: SIMD Branchless Max-Reduce & Tail Loop",
          "Assembly core syntax & usage",
          "Always handle `n == 0` guard upfront before reading `arr[0]`!",
          "Avoid: Initializing `max = 0` instead of `arr[0]` or `INT32_MIN`—return"
        ],
        "shortSummary": "Combine aligned/unaligned 128-bit SSE2 vector lanes (`pmaxsd` / `movdqu`), horizontal lane fold (`pshufd` + `pmaxsd`), scalar tail cleanup loop, SysV ABI calling hygiene, and C test driver verification to compute max of an `int32_t` array 4x faster than scalar C loops.",
        "whyImportant": "Bringing together ABI contracts, SIMD vector loops, scalar tail epilogues, and CPU cache efficiency.",
        "realWorldUse": "High-throughput telemetry aggregation and real-time audio peak metering.",
        "explanation": [
          "Combine aligned/unaligned 128-bit SSE2 vector lanes (`pmaxsd` / `movdqu`), horizontal lane fold (`pshufd` + `pmaxsd`), scalar tail cleanup loop, SysV ABI calling hygiene, and C test driver verification to compute max of an `int32_t` array 4x faster than scalar C loops.",
          "**In Practice (Assembly)**: Bringing together ABI contracts, SIMD vector loops, scalar tail epilogues, and CPU cache efficiency."
        ],
        "howItWorks": "Always handle `n == 0` guard upfront before reading `arr[0]`! Common pitfall to avoid: Initializing `max = 0` instead of `arr[0]` or `INT32_MIN`—returns wrong `0` on all-negative arrays `[-9, -3]`!",
        "syntax": "movdqu xmm1, [rdi]\npmaxsd xmm0, xmm1   ; 4 parallel signed max lanes",
        "keyRules": [
          "Always handle `n == 0` guard upfront before reading `arr[0]`!",
          "Initialize vector accumulator cleanly with element `0` (NOT `0`, which fails if *every* input in the array is negative like `[-50, -10]`!).",
          "Always follow a SIMD loop with a scalar remainder tail loop (`while (n > 0)`) checking final `n % 4` elements!"
        ],
        "commonMistakes": [
          "Initializing `max = 0` instead of `arr[0]` or `INT32_MIN`—returns wrong `0` on all-negative arrays `[-9, -3]`!",
          "Reading 16 bytes unconditionally when `n == 5`—reads past allocated page and triggers occasional `SIGSEGV`!"
        ],
        "terminology": [
          {
            "term": "Capstone Project: SIMD Branchless Max-Reduce & Tail Loop",
            "definition": "Combine aligned/unaligned 128-bit SSE2 vector lanes (`pmaxsd` / `movdqu`), horizontal lane fold (`pshufd` + `pmaxsd`), scalar tail cleanup loop, SysV ABI calling hygiene, and C test driver verification to compute max of an `int32_t` array 4x faster than scalar C loops."
          }
        ],
        "code": "; SSE4.1 vectorized int32 max:\n; 1. Seed xmm0 with arr[0] broadcast or min_int\n; 2. Main loop: process 4x int32 (16 bytes) per step with pmaxsd\n; 3. Horizontal fold: pshufd + pmaxsd twice -> eax\n; 4. Scalar tail handles final 0..3 elements cleanly!",
        "expectedOutput": "4 lanes + horizontal fold + tail loop",
        "lineByLine": [
          {
            "line": "; SSE4.1 vectorized int32 max:",
            "explanation": "`movdqu` loads 4 `int32_t` elements safely without alignment faults."
          },
          {
            "line": "; 1. Seed xmm0 with arr[0] broadcast or min_int",
            "explanation": "Two shuffle-max steps collapse 4 parallel maximums down to lane 0 (`movd eax, xmm0`)."
          }
        ],
        "exercise": {
          "title": "Capstone Project: SIMD Branchless Max-Reduce & Tail Loop Practice",
          "question": "Trace `max_reduce([-10, -3, -7])` avoiding the zero-init trap (`-3`).",
          "requirements": [
            "Always handle `n == 0` guard upfront before reading `arr[0]`!"
          ],
          "starterCode": "; Peak value of [-10, -3, -7] with INT32_MIN/arr[0] seed\n",
          "hint": "Seeding with `arr[0]` (`-10`) yields `-3`, whereas wrong `0` seed would fail.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "-3"
            }
          ],
          "solutionCode": "; max([-10, -3, -7]) == -3",
          "solutionExplanation": "Seeding with `arr[0]` (`-10`) yields `-3`, whereas wrong `0` seed would fail. Produces exact output `-3`."
        },
        "mcqs": [
          {
            "q": "Why does initializing accumulator `xmm0` to `0` (`pxor xmm0, xmm0`) fail on `max([-8, -2, -5])`?",
            "opts": [
              "No zero in SSE",
              "Every element is `< 0`, so max would falsely stay `0` instead of `-2`! Seed with `INT32_MIN` or `arr[0]`!",
              "Overflow",
              "Unsigned only"
            ],
            "ans": 1,
            "exp": "Additive sum starts at 0; max-reduction starts at `-infinity` or `arr[0]`."
          },
          {
            "q": "Why NEVER read a 16-byte SIMD chunk past `endPtr` even if you ignore unused lanes?",
            "opts": [
              "Slower",
              "Crossing into an unmapped memory guard page past array end triggers `SIGSEGV`!",
              "Modifies flags",
              "Clobbers rax"
            ],
            "ans": 1,
            "exp": "Only read within `[base, base + n*4)` unless proven page-aligned."
          },
          {
            "q": "How many shuffle+max stages collapse 4 packed lanes inside 128-bit `xmm0` into scalar lane 0?",
            "opts": [
              "4",
              "2 (`log2(4)` = 2 steps: fold pairs `(2,3)->(0,1)`, then `1->0`)",
              "1",
              "8"
            ],
            "ans": 1,
            "exp": "Tree fold computes horizontal reduction in `log2(W)` ops."
          },
          {
            "q": "Why load with `movdqu` instead of `movdqa` on arbitrary C `int32_t *` inputs?",
            "opts": [
              "Larger width",
              "`malloc` or array slices may start at 4-byte or 8-byte offsets rather than 16-byte aligned boundaries",
              "Zero extends",
              "Clears flags"
            ],
            "ans": 1,
            "exp": "`movdqa` faults on unaligned addresses."
          },
          {
            "q": "What returns the final 32-bit lane-0 value from `xmm0` into `eax`?",
            "opts": [
              "`mov eax, xmm0`",
              "`movd eax, xmm0`",
              "`lea eax, xmm0`",
              "`pop rax`"
            ],
            "ans": 1,
            "exp": "`movd` transfers scalar 32-bit lane 0 between GPR and XMM."
          }
        ]
      }
    ]
  }
]),
  projects: [
  {
    "id": "asm-proj-1",
    "title": "Zero-Libc ELF Hello & Exit Utility",
    "difficulty": "Beginner",
    "overview": "Assemble a standalone PIE-safe ELF binary calling Linux `sys_write` (`1`) and `sys_exit` (`60`) directly from `_start`.",
    "objectives": [
      "Understanding the exact bare OS userland entry point (`_start`) underneath `main()`.",
      "Validate output deterministically against Assembly engineering invariants."
    ],
    "requiredConcepts": [
      "SysV Syscalls",
      "RIP-Relative PIC",
      ".rodata/.bss"
    ],
    "steps": [
      "Declare `default rel` and `.rodata` string + `len equ $ - msg`.",
      "Invoke `syscall` 1 to stdout (`rdi=1`).",
      "Terminate via `syscall` 60 with `.note.GNU-stack noexec`."
    ],
    "sourceCode": "default rel\nsection .rodata\n    msg db \"Hello\", 10\n    len equ $ - msg\nsection .text\nglobal _start\n_start:\n    mov rax, 1\n    mov rdi, 1\n    lea rsi, [rel msg]\n    mov rdx, len\n    syscall\n    mov rax, 60\n    xor edi, edi\n    syscall",
    "expectedResult": "Hello",
    "explanation": "Write a standalone Linux x86-64 NASM program containing zero C runtime (`crt0` / libc): store `\"Hello\\n\"` cleanly in `.rodata` with `len equ $ - msg`, invoke `sys_write` (`rax=1`) with RIP-relative `[rel msg]`, and terminate cleanly with `sys_exit` (`rax=60`). Built cleanly with SysV Syscalls, RIP-Relative PIC, .rodata/.bss.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in Assembly.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "Assembly"
  },
  {
    "id": "asm-proj-2",
    "title": "ABI-Compliant C Array Kernel (SysV / ARM64)",
    "difficulty": "Intermediate",
    "overview": "Write a leaf C-callable uint32 sum kernel using zero stack pushes, explicit 64-bit zero extension, and unsigned pointer comparison.",
    "objectives": [
      "Writing drop-in native acceleration kernels callable seamlessly from C, Rust, or Python ctypes.",
      "Validate output deterministically against Assembly engineering invariants."
    ],
    "requiredConcepts": [
      "ABI Registers",
      "Pointer Strides",
      "GDB Assembly"
    ],
    "steps": [
      "Guard empty count `rsi == 0` up front.",
      "Accumulate `uint32_t` via `mov edx, [rdi]; add rax, rdx`.",
      "Verify 16B ABI invariants and test from C driver."
    ],
    "sourceCode": "; C signature: uint64_t sum_u32(const uint32_t *p, uint64_t n)\n; Args: rdi = p, rsi = n, return: rax\n; Only uses caller-saved rax, rdx, rdi, rsi -> ZERO stack pushes needed!",
    "expectedResult": "zero callee-saved spills",
    "explanation": "Write an ABI-compliant C-callable leaf function `uint64_t fast_sum_u32(const uint32_t *arr, uint64_t n)` in SysV AMD64 assembly: check empty `n == 0` upfront, accumulate `u32` elements cleanly zero-extended via `mov eax, [rdi + rcx*4]` (`add rax`!), and return `rax` with zero stack frame overhead. Built cleanly with ABI Registers, Pointer Strides, GDB Assembly.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in Assembly.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "Assembly"
  },
  {
    "id": "asm-proj-3",
    "title": "SSE Vector Max-Reducer with Tail Cleanup",
    "difficulty": "Advanced",
    "overview": "Compute 4-wide `pmaxsd` SIMD max reduction seeded at `arr[0]` with `pshufd` horizontal tree fold and scalar remainder tail.",
    "objectives": [
      "Bringing together ABI contracts, SIMD vector loops, scalar tail epilogues, and CPU cache efficiency.",
      "Validate output deterministically against Assembly engineering invariants."
    ],
    "requiredConcepts": [
      "SSE/AVX Lanes",
      "Horizontal Reductions",
      "Memory Safety"
    ],
    "steps": [
      "Seed `xmm0` from `arr[0]` (`pshufd xmm0, xmm0, 0`).",
      "Loop 4 ints per iteration via unaligned `movdqu`.",
      "Fold horizontally and scan remainder `n % 4` cleanly in scalar tail."
    ],
    "sourceCode": "; SSE4.1 vectorized int32 max:\n; 1. Seed xmm0 with arr[0] broadcast or min_int\n; 2. Main loop: process 4x int32 (16 bytes) per step with pmaxsd\n; 3. Horizontal fold: pshufd + pmaxsd twice -> eax\n; 4. Scalar tail handles final 0..3 elements cleanly!",
    "expectedResult": "4 lanes + horizontal fold + tail loop",
    "explanation": "Combine aligned/unaligned 128-bit SSE2 vector lanes (`pmaxsd` / `movdqu`), horizontal lane fold (`pshufd` + `pmaxsd`), scalar tail cleanup loop, SysV ABI calling hygiene, and C test driver verification to compute max of an `int32_t` array 4x faster than scalar C loops. Built cleanly with SSE/AVX Lanes, Horizontal Reductions, Memory Safety.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in Assembly.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "Assembly"
  }
]
};
