import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

export const batch6ComputerFundamentalsCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules: buildRichCourseModules('JavaScript', 'js', [
    {
      id: 'cf-m1-data-logic',
      title: 'Module 1: Binary, Hexadecimal, Text Encodings & Logic',
      description: 'Understand how computers store every number, letter, emoji, and color purely as bits, hex octets, UTF-8, and simple Boolean gates.',
      topics: [
        {
          id: 'cf-binary-utf8',
          title: 'Binary Numbers, Bits/Bytes & UTF-8 Text Encoding',
          chapterTitle: 'Base-2 Bits, Byte Sizes & Unicode UTF-8',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Bits vs Bytes vs KB/KiB', 'ASCII vs Unicode Code Points', 'UTF-8 Variable Byte Lengths', 'Emoji Surrogate Traps'],
          shortSummary: 'Understand bits, bytes, ASCII (`0..127`), and how variable-length **UTF-8** encodes global scripts and emojis cleanly while remaining backwards-compatible with ASCII.',
          whyImportant: 'Assuming `1 char === 1 byte` corrupts non-English names (`"café"`, `"🚀"`) when slicing buffers or estimating DB varchar byte limits!',
          realWorldUse: 'Measuring byte lengths accurately before packing HTTP payloads, Redis keys, or SQL byte-capped columns.',
          explanation: [
            'Computers represent everything with **bits (`0`/`1`)** grouped into **8-bit bytes** (`0..255`). Traditional **ASCII** assigns values `0..127` strictly to English letters, digits, and control keys using 1 byte.',
            '**Unicode** assigns every symbol in every human language + emojis a unique ID (**Code Point**, like `U+1F680` for 🚀). **UTF-8** encodes ASCII characters identically in **1 byte** (`< 128`) while encoding accented Latin (`2` bytes), Asian scripts (`3` bytes), and emojis (`4` bytes) cleanly!'
          ],
          howItWorks: 'Count UTF-8 bytes via `new TextEncoder().encode(str).length` rather than `.length`, because `.length` in JS counts 16-bit UTF-16 code units (`"🚀".length === 2`, while `"🚀"` uses `4` UTF-8 bytes!).',
          syntax: 'ASCII ("A"): 1 byte | Accented ("é"): 2 UTF-8 bytes | Emoji ("🚀"): 4 UTF-8 bytes!',
          keyRules: [
            'Never slice UTF-8 byte buffers mid-character without checking character boundaries — slicing cleanly splits multi-byte sequences into ``!',
            'Understand KB (`1,000` bytes decimal) vs KiB (`1,024` bytes binary).',
            'UTF-8 dominates the web because valid ASCII text is automatically identical valid UTF-8!'
          ],
          commonMistakes: [
            'Checking `str.length <= 20` on JS strings expecting `<= 20` UTF-8 bytes — 6 emojis pass `str.length === 12` yet need `24` UTF-8 bytes!'
          ],
          terminology: [
            { term: 'Bit vs Byte', definition: 'Single `0/1` switch vs 8-bit group storing `256` distinct patterns (`0..255`).' },
            { term: 'Unicode Code Point', definition: 'Unique numerical identifier assigned to a character (`U+0041` for `A`, `U+1F680` for 🚀).' },
            { term: 'UTF-8', definition: 'Variable-width 1–4 byte Unicode encoding backward-compatible byte-for-byte with 7-bit ASCII.' }
          ],
          code: `const sample = 'Hi café 🚀';
const utf8Bytes = new TextEncoder().encode(sample).length;
console.log('JS UTF-16 units:', sample.length, '| UTF-8 bytes:', utf8Bytes);`,
          expectedOutput: `JS UTF-16 units: 10 | UTF-8 bytes: 13`,
          lineByLine: [
            { line: 'new TextEncoder().encode(sample).length', explanation: 'Measures exact wire/storage UTF-8 octet count cleanly across ASCII, accents (`é` = 2B), and emojis (`🚀` = 4B).' }
          ],
          exercise: {
            title: 'Integer-to-Binary Byte Formatter',
            question: 'Format unsigned byte `n` (`0..255`) into an 8-bit padded binary string (`5 -> "00000101"`, `255 -> "11111111"`).',
            requirements: ['Convert base-10 integer strictly to 8-bit fixed-width binary'],
            starterCode: `function toByteBinary(n) {
  // Return 8-char binary string
}
console.log(toByteBinary(5), toByteBinary(255));`,
            hint: 'Return `n.toString(2).padStart(8, "0")`.',
            testCases: [
              { input: '', expectedOutput: '00000101 11111111' }
            ],
            solutionCode: `function toByteBinary(n) {
  return n.toString(2).padStart(8, '0');
}
console.log(toByteBinary(5), toByteBinary(255));`,
            solutionExplanation: 'Zero-padding highlights exact 8-bit hardware bit layout clearly.'
          },
          mcqs: [
            { q: 'Why did UTF-8 replace fixed ASCII globally across web APIs and Linux?', opts: ['ASCII runs slower', 'Encodes over a million Unicode characters/emojis cleanly while keeping existing 7-bit ASCII files 100% unchanged', 'Uses fewer registers', 'Only works in JSON'], ans: 1, exp: 'Every ASCII character `0..127` encodes as the exact same single byte in UTF-8.' },
            { q: 'How many UTF-8 bytes does a standard 4-byte emoji (`🚀`) consume vs English `"A"`?', opts: ['1 vs 1', '4 bytes vs 1 byte', '8 bytes vs 2 bytes', '16 bytes'], ans: 1, exp: 'Emojis outside the Basic Multilingual Plane take 4 UTF-8 bytes.' },
            { q: 'Why does `"🚀".length` equal `2` in JavaScript (`UTF-16`) instead of `1`?', opts: ['JS counts twice', 'Supplementary code points require a 2-unit UTF-16 surrogate pair', 'UTF-8 conversion bug', 'Whitespace'], ans: 1, exp: 'Use `[..."🚀"].length` or `TextEncoder` for true character/byte counts!' },
            { q: 'Exact decimal range of values storable inside 1 single unsigned 8-bit byte:', opts: ['`0 .. 127`', '`0 .. 255` (`2^8 - 1`)', '`1 .. 256`', '`-128 .. 127`'], ans: 1, exp: '256 distinct binary bit patterns starting cleanly from zero.' },
            { q: 'Difference between 1 KB (SI decimal) and 1 KiB (IEC binary):', opts: ['Identical', '1,000 bytes vs 1,024 bytes (`2^10`)', '100 vs 128', '8 vs 10'], ans: 1, exp: 'Powers of ten (`KB/MB/GB`) vs powers of two (`KiB/MiB/GiB`).' }
          ]
        },
        {
          id: 'cf-hex-gates',
          title: 'Hexadecimal Shorthand, RGB Colors & Basic Boolean Gates',
          chapterTitle: 'Hex Notation & Truth Tables (AND / OR / NOT / XOR)',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['1 Hex Digit = 4 Bits (Nibble)', 'Reading `#FF8800` Colors & Memory Addresses', 'AND / OR / NOT / XOR Truth Tables'],
          shortSummary: 'Convert effortlessly between binary bits and compact Hexadecimal (`0xFF`) notation used in memory dumps, MAC addresses, and `#RRGGBB` CSS colors, plus master Boolean truth tables.',
          whyImportant: 'Reading raw 32-bit binary `111111111000100000000000` strains human eyes immediately — Hex collapses every 4 bits cleanly into `#FF8800`!',
          realWorldUse: 'Decoding `#3B82F6` Tailwind UI colors, hex error codes, and bitwise feature flags.',
          explanation: [
            '**Hexadecimal (Base-16)** uses digits `0–9` plus `A–F` (`10–15`). Because `16 = 2^4`, **each Hex digit maps 1-to-1 to exactly 4 bits**! Two Hex digits (`0x00 .. 0xFF`) represent 1 exact 8-bit byte (`0..255`).',
            '**Boolean Logic Gates** evaluate truth values: **`AND`** needs BOTH true (`1`); **`OR`** needs AT LEAST ONE true; **`NOT`** flips `0 <-> 1`; **`XOR`** (`exclusive OR`) yields `1` strictly when inputs DIFFER!'
          ],
          howItWorks: 'Group binary bits into 4-bit nibbles right-to-left (`1010 1111` -> `A F` = `0xAF`) and extract RGB hex pairs cleanly via `parseInt(hex.slice(1), 16)` or bit shifts.',
          syntax: '0x1 = 0001 | 0xA = 1010 (10) | 0xF = 1111 (15) | 0xFF = 255\nColor #RRGGBB -> R, G, B bytes packed cleanly in 24 bits',
          keyRules: [
            'One Hex character always equals strictly 4 binary bits (`nibble`); two Hex characters equal 1 byte.',
            '`XOR` (`^`) returns true (`1`) strictly when two bits differ — powering checksums and bit toggling (`flag ^= mask`).',
            'Hex values simply offer human-readable display of identical underlying binary RAM bits.'
          ],
          commonMistakes: [
            'Writing `0x10` thinking it means decimal `10` (`0x10 === 16`!).'
          ],
          terminology: [
            { term: 'Hexadecimal (Base-16)', definition: 'Compact base-16 representation (`0–9, A–F`) encoding every 4 binary bits as one digit.' },
            { term: 'Exclusive OR (XOR)', definition: 'Logic gate emitting `1` strictly when its two inputs differ (`0^1=1`, `1^1=0`).' },
            { term: 'Bitmask Toggle', definition: 'Flipping a specific feature bit cleanly without touching neighbors via `flags ^= MASK`.' }
          ],
          code: `function hexToRgb(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return \`rgb(\${r}, \${g}, \${b})\`;
}
console.log(hexToRgb('#3B82F6'), '| 0xFF:', 0xff);`,
          expectedOutput: `rgb(59, 130, 246) | 0xFF: 255`,
          lineByLine: [
            { line: "parseInt(clean.slice(0, 2), 16)", explanation: 'Parses each 2-digit Hex byte cleanly (`3B -> 59`, `82 -> 130`, `F6 -> 246`).' }
          ],
          exercise: {
            title: 'Logic Gate Truth Table Evaluator',
            question: 'Write `evalGate(op, a, b)` evaluating `"AND"`, `"OR"`, `"XOR"`, `"NAND"` over `0/1` inputs cleanly.',
            requirements: ['Implement fundamental digital logic gates accurately'],
            starterCode: `function evalGate(op, a, b) {
  // Return 0 or 1 for AND, OR, XOR, NAND
}
console.log(evalGate('XOR', 1, 1), evalGate('XOR', 1, 0), evalGate('NAND', 1, 1));`,
            hint: 'Return `op === "AND" ? a & b : op === "OR" ? a | b : op === "XOR" ? a ^ b : (a & b) ^ 1`.',
            testCases: [
              { input: '', expectedOutput: '0 1 0' }
            ],
            solutionCode: `function evalGate(op, a, b) {
  if (op === 'AND') return a & b;
  if (op === 'OR') return a | b;
  if (op === 'XOR') return a ^ b;
  return (a & b) ^ 1;
}
console.log(evalGate('XOR', 1, 1), evalGate('XOR', 1, 0), evalGate('NAND', 1, 1));`,
            solutionExplanation: 'Mirrors physical silicon logic gates building every processor circuit.'
          },
          mcqs: [
            { q: 'Decimal value of Hexadecimal `0x2A`:', opts: ['21', '42 (`2 * 16 + 10`)', '210', '36'], ans: 1, exp: 'Position weight `16^1 = 16`, `A = 10`.' },
            { q: 'Why does Hexadecimal align naturally with computer bytes compared to Decimal?', opts: ['Decimal is banned', 'One Hex digit maps cleanly to exact 4 bits, so 2 Hex digits always form 1 byte (`00..FF`)', 'Shorter variable names', 'Avoids negative signs'], ans: 1, exp: 'Base `16 = 2^4` aligns directly on bit boundaries.' },
            { q: 'Which Boolean gate emits `1` ONLY when its two inputs are strictly DIFFERENT?', opts: ['AND', 'OR', 'XOR', 'XNOR'], ans: 2, exp: 'Exclusive OR rejects matching `(0,0)` and `(1,1)` pairs.' },
            { q: 'In CSS `#00FF00`, which RGB channel sits at maximum `255` intensity?', opts: ['Red', 'Green', 'Blue', 'Alpha'], ans: 1, exp: '`RR = 00`, `GG = FF (255)`, `BB = 00`.' },
            { q: 'Binary nibble `1101` equals Hex digit:', opts: ['`C` (12)', '`D` (13)', '`E` (14)', '`B` (11)'], ans: 1, exp: '`8 + 4 + 0 + 1 = 13 -> D`.' }
          ]
        },
        {
          id: 'cf-number-bases-float',
          title: 'Octal Permissions, Number Bases & Signed Representation',
          chapterTitle: 'Base Conversions (`2, 8, 10, 16`) & POSIX Modes',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Octal Base-8 (`chmod 755`)', 'Binary Signed Magnitude vs Two’s Complement', 'Float Approximations in Practice'],
          shortSummary: 'Convert fluently between Binary, Octal (`chmod 755`), Decimal, and Hex, and understand how POSIX permission bits map directly onto Octal triplets.',
          whyImportant: 'Seeing `chmod 755 script.sh` makes instant sense once you know `7 = 111 (rwx)` and `5 = 101 (r-x)`!',
          realWorldUse: 'Setting safe Unix file permissions (`644` vs `755` vs `600`) without breaking server security.',
          explanation: [
            '**Octal (Base-8)** encodes 3 bits (`0..7`) per digit cleanly. Linux/Unix file permissions pack 3 groups (**Owner, Group, Others**) of 3 bits (**Read=4, Write=2, Execute=1**) directly into 3 Octal digits: `644 = rw- r-- r--`, `755 = rwx r-x r-x`!',
            'Understand signed numbers conceptually too: modern CPUs reserve negative encoding cleanly via Two’s Complement so subtraction reuses fast adders.'
          ],
          howItWorks: 'Mask `4 (r)`, `2 (w)`, `1 (x)` per octal digit cleanly (`7 = 4+2+1 -> rwx`, `0 -> ---`).',
          syntax: 'r = 4, w = 2, x = 1\nchmod 600 secret.key -> Owner: rw- (6), Group: --- (0), Others: --- (0)',
          keyRules: [
            'Never grant `777` (`rwxrwxrwx`) to files or upload folders on production servers!',
            'Private SSH/TLS keys (`id_rsa`) require strict `600` (`rw-------`) or OpenSSH rejects them automatically.',
            'JavaScript Octal literals use leading `0o755` (`0755` is forbidden in strict mode).'
          ],
          commonMistakes: [
            'Setting `chmod 777` to "fix permission errors" during debugging instead of diagnosing file ownership cleanly!'
          ],
          terminology: [
            { term: 'Octal (`Base-8`)', definition: 'Three-bits-per-digit base (`0..7`) mapping natively onto Unix `rwx` permission triples.' },
            { term: 'SSH `600` Mode', definition: 'Strict owner-only read/write permission rejecting group/world file access completely.' }
          ],
          code: `function octalToRwx(modeStr) {
  const sym = d => ((d & 4) ? 'r' : '-') + ((d & 2) ? 'w' : '-') + ((d & 1) ? 'x' : '-');
  return modeStr.split('').map(ch => sym(Number(ch))).join('');
}
console.log('755:', octalToRwx('755'), '| 600:', octalToRwx('600'));`,
          expectedOutput: `755: rwxr-xr-x | 600: rw-------`,
          lineByLine: [
            { line: '((d & 4) ? "r" : "-") + ((d & 2) ? "w" : "-") + ((d & 1) ? "x" : "-")', explanation: 'Tests each 3-bit octal flag directly using bitwise AND masks `4, 2, 1`.' }
          ],
          exercise: {
            title: 'Symbolic Permission to Octal Converter',
            question: 'Convert 9-char permission string `"rwxr--r--"` cleanly back into octal string `"744"`.',
            requirements: ['Decode triples via `r=4, w=2, x=1` bit addition'],
            starterCode: `function rwxToOctal(perm) {
  // Convert 9-char Unix mode string into 3 octal digits
}
console.log(rwxToOctal('rwxr--r--'), rwxToOctal('rw-------'));`,
            hint: 'Slice chunks of 3 (`0, 3, 6`), sum `4/2/1` if `r/w/x` present.',
            testCases: [
              { input: '', expectedOutput: '744 600' }
            ],
            solutionCode: `function rwxToOctal(perm) {
  let out = '';
  for (let i = 0; i < 9; i += 3) {
    let v = 0;
    if (perm[i] === 'r') v += 4;
    if (perm[i + 1] === 'w') v += 2;
    if (perm[i + 2] === 'x') v += 1;
    out += String(v);
  }
  return out;
}
console.log(rwxToOctal('rwxr--r--'), rwxToOctal('rw-------'));`,
            solutionExplanation: 'Maps human `rwx` permission blocks cleanly into numeric POSIX octals.'
          },
          mcqs: [
            { q: 'Symbolic meaning of Unix permission mode `755`:', opts: ['Everyone full access', '`rwxr-xr-x` (Owner read/write/exec; Group & Others read/exec only)', '`rw-r--r--`', '`r--------`'], ans: 1, exp: '`7 = 4+2+1`, `5 = 4+1`.' },
            { q: 'Why does OpenSSH refuse private keys set to `chmod 644` instead of `600`?', opts: ['File too small', '`644` lets every local user on the server READ your private key (`r--`)!', 'Missing execute bit', 'Broken UTF-8'], ans: 1, exp: 'Private keys must deny group/world read bits (`600` or `400`).' },
            { q: 'How many binary bits compose ONE Octal (`0..7`) digit?', opts: ['2 bits', '3 bits (`2^3 = 8`)', '4 bits', '8 bits'], ans: 1, exp: 'Three flags (`r, w, x`) fit one octal digit cleanly.' },
            { q: 'Why write ES6 Octal literals in JS strictly as `0o755` rather than `0755`?', opts: ['Shorter', 'Leading-zero octal literals (`0755`) are banned SyntaxErrors in strict modern JS modules!', 'Uses less RAM', 'Faster parsing'], ans: 1, exp: 'Explicit `0o` matches `0x` hex and `0b` binary.' },
            { q: 'Dangerous habit in tutorials saying `chmod -R 777 /var/www`:', opts: ['No effect', 'Grants universal write/execute rights to EVERY user/service on the host, enabling trivial local tampering', 'Deletes HTML', 'Compresses files'], ans: 1, exp: 'Grant least privilege (`644` files / `755` dirs) owned by the service user.' }
          ]
        },
        {
          id: 'cf-character-sets-markup',
          title: 'Plain Text vs Structured Data (JSON, CSV, YAML, XML)',
          chapterTitle: 'Structured Serialization Formats Compared',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Why Plain Text Beats Proprietary Binary Lock-In', 'CSV Quoting & Formula Hazards', 'JSON Rigidity & Speed', 'YAML Indentation Gotchas'],
          shortSummary: 'Choose cleanly between JSON, CSV, YAML, and XML across APIs, spreadsheets, and configs while dodging classic CSV comma/quote traps and YAML type coercion surprises.',
          whyImportant: 'Writing naive `row.join(",")` breaks immediately whenever a product description holds `"Shirt, Blue"`, while YAML infamously coerces Norway `"NO"` into boolean `false`!',
          realWorldUse: 'Escaping CSV cells properly, picking JSON for machine configs/APIs, and avoiding unquoted YAML country-code bugs.',
          explanation: [
            '**JSON** dominates web APIs and tooling via unambiguous double-quoted types (`no trailing commas, no comments`) and blistering native parsers.',
            '**CSV** works seamlessly for tabular Excel/data exports, provided cells containing commas, newlines, or `"` quotes are cleanly wrapped (`"a, ""quoted"" b"`). **YAML** looks human-friendly for Kubernetes/CI configs yet carries surprising implicit coercion quirks (`off`, `no`, `12:30` base-60!).'
          ],
          howItWorks: 'Quote CSV fields containing `,`, `"`, or `\\n` doubling inner quotes (`""`), quote scalar strings explicitly in YAML, and keep APIs strict JSON.',
          syntax: 'CSV Escape: a,b"c -> "a,b""c"\nYAML Gotcha: country: NO -> parses as boolean FALSE unless quoted: "NO"',
          keyRules: [
            'Never serialize CSV via `fields.join(",")` blindly — handle embedded commas, quotes, and leading spreadsheet formula characters (`=cmd`).',
            'Always quote string values like `"NO"`, `"YES"`, `"1.0"` in YAML files (`Norway Problem`).',
            'Never use JSON to store arbitrary multi-line prose with unescaped linebreaks — JSON strings require `\\n`.'
          ],
          commonMistakes: [
            'Exporting raw user-controlled strings beginning with `=CMD(...)` straight to CSV for admins to double-click in Excel (`CSV Formula Injection`!).'
          ],
          terminology: [
            { term: 'YAML Norway Problem', definition: 'YAML 1.1 bug parsing bare string `NO` (`Norway`) automatically as boolean `false` unless wrapped in quotes.' },
            { term: 'RFC 4180 CSV Escaping', definition: 'Wrapping cells containing `,`/`"`/`\\n` inside double quotes while doubling interior `"` as `""`.' },
            { term: 'CSV Formula Injection', definition: 'Attack putting leading `=`, `+`, `-`, or `@` in user names so spreadsheets execute formulas upon CSV export.' }
          ],
          code: `function escapeCsvCell(raw) {
  let s = String(raw);
  if (/^[=+\\-@]/.test(s)) s = "'" + s; // mitigate Excel formula injection
  if (/[,"\\n]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
  return s;
}
console.log(escapeCsvCell('Doe, "Jane"'), '|', escapeCsvCell('=1+1'));`,
          expectedOutput: `"Doe, ""Jane""" | '=1+1`,
          lineByLine: [
            { line: 'if (/^[=+\\-@]/.test(s)) s = "\'" + s;', explanation: 'Neutralizes spreadsheet formula evaluation when untrusted CSV rows open in Excel.' },
            { line: 'return \'"\' + s.replace(/"/g, \'""\') + \'"\';', explanation: 'Follows RFC 4180 CSV quoting cleanly so inner commas do not shift columns.' }
          ],
          exercise: {
            title: 'JSON Config Trailing-Comma Linter',
            question: 'Detect invalid trailing comma patterns `, }` or `, ]` inside raw JSON text (`",}"` / `", ]"`) returning `"INVALID_JSON_COMMA"` or `"LOOKS_CLEAN"`.',
            requirements: ['Spot common hand-edited JSON trailing-comma mistake'],
            starterCode: `function checkTrailingJsonComma(raw) {
  // Detect trailing comma immediately before } or ]
}
console.log(checkTrailingJsonComma('{"a": 1, }'), checkTrailingJsonComma('{"a": 1}'));`,
            hint: 'Return `/,\\s*[}\\]]/.test(raw) ? "INVALID_JSON_COMMA" : "LOOKS_CLEAN"`.',
            testCases: [
              { input: '', expectedOutput: 'INVALID_JSON_COMMA LOOKS_CLEAN' }
            ],
            solutionCode: `function checkTrailingJsonComma(raw) {
  return /,\\s*[}\\]]/.test(raw) ? 'INVALID_JSON_COMMA' : 'LOOKS_CLEAN';
}
console.log(checkTrailingJsonComma('{"a": 1, }'), checkTrailingJsonComma('{"a": 1}'));`,
            solutionExplanation: 'JSON strictly forbids trailing commas common in JavaScript objects.'
          },
          mcqs: [
            { q: 'Why does `rows.map(r => r.join(","))` silently corrupt exported CSV spreadsheets?', opts: ['JSON parses wrong', 'A single user address like `"123 Main St, Apt 4"` injects an extra comma splitting subsequent columns sideways!', 'UTF-8 drops digits', 'File too short'], ans: 1, exp: 'Quote fields containing delimiters/quotes per RFC 4180.' },
            { q: 'What famous "Norway Problem" catches developers writing unquoted YAML configs?', opts: ['Unicode error', 'Unquoted `NO` (`Norway`) parses silently into boolean `false` in YAML 1.1!', 'Slow parser', 'Breaks DNS'], ans: 1, exp: 'Always quote ambiguous strings (`"NO"`, `"on"`, `"3.10"`) in YAML.' },
            { q: 'How do you neutralize CSV Formula Injection when exporting user nicknames like `=HYPERLINK(...)`?', opts: ['Uppercase it', 'Prefix risky leading `= + - @` characters safely (e.g., apostrophe `\'`) before CSV formatting', 'Use binary', 'Strip spaces'], ans: 1, exp: 'Prevents Excel/Sheets from evaluating untrusted cells as active formulas.' },
            { q: 'Two things valid in JS objects yet strictly illegal SyntaxErrors in standard JSON:', opts: ['Strings & booleans', '`// comments` and trailing commas (`{ "a": 1, }`)', 'Nested arrays', 'Numbers'], ans: 1, exp: 'Strict JSON forbids comments and trailing commas.' },
            { q: 'Why choose JSON/Protobuf over plain CSV for deeply nested hierarchical records?', opts: ['Smaller spreadsheets', 'CSV is strictly flat 2D tables and lacks clean nested arrays/objects or rich schema types', 'Faster Excel open', 'No UTF-8'], ans: 1, exp: 'Nested documents map naturally to JSON trees.' }
          ]
        },
        {
          id: 'cf-storage-units-scales',
          title: 'Data Sizes, Transfer Speeds & Compute Scaling Intuition',
          chapterTitle: 'Bits vs Bytes, Bandwidth & Latency Estimates',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['bps vs B/s (Factor of 8)', 'RAM vs NVMe vs HDD Orders', 'Compression Ratios', 'Throughput vs Latency'],
          shortSummary: 'Build everyday developer intuition separating Network **Mbps** from Disk **MB/s**, Latency vs Throughput, and realistic transfer timings across RAM, SSDs, and networks.',
          whyImportant: 'ISP "100 Mbps" lines download a 100 MB file in ~8 seconds (NOT 1 second!) — confusing bits vs bytes and latency vs bandwidth trips planning constantly.',
          realWorldUse: 'Estimating asset bundle transfer times on mobile 3G/4G networks and backup restore durations.',
          explanation: [
            'Networking quotes speed in **bits/sec (`Mbps`, `Gbps`)**, while files and disks measure sizes in **bytes (`MB`, `GB`)**: divide `Mbps / 8` to find theoretical max `MB/s` (`100 Mbps ≈ 12.5 MB/s` peak before TCP/TLS overhead!).',
            'Understand **Latency** (time for ONE byte/packet to complete a round trip: `50ms` coast-to-coast) vs **Throughput** (bytes pushed per second). You can widen a highway (`Throughput`), yet a single round-trip truck still obeys the speed of light (`Latency`)!'
          ],
          howItWorks: 'Convert payload size to **bits (`bytes * 8`)** before dividing by Mbps link speed, and multiply round-trip counts by network latency (`RTT`).',
          syntax: 'DownloadTime_sec ≈ (FileMB * 8) / SpeedMbps\n100 MB over 100 Mbps -> ~8+ seconds (NOT 1 second!)',
          keyRules: [
            'Bits (`b`) vs Bytes (`B`): `1 Byte = 8 bits` always.',
            'High bandwidth cannot fix chatty sequential round-trip waterfalls (`100 sequential 50ms RPCs = 5 seconds` even on 10 Gbps fiber!).',
            'Gzip/Brotli text compression typically shrinks HTML/JSON/JS by 70–85%, slashing mobile load times far more than micro-optimizing server code.'
          ],
          commonMistakes: [
            'Dividing `1,000 MB` file by `1,000 Mbps` network speed claiming "transfers in 1 second!" instead of ~8+ seconds.'
          ],
          terminology: [
            { term: 'Mbps vs MB/s', definition: 'Megabits per second (networking) vs Megabytes per second (storage), differing strictly by a factor of `8`.' },
            { term: 'Latency vs Throughput', definition: 'Per-request delay (ms) vs aggregate volume completed per second (requests/sec or MB/sec).' },
            { term: 'Request Waterfall', definition: 'Serialized dependent network trips stalling total load time by `N * RTT` regardless of huge bandwidth.' }
          ],
          code: `function downloadSeconds(fileMb, speedMbps) {
  return Number(((fileMb * 8) / speedMbps).toFixed(1));
}
console.log('50MB on 100Mbps:', downloadSeconds(50, 100) + 's');
console.log('50MB on 10Mbps:', downloadSeconds(50, 10) + 's');`,
          expectedOutput: `50MB on 100Mbps: 4s
50MB on 10Mbps: 40s`,
          lineByLine: [
            { line: '(fileMb * 8) / speedMbps', explanation: 'Converts file megabytes into megabits before dividing by network link Mbps.' }
          ],
          exercise: {
            title: 'Sequential vs Parallel RPC Latency Check',
            question: 'Compare running `10` independent `50ms` API calls sequentially vs in parallel (`"seq:500ms par:50ms"`).',
            requirements: ['Contrast serial `N * rtt` waterfall against parallel execution'],
            starterCode: `function rpcWaterfall(calls, rttMs) {
  // Return "seq:<x>ms par:<y>ms"
}
console.log(rpcWaterfall(10, 50));`,
            hint: 'Return `seq:${calls * rttMs}ms par:${rttMs}ms`.',
            testCases: [
              { input: '', expectedOutput: 'seq:500ms par:50ms' }
            ],
            solutionCode: `function rpcWaterfall(calls, rttMs) {
  return \`seq:\${calls * rttMs}ms par:\${rttMs}ms\`;
}
console.log(rpcWaterfall(10, 50));`,
            solutionExplanation: 'Replacing serial loops with `Promise.all` cuts multi-call user latency dramatically.'
          },
          mcqs: [
            { q: 'Theoretical minimum time to download an `80 MB` mobile asset over an `80 Mbps` connection:', opts: ['1 second', '8 seconds (`80 MB * 8 = 640 Mb / 80 Mbps`)', '80 seconds', '0.1 seconds'], ans: 1, exp: 'Remember the 8 bits-per-byte conversion every time!' },
            { q: 'If upgrading from 100 Mbps to 10 Gbps Wi-Fi barely speeds up a slow page making 40 sequential tiny API calls (`50ms` RTT each), bottleneck is:', opts: ['Bandwidth ceiling', 'Round-trip Latency waterfall (`40 * 50ms = 2 seconds` of speed-of-light waiting)', 'Disk size', 'CSS color'], ans: 1, exp: 'Batch or parallelize independent calls cleanly.' },
            { q: 'Why does enabling Brotli/Gzip HTTP compression dramatically improve API performance on mobile cellular links?', opts: ['Doubles CPU GHz', 'Shrinks redundant text JSON/JS payloads ~4–5x before sending over constrained radio links', 'Skips TLS', 'Changes DNS'], ans: 1, exp: 'Fewer wire packets finish far faster over high-latency mobile links.' },
            { q: 'Why does writing tiny 100-byte random disk updates hurt HDDs enormously while sequential writes stay fast?', opts: ['No reason', 'Physical spinning platter/head seek takes ~5–10ms per random jump vs ~150 MB/s contiguous sweeps', 'UTF-8 mismatch', 'RAM drops'], ans: 1, exp: 'Even SSDs vastly prefer batched sequential WAL writes.' },
            { q: 'Which analogy cleanly distinguishes Latency vs Throughput?', opts: ['Color vs font', 'Time for one car to cross a bridge (`latency`) vs total cars crossing per hour (`throughput`)', 'KB vs KiB', 'TCP vs ASCII'], ans: 1, exp: 'Independent axes requiring distinct engineering fixes.' }
          ]
        }
      ]
    },
    {
      id: 'cf-m2-hardware-execution',
      title: 'Module 2: CPU, RAM, Compilers & How Code Runs',
      description: 'Understand the fetch-decode-execute cycle, RAM vs Disk volatility, compilers vs interpreters/JIT, and processes vs threads.',
      topics: [
        {
          id: 'cf-cpu-ram-disk',
          title: 'CPU, Registers, RAM vs Storage Hierarchy',
          chapterTitle: 'Fetch-Execute Cycle & Volatile vs Persistent Memory',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Fetch-Decode-Execute Loop', 'Why Programs Load Into RAM First', 'Stack vs Heap Lifetimes', 'Volatility Tradeoffs'],
          shortSummary: 'Understand how CPUs run instructions step-by-step from RAM, why data vanishes on power-off unless flushed to SSD/disk, and how Stack differs from Heap memory.',
          whyImportant: 'Knowing Stack vs Heap lifetimes and RAM vs Disk persistence prevents memory leaks, lost unsaved buffers, and oversized recursive stack crashes.',
          realWorldUse: 'Reasoning about why restarting a server clears in-memory caches unless saved to Postgres/Redis RDB.',
          explanation: [
            'Your program file lives permanently on non-volatile SSD/Disk. When launched, the OS copies instructions into fast volatile **RAM**, and the **CPU** executes the continuous **Fetch -> Decode -> Execute** cycle driven by the Program Counter (`PC`).',
            'Inside RAM, the **Call Stack** allocates fast LIFO local function variables (`freed automatically at return`), whereas the **Heap** allocates dynamic long-lived objects (`freed manually or by Garbage Collection`).'
          ],
          howItWorks: 'Keep hot active structures compact in RAM for microsecond/nanosecond execution, flushing durable mutations out to persistent storage cleanly on commit.',
          syntax: 'NVMe/SSD (Persistent, slow ~30us) -> RAM (Volatile, fast ~80ns) -> CPU Cache/Registers (~1ns)',
          keyRules: [
            'RAM resets completely on power loss or process restart — persist critical state cleanly to database/disk.',
            'Deep unbounded recursion overflows fixed Call Stack memory (`StackOverflow` / `RangeError`).',
            'Do not confuse available Disk (`500 GB` SSD) with available RAM (`16 GB`) — swapping heavy RAM pages onto disk freezes responsiveness!'
          ],
          commonMistakes: [
            'Storing user session carts or uploaded counters ONLY in a Node.js global `Map`, losing everyone’s data on every server deploy!'
          ],
          terminology: [
            { term: 'Volatile vs Persistent Memory', definition: 'RAM loses contents on power off (`fast`); SSD/HDD preserves data permanently (`slower`).' },
            { term: 'Call Stack vs Heap', definition: 'LIFO per-call local frame storage vs dynamic arbitrary-lifetime object memory pool.' },
            { term: 'Swap Thrashing', definition: 'OS emergency paging overflowing RAM onto slow disk, slowing apps by orders of magnitude.' }
          ],
          code: `function simulateCpuCycle(program, mem) {
  let pc = 0, acc = 0;
  while (pc < program.length) {
    const [op, arg] = program[pc++];
    if (op === 'LOAD') acc = mem[arg];
    else if (op === 'ADD') acc += mem[arg];
    else if (op === 'HALT') break;
  }
  return acc;
}
console.log('Accumulator:', simulateCpuCycle([['LOAD', 0], ['ADD', 1], ['HALT', 0]], [15, 27]));`,
          expectedOutput: `Accumulator: 42`,
          lineByLine: [
            { line: 'const [op, arg] = program[pc++];', explanation: 'Models CPU fetching the instruction pointed to by Program Counter and advancing `PC`.' }
          ],
          exercise: {
            title: 'Stack vs Heap Placement Classifier',
            question: 'Classify `"LOCAL_PRIMITIVE"` -> `"STACK"` vs `"DYNAMIC_USER_LIST"` / `"CLOSURE_STATE"` -> `"HEAP"`.',
            requirements: ['Recognize automatic frame-scoped vs dynamic object allocation regions'],
            starterCode: `function allocRegion(item) {
  // Return 'STACK' or 'HEAP'
}
console.log(allocRegion('LOCAL_PRIMITIVE'), allocRegion('DYNAMIC_USER_LIST'));`,
            hint: 'Return `item === "LOCAL_PRIMITIVE" ? "STACK" : "HEAP"`.',
            testCases: [
              { input: '', expectedOutput: 'STACK HEAP' }
            ],
            solutionCode: `function allocRegion(item) {
  return item === 'LOCAL_PRIMITIVE' ? 'STACK' : 'HEAP';
}
console.log(allocRegion('LOCAL_PRIMITIVE'), allocRegion('DYNAMIC_USER_LIST'));`,
            solutionExplanation: 'Distinguishes automatic scoped stack variables from shared garbage-collected heap allocations.'
          },
          mcqs: [
            { q: 'Why do databases persist commits to SSD/NVMe disks even though RAM accesses ~300x faster?', opts: ['SSDs use JSON', 'RAM is strictly volatile and wipes clean the moment power drops or processes restart', 'RAM maxes at 1 MB', 'CPUs cannot read RAM'], ans: 1, exp: 'Durability requires non-volatile persistent storage.' },
            { q: 'What causes a `RangeError: Maximum call stack size exceeded` error in recursive functions?', opts: ['Heap ran out of GB', 'Unbounded recursion fills the fixed-size Call Stack with active return frames without reaching a base case', 'SSD failed', 'Missing quotes'], ans: 1, exp: 'Every active call pushes local frame context onto the Call Stack.' },
            { q: 'What three repetitive phases drive every CPU instruction cycle?', opts: ['Compile, Link, Run', 'Fetch -> Decode -> Execute', 'Save, Load, Print', 'Ping, Ack, Close'], ans: 1, exp: 'CPU fetches opcode at `PC`, decodes hardware signals, and executes ALU/memory step.' },
            { q: 'Why does saving uploaded user accounts only in `const users = []` inside `server.js` fail production?', opts: ['Too fast', 'Process restarts and rolling deploys reset in-memory RAM back to empty `[]` completely!', 'JS drops strings', 'CORS errors'], ans: 1, exp: 'Persist durable app state in a database.' },
            { q: 'Why does performance plummet abruptly once a server exceeds physical RAM and begins heavy Disk Swapping?', opts: ['CPU cools down', 'OS moves memory pages to/from disk which runs 1,000x–100,000x slower than DRAM', 'Browser caches break', 'DNS expires'], ans: 1, exp: 'Monitor memory headroom cleanly well under OS swap limits.' }
          ]
        },
        {
          id: 'cf-compiler-interp',
          title: 'Compilers, Interpreters, Bytecode VMs & JIT',
          chapterTitle: 'How Source Code Turns Into Machine Instructions',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['Static AOT Compilation (C/Rust/Go)', 'Interpreted Line Execution', 'Bytecode + JIT (JVM/V8)', 'Lexer -> Parser AST -> IR'],
          shortSummary: 'Contrast ahead-of-time native compilers (`C/Rust/Go`), tree-walking interpreters, and modern hybrid Bytecode + JIT engines (`V8/JVM`) that power JavaScript and Java.',
          whyImportant: 'Explains why typed AOT binaries start instantly in <1ms (`Go/Rust`), why JS/Java warm up fast hot loops dynamically via JIT, and why syntax errors catch before runtime.',
          realWorldUse: 'Understanding why warm Node.js/JVM benchmarks run 10x faster than cold startup iteration #1.',
          explanation: [
            'All languages pass through **Lexing** (tokens) -> **Parsing** (AST syntax tree) -> **Semantic/Type checks**. From there, **AOT Compilers** (`C`, `C++`, `Rust`, `Go`) translate straight down to native CPU machine instructions ahead of time (`blistering cold startup, zero runtime compiler needed`).',
            '**Hybrid VMs** (`JVM`, `V8 JavaScript`, `CLR C#`) compile quickly into compact **Bytecode** first for rapid start, then profile hot loops live (`10,000+` calls) and **JIT (Just-In-Time) compile** hot paths directly into optimized native machine code — dynamically falling back (`deopt`) if dynamic variable types unexpectedly mutate!'
          ],
          howItWorks: 'Keep object shapes (`hidden classes`) consistent in V8/Python/JVM hot paths so JIT inline caches hit cleanly instead of deoptimizing back to slow bytecode!',
          syntax: 'AOT (C/Rust/Go): Source -> Native Machine Binary -> Direct Run\nJIT (JS V8/JVM): Source -> Bytecode -> Profile Hot Loops -> Optimized Machine Code',
          keyRules: [
            'Consistent object property shapes (`monomorphic`) let V8 JIT inline lookups smoothly in nanoseconds.',
            'Syntax errors fail during **Parse** before line 1 executes; runtime type/null errors crash during **Execution**.',
            'Ahead-of-Time (`AOT`) compiled languages skip cold warmup pauses cleanly, ideal for short serverless lambdas.'
          ],
          commonMistakes: [
            'Benchmarking one single iteration of a JS/Java function and declaring it slow before JIT warmup compiled hot bytecode.'
          ],
          terminology: [
            { term: 'AOT Compilation', definition: 'Translating complete source programs into standalone native CPU binaries prior to distribution.' },
            { term: 'JIT (Just-In-Time) Compiler', definition: 'Runtime optimizer monitoring hot bytecode loops and dynamically emitting native machine instructions.' },
            { term: 'AST (Abstract Syntax Tree)', definition: 'Hierarchical tree representing parsed program grammar prior to type-checking and code emission.' }
          ],
          code: `function tokenizeSimple(expr) {
  return expr.match(/\\d+|[+\\-*\\/]/g) || [];
}
console.log(JSON.stringify(tokenizeSimple('12 + 34 * 2')));`,
          expectedOutput: `["12","+","34","*","2"]`,
          lineByLine: [
            { line: 'expr.match(/\\d+|[+\\-*\\/]/g)', explanation: 'Lexer stage splits raw character streams cleanly into meaningful atomic syntax tokens before parsing.' }
          ],
          exercise: {
            title: 'Syntax Parenthesis Parser Check',
            question: 'Simulate early Parse-time balance check: verify `(a + b) * (c)` passes `"PARSE_OK"`, while `(a + b))` fails `"SYNTAX_ERROR"`.',
            requirements: ['Catch unmatched brackets before executing code'],
            starterCode: `function parseBalance(code) {
  // Return 'PARSE_OK' or 'SYNTAX_ERROR'
}
console.log(parseBalance('(a + (b * c))'), parseBalance('(a + b))'));`,
            hint: 'Track integer depth `d`: increment on `(`, decrement on `)`, return `"SYNTAX_ERROR"` if `d < 0` or final `d !== 0`.',
            testCases: [
              { input: '', expectedOutput: 'PARSE_OK SYNTAX_ERROR' }
            ],
            solutionCode: `function parseBalance(code) {
  let d = 0;
  for (const ch of code) {
    if (ch === '(') d++;
    else if (ch === ')') { d--; if (d < 0) return 'SYNTAX_ERROR'; }
  }
  return d === 0 ? 'PARSE_OK' : 'SYNTAX_ERROR';
}
console.log(parseBalance('(a + (b * c))'), parseBalance('(a + b))'));`,
            solutionExplanation: 'Syntax errors abort cleanly at the parse phase before touching runtime RAM or side effects.'
          },
          mcqs: [
            { q: 'Which execution phase catches an unclosed parenthesis `console.log("hi"` BEFORE line 1 ever executes?', opts: ['Linker', 'Parser / Syntax Analysis (`AST construction`)', 'CPU ALU', 'Garbage Collector'], ans: 1, exp: 'Syntax errors prevent bytecode or machine code generation completely.' },
            { q: 'How do V8 (JavaScript) and the JVM match near-C loop speeds on long-running servers?', opts: ['Run purely line-by-line', 'JIT (Just-In-Time) compilers profile hot loops and compile them dynamically into optimized native machine code', 'Skip security checks', 'Use CSV strings'], ans: 1, exp: 'Hot paths upgrade automatically from interpreter/bytecode to native instructions.' },
            { q: 'Why do serverless containers built in Go or Rust boast faster cold-start latency than heavy JVM containers?', opts: ['No networking', 'AOT native binaries boot cleanly without loading VMs, JIT warmups, or large runtimes', 'Fewer bytes in JSON', 'Uses SQLite'], ans: 1, exp: 'Zero VM startup delay excels for crisp cold starts.' },
            { q: 'What breaks V8 JIT optimization inside hot JS functions (`deoptimization`)?', opts: ['Local variables', 'Mutating object shapes inconsistently across calls (`monomorphic -> polymorphic/megamorphic`)', '`const` keywords', 'Returning numbers'], ans: 1, exp: 'Initialize consistent object properties cleanly in constructors.' },
            { q: 'Correct order of standard compiler pipeline stages:', opts: ['Codegen -> Lexer -> Parse', 'Lexer (Tokens) -> Parser (AST) -> Semantic/Type Check -> IR / Code Generation', 'Execute -> Parse -> Link', 'Link -> Tokenize'], ans: 1, exp: 'Characters -> tokens -> syntax tree -> verified IR -> target code.' }
          ]
        },
        {
          id: 'cf-os-processes-threads',
          title: 'Operating System Basics: Kernel, Processes, Threads & I/O',
          chapterTitle: 'OS Roles, Process Isolation & Concurrency Basics',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['User Mode vs Kernel Mode Syscalls', 'Isolated Process Memory vs Shared Thread Heap', 'Event Loops vs Multi-Threading', 'Background Services'],
          shortSummary: 'Grasp how an Operating System isolates processes securely, shares heap across threads, and multiplexes thousands of sockets cleanly using non-blocking event loops.',
          whyImportant: 'Confusing Processes vs Threads leads to shared-race crashes in multi-threaded apps and event-loop freezes in Node.js when calling synchronous CPU loops.',
          realWorldUse: 'Spotting why blocking synchronous `pbkdf2Sync` freezes every other web request inside a single-threaded JS Event Loop!',
          explanation: [
            'The **OS Kernel** mediates hardware safely across programs: unprivileged User Space requests disk/network access strictly via **System Calls (`syscalls`)** so buggy apps cannot crash the machine directly.',
            '**Processes** run inside completely isolated virtual memory (`a crash in Tab 1 leaves Tab 2 alive!`); **Threads** share ONE process’s heap memory cleanly (`fast data sharing, but concurrent writes need locks/atomics!`). Meanwhile, async **Event Loops** (Node/browsers) handle 10k idle network sockets effortlessly on 1 thread — provided you NEVER block it with slow synchronous CPU loops!'
          ],
          howItWorks: 'Keep CPU-heavy encryption/image work on background worker threads/async APIs cleanly off the main Event Loop, and isolate untrusted workloads at OS Process boundaries.',
          syntax: 'Process: Separate RAM + crash isolated\nThread: Shared Process Heap (requires locks on shared writes)\nEvent Loop: Non-blocking async I/O -> NEVER run heavy sync CPU on main loop!',
          keyRules: [
            'Never run long synchronous CPU work (`crypto.pbkdf2Sync`, synchronous zip, `while(true)`) on a single-threaded Event Loop!',
            'Crash isolation between tabs/services requires separate **Processes**, not threads sharing one heap.',
            'Always close file/network descriptors cleanly (`try/finally`) so OS `ulimit` descriptor caps don’t exhaust.'
          ],
          commonMistakes: [
            'Calling synchronous file reads (`fs.readFileSync`) inside live Express HTTP route handlers serving concurrent users.'
          ],
          terminology: [
            { term: 'System Call (Syscall)', definition: 'Controlled gateway letting user-space programs ask the OS Kernel to read files, open sockets, or allocate memory.' },
            { term: 'Process vs Thread', definition: 'Process holds isolated private memory; Threads execute concurrently inside one shared process heap.' },
            { term: 'Event-Loop Blocking', definition: 'Stalling all concurrent async callbacks because synchronous JS computation monopolizes the single main thread.' }
          ],
          code: `function runEventLoopTick(syncTasks, asyncReadyQueue) {
  const ran = [];
  for (const t of syncTasks) ran.push('sync:' + t);
  for (const a of asyncReadyQueue) ran.push('async:' + a);
  return ran;
}
console.log(runEventLoopTick(['renderHeader'], ['dbResult', 'timerDone']).join(' -> '));`,
          expectedOutput: `sync:renderHeader -> async:dbResult -> async:timerDone`,
          lineByLine: [
            { line: 'for (const t of syncTasks) ... for (const a of asyncReadyQueue)', explanation: 'Queued async callbacks strictly wait until the active synchronous call stack clears completely!' }
          ],
          exercise: {
            title: 'Event-Loop Blocking Audit',
            question: 'Flag synchronous I/O calls inside live web handlers (`"readFileSync"`, `"pbkdf2Sync"`) as `"BLOCKS_LOOP"`, else `"NON_BLOCKING"`.',
            requirements: ['Spot dangerous synchronous suffix calls cleanly'],
            starterCode: `function checkHandlerSafety(apiName) {
  // Return 'BLOCKS_LOOP' or 'NON_BLOCKING'
}
console.log(checkHandlerSafety('readFileSync'), checkHandlerSafety('readFile'));`,
            hint: 'Return `/Sync$/.test(apiName) ? "BLOCKS_LOOP" : "NON_BLOCKING"`.',
            testCases: [
              { input: '', expectedOutput: 'BLOCKS_LOOP NON_BLOCKING' }
            ],
            solutionCode: `function checkHandlerSafety(apiName) {
  return /Sync$/.test(apiName) ? 'BLOCKS_LOOP' : 'NON_BLOCKING';
}
console.log(checkHandlerSafety('readFileSync'), checkHandlerSafety('readFile'));`,
            solutionExplanation: 'Reserve `*Sync` strictly for one-time CLI startup, never inside live concurrent request handlers.'
          },
          mcqs: [
            { q: 'Fundamental isolation difference between two Chrome Browser Processes vs two Threads inside one Process:', opts: ['Threads cannot share code', 'Processes own separate isolated memory spaces (one crash leaves others safe), whereas Threads share one heap', 'Processes run slower clocks', 'Threads have no stack'], ans: 1, exp: 'Multi-process browser sandboxing prevents one buggy tab crashing the whole browser.' },
            { q: 'What happens if an Express API route uses `fs.readFileSync("big.csv")` under 500 concurrent users?', opts: ['Auto parallelizes', 'All 499 peer users stall completely waiting on the disk read because it blocked the single Node Event Loop', 'SQL drops rows', 'Clears DNS'], ans: 1, exp: 'Use non-blocking `await fs.promises.readFile(...)`.' },
            { q: 'Why cannot ordinary user programs directly read sectors off NVMe disks without an OS System Call?', opts: ['Slow speed', 'OS Kernel enforces hardware protection rings so buggy apps don’t clobber other users’ files', 'ASCII incompatibility', 'Lack of RAM'], ans: 1, exp: 'Kernel mediation preserves multi-user integrity and filesystem ACLs.' },
            { q: 'Why do multi-threaded shared counters require mutex locks or atomics?', opts: ['Slower CPU', 'Threads share heap memory and non-atomic `count++` read-modify-write races drop increments silently', 'Stack grows', 'JSON errors'], ans: 1, exp: 'Concurrent interleaving loses updates without synchronization.' },
            { q: 'Even after `setTimeout(fn, 0)` timer expires at `0ms`, `fn` waits until:', opts: ['Reboot', 'The currently running synchronous JS call stack finishes completely (`run-to-completion`)', 'Browser minimizes', 'Next minute'], ans: 1, exp: 'Queued callbacks execute strictly between cleared synchronous stacks.' }
          ]
        },
        {
          id: 'cf-cli-files-paths',
          title: 'CLI Terminal Mastery, Paths, Streams & Environment Variables',
          chapterTitle: 'Paths, Stdout/Stderr Streams, Pipes & Exit Codes',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Absolute vs Relative Paths', 'Stdin / Stdout / Stderr & Pipes (`|`)', 'Exit Codes (`0` vs Non-Zero)', 'PATH & Environment Vars'],
          shortSummary: 'Navigate filesystems confidently with relative/absolute paths, compose Unix pipes cleanly (`stdin/stdout`), separate errors cleanly onto `stderr`, and understand exit codes.',
          whyImportant: 'CI scripts fail silently whenever broken steps print an error yet exit with status `0` — knowing `stdout vs stderr`, exit codes, and `$PATH` resolves half of dev-environment issues instantly!',
          realWorldUse: 'Writing POSIX scripts returning non-zero exit codes on failures and reading `$PATH` / `PORT` cleanly.',
          explanation: [
            'Every CLI process owns three standard streams: **`stdin` (fd 0)** input, **`stdout` (fd 1)** normal output (`piped cleanly via |`), and **`stderr` (fd 2)** diagnostics/errors so logs never corrupt piped JSON output!',
            'Processes signal success via exit code **`0`** and failure via non-zero **`1..255`** (letting `cmd1 && cmd2` abort cleanly if `cmd1` fails). Meanwhile, **`$PATH`** lists directories scanned left-to-right whenever you type `node` or `git` without a full path.'
          ],
          howItWorks: 'Print structured output to `stdout`, errors to `stderr`, join paths safely with OS helpers instead of raw string `+ "/"`, and terminate failed scripts with `process.exitCode = 1`.',
          syntax: 'Absolute: /usr/local/bin/node | C:\\Users\\Dev\\app\nRelative: ./src/index.ts (current dir) | ../config.json (parent)\nPipe: cat access.log | grep 500 > errors.txt   # stdout piped; stderr stays visible!',
          keyRules: [
            'Exit code **`0` = Success**, **Non-zero (`1..255`) = Error** (`opposite of booleans!`).',
            'Never hardcode Windows `C:\\` or Mac `/Users/bob/` absolute personal paths inside repo source — use project-relative or env paths!',
            'Understand `.` (current directory), `..` (parent directory), and `~` (home directory).'
          ],
          commonMistakes: [
            'Writing `if (exitCode)` in JS/Python thinking `exitCode === 1` means true/success — non-zero ALWAYS means failure in OS exit codes!'
          ],
          terminology: [
            { term: 'Absolute vs Relative Path', definition: 'Full path anchored at filesystem root (`/`, `C:\\`) vs path interpreted relative to current working directory (`CWD`).' },
            { term: 'Standard Streams (`stdin/stdout/stderr`)', definition: 'Three default OS file channels separating normal output (`1`) from diagnostic errors (`2`) during shell piping.' },
            { term: '$PATH Environment Variable', definition: 'Ordered list of binary directories searched by shells when resolving unqualified command names like `git` or `python`.' }
          ],
          code: `function normalizePosixPath(pathStr) {
  const stack = [];
  for (const seg of pathStr.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') stack.pop();
    else stack.push(seg);
  }
  return '/' + stack.join('/');
}
console.log(normalizePosixPath('/app/src/./utils/../index.ts'));`,
          expectedOutput: `/app/src/index.ts`,
          lineByLine: [
            { line: "if (seg === '..') stack.pop();", explanation: 'Simulates `..` parent traversal cleanly using a path-segment stack.' }
          ],
          exercise: {
            title: 'CI Shell Chain (`&&`) Simulator',
            question: 'Simulate `[ { cmd: "lint", exit: 0 }, { cmd: "test", exit: 1 }, { cmd: "deploy", exit: 0 } ]` executing `&&`: stop at first non-zero exit code and return `stoppedAt` (`"test"`).',
            requirements: ['Short-circuit immediately on non-zero failure exit code'],
            starterCode: `function runAndChain(cmds) {
  // Return 'ALL_OK' or 'ABORTED_AT:<cmd>(<code>)'
}
console.log(runAndChain([{ cmd: 'lint', exit: 0 }, { cmd: 'test', exit: 2 }, { cmd: 'deploy', exit: 0 }]));`,
            hint: 'Return immediately when `c.exit !== 0`.',
            testCases: [
              { input: '', expectedOutput: 'ABORTED_AT:test(2)' }
            ],
            solutionCode: `function runAndChain(cmds) {
  for (const c of cmds) {
    if (c.exit !== 0) return \`ABORTED_AT:\${c.cmd}(\${c.exit})\`;
  }
  return 'ALL_OK';
}
console.log(runAndChain([{ cmd: 'lint', exit: 0 }, { cmd: 'test', exit: 2 }, { cmd: 'deploy', exit: 0 }]));`,
            solutionExplanation: 'Models exact POSIX `&&` fail-fast pipeline chaining.'
          },
          mcqs: [
            { q: 'In Unix, Windows CLI, and CI runners, what exit code indicates a command SUCCEEDED cleanly?', opts: ['`1`', '`0`', '`200`', '`-1`'], ans: 1, exp: '`0` means zero error; any non-zero (`1..255`) signals an error.' },
            { q: 'Why write warning/progress banners inside a JSON-emitting CLI tool strictly to `stderr` instead of `stdout`?', opts: ['Faster disk', 'Piping `mycli | jq` passes ONLY clean JSON `stdout` downstream without corrupting the parser with text banners!', 'Encrypted stream', 'Clears screen'], ans: 1, exp: 'Separating data (`stdout`) from diagnostics (`stderr`) makes CLI tools composable.' },
            { q: 'Why does hardcoding `open("C:/Users/Alice/project/data.json")` break immediately on teammates’ machines and CI?', opts: ['Slow JSON', 'Absolute user paths fail cleanly everywhere outside Alice’s exact laptop — resolve relative to project root or env!', 'Breaks UTF-8', 'Locks file'], ans: 1, exp: 'Portable codebacks rely on CWD-relative or configured env paths.' },
            { q: 'What happens when a terminal says `"node: command not found"` even though `node.exe` sits installed in `/custom/node/bin`?', opts: ['RAM is full', '`/custom/node/bin` is missing from the `$PATH` environment variable list', 'Invalid CSS', 'TLS failed'], ans: 1, exp: 'Shells search strictly across directories listed inside `$PATH`.' },
            { q: 'Meaning of `cd ../../assets` from working directory `/srv/web/src/components`:', opts: ['`/srv/assets`', '`/srv/web/assets` (climbs up two parents -> `/srv/web`, enters `assets`)', '`/srv/web/src/assets`', 'Error'], ans: 1, exp: 'First `..` -> `src`, second `..` -> `web`, then `assets`.' }
          ]
        },
        {
          id: 'cf-memory-gc-pointers',
          title: 'Memory Addresses, References vs Copies & Garbage Collection',
          chapterTitle: 'Pointers/References, Aliasing & Mark-Sweep GC',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Value Pass vs Object Reference Alias', 'Shallow vs Deep Cloning', 'Mark-and-Sweep GC Roots', 'Circular Reference Myths'],
          shortSummary: 'Stop subtle object aliasing bugs by separating copied primitive values from shared object heap references, and learn how Mark-and-Sweep GC cleans memory cycles safely.',
          whyImportant: 'Doing `const backup = userObj; backup.name = "x";` silently mutates the live original `userObj` — confusing newcomers daily until reference aliasing clicks!',
          realWorldUse: 'Avoiding accidental React/Redux state mutation via clean immutable clones and avoiding retained GC leaks.',
          explanation: [
            'Primitives (`number`, `boolean`) copy raw values cleanly (`a = 5; b = a; b = 9 -> a stays 5`). Objects and arrays store a **memory reference address** on the stack pointing to ONE shared Heap object (`b = a` copies ONLY the arrow, NOT the box!).',
            'Modern JS/Java/Python GCs (**Tracing Mark-and-Sweep**) start from **GC Roots** (global vars, live call stacks), mark reachable heap objects, and sweep unreachable garbage cleanly — automatically freeing cyclic A<->B islands untouched by roots (unlike naive basic reference counting!).'
          ],
          howItWorks: 'Clone objects deeply (`structuredClone`) or intentionally spread-update nested objects cleanly when immutability matters, and unregister dead global listeners so GC Roots release references.',
          syntax: 'Primitive copy: let x = 5, y = x; y = 9; // x is STILL 5\nObject ref copy: const a = { v: 1 }, b = a; b.v = 9; // a.v IS NOW 9!',
          keyRules: [
            'Copying a nested object with `{ ...obj }` or `[...arr]` performs a **Shallow Copy** — inner nested objects/arrays remain aliased!',
            'Use `structuredClone(obj)` when you need true isolated deep clones (handles nested arrays/Maps/circular objects safely).',
            'Circular references (`a.next = b; b.next = a`) do NOT leak in Mark-and-Sweep GCs once disconnected from all live roots!'
          ],
          commonMistakes: [
            'Clearing arrays with `const backup = state.items; state.items.length = 0;` — empties `backup` too!'
          ],
          terminology: [
            { term: 'Reference Aliasing', definition: 'Two variables pointing to the identical heap allocation so mutations through either affect both.' },
            { term: 'Shallow Copy', definition: 'Duplicating strictly top-level object keys while inner nested objects/arrays keep shared pointers.' },
            { term: 'Mark-and-Sweep GC', definition: 'Tracing collector walking live references from Stack/Global Roots to reclaim unreachable cycles cleanly.' }
          ],
          code: `const orig = { user: 'Ali', scores: [10, 20] };
const shallow = { ...orig };
shallow.scores.push(99); // Mutates orig.scores because array reference is shared!
const deep = { user: orig.user, scores: [...orig.scores] };
deep.scores.push(100);
console.log('orig len:', orig.scores.length, '| deep len:', deep.scores.length);`,
          expectedOutput: `orig len: 3 | deep len: 4`,
          lineByLine: [
            { line: 'const shallow = { ...orig };', explanation: 'Spread copies top property references, sharing inner `scores` array directly!' },
            { line: 'const deep = { user: orig.user, scores: [...orig.scores] };', explanation: 'Clones nested arrays cleanly so `deep.scores.push` stays isolated.' }
          ],
          exercise: {
            title: 'Immutable Nested Profile Updater',
            question: 'Return an updated user copy setting `theme` inside `prefs` to `"dark"` WITHOUT mutating the input `user` object.',
            requirements: ['Copy both outer `user` and nested `prefs` cleanly'],
            starterCode: `function setDarkTheme(user) {
  // Return new object with prefs.theme = 'dark', leaving user unchanged
}
const u = { name: 'Ria', prefs: { theme: 'light' } };
const u2 = setDarkTheme(u);
console.log(u.prefs.theme, u2.prefs.theme);`,
            hint: 'Return `{ ...user, prefs: { ...user.prefs, theme: "dark" } }`.',
            testCases: [
              { input: '', expectedOutput: 'light dark' }
            ],
            solutionCode: `function setDarkTheme(user) {
  return { ...user, prefs: { ...user.prefs, theme: 'dark' } };
}
const u = { name: 'Ria', prefs: { theme: 'light' } };
const u2 = setDarkTheme(u);
console.log(u.prefs.theme, u2.prefs.theme);`,
            solutionExplanation: 'Preserves React/Redux reference immutability across nested configuration fields.'
          },
          mcqs: [
            { q: 'Output of `const a = { items: [1] }; const b = { ...a }; b.items.push(2); console.log(a.items.length);`:', opts: ['`1`', '`2` — spread `{ ...a }` is shallow, so `b.items` shares the exact same array pointer as `a.items`!', '`0`', 'TypeError'], ans: 1, exp: 'Shallow object cloning leaves nested objects/arrays aliased.' },
            { q: 'Why does Mark-and-Sweep GC reclaim disconnected circular cycles (`nodeA <-> nodeB`) automatically while naive pure Reference Counting leaks them?', opts: ['Reference counting ignores primitives', '`nodeA` & `nodeB` retain count `1` from each other forever under pure RefCount; Mark-and-Sweep traces from Stack/Global Roots and collects unreachable islands!', 'Sorts addresses', 'Zeroes RAM hourly'], ans: 1, exp: 'Reachability from roots solves arbitrary cycles cleanly.' },
            { q: 'Why does `let x = 10; let y = x; y = 99;` leave `x === 10` whereas objects mutate mutually?', opts: ['Floats lock RAM', 'Primitives store literal values directly (`copy by value`), whereas variables holding objects copy strictly the Heap memory reference!', 'JS bug', '`const` prevents mutation'], ans: 1, exp: '`const obj = {}` prevents rebinding `obj = ...`, NOT mutating fields inside!' },
            { q: 'What common mistake causes React state NOT to re-render after calling `items.push(newItem); setItems(items);`?', opts: ['Too slow', '`items` keeps identical Heap object reference identity (`Object.is(prev, next) === true`), skipping shallow state diff triggers!', 'Stack overflow', 'JSON error'], ans: 1, exp: 'Return a fresh `[...items, newItem]` array copy instead of mutating in place.' },
            { q: 'Clean built-in JS standard API cloning deep nested JSON + Date + Map structures without external libraries:', opts: ['`JSON.stringify` alone', '`structuredClone(obj)`', '`Object.freeze(obj)`', '`Array.from(obj)`'], ans: 1, exp: '`structuredClone` preserves cycles, Maps, Sets, Dates, and nested graphs safely.' }
          ]
        }
      ]
    },
    {
      id: 'cf-m3-web-internet',
      title: 'Module 3: Web Fundamentals, Client-Server, Git & Databases',
      description: 'Connect computer basics to modern engineering: HTTP/DNS browser journeys, client vs server responsibilities, Git commits, and persistent databases.',
      topics: [
        {
          id: 'cf-client-server-git',
          title: 'HTTP Client-Server Flow, URLs & Git Version Control Basics',
          chapterTitle: 'Browser-to-Server Flow & Git Workflow Mental Model',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['Browser URL Anatomy', 'Client Rendering vs Server Logic/Secrets', 'Git Working Tree / Stage / Commit', 'Push / Pull / Merge Flow'],
          shortSummary: 'Trace every component of a full-stack web request from browser URL bar to backend DB and back, plus understand Git’s Working Tree -> Staging -> Commit history model.',
          whyImportant: 'Beginners frequently check passwords in frontend JavaScript or forget `git add` before `git commit` — separating browser UI, server trust, and Git states prevents painful early traps.',
          realWorldUse: 'Inspecting full-stack network requests in DevTools and managing clean commits/branches via Git.',
          explanation: [
            'When you enter `https://shop.dev/orders?status=open`, the browser resolves IP via **DNS**, connects over encrypted **TLS/HTTPS**, sends an **HTTP Request** (`GET /orders`), waits for **Server** application logic & database queries, and renders returned JSON/HTML cleanly.',
            'Crucial trust rule: users control 100% of frontend Browser JS & DevTools! Enforce secrets, prices, auth tokens, and rules on the **Server**. Meanwhile, **Git** moves work intentionally across three zones: **Working Tree** (edits) -> `git add` -> **Staging Area** -> `git commit` -> **Local Repo Snapshots**.'
          ],
          howItWorks: 'Run public UI ergonomics (`input masks, instant spinner`) in the browser while trusting ONLY backend server validations, and keep Git changes cleanly staged in coherent feature commits.',
          syntax: 'URL: https://host.com:443/path?query=1#fragment\nGit: Working Dir --(git add)--> Index/Stage --(git commit)--> Immutable History',
          keyRules: [
            'Frontend JS validation helps UX speed ONLY — backend MUST re-verify authentication, prices, and permissions on every API request.',
            'Understand HTTP `GET` (fetch read-only), `POST` (create), `PUT/PATCH` (update), `DELETE` (remove).',
            'Keep `node_modules/` and `.env` inside `.gitignore` so thousands of dependencies and secrets never pollute Git commits.'
          ],
          commonMistakes: [
            'Charging `req.body.price` sent from the browser checkout JavaScript instead of looking up true `product.price` in the backend DB!'
          ],
          terminology: [
            { term: 'Client vs Server Trust Boundary', definition: 'Rule that anything running on user browsers can be edited in DevTools, so authorization and prices must execute strictly server-side.' },
            { term: 'Git Staging Area (Index)', definition: 'Intermediate draft zone (`git add`) letting developers pick exact edits belonging in the next snapshot commit.' },
            { term: 'URL Query vs Hash Fragment', definition: '`?key=val` is sent to servers over HTTP; `#section` stays strictly local inside the browser without reaching server logs.' }
          ],
          code: `function parseUrlParts(rawUrl) {
  const u = new URL(rawUrl);
  return { protocol: u.protocol, host: u.hostname, path: u.pathname, query: u.search };
}
console.log(JSON.stringify(parseUrlParts('https://api.codepulse.dev/tracks/dsa?level=1#intro')));`,
          expectedOutput: `{"protocol":"https:","host":"api.codepulse.dev","path":"/tracks/dsa","query":"?level=1"}`,
          lineByLine: [
            { line: 'const u = new URL(rawUrl);', explanation: 'Native URL parser cleanly isolates scheme, host, route path, and query (note `#intro` hash stays client-only!).' }
          ],
          exercise: {
            title: 'Server-Authoritative Cart Pricer',
            question: 'Compute checkout total STRICTLY looking up `catalogPrices[item.id] * item.qty`, ignoring spoofed `item.clientPrice` completely.',
            requirements: ['Trust server catalog prices rather than untrusted browser request prices'],
            starterCode: `function calculateOrderTotal(items, catalog) {
  // Ignore item.clientPrice; sum catalog[item.id] * item.qty
}
console.log(calculateOrderTotal([{ id: 'book', qty: 2, clientPrice: 0.01 }], { book: 25 }));`,
            hint: 'Accumulate `items.reduce((sum, it) => sum + (catalog[it.id] || 0) * it.qty, 0)`.',
            testCases: [
              { input: '', expectedOutput: '50' }
            ],
            solutionCode: `function calculateOrderTotal(items, catalog) {
  return items.reduce((sum, it) => sum + (catalog[it.id] || 0) * it.qty, 0);
}
console.log(calculateOrderTotal([{ id: 'book', qty: 2, clientPrice: 0.01 }], { book: 25 }));`,
            solutionExplanation: 'Prevents DevTools/Postman payload tampering from buying $50 items for $0.02.'
          },
          mcqs: [
            { q: 'Why MUST an e-commerce checkout backend ignore `totalPrice` calculated by the frontend React cart?', opts: ['React math is slower', 'Any user can edit browser JS or replay `POST /checkout` via curl setting `totalPrice: 0.01`!', 'JSON drops cents', 'CORS blocks floats'], ans: 1, exp: 'Backend looks up authoritative prices strictly from the database.' },
            { q: 'Which URL component after `#` (`https://app.dev/page#step3`) is NEVER transmitted to the HTTP server in normal browser requests?', opts: ['`pathname`', '`search` (`?q=`)', '`hash` / Fragment (`#step3`)', '`hostname`'], ans: 2, exp: 'URL fragments stay browser-local.' },
            { q: 'What command moves modified local files into Git’s Staging Area right before `git commit`?', opts: ['`git push`', '`git add <file>`', '`git pull`', '`git log`'], ans: 1, exp: '`git add` selects exact file diffs for the upcoming snapshot.' },
            { q: 'Two folders/files that should ALWAYS be listed inside `.gitignore` for JS/Node projects:', opts: ['`src/` & `README.md`', '`node_modules/` & `.env`', '`package.json` & `.gitignore`', '`index.html`'], ans: 1, exp: 'Keeps massive auto-installed deps and private env credentials out of Git history.' },
            { q: 'Why does `new URL(...)` beat naive `url.split("?")[0]` parsing?', opts: ['Shorter word', 'Handles protocols, ports, encoded queries, IPv6 brackets, and invalid syntax reliably per WHATWG spec', 'Runs CSS', 'Encrypts links'], ans: 1, exp: 'Native standard URL parser avoids regex edge-case bugs.' }
          ]
        },
        {
          id: 'cf-dns-https-browser',
          title: 'What Happens When You Type a URL (DNS -> TLS -> DOM)',
          chapterTitle: 'End-to-End Page Load: DNS, TCP/TLS & Browser Render',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['DNS Cache Resolution', 'TCP + TLS Encrypted Tunnel', 'HTML/CSS/JS Parse -> Render Tree', 'API JSON Hydration'],
          shortSummary: 'Trace the full journey from pressing Enter on a domain name through DNS lookup, TCP/TLS encryption, HTTP response, and browser DOM painting.',
          whyImportant: 'Seeing the entire browser-to-server pipeline connects Networking, DNS, TLS, and Frontend rendering into one crystal-clear mental model.',
          realWorldUse: 'Diagnosing slow page loads cleanly in Browser DevTools Network waterfall (`DNS` vs `Waiting/TTFB` vs `Download`).',
          explanation: [
            'Pressing Enter triggers a clear sequence: (1) Browser/OS/ISP **DNS** converts hostname `codepulse.dev` -> IP `76.76.21.21`; (2) Client opens **TCP/QUIC** socket & completes **TLS 1.3** handshake verifying server identity certificate; (3) Sends `GET / HTTP/2` request; (4) Server emits HTML.',
            '(5) Browser parses HTML into **DOM** and CSS into **CSSOM**, combines visible styles into the **Render Tree**, calculates pixel layout (`reflow`), paints pixels to GPU frames, and executes downloaded JavaScript.'
          ],
          howItWorks: 'Inspect DevTools Waterfall timelines phase by phase: green TTFB indicates server compute time, while gray DNS/TLS shows connection setup overhead.',
          syntax: 'DNS (Name -> IP) -> TCP/TLS Handshake -> HTTP GET -> Parse HTML/CSS -> Layout -> Paint',
          keyRules: [
            'Blocking `<script>` tags inside `<head>` without `defer`/`async` pause HTML DOM construction until script downloads & executes!',
            'Keeping first-paint CSS lean and scripts `defer`red dramatically improves user-perceived page load.',
            'HTTPS padlock proves BOTH encryption-in-transit AND domain certificate identity.'
          ],
          commonMistakes: [
            'Placing large blocking `<script src="heavy.js"></script>` in `<head>` without `defer` — delaying visible page rendering!'
          ],
          terminology: [
            { term: 'TTFB (Time to First Byte)', definition: 'Milliseconds from initial HTTP request until client receives the very first response byte from origin/CDN.' },
            { term: 'DOM & CSSOM', definition: 'In-memory browser element tree (`DOM`) and style cascade tree (`CSSOM`) merged before Layout & Paint.' },
            { term: 'Script `defer` Attribute', definition: 'Allows HTML parsing to continue in parallel and executes scripts strictly in order right before `DOMContentLoaded`.' }
          ],
          code: `function summarizeLoadWaterfall(dnsMs, tlsMs, ttfbMs, parsePaintMs) {
  const total = dnsMs + tlsMs + ttfbMs + parsePaintMs;
  const bottleneck = ttfbMs > total / 2 ? 'BACKEND_TTFB' : 'NETWORK_OR_RENDER';
  return { totalMs: total, bottleneck };
}
console.log(JSON.stringify(summarizeLoadWaterfall(15, 25, 420, 40)));`,
          expectedOutput: `{"totalMs":500,"bottleneck":"BACKEND_TTFB"}`,
          lineByLine: [
            { line: "const bottleneck = ttfbMs > total / 2 ? 'BACKEND_TTFB' : 'NETWORK_OR_RENDER';", explanation: 'Points developers immediately toward server SQL/cache fixes when TTFB dominates page latency.' }
          ],
          exercise: {
            title: 'URL Step Sequence Verifier',
            question: 'Verify the canonical ordered pipeline steps `["DNS", "TCP_TLS", "HTTP_GET", "DOM_PAINT"]` against incoming telemetry phase timestamps ensuring strict chronological order (`<=`).',
            requirements: ['Validate monotonic phase transition timings cleanly'],
            starterCode: `function isValidLoadOrder(times) {
  // Check times.dns <= times.tls <= times.http <= times.paint
}
console.log(isValidLoadOrder({ dns: 10, tls: 35, http: 180, paint: 240 }), isValidLoadOrder({ dns: 50, tls: 20, http: 100, paint: 200 }));`,
            hint: 'Return `times.dns <= times.tls && times.tls <= times.http && times.http <= times.paint`.',
            testCases: [
              { input: '', expectedOutput: 'true false' }
            ],
            solutionCode: `function isValidLoadOrder(times) {
  return times.dns <= times.tls && times.tls <= times.http && times.http <= times.paint;
}
console.log(isValidLoadOrder({ dns: 10, tls: 35, http: 180, paint: 240 }), isValidLoadOrder({ dns: 50, tls: 20, http: 100, paint: 200 }));`,
            solutionExplanation: 'TCP/TLS needs resolved DNS IP first, HTTP rides inside TLS, and DOM paints after HTTP body arrives.'
          },
          mcqs: [
            { q: 'First external step a browser resolves when visiting an uncached URL `https://example.org`:', opts: ['Paint CSS layout', 'DNS Resolution translating hostname `example.org` into an IP address', 'Run React hooks', 'Send POST form'], ans: 1, exp: 'Sockets cannot dial hostnames directly without IP addresses.' },
            { q: 'Why add `defer` to external `<script src="app.js" defer></script>` tags placed in `<head>`?', opts: ['Skips HTTPS', 'Browser downloads JS in parallel WITHOUT blocking HTML DOM parsing, executing in order once parsed', 'Deletes cookies', 'Runs CSS first'], ans: 1, exp: 'Eliminates render-blocking JS pauses smoothly.' },
            { q: 'In Browser DevTools Network timing, an `850ms` green "Waiting for server response (TTFB)" bar means optimize:', opts: ['Your monitor', 'Backend DB query / caching / edge CDN response speed (not browser CSS!)', 'Monitor brightness', 'Mouse DPI'], ans: 1, exp: 'TTFB measures server turnaround before bytes return to client.' },
            { q: 'What two trees does Chrome/Firefox combine right before computing element coordinates (`Layout/Reflow`)?', opts: ['Git tree & AVL', 'DOM (HTML elements) + CSSOM (computed style rules) -> Render Tree', 'Trie & Heap', 'AST & Stack'], ans: 1, exp: 'Visible nodes match DOM structure paired with resolved styles.' },
            { q: 'What does TLS Certificate validation stop before sending passwords over public Wi-Fi?', opts: ['CSS bugs', 'Man-in-the-Middle eavesdropping and fake coffee-shop hotspot impersonation', 'Slow RAM', 'Null pointers'], ans: 1, exp: 'Proves cryptographic server identity and encrypts wire packets.' }
          ]
        },
        {
          id: 'cf-databases-persistence',
          title: 'Why Databases Exist: Files vs Relational SQL vs NoSQL',
          chapterTitle: 'Concurrent Storage, ACID Basics & Keys',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Why Plain JSON Files Fail Multi-User Concurrency', 'Primary & Foreign Keys', 'Indexes Speeding Lookups', 'SQL Tables vs Key-Value / Document'],
          shortSummary: 'Understand why multi-user apps graduate cleanly from plain `.json` files to indexed ACID databases, and how SQL tables link cleanly via primary and foreign keys.',
          whyImportant: 'Two users editing `users.json` simultaneously overwrite each other’s changes! Real databases guarantee atomic updates, fast indexed search, and crash safety.',
          realWorldUse: 'Modeling `users` and `orders` with primary/foreign keys and choosing SQL vs Redis cache roles.',
          explanation: [
            'Plain JSON files collapse cleanly under concurrency: if Server Worker A and Worker B read `data.json`, modify separate users, and overwrite the whole file, **one worker’s edit vanishes permanently (`Lost Update`)**! Plus scanning 10 million JSON records takes seconds.',
            '**Databases** provide crash-safe concurrency control (`transactions`), B-Tree **Indexes** finding 1 user out of 10 million in milliseconds, and structured links via **Primary Keys** (unique row ID) + **Foreign Keys** (`orders.user_id -> users.id`).'
          ],
          howItWorks: 'Model core business records cleanly in normalized Relational SQL (`Postgres/SQLite`) with indexed keys; pair fast volatile session/leaderboard hot paths with in-memory Key-Value stores (`Redis`).',
          syntax: 'users(id PK, email UNIQUE)  <---  orders(id PK, user_id FK -> users.id)',
          keyRules: [
            'Never use flat rewritten JSON files as a concurrent multi-worker application database.',
            'Every child record table referencing a parent (`orders.user_id`) needs a Foreign Key index for fast joins.',
            'Indexes trade small write overhead & disk space to speed up `WHERE` searches 1,000x.'
          ],
          commonMistakes: [
            'Using SQLite file writes on ephemeral serverless containers expecting data to persist across container wipes!'
          ],
          terminology: [
            { term: 'Lost Update Anomaly', definition: 'Concurrent file/row read-modify-write overwriting a peer worker’s uncommitted or just-written change.' },
            { term: 'Primary vs Foreign Key', definition: 'Unique row identifier (`id`) vs column referencing another table’s Primary Key to preserve relational integrity.' },
            { term: 'Database Index', definition: 'Sorted lookup structure (commonly B-Tree) eliminating slow full-table scans on filtered queries.' }
          ],
          code: `function findIndexed(indexMap, key) {
  return indexMap.get(key) || 'NOT_FOUND';
}
const emailIndex = new Map([['ada@dev.io', { id: 1, role: 'eng' }], ['lin@dev.io', { id: 2, role: 'admin' }]]);
console.log(JSON.stringify(findIndexed(emailIndex, 'ada@dev.io')));`,
          expectedOutput: `{"id":1,"role":"eng"}`,
          lineByLine: [
            { line: 'indexMap.get(key)', explanation: 'Models how an index jumps directly to row data without looping across every user record.' }
          ],
          exercise: {
            title: 'Foreign Key Referential Check',
            question: 'Verify `insertOrder(order, validUserIds)` accepts `{ id: "o1", userId: "u2" }` only if `validUserIds.has(order.userId)` (`"INSERTED"` vs `"FK_VIOLATION"`).',
            requirements: ['Enforce parent existence invariant before accepting orphan child rows'],
            starterCode: `function insertOrder(order, validUserIds) {
  // Return 'INSERTED' or 'FK_VIOLATION'
}
console.log(insertOrder({ id: 'o1', userId: 'u2' }, new Set(['u1', 'u2'])), insertOrder({ id: 'o2', userId: 'u99' }, new Set(['u1', 'u2'])));`,
            hint: 'Return `validUserIds.has(order.userId) ? "INSERTED" : "FK_VIOLATION"`.',
            testCases: [
              { input: '', expectedOutput: 'INSERTED FK_VIOLATION' }
            ],
            solutionCode: `function insertOrder(order, validUserIds) {
  return validUserIds.has(order.userId) ? 'INSERTED' : 'FK_VIOLATION';
}
console.log(insertOrder({ id: 'o1', userId: 'u2' }, new Set(['u1', 'u2'])), insertOrder({ id: 'o2', userId: 'u99' }, new Set(['u1', 'u2'])));`,
            solutionExplanation: 'Foreign keys prevent dangling broken references when orders link to non-existent users.'
          },
          mcqs: [
            { q: 'Biggest flaw when two Express handlers simultaneously read `users.json`, add different users, and call `fs.writeFile("users.json")`?', opts: ['JSON runs slower', 'Last writer silently overwrites and erases the other concurrent signup (`Lost Update`)', 'Disk warms up', 'Invalid UTF-8'], ans: 1, exp: 'Databases serialize conflicting writes atomically cleanly via WAL locks/transactions.' },
            { q: 'Why add a Database Index onto `users.email` before login scale grows to 5 million users?', opts: ['Compresses strings', 'Replaces scanning all 5 million rows linearly with a ~22-step `O(log N)` B-Tree jump in <1ms', 'Deletes duplicates automatically without UNIQUE', 'Replaces HTTP'], ans: 1, exp: 'Indexed lookups turn seconds-long table scans into sub-millisecond reads.' },
            { q: 'Role of a Foreign Key constraint (`orders.user_id REFERENCES users(id)`):', opts: ['Encrypts payment', 'Prevents inserting orphan orders tied to fake/deleted non-existent `user_id` values', 'Formats CSS tables', 'Replaces primary keys'], ans: 1, exp: 'Maintains clean referential integrity across linked tables.' },
            { q: 'Why do platforms store ephemeral rate-limit counters and sessions in Redis alongside PostgreSQL?', opts: ['Postgres lacks integers', 'In-memory Redis handles tens of thousands of rapid expiring reads/writes per second without burdening persistent relational storage', 'Redis stores larger PDFs', 'No schemas'], ans: 1, exp: 'Pairs durable relational source-of-truth cleanly with volatile sub-ms caching.' },
            { q: 'What guarantees all balance transfers (`debit A + credit B`) either BOTH succeed or BOTH roll back together if power cuts mid-step?', opts: ['CSS transitions', 'Database **ACID Atomicity & Write-Ahead Log (`WAL`)** transactions', 'Git commits', 'HTTPS'], ans: 1, exp: 'ACID transactions prevent half-completed financial corruption.' }
          ]
        },
        {
          id: 'cf-apis-json-errors',
          title: 'APIs, HTTP Status Codes, Debugging & Reading Stack Traces',
          chapterTitle: 'REST Status Codes, Console Debugging & Stack Traces',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Reading Stack Traces Top-to-Bottom', 'HTTP 2xx / 4xx / 5xx Meaning', 'Binary Search Debugging (`bisect`)', 'Reproducing Bugs Minimally'],
          shortSummary: 'Decode HTTP status classes cleanly (`2xx, 4xx, 5xx`), read nested error stack traces from exact throwing frame onward, and shrink elusive bugs systematically.',
          whyImportant: 'Beginners skip straight past the exact file path and line number printed right at top of stack traces or confuse 4xx client errors with 5xx server crashes!',
          realWorldUse: 'Pinpointing throwing call sites immediately in DevTools/Node logs and triaging API failures accurately.',
          explanation: [
            'HTTP responses fall into crisp families: **`2xx`** Success (`200 OK`, `201 Created`, `204 No Content`), **`3xx`** Redirect (`301/302`), **`4xx`** Client Mistake (`400 Bad Input`, `401 Unauthenticated`, `403 Forbidden`, `404 Missing`, `429 Rate Limited`), and **`5xx`** Server Crash (`500 Internal`, `502 Bad Gateway`, `503 Unavailable`).',
            'When code throws, **read Stack Traces deliberately**: line 1 names the exception (`TypeError: Cannot read properties of undefined`), frame 1 (`at processOrder (orders.js:42:18)`) pinpoints the EXACT throwing line, and frames below trace who called it!'
          ],
          howItWorks: 'Always reproduce bugs deterministically with minimal test input FIRST, read exact file:line frames ignoring external `node_modules` noise, and inspect actual state vs assumptions.',
          syntax: '2xx OK | 4xx Client Error (fix your request/auth) | 5xx Server Crash/Timeout (fix backend!)',
          keyRules: [
            'Check `401` (Who are you — missing/expired login) vs `403` (I know you, yet you lack permission) accurately.',
            'Start debugging inside YOUR own source line in the stack trace — stop guessing blindly without checking runtime values!',
            'Change strictly ONE hypothesis at a time while verifying bug fixes.'
          ],
          commonMistakes: [
            'Panicking over 15 lines of `node_modules` internal stack trace frames instead of jumping straight to your first app file path in the trace!'
          ],
          terminology: [
            { term: 'Stack Trace', definition: 'Snapshot of active nested call frames printed top-down at an exception, pinpointing exact file, line, and column.' },
            { term: 'HTTP 401 vs 403', definition: '401 Unauthorized = unauthenticated (login needed); 403 Forbidden = authenticated yet lacking authorization rights.' },
            { term: 'Minimal Repro', definition: 'Smallest isolated input reliably reproducing a defect so fixes can be written and verified cleanly.' }
          ],
          code: `function classifyHttpStatus(code) {
  if (code >= 200 && code < 300) return 'SUCCESS';
  if (code === 401 || code === 403) return 'AUTH_CLIENT_ERR';
  if (code >= 400 && code < 500) return 'CLIENT_ERR';
  if (code >= 500) return 'SERVER_ERR';
  return 'REDIRECT_OR_INFO';
}
console.log(classifyHttpStatus(201), classifyHttpStatus(403), classifyHttpStatus(502));`,
          expectedOutput: `SUCCESS AUTH_CLIENT_ERR SERVER_ERR`,
          lineByLine: [
            { line: 'if (code === 401 || code === 403) return "AUTH_CLIENT_ERR";', explanation: 'Separates authentication/authorization rejections cleanly from server infrastructure crashes (`5xx`).' }
          ],
          exercise: {
            title: 'App Frame Extractor from Stack Trace',
            question: 'Given stack lines `["at node:internal/x", "at Router (node_modules/exp.js:9)", "at checkout (src/pay.js:42)"]`, return the FIRST line NOT inside `node:` or `node_modules` (`"at checkout (src/pay.js:42)"`).',
            requirements: ['Filter internal runtime noise cleanly to surface user code site'],
            starterCode: `function firstAppFrame(frames) {
  // Return first frame line excluding 'node:' and 'node_modules'
}
console.log(firstAppFrame(['at node:internal/x', 'at Router (node_modules/exp.js:9)', 'at checkout (src/pay.js:42)']));`,
            hint: 'Use `frames.find(f => !f.includes("node:") && !f.includes("node_modules")) || "NO_APP_FRAME"`.',
            testCases: [
              { input: '', expectedOutput: 'at checkout (src/pay.js:42)' }
            ],
            solutionCode: `function firstAppFrame(frames) {
  return frames.find(f => !f.includes('node:') && !f.includes('node_modules')) || 'NO_APP_FRAME';
}
console.log(firstAppFrame(['at node:internal/x', 'at Router (node_modules/exp.js:9)', 'at checkout (src/pay.js:42)']));`,
            solutionExplanation: 'Quickly surfaces your own source line causing crashes amidst noisy framework stacks.'
          },
          mcqs: [
            { q: 'Distinction between HTTP `401` and `403` responses:', opts: ['Identical', '`401` means unauthenticated (`missing/invalid token`); `403` means valid logged-in identity lacks permission for that action', '403 is server crash', '401 means not found'], ans: 1, exp: '401 triggers login prompt; 403 means access denied.' },
            { q: 'Your fetch API returns `502 Bad Gateway` from Nginx in front of Node. Which team investigates FIRST?', opts: ['CSS designer', 'Backend/Infra team — upstream Node process crashed, timed out, or refused proxy connection (`5xx`)', 'Browser extension team', 'SQLite client'], ans: 1, exp: '`5xx` status indicates server/upstream failure.' },
            { q: 'First step when an unfamiliar stack trace hits your console:', opts: ['Delete the file', 'Read the exception message at top + find the FIRST frame pointing into your own `src/` file and line number', 'Upgrade Node blindly', 'Ignore logs'], ans: 1, exp: 'Exact call sites eliminate minutes of blind guessing.' },
            { q: 'Why reproduce a subtle bug minimally BEFORE rewriting helper logic?', opts: ['No reason', 'Proves root trigger unambiguously and turns directly into a permanent regression unit test once fixed!', 'Shrinks HTML', 'Bypasses Git'], ans: 1, exp: 'Reproducibility confirms both diagnosis and cure.' },
            { q: 'When sending an HTTP `POST /users` that creates a brand-new user cleanly, idiomatic status code is:', opts: ['`200` or `201 Created` (with resource)', '`404 Not Found`', '`500 Internal Error`', '`302`'], ans: 0, exp: '`201 Created` signals new persistent resource creation.' }
          ]
        }
      ]
    },
    {
      id: 'cf-m4-everyday-craft',
      title: 'Module 4: Developer Tooling, Regex, Async & Reliability Basics',
      description: 'Read practical Regular Expressions safely, understand synchronous vs async `Promise` flows, handle null/edge errors, and organize modular code cleanly.',
      topics: [
        {
          id: 'cf-regex-text-processing',
          title: 'Practical Regular Expressions & Backtracking Safety',
          chapterTitle: 'Regex Patterns, Capture Groups & ReDoS Pitfalls',
          difficulty: 'Intermediate',
          estimatedMinutes: 17,
          subtopics: ['Character Classes & Quantifiers', 'Anchors (`^`, `$`, `\\b`)', 'Capture Groups `(?:...)`', 'Catastrophic ReDoS Avoidance'],
          shortSummary: 'Parse emails, slugs, and log lines cleanly using anchors `^/$` and non-greedy quantifiers — while dodging nested `(a+)+` Regular Expression Denial-of-Service hangs.',
          whyImportant: 'Omitting `^` and `$` lets `"hello123"` pass digits-only tests, while nested quantifiers `(a+)+` freeze JavaScript servers permanently on malformed inputs!',
          realWorldUse: 'Validating alphanumeric usernames/slugs cleanly and extracting structured log tags.',
          explanation: [
            '**Anchors** lock boundaries: `^\\d+$` ensures the ENTIRE string contains strictly digits (`"abc123"` passes `/\\d+/` without anchors!). Non-capturing `(?:...)` groups avoid extra array captures cleanly.',
            'Warning (**ReDoS**): nested overlapping quantifiers like `/^(a+)+$/` take exponential `2^N` steps backtracking when fed `"aaaaaaaaaaaaaaaaaaaa!"` — freezing single-threaded Node/browsers! Keep regex quantifiers linear and unnested.'
          ],
          howItWorks: 'Always anchor full-string format validations with `^...$`, prefer native string/URL parsers over giant complex regexes, and avoid nested repeating `+`/`*` sub-groups.',
          syntax: '/^[a-z0-9-]+$/   // Strictly lowercase URL slug from start ^ to end $!',
          keyRules: [
            'Use `^` (start) and `$` (end) on validation regexes so partial matches don’t slip invalid characters past.',
            'Remember JavaScript stateful `/.../g` regex mutates `.lastIndex` between `.test()` calls — NEVER attach `g` flag onto repeated `.test()` validators!',
            'Avoid nested quantifiers like `(x+)+` (`ReDoS` CPU lockup risk).'
          ],
          commonMistakes: [
            'Declaring `const re = /^\\d+$/g;` globally with `/g` and calling `re.test("123")` twice (`true`, then `false`! Because `lastIndex` advanced to 3!).'
          ],
          terminology: [
            { term: 'Regex Anchor (`^` / `$`)', definition: 'Zero-width boundary assertion pinning matching cleanly to string start `^` and end `$`.' },
            { term: 'ReDoS (Regex Denial of Service)', definition: 'Exponential catastrophic backtracking triggered by crafted inputs hitting nested ambiguous quantifiers like `(a+)+`.' },
            { term: '`lastIndex` `/g` Bug', definition: 'Stateful cursor mutation causing repeated `.test()` calls on a global regex to alternate falsely.' }
          ],
          code: `const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
console.log(SLUG_RE.test('intro-to-js'), SLUG_RE.test('bad_slug!'), SLUG_RE.test('-leading'));`,
          expectedOutput: `true false false`,
          lineByLine: [
            { line: '/^[a-z0-9]+(?:-[a-z0-9]+)*$/', explanation: 'Safely matches hyphenated alphanumeric slugs with zero ambiguous ReDoS backtracking or global `g` state.' }
          ],
          exercise: {
            title: 'Stateful `/g` Trap Fixer & Digit Checker',
            question: 'Write `isPureDigits(s)` checking strictly `>= 1` ASCII digits `0–9` across the entire string (`"042" -> true`, `"42a" -> false`, `"" -> false`).',
            requirements: ['Use safe un-flagged `^...$` validation'],
            starterCode: `function isPureDigits(s) {
  // Validate full string is non-empty digits 0-9 only
}
console.log(isPureDigits('042'), isPureDigits('42a'), isPureDigits(''));`,
            hint: 'Test `/^\\d+$/.test(s)` (avoiding `g`!).',
            testCases: [
              { input: '', expectedOutput: 'true false false' }
            ],
            solutionCode: `function isPureDigits(s) {
  return /^\\d+$/.test(s);
}
console.log(isPureDigits('042'), isPureDigits('42a'), isPureDigits(''));`,
            solutionExplanation: 'Full-line anchors without `/g` guarantee reliable pure validation across repeated calls.'
          },
          mcqs: [
            { q: 'Why does `const re = /\\d+/g; re.test("12"); re.test("12");` return `true` then `false`?', opts: ['JS engine caches errors', 'Global `/g` advances stateful `re.lastIndex` past the string end on the first `.test()`, starting mid-string on call 2!', 'Digits expire', 'Regex syntax bug'], ans: 1, exp: 'Never attach `/g` to validation `.test()` regular expressions.' },
            { q: 'Why does `/[0-9]+/.test("123abc")` mistakenly return `true` when checking digits-only?', opts: ['`[0-9]` allows letters', 'Without `^` and `$` anchors, regex matches strictly the substring `"123"` and ignores `"abc"`!', 'Missing `i` flag', 'Overflow'], ans: 1, exp: 'Wrap full validation tests inside `^...$` cleanly.' },
            { q: 'What triggers catastrophic ReDoS CPU lockup on `/^(a+)+$/` given `"aaaaaaaaaaaaaaaaaaaa!"`?', opts: ['Stack overflow only', 'Exponential `2^N` ways to partition repeating `a` groups backtracking before noticing `!` cannot match', 'UTF-8 mismatch', 'RAM leak'], ans: 1, exp: 'Avoid nested ambiguous quantifiers on untrusted input.' },
            { q: 'When parsing HTML tags or user URLs, why avoid writing giant clever regexes instead of standard DOM/`new URL()` parsers?', opts: ['Regex fails ASCII', 'Nested HTML/URL corner cases defeat naive regexes consistently whereas compliant parsers enforce spec cleanly', 'Slower disk', 'Breaks UTF-8'], ans: 1, exp: 'Reach for native structured parsers before fragile regex approximations.' },
            { q: 'What does `\\b` represent in `/\\bcat\\b/`?', opts: ['Literal letter b', 'Word boundary matching `"the cat sat"` while rejecting `"caterpillar"`', 'Backspace escape', 'Newline'], ans: 1, exp: 'Boundary assertions isolate standalone words cleanly.' }
          ]
        },
        {
          id: 'cf-async-promises-failures',
          title: 'Synchronous vs Asynchronous Execution & Error Handling',
          chapterTitle: 'Callbacks, Async/Await & Defensive Error Handling',
          difficulty: 'Beginner',
          estimatedMinutes: 17,
          subtopics: ['Blocking vs Non-Blocking Flows', 'Async Execution Order', 'Guard Checks (`null`/`undefined`)', 'Never Swallow Exceptions Silently'],
          shortSummary: 'Trace asynchronous execution order cleanly, guard missing optional values gracefully, and write descriptive error handling without empty `catch {}` black holes.',
          whyImportant: 'Empty `catch (e) {}` blocks hide broken migrations and failing APIs silently in production for months before users scream!',
          realWorldUse: 'Writing safe fallback fetches with error logging and null-safe optional chains (`user?.profile?.city`).',
          explanation: [
            'Programs don’t wait idle while waiting on networks/timers — **Asynchronous (`Promise` / `async-await`)** callbacks queue onto the Microtask/Event queue and resume once responses land cleanly.',
            'Handle failures intentionally: check optional/missing fields safely (`?.` and `??`), log contextual errors when catching unexpected faults, and NEVER write empty `catch {}` blocks suppressing silent corruption!'
          ],
          howItWorks: 'Validate inputs upfront, provide crisp fallbacks (`?? "Guest"`) for benign missing defaults, and log or rethrow unexpected I/O failures with diagnostic context.',
          syntax: 'Nullish Coalescing: count ?? 0   // Keeps legitimate 0 or "" unlike || 0!\nError Rule: catch (err) { logger.error({ err, orderId }); throw err; }',
          keyRules: [
            'Use Nullish Coalescing (`??`) rather than logical OR (`||`) whenever `0`, `false`, or `""` is a valid legitimate value!',
            'Never leave empty `catch {}` blocks hiding unexpected bugs — always log or handle explicitly.',
            'Remember `0 || 10` returns `10` accidentally, whereas `0 ?? 10` preserves `0` cleanly!'
          ],
          commonMistakes: [
            'Writing `const discount = user.discount || 10;` when `user.discount === 0` — charging a `10` fallback instead of `0`!'
          ],
          terminology: [
            { term: 'Nullish Coalescing (`??`)', definition: 'Fallback operator triggering ONLY on `null` or `undefined`, preserving valid `0`, `""`, and `false` values.' },
            { term: 'Silent Error Swallowing', definition: 'Catching exceptions and ignoring them completely without logging, masking broken logic in production.' }
          ],
          code: `function resolveConfig(cfg) {
  const retries = cfg?.retries ?? 3; // Preserves explicit retries: 0!
  const legacyBad = cfg?.retries || 3;
  return { safeRetries: retries, bugOrRetries: legacyBad };
}
console.log(JSON.stringify(resolveConfig({ retries: 0 })));`,
          expectedOutput: `{"safeRetries":0,"bugOrRetries":3}`,
          lineByLine: [
            { line: 'const retries = cfg?.retries ?? 3;', explanation: 'Honors explicit `retries: 0` cleanly while still defaulting `null`/`undefined` to `3`!' }
          ],
          exercise: {
            title: 'Safe Deep Optional Extractor',
            question: 'Given nullable nested object `profile`, return `profile?.address?.zip ?? "UNSET"` cleanly without crashing if `profile` or `address` is missing.',
            requirements: ['Pair optional chaining `?.` with `??` default safely'],
            starterCode: `function getZip(profile) {
  // Safely extract zip or return 'UNSET'
}
console.log(getZip({ address: { zip: '94107' } }), getZip({}), getZip(null));`,
            hint: 'Return `profile?.address?.zip ?? "UNSET"`.',
            testCases: [
              { input: '', expectedOutput: '94107 UNSET UNSET' }
            ],
            solutionCode: `function getZip(profile) {
  return profile?.address?.zip ?? 'UNSET';
}
console.log(getZip({ address: { zip: '94107' } }), getZip({}), getZip(null));`,
            solutionExplanation: 'Prevents `Cannot read properties of undefined` crashes on optional API fields.'
          },
          mcqs: [
            { q: 'Why prefer `const qty = input.qty ?? 1;` over `const qty = input.qty || 1;` in shopping carts?', opts: ['Faster math', 'With `||`, passing `qty = 0` (`falsy`) silently becomes `1`, whereas `??` only defaults `null`/`undefined`!', 'Avoids JSON errors', 'Handles negatives'], ans: 1, exp: '`??` respects legitimate falsy `0`, `""`, and `false` inputs cleanly.' },
            { q: 'Worst debugging anti-pattern inside `try { saveOrder(); } catch (e) {}`:', opts: ['Logging `e` with context', 'Swallowing exceptions silently with an empty `catch` block so broken writes vanish undetected!', 'Rethrowing', 'Returning 500'], ans: 1, exp: 'Errors should either recover intentionally with clear fallback OR log & bubble cleanly.' },
            { q: 'What does `await Promise.all([fetchUsers(), fetchPlans()])` improve over two sequential `await` lines?', opts: ['No change', 'Starts both independent network requests concurrently, cutting total wait roughly in half!', 'Skips errors', 'Runs on GPU'], ans: 1, exp: 'Parallelizing independent awaits avoids wasted sequential round-trip time.' },
            { q: 'If one promise inside `Promise.all([a, b, c])` rejects and `a, b` represent non-critical widgets, which combinator settles ALL results (`fulfilled` + `rejected`) without aborting early?', opts: ['`Promise.race`', '`Promise.allSettled`', '`Promise.resolve`', '`setTimeout`'], ans: 1, exp: '`allSettled` inspects individual success/failure outcomes cleanly.' },
            { q: 'Optional chaining `user?.settings?.theme` throws a TypeError ONLY when:', opts: ['`user` is `null`', '`user.settings` is `undefined`', 'Never for missing `null/undefined` properties — returns `undefined` safely unless invoking non-function value as `()`!', 'Empty string'], ans: 2, exp: 'Short-circuits safely to `undefined` across null/undefined properties.' }
          ]
        },
        {
          id: 'cf-modularity-testing-mindset',
          title: 'Functions, Pure Logic Separation & Writing Your First Tests',
          chapterTitle: 'Pure Helpers, Edge Verification & Clean Structure',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Separating Pure Math From I/O', 'Descriptive Naming & Small Functions', 'Arrange-Act-Assert Tests', 'Catching Off-By-One Errors'],
          shortSummary: 'Organize messy scripts cleanly by extracting pure testable helpers separate from DOM/network I/O, using Arrange-Act-Assert checks to lock down edge cases.',
          whyImportant: 'Mixing DOM manipulation, fetch calls, and tax formulas inside one 200-line click handler makes code nearly impossible to test or reuse anywhere else.',
          realWorldUse: 'Writing small pure utility modules tested via `assert.strictEqual` or Vitest/Jest in 2 seconds.',
          explanation: [
            'Keep core calculations **Pure** (same inputs -> identical return value, zero hidden global mutations or direct DOM/DB calls). Separate the messy outer "I/O shell" (`read DOM / call API -> call pure computeTotal() -> render UI`) cleanly!',
            'Structure every unit test cleanly as **Arrange** (setup input) -> **Act** (call function once) -> **Assert** (compare actual output against expected value, covering 1 normal case + 2 edge cases).'
          ],
          howItWorks: 'Extract complex nested logic into small descriptive pure functions (`calculateTax`, `isEligible`), return data rather than mutating globals, and write tiny self-verifying test assertions.',
          syntax: '// Arrange -> Act -> Assert\nconst total = computeCart([10, 20], 0.1); // Pure, zero DOM!\nif (total !== 33) throw new Error("Fail");',
          keyRules: [
            'Pure helper functions should neither depend on hidden global variables nor mutate caller inputs unexpectedly.',
            'Keep functions short and single-purpose with shallow early returns.',
            'Test boundary numbers (`0`, empty `[]`, `exact threshold`) on every calculation helper.'
          ],
          commonMistakes: [
            'Reading `document.getElementById("qty").value` directly inside calculation math — breaking automated terminal/Vitest tests completely!'
          ],
          terminology: [
            { term: 'Pure Function', definition: 'Deterministic function whose return depends strictly on arguments with zero external mutations or I/O side effects.' },
            { term: 'Arrange-Act-Assert (AAA)', definition: 'Clean three-step unit test layout preparing inputs, executing target behavior, and asserting exact outcome.' }
          ],
          code: `function calcDiscountedPrice(cents, pctOff) {
  if (cents <= 0 || pctOff <= 0) return Math.max(0, cents);
  const clamped = Math.min(100, pctOff);
  return Math.round(cents * (100 - clamped) / 100);
}
// Self-verifying AAA checks:
const tests = [
  calcDiscountedPrice(1000, 20) === 800,
  calcDiscountedPrice(1000, 0) === 1000,
  calcDiscountedPrice(500, 150) === 0
];
console.log('Tests passed:', tests.every(Boolean));`,
          expectedOutput: `Tests passed: true`,
          lineByLine: [
            { line: 'const clamped = Math.min(100, pctOff);', explanation: 'Prevents rogue >100% discounts from turning invoice totals negative!' }
          ],
          exercise: {
            title: 'Pure Unit-Test Assertion Harness',
            question: 'Implement pure `clamp(val, min, max)` and return `"PASS"` only when all 3 cases (`(5,0,10)->5`, `(-3,0,10)->0`, `(42,0,10)->10`) match.',
            requirements: ['Implement pure math helper and run inline AAA verification'],
            starterCode: `function clamp(val, min, max) {
  // Keep val cleanly inside [min, max]
}
const ok = clamp(5, 0, 10) === 5 && clamp(-3, 0, 10) === 0 && clamp(42, 0, 10) === 10;
console.log(ok ? 'PASS' : 'FAIL');`,
            hint: 'Return `Math.min(max, Math.max(min, val))`.',
            testCases: [
              { input: '', expectedOutput: 'PASS' }
            ],
            solutionCode: `function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}
const ok = clamp(5, 0, 10) === 5 && clamp(-3, 0, 10) === 0 && clamp(42, 0, 10) === 10;
console.log(ok ? 'PASS' : 'FAIL');`,
            solutionExplanation: 'Clamping prevents UI sliders and pagination indices from escaping bounds silently.'
          },
          mcqs: [
            { q: 'Why keep business math like `calcShipping(items, tier)` free of `document.getElementById` calls?', opts: ['DOM runs faster', 'Pure functions run directly in Vitest/Node unit tests without needing a live browser DOM and reuse cleanly on backend APIs!', 'Shorter strings', 'Avoids numbers'], ans: 1, exp: 'Separating logic from I/O maximizes portability and fast testing.' },
            { q: 'Three classic structural phases inside every clean unit test:', opts: ['Start -> Run -> Delete', 'Arrange -> Act -> Assert', 'Compile -> Sleep -> Print', 'Fetch -> Mutate -> Ignore'], ans: 1, exp: 'Consistent AAA structure makes test failures instantly readable.' },
            { q: 'Property defining a **Pure Function**:', opts: ['No parameters', 'Identical arguments always produce identical output with zero observable external side effects', 'Uses recursion', 'Mutates inputs'], ans: 1, exp: 'Deterministic purity eliminates hidden state bugs.' },
            { q: 'Which check fails silently if `percentage` exceeds `100` without clamping?', opts: ['Loops infinitely', '`price * (1 - pct/100)` becomes negative, crediting money BACK to customers on bad coupon codes!', 'NaN division', 'Slow GC'], ans: 1, exp: 'Always enforce valid domain bounds (`0..100`).' },
            { q: 'Best practice for shared array arguments inside utility helpers (`topThree(scores)`):', opts: ['Call `scores.sort()` directly mutating caller’s state', 'Clone `[...scores].sort(...)` so callers aren’t surprised by unexpected side-effect reordering', 'Clear input', 'Return undefined'], ans: 1, exp: 'Respecting caller immutability stops subtle aliasing bugs.' }
          ]
        },
        {
          id: 'cf-git-branches-merge',
          title: 'Git Branching, Pull Requests & Resolving Merge Conflicts',
          chapterTitle: 'Feature Branches, Diffs & Clean Conflict Resolution',
          difficulty: 'Beginner',
          estimatedMinutes: 16,
          subtopics: ['Branch Pointers', 'Clean Commit Messages', 'Conflict Markers (`<<<<<<<`)', 'Why Never Push Directly Broken Code to Main'],
          shortSummary: 'Branch safely off `main` for new experiments, open readable Pull Requests, and resolve `<<<<<<< HEAD` merge conflict markers calmly without losing work.',
          whyImportant: 'Beginners accidentally commit broken half-finished work straight onto shared `main` or delete conflict markers blindly destroying teammate changes!',
          realWorldUse: 'Creating feature branches (`git switch -c fix/nav`), pulling latest trunk, and keeping PR commits clean.',
          explanation: [
            'A Git **Branch** is simply a tiny movable pointer to a commit snapshot (`nearly zero disk overhead!`). Creating `git switch -c feat/search` lets you experiment and commit freely without touching stable `main`.',
            'When two teammates edit identical lines, Git pauses the merge inserting explicit **`<<<<<<< HEAD`**, **`=======`**, and **`>>>>>>> origin/main`** markers — keep the valid combined code cleanly, strip all three marker lines, run tests, and finish `git commit`!'
          ],
          howItWorks: 'Inspect `git status` and `git diff` prior to every commit so stray debug files never sneak in, and run project tests immediately after solving conflicts.',
          syntax: 'git switch -c feat/cart  -> edit -> git add -p -> git commit -m "Fix cart rounding"\nConflict markers: <<<<<<< (yours) | ======= | >>>>>>> (incoming) -> KEEP CLEAN CODE, DELETE MARKERS!',
          keyRules: [
            'Always strip ALL three Git conflict marker lines (`<<<<<<<`, `=======`, `>>>>>>>`) cleanly before committing.',
            'Run your build/test suite right after resolving any merge conflict before pushing.',
            'Check `git status` and `git diff` prior to committing so secrets or stray logs stay out.'
          ],
          commonMistakes: [
            'Leaving stray `>>>>>>> main` conflict marker text inside `.ts`/`.json` files and pushing broken syntax!'
          ],
          terminology: [
            { term: 'Feature Branch', definition: 'Isolated development pointer off `main` protecting shared teammates from work-in-progress breakages.' },
            { term: 'Merge Conflict Markers', definition: 'Explicit textual annotations (`<<<<<<<`, `=======`, `>>>>>>>`) demarcating overlapping edits requiring human reconciliation.' }
          ],
          code: `function hasUnresolvedConflictMarkers(sourceText) {
  return /^(<{7}|={7}|>{7})/m.test(sourceText);
}
console.log(hasUnresolvedConflictMarkers('const x = 1;\\n<<<<<<< HEAD\\nconst y = 2;'));
console.log(hasUnresolvedConflictMarkers('const x = 1;\\nconst y = 2;'));`,
          expectedOutput: `true
false`,
          lineByLine: [
            { line: '/^(<{7}|={7}|>{7})/m.test(sourceText)', explanation: 'Catches accidental leftover Git conflict markers cleanly in CI pre-commit lints.' }
          ],
          exercise: {
            title: 'Keep-Incoming Conflict Resolver Helper',
            question: 'Given array of diff lines containing `["a", "<<<<<<< HEAD", "old", "=======", "new", ">>>>>>> main", "b"]`, resolve strictly keeping the incoming side (`"new"`) cleanly (`["a", "new", "b"]`).',
            requirements: ['Strip markers cleanly and retain chosen incoming block lines'],
            starterCode: `function takeIncoming(lines) {
  // Keep lines outside conflicts plus lines strictly between ======= and >>>>>>>
}
console.log(takeIncoming(['a', '<<<<<<< HEAD', 'old', '=======', 'new', '>>>>>>> main', 'b']).join(','));`,
            hint: 'Track `mode = "OUT" | "OURS" | "THEIRS"`; switch modes on markers and keep `"OUT"` and `"THEIRS"`.',
            testCases: [
              { input: '', expectedOutput: 'a,new,b' }
            ],
            solutionCode: `function takeIncoming(lines) {
  let mode = 'OUT';
  const out = [];
  for (const l of lines) {
    if (l.startsWith('<<<<<<<')) { mode = 'OURS'; continue; }
    if (l.startsWith('=======')) { mode = 'THEIRS'; continue; }
    if (l.startsWith('>>>>>>>')) { mode = 'OUT'; continue; }
    if (mode !== 'OURS') out.push(l);
  }
  return out;
}
console.log(takeIncoming(['a', '<<<<<<< HEAD', 'old', '=======', 'new', '>>>>>>> main', 'b']).join(','));`,
            solutionExplanation: 'Automates clean marker removal (`theirs` strategy) without leaving broken marker artifacts.'
          },
          mcqs: [
            { q: 'Why create a dedicated branch (`git switch -c feat/login`) instead of editing straight on shared `main`?', opts: ['Saves RAM', 'Keeps `main` cleanly deployable while allowing messy WIP commits and peer PR review safely', 'Git bans `main` edits', 'Compresses files'], ans: 1, exp: 'Isolated branches enable parallel feature work without breaking production trunk.' },
            { q: 'Between `<<<<<<< HEAD` and `=======` inside a Git conflict sits:', opts: ['Remote GitHub code only', 'YOUR current branch edits (`HEAD`), whereas incoming branch edits sit below `=======` down to `>>>>>>>`', 'Deleted logs', 'Tests'], ans: 1, exp: 'Head sits on top; merged branch sits below.' },
            { q: 'Crucial check right AFTER manually editing a Git merge conflict before running `git push`:', opts: ['Delete `.git` folder', 'Confirm zero `<<<<<<<`/`=======`/`>>>>>>>` markers remain AND run build/tests locally!', 'Force rebase blindly', 'Rename files'], ans: 1, exp: 'Syntactically valid conflict edits can still break runtime logic cleanly.' },
            { q: 'Command showing exact unstaged line edits across tracked files BEFORE running `git add`:', opts: ['`git clone`', '`git diff`', '`git init`', '`git branch`'], ans: 1, exp: 'Reviewing `git diff` catches forgotten console logs cleanly.' },
            { q: 'Why keep each Git commit small and focused on ONE logical change with a clear message?', opts: ['Shorter log list only', 'Makes `git bisect` bug hunting, code review, and targeted `git revert` clean and painless!', 'Required by HTTP', 'Faster CPU'], ans: 1, exp: 'Atomic commits turn rollbacks and debugging into 10-second operations.' }
          ]
        },
        {
          id: 'cf-packages-envs-tooling',
          title: 'Package Managers, Virtual Environments & Dependency Versions',
          chapterTitle: 'npm/pip Environments, SemVer (`^` vs `~`) & Lockfiles',
          difficulty: 'Beginner',
          estimatedMinutes: 15,
          subtopics: ['Why "It Works On My Machine" Fails', 'npm / pip Virtual Environments', 'Lockfiles vs Version Ranges', 'Running Scripts Cleanly'],
          shortSummary: 'Eliminate "Works on my machine!" dependency surprises using isolated project environments, lockfiles, and understanding `^` vs `~` version specs.',
          whyImportant: 'Installing libraries globally (`pip install` / `npm -g`) causes Project A (`v1`) and Project B (`v2`) to clash constantly on the same developer laptop!',
          realWorldUse: 'Using local `node_modules` / Python `.venv` isolation and `npm ci` deterministic lockfiles.',
          explanation: [
            'Two projects on your computer often require conflicting library versions (`React 17` vs `React 19`). Project-local dependency folders (`node_modules/` in JS, `.venv` in Python) isolate every repo cleanly so upgrading Project A never breaks Project B!',
            'Inside `package.json`, **`^1.2.3`** allows minor+patch upgrades (`<2.0.0`), **`~1.2.3`** allows strictly patch fixes (`<1.3.0`), while committed **`package-lock.json`** guarantees every teammate and CI runner installs bit-identical builds.'
          ],
          howItWorks: 'Run project-scoped CLIs (`npx` / `npm run script`), avoid global `-g` installs for project deps, and always commit lockfiles for apps.',
          syntax: '"~1.2.3" -> >=1.2.3 <1.3.0 (patch only)\n"^1.2.3" -> >=1.2.3 <2.0.0 (minor + patch)\n"1.2.3"  -> exact pinned version',
          keyRules: [
            'Keep libraries inside per-project dependencies (`package.json` / `venv`), not globally across the OS.',
            'Never put `package-lock.json` inside `.gitignore` for web applications.',
            'Run `npm run ...` scripts cleanly so exact local project binary versions run instead of random global installs.'
          ],
          commonMistakes: [
            'Installing `vite` or `typescript` strictly with `npm install -g` instead of `devDependencies` — breaking teammates immediately upon `git clone`!'
          ],
          terminology: [
            { term: 'Caret Range (`^1.2.3`)', definition: 'SemVer specifier allowing backwards-compatible MINOR and PATCH updates strictly below MAJOR `2.0.0`.' },
            { term: 'Tilde Range (`~1.2.3`)', definition: 'Stricter SemVer specifier allowing strictly bugfix PATCH bumps below MINOR `1.3.0`.' },
            { term: 'Virtual Environment / Local Modules', definition: 'Per-project isolated dependency store preventing cross-project library version clashes.' }
          ],
          code: `function matchesTilde(base, cand) {
  const [a, b, c] = base.split('.').map(Number);
  const [x, y, z] = cand.split('.').map(Number);
  return x === a && y === b && z >= c;
}
console.log('~1.2.3 vs 1.2.9:', matchesTilde('1.2.3', '1.2.9'), '| vs 1.3.0:', matchesTilde('1.2.3', '1.3.0'));`,
          expectedOutput: `~1.2.3 vs 1.2.9: true | vs 1.3.0: false`,
          lineByLine: [
            { line: 'return x === a && y === b && z >= c;', explanation: 'Tilde `~` pins both MAJOR and MINOR, accepting solely PATCH upgrades.' }
          ],
          exercise: {
            title: 'Project Binary Portability Audit',
            question: 'Return `"PORTABLE"` if build tool exists in `"devDependencies"` OR `"dependencies"`, else `"MISSING_LOCAL_DEP"`.',
            requirements: ['Verify project dependency reproducibility across fresh clones'],
            starterCode: `function checkLocalTool(pkgJson, tool) {
  // Check pkgJson.devDependencies[tool] or pkgJson.dependencies[tool]
}
console.log(checkLocalTool({ devDependencies: { vite: '^5.0.0' }, dependencies: {} }, 'vite'));
console.log(checkLocalTool({ devDependencies: {}, dependencies: {} }, 'vite'));`,
            hint: 'Return `Boolean(pkgJson.devDependencies?.[tool] || pkgJson.dependencies?.[tool]) ? "PORTABLE" : "MISSING_LOCAL_DEP"`.',
            testCases: [
              { input: '', expectedOutput: 'PORTABLE\nMISSING_LOCAL_DEP' }
            ],
            solutionCode: `function checkLocalTool(pkgJson, tool) {
  const has = Boolean(pkgJson.devDependencies?.[tool] || pkgJson.dependencies?.[tool]);
  return has ? 'PORTABLE' : 'MISSING_LOCAL_DEP';
}
console.log(checkLocalTool({ devDependencies: { vite: '^5.0.0' }, dependencies: {} }, 'vite'));
console.log(checkLocalTool({ devDependencies: {}, dependencies: {} }, 'vite'));`,
            solutionExplanation: 'Fresh clones only work reliably when build tools live explicitly inside project manifest files.'
          },
          mcqs: [
            { q: 'Why put `typescript`, `eslint`, and `vite` inside `package.json` `devDependencies` instead of relying on global `npm install -g`?', opts: ['No reason', 'Every cloned machine & CI runner gets exact matching project versions reproducibly without global clashes!', 'Makes runtime larger in prod', 'Bypasses Git'], ans: 1, exp: 'Self-contained project tooling ends "works on my machine" breaks.' },
            { q: 'Which SemVer range permits `1.5.0` as an upgrade over `"1.2.3"`: `"^1.2.3"` or `"~1.2.3"`?', opts: ['Only `~1.2.3`', 'Only `^1.2.3` (`~1.2.3` caps strictly `<1.3.0`, whereas `^` accepts `<2.0.0`)', 'Neither', 'Both'], ans: 1, exp: 'Caret unlocks minor features; Tilde locks to patches.' },
            { q: 'Main role of Python `.venv` or Node `node_modules` isolation per project:', opts: ['Encrypts source code', 'Lets Project A use library `v1` and Project B use `v4` side by side with zero conflict', 'Doubles SSD storage', 'Disables DNS'], ans: 1, exp: 'Per-project dependency trees isolate version upgrades cleanly.' },
            { q: 'Why keep `node_modules/` OUT of Git (`.gitignore`) while keeping `package-lock.json` IN Git?', opts: ['`package-lock.json` takes 50 GB', '`node_modules/` contains tens of thousands of reinstallable files, whereas tiny `package-lock.json` guarantees exact reproducible reinstalls!', 'Git rejects JSON', 'No difference'], ans: 1, exp: 'Reproducible manifests without repo bloat!' },
            { q: 'Command installing exact locked versions inside CI pipelines without modifying `package-lock.json`:', opts: ['`npm update --force`', '`npm ci`', '`npm audit fix --force`', '`rm package.json`'], ans: 1, exp: '`npm ci` installs cleanly straight from the committed lockfile.' }
          ]
        }
      ]
    },
    {
      id: 'cf-m5-projects-interview',
      title: 'Module 5: Core CS Capstone Tools & Foundational Interviews',
      description: 'Build a real binary/UTF-8/color explorer, URL + config validator, and ace junior-to-mid developer fundamentals interviews.',
      topics: [
        {
          id: 'cf-proj-binary-utf8-inspector',
          title: 'Project: Multi-Base Binary, Hex & UTF-8 Inspector CLI',
          chapterTitle: 'Capstone: Bit/Hex/Octal & UTF-8 Byte Analyzer',
          difficulty: 'Beginner',
          estimatedMinutes: 20,
          subtopics: ['Base 2/8/10/16 Conversion', 'UTF-8 Exact Byte Sizing', 'Unix Permission Rwx Formatting'],
          shortSummary: 'Build a compact foundational toolkit converting integers across Binary/Octal/Hex, formatting `#RRGGBB` channels, and computing true UTF-8 byte lengths.',
          whyImportant: 'Unifies data representation fundamentals into one concrete developer utility.',
          realWorldUse: 'Inspecting low-level bit flags, Unix file permissions, and wire string sizes cleanly.',
          explanation: [
            'Combining Base-2, Base-8 (`rwx`), Base-16 (`#RRGGBB`), and true `TextEncoder` UTF-8 sizing demystifies how every application stores numbers and text underneath.',
            'Seeing both JS UTF-16 code units vs real UTF-8 wire bytes side by side reinforces encoding mastery.'
          ],
          howItWorks: 'Compose pure base-formatting and byte-counting utilities printing consistent structured summaries.',
          syntax: 'n.toString(2/8/16) + TextEncoder().encode(str).length',
          keyRules: [
            'Pad fixed binary/hex views (`padStart`) cleanly for crisp alignment.',
            'Measure real serialized bytes via `TextEncoder` before enforcing byte limits.'
          ],
          commonMistakes: [
            'Confusing `.length` UTF-16 code units with wire UTF-8 bytes on internationalized text.'
          ],
          terminology: [
            { term: 'Base Conversion Inspector', definition: 'Formatting identical binary hardware values simultaneously in binary, octal, decimal, and hex.' }
          ],
          code: `function inspectData(num, modeOctal, text) {
  const bin = num.toString(2).padStart(8, '0');
  const hex = '0x' + num.toString(16).toUpperCase().padStart(2, '0');
  const perm = modeOctal.split('').map(d => ((d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-'))).join('');
  const utf8Len = new TextEncoder().encode(text).length;
  return \`num:\${num} bin:\${bin} hex:\${hex} perm:\${perm} utf8Bytes:\${utf8Len}\`;
}
console.log(inspectData(42, '755', 'OK 🚀'));`,
          expectedOutput: `num:42 bin:00101010 hex:0x2A perm:rwxr-xr-x utf8Bytes:7`,
          lineByLine: [
            { line: "const utf8Len = new TextEncoder().encode(text).length;", explanation: 'Counts `O(1) + K(1) + space(1) + 🚀(4) = 7` real UTF-8 bytes vs JS `.length === 5`.' }
          ],
          exercise: {
            title: 'RGB Integer Packer',
            question: 'Pack `r = 59, g = 130, b = 246` into uppercase hex `"#3B82F6"` cleanly using `(16).padStart(2, "0")`.',
            requirements: ['Convert 3 byte channels into zero-padded 6-char hex string'],
            starterCode: `function rgbToHex(r, g, b) {
  // Format '#RRGGBB' uppercase
}
console.log(rgbToHex(59, 130, 246));`,
            hint: 'Map `[r, g, b].map(v => v.toString(16).toUpperCase().padStart(2, "0")).join("")`.',
            testCases: [
              { input: '', expectedOutput: '#3B82F6' }
            ],
            solutionCode: `function rgbToHex(r, g, b) {
  return '#' + [r, g, b].map(v => v.toString(16).toUpperCase().padStart(2, '0')).join('');
}
console.log(rgbToHex(59, 130, 246));`,
            solutionExplanation: 'Standard serialization matching CSS and graphics hex color conventions.'
          },
          mcqs: [
            { q: 'Why does `"OK 🚀"` occupy `7` UTF-8 bytes even though `"OK 🚀".length` in JavaScript equals `5`?', opts: ['Space costs 3 bytes', '`🚀` uses 2 UTF-16 code units in JS yet encodes as 4 UTF-8 wire bytes (`1+1+1+4 = 7`)', 'UTF-8 strips ASCII', 'Browser adds nulls'], ans: 1, exp: 'Supplementary emojis always count differently in UTF-16 vs UTF-8.' },
            { q: 'Hex representation of decimal `42` (`0010 1010` binary):', opts: ['`0x42`', '`0x2A`', '`0x3C`', '`0x1F`'], ans: 1, exp: 'Upper nibble `0010 = 2`, lower `1010 = 10 (A)`.' },
            { q: 'Which Unix octal mode gives owner full `rwx`, group read+exec `r-x`, others none `---`?', opts: ['`755`', '`750`', '`644`', '`700`'], ans: 1, exp: '`7 = rwx`, `5 = r-x`, `0 = ---`.' },
            { q: 'Without `.padStart(2, "0")`, `rgbToHex(0, 15, 255)` breaks cleanly as:', opts: ['`#000FFF`', '`#0FFF` (invalid 4-char CSS hex instead of 6-char `#000FFF`!)', '`#FFF`', 'Throws'], ans: 1, exp: 'Zero-padding guarantees fixed 2-digit byte alignment per RGB channel.' },
            { q: 'Maximum unsigned byte number one 8-bit color channel holds:', opts: ['128', '255', '256', '100'], ans: 1, exp: 'Ranges `0x00 (0)` through `0xFF (255)`.' }
          ]
        },
        {
          id: 'cf-proj-config-path-cli',
          title: 'Project: Portable CLI Path Resolver & CSV Safe Exporter',
          chapterTitle: 'Capstone: Cross-Platform Config & Safe CSV Tool',
          difficulty: 'Intermediate',
          estimatedMinutes: 20,
          subtopics: ['Path Normalization', 'CSV Formula & Quote Escaping', 'Nullish Safe Config Defaults'],
          shortSummary: 'Build a clean developer utility normalizing nested relative paths, applying explicit zero-safe `??` defaults, and exporting injection-safe CSV tables.',
          whyImportant: 'Combines everyday text parsing, cross-OS path hygiene, and safe data exporting into clean reusable helpers.',
          realWorldUse: 'Admin dashboard table exports and CLI build scripts.',
          explanation: [
            'Combines POSIX path segment normalization (`./` and `../` cleanup), strict nullish config merging (`retries: 0` intact!), and RFC 4180 + formula-safe CSV escaping.',
            'Pure zero-dependency functions verify cleanly across normal and malicious edge inputs.'
          ],
          howItWorks: 'Normalize path stack -> extract config safely with `??` -> quote CSV fields containing `,`, `"`, newlines, or leading formula operators.',
          syntax: 'csvEscape -> quote commas/quotes + guard ^[=+\\-@]',
          keyRules: [
            'Preserve valid falsy numeric `0` settings cleanly using `??`.',
            'Never serialize CSV using naive `.join(",")` without quoting delimiters or guarding leading formulas.'
          ],
          commonMistakes: [
            'Accidentally replacing `timeout: 0` with `3000` via `||` fallback.'
          ],
          terminology: [
            { term: 'Canonical Path Resolution', definition: 'Collapsing redundant `.` and `..` segments cleanly down to deterministic normalized path strings.' }
          ],
          code: `function buildExportTask(rawPath, cfg, rows) {
  const segs = [];
  for (const s of rawPath.split('/')) {
    if (!s || s === '.') continue;
    if (s === '..') segs.pop(); else segs.push(s);
  }
  const cleanPath = '/' + segs.join('/');
  const timeout = cfg?.timeout ?? 5000;
  const csv = rows.map(r => r.map(c => {
    let s = String(c);
    if (/^[=+\\-@]/.test(s)) s = "'" + s;
    return /[,"\\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(',')).join('|');
  return \`\${cleanPath}|t:\${timeout}|\${csv}\`;
}
console.log(buildExportTask('/app/out/./reports/../export.csv', { timeout: 0 }, [['Ada, L.', '=SUM(A1)']]));`,
          expectedOutput: `/app/out/export.csv|t:0|"Ada, L.",'=SUM(A1)`,
          lineByLine: [
            { line: 'const timeout = cfg?.timeout ?? 5000;', explanation: 'Retains intentional `timeout: 0` instead of mangling it with `||`.' },
            { line: 'return /[,"\\n]/.test(s) ? ... : s;', explanation: 'Wraps comma-containing names safely while escaping Excel formula injections.' }
          ],
          exercise: {
            title: 'URL Query String Parser',
            question: 'Use `new URL(u)` searchParams to extract `page` defaulting to `1` (`Number(u.searchParams.get("page") ?? 1)`) cleanly (`"https://x.io/items?q=js" -> "q:js page:1"`).',
            requirements: ['Use native WHATWG `URLSearchParams` instead of manual `&` splitting'],
            starterCode: `function readSearch(rawUrl) {
  // Extract q (default 'all') and page (default 1) cleanly
}
console.log(readSearch('https://x.io/items?q=js'), readSearch('https://x.io/items?page=4'));`,
            hint: 'Construct `const u = new URL(rawUrl);` and read `u.searchParams.get("q") ?? "all"`.',
            testCases: [
              { input: '', expectedOutput: 'q:js page:1 q:all page:4' }
            ],
            solutionCode: `function readSearch(rawUrl) {
  const u = new URL(rawUrl);
  const q = u.searchParams.get('q') ?? 'all';
  const page = u.searchParams.get('page') ?? '1';
  return \`q:\${q} page:\${page}\`;
}
console.log(readSearch('https://x.io/items?q=js'), readSearch('https://x.io/items?page=4'));`,
            solutionExplanation: 'Native `URLSearchParams` handles percent-decoding, multiple parameters, and hash isolation cleanly.'
          },
          mcqs: [
            { q: 'Why does `URLSearchParams` beat `rawUrl.split("?")[1].split("&")`?', opts: ['Shorter code only', 'Decodes `%20`/`+` cleanly, strips `#fragment` automatically, and avoids crashing when `?` is missing!', 'Runs on GPU', 'Encrypts params'], ans: 1, exp: 'Spec parsers handle edge cases reliably.' },
            { q: 'What guarantees `buildExportTask` preserves valid `{ timeout: 0 }` instead of falling back to `5000`?', opts: ['`try/catch`', 'Using nullish coalescing `??` instead of logical OR `||`', '`JSON.stringify`', '`Array.map`'], ans: 1, exp: '`??` defaults strictly `null` and `undefined`.' },
            { q: 'In normalized path `/app/out/./reports/../export.csv`, `"."` and `".."` resolve to:', opts: ['`/app/out/export.csv`', '`/export.csv`', '`/app/reports/export.csv`', 'Error'], ans: 0, exp: '`.` keeps current `/app/out`, enters `reports`, `..` climbs back to `/app/out`, lands on `export.csv`.' },
            { q: 'Why quote CSV strings holding embedded commas like `"Doe, John"`?', opts: ['Makes bold in Excel', 'Otherwise `"Doe"` and `"John"` shift awkwardly into two separate columns!', 'Saves UTF-8 bytes', 'Fixes HTTP'], ans: 1, exp: 'Quotes escape column delimiter meaning cleanly.' },
            { q: 'What exit code tells automation scripts a CLI export utility failed cleanly?', opts: ['`0`', 'Non-zero (commonly `1`) written after error text goes to `stderr`', '`200`', '`true`'], ans: 1, exp: 'Non-zero halts `&&` chains immediately.' }
          ]
        },
        {
          id: 'cf-interview-foundations',
          title: 'Developer Fundamentals Check & Junior/Mid Interview Prep',
          chapterTitle: 'Synthesizing Web, OS, Memory, Git & Coding Basics',
          difficulty: 'Intermediate',
          estimatedMinutes: 19,
          subtopics: ['Explaining Browser Request Flows Clearly', 'Stack vs Heap & Memory References', 'Compiler vs Interpreter vs JIT', 'Practical Debugging Stories'],
          shortSummary: 'Synthesize core CS literacy cleanly to explain "What happens when you visit a URL", Process vs Thread, Pass-by-Reference vs Value, and HTTP status semantics clearly in interviews.',
          whyImportant: 'Technical screens consistently test crisp foundational literacy ("Trace a URL load", "Difference between 401/403", "Why did mutating this copy change the original?") before advanced rounds.',
          realWorldUse: 'Communicating clearly across developer onboarding, code reviews, and foundational engineering interviews.',
          explanation: [
            'Strong foundational engineers answer crisp textbook questions in clean everyday prose backed by concrete engineering impact: connecting DNS + TLS + HTTP + Browser DOM paint smoothly; distinguishing isolated Processes vs shared-heap Threads; explaining why `const a = {x:1}; const b = a;` aliases one heap address.',
            'Practice concise 60-second explanations linking concept -> real bug prevented -> modern fix.'
          ],
          howItWorks: 'Walk top-to-bottom across classic foundational prompts checking exact precision without vague hand-waving.',
          syntax: 'URL -> DNS -> TCP/TLS -> HTTP GET -> Server/DB -> Browser Render -> JS Async Hydration',
          keyRules: [
            'Never confuse `401 Unauthorized` (unauthenticated login needed) vs `403 Forbidden` (authenticated, lacking permission).',
            'Never claim `const obj = {}` makes properties immutable (`const` locks ONLY variable reassignment, NOT object fields!).',
            'Understand Event-Loop blocking vs OS Multi-Threading clearly.'
          ],
          commonMistakes: [
            'Saying "HTTPS encrypts DNS lookups by default" (classic TLS vs plain UDP DNS confusion unless using DoH/DoT!).'
          ],
          terminology: [
            { term: 'Binding vs Value Immutability', definition: '`const` locks variable binding to one heap address, whereas `Object.freeze`/cloning protects inner fields.' },
            { term: 'Full-Stack Mental Model', definition: 'Connected understanding spanning browser pixels, network protocols, runtime memory, and persistent storage.' }
          ],
          code: `function quizQuickVerify(answers) {
  const key = { urlFirstStep: 'DNS', successExit: 0, moneyType: 'integer_cents' };
  const score = Object.keys(key).filter(k => answers[k] === key[k]).length;
  return \`\${score}/3\`;
}
console.log(quizQuickVerify({ urlFirstStep: 'DNS', successExit: 0, moneyType: 'integer_cents' }));`,
          expectedOutput: `3/3`,
          lineByLine: [
            { line: 'Object.keys(key).filter(k => answers[k] === key[k]).length', explanation: 'Checks essential foundational accuracy across networking, CLI, and precision arithmetic.' }
          ],
          exercise: {
            title: 'Full-Stack Concept Matcher',
            question: 'Map symptom (`"MUTATED_COPY"`, `"SYNC_STALLED_API"`, `"EMOJI_BYTE_TRUNCATE"`) cleanly to root explanation (`"REFERENCE_ALIAS"`, `"EVENT_LOOP_BLOCK"`, `"UTF8_MULTI_BYTE"`).',
            requirements: ['Connect everyday developer symptoms cleanly to underlying fundamentals'],
            starterCode: `function diagnoseFundamental(sym) {
  // Return root cause constant
}
console.log(diagnoseFundamental('MUTATED_COPY'), diagnoseFundamental('EMOJI_BYTE_TRUNCATE'));`,
            hint: 'Map each key deterministically to its fundamental cause.',
            testCases: [
              { input: '', expectedOutput: 'REFERENCE_ALIAS UTF8_MULTI_BYTE' }
            ],
            solutionCode: `function diagnoseFundamental(sym) {
  const m = {
    MUTATED_COPY: 'REFERENCE_ALIAS',
    SYNC_STALLED_API: 'EVENT_LOOP_BLOCK',
    EMOJI_BYTE_TRUNCATE: 'UTF8_MULTI_BYTE'
  };
  return m[sym] || 'CHECK_LOGS';
}
console.log(diagnoseFundamental('MUTATED_COPY'), diagnoseFundamental('EMOJI_BYTE_TRUNCATE'));`,
            solutionExplanation: 'Solid CS basics turn baffling bugs into instant diagnoses.'
          },
          mcqs: [
            { q: 'Does declaring `const user = { name: "Sam" };` prevent changing `user.name = "Alex"` in JavaScript?', opts: ['Yes, freezes fields', 'No — `const` only locks reassigning `user = ...`; mutating properties on the heap object succeeds unless frozen/cloned!', 'Throws SyntaxError', 'Only in Node'], ans: 1, exp: 'Separate variable binding immutability from deep value immutability cleanly.' },
            { q: 'Accurate concise summary of Process vs Thread:', opts: ['Identical OS concepts', 'Processes isolate private memory spaces safely; Threads share one process heap requiring sync on shared mutations', 'Threads run without CPUs', 'Processes lack instructions'], ans: 1, exp: 'Clear memory-model distinction anchors concurrency understanding.' },
            { q: 'Why do financial backends store `$19.99` as `1999` integer cents instead of float `19.99`?', opts: ['Shorter SQL keywords', 'Binary IEEE-754 floats lose exact decimal representation (`0.1 + 0.2 !== 0.3`), drifting cents across sums', 'Integers compress better only', 'JSON bans dots'], ans: 1, exp: 'Exact integer minor units eliminate rounding drift.' },
            { q: 'Wait — does normal HTTPS website traffic encrypt the domain name inside the initial UDP DNS query automatically?', opts: ['Yes, TLS covers DNS automatically', 'No — standard UDP port 53 DNS sends plaintext domain names unless using Encrypted DNS (`DoH`/`DoT`)', 'Only in Chrome', 'Uses SSH'], ans: 1, exp: 'Notice the exact scope separating TLS HTTP connections from separate DNS lookups!' },
            { q: 'Core reason multi-user apps use Databases (Postgres) instead of rewriting one shared `.json` file on disk:', opts: ['JSON lacks booleans', 'Concurrent writes cause Lost Updates cleanly avoided by DB ACID locking, WAL crash recovery, and fast B-Tree indexes', 'Disk forbids `.json`', 'No UTF-8'], ans: 1, exp: 'Safe concurrency, durability, and fast indexing scale web backends reliably.' }
          ]
        }
      ]
    }
  ]),
  projects: [
    {
      id: 'computer-fundamentals-proj-1',
      title: 'Binary, Hex, Octal & UTF-8 Multi-Inspector Tool',
      difficulty: 'Beginner',
      overview: 'Build a foundational representation tool inspecting integers across Binary/Hex, decoding Unix octal modes (`755 -> rwxr-xr-x`), and counting exact UTF-8 wire bytes.',
      objectives: ['Format binary/hex bytes accurately', 'Measure true UTF-8 octet lengths alongside POSIX octal permissions'],
      requiredConcepts: ['Binary & Hex Notation', 'UTF-8 vs UTF-16 Sizing', 'POSIX Octal Bitmasks'],
      steps: [
        'Format numeric values in padded 8-bit binary and hex strings.',
        'Decode 3-digit Unix `rwx` file permission octals.',
        'Compare JavaScript `.length` code units against exact `TextEncoder` UTF-8 bytes.'
      ],
      sourceCode: `function inspectPayload(val, octalMode, msg) {
  const bin = val.toString(2).padStart(8, '0');
  const hex = '0x' + val.toString(16).toUpperCase().padStart(2, '0');
  const rwx = octalMode.split('').map(d => ((d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-'))).join('');
  const bytes = new TextEncoder().encode(msg).length;
  return \`Bin:\${bin}|Hex:\${hex}|Mode:\${rwx}|UTF8:\${bytes}\`;
}
console.log(inspectPayload(255, '644', 'Hi 🚀'));`,
      expectedResult: `Bin:11111111|Hex:0xFF|Mode:rw-r--r--|UTF8:7`,
      explanation: 'Demonstrates exact underlying bit patterns, filesystem permissions, and Unicode encoding sizes.',
      extensions: ['Convert `#RRGGBB` hex colors to integer RGB triples', 'Inspect surrogate emoji code points'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'cf-proj-csv-path-cli',
      title: 'Portable Config, Path Normalizer & Safe CSV Exporter',
      difficulty: 'Intermediate',
      overview: 'Implement POSIX relative path collapsing (`./`, `../`), zero-safe `??` defaults, and injection-resistant CSV escaping for spreadsheets.',
      objectives: ['Normalize dot-segments in file paths safely', 'Escape CSV commas and spreadsheet formula injections'],
      requiredConcepts: ['Canonical Path Stacks', 'Nullish Coalescing `??`', 'RFC 4180 CSV + Formula Escaping'],
      steps: [
        'Resolve `./` and `../` segments cleanly using a segment stack.',
        'Apply `??` config fallback without dropping valid `0` settings.',
        'Quote CSV cells holding delimiters/quotes and neutralize leading `=+-@` formula triggers.'
      ],
      sourceCode: `function exportCsvPipeline(rawPath, cfg, rows) {
  const st = [];
  for (const seg of rawPath.split('/')) {
    if (!seg || seg === '.') continue;
    if (seg === '..') st.pop(); else st.push(seg);
  }
  const retries = cfg?.retries ?? 3;
  const body = rows.map(r => r.map(v => {
    let s = String(v);
    if (/^[=+\\-@]/.test(s)) s = "'" + s;
    return /[,"\\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }).join(',')).join(';');
  return \`Path:/\${st.join('/')}|Retries:\${retries}|Data:\${body}\`;
}
console.log(exportCsvPipeline('/var/app/./tmp/../out.csv', { retries: 0 }, [['Kim, J.', '@calc']]));`,
      expectedResult: `Path:/var/app/out.csv|Retries:0|Data:"Kim, J.",'@calc`,
      explanation: 'Integrates clean filesystem paths, null-safe configs, and spreadsheet-safe formatting.',
      extensions: ['Verify `^...$` non-global regex validation', 'Return non-zero CLI exit code on malformed paths'],
      languageLabel: 'JavaScript'
    },
    {
      id: 'cf-proj-cpu-sim-audit',
      title: 'Mini Register CPU Simulator & URL Security Checker',
      difficulty: 'Intermediate',
      overview: 'Simulate a fetch-decode-execute toy CPU accumulator alongside WHATWG `URL` parsing and server-authoritative cart pricing.',
      objectives: ['Execute basic LOAD/ADD/HALT CPU instructions', 'Enforce server-catalog pricing independent of client payloads'],
      requiredConcepts: ['Fetch-Decode-Execute CPU', 'Server Price Authority', 'URL Parsing'],
      steps: [
        'Fetch sequential opcodes from program memory until `HALT`.',
        'Parse request URLs natively extracting pathname and query parameters.',
        'Verify order totals strictly from backend catalog rather than browser inputs.'
      ],
      sourceCode: `function cpuAndCheckout(prog, mem, urlStr, items, catalog) {
  let pc = 0, acc = 0;
  while (pc < prog.length) {
    const [op, idx] = prog[pc++];
    if (op === 'LOAD') acc = mem[idx];
    else if (op === 'ADD') acc += mem[idx];
    else if (op === 'HALT') break;
  }
  const u = new URL(urlStr);
  const total = items.reduce((s, it) => s + (catalog[it.id] || 0) * it.qty, 0);
  return \`CPU:\${acc}|Path:\${u.pathname}|AuthTotal:\${total}\`;
}
console.log(cpuAndCheckout([['LOAD', 0], ['ADD', 1], ['HALT', 0]], [10, 32], 'https://shop.dev/pay?ok=1', [{ id: 'pro', qty: 2, price: 0 }], { pro: 49 }));`,
      expectedResult: `CPU:42|Path:/pay|AuthTotal:98`,
      explanation: 'Connects foundational hardware execution cycles directly with practical full-stack safety.',
      extensions: ['Track separate stack & heap allocations', 'Extract `URLSearchParams` filters safely'],
      languageLabel: 'JavaScript'
    }
  ]
};
