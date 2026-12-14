import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

export const batch6ArchCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'arch-m1-data-rep',
      title: 'Module 1: Binary Representation, Endianness & IEEE-754',
      description: 'Understand how hardware represents integers, negative two’s-complement values, endianness byte order, and floating-point precision.',
      topics: [
        {
          id: 'arch-binary-endian',
          title: 'Two’s Complement, Bitmasks & Endianness',
          chapterTitle: 'Signed Integers & Little vs Big Endian',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['Two’s Complement Negation', 'MSB vs LSB Byte Order', 'Network Big Endian', 'Overflow Wrap'],
          shortSummary: 'Decode signed two’s-complement hardware representation, bitmasks, and little-endian vs network big-endian byte layouts.',
          whyImportant: 'Binary file parsers, network wire protocols, and GPU buffers scramble integers cleanly whenever sender/receiver endianness disagrees.',
          realWorldUse: 'Reading big-endian PNG/TCP length headers cleanly inside little-endian x86/ARM DataViews.',
          explanation: [
            'Modern CPUs represent signed negative numbers in **Two’s Complement**: flip every bit and add 1 (`~x + 1`), giving a unique zero and seamless addition hardware.',
            '**Little-Endian** (x86-64, most ARM) stores the least-significant byte at the lowest RAM address (`0x78 0x56 0x34 0x12`), whereas **Big-Endian** network protocols put `0x12` first.'
          ],
          howItWorks: 'Mask bits (`x & mask`), shift words, or pass explicit `littleEndian` booleans (`view.getUint32(0, false)`) when decoding binary packets.',
          syntax: 'DataView.getUint32(byteOffset, littleEndian = false); // network order = Big Endian',
          keyRules: [
            'Network wire protocols (`IP`, `TCP`, `DNS`) standardize on Big Endian ("Network Byte Order").',
            'Signed 32-bit two’s complement ranges asymmetrically from `-2^31` to `2^31 - 1`.',
            'Never use JS regular floating `+` expecting 64-bit integer precision above `Number.MAX_SAFE_INTEGER` (`2^53 - 1`) — use `BigInt`.'
          ],
          commonMistakes: [
            'Interpreting an `Int32Array` view directly across machines ignoring file endianness.',
            'Neglecting `-(-2^31)` overflow in 32-bit signed arithmetic (`~INT_MIN + 1` wraps back to `INT_MIN`).'
          ],
          terminology: [
            { term: 'Two’s Complement', definition: 'Binary signed representation negating numbers by inverting all bits and adding 1.' },
            { term: 'Little-Endian', definition: 'Byte layout placing the least-significant byte at the lowest memory address.' },
            { term: 'Network Byte Order', definition: 'Big-Endian standard placing the most-significant byte first on wire protocols.' }
          ],
          code: `const buf = new ArrayBuffer(4);
const view = new DataView(buf);
view.setUint32(0, 0x12345678, false); // Big-endian write
console.log('Big:', view.getUint8(0).toString(16), 'Little view:', view.getUint32(0, true).toString(16));`,
          expectedOutput: `Big: 12 Little view: 78563412`,
          lineByLine: [
            { line: 'view.setUint32(0, 0x12345678, false);', explanation: 'Writes MSB `0x12` into byte index `0` in network Big-Endian order.' },
            { line: 'view.getUint32(0, true).toString(16)', explanation: 'Re-reading identical RAM bytes as Little-Endian flips byte order completely.' }
          ],
          exercise: {
            title: '32-bit Endian Byte Swapper',
            question: 'Swap the byte order of unsigned 32-bit integer `0x12345678` into `0x78563412` using bitwise shifts/masks (`>>> 0`).',
            requirements: ['Extract all 4 octets and shift into mirrored positions'],
            starterCode: `function swap32(val) {
  // Return swapped unsigned 32-bit integer
}
console.log('0x' + swap32(0x12345678).toString(16));`,
            hint: 'Combine `((val & 0xff) << 24) | ((val & 0xff00) << 8) | ((val >>> 8) & 0xff00) | ((val >>> 24) & 0xff)`, then `>>> 0`.',
            testCases: [
              { input: '', expectedOutput: '0x78563412' }
            ],
            solutionCode: `function swap32(val) {
  return (((val & 0xff) << 24) | ((val & 0xff00) << 8) | ((val >>> 8) & 0xff00) | ((val >>> 24) & 0xff)) >>> 0;
}
console.log('0x' + swap32(0x12345678).toString(16));`,
            solutionExplanation: 'Mirrors hardware `BSWAP` instruction converting between x86 memory and network byte order.'
          },
          mcqs: [
            { q: 'On a Big-Endian system storing 32-bit `0x12345678` at address `0x100`, which byte sits at `0x100`?', opts: ['`0x78`', '`0x12`', '`0x56`', '`0x34`'], ans: 1, exp: 'Big-Endian places the most-significant byte at the lowest address.' },
            { q: 'What is the 8-bit two’s complement representation of `-1`?', opts: ['`10000001`', '`11111111`', '`00000001`', '`11111110`'], ans: 1, exp: 'Invert `00000001` -> `11111110`, add `1` -> `11111111` (`0xFF`).' },
            { q: 'Why does network hardware mandate Big-Endian in TCP/IP headers?', opts: ['Uses fewer bits', 'Provides one canonical wire byte format regardless of sender/receiver CPU endianness', 'Required by CSS', 'Speeds up floats'], ans: 1, exp: 'Canonical order prevents x86, ARM, and older MIPS systems from misreading port numbers.' },
            { q: 'Why are two’s complement addition circuits simpler than sign-magnitude?', opts: ['Zero has two encodings', 'Same binary adder hardware handles both positive and negative numbers seamlessly', 'No overflow bits', 'Uses ternary logic'], ans: 1, exp: 'Requires no separate sign-checking subtraction circuit.' },
            { q: 'Maximum safe exact integer stored inside IEEE-754 double-precision JS `Number`:', opts: ['`2^31 - 1`', '`2^53 - 1`', '`2^64 - 1`', 'Infinity'], ans: 1, exp: 'Double precision provides 53 mantissa bits of exact integer accuracy.' }
          ]
        },
        {
          id: 'arch-ieee754-floats',
          title: 'IEEE-754 Floating Point, Precision Loss & Epsilon',
          chapterTitle: 'IEEE-754 Sign, Exponent, Mantissa',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Binary Fraction Rounding', 'Why 0.1 + 0.2 != 0.3', 'NaN / Infinity Bit Patterns', 'Integer Cents for Money'],
          shortSummary: 'Understand why binary floating-point numbers cannot represent decimal `0.1` cleanly and how hardware encodes NaN, subnormals, and precision.',
          whyImportant: 'Comparing `0.1 + 0.2 === 0.3` or summing shopping carts in float64 silently drops/gains pennies in billing systems.',
          realWorldUse: 'Storing financial amounts in integer minor units (`cents`) and guarding physics comparisons with relative epsilon tolerances.',
          explanation: [
            'IEEE-754 `float64` packs 1 sign bit, 11 biased exponent bits, and 52 explicit fraction bits (`(-1)^s * 1.mantissa * 2^(exp-1023)`).',
            'Just as `1/3` repeats endlessly in decimal (`0.333...`), `1/10` (`0.1`) repeats infinitely in binary (`0.0001100110011...`), forcing slight rounding error on conversion.'
          ],
          howItWorks: 'Always store exact money as integer cents/`BigInt`, and test floating-point equality within an epsilon (`Math.abs(a - b) < 1e-9`).',
          syntax: '64-bit float = [1-bit Sign] [11-bit Exponent] [52-bit Mantissa]',
          keyRules: [
            'Never compute currency balances or tax invoices with binary floats — use integer cents.',
            'Per IEEE-754, `NaN !== NaN` is always true (`Number.isNaN(x)` checks safely).',
            'Spacing between representable floats grows larger at huge magnitudes (precision degrades above `2^53`).'
          ],
          commonMistakes: [
            'Writing `if (total === 0.3)` after summing `0.1 + 0.2` in billing validation.',
            'Expecting `Math.abs(x) < 1e-12` to save comparisons when `x` is `1e18` (unit in last place exceeds `1e-12`!).'
          ],
          terminology: [
            { term: 'Mantissa (Significand)', definition: 'Precision digits encoded after the implicit leading `1.` in normalized IEEE-754 binary floats.' },
            { term: 'Catastrophic Cancellation', definition: 'Massive relative precision loss when subtracting two nearly equal rounded floating-point values.' },
            { term: 'ULP (Unit in the Last Place)', definition: 'Gap between two adjacent representable floating-point numbers at a given scale.' }
          ],
          code: `const sum = 0.1 + 0.2;
console.log('Strict:', sum === 0.3, 'Epsilon:', Math.abs(sum - 0.3) < 1e-12);
console.log('Cents exact:', (10 + 20) === 30);`,
          expectedOutput: `Strict: false Epsilon: true
Cents exact: true`,
          lineByLine: [
            { line: 'Math.abs(sum - 0.3) < 1e-12', explanation: 'Tolerates tiny 1-ULP binary representation error cleanly.' }
          ],
          exercise: {
            title: 'Float64 Bit Unpacker',
            question: 'Use `DataView` on an `8`-byte buffer storing `float64` `-1.0` to inspect its MSB byte in hex (`bf`).',
            requirements: ['Write float64 Big-Endian and read byte 0'],
            starterCode: `function firstFloatByteHex(val) {
  // Return 2-char lowercase hex of byte 0 in Big-Endian IEEE-754 float64
}
console.log(firstFloatByteHex(-1.0));`,
            hint: 'Call `view.setFloat64(0, val, false)` then `view.getUint8(0).toString(16).padStart(2, "0")`.',
            testCases: [
              { input: '', expectedOutput: 'bf' }
            ],
            solutionCode: `function firstFloatByteHex(val) {
  const v = new DataView(new ArrayBuffer(8));
  v.setFloat64(0, val, false);
  return v.getUint8(0).toString(16).padStart(2, '0');
}
console.log(firstFloatByteHex(-1.0));`,
            solutionExplanation: 'Sign bit `1` + biased exponent `01111111111` (1023) gives `1011 1111` = `0xbf`.'
          },
          mcqs: [
            { q: 'Why does `0.1 + 0.2 === 0.3` evaluate `false` in IEEE-754 languages?', opts: ['JS math bug', '`0.1` and `0.2` are infinite repeating binary fractions that round slightly upon storage', 'Strings auto-concat', 'Overflow above 32 bits'], ans: 1, exp: 'Base-2 floats cannot encode base-10 fifths cleanly without rounding.' },
            { q: 'How does IEEE-754 specify `NaN === NaN`?', opts: ['`true`', '`false`', 'Throws TypeError', 'Depends on OS'], ans: 1, exp: 'Use `Number.isNaN()` instead of equality checks.' },
            { q: 'Safest way to store monetary amounts in databases and backends:', opts: ['Binary float32', 'Integer minor units (`cents`) + currency code', 'Approximate scientific strings', 'Unsigned bytes'], ans: 1, exp: 'Exact integers never lose rounding pennies.' },
            { q: 'As floating-point numbers grow larger (`> 2^53`), precision degrades because:', opts: ['CPU throttles clock', 'Exponent bits force larger ULP gaps between consecutive representable integers', 'RAM compresses bits', 'Cache resets'], ans: 1, exp: 'Fixed 52 mantissa bits spread farther apart at high exponents.' },
            { q: 'How many total bits form an IEEE-754 single-precision (`float32`) value?', opts: ['16', '32', '64', '128'], ans: 1, exp: '1 sign + 8 exponent + 23 mantissa = 32 bits.' }
          ]
        },
        {
          id: 'arch-boolean-alu-adders',
          title: 'Boolean Gates, Multiplexers & ALU Arithmetic Circuits',
          chapterTitle: 'Logic Gates, Adders & ALU Design',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Half vs Full Adder', 'Ripple Carry Delay', 'Carry-Lookahead', 'ALU Flags (Z, N, C, V)'],
          shortSummary: 'See how NAND/XOR gates combine into full adders, multiplexers, and Arithmetic Logic Units setting Zero and Overflow CPU status flags.',
          whyImportant: 'Knowing Carry vs Overflow flags clarifies unsigned comparisons, branch instructions, and why wider word additions take careful pipeline design.',
          realWorldUse: 'Understanding hardware overflow conditions (`V` vs `C`) exploited in low-level systems and compiler optimization.',
          explanation: [
            'Every digital processor arithmetic unit composes simple Boolean logic: a **Half Adder** produces `Sum = A ^ B` and `Carry = A & B`, while a **Full Adder** incorporates incoming carry `Cin`.',
            'ALU instructions update compact status flags in the processor status register: **Z** (Zero result), **N** (Negative MSB), **C** (Unsigned Carry), and **V** (Signed Overflow).'
          ],
          howItWorks: 'Adders ripple or precompute carry bits via Carry-Lookahead logic so 64-bit integer additions finish within a single clock cycle.',
          syntax: 'HalfAdder: Sum = A ^ B, Carry = A & B\nSigned Overflow (V): Adding two positives yields negative, or two negatives yields positive.',
          keyRules: [
            'Unsigned overflow sets Carry (`C`), while signed two’s-complement overflow sets Overflow (`V`).',
            'Carry-Lookahead precomputes Propagate/Generate signals to slash propagation delay compared to linear ripple adders.',
            'NAND or NOR gates are functionally complete — any Boolean circuit can be built exclusively from them.'
          ],
          commonMistakes: [
            'Confusing unsigned Carry (`C`) with signed Overflow (`V`) during branch checks (`JA` vs `JG`).',
            'Assuming hardware subtraction builds an entire distinct subtractor chip instead of adding `A + (~B + 1)` cleanly.'
          ],
          terminology: [
            { term: 'Full Adder', definition: 'Combinational circuit adding `A`, `B`, and `CarryIn` to output `Sum` and `CarryOut`.' },
            { term: 'Multiplexer (MUX)', definition: 'Selector switch routing one of `N` input signals onto an output line from control bits.' },
            { term: 'Signed Overflow (`V`)', definition: 'Flag raised when signed arithmetic exceeds `[-2^(w-1), 2^(w-1)-1]` (e.g., `127 + 1 = -128` in 8-bit).' }
          ],
          code: `function fullAdder(a, b, cin) {
  const sum = a ^ b ^ cin;
  const cout = (a & b) | (cin & (a ^ b));
  return { sum, cout };
}
console.log(JSON.stringify(fullAdder(1, 1, 1)), JSON.stringify(fullAdder(1, 0, 1)));`,
          expectedOutput: `{"sum":1,"cout":1} {"sum":0,"cout":1}`,
          lineByLine: [
            { line: 'const sum = a ^ b ^ cin;', explanation: 'Parity XOR yields `1` when an odd number of inputs equal `1`.' },
            { line: 'const cout = (a & b) | (cin & (a ^ b));', explanation: 'Emits carry whenever two or more of the three input bits are `1`.' }
          ],
          exercise: {
            title: '4-Bit Ripple Adder Simulator',
            question: 'Chain `fullAdder` cleanly over two 4-bit integers `a` and `b` (`0..15`), returning `{ total4Bit, cout }`.',
            requirements: ['Loop bits `0..3` propagating `carry` manually without `+` operator'],
            starterCode: `function add4Bit(a, b) {
  // Use bitwise & | ^ and shifts only (no + operator)
}
console.log(JSON.stringify(add4Bit(9, 10)), JSON.stringify(add4Bit(3, 5)));`,
            hint: 'Extract bit `(a >> i) & 1`, accumulate `(sum << i)`, pass `cout` to next iteration.',
            testCases: [
              { input: '', expectedOutput: '{"total4Bit":3,"cout":1} {"total4Bit":8,"cout":0}' }
            ],
            solutionCode: `function add4Bit(a, b) {
  let out = 0, c = 0;
  for (let i = 0; i < 4; i++) {
    const ba = (a >> i) & 1, bb = (b >> i) & 1;
    out |= (ba ^ bb ^ c) << i;
    c = (ba & bb) | (c & (ba ^ bb));
  }
  return { total4Bit: out, cout: c };
}
console.log(JSON.stringify(add4Bit(9, 10)), JSON.stringify(add4Bit(3, 5)));`,
            solutionExplanation: 'Demonstrates exact hardware bit-slice propagation producing `9+10 = 19` (`3` mod 16 with carry `1`).'
          },
          mcqs: [
            { q: 'Which two gates compose a basic 1-bit Half Adder?', opts: ['OR and NOT', 'XOR (for Sum) and AND (for Carry)', 'XNOR only', 'Latch and Clock'], ans: 1, exp: '`A ^ B` produces sum bit, `A & B` produces carry bit.' },
            { q: 'In 8-bit signed arithmetic (`-128..127`), computing `120 + 20` raises which ALU flag?', opts: ['Zero (`Z`)', 'Signed Overflow (`V`)', 'Parity Error', 'TLB Miss'], ans: 1, exp: 'Two positive signed numbers summed past `+127` wrap negative (`-116`), raising `V`.' },
            { q: 'Why does Carry-Lookahead beat Ripple-Carry on 64-bit CPUs?', opts: ['Uses fewer transistors', 'Eliminates waiting sequentially through 64 chained carry gates', 'Works without clocks', 'Reduces RAM size'], ans: 1, exp: 'Precomputing carry signals drops delay from `O(W)` to `O(log W)`.' },
            { q: 'Which single logic gate can build every other combinational Boolean function?', opts: ['AND only', 'NAND (or NOR)', 'Buffer', 'XOR only'], ans: 1, exp: 'NAND and NOR are both functionally complete.' },
            { q: 'How does an ALU normally execute `A - B` using its existing adder circuit?', opts: ['Separate multiplier chip', 'Inverts `B` bits and sets initial `CarryIn = 1` (`A + ~B + 1`)', 'Divides by 2', 'Shifts right'], ans: 1, exp: 'Two’s complement negation reuses the fast addition pipeline.' }
          ]
        },
        {
          id: 'arch-registers-memory-map',
          title: 'Registers, Stack Frames & Memory Address Alignment',
          chapterTitle: 'Registers, Stack Pointer & Struct Alignment',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Register File vs L1 Speed', 'Stack Growth & Frame Pointer', 'Natural Struct Alignment', 'Struct Padding Bytes'],
          shortSummary: 'Trace registers, call-stack frames, and why reordering fields inside C/Rust structs eliminates wasted alignment padding bytes.',
          whyImportant: 'CPUs read aligned words cleanly in one cycle; misordered struct fields silently bloat cache-hot arrays by 30–50% padding.',
          realWorldUse: 'Ordering struct fields from largest alignment (`u64`) to smallest (`u8`) to cut server heap usage.',
          explanation: [
            'Registers (`RAX`, `RSP`, `X0`) sit directly inside the CPU core with sub-nanosecond single-cycle access — faster than even L1 cache (~4 cycles) and 100x+ faster than DRAM (~200 cycles).',
            'Data types prefer **natural alignment** (`4`-byte int starts at addresses divisible by `4`; `8`-byte pointer at multiples of `8`). Compilers insert invisible padding bytes between fields and at struct tails to satisfy alignment inside contiguous arrays.'
          ],
          howItWorks: 'Sort struct fields descending by alignment size (`8 -> 4 -> 2 -> 1`) so natural offsets align without extra padding gaps.',
          syntax: 'struct Bad  { u8 a; u64 b; u8 c; } // 24 bytes (14 wasted!)\nstruct Good { u64 b; u8 a; u8 c; } // 16 bytes',
          keyRules: [
            'Total struct size rounds up to a multiple of its largest member alignment so every array element stays aligned.',
            'Hardware call stacks typically grow downward toward lower memory addresses as functions push frames.',
            'Spilling occurs when a function needs more live locals than available architectural registers.'
          ],
          commonMistakes: [
            'Packing hot entity structs `[bool, double, bool]` wasting 14 bytes of padding per element.',
            'Overriding struct alignment with `__attribute__((packed))` across unaligned pointers on strict RISC cores causing bus faults or double loads.'
          ],
          terminology: [
            { term: 'Struct Padding', definition: 'Unused compiler-inserted bytes aligning subsequent fields or struct array boundaries.' },
            { term: 'Register Spill', definition: 'Temporarily saving excess live local variables onto the stack when hardware registers fill up.' },
            { term: 'Natural Alignment', definition: 'Placing a `K`-byte scalar at a memory address divisible by `K`.' }
          ],
          code: `function calcStructLayout(fields) {
  let offset = 0, maxAlign = 1;
  for (const size of fields) {
    maxAlign = Math.max(maxAlign, size);
    while (offset % size !== 0) offset++;
    offset += size;
  }
  while (offset % maxAlign !== 0) offset++;
  return offset;
}
console.log('Bad [1,8,1]:', calcStructLayout([1, 8, 1]), 'Good [8,1,1]:', calcStructLayout([8, 1, 1]));`,
          expectedOutput: `Bad [1,8,1]: 24 Good [8,1,1]: 16`,
          lineByLine: [
            { line: 'while (offset % size !== 0) offset++;', explanation: 'Inserts compiler padding bytes until current offset aligns to field size.' },
            { line: 'while (offset % maxAlign !== 0) offset++;', explanation: 'Pads struct tail so array element `[1]` also aligns cleanly.' }
          ],
          exercise: {
            title: 'Optimal Field Packing Sorter',
            question: 'Sort `fields` `[1, 4, 8, 1, 2]` descending and return its minimized `calcStructLayout` byte size (`16`).',
            requirements: ['Sort sizes descending before computing aligned size'],
            starterCode: `function minPackedSize(fields) {
  // Compute minimal aligned struct size
}
console.log(minPackedSize([1, 4, 8, 1, 2]));`,
            hint: 'Sort `[...fields].sort((a, b) => b - a)` then compute aligned offset and tail padding.',
            testCases: [
              { input: '', expectedOutput: '16' }
            ],
            solutionCode: `function minPackedSize(fields) {
  const sorted = [...fields].sort((a, b) => b - a);
  let off = 0, maxA = 1;
  for (const s of sorted) {
    maxA = Math.max(maxA, s);
    while (off % s !== 0) off++;
    off += s;
  }
  while (off % maxA !== 0) off++;
  return off;
}
console.log(minPackedSize([1, 4, 8, 1, 2]));`,
            solutionExplanation: '`8 + 4 + 2 + 1 + 1 = 16` fits into two aligned 8-byte words with zero wasted bytes.'
          },
          mcqs: [
            { q: 'Why does reordering `struct { uint8 a; uint64 b; uint8 c; }` to `{ uint64 b; uint8 a; uint8 c; }` shrink its size from 24 to 16 bytes?', opts: ['Removes fields', 'Eliminates 7 bytes of pre-`b` alignment padding', 'Compresses integers', 'Changes stack direction'], ans: 1, exp: 'Grouping smaller fields together fills natural trailing boundaries.' },
            { q: 'Why must struct total size round up to a multiple of its largest field alignment?', opts: ['OS rule', 'So subsequent elements inside a contiguous `arr[i]` stay aligned', 'Speeds DNS', 'Avoids stack frames'], ans: 1, exp: 'Element `[1]` immediately follows element `[0]` in arrays.' },
            { q: 'Approximate CPU latency of accessing a hardware register vs main DRAM RAM:', opts: ['Identical', 'Sub-nanosecond (~0.3ns) vs ~60–100ns (~200x faster)', 'Registers are slower', '1 millisecond'], ans: 1, exp: 'On-core SRAM flip-flops run orders of magnitude faster than DRAM.' },
            { q: 'What happens during a "register spill"?', opts: ['Heap leaks', 'Compiler temporarily stores excess variables onto stack RAM when live values outnumber registers', 'Disk drops sectors', 'Cache invalidates'], ans: 1, exp: 'Memory access slows hot loops whenever heavy spilling hits.' },
            { q: 'What trade-off happens if you force `__attribute__((packed))` on every struct?', opts: ['No effect', 'CPU may suffer split cache-line cycles or hardware bus faults on unaligned reads', 'Doubles RAM usage', 'Breaks UTF-8'], ans: 1, exp: 'Reserve `packed` strictly for wire/disk serialization structs, never hot RAM arrays.' }
          ]
        },
        {
          id: 'arch-isa-risc-cisc',
          title: 'Instruction Sets: RISC vs CISC, SIMD & ABI Conventions',
          chapterTitle: 'RISC vs CISC, Vector SIMD & Calling Conventions',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['ARM RISC vs x86-64 CISC', 'Load-Store Architecture', 'SIMD AVX2 / NEON Vector Lanes', 'Caller vs Callee Saved Registers'],
          shortSummary: 'Compare RISC load-store simplicity (ARM) against CISC variable instructions (x86), plus how SIMD vector lanes multiply multimedia/ML throughput.',
          whyImportant: 'Writing cache-friendly tight loops enables compiler auto-vectorization (`SIMD`), accelerating data pipelines 4–16x per core without adding threads.',
          realWorldUse: 'Vectorized image filtering or JSON scanning (`simdjson`) inspecting 32 bytes per single CPU instruction.',
          explanation: [
            'Modern x86-64 (**CISC**) decodes variable-length legacy instructions into RISC-like internal micro-ops (`uOps`), while ARM64/RISC-V (**RISC**) executes fixed-width 32-bit instructions using strict load-store memory access.',
            '**SIMD** (Single Instruction Multiple Data — AVX2, ARM NEON) operates on 4, 8, or 16 numbers simultaneously inside wide 128/256/512-bit vector registers.'
          ],
          howItWorks: 'Compilers apply ABI calling conventions passing early args in registers (`RDI, RSI`) and vectorizing tight branch-free array loops into wide `VPADD` / `FADD` instructions.',
          syntax: '// Scalar loop -> SIMD vector lane x8:\n// add 8 int32s in 1 instruction using 256-bit AVX2 register',
          keyRules: [
            'Predictable stride-1 loops without data-dependent branches auto-vectorize into SIMD effortlessly.',
            'ABIs split registers into **caller-saved** (volatile across calls) and **callee-saved** (callee must restore before returning).',
            'Even CISC CPUs execute fixed micro-ops inside out-of-order backends today.'
          ],
          commonMistakes: [
            'Adding unpredictable pointer chasing inside inner loops — killing both cache prefetch and SIMD vectorization.',
            'Writing inline assembly touching callee-saved registers without saving/restoring them.'
          ],
          terminology: [
            { term: 'SIMD', definition: 'Data-parallel execution applying one instruction simultaneously across wide lanes of packed numbers.' },
            { term: 'Load-Store Architecture', definition: 'RISC constraint restricting RAM access solely to `LOAD`/`STORE` instructions while arithmetic operates strictly on registers.' },
            { term: 'ABI Calling Convention', definition: 'Platform rules specifying parameter registers, return slots, stack alignment, and register preservation.' }
          ],
          code: `function simdAdd4(laneA, laneB) {
  return laneA.map((v, i) => v + laneB[i]);
}
console.log(JSON.stringify(simdAdd4([10, 20, 30, 40], [1, 2, 3, 4])));`,
          expectedOutput: `[11,22,33,44]`,
          lineByLine: [
            { line: 'laneA.map((v, i) => v + laneB[i])', explanation: 'Models single-instruction addition firing simultaneously across all 4 vector lanes.' }
          ],
          exercise: {
            title: 'Instruction Cycle Speedup Simulator',
            question: 'Compute total cycles for `N = 1024` additions scalar (`1` per cycle) vs `8`-lane SIMD (`8` per cycle) returning `"scalar:1024 simd:128"`.',
            requirements: ['Divide N cleanly by lane width'],
            starterCode: `function compareSimd(n, lanes) {
  // Return "scalar:<n> simd:<cycles>"
}
console.log(compareSimd(1024, 8));`,
            hint: 'Return `scalar:${n} simd:${Math.ceil(n / lanes)}`.',
            testCases: [
              { input: '', expectedOutput: 'scalar:1024 simd:128' }
            ],
            solutionCode: `function compareSimd(n, lanes) {
  return \`scalar:\${n} simd:\${Math.ceil(n / lanes)}\`;
}
console.log(compareSimd(1024, 8));`,
            solutionExplanation: 'Vector lanes shrink iteration counts proportionally to register width.'
          },
          mcqs: [
            { q: 'Core trait of Load-Store (RISC) architectures like ARM64 and RISC-V:', opts: ['Arithmetic adds numbers straight in DRAM without registers', 'Only explicit Load/Store instructions touch memory; ALU ops execute strictly between registers', 'Variable instruction lengths from 1 to 15 bytes', 'Zero pipeline stages'], ans: 1, exp: 'Fixed-width instructions and register-only math simplify decoding and pipelining.' },
            { q: 'How does SIMD accelerate pixel filters or matrix math?', opts: ['Increases clock frequency 8x', 'Applies one instruction simultaneously across 4–16 packed values inside wide vector registers', 'Bypasses RAM entirely', 'Uses more threads'], ans: 1, exp: 'Data-level parallelism cuts instruction dispatch counts dramatically.' },
            { q: 'Which loop breaks compiler SIMD auto-vectorization immediately?', opts: ['Sequential `arr[i] += 1`', 'Early `break` conditions or pointer-chasing linked lists inside the loop body', 'Fixed-size float array dot product', 'Constant step offsets'], ans: 1, exp: 'Unpredictable linked pointers and early exits block contiguous vector lane loads.' },
            { q: 'Inside an x86-64 System V ABI function, what must happen to callee-saved registers (`RBX`, `RBP`, `R12..R15`) if overwritten?', opts: ['Cleared to zero', 'Pushed before use and restored cleanly before `RET`', 'Sent over HTTP', 'Left dirty'], ans: 1, exp: 'Callers assume callee-saved values stay untouched across function calls.' },
            { q: 'How do modern x86 CPUs reconcile complex legacy instructions with high-clock pipelines?', opts: ['Run 1 instruction every 20 cycles', 'Frontend decoders crack CISC instructions into RISC-like fixed micro-ops (`uOps`) internally', 'Remove L1 cache', 'Disable interrupts'], ans: 1, exp: 'uOp caching marries backward CISC compatibility with RISC-style out-of-order cores.' }
          ]
        }
      ]
    },
    {
      id: 'arch-m2-memory-hierarchy',
      title: 'Module 2: CPU Caches, Spatial Locality & Memory Consistency',
      description: 'Master L1/L2/L3 cache hierarchy, cache lines, AoS vs SoA locality, TLB translation, and false sharing across cores.',
      topics: [
        {
          id: 'arch-cache-locality',
          title: 'L1/L2/L3 Cache Hierarchy, Cache Lines & Spatial Locality',
          chapterTitle: 'Cache Lines, Stride & AoS vs SoA',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['64-Byte Cache Lines', 'Temporal & Spatial Locality', 'Stride-1 Traversal', 'SoA vs AoS Layout'],
          shortSummary: 'Understand why contiguous sequential array scans outperform linked-list pointer chasing 10–50x due to 64-byte hardware cache-line prefetching.',
          whyImportant: 'Big-O calls both `O(n)` array sum and `O(n)` linked-list traversal linear, yet hardware runs contiguous scans dramatically faster.',
          realWorldUse: 'Switching game physics engines and analytics columns from Array-of-Structs (AoS) to Struct-of-Arrays (SoA).',
          explanation: [
            'When code reads 1 byte from RAM, the memory controller never fetches 1 byte — it transfers an entire **64-byte Cache Line** into L1/L2/L3 SRAM caches alongside hardware stream prefetchers predicting `addr + 64`.',
            'Row-major traversal hits sequential bytes sharing one fetched cache line (**spatial locality**), whereas jumping vertically across wide strides or chasing scattered heap pointers triggers costly 200-cycle DRAM cache misses.'
          ],
          howItWorks: 'Keep hot fields tightly packed in contiguous typed arrays (SoA) so every 64-byte line carries useful values instead of cold metadata.',
          syntax: '// AoS (cold fields share line): [{ id, hugeName, score }, ...]\n// SoA (hot line packed):       { scores: Float64Array(N) }',
          keyRules: [
            'One typical x86/ARM cache line holds `64 bytes` (`8` doubles or `16` int32s).',
            'Column-major matrix scans inside row-major languages (`JS`/`C`/`Rust`) cause cache misses on every step.',
            'Compact Structure-of-Arrays (SoA) maximizes useful bytes loaded per cache line.'
          ],
          commonMistakes: [
            'Iterating `matrix[col][row]` in outer `col` loop when memory is laid out `matrix[row][col]`.',
            'Storing linked lists or fragmented boxed objects inside hot tight numerical loops.'
          ],
          terminology: [
            { term: 'Cache Line', definition: 'Minimum 64-byte transfer unit fetched between main DRAM and CPU SRAM caches.' },
            { term: 'Spatial Locality', definition: 'Tendency to access nearby memory addresses shortly after reading an address, benefiting from prefetched cache lines.' },
            { term: 'Hardware Prefetcher', definition: 'CPU logic detecting sequential stride access and fetching upcoming cache lines ahead of execution.' }
          ],
          code: `function cacheLinesFetched(addresses, lineSize = 64) {
  let hits = 0, misses = 0, loadedTag = -1;
  for (const addr of addresses) {
    const tag = Math.floor(addr / lineSize);
    if (tag === loadedTag) hits++;
    else { misses++; loadedTag = tag; }
  }
  return { hits, misses };
}
console.log('Seq:', JSON.stringify(cacheLinesFetched([0, 8, 16, 24, 64, 72])));
console.log('Strided:', JSON.stringify(cacheLinesFetched([0, 256, 512, 768])));`,
          expectedOutput: `Seq: {"hits":4,"misses":2}
Strided: {"hits":0,"misses":4}`,
          lineByLine: [
            { line: 'const tag = Math.floor(addr / lineSize);', explanation: 'Maps byte addresses onto 64-byte cache-line blocks to count spatial hits vs misses.' }
          ],
          exercise: {
            title: 'Matrix Traversal Miss Estimator',
            question: 'Given `4x4` matrix of 16-byte elements (`64`-byte cache line holds 1 whole row = 4 elements), verify sequential row scan hits vs column stride misses.',
            requirements: ['Simulate address stream `0,16,32...` in row-major order'],
            starterCode: `function countRowMajorMisses(rows, cols, elemBytes = 16, lineBytes = 64) {
  // Return total cache-line loads
}
console.log(countRowMajorMisses(4, 4));`,
            hint: 'Keep `loadedTag = -1`; iterate `r` outer, `c` inner, `addr = (r * cols + c) * elemBytes`.',
            testCases: [
              { input: '', expectedOutput: '4' }
            ],
            solutionCode: `function countRowMajorMisses(rows, cols, elemBytes = 16, lineBytes = 64) {
  let misses = 0, lastTag = -1;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const tag = Math.floor(((r * cols + c) * elemBytes) / lineBytes);
      if (tag !== lastTag) { misses++; lastTag = tag; }
    }
  }
  return misses;
}
console.log(countRowMajorMisses(4, 4));`,
            solutionExplanation: 'Sequential scans need just 4 line loads vs 16 cache misses when striding columns first.'
          },
          mcqs: [
            { q: 'Why is iterating a large `int32[]` array often 10x faster than iterating an identical-length linked list?', opts: ['Linked lists cannot cache integers', 'Sequential arrays leverage 64-byte spatial cache lines and hardware stream prefetchers', 'Linked lists use float64', 'Arrays bypass CPU registers'], ans: 1, exp: 'Pointer chasing scatters nodes across RAM causing cold cache misses per hop.' },
            { q: 'How many `int32` values (4 bytes each) fit inside one standard 64-byte cache line?', opts: ['4', '16', '64', '256'], ans: 1, exp: '`64 / 4 = 16` consecutive 32-bit integers.' },
            { q: 'When does Structure-of-Arrays (`SoA`) outperform Array-of-Structs (`AoS`)?', opts: ['When scanning one hot attribute (`positions`) across millions of items while skipping cold fields', 'When strings need JSON parsing', 'For 2-element lists', 'Inside CSS grids'], ans: 0, exp: 'Packs only active loop data densely into L1/L2 lines.' },
            { q: 'Approximate penalty ratio of a main DRAM miss vs an L1 cache hit:', opts: ['2x', '~100–200x slower', 'Equal speed', 'L1 is slower'], ans: 1, exp: 'L1 hits finish in ~1ns (~4 cycles); DRAM round-trips take ~60–100ns.' },
            { q: 'Which matrix nested loop order maximizes row-major spatial locality?', opts: ['`for col -> for row`', '`for row -> for col`', 'Random indexes', 'Reverse diagonal'], ans: 1, exp: 'Adjacent columns in the same row sit side by side in RAM.' }
          ]
        },
        {
          id: 'arch-cache-associativity',
          title: 'Cache Mapping, Associativity & Conflict Misses (LRU)',
          chapterTitle: 'Set-Associative Caches & Eviction',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['Direct-Mapped vs Set-Associative', 'Tag / Set Index / Offset', 'Conflict vs Capacity Misses', 'Power-of-Two Stride Thrashing'],
          shortSummary: 'Decode physical addresses into Tag, Set Index, and Offset bits, and understand why power-of-two array strides trigger severe conflict misses.',
          whyImportant: 'Traversing matrices spaced exactly at powers of two (`4096`-byte strides) repeatedly hammers the same cache set while leaving 90% of the cache unused.',
          realWorldUse: 'Padding column strides in FFT/image buffers slightly away from huge power-of-two alignments to prevent set thrashing.',
          explanation: [
            'Hardware splits every address into **[Tag | Set Index | Byte Offset]**. Direct-mapped caches map each address to 1 slot (fast lookup, high collision risk); **N-way Set-Associative** caches place `N` slots per set (`4`-way or `8`-way L1) evicting via pseudo-LRU.',
            'Three miss causes (**3 Cs**): **Compulsory** (cold first access), **Capacity** (working set exceeds cache size), and **Conflict** (multiple hot addresses collide onto the exact same Set Index).'
          ],
          howItWorks: 'Mask low `log2(lineSize)` bits for Offset, next `log2(numSets)` bits for Set Index, and match remaining upper bits against slot Tags.',
          syntax: 'Address = [ Tag | Set Index (log2 sets) | Block Offset (log2 64B = 6 bits) ]',
          keyRules: [
            'Byte offset inside a 64-byte cache line uses the lowest 6 bits (`2^6 = 64`).',
            'Power-of-two address strides can align multiple hot arrays onto the exact same cache Set Index (`conflict miss`!).',
            'Fully associative caches eliminate conflict misses completely but are feasible only in tiny structures like TLBs.'
          ],
          commonMistakes: [
            'Allocating 4 separate working arrays at exact 4 KB multiples inside a tight kernel using a 4-way cache.'
          ],
          terminology: [
            { term: 'Set-Associative Cache', definition: 'Cache grouping lines into sets of `N` ways so multiple addresses sharing one index coexist cleanly.' },
            { term: 'Conflict Miss', definition: 'Cache eviction caused by too many active addresses hashing to the same Set Index despite empty slots elsewhere.' },
            { term: 'Working Set', definition: 'Total distinct cache lines actively referenced during a hot phase of computation.' }
          ],
          code: `function decodeCacheAddr(addr, offsetBits = 6, setBits = 6) {
  const offset = addr & ((1 << offsetBits) - 1);
  const setIndex = (addr >>> offsetBits) & ((1 << setBits) - 1);
  const tag = addr >>> (offsetBits + setBits);
  return { tag, setIndex, offset };
}
console.log(JSON.stringify(decodeCacheAddr(4096)));
console.log(JSON.stringify(decodeCacheAddr(8192)));`,
          expectedOutput: `{"tag":1,"setIndex":0,"offset":0}
{"tag":2,"setIndex":0,"offset":0}`,
          lineByLine: [
            { line: 'const setIndex = (addr >>> offsetBits) & ((1 << setBits) - 1);', explanation: 'Notice both `4096` and `8192` collide onto `setIndex: 0` simultaneously!' }
          ],
          exercise: {
            title: '2-Way Set Associative Cache Simulator',
            question: 'Simulate a 2-way associative set using LRU replacement for address tag sequence `[1, 2, 1, 3, 2]` (same set) and report total misses (`4`).',
            requirements: ['Track LRU order inside capacity-2 set'],
            starterCode: `function count2WayMisses(tags) {
  // Return integer miss count
}
console.log(count2WayMisses([1, 2, 1, 3, 2]));`,
            hint: 'Maintain `[mostRecent, older]` array of max size 2; access `1,2,1` -> `[1,2]`, then `3` evicts `2`, making final `2` miss!',
            testCases: [
              { input: '', expectedOutput: '4' }
            ],
            solutionCode: `function count2WayMisses(tags) {
  const ways = [];
  let misses = 0;
  for (const t of tags) {
    const idx = ways.indexOf(t);
    if (idx !== -1) { ways.splice(idx, 1); ways.push(t); }
    else { misses++; if (ways.length === 2) ways.shift(); ways.push(t); }
  }
  return misses;
}
console.log(count2WayMisses([1, 2, 1, 3, 2]));`,
            solutionExplanation: 'Illustrates LRU eviction cleanly when 3 distinct lines map to a 2-way set.'
          },
          mcqs: [
            { q: 'For a 64-byte cache line (`2^6`), how many lowest address bits specify the byte Offset inside the line?', opts: ['4 bits', '6 bits', '12 bits', '32 bits'], ans: 1, exp: '`log2(64) = 6` bits.' },
            { q: 'Which miss category occurs when 3 hot addresses share the same cache Set Index in a 2-way cache even though other sets sit empty?', opts: ['Compulsory miss', 'Conflict miss', 'Page fault', 'TLB hit'], ans: 1, exp: 'Insufficient ways per set cause conflict evictions.' },
            { q: 'Why do image/numerical engines avoid exact 4096-byte row strides in 4-way L1 caches?', opts: ['Breaks RGB', 'All rows map onto the exact same Set Index causing severe conflict thrashing', 'Disables interrupts', 'Uses more RAM'], ans: 1, exp: 'Lower address bits repeat identically across 4 KB strides.' },
            { q: 'What are the "Three Cs" of cache misses?', opts: ['Create, Copy, Clear', 'Compulsory, Capacity, Conflict', 'Core, Clock, Cache', 'Code, Compile, Crash'], ans: 1, exp: 'Cold first-load, total size exceeded, or set collision.' },
            { q: 'Why isn’t a 64 KB L1 data cache built fully associative?', opts: ['Illegal on x86', 'Comparing 1,024 tag comparators concurrently in 4 cycles burns massive area and power', 'Only works for floats', 'No offset bits'], ans: 1, exp: 'Set associativity balances fast lookup circuits against low conflict rates.' }
          ]
        },
        {
          id: 'arch-false-sharing',
          title: 'Multi-Core Cache Coherence (MESI) & False Sharing',
          chapterTitle: 'MESI Protocol & Eliminating False Sharing',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['MESI States (M/E/S/I)', 'Cache Line Bouncing', 'Padding Per-Thread Counters', 'Hardware Coherence Traffic'],
          shortSummary: 'Understand how MESI cache coherence silently stalls multi-core threads writing adjacent variables on the same 64-byte cache line (**False Sharing**).',
          whyImportant: 'Two worker threads incrementing separate counters `counts[0]` and `counts[1]` sitting next to each other can run SLOWER across 8 cores than single-threaded!',
          realWorldUse: 'Padding thread-local counters (`alignas(64)`) in Go/Rust/C++ concurrency benchmarks to restore linear multi-core scaling.',
          explanation: [
            'Each CPU core keeps private L1/L2 caches. Under **MESI** coherence (`Modified, Exclusive, Shared, Invalid`), whenever Core 0 writes any byte inside a 64-byte line, hardware invalidates Core 1’s copy of that entire 64-byte line!',
            'If Core 0 updates `stats[0]` and Core 1 updates adjacent `stats[1]`, neither thread shares logical state, yet the shared physical cache line ping-pongs violently between cores (**False Sharing**).'
          ],
          howItWorks: 'Pad per-thread accumulators to separate 64-byte cache lines or accumulate into stack-local variables first and write the shared slot once at completion.',
          syntax: '// False Sharing:  stats = [thread0Count, thread1Count] (8B apart!)\n// Fixed:          pad to 64-byte stride OR reduce thread-local sums once',
          keyRules: [
            'Cache coherence operates at `64-byte` line granularity, never individual 4-byte variables.',
            'Even read-heavy counters collapse if adjacent bytes in the same cache line get mutated frequently.',
            'Accumulate inside local registers first; flush to shared arrays only once outside tight loops.'
          ],
          commonMistakes: [
            'Scaling an array of `AtomicU64` counters densely side-by-side across 16 cores without cache-line padding.'
          ],
          terminology: [
            { term: 'False Sharing', definition: 'Performance degradation when separate cores modify logically independent variables residing on the exact same physical cache line.' },
            { term: 'MESI Protocol', definition: 'Hardware cache-coherence state machine (`Modified, Exclusive, Shared, Invalid`) guaranteeing consistent memory views across cores.' },
            { term: 'Cache-Line Ping-Pong', definition: 'Repeated cross-core invalidations and bus transfers of a shared modified cache line.' }
          ],
          code: `function detectFalseSharing(offsetA, offsetB, lineSize = 64) {
  return Math.floor(offsetA / lineSize) === Math.floor(offsetB / lineSize) ? 'FALSE_SHARING' : 'ISOLATED';
}
console.log('Adjacent:', detectFalseSharing(0, 8), 'Padded:', detectFalseSharing(0, 64));`,
          expectedOutput: `Adjacent: FALSE_SHARING Padded: ISOLATED`,
          lineByLine: [
            { line: 'Math.floor(offsetA / lineSize) === Math.floor(offsetB / lineSize)', explanation: 'Detects when independent thread slots fall within the same 64-byte coherence unit.' }
          ],
          exercise: {
            title: 'Calculate Safe Thread Counter Stride',
            question: 'Write `safeOffset(threadIdx, elemBytes = 8, lineSize = 64)` returning byte offset placing each thread counter on its own distinct 64-byte cache line.',
            requirements: ['Space counters cleanly across separate 64B blocks'],
            starterCode: `function safeOffset(threadIdx, lineSize = 64) {
  // Return byte offset isolated per thread
}
console.log(safeOffset(0), safeOffset(1), safeOffset(2));`,
            hint: 'Return `threadIdx * lineSize`.',
            testCases: [
              { input: '', expectedOutput: '0 64 128' }
            ],
            solutionCode: `function safeOffset(threadIdx, lineSize = 64) {
  return threadIdx * lineSize;
}
console.log(safeOffset(0), safeOffset(1), safeOffset(2));`,
            solutionExplanation: 'Assigning each worker slot a multiple of 64 bytes isolates L1 writes cleanly.'
          },
          mcqs: [
            { q: 'How can adding 4 worker threads updating `counters[tid]++` run slower than 1 thread?', opts: ['Thread creation cost only', 'False sharing: adjacent counters sit on one 64-byte cache line invalidating each core constantly', 'Stack overflow', 'JSON bloat'], ans: 1, exp: 'MESI coherence bounces the shared cache line between cores on every write.' },
            { q: 'At what unit size does hardware MESI cache coherence operate?', opts: ['1 bit', '1 integer (4 bytes)', 'Whole cache line (typically 64 bytes)', '4 KB page'], ans: 2, exp: 'Modifying any byte invalidates peers’ whole 64-byte line copy.' },
            { q: 'Simplest zero-padding fix for thread-local counter loops:', opts: ['Disable L1 cache', 'Sum into a function-local variable inside the loop and store once into `counters[tid]` at exit', 'Add mutex around loop', 'Use global strings'], ans: 1, exp: 'Local register accumulators eliminate coherence traffic completely.' },
            { q: 'What does state `Invalid (I)` in MESI mean for a core’s local copy?', opts: ['Hardware fault', 'Another core modified that line; this core must re-fetch updated bytes before reading', 'Read-only ROM', 'Line locked in L1'], ans: 1, exp: 'Prevents stale core reads after peer modification.' },
            { q: 'Reading a shared immutable constant across 32 cores stays fast because lines remain in:', opts: ['Invalid (`I`)', 'Shared (`S`) state simultaneously across every core L1 without invalidations', 'Modified (`M`) only', 'Swap disk'], ans: 1, exp: 'Read-only shared lines replicate freely without bus bouncing.' }
          ]
        },
        {
          id: 'arch-virtual-memory-tlb',
          title: 'Virtual Memory Hardware, Page Tables & TLB Shootdowns',
          chapterTitle: 'MMU Address Translation, Pages & TLB',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['4 KB Pages & HugePages', '4-Level Radix Page Walk', 'TLB Caching & Miss Cost', 'Page Faults'],
          shortSummary: 'Trace how the CPU MMU translates virtual addresses into physical frames via multi-level page tables cached inside the hardware TLB.',
          whyImportant: 'Large random-access heaps outgrow TLB entries (~1,500 * 4KB = 6 MB), turning every cache miss into four extra memory hops without HugePages.',
          realWorldUse: 'Enabling `2 MB` Transparent HugePages on PostgreSQL/Redis servers with tens of gigabytes of working memory.',
          explanation: [
            'Programs use contiguous **Virtual Addresses**, mapped in 4 KB pages to scattered physical RAM frames by the kernel’s multi-level Page Table walked by the CPU **MMU**.',
            'Walking a 4-level page table in DRAM on every instruction would kill performance 5x. The **TLB** (Translation Lookaside Buffer) is a tiny super-fast associative cache inside the core remembering recent `Virtual Page -> Physical Frame` mappings.'
          ],
          howItWorks: 'Split `Virtual Address` into `[VPN | Page Offset]` (lowest 12 bits for 4 KB page). Look up VPN in TLB; on miss, hardware page walker traverses CR3 tables.',
          syntax: '4 KB page -> 12 offset bits  (2^12 = 4096 bytes)\n2 MB hugepage -> 21 offset bits',
          keyRules: [
            'Increasing page size from `4 KB` to `2 MB` covers 512x more RAM per TLB entry.',
            'Modifying page protections triggers costly cross-core **TLB shootdowns** via inter-processor interrupts.',
            'Page offsets stay identical between virtual and physical addresses.'
          ],
          commonMistakes: [
            'Assuming `malloc(100 MB)` consumes 100 MB physical DRAM immediately before pages are actually touched (`demand paging`).'
          ],
          terminology: [
            { term: 'TLB (Translation Lookaside Buffer)', definition: 'Small core-local hardware cache storing recent virtual-to-physical page translations.' },
            { term: 'Page Walk', definition: 'Multi-level hardware lookup across RAM page tables triggered on a TLB miss.' },
            { term: 'HugePage (`2 MB`)', definition: 'Larger virtual memory page reducing TLB misses for multi-gigabyte in-memory databases.' }
          ],
          code: `function translateVirtual(vAddr, pageTable, pageSize = 4096) {
  const vpn = Math.floor(vAddr / pageSize);
  const offset = vAddr % pageSize;
  const pfn = pageTable[vpn];
  return pfn === undefined ? 'PAGE_FAULT' : pfn * pageSize + offset;
}
console.log(translateVirtual(4096 + 42, { 0: 7, 1: 12 }), translateVirtual(9000, { 0: 7, 1: 12 }));`,
          expectedOutput: `49194 PAGE_FAULT`,
          lineByLine: [
            { line: 'const offset = vAddr % pageSize;', explanation: 'Page offset stays untouched during virtual-to-physical MMU translation.' },
            { line: 'return pfn === undefined ? "PAGE_FAULT" : ...', explanation: 'Unmapped virtual pages raise a hardware page fault handled by the OS kernel.' }
          ],
          exercise: {
            title: 'TLB Reach Calculator',
            question: 'Compute total KB reachable without TLB misses for `1536` entries of `4` KB vs `2048` KB, returning `"4KB:6144KB 2MB:3145728KB"`.',
            requirements: ['Multiply entries * pageSizeKb'],
            starterCode: `function tlbReach(entries) {
  // Return formatted reach comparison
}
console.log(tlbReach(1536));`,
            hint: 'Return `4KB:${entries * 4}KB 2MB:${entries * 2048}KB`.',
            testCases: [
              { input: '', expectedOutput: '4KB:6144KB 2MB:3145728KB' }
            ],
            solutionCode: `function tlbReach(entries) {
  return \`4KB:\${entries * 4}KB 2MB:\${entries * 2048}KB\`;
}
console.log(tlbReach(1536));`,
            solutionExplanation: 'Standard 4 KB TLB entries cover only ~6 MB of random memory before misses spike.'
          },
          mcqs: [
            { q: 'What component caches recent Virtual Page Number to Physical Frame mappings?', opts: ['ALU', 'TLB (Translation Lookaside Buffer)', 'NIC Buffer', 'DMA Ring'], ans: 1, exp: 'The TLB skips multi-level page table RAM walks on hits.' },
            { q: 'What remains unchanged between a virtual address and its translated physical address for a 4 KB page?', opts: ['Upper VPN bits', 'Lowest 12-bit Page Offset', 'All 64 bits', 'Segment selector'], ans: 1, exp: 'Page offset addresses exact byte position within the 4 KB frame.' },
            { q: 'Why do multi-gigabyte in-memory databases gain performance using 2 MB HugePages?', opts: ['Disk reads faster', 'Each TLB entry maps 512x more memory, slashing page-walk misses', 'Disables memory protection', 'Reduces CPU frequency'], ans: 1, exp: 'Dramatically expands TLB coverage over large heaps.' },
            { q: 'What happens when a process accesses an unmapped virtual page?', opts: ['Returns 0 silently', 'CPU MMU raises a Page Fault trap to the OS kernel', 'Resets registers', 'Flushes L1 cache only'], ans: 1, exp: 'The kernel allocates/loads the page or kills invalid accesses (`SIGSEGV`).' },
            { q: 'How many offset bits address a 4 KB (`4096`-byte) page?', opts: ['8', '12', '16', '24'], ans: 1, exp: '`2^12 = 4096`.' }
          ]
        },
        {
          id: 'arch-memory-ordering-atomics',
          title: 'Memory Models, Reordering & Hardware Atomics (CAS)',
          chapterTitle: 'Weak vs Strong Ordering & Lock-Free CAS',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Store Buffers', 'Load/Store Reordering', 'Acquire-Release Barriers', 'Hardware Compare-And-Swap'],
          shortSummary: 'Understand why CPUs and compilers legally reorder independent reads/writes, and how hardware atomics + barriers keep lock-free flags safe.',
          whyImportant: 'Spinning on a plain unsynchronized boolean `while (!ready) {}` fails mysteriously on ARM servers because Store Buffers delay visibility across cores.',
          realWorldUse: 'Understanding why Rust/C++ Atomics require `Acquire`/`Release` ordering on ARM vs stronger TSO guarantees on x86.',
          explanation: [
            'To hide cache-miss delays, compilers reorder independent loads and CPUs buffer writes inside core-private **Store Buffers**. Single-threaded code never notices, yet a second CPU core may observe writes appearing out of program order!',
            '**Hardware Atomics** (`LOCK CMPXCHG` on x86, `LDXR/STXR`/`CAS` on ARM) combined with **Memory Barriers** enforce visibility (`Release` flushes prior writes before publishing; `Acquire` reads fresh cache lines afterward).'
          ],
          howItWorks: 'Producer writes payload first, then executes an atomic store-release on `flag = true`; consumer spins on atomic load-acquire of `flag` before reading payload.',
          syntax: 'Producer: payload = 42; atomicStoreRelease(ready, 1);\nConsumer: while (!atomicLoadAcquire(ready)); read(payload);',
          keyRules: [
            'Never share mutable variables across threads using plain unsynchronized reads/writes ("data race" = Undefined Behavior in C/C++/Rust).',
            'x86 implements relatively strong Total Store Order (TSO), masking reordering bugs that break immediately when ported to ARM64!',
            'Hardware Compare-And-Swap (`CAS(addr, expected, next)`) executes read-compare-write atomically.'
          ],
          commonMistakes: [
            'Testing naive non-atomic double-checked locking only on an x86 laptop, then corrupting memory in production on ARM Graviton.'
          ],
          terminology: [
            { term: 'Store Buffer', definition: 'Core-local write queue letting CPU execute ahead while cache-line ownership transfers in background.' },
            { term: 'Memory Barrier (Fence)', definition: 'Hardware instruction ordering prior/subsequent memory loads and stores visible across cores.' },
            { term: 'Compare-And-Swap (CAS)', definition: 'Atomic read-modify-write instruction updating `*ptr` only if its current value equals `expected`.' }
          ],
          code: `function atomicCas(mem, key, expected, nextVal) {
  if (mem[key] !== expected) return false;
  mem[key] = nextVal;
  return true;
}
const state = { lock: 0 };
console.log('T1 acquire:', atomicCas(state, 'lock', 0, 1), 'T2 acquire:', atomicCas(state, 'lock', 0, 1));`,
          expectedOutput: `T1 acquire: true T2 acquire: false`,
          lineByLine: [
            { line: 'if (mem[key] !== expected) return false;', explanation: 'Compares and updates atomically inside hardware so two callers can never both win `0 -> 1`.' }
          ],
          exercise: {
            title: 'CAS Lock-Free Maximum Updater',
            question: 'Simulate lock-free max update via `atomicCas`: retry setting `mem.max` cleanly to `Math.max(cur, val)` until CAS succeeds.',
            requirements: ['Use `atomicCas` loop pattern returning updated max'],
            starterCode: `function atomicCas(m, k, e, n) { if (m[k] !== e) return false; m[k] = n; return true; }
function atomicMax(mem, val) {
  // Retry CAS until mem.max >= val
}
const shared = { max: 10 };
console.log(atomicMax(shared, 25), atomicMax(shared, 15));`,
            hint: 'Loop reading `cur = mem.max`; if `val <= cur` return `cur`; if `atomicCas(mem, "max", cur, val)` return `val`.',
            testCases: [
              { input: '', expectedOutput: '25 25' }
            ],
            solutionCode: `function atomicCas(m, k, e, n) { if (m[k] !== e) return false; m[k] = n; return true; }
function atomicMax(mem, val) {
  while (true) {
    const cur = mem.max;
    if (val <= cur) return cur;
    if (atomicCas(mem, 'max', cur, val)) return val;
  }
}
const shared = { max: 10 };
console.log(atomicMax(shared, 25), atomicMax(shared, 15));`,
            solutionExplanation: 'Classic lock-free retry loop updating shared maxima without acquiring OS mutexes.'
          },
          mcqs: [
            { q: 'Why do lock-free algorithms ported carelessly from x86 sometimes crash on ARM64 CPUs?', opts: ['ARM has fewer registers', 'ARM allows weaker load/store reordering unless explicit Acquire/Release barriers are emitted', 'ARM lacks cache lines', 'x86 uses Big Endian'], ans: 1, exp: 'ARM hardware freely reorders non-atomic independent loads/stores unless constrained.' },
            { q: 'What problem does a Store Buffer create for multi-core visibility?', opts: ['Shrinks L3 cache', 'Writes sit locally buffered on Core 0 temporarily before becoming visible to Core 1', 'Doubles power', 'Halts ALU'], ans: 1, exp: 'Another core can observe later reads before earlier writes flush.' },
            { q: 'What happens if two cores execute `CAS(&x, 0, 1)` simultaneously?', opts: ['Both return true', 'Exactly one wins and writes `1`, while the other sees stale `0 != 1` and returns false', 'System reboots', 'Both write 2'], ans: 1, exp: 'Hardware cache-lock ensures linearizable consensus between cores.' },
            { q: 'Using `Store-Release` on `ready = 1` ensures:', opts: ['All prior writes (`data = 42`) become visible to any thread executing `Load-Acquire` that reads `ready == 1`', 'Disables interrupts forever', 'Flushes disk sectors', 'Zero CPU usage'], ans: 0, exp: 'Acquire-Release forms a strict happens-before edge across cores.' },
            { q: 'Why does `volatile` in C/C++ NOT make multi-threaded counters safe?', opts: ['Too fast', 'It prevents compiler register caching for MMIO devices, NOT atomic RMW or hardware cross-core barriers', 'Breaks floats', 'Requires ARM'], ans: 1, exp: 'Use `std::atomic`, never plain `volatile`, for inter-thread visibility.' }
          ]
        }
      ]
    },
    {
      id: 'arch-m3-pipelining-execution',
      title: 'Module 3: Pipelining, Branch Prediction & Out-of-Order CPUs',
      description: 'Explore instruction pipelining hazards, branch misprediction flush costs, speculative execution, and hyper-threading.',
      topics: [
        {
          id: 'arch-pipeline-branch',
          title: '5-Stage Pipeline Hazards & Branch Misprediction',
          chapterTitle: 'Instruction Pipelining & Branch Predictors',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['IF/ID/EX/MEM/WB Stages', 'Data & Control Hazards', '2-Bit Branch Predictor', 'Branchless Select Optimization'],
          shortSummary: 'Understand why sorted arrays benchmark drastically faster than unsorted arrays on conditional `if (x > T)` sums due to 15-cycle pipeline branch flushes.',
          whyImportant: 'Unpredictable 50/50 conditional `if` branches stall modern 14–19 stage CPU pipelines; replacing hot branches with conditional arithmetic recovers full IPC.',
          realWorldUse: 'Rewriting hot `if (val >= 128) sum += val;` filters using branchless bitwise masks or conditional moves (`CMOV`).',
          explanation: [
            'Modern processors overlap instruction execution along deep pipelines (Fetch -> Decode -> Execute -> Memory -> Writeback). When a branch (`if/else`) hits Decode, the CPU hasn’t calculated its outcome yet — waiting 15 cycles idly would cripple throughput.',
            'CPUs employ dynamic **Branch Predictors** guessing taken vs not-taken and executing speculatively. Correct guesses cost ~0 cycles; wrong guesses flush all in-flight pipeline instructions (~15–20 lost cycles!).'
          ],
          howItWorks: 'History tables track per-PC branch bias (`Strongly Taken <-> Weakly Taken`); branchless code swaps `if` for arithmetic/bitwise masks (`CMOV`) on noisy data.',
          syntax: '// Branched:   if (a > t) sum += a;      // ~15 cycle flush on random data\n// Branchless: sum += (a > t ? a : 0);   // compiled to CMOV (0 flushes)',
          keyRules: [
            'Data hazards (`RAW`: reading a register written by the previous instruction) resolve cleanly via internal ALU Bypass/Forwarding paths.',
            'Predictable branches (`99% true`, sorted arrays, loop bounds) cost almost zero cycles; 50% random branches trigger severe flushes.',
            'Deep pipelines boost peak clock GHz yet increase the penalty of every branch misprediction.'
          ],
          commonMistakes: [
            'Replacing predictable 99.9%-skewed guard `if` checks with clumsy slower branchless arithmetic unconditionally — always benchmark first!'
          ],
          terminology: [
            { term: 'Pipeline Flush', definition: 'Discarding all speculatively fetched/decoded instructions downstream after a wrong branch guess.' },
            { term: 'Operand Forwarding', definition: 'Internal wire bypassing Writeback straight from ALU output into the next instruction input to avoid stalls.' },
            { term: 'CMOV (Conditional Move)', definition: 'Branchless CPU instruction computing both outcomes cleanly without altering instruction fetch flow.' }
          ],
          code: `function predict2Bit(historyBits, outcomes) {
  let state = historyBits; // 0:SN, 1:WN, 2:WT, 3:ST
  let misses = 0;
  for (const actual of outcomes) {
    const pred = state >= 2;
    if (pred !== actual) misses++;
    state = actual ? Math.min(3, state + 1) : Math.max(0, state - 1);
  }
  return misses;
}
console.log('Biased:', predict2Bit(2, [true, true, true, false, true, true]));
console.log('Alternating:', predict2Bit(2, [true, false, true, false, true, false]));`,
          expectedOutput: `Biased: 1
Alternating: 3`,
          lineByLine: [
            { line: 'const pred = state >= 2;', explanation: 'Predicts taken in Weakly/Strongly Taken states (`2` or `3`), buffering against single outlier loops.' }
          ],
          exercise: {
            title: 'Branchless Conditional Accumulator',
            question: 'Sum elements `>= threshold` using zero `if` statements (`mask` / ternary `CMOV` style): `s += (x >= threshold) * x`.',
            requirements: ['Filter cleanly without `if` statements'],
            starterCode: `function branchlessSum(arr, threshold) {
  // Sum elements >= threshold without 'if' or ternary '?'
}
console.log(branchlessSum([50, 200, 10, 150, 128], 128));`,
            hint: 'Use `(x >= threshold) * x` since JS booleans coerce cleanly `true -> 1`, `false -> 0`.',
            testCases: [
              { input: '', expectedOutput: '478' }
            ],
            solutionCode: `function branchlessSum(arr, threshold) {
  let sum = 0;
  for (const x of arr) sum += (x >= threshold) * x;
  return sum;
}
console.log(branchlessSum([50, 200, 10, 150, 128], 128));`,
            solutionExplanation: 'Mirrors hardware `CMOV` / bitwise select logic free of control-flow misprediction.'
          },
          mcqs: [
            { q: 'Why does sorting a random integer array speed up counting elements `> 128` dramatically?', opts: ['Smaller integers', 'Sorted values make branch predictor outcomes 99.9% predictable instead of 50/50', 'Shrinks array size', 'Disables interrupts'], ans: 1, exp: 'Predictable transitions avoid 15-cycle pipeline flushes per element.' },
            { q: 'Which CPU unit resolves back-to-back data dependencies (`r1 = a+b; r2 = r1+c`) without waiting for Writeback?', opts: ['TLB', 'Bypass / Forwarding Unit', 'Swap partition', 'DMA Engine'], ans: 1, exp: 'Forwarding paths route ALU output directly into the next EX cycle.' },
            { q: 'Why use a 2-bit saturating counter instead of 1-bit history in branch predictors?', opts: ['Twice as big only', 'Requires two consecutive misses before reversing a steady loop bias (e.g., loop exit)', 'Tracks RAM', 'Runs without clocks'], ans: 1, exp: 'Avoids double mispredictions on every single inner loop exit.' },
            { q: 'When should you AVOID replacing a clean `if` with clever branchless arithmetic?', opts: ['When the `if` is random 50/50', 'When one path runs 99.9% of the time (speculative branch already hits nearly 100%)', 'In hash buckets', 'In audio mixers'], ans: 1, exp: 'Always computing both branches slows skewed fast paths.' },
            { q: 'What incurs the ~15–20 cycle branch misprediction penalty?', opts: ['RAM allocation', 'Flushing speculatively executed instructions from deep front-end pipeline stages', 'DNS lookup', 'Cache warming'], ans: 1, exp: 'Deeper pipelines amplify wrong-path discard cost.' }
          ]
        },
        {
          id: 'arch-out-of-order-superscalar',
          title: 'Superscalar Execution, Out-of-Order Cores & Register Renaming',
          chapterTitle: 'ILP, Out-of-Order Dispatch & Speculation',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Instruction-Level Parallelism (ILP)', 'False WAW/WAR Name Hazards', 'Reorder Buffer (ROB)', 'Loop Unrolling'],
          shortSummary: 'Learn how modern superscalar cores extract Instruction-Level Parallelism by executing non-dependent operations out of program order while committing results strictly in order.',
          whyImportant: 'Breaking long loop-carried dependency chains (`sum += arr[i]` -> 4 independent accumulators `s0..s3`) lets out-of-order CPUs run 4x faster on a single core!',
          realWorldUse: 'Unrolling dot-product accumulators across 4 registers so multiple ALU ports stay busy simultaneously.',
          explanation: [
            'Modern CPUs are **Superscalar** (4–8 instructions decoded/retired per clock cycle) and **Out-of-Order (OoO)**: while instruction 1 stalls waiting 200 cycles on a DRAM miss, the scheduler dispatches independent instructions 2..50 onto idle execution ports!',
            '**Register Renaming** maps fixed architectural names (`RAX`) onto hundreds of internal physical registers, erasing false write collisions, while the **Reorder Buffer (ROB)** commits architectural visibility strictly in original program order.'
          ],
          howItWorks: 'Break serial loop-carried dependencies into independent accumulator chains so the OoO reservation stations dispatch across parallel ALU/FMA pipes.',
          syntax: '// Dependency chain (1 per cycle):  sum += a[i]\n// Split accumulators (4x parallel): s0+=a[i]; s1+=a[i+1]; s2+=a[i+2]; s3+=a[i+3];',
          keyRules: [
            'True dependency (`RAW`) dictates critical path latency; independent accumulators unlock hardware ILP.',
            'Out-of-order execution preserves sequential program semantics externally via exact **in-order retirement** in the ROB.',
            'Register renaming eliminates false Write-After-Read (`WAR`) and Write-After-Write (`WAW`) hazards.'
          ],
          commonMistakes: [
            'Summing millions of floats sequentially into a single accumulator variable (`fp add` takes ~4 cycles latency -> max 0.25 adds/cycle unless split!).'
          ],
          terminology: [
            { term: 'Superscalar', definition: 'Processor dispatching multiple independent instructions per clock cycle onto parallel execution units.' },
            { term: 'Reorder Buffer (ROB)', definition: 'Hardware queue holding out-of-order results until committed strictly sequentially for exact exception handling.' },
            { term: 'Register Renaming', definition: 'Hardware mapping eliminating false register-name conflicts between independent in-flight instructions.' }
          ],
          code: `function parallelAccumulate4(arr) {
  let s0 = 0, s1 = 0, s2 = 0, s3 = 0, i = 0;
  for (; i + 3 < arr.length; i += 4) {
    s0 += arr[i]; s1 += arr[i + 1]; s2 += arr[i + 2]; s3 += arr[i + 3];
  }
  let tail = s0 + s1 + s2 + s3;
  while (i < arr.length) tail += arr[i++];
  return tail;
}
console.log(parallelAccumulate4([1, 2, 3, 4, 5, 6, 7, 8, 9]));`,
          expectedOutput: `45`,
          lineByLine: [
            { line: 's0 += arr[i]; s1 += arr[i + 1]; s2 += arr[i + 2]; s3 += arr[i + 3];', explanation: 'Four independent chains allow dual/quad FP adders to overlap cleanly instead of stalling 4 cycles per step.' }
          ],
          exercise: {
            title: 'ILP Latency Analyzer',
            question: 'Estimate minimum cycles for `N = 100` dependent operations costing `4` cycles each vs splitting into `4` independent chains (`100` vs `400` -> return `"serial:400 parallel4:100"`).',
            requirements: ['Compute latency cycles under serial vs 4-way independent ILP'],
            starterCode: `function ilpCycles(n, opLatency, lanes) {
  // Return "serial:<x> parallel<lanes>:<y>"
}
console.log(ilpCycles(100, 4, 4));`,
            hint: 'Serial waits `n * opLatency`; split across `lanes` overlaps `(n / lanes) * opLatency`.',
            testCases: [
              { input: '', expectedOutput: 'serial:400 parallel4:100' }
            ],
            solutionCode: `function ilpCycles(n, opLatency, lanes) {
  return \`serial:\${n * opLatency} parallel\${lanes}:\${Math.ceil(n / lanes) * opLatency}\`;
}
console.log(ilpCycles(100, 4, 4));`,
            solutionExplanation: 'Quantifies how breaking serial loop-carried dependencies unlocks hidden single-core ILP.'
          },
          mcqs: [
            { q: 'How can a single-core CPU finish two independent instructions inside one clock cycle?', opts: ['Overclocking timer', 'Superscalar execution ports dispatching independent instructions concurrently', 'Virtual memory paging', 'Hypervisor virtualization'], ans: 1, exp: 'Superscalar cores house multiple ALUs, load/store units, and FP pipes.' },
            { q: 'Why do floats summed via `s0, s1, s2, s3` often run 3–4x faster than one `sum` variable?', opts: ['Fewer bytes', 'Independent accumulator chains break loop-carried 4-cycle latency dependencies across OoO pipes', 'Skips NaN checks', 'Avoids cache lines'], ans: 1, exp: 'One accumulator forces every iteration to wait for the previous addition.' },
            { q: 'Which hardware structure ensures out-of-order speculative instructions still appear strictly sequential on traps/exceptions?', opts: ['L1 I-cache', 'Reorder Buffer (ROB) committing in program order', 'Northbridge', 'DMA ring'], ans: 1, exp: 'Speculative side effects never commit architecturally unless safe in-order.' },
            { q: 'What problem does physical Register Renaming solve?', opts: ['TLB misses', 'Eliminates false Write-After-Write (`WAW`) and Write-After-Read (`WAR`) dependencies', 'Increases RAM capacity', 'Replaces DRAM'], ans: 1, exp: 'Maps reused architectural names onto ample physical registers.' },
            { q: 'True dependency limiting absolute minimum critical-path cycle latency:', opts: ['Read-After-Write (`RAW`: consumer needs producer value)', 'Cache alignment', 'Whitespace', 'Big-Endian order'], ans: 0, exp: '`RAW` is a genuine data flow constraint.' }
          ]
        },
        {
          id: 'arch-smt-multicore-scaling',
          title: 'Multi-Core, Hyper-Threading (SMT) & NUMA Topology',
          chapterTitle: 'SMT, Amdahl Parallel Limits & NUMA',
          difficulty: 'Advanced',
          estimatedMinutes: 18,
          subtopics: ['Physical Cores vs SMT Threads', 'Execution Unit Sharing', 'NUMA Local vs Cross-Socket RAM', 'Lock Contention Limits'],
          shortSummary: 'Distinguish physical cores from Simultaneous Multithreading (Hyper-Threading) siblings, and pin memory/threads cleanly on multi-socket NUMA servers.',
          whyImportant: 'Assuming 16 vCPUs (8 physical + 8 SMT) scale linearly 2x for dense SIMD kernels disappoints teams, while cross-NUMA RAM access doubles latency quietly.',
          realWorldUse: 'Sizing thread pools strictly to physical core counts on dense math workloads while leveraging SMT for mixed-stall I/O/DB traffic.',
          explanation: [
            '**SMT (Hyper-Threading)** gives one physical core two architectural register states (`vCPUs`) sharing L1 cache, ALUs, and execution ports. When Thread A stalls on an L3 cache miss, Thread B keeps the ALU fed — adding ~15–30% throughput (not 100%!).',
            'On multi-socket servers (**NUMA**), each socket owns attached local DRAM banks. Crossing the inter-socket link adds ~40–60% latency and shrinks available memory bandwidth.'
          ],
          howItWorks: 'Bind worker threads to local NUMA nodes (`numactl --membind`) and size compute-bound queues thoughtfully around physical vs logical thread contention.',
          syntax: 'Physical Cores = 8 -> SMT vCPUs = 16 -> Real Compute Gain ≈ 1.25x (cache/stall dependent)',
          keyRules: [
            'SMT boosts latency-stalled branchy workloads (+20–30%); pure 100%-ALU/SIMD workloads gain ~0% (and can slow down from L1 cache eviction!).',
            'Thread pools spawning 1,000 CPU-bound threads cause context-switch + L1 thrashing.',
            'Keep lock hold times tiny or sharded (`concurrent hash partitions`) so Amdahl’s serial section stays near 0%.'
          ],
          commonMistakes: [
            'Setting `threads = 64` for a CPU-bound image encoder on an 8-core box.'
          ],
          terminology: [
            { term: 'SMT (Simultaneous Multithreading)', definition: 'Hardware technique running two logical instruction streams sharing one physical core’s execution units.' },
            { term: 'NUMA (Non-Uniform Memory Access)', definition: 'Multi-socket topology where memory local to a CPU socket accesses faster than memory attached to remote sockets.' },
            { term: 'Context Switch Thrashing', definition: 'Excess runnable threads flushing caches/TLBs repeatedly while achieving little useful forward work.' }
          ],
          code: `function estimateThreadSpeedup(serialFraction, cores) {
  const s = serialFraction;
  const maxGain = 1 / (s + (1 - s) / cores);
  return Number(maxGain.toFixed(2));
}
console.log('10% serial, 8 cores:', estimateThreadSpeedup(0.10, 8), '64 cores:', estimateThreadSpeedup(0.10, 64));`,
          expectedOutput: `10% serial, 8 cores: 4.71 64 cores: 8.77`,
          lineByLine: [
            { line: 'const maxGain = 1 / (s + (1 - s) / cores);', explanation: 'Even with 64 cores, a 10% mutex serial bottleneck caps theoretical speedup permanently under 10x!' }
          ],
          exercise: {
            title: 'Physical vs SMT Pool Recommender',
            question: 'Return `physicalCores` for `"SIMD_COMPUTE"` workloads vs `physicalCores * 2` for `"MIXED_WEB"` workloads.',
            requirements: ['Pick pool size intelligently by contention profile'],
            starterCode: `function recommendPoolSize(physicalCores, workload) {
  // Return optimal thread count
}
console.log(recommendPoolSize(8, 'SIMD_COMPUTE'), recommendPoolSize(8, 'MIXED_WEB'));`,
            hint: 'Return `workload === "SIMD_COMPUTE" ? physicalCores : physicalCores * 2`.',
            testCases: [
              { input: '', expectedOutput: '8 16' }
            ],
            solutionCode: `function recommendPoolSize(physicalCores, workload) {
  return workload === 'SIMD_COMPUTE' ? physicalCores : physicalCores * 2;
}
console.log(recommendPoolSize(8, 'SIMD_COMPUTE'), recommendPoolSize(8, 'MIXED_WEB'));`,
            solutionExplanation: 'Prevents L1/AVX throttling when vector ports already run at 100% capacity.'
          },
          mcqs: [
            { q: 'Does enabling Hyper-Threading (2 SMT threads per core) double pure matrix multiplication speed?', opts: ['Yes, exact 2.0x always', 'No — both threads compete for the exact same physical FPUs and L1 cache (0–25% gain or slight drop)', 'Halves frequency', 'Disables L3'], ans: 1, exp: 'SMT shines when one thread stalls on cache/memory misses, leaving ALUs idle.' },
            { q: 'Why does accessing remote socket DRAM under NUMA hurt database latency?', opts: ['Breaks UTF-8', 'Packets traverse slower inter-socket interconnect links with extra hops and contention', 'Erases TLB', 'Uses swap space'], ans: 1, exp: 'Local socket memory access delivers lower latency and full bandwidth.' },
            { q: 'With a 20% non-parallelizable global lock in a server, what is the MAXIMUM theoretical speedup across infinite CPU cores?', opts: ['100x', '5x (`1 / 0.20`)', '20x', 'Infinite'], ans: 1, exp: 'Amdahl’s Law caps parallel scaling strictly at `1 / serialFraction`.' },
            { q: 'What happens if you launch 500 CPU-bound worker threads on an 8-core machine?', opts: ['500x speed', 'Excessive OS scheduler context switches and shared L1/L2 cache thrashing slow throughput down', 'RAM doubles', 'CPU cools down'], ans: 1, exp: 'Match runnable compute workers close to available cores.' },
            { q: 'When are SMT siblings on the same physical core actually counterproductive?', opts: ['Isolation-sensitive workloads (crypto timing side-channels) or saturated AVX-512 compute loops', 'Database web queries', 'Compiler linkers', 'JSON routers'], ans: 0, exp: 'Shared core resources cause port contention and microarchitectural side channels.' }
          ]
        },
        {
          id: 'arch-gpu-vs-cpu-accelerators',
          title: 'CPU vs GPU Architecture, SIMT Warps & Transfer Bottlenecks',
          chapterTitle: 'Latency-Optimized CPUs vs Throughput GPUs',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Large Cache vs Many Simple ALUs', 'Warp Divergence', 'PCIe Host-to-Device Copy Cost', 'Compute Intensity'],
          shortSummary: 'Contrast latency-optimized out-of-order CPUs with massively parallel throughput GPUs, and understand PCIe transfer & warp divergence costs.',
          whyImportant: 'Offloading tiny arrays to a GPU often runs SLOWER than the CPU because copying data across PCIe takes longer than executing the math!',
          realWorldUse: 'Batching inference tensors inside VRAM (`CUDA/WebGPU`) to amortize PCIe upload latency cleanly.',
          explanation: [
            'A **CPU** spends most silicon area on huge L1/L2/L3 caches, branch predictors, and out-of-order logic to finish ONE serial thread fast (**low latency**). A **GPU** fills silicon with thousands of streamlined cores switching between lightweight warps (**massive throughput**).',
            'GPUs execute groups of 32 threads (**Warp/Wavefront**) in lockstep: if half take branch A and half take branch B (**Warp Divergence**), the hardware serializes both paths!'
          ],
          howItWorks: 'Keep payloads resident on GPU VRAM across chained matrix kernels and avoid scattered per-thread `if/else` branching inside warps.',
          syntax: 'TotalTime = PCIe_Upload + GPU_Kernel + PCIe_Download\n// GPU wins only when Compute >> Transfer overhead',
          keyRules: [
            'Never benchmark tiny loops (`N = 1,000`) on a GPU — host-device transfer overhead dominates.',
            'Minimize divergent branches (`warp divergence`) among threads inside the same 32-thread lockstep group.',
            'Coalesced global VRAM reads merge adjacent thread loads into single wide memory transactions.'
          ],
          commonMistakes: [
            'Copying tensors CPU -> GPU -> CPU around every single tiny activation step instead of fusing ops in VRAM.'
          ],
          terminology: [
            { term: 'Warp / Wavefront', definition: 'Lockstep bundle (32/64 threads) executing the same GPU instruction across parallel lanes.' },
            { term: 'Warp Divergence', definition: 'Throughput loss when threads in one warp take different `if/else` paths, forcing serialized passes.' },
            { term: 'Arithmetic Intensity', definition: 'Ratio of math operations executed per byte moved between host/VRAM and compute cores.' }
          ],
          code: `function shouldOffloadGpu(uploadMs, gpuMs, downloadMs, cpuMs) {
  const totalGpu = uploadMs + gpuMs + downloadMs;
  return totalGpu < cpuMs ? \`USE_GPU(\${totalGpu}ms)\` : \`STAY_CPU(\${cpuMs}ms)\`;
}
console.log(shouldOffloadGpu(2, 1, 2, 1), shouldOffloadGpu(2, 8, 2, 120));`,
          expectedOutput: `STAY_CPU(1ms) USE_GPU(12ms)`,
          lineByLine: [
            { line: 'const totalGpu = uploadMs + gpuMs + downloadMs;', explanation: 'Honest GPU timing accounts for full PCIe transfer round-trips, not kernel time alone.' }
          ],
          exercise: {
            title: 'GPU Batching Amortization Check',
            question: 'Compare running `batches = 10` per-item round-trips (`2ms` copy + `1ms` math each) vs fused batch (`2ms` copy + `10ms` math + `1ms` readback), returning `"unfused:30 fused:13"`.',
            requirements: ['Sum round-trip transfer overheads accurately'],
            starterCode: `function compareBatching(items) {
  // Compare sequential per-item vs 1 fused transfer
}
console.log(compareBatching(10));`,
            hint: 'Unfused = `items * 3`, fused = `2 + items * 1 + 1`.',
            testCases: [
              { input: '', expectedOutput: 'unfused:30 fused:13' }
            ],
            solutionCode: `function compareBatching(items) {
  const unfused = items * (2 + 1);
  const fused = 2 + items * 1 + 1;
  return \`unfused:\${unfused} fused:\${fused}\`;
}
console.log(compareBatching(10));`,
            solutionExplanation: 'Keeping tensors resident across steps eliminates repetitive PCIe transfer penalties.'
          },
          mcqs: [
            { q: 'Why do CPUs dedicate far more die area to caches and branch predictors than GPUs?', opts: ['CPUs cannot hold ALUs', 'CPUs optimize single-thread low latency, whereas GPUs hide latency across thousands of parallel warps', 'GPUs lack RAM', 'CPUs run 32 threads per warp'], ans: 1, exp: 'Latency-oriented vs throughput-oriented silicon tradeoffs.' },
            { q: 'What is "Warp Divergence" on GPUs?', opts: ['Broken fan', 'Threads within one 32-thread warp follow different `if/else` branches, cutting parallelism in half', 'Overheating VRAM', 'PCIe cable unplug'], ans: 1, exp: 'Divergent masks execute branch A then branch B sequentially.' },
            { q: 'Why can running a tiny array sort on a GPU perform SLOWER than on the CPU?', opts: ['GPUs fail sorting', 'PCIe copy upload/download latency overwhelms the tiny computation gain', 'GPU clock is 1 Hz', 'RAM shrinks'], ans: 1, exp: 'Keep small datasets or branchy control tasks on CPU.' },
            { q: 'What solves repeated PCIe copy overhead in deep-learning pipelines?', opts: ['Copy CPU<->GPU per layer', 'Fuse kernels and keep intermediate tensors pinned cleanly inside GPU VRAM', 'Lower PCIe lanes', 'Use JSON strings'], ans: 1, exp: 'Minimizing host-device transfers unlocks full VRAM bandwidth.' },
            { q: 'Coalesced GPU global memory access achieves peak VRAM bandwidth when:', opts: ['Thread `i` reads random pointers', 'Adjacent threads in a warp read consecutive contiguous memory addresses', 'All threads halt', 'Threads use linked lists'], ans: 1, exp: 'Adjacent reads coalesce into fewer wide DRAM bursts.' }
          ]
        }
      ]
    },
    {
      id: 'arch-m4-io-storage-hardware',
      title: 'Module 4: Interrupts, DMA, NVMe Storage & Hardware I/O',
      description: 'Trace interrupts vs polling, DMA zero-copy ring buffers, SSD NAND flash internals, and hardware system buses.',
      topics: [
        {
          id: 'arch-storage-io',
          title: 'Interrupts, DMA Zero-Copy & NVMe SSD Internals',
          chapterTitle: 'Interrupts, DMA, NVMe Queues & Flash Wear',
          difficulty: 'Intermediate',
          estimatedMinutes: 18,
          subtopics: ['DMA vs Programmed I/O', 'NVMe Parallel Queues vs SATA', 'SSD Erase Blocks & Write Amplification', 'Zero-Copy sendfile'],
          shortSummary: 'Understand how DMA frees CPUs from byte-copying disk/NIC payloads, why NVMe crushes SATA via 64k parallel queues, and why SSDs erase pages in large blocks.',
          whyImportant: 'Unaligned random small writes wear SSD flash prematurely via write amplification, while naive double-buffering wastes CPU copies serving static files.',
          realWorldUse: 'Serving videos via `sendfile` DMA zero-copy and batching database WAL appends sequentially onto NVMe.',
          explanation: [
            '**DMA (Direct Memory Access)** controllers transfer megabytes directly between NVMe/NIC PCIe cards and DRAM RAM without tying up CPU registers, raising a single completion **Interrupt** (or NAPI poll ring) afterward.',
            'NVMe plugs directly over PCIe supporting up to **64,000 queues x 64,000 commands** matched cleanly per CPU core, whereas legacy SATA queues bottlenecked at 1 x 32 commands. Inside NAND flash, writes happen per 4–16 KB page, yet **erases only occur in large megabyte Erase Blocks**, triggering internal FTL garbage collection (`write amplification`).'
          ],
          howItWorks: 'Kernel configures DMA descriptors pointing to RAM rings; hardware fills buffers directly over PCIe and updates completion descriptors; `TRIM` tells the SSD FTL which freed blocks can wipe cleanly.',
          syntax: 'Legacy SATA: 1 queue * 32 depth -> NVMe PCIe: up to 64K queues * 64K depth\nZero-copy: Disk -> Kernel PageCache --(DMA)--> NIC (skips user-space copy!)',
          keyRules: [
            'NAND Flash cannot overwrite a dirty page in place — it must write a clean page and later garbage-collect whole MB Erase Blocks.',
            'At ultra-high 10 Gbps+ packet/IOPS rates, interrupts alone overload CPU (`interrupt storm`); kernels switch dynamically to polled completion rings (`NAPI` / `io_uring`).',
            'Zero-copy `sendfile` skips copying bytes from Kernel Page Cache -> User Space -> Kernel Socket.'
          ],
          commonMistakes: [
            'Filling an SSD >95% capacity — severe write amplification crushes write speeds as the FTL scrambles for clean erase blocks!',
            'Reading 100 MB file chunks via tiny 64-byte unbuffered `read()` syscalls.'
          ],
          terminology: [
            { term: 'DMA (Direct Memory Access)', definition: 'Hardware transfer engine moving I/O buffers between peripherals and DRAM without CPU copy loops.' },
            { term: 'Write Amplification', definition: 'Ratio of physical NAND bytes actually rewritten during FTL block erasures vs logical host bytes written.' },
            { term: 'NVMe', definition: 'Non-Volatile Memory Express protocol running natively over PCIe with massive multi-core submission/completion queues.' }
          ],
          code: `function writeAmplification(logicalWritesMb, physicalFlashWritesMb) {
  return Number((physicalFlashWritesMb / logicalWritesMb).toFixed(2));
}
console.log('Seq Append WA:', writeAmplification(100, 105), 'Full Disk Random WA:', writeAmplification(100, 380));`,
          expectedOutput: `Seq Append WA: 1.05 Full Disk Random WA: 3.8`,
          lineByLine: [
            { line: 'physicalFlashWritesMb / logicalWritesMb', explanation: 'Quantifies extra internal flash rewrites caused by small scattered writes on nearly-full SSDs.' }
          ],
          exercise: {
            title: 'Zero-Copy Syscall Bytes Saved',
            question: 'Serving a `fileMb = 500` file cleanly via `sendfile` saves 2 redundant RAM copies (`Kernel->User` + `User->Socket`). Return `"saved_mb:1000"`.',
            requirements: ['Calculate avoided memory copy bandwidth'],
            starterCode: `function zeroCopySavedMb(fileMb) {
  // Return "saved_mb:<n>"
}
console.log(zeroCopySavedMb(500));`,
            hint: 'Return `saved_mb:${fileMb * 2}`.',
            testCases: [
              { input: '', expectedOutput: 'saved_mb:1000' }
            ],
            solutionCode: `function zeroCopySavedMb(fileMb) {
  return \`saved_mb:\${fileMb * 2}\`;
}
console.log(zeroCopySavedMb(500));`,
            solutionExplanation: 'Skipping userspace bounce buffers halves RAM bandwidth consumption on static file servers.'
          },
          mcqs: [
            { q: 'How does DMA accelerate network and SSD transfers?', opts: ['Increases clock GHz', 'Transfers bulk data directly between I/O controller and RAM without CPU instruction loops per byte', 'Compresses files automatically', 'Disables virtual memory'], ans: 1, exp: 'CPU initiates descriptor rings and handles other work during transfer.' },
            { q: 'Why does NVMe vastly outperform SATA SSDs on multi-core servers?', opts: ['Thinner cable', 'Connects directly on PCIe lanes with up to 64K parallel command queues instead of 1 x 32', 'Runs on battery', 'Skips error checking'], ans: 1, exp: 'Per-core submission queues eliminate global lock contention.' },
            { q: 'Why do SSD speeds collapse sharply when kept 98% full under random writes?', opts: ['CPU fan stops', 'FTL garbage collection constantly copies live pages to clear whole multi-MB Erase Blocks (high write amplification)', 'TCP drops', 'RAM turns read-only'], ans: 1, exp: 'Free reserve blocks cushion SSD FTL wear leveling and erase efficiency.' },
            { q: 'What problem does Linux `io_uring` / `NAPI` adaptive polling solve at millions of events/sec?', opts: ['Memory fragmentation', 'Avoids per-packet CPU hardware interrupt storms via shared ring-buffer submission/completion', 'HTML parsing', 'Endian swapping'], ans: 1, exp: 'Batch-polling shared memory rings slashes interrupt and syscall overhead.' },
            { q: 'Why does `sendfile()` serve static files faster than `read() + write()`?', opts: ['Skips TCP headers', 'DMA sends bytes straight from Kernel Page Cache to NIC buffer without copying through userspace', 'Disables checksums', 'Caches in localStorage'], ans: 1, exp: 'Eliminates two full memory copies and redundant context switches.' }
          ]
        },
        {
          id: 'arch-pcie-buses-bandwidth',
          title: 'Buses, PCIe Lanes, DRAM Channels & Roofline Model',
          chapterTitle: 'Interconnect Bottlenecks & Roofline Limits',
          difficulty: 'Intermediate',
          estimatedMinutes: 16,
          subtopics: ['PCIe Gen Bandwidth', 'Dual-Channel Memory', 'Memory-Bound vs Compute-Bound', 'Roofline Peak'],
          shortSummary: 'Determine whether your program hits a CPU FLOPS ceiling or a DRAM memory-bandwidth wall using the Roofline Performance Model.',
          whyImportant: 'Upgrading from a 16-core CPU to 64 cores delivers ZERO speedup if all cores sit starved waiting on dual-channel DRAM memory bandwidth!',
          realWorldUse: 'Diagnosing memory-bandwidth saturation when streaming huge arrays vs arithmetic-dense matrix multiplication.',
          explanation: [
            'Total system balance depends on interconnect links: dual/quad-channel DRAM feeds RAM into L3, while **PCIe lanes** (`x4` NVMe, `x16` GPU) connect external devices.',
            'The **Roofline Model** plots achievable speed as `min(Peak CPU FLOPS, Memory Bandwidth * Arithmetic Intensity)`. Streaming sums (`1 FLOP per 8 bytes`) slam into the RAM **memory wall** long before CPU cores saturate.'
          ],
          howItWorks: 'Calculate Operational Intensity (`FLOPs / BytesTransferred`), compare against machine balance ridge point, and optimize cache reuse (`tiling/blocking`) if memory-bound.',
          syntax: 'AchievablePerf = min(Peak_FLOPS, DRAM_Bandwidth * (FLOPs / Byte))',
          keyRules: [
            'Populating both channels of Dual-Channel DRAM doubles peak RAM bandwidth immediately.',
            'Loop tiling/blocking reuses data inside L1/L2 cache to increase Arithmetic Intensity against DRAM.',
            'Adding cores cannot accelerate strictly memory-bandwidth-bound streaming jobs.'
          ],
          commonMistakes: [
            'Installing one single DIMM stick on dual-channel server motherboards, silently cutting peak RAM bandwidth in half!'
          ],
          terminology: [
            { term: 'Roofline Model', definition: 'Performance bound combining peak compute ceiling and memory-bandwidth slope by arithmetic intensity.' },
            { term: 'Cache Blocking (Tiling)', definition: 'Splitting huge matrices into small sub-tiles fitting inside L1/L2 cache to reuse values multiple times per DRAM load.' },
            { term: 'PCIe Lanes', definition: 'Full-duplex point-to-point serial links connecting NVMe/GPU/NIC hardware directly to CPU Root Complex.' }
          ],
          code: `function rooflinePerf(peakGflops, memBwGbPerSec, flopsPerByte) {
  const memBound = memBwGbPerSec * flopsPerByte;
  return { perfGflops: Math.min(peakGflops, memBound), bound: memBound < peakGflops ? 'MEMORY_BOUND' : 'COMPUTE_BOUND' };
}
console.log(JSON.stringify(rooflinePerf(1000, 50, 0.25)), JSON.stringify(rooflinePerf(1000, 50, 30)));`,
          expectedOutput: `{"perfGflops":12.5,"bound":"MEMORY_BOUND"} {"perfGflops":1000,"bound":"COMPUTE_BOUND"}`,
          lineByLine: [
            { line: 'const memBound = memBwGbPerSec * flopsPerByte;', explanation: 'RAM streaming speed caps total FLOPS whenever arithmetic reuse per byte is tiny.' }
          ],
          exercise: {
            title: 'Machine Ridge Point Finder',
            question: 'Compute the minimum Arithmetic Intensity (`peakGflops / memBwGbPerSec`) required to reach full CPU compute saturation.',
            requirements: ['Return ridge point rounded to 1 decimal'],
            starterCode: `function ridgePoint(peakGflops, memBwGb) {
  // Minimum FLOPs/Byte to hit Compute ceiling
}
console.log(ridgePoint(800, 50));`,
            hint: 'Return `Number((peakGflops / memBwGb).toFixed(1))`.',
            testCases: [
              { input: '', expectedOutput: '16' }
            ],
            solutionCode: `function ridgePoint(peakGflops, memBwGb) {
  return Number((peakGflops / memBwGb).toFixed(1));
}
console.log(ridgePoint(800, 50));`,
            solutionExplanation: 'Code averaging below 16 FLOPs per DRAM byte must cache-block to avoid stalling on RAM bandwidth.'
          },
          mcqs: [
            { q: 'When summing a massive 4 GB array (`sum += a[i]`, ~0.125 FLOP/byte), what limits speed first?', opts: ['ALU add latency', 'DRAM memory bus bandwidth (`MEMORY_BOUND`)', 'Instruction decoder', 'Branch predictor'], ans: 1, exp: 'Simple array scans starve cores on RAM bus transfer.' },
            { q: 'How does matrix Cache Tiling (Blocking) push a workload from Memory-Bound toward Compute-Bound?', opts: ['Adds more RAM', 'Reuses loaded rows inside L1/L2 cache across many operations, slashing external DRAM traffic', 'Disables PCIe', 'Uses linked lists'], ans: 1, exp: 'Higher reuse raises Arithmetic Intensity against external DRAM.' },
            { q: 'Why populate matching RAM DIMMs across ALL memory channels on a multi-core workstation?', opts: ['Pretty LEDs', 'Parallel channels multiply aggregate memory bandwidth fed to CPU cores', 'Doubles SSD capacity', 'Lowers voltage only'], ans: 1, exp: 'Missing channels starve multi-core workloads.' },
            { q: 'What defines the Roofline Model "ridge point"?', opts: ['Max GPU temp', 'Arithmetic Intensity (`Peak FLOPS / Memory BW`) separating memory-bound from compute-bound code', 'PCIe power watts', 'Clock divider'], ans: 1, exp: 'Operations below the ridge cannot saturate peak compute.' },
            { q: 'Why place a high-speed Gen4 x4 NVMe SSD directly into CPU-wired PCIe lanes instead of chipset lanes?', opts: ['No latency difference', 'Direct CPU lanes avoid shared chipset DMI bottlenecks under heavy concurrent I/O', 'Required for JSON', 'Saves 1 bit'], ans: 1, exp: 'Direct CPU Root Complex lanes preserve dedicated full-duplex bandwidth.' }
          ]
        },
        {
          id: 'arch-virtualization-containers-hw',
          title: 'Hardware Virtualization (VT-x), IOMMU & Cgroups vs VMs',
          chapterTitle: 'Hypervisor Extensions, IOMMU & Isolation Costs',
          difficulty: 'Advanced',
          estimatedMinutes: 17,
          subtopics: ['Ring 0 vs Hypervisor VMX Root', 'Two-Dimensional SLAT Paging', 'Containers vs MicroVMs', 'IOMMU DMA Safety'],
          shortSummary: 'Understand how CPU VT-x/AMD-V hardware virtualization differs from OS namespace containers cleanly in trap handling, memory translation, and I/O DMA isolation.',
          whyImportant: 'Cloud architectures pair lightweight OS containers inside isolated microVMs (Firecracker) once multi-tenant security boundaries matter.',
          realWorldUse: 'Explaining AWS Lambda Firecracker microVMs vs shared-kernel Kubernetes Docker pods cleanly in architecture reviews.',
          explanation: [
            '**Containers** (`cgroups + namespaces`) share ONE host Linux kernel directly — near-zero CPU/RAM overhead, yet kernel syscalls run shared across tenants.',
            '**Hardware VMs** leverage CPU VT-x/AMD-V **VMX non-root mode** with Two-Dimensional Page Tables (**EPT/SLAT** translating `Guest Virtual -> Guest Physical -> Host Physical`) and **IOMMU** remapping device DMA safely per guest.'
          ],
          howItWorks: 'Guest OS instructions run natively on CPU until privileged traps (`VMEXIT`) transfer to KVM/hypervisor; IOMMU guarantees guest PCIe passthrough cards cannot overwrite other tenants’ RAM.',
          syntax: 'Container: Process -> Shared Host Kernel\nVM: Guest App -> Guest Kernel -> EPT/VT-x -> Host Hypervisor Kernel',
          keyRules: [
            'Container escapes compromise one shared host kernel; VMs isolate separate guest kernels behind CPU/EPT hardware walls.',
            'EPT misses amplify TLB page walks cleanly up to `4 x 4` 2D steps unless HugePages back guest RAM!',
            'IOMMU blocks malicious peripheral PCIe DMA from reading arbitrary host memory.'
          ],
          commonMistakes: [
            'Assuming Docker containers give hardware-grade VM kernel isolation when running untrusted user code.'
          ],
          terminology: [
            { term: 'EPT / SLAT (Extended Page Tables)', definition: 'Hardware two-level MMU translation turning Guest Physical Addresses into Host Physical RAM without hypervisor intervention per access.' },
            { term: 'VMEXIT', definition: 'Privileged hardware context switch handing control from guest VM back to host hypervisor on sensitive instructions.' },
            { term: 'IOMMU', definition: 'I/O Memory Management Unit isolating DMA transfers per device/VM so hardware cannot read unauthorized RAM.' }
          ],
          code: `function estimatePageWalkSteps(isVm, pageLevels = 4) {
  return isVm ? pageLevels * (pageLevels + 1) + pageLevels : pageLevels;
}
console.log('Bare metal:', estimatePageWalkSteps(false), 'Nested EPT worst-case:', estimatePageWalkSteps(true));`,
          expectedOutput: `Bare metal: 4 Nested EPT worst-case: 24`,
          lineByLine: [
            { line: 'pageLevels * (pageLevels + 1) + pageLevels', explanation: 'Illustrates worst-case 2D page-table hops (`gVA->gPA` inside `gPA->hPA`) mitigated by hardware TLBs and HugePages.' }
          ],
          exercise: {
            title: 'Isolation Runtime Selector',
            question: 'Return `"MICRO_VM"` when `untrustedMultiTenant` is true, else `"CONTAINER"`.',
            requirements: ['Pick stronger hardware-backed isolation for untrusted code'],
            starterCode: `function pickRuntime(untrustedMultiTenant) {
  // Return 'MICRO_VM' or 'CONTAINER'
}
console.log(pickRuntime(true), pickRuntime(false));`,
            hint: 'Return `untrustedMultiTenant ? "MICRO_VM" : "CONTAINER"`.',
            testCases: [
              { input: '', expectedOutput: 'MICRO_VM CONTAINER' }
            ],
            solutionCode: `function pickRuntime(untrustedMultiTenant) {
  return untrustedMultiTenant ? 'MICRO_VM' : 'CONTAINER';
}
console.log(pickRuntime(true), pickRuntime(false));`,
            solutionExplanation: 'Mirrors serverless platforms using Firecracker microVMs for arbitrary third-party functions.'
          },
          mcqs: [
            { q: 'Fundamental isolation difference between a Linux container and a hardware VM:', opts: ['Containers lack CPU access', 'Containers share one host OS kernel; VMs boot separate guest kernels isolated by CPU VT-x/EPT', 'VMs cannot run Linux', 'Containers need VMEXIT per syscall'], ans: 1, exp: 'Separate guest kernels dramatically shrink kernel-exploit blast radius.' },
            { q: 'What hardware feature accelerates `Guest Physical -> Host Physical` translation without trapping every memory access?', opts: ['ALU carry bit', 'EPT / SLAT (Extended / Second-Level Address Translation)', 'SATA AHCI', 'DNS cache'], ans: 1, exp: 'CPU MMU walks both guest and host tables directly.' },
            { q: 'Why does cloud passthrough PCIe hardware require an IOMMU?', opts: ['Faster Wi-Fi', 'Prevents guest-assigned devices from DMA-writing into host or peer VM memory', 'Boosts CPU clock', 'Reduces RAM'], ans: 1, exp: 'IOMMU restricts peripheral DMA strictly to the assigned VM’s physical regions.' },
            { q: 'Why do worst-case TLB misses cost significantly more inside a VM than on bare metal?', opts: ['Missing RAM', 'Each level of the guest page table itself requires translating through host EPT tables (`2D walk`)', 'No L1 cache', 'Big-Endian flips'], ans: 1, exp: 'Backing VMs with 2 MB HugePages shrinks nested walk depth sharply.' },
            { q: 'Which workload fits Firecracker microVMs cleanly over standard Docker pods?', opts: ['Trusted single-tenant internal microservice', 'Executing arbitrary untrusted multi-tenant user scripts/code sandboxes', 'Static HTML CDN', 'Local Vite dev server'], ans: 1, exp: 'Hardware virtualization defends against untrusted kernel syscall fuzzing.' }
          ]
        },
        {
          id: 'arch-profiling-perf-counters',
          title: 'Hardware PMU Performance Counters (IPC, Cache Misses)',
          chapterTitle: 'Hardware Performance Counters & Bottleneck Triage',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['IPC (Instructions Per Cycle)', 'Branch Miss Rate', 'L3 Cache Miss Ratio', 'Top-Down Microarchitecture'],
          shortSummary: 'Interpret hardware Performance Monitoring Unit counters (`IPC`, `branch-misses`, `cache-misses`) to diagnose whether code is compute-bound, branch-bound, or memory-stalled.',
          whyImportant: 'Hardware PMU counters inside `perf stat` pinpoint exact microarchitectural stalls cleanly in seconds instead of guessing blindly.',
          realWorldUse: 'Reading Linux `perf stat` (`IPC = 0.35`, high `LLC-load-misses`) confirming cache pointer chasing rather than ALU saturation.',
          explanation: [
            'CPUs include dedicated hardware registers (**PMU — Performance Monitoring Unit**) counting retired instructions, clock cycles, branch mispredictions, TLB misses, and L1/L3 cache misses at nearly zero runtime cost.',
            'Healthy compute loops retire **2.0–4.0 Instructions Per Cycle (`IPC`)**. Seeing **100% CPU utilization with `IPC < 0.5`** usually reveals the core sits idle stalled on RAM misses or lock spins!'
          ],
          howItWorks: 'Sample hardware PMU counters (`perf stat`), divide `instructions / cycles` for IPC, and check `LLC-misses` or `branch-misses` to pick targeted fixes (SoA layout vs branchless vs HugePages).',
          syntax: 'IPC = Instructions_Retired / Clock_Cycles\n// IPC < 0.5 at 100% CPU -> Memory/Branch Stall, NOT Compute saturation!',
          keyRules: [
            'High CPU `%` with low `IPC` (`< 0.6`) proves the core spends most cycles stalled waiting on RAM, TLB, or branch flushes.',
            'Compare hardware counters alongside wall-clock throughput when validating cache optimizations.',
            'Top-Down Analysis splits stalled slots into Frontend Bound, Bad Speculation, Backend/Memory Bound, and Retiring.'
          ],
          commonMistakes: [
            'Seeing "100% CPU usage" in `top` and assuming the ALU is maxing out when cores are 80% stalled on DRAM misses!'
          ],
          terminology: [
            { term: 'IPC (Instructions Per Cycle)', definition: 'Average retired CPU instructions per clock tick; measures pipeline execution efficiency.' },
            { term: 'PMU (Performance Monitoring Unit)', definition: 'Built-in CPU hardware counters tracking cycles, misses, and stalls at near-zero overhead.' },
            { term: 'Top-Down Microarchitecture Analysis', definition: 'Intel/ARM methodology classifying pipeline slots into Retiring, Bad Speculation, Frontend, or Backend stalls.' }
          ],
          code: `function diagnosePmu(cycles, instructions, llcMissRate, branchMissRate) {
  const ipc = Number((instructions / cycles).toFixed(2));
  let verdict = 'HEALTHY_COMPUTE';
  if (ipc < 0.7 && llcMissRate > 0.1) verdict = 'MEMORY_BOUND_STALL';
  else if (ipc < 1.2 && branchMissRate > 0.05) verdict = 'BRANCH_MISPREDICT_BOUND';
  return { ipc, verdict };
}
console.log(JSON.stringify(diagnosePmu(1000, 350, 0.28, 0.01)));`,
          expectedOutput: `{"ipc":0.35,"verdict":"MEMORY_BOUND_STALL"}`,
          lineByLine: [
            { line: 'const ipc = Number((instructions / cycles).toFixed(2));', explanation: 'Computes pipeline efficiency across observed hardware clock ticks.' }
          ],
          exercise: {
            title: 'Speedup Decomposition Verify',
            question: 'Given `oldCycles = 1000` (`IPC = 0.5`, `500` instructions) vs cache-fixed `newCycles = 250` (same `500` instructions), compute new IPC (`2`) and speedup (`4`).',
            requirements: ['Compute updated IPC and cycle ratio'],
            starterCode: `function comparePmu(instr, oldCycles, newCycles) {
  // Return { newIpc, speedup }
}
console.log(JSON.stringify(comparePmu(500, 1000, 250)));`,
            hint: '`newIpc = instr / newCycles`, `speedup = oldCycles / newCycles`.',
            testCases: [
              { input: '', expectedOutput: '{"newIpc":2,"speedup":4}' }
            ],
            solutionCode: `function comparePmu(instr, oldCycles, newCycles) {
  return { newIpc: Number((instr / newCycles).toFixed(2)), speedup: Number((oldCycles / newCycles).toFixed(2)) };
}
console.log(JSON.stringify(comparePmu(500, 1000, 250)));`,
            solutionExplanation: 'Demonstrates 4x wall-clock speedup solely by unblocking memory stalls without executing fewer instructions!'
          },
          mcqs: [
            { q: 'Why can a process show `100% CPU` in OS monitors while executing instructions at only `IPC = 0.30`?', opts: ['Clock stopped', 'Cores spend ~80% of cycles stalled waiting for DRAM cache misses while billed as busy by OS scheduler', 'JSON overflow', 'Disk is full'], ans: 1, exp: 'OS `%CPU` counts active non-idle cycles even when stalled on RAM!' },
            { q: 'Which PMU symptom screams "fix pointer chasing / switch to contiguous array layout"?', opts: ['High `IPC = 3.2`', 'Low `IPC` coupled with high `LLC-load-misses` (L3 cache miss ratio)', 'Zero context switches', 'Zero page faults'], ans: 1, exp: 'High last-level cache misses mean every dereference goes out to slow DRAM.' },
            { q: 'Healthy scalar/vector compute loops on modern OoO CPUs typically achieve `IPC` around:', opts: ['0.05', '1.8 – 4.0', '0.1', '100'], ans: 1, exp: 'Superscalar ports retire multiple instructions every cycle when fed from L1.' },
            { q: 'What causes high `Bad Speculation` slots in Top-Down profiling?', opts: ['Large arrays', 'Frequent unpredictable `if/else` branch mispredictions flushing the pipeline', 'HugePages', 'SIMD instructions'], ans: 1, exp: 'Discarded wrong-path work wastes fetch/decode slots.' },
            { q: 'Why do PMU hardware counters induce near-zero observer overhead?', opts: ['Run on separate network server', 'Dedicated flip-flop registers inside silicon increment passively alongside instruction retirement', 'Pause every millisecond', 'Use disk cache'], ans: 1, exp: 'Hardware counters measure execution without software instrumentation.' }
          ]
        },
        {
          id: 'arch-branchless-simd-intrinsics',
          title: 'Branchless Idioms, Loop Unrolling & Compiler Optimizations',
          chapterTitle: 'Compiler Optimization Barriers & Vector Loops',
          difficulty: 'Advanced',
          estimatedMinutes: 17,
          subtopics: ['Pointer Aliasing (`restrict`)', 'Loop Unrolling Tradeoffs', 'Avoiding Virtual Dispatch in Inner Loops', 'Alignment Hints'],
          shortSummary: 'Write C/Rust/JS loops cleanly so compilers auto-unroll, inline, and avoid pointer-aliasing memory reloads inside inner numeric kernels.',
          whyImportant: 'Potential pointer aliasing (`a[i] += b[i]` where `a` and `b` might overlap) blocks compilers from vectorizing or caching values cleanly in registers!',
          realWorldUse: 'Avoiding polymorphic method calls inside tight 10-million-element rendering loops.',
          explanation: [
            'When two array pointers `out` and `in` might alias the same RAM buffer, the compiler MUST conservatively reload `in[i+1]` from L1 cache after writing `out[i]` on every single iteration — preventing SIMD packing completely!',
            'Copying lengths into locals, separating input/output slices (`disjoint spans` / `restrict`), and hoisting invariant loads outside loops lets compilers keep accumulators purely inside CPU vector registers.'
          ],
          howItWorks: 'Give optimizers non-overlapping slice guarantees, keep loops tight without virtual callbacks, and hoist loop-invariant memory reads.',
          syntax: '// Aliasing barrier: out[i] writes force reload of in[i+1]!\n// Register-hoisted: let acc = 0; for (i) acc += in[i]; out[0] = acc;',
          keyRules: [
            'Hoist loop-invariant object lookups (`const len = arr.length` / `let acc = out.total`) into local registers outside hot loops.',
            'Avoid per-element polymorphic callbacks inside million-item inner math loops.',
            'Keep unroll factors modest (`2x–4x`) so expanded instructions never overflow L1 Instruction Cache!'
          ],
          commonMistakes: [
            'Summing directly into a shared object property `stats.sum += arr[i]` inside a loop instead of a local `let sum = 0` scalar.'
          ],
          terminology: [
            { term: 'Pointer Aliasing', definition: 'Condition where two references might point into overlapping RAM regions, blocking unsafe vector reordering.' },
            { term: 'Loop-Invariant Code Motion', definition: 'Hoisting constant address computations or invariant checks outside repetitive hot loops.' }
          ],
          code: `function registerHoistedSum(arr) {
  let acc = 0;
  for (let i = 0, n = arr.length; i < n; i++) acc += arr[i];
  return { total: acc };
}
console.log(JSON.stringify(registerHoistedSum([10, 20, 30, 40])));`,
          expectedOutput: `{"total":100}`,
          lineByLine: [
            { line: 'let acc = 0;', explanation: 'Accumulates cleanly inside a CPU register before writing back once into the heap result object.' }
          ],
          exercise: {
            title: 'Detect Potential Slice Overlap Aliasing',
            question: 'Return `"ALIASED"` if `[aStart, aEnd]` overlaps `[bStart, bEnd]`, enabling safe vectorized SIMD optimization only when `"DISJOINT"`.',
            requirements: ['Verify closed range disjointness cleanly before SIMD pass'],
            starterCode: `function checkSliceAliasing(aStart, aEnd, bStart, bEnd) {
  // Return 'ALIASED' or 'DISJOINT'
}
console.log(checkSliceAliasing(0, 10, 8, 20), checkSliceAliasing(0, 10, 11, 20));`,
            hint: 'Return `(aStart <= bEnd && bStart <= aEnd) ? "ALIASED" : "DISJOINT"`.',
            testCases: [
              { input: '', expectedOutput: 'ALIASED DISJOINT' }
            ],
            solutionCode: `function checkSliceAliasing(aStart, aEnd, bStart, bEnd) {
  return aStart <= bEnd && bStart <= aEnd ? 'ALIASED' : 'DISJOINT';
}
console.log(checkSliceAliasing(0, 10, 8, 20), checkSliceAliasing(0, 10, 11, 20));`,
            solutionExplanation: 'Disjoint memory proofs unlock SIMD vectorization safely.'
          },
          mcqs: [
            { q: 'Why does mutating `resultObj.sum += arr[i]` inside a 10M-iteration loop often run slower than summing a local scalar `let sum = 0`?', opts: ['Heap stores cost 1 instruction', 'Possible pointer aliasing forces memory writes back to cache/RAM per step instead of keeping `sum` strictly in a CPU register', 'Floats wrap', 'JS deletes `resultObj`'], ans: 1, exp: 'Register accumulation stays purely inside core flip-flops.' },
            { q: 'What problem prevents compilers from vectorizing `for (i) dst[i] = src[i] + 1` automatically without `restrict` or disjoint slices?', opts: ['No FPU', '`dst` might overlap `src` (`dst === src + 1`), making multi-lane loads produce wrong loop-carried answers!', 'Too short', 'Endianness'], ans: 1, exp: 'Overlapping forward propagation cannot parallelize safely.' },
            { q: 'Why does extreme 32x manual loop unrolling actually SLOW DOWN code?', opts: ['L1 RAM fails', 'Bloats machine code past L1 Instruction Cache (`I-cache`) causing constant instruction fetch misses', 'Breaks two’s complement', 'Skips branches'], ans: 1, exp: 'Compact loops stay comfortably warm inside L1 I-cache & uOp buffer.' },
            { q: 'Hoisting invariant field reads (`const scale = cfg.scale;`) outside an inner loop avoids:', opts: ['Branch prediction', 'Repeated heap dereferences inside tight compute iterations', 'TLS handshakes', 'DNS'], ans: 1, exp: 'Reads configuration pointer strictly once.' },
            { q: 'Calling an array of mixed polymorphic shape `.area()` methods inside a tight loop hurts JIT/CPU speed because:', opts: ['Needs SQL', 'Inlining fails and indirect vtable jump targets pollute the Branch Target Buffer (`BTB`)', 'Wrong colors', 'Floats vanish'], ans: 1, exp: 'Group uniform types together (`monomorphic arrays`) cleanly in hot paths.' }
          ]
        }
      ]
    },
    {
      id: 'arch-m5-projects-interview',
      title: 'Module 5: Hardware Projects & Low-Level Interview Prep',
      description: 'Build cycle/cache simulators, audit byte protocols, and master computer architecture questions asked in systems & backend engineering interviews.',
      topics: [
        {
          id: 'arch-proj-cache-sim',
          title: 'Project: Configurable Set-Associative Cache Simulator',
          chapterTitle: 'Capstone: Multi-Way Cache & Hit-Rate Analyzer',
          difficulty: 'Intermediate',
          estimatedMinutes: 22,
          subtopics: ['Bitmask Tag/Index Splitting', 'N-Way LRU Cache Model', 'Sequential vs Strided Hit Rates'],
          shortSummary: 'Implement a configurable N-way set-associative CPU cache simulator decoding byte addresses into Tag, Set Index, and Offset cleanly.',
          whyImportant: 'Seeing hit/miss counts empirically under varying associativity makes hardware locality unforgettable.',
          realWorldUse: 'Evaluating cache conflict sensitivity of numerical kernels prior to optimization.',
          explanation: [
            'Combining offset masking, set indexing, and per-set LRU eviction models real L1/L2 hardware caches concisely in ~25 lines.',
            'Comparing sequential vs strided address traces demonstrates Conflict vs Spatial locality concretely.'
          ],
          howItWorks: 'Extract `setIdx` and `tag` per address access; check the array of `ways` slots inside `sets[setIdx]` and evict least-recently-used on capacity/conflict miss.',
          syntax: 'offset = addr & (lineSize-1); set = (addr >>> offBits) & (sets-1); tag = addr >>> (offBits+setBits);',
          keyRules: [
            'Use unsigned right shift `>>>` in JavaScript so high address bits never sign-extend.',
            'Power-of-two `lineSize` and `numSets` allow fast bitwise AND masking instead of modulo division.'
          ],
          commonMistakes: [
            'Using signed `>>` instead of `>>>` on 32-bit addresses with bit 31 set.'
          ],
          terminology: [
            { term: 'Unsigned Shift (`>>>`)', definition: 'Logical right shift filling vacated top bits with zeroes cleanly.' },
            { term: 'Hit Rate', definition: 'Fraction `hits / totalAccesses` served directly out of cache without DRAM penalty.' }
          ],
          code: `function runCacheSim(addrs, sets = 4, ways = 2, lineBits = 6, setBits = 2) {
  const table = Array.from({ length: sets }, () => []);
  let hits = 0, misses = 0;
  for (const a of addrs) {
    const setIdx = (a >>> lineBits) & (sets - 1);
    const tag = a >>> (lineBits + setBits);
    const bucket = table[setIdx];
    const pos = bucket.indexOf(tag);
    if (pos !== -1) { hits++; bucket.splice(pos, 1); bucket.push(tag); }
    else { misses++; if (bucket.length === ways) bucket.shift(); bucket.push(tag); }
  }
  return { hits, misses };
}
console.log(JSON.stringify(runCacheSim([0, 4, 8, 64, 68, 0])));`,
          expectedOutput: `{"hits":4,"misses":2}`,
          lineByLine: [
            { line: 'const setIdx = (a >>> lineBits) & (sets - 1);', explanation: 'Extracts exact hardware set index via bitwise AND mask.' },
            { line: 'if (bucket.length === ways) bucket.shift();', explanation: 'Evicts least-recently-used tag from front when all `ways` fill.' }
          ],
          exercise: {
            title: 'Detect Thrashing in 1-Way Direct Cache',
            question: 'Call `runCacheSim([0, 256, 0, 256], 4, 1, 6, 2)` and verify `misses === 4` (conflict ping-pong!) whereas `ways = 2` cuts misses to `2`.',
            requirements: ['Contrast 1-way vs 2-way conflict misses'],
            starterCode: `function compareAssociativity() {
  // Simulate 1-way vs 2-way on [0, 256, 0, 256] (sets=4, lineBits=6, setBits=2)
}
console.log(compareAssociativity());`,
            hint: 'In `sets=4, lineBits=6`, both `0` and `256` (`4*64`) land in `set 0`!',
            testCases: [
              { input: '', expectedOutput: '1way:4 2way:2' }
            ],
            solutionCode: `function run(addrs, ways) {
  const table = Array.from({ length: 4 }, () => []);
  let misses = 0;
  for (const a of addrs) {
    const s = (a >>> 6) & 3, tag = a >>> 8, b = table[s];
    const p = b.indexOf(tag);
    if (p !== -1) { b.splice(p, 1); b.push(tag); }
    else { misses++; if (b.length === ways) b.shift(); b.push(tag); }
  }
  return misses;
}
function compareAssociativity() {
  return \`1way:\${run([0, 256, 0, 256], 1)} 2way:\${run([0, 256, 0, 256], 2)}\`;
}
console.log(compareAssociativity());`,
            solutionExplanation: '2-way associativity retains both tags concurrently, halting ping-pong conflict misses.'
          },
          mcqs: [
            { q: 'Why does `>>>` beat `>>` when decoding raw 32-bit addresses in JavaScript?', opts: ['Faster syntax', 'Zero-fills top bits cleanly instead of sign-extending negative numbers if MSB is 1', 'Works on floats', 'Skips bitwise AND'], ans: 1, exp: 'Signed `>>` turns high addresses >= 0x80000000 negative.' },
            { q: 'Why double associativity from 1-way direct-mapped to 2-way or 8-way in L1/L2 hardware?', opts: ['Larger RAM', 'Dramatically cuts conflict misses when strides align onto shared Set Indices', 'Disables writes', 'Eliminates Page Tables'], ans: 1, exp: 'Multiple slots per set prevent alternating evictions.' },
            { q: 'When `lineSize = 64` bytes, accesses `addr = 0` and `addr = 60`:', opts: ['Hit separate sets', 'Share the exact same cache line (`tag` & `setIdx`), making `60` an instant spatial hit', 'Trigger page fault', 'Cause false sharing'], ans: 1, exp: 'Bytes `0..63` load together in one transaction.' },
            { q: 'Which cache eviction keeps the most recently referenced line?', opts: ['FIFO', 'LRU (Least Recently Used)', 'Random', 'Clock-0'], ans: 1, exp: 'Temporal locality favors retaining active lines.' },
            { q: 'Bitmask `(sets - 1)` extracts the exact modulus only when `sets` is:', opts: ['Prime', 'A power of two (`2^k`)', 'Divisible by 10', 'Odd'], ans: 1, exp: 'Powers of two have all lower `k` bits set cleanly in `sets - 1`.' }
          ]
        },
        {
          id: 'arch-proj-endian-packet',
          title: 'Project: Zero-Allocation Binary Protocol Packet Parser',
          chapterTitle: 'Capstone: Big-Endian Wire Header Decoder',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['DataView Parsing', 'Bitfield Flag Extraction', 'Checksum Verification'],
          shortSummary: 'Decode fixed-layout Big-Endian binary network packet headers (`version`, `flags`, `length`, `seq`) cleanly via `DataView` and bitmasks.',
          whyImportant: 'Custom binary RPC, telemetry frames, and protocol parsers require exact offset/endian/bitmask discipline.',
          realWorldUse: 'Decoding TCP/DNS/QUIC variable flag fields inside packed wire buffers.',
          explanation: [
            'Binary wire protocols pack tight sub-byte flags (`SYN/ACK/FIN`, `version: 4 bits`, `hdrLen: 4 bits`) alongside 16/32-bit Big-Endian integers to stay compact on the wire.',
            'Extracting packed fields via `(byte >> shift) & mask` avoids intermediate string allocations entirely.'
          ],
          howItWorks: 'Pack/unpack using `DataView` with `littleEndian = false` and mask packed high/low nibbles explicitly.',
          syntax: 'version = (b0 >>> 4) & 0x0f; flags = b0 & 0x0f; seq = view.getUint32(2, false);',
          keyRules: [
            'Always pass `false` to `DataView` methods for Big-Endian network wire fields.',
            'Validate minimum packet `byteLength` bounds before slicing headers to stop out-of-bounds panics on malformed packets.'
          ],
          commonMistakes: [
            'Forgetting `littleEndian = false` (`DataView` defaults to `false`, whereas typed arrays follow host CPU endianness — mismatch bites when refactoring!).'
          ],
          terminology: [
            { term: 'Nibble', definition: 'Half-byte (`4` bits) commonly storing packed version or header-length fields.' },
            { term: 'Bitfield Packing', definition: 'Packing multiple narrow integer flags inside a single byte or 32-bit word.' }
          ],
          code: `function parsePacket(bytes) {
  const v = new DataView(new Uint8Array(bytes).buffer);
  const b0 = v.getUint8(0);
  return { ver: (b0 >>> 4) & 0xf, ack: Boolean(b0 & 1), len: v.getUint16(1, false) };
}
console.log(JSON.stringify(parsePacket([0x41, 0x01, 0x00])));`,
          expectedOutput: `{"ver":4,"ack":true,"len":256}`,
          lineByLine: [
            { line: 'ver: (b0 >>> 4) & 0xf', explanation: 'Extracts upper 4 bits (`0x41 -> 4`) cleanly.' },
            { line: 'len: v.getUint16(1, false)', explanation: 'Reads `[0x01, 0x00]` in Big-Endian (`256`).' }
          ],
          exercise: {
            title: 'Packet Checksum Verifier',
            question: 'Compute XOR parity byte across header bytes `[0x41, 0x01, 0x00, 0x40]` returning `checksum === 0` (`true`).',
            requirements: ['XOR all octets together cleanly'],
            starterCode: `function verifyXorParity(bytes) {
  // Return true if XOR of all bytes === 0
}
console.log(verifyXorParity([0x41, 0x01, 0x00, 0x40]), verifyXorParity([0x41, 0x01, 0x00, 0x41]));`,
            hint: 'Reduce `bytes.reduce((acc, b) => acc ^ b, 0) === 0`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function verifyXorParity(bytes) {
  return bytes.reduce((acc, b) => acc ^ b, 0) === 0;
}
console.log(verifyXorParity([0x41, 0x01, 0x00, 0x40]), verifyXorParity([0x41, 0x01, 0x00, 0x41]));`,
            solutionExplanation: 'Even XOR parity catches single-bit header corruptions with minimal cycle cost.'
          },
          mcqs: [
            { q: 'Why do network headers pass `false` explicitly in `DataView.getUint16(offset, false)`?', opts: ['Slows down CPU', 'Documents and enforces Big-Endian network wire decoding independently of host CPU endianness', 'Doubles frame length', 'Clears buffer'], ans: 1, exp: 'Host typed arrays like `Uint16Array` swap meaning between x86 and Big-Endian hardware.' },
            { q: 'From packed byte `0x41` (`0100 0001`), `(b >>> 4) & 0xf` extracts:', opts: ['`1`', '`4`', '`65`', '`16`'], ans: 1, exp: 'Upper nibble `0100` equals `4`.' },
            { q: 'Mandatory check before parsing network frame fields out of `DataView`:', opts: ['Compile CSS', 'Verify `buffer.byteLength >= HEADER_SIZE` to reject truncated malformed packets', 'Convert to float64', 'Flush L1'], ans: 1, exp: 'Prevents `RangeError` crashes or buffer over-reads.' },
            { q: 'Advantage of bitfield-packed header flags over JSON metadata on high-rate telemetry links:', opts: ['Human readable', 'Sub-byte compactness and O(1) shift-mask decoding with zero GC heap allocations', 'Infinite field names', 'Uses regex'], ans: 1, exp: 'Bitmasks execute in single registers with zero object churn.' },
            { q: 'In binary `0x01, 0x00` read as Big-Endian `uint16`, the value is:', opts: ['1', '256', '16', '2'], ans: 1, exp: '`0x01 * 256 + 0x00 = 256`.' }
          ]
        },
        {
          id: 'arch-interview-hardware-systems',
          title: 'Computer Architecture Interview Questions & Synthesis',
          chapterTitle: 'Systems Performance & Hardware Interviews',
          difficulty: 'Advanced',
          estimatedMinutes: 19,
          subtopics: ['Memory Wall Diagnosis', 'Cache vs Branch vs Lock Bottlenecks', 'SIMD + SoA Real Gains'],
          shortSummary: 'Synthesize CPU pipelines, cache lines, false sharing, TLB HugePages, and NVMe DMA to solve real systems optimization interviews.',
          whyImportant: 'Systems/infra/performance interviews ask "You added 8 threads and performance got WORSE — why?" Testing deep hardware fluency separates senior engineers cleanly.',
          realWorldUse: 'Explaining end-to-end how `SoA + cache alignment + HugePages + sendfile` optimize high-throughput data servers.',
          explanation: [
            'Common systems interview questions map high-level latency symptoms straight down to physical hardware bottlenecks: dropping throughput on multi-core upgrades points to **False Sharing** or mutex contention; slow random RAM sweeps point to **L3 Cache Misses** & **TLB Walks**; slow `if`-heavy sorting filters point to **Branch Misprediction**.',
            'Connect every hardware mechanism back to concrete actionable software fixes (`alignas(64)`, `SoA`, `2 MB HugePages`, `batching`).'
          ],
          howItWorks: 'Measure IPC/cache-miss PMU signals first, match symptom -> hardware unit -> architectural rewrite, and quantify gains clearly.',
          syntax: 'Random Pointer Walk -> DRAM/TLB Wall\nFalse Sharing -> MESI 64B Line Ping-Pong\nSorted Filter -> Branch Predictor 99% Hit',
          keyRules: [
            'Never blame "the compiler is slow" without inspecting cache miss rate, branch mispredict rate, and IPC.',
            'Know relative orders of magnitude: Register (~0.3ns) < L1 (~1ns) < L2 (~4ns) < L3 (~15ns) < DRAM (~80ns) < NVMe SSD (~30us) < HDD (~5ms).'
          ],
          commonMistakes: [
            'Forgetting NVMe seeks take tens of microseconds (~100,000 CPU cycles) while L1 cache takes ~4 cycles.'
          ],
          terminology: [
            { term: 'Memory Wall', definition: 'Growing disparity between fast GHz CPU core pipelines and much slower DRAM access latency.' },
            { term: 'Latency Numbers Every Programmer Should Know', definition: 'Order-of-magnitude hierarchy separating SRAM cache nanoseconds, DRAM ~100ns, NVMe microseconds, and network milliseconds.' }
          ],
          code: `function hardwareTriage(symptom) {
  const map = {
    MULTICORE_SLOWER: 'Check 64B False Sharing or mutex contention',
    LOW_IPC_STRIDED_MATRIX: 'Fix loop order / switch to SoA cache locality',
    RANDOM_FILTER_SLOW: 'Sort inputs or switch to branchless CMOV',
    BIG_MEM_RANDOM_SLOW: 'Enable 2MB HugePages to extend TLB reach'
  };
  return map[symptom] || 'Profile with perf stat';
}
console.log(hardwareTriage('MULTICORE_SLOWER'));`,
          expectedOutput: `Check 64B False Sharing or mutex contention`,
          lineByLine: [
            { line: 'const map = { ... };', explanation: 'Connects observed production performance symptoms directly to their physical hardware mechanisms.' }
          ],
          exercise: {
            title: 'Latency Scale Ratio Comparator',
            question: 'Compare `dramNs = 100` vs `l1Ns = 1` (`100x`) and `nvmeNs = 30000` vs `dramNs = 100` (`300x`), returning `"dram/l1:100 nvme/dram:300"`.',
            requirements: ['Compute clean integer hardware latency ratios'],
            starterCode: `function latencyRatios(l1Ns, dramNs, nvmeNs) {
  // Return "dram/l1:<x> nvme/dram:<y>"
}
console.log(latencyRatios(1, 100, 30000));`,
            hint: 'Return `dram/l1:${dramNs / l1Ns} nvme/dram:${nvmeNs / dramNs}`.',
            testCases: [
              { input: '', expectedOutput: 'dram/l1:100 nvme/dram:300' }
            ],
            solutionCode: `function latencyRatios(l1Ns, dramNs, nvmeNs) {
  return \`dram/l1:\${Math.round(dramNs / l1Ns)} nvme/dram:\${Math.round(nvmeNs / dramNs)}\`;
}
console.log(latencyRatios(1, 100, 30000));`,
            solutionExplanation: 'Quantifies the multi-order-of-magnitude cliffs between L1 SRAM, DRAM, and NVMe Flash.'
          },
          mcqs: [
            { q: 'You parallelize an array histogram across 8 cores with thread ID indices (`counts[tid]++`) and throughput DROPS 4x. Likely hardware cause:', opts: ['Disk full', 'False Sharing: all `counts[0..7]` live on ONE 64-byte MESI cache line bouncing across cores', 'Big-Endian bug', 'TLB disabled'], ans: 1, exp: 'Accumulate into thread-local variables and flush once at end.' },
            { q: 'Roughly how many times slower is an NVMe SSD read (~30 us) compared to a main DRAM read (~100 ns)?', opts: ['3x', '300x', '3,000,000x', 'Equal'], ans: 1, exp: '30,000 ns / 100 ns = ~300x slower!' },
            { q: 'A 100 GB in-memory analytics table shows high `dTLB-load-misses` under random lookups. Best OS/hardware fix:', opts: ['Drop CPU cores', 'Back memory pool with 2 MB HugePages instead of 4 KB pages', 'Use JSON strings', 'Disable interrupts'], ans: 1, exp: 'HugePages boost TLB memory reach 512x.' },
            { q: 'Why does changing an array of objects `[{ active, payload100B }]` to parallel `SoA` typed arrays double loop speed?', opts: ['Avoids JavaScript math', 'Hot loop packs 64 bytes per cache line cleanly with useful flags instead of wasting bandwidth on cold 100B payloads', 'Eliminates two’s complement', 'Forces Big-Endian'], ans: 1, exp: 'Higher cache-line utilization slashes DRAM traffic.' },
            { q: 'What tells you immediately that adding cores will NOT speed up a tight streaming loop?', opts: ['High `IPC = 3.5`', 'Memory bus bandwidth is already 100% saturated (`Memory-Bound` on Roofline)', 'Using Big-Endian', 'Zero `if` branches'], ans: 1, exp: 'More cores sharing one saturated DRAM controller gain nothing.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'computer-architecture-proj-1',
      title: 'L1 Set-Associative Cache & Hit-Rate Simulator',
      difficulty: 'Intermediate',
      overview: 'Simulate N-way set-associative hardware cache indexing, tag extraction, and LRU replacement across sequential vs strided traces.',
      objectives: ['Mask hardware Set Index and Tag bits', 'Compare 1-way vs N-way conflict miss rates'],
      requiredConcepts: ['Tag/Index/Offset Masking', 'N-Way LRU Cache', 'Conflict Misses'],
      steps: [
        'Extract hardware Set Index and Tag bits using unsigned shifts.',
        'Model LRU eviction per set cleanly across access sequences.',
        'Measure conflict miss collapses between 1-way and 2-way caches.'
      ],
      sourceCode: `function simulateCache(addrs, sets = 4, ways = 2) {
  const cache = Array.from({ length: sets }, () => []);
  let hits = 0, misses = 0;
  for (const a of addrs) {
    const idx = (a >>> 6) & (sets - 1), tag = a >>> 8, bucket = cache[idx];
    const pos = bucket.indexOf(tag);
    if (pos !== -1) { hits++; bucket.splice(pos, 1); bucket.push(tag); }
    else { misses++; if (bucket.length === ways) bucket.shift(); bucket.push(tag); }
  }
  return \`hits:\${hits} misses:\${misses}\`;
}
console.log(simulateCache([0, 256, 0, 256, 4, 8]));`,
      expectedResult: `hits:4 misses:2`,
      explanation: 'Demonstrates spatial cache-line hits and set-associative conflict elimination empirically.',
      extensions: ['Simulate write-back dirty bits', 'Measure 4096-byte matrix stride thrashing'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'arch-proj-alu-adder',
      title: 'Binary 8-Bit ALU & Endian Packet Decoder',
      difficulty: 'Intermediate',
      overview: 'Build a combinational 8-bit ripple full-adder with signed Overflow (`V`) & Carry (`C`) flags alongside a Big-Endian binary packet decoder.',
      objectives: ['Implement bitwise Full-Adder ripple logic', 'Detect unsigned Carry vs signed Two’s Complement Overflow'],
      requiredConcepts: ['Full Adder Logic', 'Two’s Complement Overflow', 'Big-Endian DataView'],
      steps: [
        'Implement bitwise Full Adder cascading carry bits across 8 bits.',
        'Detect Carry (`C`) and Two’s Complement Overflow (`V`) cleanly.',
        'Decode wire-format packet headers without host-endianness bugs.'
      ],
      sourceCode: `function aluAdd8(a, b) {
  let sum = 0, c = 0, prevC = 0;
  for (let i = 0; i < 8; i++) {
    prevC = c;
    const x = (a >> i) & 1, y = (b >> i) & 1;
    sum |= (x ^ y ^ c) << i;
    c = (x & y) | (c & (x ^ y));
  }
  return { sum, carry: c, overflow: prevC ^ c };
}
console.log(JSON.stringify(aluAdd8(120, 20)));`,
      expectedResult: `{"sum":140,"carry":0,"overflow":1}`,
      explanation: 'Shows exact XOR of carry-into-MSB vs carry-out-of-MSB triggering hardware signed overflow.',
      extensions: ['Extend adder cleanly to 32-bit subtraction (`A + ~B + 1`)', 'Parse TCP/IP Big-Endian headers'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'arch-proj-pmu-advisor',
      title: 'PMU Hardware Bottleneck & Roofline Triage Engine',
      difficulty: 'Advanced',
      overview: 'Analyze hardware IPC, LLC miss rate, branch misses, and Roofline bandwidth ceilings to diagnose exact microarchitectural bottlenecks.',
      objectives: ['Compute retired IPC cleanly', 'Pinpoint False Sharing and DRAM memory stalls'],
      requiredConcepts: ['IPC Triage', 'Roofline Model', 'False Sharing Detection'],
      steps: [
        'Compute retired IPC and compare against LLC & branch misprediction rates.',
        'Classify kernels against Peak GFLOPS vs DRAM Bandwidth ceilings.',
        'Check thread counter offsets for 64-byte MESI False Sharing hazards.'
      ],
      sourceCode: `function analyzeCoreHealth(cycles, instr, llcMiss, offsetA, offsetB) {
  const ipc = Number((instr / cycles).toFixed(2));
  const falseShare = Math.floor(offsetA / 64) === Math.floor(offsetB / 64);
  if (falseShare) return \`IPC:\${ipc}|FIX:Pad_64B_CacheLine\`;
  if (ipc < 0.7 && llcMiss > 0.15) return \`IPC:\${ipc}|FIX:Switch_To_SoA\`;
  return \`IPC:\${ipc}|HEALTHY\`;
}
console.log(analyzeCoreHealth(1000, 300, 0.25, 0, 8));
console.log(analyzeCoreHealth(1000, 300, 0.25, 0, 128));`,
      expectedResult: `IPC:0.3|FIX:Pad_64B_CacheLine
IPC:0.3|FIX:Switch_To_SoA`,
      explanation: 'Ties PMU symptoms directly to actionable C++/Rust/systems data-layout remedies.',
      extensions: ['Add Top-Down Bad Speculation slots', 'Recommend 2MB HugePages for high `dTLB` misses'],
      languageLabel: 'JavaScript'
    }
  ]
};
