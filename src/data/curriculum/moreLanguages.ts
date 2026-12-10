import type { Track } from '../../types/curriculum';
import { coreLanguages } from '../coreLanguages';
import { systemsLanguages } from '../systemsLanguages';
import { mobileAndScriptLanguages } from '../mobileAndScriptLanguages';

const csharpTrack = coreLanguages.find((t) => t.id === 'csharp')!;
const goTrack = systemsLanguages.find((t) => t.id === 'go')!;
const rustTrack = systemsLanguages.find((t) => t.id === 'rust')!;
const swiftTrack = mobileAndScriptLanguages.find((t) => t.id === 'swift')!;
const kotlinTrack = mobileAndScriptLanguages.find((t) => t.id === 'kotlin')!;
const phpTrack = mobileAndScriptLanguages.find((t) => t.id === 'php')!;
const rubyTrack = mobileAndScriptLanguages.find((t) => t.id === 'ruby')!;

export const moreLanguageTracks: Track[] = [
  csharpTrack,
  goTrack,
  rustTrack,
  swiftTrack,
  kotlinTrack,
  phpTrack,
  rubyTrack,
  {
    id: 'r',
    name: 'R Programming',
    shortName: 'R',
    courseTitle: 'R Statistical Computing, Vectors & Data Frames',
    tagline: 'Vectorized math, factors, data.frame filtering, apply family, and tidyverse pipelines.',
    category: 'data',
    badge: 'Data & Statistics',
    description:
      'Master R for statistical computing: atomic vectors, 1-based indexing, vectorized arithmetic, data.frame filtering, and summary statistics.',
    highlights: ['Vectorized Math', 'Data Frames', 'Statistics & ML'],
    modules: [
      {
        id: 'r-m1',
        title: 'Module 1: Vectors, Data Frames & Vectorized Statistics',
        description: 'Work with R vectors, 1-based indexing, and statistical functions.',
        lessons: [
          {
            id: 'r-vectors-df',
            stepNumber: 1,
            title: 'R Vectors, <- Assignment & Data Frames',
            chapterTitle: 'Chapter 1: R Core Foundations',
            subtopics: ['<- assignment', 'c() atomic vectors', '1-based indexing', 'mean() / sum()'],
            shortSummary: 'Compute vectorized statistics across numeric vectors and data.frame columns in R.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'R is built around vectorized operations—adding or multiplying a vector applies the operation across every element in C-backed loops without writing explicit for loops.',
              'Unlike C/Python/JS, R uses 1-based indexing (`v[1]` is the first element) and conventionally assigns with `<-`.'
            ],
            keyTakeaways: [
              'c(1, 2, 3) combines values into an atomic vector.',
              'R vectors are 1-indexed; negative indices like v[-1] exclude elements.'
            ],
            realWorldUse: 'Biostatistics, clinical trials, econometrics, ggplot2 visualization.',
            languageLabel: 'R',
            runnerKind: 'simulated',
            code: `scores <- c(80, 90, 70, 100)
curved <- scores + 5
cat("Mean:", mean(curved), "Max:", max(curved), "\\n")`,
            expectedOutput: `Mean: 90 Max: 105`,
            assessments: {
              mcqs: [
                {
                  id: 'r-mcq-1',
                  question: 'What is the index of the first element of an R vector `v`?',
                  options: ['0', '1', '-1', 'null'],
                  correctIndex: 1,
                  explanation: 'R uses 1-based indexing, so v[1] returns the first element.'
                },
                {
                  id: 'r-mcq-2',
                  question: 'Which function creates an atomic vector in R?',
                  options: ['list()', 'c()', 'vec()', 'array()'],
                  correctIndex: 1,
                  explanation: 'c() (combine) creates atomic vectors of a single mode.'
                },
                {
                  id: 'r-mcq-3',
                  question: 'What does `v[-1]` return in R?',
                  options: ['The last element', 'All elements EXCEPT the first element', 'SyntaxError', 'NA'],
                  correctIndex: 1,
                  explanation: 'Negative indices exclude the specified positions in R.'
                },
                {
                  id: 'r-mcq-4',
                  question: 'How does `mean(c(10, 20, NA), na.rm = TRUE)` behave?',
                  options: ['Returns NA', 'Ignores NA and returns 15', 'Throws Error', 'Returns 10'],
                  correctIndex: 1,
                  explanation: 'na.rm = TRUE strips missing NA values before computing statistics.'
                },
                {
                  id: 'r-mcq-5',
                  question: 'Which tabular structure stores columns of different types (numeric, character, logical) in R?',
                  options: ['matrix', 'data.frame', 'vector', 'factor'],
                  correctIndex: 1,
                  explanation: 'Matrices require one homogeneous type; data.frame stores heterogeneous columns.'
                }
              ],
              outputPredictions: [
                {
                  id: 'r-op-1',
                  code: `x <- c(2, 4, 6); print(x * 2)`,
                  expectedOutput: '[1]  4  8 12',
                  explanation: 'Arithmetic multiplies every element in the vector.'
                },
                {
                  id: 'r-op-2',
                  code: `v <- c(10, 20, 30); print(v[2])`,
                  expectedOutput: '[1] 20',
                  explanation: '1-based index 2 selects the second value (20).'
                },
                {
                  id: 'r-op-3',
                  code: `print(length(c("a", "b", "c")))`,
                  expectedOutput: '[1] 3',
                  explanation: 'length() returns 3.'
                }
              ],
              findErrors: [
                {
                  id: 'r-err-1',
                  buggyCode: `v <- c(10, 20, 30)\nv[0]`,
                  errorDescription: 'Index 0 returns numeric(0) empty vector because R is 1-indexed.',
                  fixedCode: `v[1]`
                },
                {
                  id: 'r-err-2',
                  buggyCode: `mean(c(5, 10, NA))`,
                  errorDescription: 'Returns NA because na.rm = TRUE was omitted.',
                  fixedCode: `mean(c(5, 10, NA), na.rm = TRUE)`
                }
              ],
              shortAnswers: [
                {
                  question: 'Why does R prefer vectorized expressions over explicit for-loops?',
                  sampleAnswer: 'Vectorized R primitives delegate directly to compiled C/Fortran routines, running orders of magnitude faster than interpreted R loops.'
                }
              ],
              interviewQuestions: [
                {
                  question: 'Contrast a vector, list, matrix, and data.frame in R.',
                  answer: 'Vectors and matrices hold a single atomic data type (1D vs 2D); lists hold arbitrary mixed elements; data.frames are lists of equal-length columns forming a table.'
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'scala',
    name: 'Scala',
    shortName: 'Scala',
    courseTitle: 'Scala 3 Functional & Object-Oriented JVM Engineering',
    tagline: 'Immutable vals, case classes, pattern matching, Option/Either, and Spark/Akka collections.',
    category: 'popular',
    badge: 'JVM Functional + OOP',
    description:
      'Master Scala 3: val vs var, immutable collections, case classes, exhaustive pattern matching, Option/Try, and higher-order transformations.',
    highlights: ['Case Classes', 'Pattern Matching', 'Spark & JVM'],
    modules: [
      {
        id: 'scala-m1',
        title: 'Module 1: Case Classes, Pattern Matching & Collections',
        description: 'Immutable JVM modeling and functional pipelines.',
        lessons: [
          {
            id: 'scala-case-match',
            stepNumber: 1,
            title: 'Scala Case Classes, val & Pattern Matching',
            chapterTitle: 'Chapter 1: Scala 3 Essentials',
            subtopics: ['val vs var', 'case class', 'match expressions', 'List.filter / map'],
            shortSummary: 'Model immutable domain records with case classes and match exhaustively.',
            difficulty: 'Intermediate',
            estimatedMinutes: 5,
            published: true,
            detailedExplanation: [
              'Scala unifies object-oriented and functional programming on the JVM. Case classes provide immutable fields, structural equality, and pattern-matching destructuring out of the box.'
            ],
            keyTakeaways: [
              'Prefer val over var for immutable references.',
              'match is an expression returning a value.'
            ],
            realWorldUse: 'Apache Spark big-data pipelines, Akka/Pekko actors, Play APIs.',
            languageLabel: 'Scala',
            runnerKind: 'simulated',
            code: `case class Event(kind: String, count: Int)

@main def run(): Unit =
  val ev = Event("click", 4)
  val msg = ev match
    case Event("click", n) if n > 2 => s"Hot click ($n)"
    case _ => "Normal"
  println(msg)`,
            expectedOutput: `Hot click (4)`
          }
        ]
      }
    ]
  },
  {
    id: 'perl',
    name: 'Perl',
    shortName: 'Perl',
    courseTitle: 'Perl Text Processing, Regular Expressions & Automation',
    tagline: 'Scalars/arrays/hashes, strict & warnings, built-in regex matching, and system text pipelines.',
    category: 'systems',
    badge: 'Regex & Text CLI',
    description:
      'Practice Perl with `use strict; use warnings;`, sigils ($scalar, @array, %hash), and first-class regular expression substitutions.',
    highlights: ['use strict & warnings', 'First-Class Regex', 'Sigils $ @ %'],
    modules: [
      {
        id: 'perl-m1',
        title: 'Module 1: Sigils, Hashes & Built-in Regex',
        description: 'Text extraction, regex substitution, and strict Perl scripts.',
        lessons: [
          {
            id: 'perl-regex',
            stepNumber: 1,
            title: 'Perl Strict Mode, Sigils & Regex (=~)',
            chapterTitle: 'Chapter 1: Perl Text Processing',
            subtopics: ['use strict; use warnings;', '$scalar @array %hash', '=~ m// and s///g', 'my lexical scope'],
            shortSummary: 'Extract and transform structured log lines using Perl built-in regex operators.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Perl prefixes variables with sigils indicating shape: $ for single scalars, @ for ordered arrays, and % for key-value hashes.',
              'The binding operator =~ applies regex matches (m//) and substitutions (s///) directly.'
            ],
            keyTakeaways: [
              'Always start scripts with use strict; use warnings;.',
              'Declare lexical variables with my.'
            ],
            realWorldUse: 'Bioinformatics pipelines, log parsing, legacy DevOps scripts.',
            languageLabel: 'Perl',
            runnerKind: 'simulated',
            code: `use strict;
use warnings;

my $line = "status=200 latency=14ms";
if ($line =~ /status=(\\d+)/) {
  print "Code: $1\\n";
}`,
            expectedOutput: `Code: 200`
          }
        ]
      }
    ]
  },
  {
    id: 'lua',
    name: 'Lua',
    shortName: 'Lua',
    courseTitle: 'Lua Scripting, Tables & Metatables for Games & Nginx',
    tagline: 'Lightweight embeddable scripting, 1-indexed tables, closures, and metatables.',
    category: 'systems',
    badge: 'Game & Embedded',
    description:
      'Learn Lua for Roblox/Love2D games, Neovim plugins, and Nginx/Redis scripting: local variables, unified tables (arrays + maps), and metatables.',
    highlights: ['Unified Tables', 'Neovim & Games', 'Metatables'],
    modules: [
      {
        id: 'lua-m1',
        title: 'Module 1: Local Scope, Tables & Loops',
        description: 'Master Lua’s single unified data structure: tables.',
        lessons: [
          {
            id: 'lua-tables',
            stepNumber: 1,
            title: 'Lua Local Variables, Tables & ipairs',
            chapterTitle: 'Chapter 1: Lua Core',
            subtopics: ['local bindings', 'Unified tables {}', '1-based indexing', 'ipairs / pairs'],
            shortSummary: 'Build arrays and dictionaries using Lua tables and iterate cleanly with ipairs.',
            difficulty: 'Beginner',
            estimatedMinutes: 4,
            published: true,
            detailedExplanation: [
              'Variables in Lua are global unless prefixed with `local`. Every composite structure—arrays, dicts, objects, modules—is built from Lua tables ({}).'
            ],
            keyTakeaways: [
              'Always declare variables `local` to avoid polluting global _G.',
              'Lua array indices start at 1; #tbl returns table length.'
            ],
            realWorldUse: 'Neovim config/plugins, Roblox/World of Warcraft addons, Redis Eval scripts, OpenResty.',
            languageLabel: 'Lua',
            runnerKind: 'simulated',
            code: `local scores = { 10, 25, 40 }
local total = 0
for _, v in ipairs(scores) do
  total = total + v
end
print("Total: " .. total)`,
            expectedOutput: `Total: 75`
          }
        ]
      }
    ]
  }
];
