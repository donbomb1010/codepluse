import { buildRichCourseModules, type FullCourseReplacement } from '../richTopicBuilder';

export const batch2MatlabCourse: FullCourseReplacement = {
  modules: buildRichCourseModules("MATLAB", "simulated", [
  {
    "id": "mat-m1-foundations",
    "title": "Module 1: MATLAB Workspace, Matrix-First Model & Syntax",
    "description": "Introduction, Matrix Laboratory Philosophy & Use Cases, Scripts vs Functions, Path Resolution & Clear Discipline, Matrices, Vector Literals & Colon Range Generation, Matrix vs Element-Wise Operators (* vs .*, / vs ./).",
    "topics": [
      {
        "id": "mat-intro-usecases",
        "title": "Introduction, Matrix Laboratory Philosophy & Use Cases",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 6,
        "subtopics": [
          "Introduction, Matrix Laboratory Philosophy & Use Cases",
          "MATLAB core syntax & usage",
          "1-based indexing applies across every vector, matrix, and cell array (`A",
          "Avoid: Omitting trailing `;` inside large loops, choking stdout printin"
        ],
        "shortSummary": "MATLAB (\"MATrix LABoratory\") treats every scalar, vector, and 2D array uniformly as a double-precision matrix (`1x1`, `1xN`, `MxN`) backed by optimized BLAS/LAPACK kernels, making linear algebra, signal processing, and control systems concise and expressive.",
        "whyImportant": "Rapidly prototyping numerical algorithms, control loops, Simulink models, and DSP filters.",
        "realWorldUse": "Aerospace guidance laws, automotive radar DSP, biomedical ECG analysis, and robotics kinematics.",
        "explanation": [
          "MATLAB (\"MATrix LABoratory\") treats every scalar, vector, and 2D array uniformly as a double-precision matrix (`1x1`, `1xN`, `MxN`) backed by optimized BLAS/LAPACK kernels, making linear algebra, signal processing, and control systems concise and expressive.",
          "**In Practice (MATLAB)**: Rapidly prototyping numerical algorithms, control loops, Simulink models, and DSP filters."
        ],
        "howItWorks": "1-based indexing applies across every vector, matrix, and cell array (`A(1,1)`). Common pitfall to avoid: Omitting trailing `;` inside large loops, choking stdout printing millions of array rows.",
        "syntax": "disp(\"Hello, MATLAB\")\nA = [1 2; 3 4];",
        "keyRules": [
          "1-based indexing applies across every vector, matrix, and cell array (`A(1,1)`).",
          "Trailing semicolon `;` suppresses command-window echo of computed values.",
          "Matrices store column-major in memory like Fortran and Julia."
        ],
        "commonMistakes": [
          "Omitting trailing `;` inside large loops, choking stdout printing millions of array rows.",
          "Using square brackets `A[1]` instead of parentheses `A(1)` for indexing!"
        ],
        "terminology": [
          {
            "term": "Introduction, Matrix Laboratory Philosophy & Use Cases",
            "definition": "MATLAB (\"MATrix LABoratory\") treats every scalar, vector, and 2D array uniformly as a double-precision matrix (`1x1`, `1xN`, `MxN`) backed by optimized BLAS/LAPACK kernels, making linear algebra, signal processing, and control systems concise and expressive."
          }
        ],
        "code": "A = [1 2; 3 4];\ndisp(sum(A, \"all\"))\nfprintf(\"trace=%d\\n\", trace(A))",
        "expectedOutput": "10\ntrace=5",
        "lineByLine": [
          {
            "line": "A = [1 2; 3 4];",
            "explanation": "Creates 2x2 matrix suppressing intermediate echo with `;`."
          },
          {
            "line": "disp(sum(A, \"all\"))",
            "explanation": "`sum(A, \"all\")` sums all elements; `trace(A)` sums diagonal `1 + 4 = 5`."
          }
        ],
        "exercise": {
          "title": "Introduction, Matrix Laboratory Philosophy & Use Cases Practice",
          "question": "Create `x = [3 4];` and print its sum (`7`) via `disp(sum(x))`.",
          "requirements": [
            "1-based indexing applies across every vector, matrix, and cell array (`A(1,1)`)."
          ],
          "starterCode": "% print sum\n",
          "hint": "Write `x = [3 4]; disp(sum(x))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "7"
            }
          ],
          "solutionCode": "x = [3 4];\ndisp(sum(x))",
          "solutionExplanation": "Write `x = [3 4]; disp(sum(x))`. Produces exact output `7`."
        },
        "mcqs": [
          {
            "q": "What does a trailing semicolon `;` do at the end of `x = 1:1000;`?",
            "opts": [
              "Terminates script",
              "Suppresses printing the expression output to the command window",
              "Makes constant",
              "Creates comment"
            ],
            "ans": 1,
            "exp": "Without `;`, MATLAB prints the entire assignment value."
          },
          {
            "q": "Which bracket pair indexes elements of matrix `A`?",
            "opts": [
              "`A[1, 2]`",
              "`A(1, 2)`",
              "`A{1, 2}` (that is for cell contents)",
              "`A<1, 2>`"
            ],
            "ans": 1,
            "exp": "Parentheses index numeric matrices (`{}` unboxes cell arrays)."
          },
          {
            "q": "What is the base index of arrays in MATLAB?",
            "opts": [
              "0",
              "1",
              "-1",
              "Configurable"
            ],
            "ans": 1,
            "exp": "First element is always index `1`."
          },
          {
            "q": "In memory, how are MATLAB matrix elements laid out?",
            "opts": [
              "Row-major",
              "Column-major",
              "Linked lists",
              "Hash map"
            ],
            "ans": 1,
            "exp": "Successive rows in column 1 are adjacent in memory."
          },
          {
            "q": "What is the default numeric class of `x = 5`?",
            "opts": [
              "int64",
              "`double` (64-bit IEEE float)",
              "single",
              "int32"
            ],
            "ans": 1,
            "exp": "All plain literals default to `double` unless typed e.g. `int32(5)`."
          }
        ]
      },
      {
        "id": "mat-setup-scripts",
        "title": "Scripts vs Functions, Path Resolution & Clear Discipline",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 7,
        "subtopics": [
          "Scripts vs Functions, Path Resolution & Clear Discipline",
          "MATLAB core syntax & usage",
          "Name each primary function file identically to its function name (`mySol",
          "Avoid: Creating variables named `sum`, `size`, `mean`, or `i`/`j`—shado"
        ],
        "shortSummary": "MATLAB separates live/plain scripts (`.m` sharing the caller base workspace) from function files (`.m` with local scoped variables and `function out = name(in)` matching the filename).",
        "whyImportant": "Maintaining clean variable isolation and reproducible function libraries on the search path.",
        "realWorldUse": "Team simulation toolboxes separating helper `.m` functions from driver scripts.",
        "explanation": [
          "MATLAB separates live/plain scripts (`.m` sharing the caller base workspace) from function files (`.m` with local scoped variables and `function out = name(in)` matching the filename). Good engineering keeps scripts light and avoids `clear all` (which flushes compiled JIT code caches needlessly!).",
          "**In Practice (MATLAB)**: Maintaining clean variable isolation and reproducible function libraries on the search path."
        ],
        "howItWorks": "Name each primary function file identically to its function name (`mySolver.m`). Common pitfall to avoid: Creating variables named `sum`, `size`, `mean`, or `i`/`j`—shadowing built-in functions or imaginary unit!",
        "syntax": "function y = doubleVal(x)\n    y = 2 * x;\nend",
        "keyRules": [
          "Name each primary function file identically to its function name (`mySolver.m`).",
          "Use `clearvars` rather than `clear all` so compiled function/MEX caches stay warm.",
          "Comments start with `%`, block comments use `%{ ... %}` on their own lines, and `%%` defines runnable code sections."
        ],
        "commonMistakes": [
          "Creating variables named `sum`, `size`, `mean`, or `i`/`j`—shadowing built-in functions or imaginary unit!",
          "Expecting a script variable change not to pollute global base workspace."
        ],
        "terminology": [
          {
            "term": "Scripts vs Functions, Path Resolution & Clear Discipline",
            "definition": "MATLAB separates live/plain scripts (`.m` sharing the caller base workspace) from function files (`.m` with local scoped variables and `function out = name(in)` matching the filename)."
          }
        ],
        "code": "x = 10;\ny = x * 3;\nfprintf(\"y=%d\\n\", y)",
        "expectedOutput": "y=30",
        "lineByLine": [
          {
            "line": "x = 10;",
            "explanation": "Variables stay local when inside functions; script runs top-to-bottom."
          },
          {
            "line": "y = x * 3;",
            "explanation": "`fprintf` prints formatted scalar `30`."
          }
        ],
        "exercise": {
          "title": "Scripts vs Functions, Path Resolution & Clear Discipline Practice",
          "question": "Given `a = 6; b = 7;`, print `42` with `disp(a * b)`.",
          "requirements": [
            "Name each primary function file identically to its function name (`mySolver.m`)."
          ],
          "starterCode": "a = 6; b = 7;\n",
          "hint": "Write `disp(a * b)`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "42"
            }
          ],
          "solutionCode": "a = 6; b = 7;\ndisp(a * b)",
          "solutionExplanation": "Write `disp(a * b)`. Produces exact output `42`."
        },
        "mcqs": [
          {
            "q": "What mistake occurs when assigning `mean = 5;` in a MATLAB workspace?",
            "opts": [
              "Syntax error",
              "Shadowing: subsequent calls to `mean(arr)` index variable `mean` instead of calling the stats function!",
              "Auto-renamed",
              "Nothing"
            ],
            "ans": 1,
            "exp": "Variables take precedence over functions on the search path."
          },
          {
            "q": "Why prefer `clearvars` over `clear all` at the top of scripts?",
            "opts": [
              "Same speed",
              "`clear all` wipes compiled function JIT caches and breakpoints unnecessarily",
              "Deletes files",
              "Skips strings"
            ],
            "ans": 1,
            "exp": "`clearvars` removes workspace data cleanly."
          },
          {
            "q": "What must match for a standalone function file in MATLAB?",
            "opts": [
              "Output variable",
              "Filename and the primary function name (`foo.m` -> `function ... foo`)",
              "Only folder name",
              "First comment"
            ],
            "ans": 1,
            "exp": "MATLAB resolves function calls by matching `.m` filename."
          },
          {
            "q": "Which characters start a line comment vs section break?",
            "opts": [
              "`#` and `##`",
              "`%` and `%%`",
              "`//` and `///`",
              "`--` and `---`"
            ],
            "ans": 1,
            "exp": "`%` comments lines; `%%` divides interactive sections."
          },
          {
            "q": "Why avoid naming loop indices `i` and `j` when doing complex math?",
            "opts": [
              "Loops ban them",
              "Default `i` and `j` represent imaginary unit `sqrt(-1)` until overwritten",
              "They are floats",
              "They are keywords"
            ],
            "ans": 1,
            "exp": "Overwrite `i` only deliberately; `1i`/`1j` is always safely imaginary."
          }
        ]
      },
      {
        "id": "mat-matrices",
        "title": "Matrices, Vector Literals & Colon Range Generation",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Matrices, Vector Literals & Colon Range Generation",
          "MATLAB core syntax & usage",
          "Use `zeros(m, n)`, `ones(m, n)`, and `eye(n)` (NOTE: `zeros(4)` alone cr",
          "Avoid: Calling `zeros(5)` expecting a 5-element vector—MATLAB builds a "
        ],
        "shortSummary": "Square brackets assemble arrays (`[1 2 3]` row, `[1; 2; 3]` column, `[1 2; 3 4]` 2x2 matrix).",
        "whyImportant": "Building coordinate grids, matrices, and sampled time vectors in one line.",
        "realWorldUse": "Time-series grids `t = 0:1/fs:T` and filter coefficients.",
        "explanation": [
          "Square brackets assemble arrays (`[1 2 3]` row, `[1; 2; 3]` column, `[1 2; 3 4]` 2x2 matrix). The colon operator generates regular sequences (`1:5`, `0:0.5:2`) or `linspace(0, 1, 5)` when an exact point count is needed without floating step drift.",
          "**In Practice (MATLAB)**: Building coordinate grids, matrices, and sampled time vectors in one line."
        ],
        "howItWorks": "Use `zeros(m, n)`, `ones(m, n)`, and `eye(n)` (NOTE: `zeros(4)` alone creates a 4x4 *matrix*, NOT a 4x1 vector — write `zeros(4, 1)`!). Common pitfall to avoid: Calling `zeros(5)` expecting a 5-element vector—MATLAB builds a 5x5 square matrix!",
        "syntax": "r = 1:2:9;\nA = zeros(2, 3);\nI = eye(3);",
        "keyRules": [
          "Use `zeros(m, n)`, `ones(m, n)`, and `eye(n)` (NOTE: `zeros(4)` alone creates a 4x4 *matrix*, NOT a 4x1 vector — write `zeros(4, 1)`!).",
          "Use `linspace(a, b, n)` when endpoint inclusion `b` must be guaranteed cleanly under floating-point step sizes.",
          "`numel(A)` returns total elements; `size(A)` returns `[rows, cols]`; `length(A)` returns `max(size(A))` (careful on thin matrices!)."
        ],
        "commonMistakes": [
          "Calling `zeros(5)` expecting a 5-element vector—MATLAB builds a 5x5 square matrix!",
          "Using `length(M)` on a 2x4 matrix thinking it means number of rows (`length` returns `max(2,4) = 4`, use `size(M, 1)`)."
        ],
        "terminology": [
          {
            "term": "Matrices, Vector Literals & Colon Range Generation",
            "definition": "Square brackets assemble arrays (`[1 2 3]` row, `[1; 2; 3]` column, `[1 2; 3 4]` 2x2 matrix)."
          }
        ],
        "code": "M = [1 2; 3 4];\nv = 10:10:30;\nfprintf(\"%d %d\\n\", M(2,1), v(2))",
        "expectedOutput": "3 20",
        "lineByLine": [
          {
            "line": "M = [1 2; 3 4];",
            "explanation": "`M(2,1)` addresses row 2, column 1 (`3`)."
          },
          {
            "line": "v = 10:10:30;",
            "explanation": "`10:10:30` generates `[10 20 30]`, so `v(2)` is `20`."
          }
        ],
        "exercise": {
          "title": "Matrices, Vector Literals & Colon Range Generation Practice",
          "question": "Create `r = 2:2:6;` and print `r(1) + r(3)` (`8`).",
          "requirements": [
            "Use `zeros(m, n)`, `ones(m, n)`, and `eye(n)` (NOTE: `zeros(4)` alone creates a 4x4 *matrix*, NOT a 4x1 vector — write `zeros(4, 1)`!)."
          ],
          "starterCode": "% colon vector\n",
          "hint": "Write `r = 2:2:6; disp(r(1) + r(3))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "8"
            }
          ],
          "solutionCode": "r = 2:2:6;\ndisp(r(1) + r(3))",
          "solutionExplanation": "Write `r = 2:2:6; disp(r(1) + r(3))`. Produces exact output `8`."
        },
        "mcqs": [
          {
            "q": "What dimensions does `zeros(5)` create in MATLAB?",
            "opts": [
              "1x5 vector",
              "5x5 square matrix",
              "5x1 column vector",
              "Error"
            ],
            "ans": 1,
            "exp": "Single argument creates an `N x N` square matrix; pass `zeros(5, 1)` for a column vector."
          },
          {
            "q": "What is `length(zeros(2, 10))`?",
            "opts": [
              "2",
              "10 (`max(size(A))`)",
              "20",
              "12"
            ],
            "ans": 1,
            "exp": "`length` returns the longest dimension (`size(A, 1)` returns rows explicitly)."
          },
          {
            "q": "When should you prefer `linspace(0, 1, 101)` over `0:0.01:1`?",
            "opts": [
              "When you need exact endpoint inclusion regardless of float rounding",
              "For integers",
              "Only for 2D",
              "Never"
            ],
            "ans": 0,
            "exp": "Step drift in `a:dx:b` can stop just shy of `b`."
          },
          {
            "q": "What builds a 3x3 identity matrix?",
            "opts": [
              "`id(3)`",
              "`eye(3)`",
              "`ones(3)`",
              "`diag(3)`"
            ],
            "ans": 1,
            "exp": "`eye(n)` creates the `n x n` identity matrix (`diag(3)` creates 1x1 `3`)."
          },
          {
            "q": "What does `M'` compute on a *complex* matrix vs `M.'`?",
            "opts": [
              "Same",
              "`'` is conjugate (Hermitian) transpose; `.'` is pure non-conjugate transpose",
              "Inverse",
              "Error"
            ],
            "ans": 1,
            "exp": "`'` conjugates imaginary signs automatically; use `.'` for pure transpose."
          }
        ]
      },
      {
        "id": "mat-elementwise-ops",
        "title": "Matrix vs Element-Wise Operators (* vs .*, / vs ./)",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Matrix vs Element-Wise Operators (* vs .*, / vs ./)",
          "MATLAB core syntax & usage",
          "Always write `.^`, `.*`, and `./` inside scalar math expressions plotted",
          "Avoid: Writing `x^2` on a vector `x = 1:5`, throwing `Matrix dimensions"
        ],
        "shortSummary": "Bare `*`, `/`, and `^` denote true linear-algebra operations (`A * B` matrix multiplication, `A \\ b` linear solve, `A^2` = `A * A`).",
        "whyImportant": "Separating algebraic matrix formulas cleanly from Hadamard array products.",
        "realWorldUse": "Applying frequency-domain window weights `sig .* hann(N)` vs state matrix updates `A * x`.",
        "explanation": [
          "Bare `*`, `/`, and `^` denote true linear-algebra operations (`A * B` matrix multiplication, `A \\ b` linear solve, `A^2` = `A * A`). Adding a leading dot (`.*`, `./`, `.^`) switches to element-by-element array operations with automatic implicit expansion (broadcasting) since R2016b.",
          "**In Practice (MATLAB)**: Separating algebraic matrix formulas cleanly from Hadamard array products."
        ],
        "howItWorks": "Always write `.^`, `.*`, and `./` inside scalar math expressions plotted over vectors (`y = x.^2 ./ (x + 1)`). Common pitfall to avoid: Writing `x^2` on a vector `x = 1:5`, throwing `Matrix dimensions must agree / square matrix` error.",
        "syntax": "dotProd = A * B     % matrix multiply\nelemProd = A .* B % element-wise",
        "keyRules": [
          "Always write `.^`, `.*`, and `./` inside scalar math expressions plotted over vectors (`y = x.^2 ./ (x + 1)`).",
          "Since R2016b, `(N x 1) + (1 x M)` expands implicitly into `(N x M)` without needing `bsxfun`.",
          "Matrix solve `x = A \\ b` solves `Ax = b`; `x = b / A` solves `xA = b`."
        ],
        "commonMistakes": [
          "Writing `x^2` on a vector `x = 1:5`, throwing `Matrix dimensions must agree / square matrix` error.",
          "Using `A * B` (matrix dot/inner product error or 3x3 cross product!) when element-wise `A .* B` was intended."
        ],
        "terminology": [
          {
            "term": "Matrix vs Element-Wise Operators (* vs .*, / vs ./)",
            "definition": "Bare `*`, `/`, and `^` denote true linear-algebra operations (`A * B` matrix multiplication, `A \\ b` linear solve, `A^2` = `A * A`)."
          }
        ],
        "code": "u = [1 2 3];\nv = [4 5 6];\ndisp(u .* v)\ndisp(u .^ 2)",
        "expectedOutput": "     4    10    18\n\n     1     4     9",
        "lineByLine": [
          {
            "line": "u = [1 2 3];",
            "explanation": "`.*` multiplies matching coordinates (`1*4, 2*5, 3*6`)."
          },
          {
            "line": "v = [4 5 6];",
            "explanation": "`.^ 2` squares each coordinate independently (`u^2` would fail on a 1x3 vector!)."
          }
        ],
        "exercise": {
          "title": "Matrix vs Element-Wise Operators (* vs .*, / vs ./) Practice",
          "question": "Given `a = [2 3 4];`, print `a .^ 2` (`[4 9 16]`).",
          "requirements": [
            "Always write `.^`, `.*`, and `./` inside scalar math expressions plotted over vectors (`y = x.^2 ./ (x + 1)`)."
          ],
          "starterCode": "a = [2 3 4];\n",
          "hint": "Write `disp(a .^ 2)`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "     4     9    16"
            }
          ],
          "solutionCode": "a = [2 3 4];\ndisp(a .^ 2)",
          "solutionExplanation": "Write `disp(a .^ 2)`. Produces exact output `     4     9    16`."
        },
        "mcqs": [
          {
            "q": "What happens if you run `[1 2 3] ^ 2` without the dot?",
            "opts": [
              "[1 4 9]",
              "Error because `^` performs square-matrix power, not element-wise power `.^`",
              "14",
              "[1 2 3 1 2 3]"
            ],
            "ans": 1,
            "exp": "Use `.^` for coordinate-wise exponentiation."
          },
          {
            "q": "What is `u * v'` vs `u .* v` for two `1x3` real row vectors?",
            "opts": [
              "Same",
              "`u * v'` returns the scalar dot product; `u .* v` returns a `1x3` vector",
              "Error",
              "3x3 matrix vs scalar"
            ],
            "ans": 1,
            "exp": "`(1x3) * (3x1)` produces a `1x1` inner product."
          },
          {
            "q": "Which operator solves `A * x = b` numerically cleanly?",
            "opts": [
              "`A / b`",
              "`A \\ b`",
              "`A ./ b`",
              "`inv(A) .* b`"
            ],
            "ans": 1,
            "exp": "Backslash `A \\ b` is MATLAB's optimized linear solver."
          },
          {
            "q": "What does `M'` do on a matrix `M`?",
            "opts": [
              "Determinant",
              "Complex conjugate transpose",
              "Inverse",
              "Flatten"
            ],
            "ans": 1,
            "exp": "Prime is Hermitian transpose; `.'` skips conjugation."
          },
          {
            "q": "What feature lets `(10 x 1) .+ (1 x 5)` produce `(10 x 5)` directly?",
            "opts": [
              "bsxfun only",
              "Implicit expansion (introduced R2016b)",
              "GPU mode",
              "Cell unpack"
            ],
            "ans": 1,
            "exp": "Singleton dimensions automatically broadcast since R2016b."
          }
        ]
      },
      {
        "id": "mat-slicing-colon",
        "title": "Slicing, Logical Masking & Linear Indexing",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Slicing, Logical Masking & Linear Indexing",
          "MATLAB core syntax & usage",
          "Always convert numeric indices to `logical(...)` before using them as a ",
          "Avoid: Passing numeric `0/1` array (`double`) instead of `logical` arra"
        ],
        "shortSummary": "MATLAB supports range slices `A(1:2, :)`, `end` keyword (`A(:, end)`), single linear column-major indexing `A(:)` (flattening a matrix to a column vector), and concise logical indexing `A(A > 5) = 0` to replace elements matching a boolean mask with zero loops.",
        "whyImportant": "Filtering outliers, clamping negative values (`x(x < 0) = 0`), and flattening arrays.",
        "realWorldUse": "Image thresholding (`img(img < 128) = 0`) and NaN cleaning (`data(isnan(data)) = []`).",
        "explanation": [
          "MATLAB supports range slices `A(1:2, :)`, `end` keyword (`A(:, end)`), single linear column-major indexing `A(:)` (flattening a matrix to a column vector), and concise logical indexing `A(A > 5) = 0` to replace elements matching a boolean mask with zero loops.",
          "**In Practice (MATLAB)**: Filtering outliers, clamping negative values (`x(x < 0) = 0`), and flattening arrays."
        ],
        "howItWorks": "Always convert numeric indices to `logical(...)` before using them as a boolean mask—`x([1 0 1])` fails because `0` is invalid `double` index! Common pitfall to avoid: Passing numeric `0/1` array (`double`) instead of `logical` array into `A(mask)` (`0` causes index-must-be-positive error!).",
        "syntax": "data(data < 0) = 0;\ncolVec = M(:);",
        "keyRules": [
          "Always convert numeric indices to `logical(...)` before using them as a boolean mask—`x([1 0 1])` fails because `0` is invalid `double` index!",
          "`A(:)` always outputs a single column vector in column-major order.",
          "Assigning `[]` (`x(x == 0) = []`) removes matched elements cleanly."
        ],
        "commonMistakes": [
          "Passing numeric `0/1` array (`double`) instead of `logical` array into `A(mask)` (`0` causes index-must-be-positive error!).",
          "Writing `sub2ind` wrong by forgetting `(rows, cols)` sizes come first."
        ],
        "terminology": [
          {
            "term": "Slicing, Logical Masking & Linear Indexing",
            "definition": "MATLAB supports range slices `A(1:2, :)`, `end` keyword (`A(:, end)`), single linear column-major indexing `A(:)` (flattening a matrix to a column vector), and concise logical indexing `A(A > 5) = 0` to replace elements matching a boolean mask with zero loops."
          }
        ],
        "code": "x = [5 -2 8 -1 10];\nx(x < 0) = 0;\ndisp(x)\nfprintf(\"last=%d\\n\", x(end))",
        "expectedOutput": "     5     0     8     0    10\n\nlast=10",
        "lineByLine": [
          {
            "line": "x = [5 -2 8 -1 10];",
            "explanation": "`x < 0` builds a `logical` mask `[0 1 0 1 0]`."
          },
          {
            "line": "x(x < 0) = 0;",
            "explanation": "`x(mask) = 0` zeroes negative entries in place vector-wise!"
          }
        ],
        "exercise": {
          "title": "Slicing, Logical Masking & Linear Indexing Practice",
          "question": "Given `v = [3 9 2 7];`, replace elements `< 5` with `0` and print `sum(v)` (`16`).",
          "requirements": [
            "Always convert numeric indices to `logical(...)` before using them as a boolean mask—`x([1 0 1])` fails because `0` is invalid `double` index!"
          ],
          "starterCode": "v = [3 9 2 7];\n",
          "hint": "Write `v(v < 5) = 0; disp(sum(v))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "16"
            }
          ],
          "solutionCode": "v = [3 9 2 7];\nv(v < 5) = 0;\ndisp(sum(v))",
          "solutionExplanation": "Write `v(v < 5) = 0; disp(sum(v))`. Produces exact output `16`."
        },
        "mcqs": [
          {
            "q": "Why does `v([1 0 1])` fail while `v(logical([1 0 1]))` succeeds?",
            "opts": [
              "Too short",
              "Plain `[1 0 1]` is `double` (1-based indices cannot contain 0), whereas `logical` acts as a boolean filter",
              "Needs semicolon",
              "Only works in matrices"
            ],
            "ans": 1,
            "exp": "Only `logical` vectors act as masks."
          },
          {
            "q": "What shape does `M(:)` ALWAYS return for any `MxN` matrix `M`?",
            "opts": [
              "1 x MN row vector",
              "MN x 1 column vector (column-major)",
              "MxN matrix",
              "Scalar"
            ],
            "ans": 1,
            "exp": "`(:)` flattens to a single column vector."
          },
          {
            "q": "How do you delete the 3rd element from vector `v`?",
            "opts": [
              "`delete(v, 3)`",
              "`v(3) = []`",
              "`v(3) = NaN`",
              "`pop(v, 3)`"
            ],
            "ans": 1,
            "exp": "Empty brackets `[]` delete selected entries."
          },
          {
            "q": "What does `end` mean inside `A(2:end, end)`?",
            "opts": [
              "Terminates script",
              "Last index along that respective dimension",
              "First element",
              "Zero"
            ],
            "ans": 1,
            "exp": "`end` computes dimension length contextually."
          },
          {
            "q": "In 2x2 `A = [1 3; 2 4]`, what is linear index `A(2)`?",
            "opts": [
              "3",
              "2 (moves down column 1 first!)",
              "4",
              "1"
            ],
            "ans": 1,
            "exp": "Linear indexing walks column-major: `(1,1)->1, (2,1)->2, (1,2)->3, (2,2)->4`."
          }
        ]
      },
      {
        "id": "mat-strings-char",
        "title": "Strings (\"...\") vs Char Arrays ('...') & Formatting",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 7,
        "subtopics": [
          "Strings (\"...\") vs Char Arrays ('...') & Formatting",
          "MATLAB core syntax & usage",
          "Use `\"double quotes\"` (`string`) for modern code, filenames, and string ",
          "Avoid: Comparing char vectors with `a == b` when lengths differ—use `st"
        ],
        "shortSummary": "Modern MATLAB uses double-quoted `string` objects (`\"hello\"`) as 1x1 atomic text scalars (supporting `+` concatenation and `contains`/`split`), whereas legacy single-quoted `'abc'` creates a `1x3 char` character vector!.",
        "whyImportant": "Avoiding brittle char-array row-padding bugs when building string arrays and tables.",
        "realWorldUse": "Signal labels, table column metadata, and regex text cleaning.",
        "explanation": [
          "Modern MATLAB uses double-quoted `string` objects (`\"hello\"`) as 1x1 atomic text scalars (supporting `+` concatenation and `contains`/`split`), whereas legacy single-quoted `'abc'` creates a `1x3 char` character vector!",
          "**In Practice (MATLAB)**: Avoiding brittle char-array row-padding bugs when building string arrays and tables."
        ],
        "howItWorks": "Use `\"double quotes\"` (`string`) for modern code, filenames, and string arrays `[\"a\", \"b\"]`. Common pitfall to avoid: Comparing char vectors with `a == b` when lengths differ—use `strcmp` or switch to double-quoted `string`s!",
        "syntax": "s = \"signal_\" + 42;\nc = 'abc';  % 1x3 char array",
        "keyRules": [
          "Use `\"double quotes\"` (`string`) for modern code, filenames, and string arrays `[\"a\", \"b\"]`.",
          "Understand legacy `'abc' + 'def'` adds ASCII codes `[197 200 203]` rather than concatenating—single-quoted concat uses `['abc' 'def']`!",
          "`strcmp(a, b)` or `==` compares `string`s safely (`==` on `'abc' == 'ab'` throws dimension mismatch on `char`!)."
        ],
        "commonMistakes": [
          "Comparing char vectors with `a == b` when lengths differ—use `strcmp` or switch to double-quoted `string`s!",
          "Expecting `'a' + 'b'` to concatenate text rather than adding ASCII values `97 + 98 = 195`."
        ],
        "terminology": [
          {
            "term": "Strings (\"...\") vs Char Arrays ('...') & Formatting",
            "definition": "Modern MATLAB uses double-quoted `string` objects (`\"hello\"`) as 1x1 atomic text scalars (supporting `+` concatenation and `contains`/`split`), whereas legacy single-quoted `'abc'` creates a `1x3 char` character vector!."
          }
        ],
        "code": "s = \"Mode=\" + \"Fast\";\ndisp(s)\ndisp(contains(s, \"Fast\"))",
        "expectedOutput": "Mode=Fast\n   1",
        "lineByLine": [
          {
            "line": "s = \"Mode=\" + \"Fast\";",
            "explanation": "`+` concatenates double-quoted `string`s cleanly."
          },
          {
            "line": "disp(s)",
            "explanation": "`contains` searches string scalars cleanly (logical true prints `1`)."
          }
        ],
        "exercise": {
          "title": "Strings (\"...\") vs Char Arrays ('...') & Formatting Practice",
          "question": "Join `\"v\"` and `\"1.0\"` with `+` and print it via `disp`.",
          "requirements": [
            "Use `\"double quotes\"` (`string`) for modern code, filenames, and string arrays `[\"a\", \"b\"]`."
          ],
          "starterCode": "% string concatenation\n",
          "hint": "Write `disp(\"v\" + \"1.0\")`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "v1.0"
            }
          ],
          "solutionCode": "disp(\"v\" + \"1.0\")",
          "solutionExplanation": "Write `disp(\"v\" + \"1.0\")`. Produces exact output `v1.0`."
        },
        "mcqs": [
          {
            "q": "Difference between `\"abc\"` and `'abc'` in MATLAB?",
            "opts": [
              "Identical",
              "`\"abc\"` is a `1x1 string` scalar; `'abc'` is a `1x3 char` vector",
              "Double quotes are comments",
              "Char is immutable"
            ],
            "ans": 1,
            "exp": "Introduced R2016b, `string` acts cleanly like a text object array."
          },
          {
            "q": "What happens when comparing `'cat' == 'doggy'` in MATLAB?",
            "opts": [
              "false",
              "Dimension mismatch error (`3 != 5`); use `strcmp` or `string` `==`",
              "true",
              "ASCII sum"
            ],
            "ans": 1,
            "exp": "Element-wise `==` requires equal vector sizes on `char`."
          },
          {
            "q": "What does `'A' + 1` evaluate to?",
            "opts": [
              "\"A1\"",
              "66 (numeric promotion of ASCII 65 + 1)",
              "Error",
              "\"B\""
            ],
            "ans": 1,
            "exp": "`char` arithmetic converts to double ASCII codepoints."
          },
          {
            "q": "How do you compose `\"err_\" + code` cleanly for string + number?",
            "opts": [
              "`strcat` only",
              "Direct `+` works with `string` (`\"err_\" + 404 == \"err_404\"`)",
              "Cannot mix",
              "Requires eval"
            ],
            "ans": 1,
            "exp": "Double-quoted `string` + numeric auto-converts."
          },
          {
            "q": "Which function compares two text values cleanly regardless of length?",
            "opts": [
              "`==` on char",
              "`strcmp(a, b)` or `string` `==`",
              "`isequaln`",
              "`length(a)`"
            ],
            "ans": 1,
            "exp": "`strcmp` handles varied-length text safely."
          }
        ]
      },
      {
        "id": "mat-control-flow",
        "title": "Control Flow: If/Elseif, Switch & Short-Circuit &&/||",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 7,
        "subtopics": [
          "Control Flow: If/Elseif, Switch & Short-Circuit &&/||",
          "MATLAB core syntax & usage",
          "Single `&` and `|` evaluate *both* sides element-wise (`~isempty(x) & x(",
          "Avoid: Writing `if a != b` instead of `if a ~= b` (`!` invokes shell co"
        ],
        "shortSummary": "MATLAB closes every `if`, `switch`, `for`, and `while` with `end`.",
        "whyImportant": "Writing clean multi-branch dispatch without accidental switch fallthrough or scalar evaluation errors.",
        "realWorldUse": "Mode state machines, boundary guards, and config parsing.",
        "explanation": [
          "MATLAB closes every `if`, `switch`, `for`, and `while` with `end`. Unlike Python/C, MATLAB `switch` does NOT fall through (no `break` needed!), and inside `if`/`while` scalar conditions you MUST use short-circuit `&&` / `||` rather than vector `&` / `|`.",
          "**In Practice (MATLAB)**: Writing clean multi-branch dispatch without accidental switch fallthrough or scalar evaluation errors."
        ],
        "howItWorks": "Single `&` and `|` evaluate *both* sides element-wise (`~isempty(x) & x(1) > 0` CRASHES when `x` is empty!); always use `&&` / `||` for scalar conditions! Common pitfall to avoid: Writing `if a != b` instead of `if a ~= b` (`!` invokes shell command!).",
        "syntax": "if ~isempty(x) && x(1) > 0\n    disp(\"ok\")\nend",
        "keyRules": [
          "Single `&` and `|` evaluate *both* sides element-wise (`~isempty(x) & x(1) > 0` CRASHES when `x` is empty!); always use `&&` / `||` for scalar conditions!",
          "`switch` exits after the first matched `case`; `otherwise` is the default branch.",
          "Negation in MATLAB is `~` (`~=`, `~isempty`), NEVER `!` (which runs OS shell commands!)."
        ],
        "commonMistakes": [
          "Writing `if a != b` instead of `if a ~= b` (`!` invokes shell command!).",
          "Putting `break` inside `switch` thinking C rules—`break` inside a `switch` inside a loop breaks out of the *enclosing loop*!"
        ],
        "terminology": [
          {
            "term": "Control Flow: If/Elseif, Switch & Short-Circuit &&/||",
            "definition": "MATLAB closes every `if`, `switch`, `for`, and `while` with `end`."
          }
        ],
        "code": "mode = \"fft\";\nswitch mode\n    case {\"fft\", \"psd\"}\n        disp(\"spectral\")\n    otherwise\n        disp(\"time\")\nend",
        "expectedOutput": "spectral",
        "lineByLine": [
          {
            "line": "mode = \"fft\";",
            "explanation": "`switch` matches against a scalar OR cell array of choices `{\"fft\", \"psd\"}`."
          },
          {
            "line": "switch mode",
            "explanation": "Executes `\"spectral\"` and exits immediately with zero fallthrough."
          }
        ],
        "exercise": {
          "title": "Control Flow: If/Elseif, Switch & Short-Circuit &&/|| Practice",
          "question": "Print `even` if `n = 8` satisfies `mod(n, 2) == 0`, else `odd`.",
          "requirements": [
            "Single `&` and `|` evaluate *both* sides element-wise (`~isempty(x) & x(1) > 0` CRASHES when `x` is empty!); always use `&&` / `||` for scalar conditions!"
          ],
          "starterCode": "n = 8;\n",
          "hint": "Use `if mod(n, 2) == 0; disp(\"even\"); else; disp(\"odd\"); end`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "even"
            }
          ],
          "solutionCode": "n = 8;\nif mod(n, 2) == 0\n    disp(\"even\")\nelse\n    disp(\"odd\")\nend",
          "solutionExplanation": "Use `if mod(n, 2) == 0; disp(\"even\"); else; disp(\"odd\"); end`. Produces exact output `even`."
        },
        "mcqs": [
          {
            "q": "Which operator checks \"not equal\" in MATLAB?",
            "opts": [
              "`!=`",
              "`~=`",
              "`<>`",
              "`/=`"
            ],
            "ans": 1,
            "exp": "`~` is logical NOT (`~=`, `~isempty`)."
          },
          {
            "q": "Does MATLAB `switch` fall through to the next `case` automatically?",
            "opts": [
              "Yes, needs break",
              "No, only the first matching `case` block runs",
              "Only for numbers",
              "Throws warning"
            ],
            "ans": 1,
            "exp": "Never put `break` just for `switch`—it breaks out of an outer `for` loop!"
          },
          {
            "q": "Why write `~isempty(v) && v(1) > 0` with `&&` instead of `&`?",
            "opts": [
              "Shorter",
              "`&&` short-circuits so `v(1)` is not evaluated when `v` is empty",
              "Works on matrices",
              "Faster print"
            ],
            "ans": 1,
            "exp": "`&` evaluates both operands unconditionally."
          },
          {
            "q": "What does `elseif` vs `else if` cause in MATLAB?",
            "opts": [
              "Same",
              "`elseif` closes with one `end`; `else if` nests a second `if` needing a second `end`",
              "Syntax error",
              "Faster"
            ],
            "ans": 1,
            "exp": "Always use one-word `elseif`."
          },
          {
            "q": "What is the default branch keyword in MATLAB `switch`?",
            "opts": [
              "`default`",
              "`else`",
              "`otherwise`",
              "`fallback`"
            ],
            "ans": 2,
            "exp": "`otherwise` runs when no `case` matches."
          }
        ]
      },
      {
        "id": "mat-loops-prealloc",
        "title": "For Loops, Vectorization & Array Preallocation",
        "chapterTitle": "Chapter 1: MATLAB Workspace, Matrix-First Model & Syntax",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "For Loops, Vectorization & Array Preallocation",
          "MATLAB core syntax & usage",
          "Always preallocate outputs with `zeros`, `NaN`, or `strings` before popu",
          "Avoid: Writing `out = []; for k=1:10000; out(k) = k; end`—triggers quad"
        ],
        "shortSummary": "Growing an array dynamically inside a loop (`x(end+1) = val` or `x = [x val]`) reallocates and copies the entire buffer at every iteration (O(N^2)!).",
        "whyImportant": "Turning 30-second dynamic loops into 5-millisecond preallocated or vectorized passes.",
        "realWorldUse": "Monte Carlo simulations, recursive IIR filters, and frame processing.",
        "explanation": [
          "Growing an array dynamically inside a loop (`x(end+1) = val` or `x = [x val]`) reallocates and copies the entire buffer at every iteration (O(N^2)!). MATLAB achieves peak speed either by vectorizing expressions directly or preallocating `x = zeros(1, N)` before filling indices.",
          "**In Practice (MATLAB)**: Turning 30-second dynamic loops into 5-millisecond preallocated or vectorized passes."
        ],
        "howItWorks": "Always preallocate outputs with `zeros`, `NaN`, or `strings` before populating in a `for` loop. Common pitfall to avoid: Writing `out = []; for k=1:10000; out(k) = k; end`—triggers quadratic memory copying!",
        "syntax": "N = 1000;\ny = zeros(1, N);\nfor k = 1:N\n    y(k) = k^2;\nend",
        "keyRules": [
          "Always preallocate outputs with `zeros`, `NaN`, or `strings` before populating in a `for` loop.",
          "Remember in `for c = M`, MATLAB iterates over *columns* of `M` (`size(M, 2)` iterations), NOT rows!",
          "Prefer vectorized operations (`(1:N) * 10`) over explicit scalar loops whenever calculations are independent."
        ],
        "commonMistakes": [
          "Writing `out = []; for k=1:10000; out(k) = k; end`—triggers quadratic memory copying!",
          "Assuming `for row = M` iterates rows when `M` is 2D (it iterates column slices!)."
        ],
        "terminology": [
          {
            "term": "For Loops, Vectorization & Array Preallocation",
            "definition": "Growing an array dynamically inside a loop (`x(end+1) = val` or `x = [x val]`) reallocates and copies the entire buffer at every iteration (O(N^2)!)."
          }
        ],
        "code": "N = 4;\ny = zeros(1, N);\nfor k = 1:N\n    y(k) = k * 10;\nend\ndisp(y)",
        "expectedOutput": "    10    20    30    40",
        "lineByLine": [
          {
            "line": "N = 4;",
            "explanation": "`zeros(1, N)` allocates exact contiguous capacity upfront."
          },
          {
            "line": "y = zeros(1, N);",
            "explanation": "Indexed writes `y(k) = ...` perform zero reallocations."
          }
        ],
        "exercise": {
          "title": "For Loops, Vectorization & Array Preallocation Practice",
          "question": "Preallocate `a = zeros(1, 3);`, fill `a(k) = k * k`, and print `sum(a)` (`14`).",
          "requirements": [
            "Always preallocate outputs with `zeros`, `NaN`, or `strings` before populating in a `for` loop."
          ],
          "starterCode": "a = zeros(1, 3);\n",
          "hint": "Loop `for k = 1:3; a(k) = k * k; end` then `disp(sum(a))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "14"
            }
          ],
          "solutionCode": "a = zeros(1, 3);\nfor k = 1:3\n    a(k) = k * k;\nend\ndisp(sum(a))",
          "solutionExplanation": "Loop `for k = 1:3; a(k) = k * k; end` then `disp(sum(a))`. Produces exact output `14`."
        },
        "mcqs": [
          {
            "q": "Why is `y = []; for k = 1:N; y(end+1) = k; end` slow in MATLAB?",
            "opts": [
              "No JIT",
              "Reallocates and copies the entire growing array on iterations -> O(N^2)",
              "Uses strings",
              "Checks types"
            ],
            "ans": 1,
            "exp": "Preallocating `y = zeros(1, N)` makes the loop O(N)."
          },
          {
            "q": "In `for x = A`, when `A` is a 3x5 matrix, how many iterations run and what is `x`?",
            "opts": [
              "3 rows",
              "5 iterations, with `x` holding each `3x1` column vector",
              "15 scalars",
              "Error"
            ],
            "ans": 1,
            "exp": "`for` iterates column-by-column over matrix inputs."
          },
          {
            "q": "What is `linspace(0, 1, 5)` vs `(1:5) * 2`?",
            "opts": [
              "Loop required",
              "Both construct vectors directly via vectorized ops without loops",
              "Requires GPU",
              "Cell arrays"
            ],
            "ans": 1,
            "exp": "Vectorized expressions replace scalar loops cleanly."
          },
          {
            "q": "Why initialize preallocated partial arrays with `NaN(1, N)` in sensor logs?",
            "opts": [
              "Faster math",
              "Unwritten or aborted slots stay visibly distinct `NaN` instead of fake `0`",
              "Uses ints",
              "Smaller RAM"
            ],
            "ans": 1,
            "exp": "`NaN` avoids silently averaging missing entries as zero."
          },
          {
            "q": "What jumps immediately to the next loop iteration?",
            "opts": [
              "`next`",
              "`skip`",
              "`continue`",
              "`pass`"
            ],
            "ans": 2,
            "exp": "`continue` skips remaining body statements; `break` exits loop."
          }
        ]
      }
    ]
  },
  {
    "id": "mat-m2-functions-containers",
    "title": "Module 2: Functions, Cell Arrays, Structs & Tables",
    "description": "Functions, Multiple Outputs, Tables & Pass-By-Value Copy-On-Write, Cell Arrays, Structs & Comma-Separated Lists, Function Handles (@), Closures & Optimization Callbacks, OOP: Value Classes vs Handle Classes.",
    "topics": [
      {
        "id": "mat-functions-tables",
        "title": "Functions, Multiple Outputs, Tables & Pass-By-Value Copy-On-Write",
        "chapterTitle": "Chapter 2: Functions, Cell Arrays, Structs & Tables",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Functions, Multiple Outputs, Tables & Pass-By-Value Copy-On-Write",
          "MATLAB core syntax & usage",
          "If you modify a huge array `A` inside `function A = normalize(A)`, retur",
          "Avoid: Expecting `mutate(A)` without output assignment `A = mutate(A)` "
        ],
        "shortSummary": "MATLAB functions can return multiple outputs (`[mn, mx] = bounds(x)`) and take variables cleanly by value with Copy-on-Write (COW): reading a large matrix inside a function copies *nothing* until a branch mutates it.",
        "whyImportant": "Returning multiple summary statistics cleanly and managing tabular sensor/CSV datasets.",
        "realWorldUse": "Telemetry logs (`readtable`), flight test runs, and multi-return signal analysis (`[pks, locs] = findpeaks(sig)`).",
        "explanation": [
          "MATLAB functions can return multiple outputs (`[mn, mx] = bounds(x)`) and take variables cleanly by value with Copy-on-Write (COW): reading a large matrix inside a function copies *nothing* until a branch mutates it. `table` stores column-oriented heterogeneous named columns neatly.",
          "**In Practice (MATLAB)**: Returning multiple summary statistics cleanly and managing tabular sensor/CSV datasets."
        ],
        "howItWorks": "If you modify a huge array `A` inside `function A = normalize(A)`, returning it under the *same* caller variable avoids copying in place when MATLAB detects no external references! Common pitfall to avoid: Expecting `mutate(A)` without output assignment `A = mutate(A)` to alter the caller's `A`—MATLAB is strictly pass-by-value!",
        "syntax": "function [lo, hi] = minMax(v)\n    lo = min(v); hi = max(v);\nend",
        "keyRules": [
          "If you modify a huge array `A` inside `function A = normalize(A)`, returning it under the *same* caller variable avoids copying in place when MATLAB detects no external references!",
          "Prefer `T.col` dot indexing on a `table` to extract typed column vectors, `T(rows, cols)` to subset into another `table`.",
          "Use `nargin` / `arguments` validation blocks (R2019b+) for clean parameter defaults."
        ],
        "commonMistakes": [
          "Expecting `mutate(A)` without output assignment `A = mutate(A)` to alter the caller's `A`—MATLAB is strictly pass-by-value!",
          "Calling `T(1, 1)` expecting a numeric scalar instead of a `1x1 table` (use `T{1, 1}` or `T.Var(1)` for raw data!)."
        ],
        "terminology": [
          {
            "term": "Functions, Multiple Outputs, Tables & Pass-By-Value Copy-On-Write",
            "definition": "MATLAB functions can return multiple outputs (`[mn, mx] = bounds(x)`) and take variables cleanly by value with Copy-on-Write (COW): reading a large matrix inside a function copies *nothing* until a branch mutates it."
          }
        ],
        "code": "v = [8, 2, 9, 4];\n[lo, hi] = bounds(v);\nfprintf(\"%d..%d\\n\", lo, hi)",
        "expectedOutput": "2..9",
        "lineByLine": [
          {
            "line": "v = [8, 2, 9, 4];",
            "explanation": "`bounds(v)` returns both min and max natively in one pass."
          },
          {
            "line": "[lo, hi] = bounds(v);",
            "explanation": "Unpacks multiple outputs with square brackets `[lo, hi]`."
          }
        ],
        "exercise": {
          "title": "Functions, Multiple Outputs, Tables & Pass-By-Value Copy-On-Write Practice",
          "question": "Print `min` and `max` of `[5, 1, 7]` separated by space (`1 7`).",
          "requirements": [
            "If you modify a huge array `A` inside `function A = normalize(A)`, returning it under the *same* caller variable avoids copying in place when MATLAB detects no external references!"
          ],
          "starterCode": "x = [5, 1, 7];\n",
          "hint": "Write `fprintf(\"%d %d\\n\", min(x), max(x))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "1 7"
            }
          ],
          "solutionCode": "x = [5, 1, 7];\nfprintf(\"%d %d\\n\", min(x), max(x))",
          "solutionExplanation": "Write `fprintf(\"%d %d\\n\", min(x), max(x))`. Produces exact output `1 7`."
        },
        "mcqs": [
          {
            "q": "If `f(x)` sets `x(1) = 99` without returning `x`, does the caller's variable change?",
            "opts": [
              "Yes, pass-by-ref",
              "No, MATLAB passes by value (Copy-on-Write)",
              "Only for vectors",
              "Throws error"
            ],
            "ans": 1,
            "exp": "Caller values remain untouched unless reassigned via return output (except handle subclasses)."
          },
          {
            "q": "On a `table` `T`, what does `T(:, 1)` return vs `T{:, 1}`?",
            "opts": [
              "Same",
              "`T(:, 1)` returns a sub-`table`; `T{:, 1}` extracts the underlying numeric/data vector",
              "Error",
              "Cell vs matrix"
            ],
            "ans": 1,
            "exp": "Parentheses preserve table container; braces unwrap contents."
          },
          {
            "q": "What syntax catches multiple return values from a function?",
            "opts": [
              "`(a, b) = fn()`",
              "`[a, b] = fn()`",
              "`{a, b} = fn()`",
              "`a, b = fn()`"
            ],
            "ans": 1,
            "exp": "Bracket assignment receives multiple outputs."
          },
          {
            "q": "What optimization lets `sumMat(bigM)` read a 4GB matrix with zero copy?",
            "opts": [
              "Manual pointers",
              "Copy-on-Write shares memory read-only until modified",
              "Swaps to disk",
              "Uses float16"
            ],
            "ans": 1,
            "exp": "COW duplicates pages only on mutation."
          },
          {
            "q": "Which modern R2019b+ block validates input dimensions, classes, and default values declaratively inside functions?",
            "opts": [
              "`validate`",
              "`arguments ... end`",
              "`schema`",
              "`params`"
            ],
            "ans": 1,
            "exp": "`arguments` blocks provide concise built-in validation."
          }
        ]
      },
      {
        "id": "mat-cell-arrays",
        "title": "Cell Arrays, Structs & Comma-Separated Lists",
        "chapterTitle": "Chapter 2: Functions, Cell Arrays, Structs & Tables",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Cell Arrays, Structs & Comma-Separated Lists",
          "MATLAB core syntax & usage",
          "`C{i}` unwraps content; `C(i)` keeps a `1x1 cell` wrapper.",
          "Avoid: Calling `sum(C(2))` instead of `sum(C{2})`, failing with `Undefi"
        ],
        "shortSummary": "Numeric matrices hold homogeneous sizes/types, whereas cell arrays `{1, \"abc\", [2 3]}` hold arbitrary mixed types/sizes per slot.",
        "whyImportant": "Handling ragged rows, dynamic configuration records, and variadic `varargin{:}` forwarding.",
        "realWorldUse": "Storing sensor channels of different lengths or JSON-parsed record arrays.",
        "explanation": [
          "Numeric matrices hold homogeneous sizes/types, whereas cell arrays `{1, \"abc\", [2 3]}` hold arbitrary mixed types/sizes per slot. Index cells as containers with `C(1)` (returns 1x1 cell) vs contents with `C{1}`, and `struct(\"k\", val)` accesses named fields dynamically (`s.(field)`).",
          "**In Practice (MATLAB)**: Handling ragged rows, dynamic configuration records, and variadic `varargin{:}` forwarding."
        ],
        "howItWorks": "`C{i}` unwraps content; `C(i)` keeps a `1x1 cell` wrapper. Common pitfall to avoid: Calling `sum(C(2))` instead of `sum(C{2})`, failing with `Undefined function sum for type cell`.",
        "syntax": "C = {\"alpha\", [1 2 3]};\nval = C{2};  % [1 2 3]",
        "keyRules": [
          "`C{i}` unwraps content; `C(i)` keeps a `1x1 cell` wrapper.",
          "`C{:}` expands into a comma-separated list, ideal for forwarding `varargin{:}` into downstream calls.",
          "In `struct(\"arr\", {a, b})`, passing a cell inside `struct(...)` creates a *struct array*—wrap single cell values in extra braces `{{a, b}}`!"
        ],
        "commonMistakes": [
          "Calling `sum(C(2))` instead of `sum(C{2})`, failing with `Undefined function sum for type cell`.",
          "Calling `struct(\"items\", {\"a\", \"b\"})` intending one struct holding a cell rather than a `1x2 struct array`."
        ],
        "terminology": [
          {
            "term": "Cell Arrays, Structs & Comma-Separated Lists",
            "definition": "Numeric matrices hold homogeneous sizes/types, whereas cell arrays `{1, \"abc\", [2 3]}` hold arbitrary mixed types/sizes per slot."
          }
        ],
        "code": "C = {\"sensorA\", [10 20 30]};\ns = struct(\"id\", 7, \"ok\", true);\nfprintf(\"%s sum=%d id=%d\\n\", C{1}, sum(C{2}), s.id)",
        "expectedOutput": "sensorA sum=60 id=7",
        "lineByLine": [
          {
            "line": "C = {\"sensorA\", [10 20 30]};",
            "explanation": "`C{2}` extracts numeric vector `[10 20 30]` directly from cell slot 2."
          },
          {
            "line": "s = struct(\"id\", 7, \"ok\", true);",
            "explanation": "`s.id` reads struct field `7`."
          }
        ],
        "exercise": {
          "title": "Cell Arrays, Structs & Comma-Separated Lists Practice",
          "question": "Given `C = {4, [5 6]};`, print `C{1} + sum(C{2})` (`15`).",
          "requirements": [
            "`C{i}` unwraps content; `C(i)` keeps a `1x1 cell` wrapper."
          ],
          "starterCode": "C = {4, [5 6]};\n",
          "hint": "Write `disp(C{1} + sum(C{2}))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "15"
            }
          ],
          "solutionCode": "C = {4, [5 6]};\ndisp(C{1} + sum(C{2}))",
          "solutionExplanation": "Write `disp(C{1} + sum(C{2}))`. Produces exact output `15`."
        },
        "mcqs": [
          {
            "q": "Difference between `C(1)` and `C{1}` on cell array `C = {[1 2], \"x\"}`?",
            "opts": [
              "Same",
              "`C(1)` returns a `1x1 cell`; `C{1}` returns the numeric `[1 2]` vector itself",
              "Error",
              "Index vs key"
            ],
            "ans": 1,
            "exp": "Curly braces dereference cell contents."
          },
          {
            "q": "What does `fn(args{:})` accomplish?",
            "opts": [
              "Copies cells",
              "Unpacks cell elements as individual positional arguments to `fn`",
              "Creates matrix",
              "Sorts cells"
            ],
            "ans": 1,
            "exp": "Comma-separated list expansion forwards variadic parameters."
          },
          {
            "q": "What happens if you run `s = struct(\"tags\", {\"a\", \"b\"})`?",
            "opts": [
              "One struct with cell array field",
              "Creates a 1x2 struct array where `s(1).tags == \"a\"` and `s(2).tags == \"b\"`",
              "Throws error",
              "Joins strings"
            ],
            "ans": 1,
            "exp": "Top-level cell in `struct()` triggers struct-array replication; wrap in `{{\"a\", \"b\"}}` for a scalar field."
          },
          {
            "q": "How do you index a struct field whose name sits in variable `fname`?",
            "opts": [
              "`s[fname]`",
              "`s.(fname)`",
              "`s->fname`",
              "`getattr(s, fname)`"
            ],
            "ans": 1,
            "exp": "Dynamic field referencing uses `s.(stringExpr)`."
          },
          {
            "q": "Why prefer homogeneous numeric matrices over cell arrays for tight numerical loops?",
            "opts": [
              "Syntax error",
              "Matrices pack contiguously for SIMD/BLAS while cells box heterogeneous pointers",
              "Cells are read-only",
              "Matrices allow mixed types"
            ],
            "ans": 1,
            "exp": "Cell pointer indirection prevents vectorization."
          }
        ]
      },
      {
        "id": "mat-handles-lambdas",
        "title": "Function Handles (@), Closures & Optimization Callbacks",
        "chapterTitle": "Chapter 2: Functions, Cell Arrays, Structs & Tables",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Function Handles (@), Closures & Optimization Callbacks",
          "MATLAB core syntax & usage",
          "Anonymous functions snapshot captured variable values at handle creation",
          "Avoid: Forgetting dots in `integral(@(x) x^2, 0, 1)`—`integral` passes "
        ],
        "shortSummary": "Function handles (`@sin`, `@(x) x.^2 + 1`) package named functions or inline anonymous expressions into values passed to numerical solvers (`fzero`, `integral`, `ode45`, `arrayfun`).",
        "whyImportant": "Supplying mathematical objective functions, differential equations, and integrands cleanly.",
        "realWorldUse": "Finding zero crossings `fzero(@(x) cos(x) - x, 0.5)` and integrating signals `integral(f, 0, pi)`.",
        "explanation": [
          "Function handles (`@sin`, `@(x) x.^2 + 1`) package named functions or inline anonymous expressions into values passed to numerical solvers (`fzero`, `integral`, `ode45`, `arrayfun`). Anonymous closures capture enclosing variables at *creation* time (by value!).",
          "**In Practice (MATLAB)**: Supplying mathematical objective functions, differential equations, and integrands cleanly."
        ],
        "howItWorks": "Anonymous functions snapshot captured variable values at handle creation time. Common pitfall to avoid: Forgetting dots in `integral(@(x) x^2, 0, 1)`—`integral` passes a vector `x`, crashing unless written `@(x) x.^2`!",
        "syntax": "f = @(x) x.^2 - 4;\nroot = fzero(f, 1.0);",
        "keyRules": [
          "Anonymous functions snapshot captured variable values at handle creation time.",
          "Remember vector inputs in `integral`: always write element-wise `.^`, `.*`, `./` inside `@(x)` handles!",
          "Pass named functions with `@myFunc` rather than wrapping needlessly as `@(x) myFunc(x)`."
        ],
        "commonMistakes": [
          "Forgetting dots in `integral(@(x) x^2, 0, 1)`—`integral` passes a vector `x`, crashing unless written `@(x) x.^2`!",
          "Mutating `k` after creating `@(x) k * x` expecting the closure to track later changes."
        ],
        "terminology": [
          {
            "term": "Function Handles (@), Closures & Optimization Callbacks",
            "definition": "Function handles (`@sin`, `@(x) x.^2 + 1`) package named functions or inline anonymous expressions into values passed to numerical solvers (`fzero`, `integral`, `ode45`, `arrayfun`)."
          }
        ],
        "code": "k = 3;\ng = @(x) k * x + 1;\nk = 100;\ndisp(g(5))",
        "expectedOutput": "16",
        "lineByLine": [
          {
            "line": "k = 3;",
            "explanation": "`g` snapshots `k = 3` when created!"
          },
          {
            "line": "g = @(x) k * x + 1;",
            "explanation": "Reassigning `k = 100` afterward does NOT change `g` (`3 * 5 + 1 = 16`)."
          }
        ],
        "exercise": {
          "title": "Function Handles (@), Closures & Optimization Callbacks Practice",
          "question": "Create `sq = @(x) x .* x;` and print `sq([2 3])` (`4 9`).",
          "requirements": [
            "Anonymous functions snapshot captured variable values at handle creation time."
          ],
          "starterCode": "% anonymous handle\n",
          "hint": "Write `sq = @(x) x .* x; disp(sq([2 3]))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "     4     9"
            }
          ],
          "solutionCode": "sq = @(x) x .* x;\ndisp(sq([2 3]))",
          "solutionExplanation": "Write `sq = @(x) x .* x; disp(sq([2 3]))`. Produces exact output `     4     9`."
        },
        "mcqs": [
          {
            "q": "If `a = 2; f = @(x) a * x; a = 9;`, what is `f(3)`?",
            "opts": [
              "27",
              "6 (captures `a = 2` at creation time)",
              "Error",
              "18"
            ],
            "ans": 1,
            "exp": "MATLAB anonymous handles capture workspace values by snapshot."
          },
          {
            "q": "Why does `integral(@(x) x^2, 0, 1)` throw an error unless changed to `x.^2`?",
            "opts": [
              "No limits",
              "`integral` evaluates vectorized batches of `x`, requiring element-wise `.^`",
              "Need string",
              "Invalid domain"
            ],
            "ans": 1,
            "exp": "Adaptive quadrature sends vector intervals."
          },
          {
            "q": "How do you create a handle to existing named function `myStep`?",
            "opts": [
              "`&myStep`",
              "`@myStep`",
              "`fn(myStep)`",
              "`:myStep`"
            ],
            "ans": 1,
            "exp": "`@name` binds a function handle."
          },
          {
            "q": "Why prefer `integral(@sin, 0, pi)` over `integral(@(x) sin(x), 0, pi)`?",
            "opts": [
              "Same speed",
              "Direct handle avoids extra anonymous wrapper invocation overhead",
              "Only `@sin` works",
              "Uses integers"
            ],
            "ans": 1,
            "exp": "Eliminates trivial wrapper forwarding."
          },
          {
            "q": "What can `@(varargin)` capture?",
            "opts": [
              "Only 1 arg",
              "Variable-length arguments",
              "Only matrices",
              "Nothing"
            ],
            "ans": 1,
            "exp": "Supports variadic signatures."
          }
        ]
      },
      {
        "id": "mat-oop-handle",
        "title": "OOP: Value Classes vs Handle Classes",
        "chapterTitle": "Chapter 2: Functions, Cell Arrays, Structs & Tables",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "OOP: Value Classes vs Handle Classes",
          "MATLAB core syntax & usage",
          "First parameter of every non-Static method is implicitly the instance `o",
          "Avoid: Calling `obj.increment()` on a *value* class without assigning `"
        ],
        "shortSummary": "Plain `classdef Point` inherits Copy-on-Write value semantics (mutating methods must return updated `obj`).",
        "whyImportant": "Building stateful hardware interfaces, GUI controllers, and shared in-place caches without returning `obj` on every call.",
        "realWorldUse": "Serial instrument drivers (`classdef Scope < handle`), graphics handles, and stateful filters.",
        "explanation": [
          "Plain `classdef Point` inherits Copy-on-Write value semantics (mutating methods must return updated `obj`). Inheriting `classdef Buffer < handle` turns instances into mutable reference-counted objects (plus clean `delete(obj)` destructors and event listeners).",
          "**In Practice (MATLAB)**: Building stateful hardware interfaces, GUI controllers, and shared in-place caches without returning `obj` on every call."
        ],
        "howItWorks": "First parameter of every non-Static method is implicitly the instance `obj`. Common pitfall to avoid: Calling `obj.increment()` on a *value* class without assigning `obj = obj.increment()`, silently discarding state change!",
        "syntax": "classdef Counter < handle\n    properties\n        count = 0\n    end\n    methods\n        function inc(obj); obj.count = obj.count + 1; end\n    end\nend",
        "keyRules": [
          "First parameter of every non-Static method is implicitly the instance `obj`.",
          "Always inherit `< handle` for resource owners implementing `delete(obj)` RAII cleanup.",
          "Beware storing default mutable handle instance directly on property line (`prop = MyHandle()` shares one instance across ALL objects! Initialize inside constructor instead!)."
        ],
        "commonMistakes": [
          "Calling `obj.increment()` on a *value* class without assigning `obj = obj.increment()`, silently discarding state change!",
          "Initializing `items = HandleObj()` directly in `properties` block—every instance shares the *same* `items` reference!"
        ],
        "terminology": [
          {
            "term": "OOP: Value Classes vs Handle Classes",
            "definition": "Plain `classdef Point` inherits Copy-on-Write value semantics (mutating methods must return updated `obj`)."
          }
        ],
        "code": "% Simulated handle vs value semantics\n% classdef Box < handle updates state in place\ncount = 0;\ncount = count + 1;\ndisp(count)",
        "expectedOutput": "1",
        "lineByLine": [
          {
            "line": "% Simulated handle vs value semantics",
            "explanation": "Value class methods mutate a copy unless `[obj] = method(obj)` returns `obj`."
          },
          {
            "line": "% classdef Box < handle updates state in place",
            "explanation": "Handle subclasses mutate shared state directly across references."
          }
        ],
        "exercise": {
          "title": "OOP: Value Classes vs Handle Classes Practice",
          "question": "Print `handle mutates` to distinguish `< handle` classes from value classes.",
          "requirements": [
            "First parameter of every non-Static method is implicitly the instance `obj`."
          ],
          "starterCode": "% OOP concept check\n",
          "hint": "Call `disp(\"handle mutates\")`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "handle mutates"
            }
          ],
          "solutionCode": "disp(\"handle mutates\")",
          "solutionExplanation": "Call `disp(\"handle mutates\")`. Produces exact output `handle mutates`."
        },
        "mcqs": [
          {
            "q": "What happens if `obj.step()` mutates `obj.x` on a plain `classdef Sim` (NOT `< handle`) without `obj = obj.step()`?",
            "opts": [
              "Mutates in place",
              "Caller's `obj` stays unchanged because non-handle classes use Copy-on-Write value semantics",
              "Throws compile error",
              "Deletes obj"
            ],
            "ans": 1,
            "exp": "Value classes require returning the modified instance."
          },
          {
            "q": "Why inherit `< handle` for hardware or file-stream wrapper classes?",
            "opts": [
              "Smaller size",
              "Provides shared reference semantics and automatic `delete(obj)` destructor lifecycle",
              "Skips constructor",
              "Forces double precision"
            ],
            "ans": 1,
            "exp": "Handle objects share identity and trigger `delete` cleanup."
          },
          {
            "q": "What bug happens if `properties; buf = SubHandle(); end` constructs a handle object right in the `properties` block?",
            "opts": [
              "Syntax error",
              "MATLAB evaluates default expressions ONCE at class load, sharing one `buf` across ALL instances!",
              "Too fast",
              "Fails on Mac"
            ],
            "ans": 1,
            "exp": "Always construct nested handle properties inside the constructor."
          },
          {
            "q": "How are static factory methods declared inside `classdef`?",
            "opts": [
              "`static` keyword",
              "`methods (Static) ... end`",
              "`@staticmethod`",
              "`global`"
            ],
            "ans": 1,
            "exp": "Method attributes live in `methods (Static)`."
          },
          {
            "q": "What always goes as the first argument of a normal instance method in MATLAB?",
            "opts": [
              "Nothing",
              "The instance variable (`obj` or `self`) explicitly",
              "`this` automatically",
              "`cls`"
            ],
            "ans": 1,
            "exp": "Instance methods declare `(obj, ...)` explicitly."
          }
        ]
      },
      {
        "id": "mat-logical-find",
        "title": "Logical Ops, Any/All, Find & Conditional Vectorization",
        "chapterTitle": "Chapter 2: Functions, Cell Arrays, Structs & Tables",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Logical Ops, Any/All, Find & Conditional Vectorization",
          "MATLAB core syntax & usage",
          "Avoid redundant `A(find(A > 0))`—use direct logical indexing `A(A > 0)` ",
          "Avoid: Writing `if A > 0` when `A` is a vector—MATLAB treats `if vec` a"
        ],
        "shortSummary": "Replacing `if` inside loops with `any`, `all`, `find`, and logical masks (`y = (x >= 0) .* x`) speeds up conditionals 20-100x across arrays.",
        "whyImportant": "Writing branchless vectorized clamping, filtering, and anomaly detection.",
        "realWorldUse": "ReLU activation `max(0, x)`, outlier clamping, and trigger edge detection (`find(diff(v > thr) == 1)`).",
        "explanation": [
          "Replacing `if` inside loops with `any`, `all`, `find`, and logical masks (`y = (x >= 0) .* x`) speeds up conditionals 20-100x across arrays. Note `find(mask)` returns numeric indices—when directly indexing `A`, keeping bare logical `mask` (`A(mask)`) is even faster than `A(find(mask))`!",
          "**In Practice (MATLAB)**: Writing branchless vectorized clamping, filtering, and anomaly detection."
        ],
        "howItWorks": "Avoid redundant `A(find(A > 0))`—use direct logical indexing `A(A > 0)` directly! Common pitfall to avoid: Writing `if A > 0` when `A` is a vector—MATLAB treats `if vec` as true only if *every* element is non-zero (`all`), masking partial positives silently!",
        "syntax": "idx = find(v > 5, 1, \"first\");\ny = max(0, v);",
        "keyRules": [
          "Avoid redundant `A(find(A > 0))`—use direct logical indexing `A(A > 0)` directly!",
          "Use `any(isnan(x), \"all\")` to test entire multi-dimensional matrices cleanly.",
          "Remember `max(A, B)` is element-wise when given two args (`max(0, v)`), and max over dimension 1 when given one matrix (`max(M)`)."
        ],
        "commonMistakes": [
          "Writing `if A > 0` when `A` is a vector—MATLAB treats `if vec` as true only if *every* element is non-zero (`all`), masking partial positives silently!",
          "Writing `A(find(mask))` wastefully creating an index vector when `A(mask)` works directly."
        ],
        "terminology": [
          {
            "term": "Logical Ops, Any/All, Find & Conditional Vectorization",
            "definition": "Replacing `if` inside loops with `any`, `all`, `find`, and logical masks (`y = (x >= 0) .* x`) speeds up conditionals 20-100x across arrays."
          }
        ],
        "code": "v = [-3 4 -1 9 2];\nfirstBig = find(v > 5, 1, \"first\");\nfprintf(\"idx=%d max0=%d\\n\", firstBig, sum(max(0, v)))",
        "expectedOutput": "idx=4 max0=15",
        "lineByLine": [
          {
            "line": "v = [-3 4 -1 9 2];",
            "explanation": "`find(v > 5, 1, \"first\")` locates first index (`4`, where value is `9`)."
          },
          {
            "line": "firstBig = find(v > 5, 1, \"first\");",
            "explanation": "`max(0, v)` clamps negatives cleanly -> `[0 4 0 9 2]` summing to `15`."
          }
        ],
        "exercise": {
          "title": "Logical Ops, Any/All, Find & Conditional Vectorization Practice",
          "question": "Given `a = [1 6 3 8];`, print count of elements `> 4` (`nnz(a > 4)`) using `disp`.",
          "requirements": [
            "Avoid redundant `A(find(A > 0))`—use direct logical indexing `A(A > 0)` directly!"
          ],
          "starterCode": "a = [1 6 3 8];\n",
          "hint": "Write `disp(nnz(a > 4))` (or `sum(a > 4)`).",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "2"
            }
          ],
          "solutionCode": "a = [1 6 3 8];\ndisp(nnz(a > 4))",
          "solutionExplanation": "Write `disp(nnz(a > 4))` (or `sum(a > 4)`). Produces exact output `2`."
        },
        "mcqs": [
          {
            "q": "Why prefer `A(A > 0)` over `A(find(A > 0))`?",
            "opts": [
              "No diff",
              "`A(A > 0)` uses the boolean mask directly without allocating an intermediate integer index array",
              "Find throws errors",
              "Find drops NaNs"
            ],
            "ans": 1,
            "exp": "Logical indexing skips extra `find` allocation."
          },
          {
            "q": "What trap happens if you write `if vec > 0` for `vec = [1 0 1]`?",
            "opts": [
              "Runs for indices 1 and 3",
              "Evaluates false because `if vec` implicitly checks `all(vec)`!",
              "Throws error",
              "Runs 3 times"
            ],
            "ans": 1,
            "exp": "Always be explicit with `any(...)` or `all(...)` on vectors."
          },
          {
            "q": "What does `nnz(a > 5)` compute cleanly?",
            "opts": [
              "Sum of values > 5",
              "Count of nonzero/true elements matching `a > 5`",
              "First index",
              "Max"
            ],
            "ans": 1,
            "exp": "`nnz` counts nonzero elements."
          },
          {
            "q": "What does `find(mask, 1, \"first\")` guarantee?",
            "opts": [
              "All indices",
              "Stops immediately after finding the first matching index",
              "Returns logical",
              "Sorts indices"
            ],
            "ans": 1,
            "exp": "Terminates early with at most 1 index."
          },
          {
            "q": "How do you replace all `NaN`s in `x` with `0`?",
            "opts": [
              "`x(x == NaN) = 0`",
              "`x(isnan(x)) = 0`",
              "`clear NaN`",
              "`x(x == 0)`"
            ],
            "ans": 1,
            "exp": "`NaN == NaN` is always false (`0`); always use `isnan(x)`!"
          }
        ]
      }
    ]
  },
  {
    "id": "mat-m3-linalg-dsp",
    "title": "Module 3: Linear Algebra, FFT, Plotting & Statistics",
    "description": "Linear Systems, Eigenvalues, SVD & Sparse Matrices, FFT Spectral Analysis, Windowing & Publication Plots, Reshape, Permute, Accumarray & Vectorized Reductions, Numerical Integration, ODEs (ode45) & Root Finding.",
    "topics": [
      {
        "id": "mat-linear-algebra",
        "title": "Linear Systems, Eigenvalues, SVD & Sparse Matrices",
        "chapterTitle": "Chapter 3: Linear Algebra, FFT, Plotting & Statistics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Linear Systems, Eigenvalues, SVD & Sparse Matrices",
          "MATLAB core syntax & usage",
          "Always solve with `A \\ b` rather than `inv(A) * b` for accuracy and spee",
          "Avoid: Solving linear systems via `x = inv(A) * b` in engineering homew"
        ],
        "shortSummary": "Built directly on LAPACK, MATLAB expresses linear algebra identically to mathematical notation: `x = A \\ b` solves systems (or least squares for rectangular overdetermined `A`), `[V, D] = eig(A)` finds eigenvectors/eigenvalues, `[U, S, V] = svd(A)` decomposes any matrix, and `sparse` avoids storing zeros.",
        "whyImportant": "Fitting linear regression `A \\ y`, PCA dimensionality reduction, and structural dynamics.",
        "realWorldUse": "Kalman filters, PCA compression (`svd`), and FEM sparse stiffness systems.",
        "explanation": [
          "Built directly on LAPACK, MATLAB expresses linear algebra identically to mathematical notation: `x = A \\ b` solves systems (or least squares for rectangular overdetermined `A`), `[V, D] = eig(A)` finds eigenvectors/eigenvalues, `[U, S, V] = svd(A)` decomposes any matrix, and `sparse` avoids storing zeros.",
          "**In Practice (MATLAB)**: Fitting linear regression `A \\ y`, PCA dimensionality reduction, and structural dynamics."
        ],
        "howItWorks": "Always solve with `A \\ b` rather than `inv(A) * b` for accuracy and speed. Common pitfall to avoid: Solving linear systems via `x = inv(A) * b` in engineering homework/production.",
        "syntax": "x = A \\ b;\n[U, S, V] = svd(A);",
        "keyRules": [
          "Always solve with `A \\ b` rather than `inv(A) * b` for accuracy and speed.",
          "For `inv(A) * b`, conditioning amplifies numerical noise by condition number `cond(A)`.",
          "Assemble sparse matrices using triplet constructor `sparse(i, j, v, m, n)` instead of looped element assignment."
        ],
        "commonMistakes": [
          "Solving linear systems via `x = inv(A) * b` in engineering homework/production.",
          "Neglecting `cond(A)` when an ill-conditioned matrix gives huge spurious weights."
        ],
        "terminology": [
          {
            "term": "Linear Systems, Eigenvalues, SVD & Sparse Matrices",
            "definition": "Built directly on LAPACK, MATLAB expresses linear algebra identically to mathematical notation: `x = A \\ b` solves systems (or least squares for rectangular overdetermined `A`), `[V, D] = eig(A)` finds eigenvectors/eigenvalues, `[U, S, V] = svd(A)` decomposes any matrix, and `sparse` avoids storing zeros."
          }
        ],
        "code": "A = [2 1; 1 3];\nb = [5; 10];\nx = A \\ b;\ndisp(round(x'))",
        "expectedOutput": "     1     3",
        "lineByLine": [
          {
            "line": "A = [2 1; 1 3];",
            "explanation": "Solves `2x1 + x2 = 5` and `x1 + 3x2 = 10`."
          },
          {
            "line": "b = [5; 10];",
            "explanation": "Returns `[1; 3]`, displayed row-wise via transpose `x'`."
          }
        ],
        "exercise": {
          "title": "Linear Systems, Eigenvalues, SVD & Sparse Matrices Practice",
          "question": "Solve `[3 0; 0 4] \\ [9; 20]` and print `disp((A \\ b)')` (`3 5`).",
          "requirements": [
            "Always solve with `A \\ b` rather than `inv(A) * b` for accuracy and speed."
          ],
          "starterCode": "A = [3 0; 0 4]; b = [9; 20];\n",
          "hint": "Write `disp((A \\ b)')`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "     3     5"
            }
          ],
          "solutionCode": "A = [3 0; 0 4]; b = [9; 20];\ndisp((A \\ b)')",
          "solutionExplanation": "Write `disp((A \\ b)')`. Produces exact output `     3     5`."
        },
        "mcqs": [
          {
            "q": "Why prefer `x = A \\ b` over `x = inv(A) * b` in MATLAB?",
            "opts": [
              "No diff",
              "Backslash uses direct factorizations (LU/Cholesky/QR), which is faster and numerically far more accurate",
              "Only for 2x2",
              "Uses GPU"
            ],
            "ans": 1,
            "exp": "Avoid forming explicit matrix inverses."
          },
          {
            "q": "What does `A \\ b` compute automatically when `A` is tall rectangular (`m > n`)?",
            "opts": [
              "Throws error",
              "Least-squares solution minimizing `norm(A*x - b)` via QR",
              "Padded zeros",
              "Returns empty"
            ],
            "ans": 1,
            "exp": "QR factorization produces the ordinary least-squares fit cleanly."
          },
          {
            "q": "Which decomposition always exists for ANY rectangular `m x n` matrix `A`?",
            "opts": [
              "`chol(A)`",
              "`svd(A)`",
              "`eig(A)`",
              "`inv(A)`"
            ],
            "ans": 1,
            "exp": "Singular Value Decomposition works on any matrix shape."
          },
          {
            "q": "What measures numerical sensitivity of linear solve `A * x = b`?",
            "opts": [
              "`det(A)`",
              "`cond(A)` (condition number)",
              "`trace(A)`",
              "`rank(A)`"
            ],
            "ans": 1,
            "exp": "High `cond(A)` warns small measurement noise explodes in `x`."
          },
          {
            "q": "How should huge sparse matrices be constructed efficiently?",
            "opts": [
              "Loop `S(i,j) = v`",
              "`sparse(rows, cols, vals, m, n)` in one batch",
              "`zeros` then cast",
              "Cell matrix"
            ],
            "ans": 1,
            "exp": "Batch triplet assembly avoids O(nnz^2) CSC shifts."
          }
        ]
      },
      {
        "id": "mat-plots-fft",
        "title": "FFT Spectral Analysis, Windowing & Publication Plots",
        "chapterTitle": "Chapter 3: Linear Algebra, FFT, Plotting & Statistics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "FFT Spectral Analysis, Windowing & Publication Plots",
          "MATLAB core syntax & usage",
          "Normalize FFT output by signal length `L` (and double positive interior ",
          "Avoid: Forgetting to divide `abs(fft(x))` by `N`, leaving spectrum scal"
        ],
        "shortSummary": "MATLAB `fft(sig)` transforms time-domain signals into frequency spectra; scaling magnitude properly (`abs(Y/L)` and single-sided `P1(2:end-1) = 2*P1(2:end-1)`) recovers true sinusoid amplitudes.",
        "whyImportant": "Diagnosing harmonics, resonances, and filter frequency responses.",
        "realWorldUse": "Vibration fault diagnostics, audio EQ analyzers, and RF modulation inspection.",
        "explanation": [
          "MATLAB `fft(sig)` transforms time-domain signals into frequency spectra; scaling magnitude properly (`abs(Y/L)` and single-sided `P1(2:end-1) = 2*P1(2:end-1)`) recovers true sinusoid amplitudes. Vector graphics plots (`plot`, `hold on`, `tiledlayout`, `exportgraphics`) ship publication-grade visuals.",
          "**In Practice (MATLAB)**: Diagnosing harmonics, resonances, and filter frequency responses."
        ],
        "howItWorks": "Normalize FFT output by signal length `L` (and double positive interior frequencies `2:end-1` for single-sided amplitude spectrum). Common pitfall to avoid: Forgetting to divide `abs(fft(x))` by `N`, leaving spectrum scaled by sample count.",
        "syntax": "Y = fft(sig);\nP2 = abs(Y / L);",
        "keyRules": [
          "Normalize FFT output by signal length `L` (and double positive interior frequencies `2:end-1` for single-sided amplitude spectrum).",
          "Always apply a window (`hann`, `hamming`) when signal frequency is non-periodic in the FFT window to minimize spectral leakage!",
          "Plot clean multi-curves using `tiledlayout` + `nexttile` (modern replacement for `subplot`) and `hold on` / `hold off`."
        ],
        "commonMistakes": [
          "Forgetting to divide `abs(fft(x))` by `N`, leaving spectrum scaled by sample count.",
          "Calling `plot(y)` twice without `hold on`, silently overwriting the first curve!"
        ],
        "terminology": [
          {
            "term": "FFT Spectral Analysis, Windowing & Publication Plots",
            "definition": "MATLAB `fft(sig)` transforms time-domain signals into frequency spectra; scaling magnitude properly (`abs(Y/L)` and single-sided `P1(2:end-1) = 2*P1(2:end-1)`) recovers true sinusoid amplitudes."
          }
        ],
        "code": "sig = [1 0 -1 0];\nY = fft(sig);\nP = round(abs(Y));\ndisp(P)",
        "expectedOutput": "     0     2     0     2",
        "lineByLine": [
          {
            "line": "sig = [1 0 -1 0];",
            "explanation": "4-point DFT of cosine `[1, 0, -1, 0]` puts energy cleanly in bins `k=2` and `k=4` (`|Y|=2`, symmetric Nyquist mirror!)."
          }
        ],
        "exercise": {
          "title": "FFT Spectral Analysis, Windowing & Publication Plots Practice",
          "question": "Compute `sum(round(abs(fft([2 2 2 2]))))` (DC bin equals `8`, rest `0`) and print it.",
          "requirements": [
            "Normalize FFT output by signal length `L` (and double positive interior frequencies `2:end-1` for single-sided amplitude spectrum)."
          ],
          "starterCode": "x = [2 2 2 2];\n",
          "hint": "Write `disp(sum(round(abs(fft(x)))))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "8"
            }
          ],
          "solutionCode": "x = [2 2 2 2];\ndisp(sum(round(abs(fft(x)))))",
          "solutionExplanation": "Write `disp(sum(round(abs(fft(x)))))`. Produces exact output `8`."
        },
        "mcqs": [
          {
            "q": "Why divide `abs(fft(x))` by signal length `L` when reading amplitude?",
            "opts": [
              "Faster FFT",
              "DFT definition sums `L` samples without dividing by `1/L`",
              "Avoids negative frequencies",
              "Only needed for real"
            ],
            "ans": 1,
            "exp": "Raw DFT scales with sample count `L`."
          },
          {
            "q": "What causes \"spectral leakage\" when computing `fft` on an arbitrary snippet?",
            "opts": [
              "Float32",
              "Discontinuity at periodic boundaries when non-integer wave cycles fit inside the window",
              "Low sample rate",
              "Missing hold on"
            ],
            "ans": 1,
            "exp": "Apply `hann(L)` windowing before `fft` to suppress side lobes."
          },
          {
            "q": "Which modern R2019b+ layout replaces `subplot` cleanly with tighter padding control?",
            "opts": [
              "`gridlayout`",
              "`tiledlayout` + `nexttile`",
              "`panel`",
              "`frames`"
            ],
            "ans": 1,
            "exp": "`tiledlayout` handles shared titles and margins better."
          },
          {
            "q": "For a constant signal `[5 5 5 5]`, which FFT bin holds non-zero energy?",
            "opts": [
              "Nyquist bin",
              "Bin 1 (0 Hz / DC component) equal to `sum(x) = 20`",
              "All equal",
              "Bin 2"
            ],
            "ans": 1,
            "exp": "Constant offset lives purely at DC (`k=1`)."
          },
          {
            "q": "How do you overlay a second `plot` curve onto existing axes?",
            "opts": [
              "`keep on`",
              "`hold on`",
              "`append on`",
              "`layer on`"
            ],
            "ans": 1,
            "exp": "`hold on` retains previous plot series."
          }
        ]
      },
      {
        "id": "mat-broadcasting-reshape",
        "title": "Reshape, Permute, Accumarray & Vectorized Reductions",
        "chapterTitle": "Chapter 3: Linear Algebra, FFT, Plotting & Statistics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Reshape, Permute, Accumarray & Vectorized Reductions",
          "MATLAB core syntax & usage",
          "`reshape(v, rows, [])` computes the missing dimension automatically!",
          "Avoid: Using `reshape(M, cols, rows)` thinking it transposes a matrix—i"
        ],
        "shortSummary": "Data shaping transforms (`reshape`, `permute`, `squeeze`, `repmat`) manipulate metadata strides with minimal copying, while dimension-aware reductions (`mean(A, 2)`, `sum(A, \"all\")`, `accumarray`) summarize across columns, rows, or arbitrary group buckets without slow `for` loops.",
        "whyImportant": "Reshaping flattened sensor buffers into channels x frames and computing grouped aggregations cleanly.",
        "realWorldUse": "EEG multi-channel epoching `(channels x time x trials)` and grouped bin averages.",
        "explanation": [
          "Data shaping transforms (`reshape`, `permute`, `squeeze`, `repmat`) manipulate metadata strides with minimal copying, while dimension-aware reductions (`mean(A, 2)`, `sum(A, \"all\")`, `accumarray`) summarize across columns, rows, or arbitrary group buckets without slow `for` loops.",
          "**In Practice (MATLAB)**: Reshaping flattened sensor buffers into channels x frames and computing grouped aggregations cleanly."
        ],
        "howItWorks": "`reshape(v, rows, [])` computes the missing dimension automatically! Common pitfall to avoid: Using `reshape(M, cols, rows)` thinking it transposes a matrix—it preserves linear memory order instead (`M.'` transposes!).",
        "syntax": "M = reshape(1:6, 2, 3);\ncolMeans = mean(M, 1);",
        "keyRules": [
          "`reshape(v, rows, [])` computes the missing dimension automatically!",
          "Use `permute(A, order)` to swap axes cleanly—NEVER `reshape` to transpose (`reshape` preserves memory order, scrambling rows/cols!).",
          "Use `squeeze(A)` to drop singleton dimensions of size `1` (note: leaves 2D shapes unchanged)."
        ],
        "commonMistakes": [
          "Using `reshape(M, cols, rows)` thinking it transposes a matrix—it preserves linear memory order instead (`M.'` transposes!).",
          "Calling `sum(vec)` without checking if `vec` could unexpectedly be `1x1` or `Mx1`—specify `sum(v, \"all\")` or `dim` explicitly (`sum(M, 2)`)."
        ],
        "terminology": [
          {
            "term": "Reshape, Permute, Accumarray & Vectorized Reductions",
            "definition": "Data shaping transforms (`reshape`, `permute`, `squeeze`, `repmat`) manipulate metadata strides with minimal copying, while dimension-aware reductions (`mean(A, 2)`, `sum(A, \"all\")`, `accumarray`) summarize across columns, rows, or arbitrary group buckets without slow `for` loops."
          }
        ],
        "code": "M = reshape(1:6, 2, 3);\ndisp(M)\ndisp(sum(M, 1))",
        "expectedOutput": "     1     3     5\n     2     4     6\n\n     3     7    11",
        "lineByLine": [
          {
            "line": "M = reshape(1:6, 2, 3);",
            "explanation": "`reshape(1:6, 2, 3)` fills column-major: col1 `[1;2]`, col2 `[3;4]`, col3 `[5;6]`."
          },
          {
            "line": "disp(M)",
            "explanation": "`sum(M, 1)` reduces down dimension 1 (rows), giving column sums `[3 7 11]`."
          }
        ],
        "exercise": {
          "title": "Reshape, Permute, Accumarray & Vectorized Reductions Practice",
          "question": "Reshape `1:4` into `2x2` (`[1 3; 2 4]`) and print row sums `sum(M, 2)` (`4; 6`).",
          "requirements": [
            "`reshape(v, rows, [])` computes the missing dimension automatically!"
          ],
          "starterCode": "M = reshape(1:4, 2, 2);\n",
          "hint": "Write `disp(sum(M, 2))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "     4\n     6"
            }
          ],
          "solutionCode": "M = reshape(1:4, 2, 2);\ndisp(sum(M, 2))",
          "solutionExplanation": "Write `disp(sum(M, 2))`. Produces exact output `     4\n     6`."
        },
        "mcqs": [
          {
            "q": "Why does `reshape(M, size(M,2), size(M,1))` NOT produce transpose `M.'`?",
            "opts": [
              "Throws error",
              "`reshape` keeps column-major elements in identical linear order, scrambling matrix alignment",
              "Drops zeros",
              "Conjugates"
            ],
            "ans": 1,
            "exp": "Use `.'` or `permute` to reorder axes."
          },
          {
            "q": "Which argument reduces `sum` across each ROW (giving a column vector of row sums)?",
            "opts": [
              "`sum(M, 1)`",
              "`sum(M, 2)`",
              "`sum(M, \"col\")`",
              "`sum(M)`"
            ],
            "ans": 1,
            "exp": "Dimension `2` sums across columns inside each row."
          },
          {
            "q": "What does `reshape(1:12, 3, [])` infer?",
            "opts": [
              "Error",
              "Automatically infers 4 columns (`3 x 4`)",
              "1x12",
              "Zeros"
            ],
            "ans": 1,
            "exp": "At most one dimension can be `[]`."
          },
          {
            "q": "What does `squeeze(zeros(2, 1, 5))` output?",
            "opts": [
              "Error",
              "`2 x 5` matrix dropping the singleton dimension 2",
              "`1 x 10`",
              "`2 x 1`"
            ],
            "ans": 1,
            "exp": "`squeeze` removes axes of size `1`."
          },
          {
            "q": "How does `M = reshape(1:6, 2, 3)` populate elements?",
            "opts": [
              "Across top row first",
              "Column by column: `[1 3 5; 2 4 6]`",
              "Diagonal",
              "Random"
            ],
            "ans": 1,
            "exp": "Column-major order fills column 1, then column 2, etc."
          }
        ]
      },
      {
        "id": "mat-ode-optimization",
        "title": "Numerical Integration, ODEs (ode45) & Root Finding",
        "chapterTitle": "Chapter 3: Linear Algebra, FFT, Plotting & Statistics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Numerical Integration, ODEs (ode45) & Root Finding",
          "MATLAB core syntax & usage",
          "Start with `ode45` for smooth non-stiff ODEs; switch immediately to `ode",
          "Avoid: Returning a row vector from an `ode45` derivative function—throw"
        ],
        "shortSummary": "MATLAB includes battle-tested adaptive numerical solvers out of the box: `ode45` (Dormand-Prince Runge-Kutta for non-stiff ODEs), `ode15s` (for stiff systems!), `fzero` (1D nonlinear root), `integral` (adaptive quadrature), and `polyfit`/`polyval`.",
        "whyImportant": "Simulating continuous dynamical systems without hand-rolling fixed-step Euler instability.",
        "realWorldUse": "Spring-mass-damper responses, RC circuit transients, and reaction kinetics.",
        "explanation": [
          "MATLAB includes battle-tested adaptive numerical solvers out of the box: `ode45` (Dormand-Prince Runge-Kutta for non-stiff ODEs), `ode15s` (for stiff systems!), `fzero` (1D nonlinear root), `integral` (adaptive quadrature), and `polyfit`/`polyval`.",
          "**In Practice (MATLAB)**: Simulating continuous dynamical systems without hand-rolling fixed-step Euler instability."
        ],
        "howItWorks": "Start with `ode45` for smooth non-stiff ODEs; switch immediately to `ode15s` if step sizes collapse on stiff time-scale ratios! Common pitfall to avoid: Returning a row vector from an `ode45` derivative function—throws size/orientation mismatch immediately.",
        "syntax": "[t, y] = ode45(@(t, y) -2*y, [0 2], 1.0);",
        "keyRules": [
          "Start with `ode45` for smooth non-stiff ODEs; switch immediately to `ode15s` if step sizes collapse on stiff time-scale ratios!",
          "Center/scale high-degree fits `[p, S, mu] = polyfit(x, y, deg)` to avoid Vandermonde ill-conditioning.",
          "For `ode45`, remember derivatives `dydt = odefcn(t, y)` ALWAYS return a *column* vector."
        ],
        "commonMistakes": [
          "Returning a row vector from an `ode45` derivative function—throws size/orientation mismatch immediately.",
          "Fitting degree-15 raw polynomials `polyfit(x, y, 15)` without centering (`mu`), hitting extreme oscillation & condition warnings."
        ],
        "terminology": [
          {
            "term": "Numerical Integration, ODEs (ode45) & Root Finding",
            "definition": "MATLAB includes battle-tested adaptive numerical solvers out of the box: `ode45` (Dormand-Prince Runge-Kutta for non-stiff ODEs), `ode15s` (for stiff systems!), `fzero` (1D nonlinear root), `integral` (adaptive quadrature), and `polyfit`/`polyval`."
          }
        ],
        "code": "p = polyfit([0 1 2], [1 3 5], 1);\ndisp(round(polyval(p, 4)))",
        "expectedOutput": "9",
        "lineByLine": [
          {
            "line": "p = polyfit([0 1 2], [1 3 5], 1);",
            "explanation": "Fits degree-1 line `2x + 1` to points `(0,1), (1,3), (2,5)`."
          },
          {
            "line": "disp(round(polyval(p, 4)))",
            "explanation": "Evaluates fitted line at `x = 4` -> `2*4 + 1 = 9`."
          }
        ],
        "exercise": {
          "title": "Numerical Integration, ODEs (ode45) & Root Finding Practice",
          "question": "Fit line `polyfit([1 2], [4 7], 1)` (`y = 3x + 1`) and print `round(polyval(p, 5))` (`16`).",
          "requirements": [
            "Start with `ode45` for smooth non-stiff ODEs; switch immediately to `ode15s` if step sizes collapse on stiff time-scale ratios!"
          ],
          "starterCode": "p = polyfit([1 2], [4 7], 1);\n",
          "hint": "Write `disp(round(polyval(p, 5)))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "16"
            }
          ],
          "solutionCode": "p = polyfit([1 2], [4 7], 1);\ndisp(round(polyval(p, 5)))",
          "solutionExplanation": "Write `disp(round(polyval(p, 5)))`. Produces exact output `16`."
        },
        "mcqs": [
          {
            "q": "When should you switch from `ode45` to `ode15s`?",
            "opts": [
              "When t > 10",
              "When solving a stiff differential system whose rapid transients crawl in `ode45`",
              "For linear algebra",
              "Only for 1D"
            ],
            "ans": 1,
            "exp": "Implicit stiff solvers (`ode15s`) take large stable steps over stiff modes."
          },
          {
            "q": "What orientation MUST `dydt` return in an `ode45` state derivative callback?",
            "opts": [
              "Row vector",
              "Column vector",
              "2D matrix",
              "Cell array"
            ],
            "ans": 1,
            "exp": "ODE integrators stack state derivatives as column vectors."
          },
          {
            "q": "Why request `[p, S, mu] = polyfit(x, y, deg)` for high degrees?",
            "opts": [
              "Prints graph",
              "`mu` centers and scales `x` `(x - mu(1))/mu(2)` for numerical stability",
              "Skips fit",
              "Uses splines"
            ],
            "ans": 1,
            "exp": "Raw powers `[x^10 ...]` become horribly ill-conditioned without centering."
          },
          {
            "q": "What solves a scalar equation `cos(x) - x = 0` near `x0 = 0.5`?",
            "opts": [
              "`ode45`",
              "`fzero(@(x) cos(x)-x, 0.5)`",
              "`roots`",
              "`svd`"
            ],
            "ans": 1,
            "exp": "`fzero` finds 1D nonlinear roots cleanly."
          },
          {
            "q": "Which function adapts step error tolerances for definite integrals `int_a^b f(x) dx`?",
            "opts": [
              "`sum`",
              "`integral`",
              "`trapz`",
              "`cumsum`"
            ],
            "ans": 1,
            "exp": "`integral` uses adaptive Gauss-Kronrod quadrature on function handles."
          }
        ]
      },
      {
        "id": "mat-io-formats",
        "title": "File I/O: .mat, readtable, writetable & Low-Level Binary",
        "chapterTitle": "Chapter 3: Linear Algebra, FFT, Plotting & Statistics",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "File I/O: .mat, readtable, writetable & Low-Level Binary",
          "MATLAB core syntax & usage",
          "Always assign `S = load(\"file.mat\")` into a struct so loaded variables c",
          "Avoid: Calling bare `load(\"data.mat\")` inside a function—fails static a"
        ],
        "shortSummary": "MATLAB persists native variables cleanly into `.mat` binary archives (`save`/`load`—always assign `data = load(...)` into a struct rather than dumping mystery variables into workspace!), reads spreadsheets/CSVs directly as `table`s via `readtable`/`readmatrix`, and writes formatted text with `fopen`/`fprintf`/`fclose`.",
        "whyImportant": "Loading gigabyte datasets reliably without accidental workspace variable shadowing.",
        "realWorldUse": "Automated test-bench data loggers and experiment parameter archiving.",
        "explanation": [
          "MATLAB persists native variables cleanly into `.mat` binary archives (`save`/`load`—always assign `data = load(...)` into a struct rather than dumping mystery variables into workspace!), reads spreadsheets/CSVs directly as `table`s via `readtable`/`readmatrix`, and writes formatted text with `fopen`/`fprintf`/`fclose`.",
          "**In Practice (MATLAB)**: Loading gigabyte datasets reliably without accidental workspace variable shadowing."
        ],
        "howItWorks": "Always assign `S = load(\"file.mat\")` into a struct so loaded variables cannot silently overwrite your code variables! Common pitfall to avoid: Calling bare `load(\"data.mat\")` inside a function—fails static analysis or silently overwrites local variables!",
        "syntax": "S = load(\"run1.mat\");\nT = readtable(\"log.csv\");",
        "keyRules": [
          "Always assign `S = load(\"file.mat\")` into a struct so loaded variables cannot silently overwrite your code variables!",
          "Always pair `fid = fopen(...)` with `onCleanup(@() fclose(fid))` so errors never leak OS file handles.",
          "Use `readmatrix` for pure numeric CSVs and `readtable` for mixed typed column headers (preferring over deprecated `csvread`/`dlmread`)."
        ],
        "commonMistakes": [
          "Calling bare `load(\"data.mat\")` inside a function—fails static analysis or silently overwrites local variables!",
          "Calling legacy `csvread`/`xlsread` instead of modern `readmatrix`/`readtable`."
        ],
        "terminology": [
          {
            "term": "File I/O: .mat, readtable, writetable & Low-Level Binary",
            "definition": "MATLAB persists native variables cleanly into `.mat` binary archives (`save`/`load`—always assign `data = load(...)` into a struct rather than dumping mystery variables into workspace!), reads spreadsheets/CSVs directly as `table`s via `readtable`/`readmatrix`, and writes formatted text with `fopen`/`fprintf`/`fclose`."
          }
        ],
        "code": "fmt = \"%s=%.2f\\n\";\nfprintf(fmt, \"gain\", 1.25)",
        "expectedOutput": "gain=1.25",
        "lineByLine": [
          {
            "line": "fmt = \"%s=%.2f\\n\";",
            "explanation": "`fprintf` prints formatted text directly to stdout (or file ID `fid` from `fopen`)."
          }
        ],
        "exercise": {
          "title": "File I/O: .mat, readtable, writetable & Low-Level Binary Practice",
          "question": "Use `fprintf(\"%s:%d\\n\", \"rows\", 12)` to output `rows:12`.",
          "requirements": [
            "Always assign `S = load(\"file.mat\")` into a struct so loaded variables cannot silently overwrite your code variables!"
          ],
          "starterCode": "% formatted output\n",
          "hint": "Write `fprintf(\"%s:%d\\n\", \"rows\", 12)`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "rows:12"
            }
          ],
          "solutionCode": "fprintf(\"%s:%d\\n\", \"rows\", 12)",
          "solutionExplanation": "Write `fprintf(\"%s:%d\\n\", \"rows\", 12)`. Produces exact output `rows:12`."
        },
        "mcqs": [
          {
            "q": "Why assign `S = load(\"data.mat\")` rather than bare `load(\"data.mat\")`?",
            "opts": [
              "Faster disk read",
              "Prevents dynamically injected variables from overwriting locals or confusing MATLAB JIT",
              "Compresses values",
              "Required for text"
            ],
            "ans": 1,
            "exp": "Loading into a struct keeps scope explicit and static-safe."
          },
          {
            "q": "How do you guarantee `fid = fopen(p, \"w\")` closes even if an exception occurs?",
            "opts": [
              "Try without catch",
              "Register `c = onCleanup(@() fclose(fid));`",
              "Only fclose at end",
              "Clear all"
            ],
            "ans": 1,
            "exp": "`onCleanup` runs automatically when `c` leaves scope."
          },
          {
            "q": "What modern replacement supersedes `csvread` for numeric CSVs?",
            "opts": [
              "`load`",
              "`readmatrix` (and `readtable` for headers)",
              "`fscanf`",
              "`textread`"
            ],
            "ans": 1,
            "exp": "`readmatrix` / `readtable` support missing values and encodings cleanly."
          },
          {
            "q": "What `.mat` version flag supports arrays larger than 2GB?",
            "opts": [
              "`-v4`",
              "`save(..., \"-v7.3\")` (HDF5-based)",
              "`\"-txt\"`",
              "`\"-zip\"`"
            ],
            "ans": 1,
            "exp": "`-v7.3` uses HDF5 for >2GB variables."
          },
          {
            "q": "What happens if `fopen` fails to open a nonexistent read file?",
            "opts": [
              "Throws error",
              "Returns `fid = -1` (check `fid == -1` or error message output!)",
              "Creates empty file",
              "Returns NaN"
            ],
            "ans": 1,
            "exp": "Always inspect `[fid, msg] = fopen(...)` before reading."
          }
        ]
      }
    ]
  },
  {
    "id": "mat-m4-engineering",
    "title": "Module 4: Profiling, Vectorization, Parallelism & Testing",
    "description": "Try/Catch, MException & Arguments Validation Blocks, Profiler, timeit & Vectorized Speedup Patterns, Parallel Computing: parfor Constraints & gpuArray, MATLAB Unit Test Framework (matlab.unittest) & Tolerances.",
    "topics": [
      {
        "id": "mat-errors-validation",
        "title": "Try/Catch, MException & Arguments Validation Blocks",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Try/Catch, MException & Arguments Validation Blocks",
          "MATLAB core syntax & usage",
          "Use `arguments` blocks (R2019b+) at the start of functions for size, cla",
          "Avoid: Catching exceptions and switching on localized `ME.message` pros"
        ],
        "shortSummary": "Modern MATLAB validates function parameters declaratively inside `arguments ..",
        "whyImportant": "Stopping invalid matrices or shapes at the public API boundary with clear diagnostics.",
        "realWorldUse": "Toolbox APIs enforcing positive sampling frequencies (`mustBePositive`).",
        "explanation": [
          "Modern MATLAB validates function parameters declaratively inside `arguments ... end` blocks (`x (1,:) double {mustBePositive} = [1 2]`), reducing boilerplate `validateattributes`, while `try / catch ME` catches `MException`s with structured identifiers (`\"Pkg:BadInput\"`).",
          "**In Practice (MATLAB)**: Stopping invalid matrices or shapes at the public API boundary with clear diagnostics."
        ],
        "howItWorks": "Use `arguments` blocks (R2019b+) at the start of functions for size, class, validator, and default constraints. Common pitfall to avoid: Catching exceptions and switching on localized `ME.message` prose instead of stable `ME.identifier`.",
        "syntax": "arguments\n    fs (1,1) double {mustBePositive}\nend",
        "keyRules": [
          "Use `arguments` blocks (R2019b+) at the start of functions for size, class, validator, and default constraints.",
          "Include structured `\"Comp:Mnem\"` IDs in `error` and `warning` calls so callers can catch or suppress deterministically.",
          "Use `assert(cond, id, msg)` for runtime invariant checks."
        ],
        "commonMistakes": [
          "Catching exceptions and switching on localized `ME.message` prose instead of stable `ME.identifier`.",
          "Swallowing exceptions in an empty `catch` block without logging or rethrowing."
        ],
        "terminology": [
          {
            "term": "Try/Catch, MException & Arguments Validation Blocks",
            "definition": "Modern MATLAB validates function parameters declaratively inside `arguments .."
          }
        ],
        "code": "try\n    error(\"App:ZeroDiv\", \"invalid divisor\")\ncatch ME\n    disp(ME.identifier)\nend",
        "expectedOutput": "App:ZeroDiv",
        "lineByLine": [
          {
            "line": "try",
            "explanation": "Throws structured `MException` with component:mnemonic ID."
          },
          {
            "line": "    error(\"App:ZeroDiv\", \"invalid divisor\")",
            "explanation": "`catch ME` inspects `.identifier` cleanly without parsing human text."
          }
        ],
        "exercise": {
          "title": "Try/Catch, MException & Arguments Validation Blocks Practice",
          "question": "Print `caught` inside a `catch` block after calling `error(\"x\")`.",
          "requirements": [
            "Use `arguments` blocks (R2019b+) at the start of functions for size, class, validator, and default constraints."
          ],
          "starterCode": "try\n    error(\"x\")\ncatch\n\nend\n",
          "hint": "Place `disp(\"caught\")` inside `catch`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "caught"
            }
          ],
          "solutionCode": "try\n    error(\"x\")\ncatch\n    disp(\"caught\")\nend",
          "solutionExplanation": "Place `disp(\"caught\")` inside `catch`. Produces exact output `caught`."
        },
        "mcqs": [
          {
            "q": "What does `arguments; fs (1,1) double {mustBePositive}; end` verify?",
            "opts": [
              "Text string",
              "Scalar `(1,1)` `double` strictly `> 0` before the body runs",
              "Global var",
              "GPU array"
            ],
            "ans": 1,
            "exp": "Declarative shape, class, and value validation."
          },
          {
            "q": "Why pass an identifier (`error(\"Sim:BadDim\", ...)`) instead of bare `error(\"...\")`?",
            "opts": [
              "Shorter",
              "Enables stable catching via `ME.identifier` regardless of message wording/locale",
              "Prints in green",
              "Runs faster"
            ],
            "ans": 1,
            "exp": "Identifiers decouple error classification from human strings."
          },
          {
            "q": "Which variable captures the error object in `try ... catch`?",
            "opts": [
              "`except`",
              "Any named variable after `catch` (`catch ME`)",
              "`lasterr` global only",
              "`err` keyword"
            ],
            "ans": 1,
            "exp": "`catch ME` binds an `MException` instance."
          },
          {
            "q": "Can MATLAB `arguments` convert `\"5\"` cleanly if a string scalar is expected?",
            "opts": [
              "Never",
              "Yes, type constraints perform automatic compatible conversion (`double(\"5\")` or `\"abc\"` -> `string`)",
              "Throws syntax error",
              "Only integers"
            ],
            "ans": 1,
            "exp": "Declared class converts compatible inputs automatically."
          },
          {
            "q": "How do you trigger a non-fatal diagnostic message?",
            "opts": [
              "`warn`",
              "`warning(\"Pkg:ID\", \"msg\")`",
              "`info`",
              "`disp_err`"
            ],
            "ans": 1,
            "exp": "`warning` prints alert without halting execution (unless turned into error)."
          }
        ]
      },
      {
        "id": "mat-profiling-vectorization",
        "title": "Profiler, timeit & Vectorized Speedup Patterns",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Profiler, timeit & Vectorized Speedup Patterns",
          "MATLAB core syntax & usage",
          "Measure functions with `timeit(@() fn(x))` rather than single `tic/toc` ",
          "Avoid: Benchmarking un-warmed scripts with one `tic/toc` call in global"
        ],
        "shortSummary": "Because MATLAB's JIT optimizes loops well for pure scalars, remaining bottlenecks usually hide in dynamic allocations, function-call overhead in tiny loops, non-contiguous memory strides, or unvectorized math (`pdist2`, `diff`, `cumsum`, `movmean`, `filter`).",
        "whyImportant": "Pinpointing real bottlenecks rather than guessing and utilizing fast built-in sliding/cumulative primitives.",
        "realWorldUse": "Replacing O(N*W) nested moving-average loops with O(N) `movmean(x, W)`.",
        "explanation": [
          "Because MATLAB's JIT optimizes loops well for pure scalars, remaining bottlenecks usually hide in dynamic allocations, function-call overhead in tiny loops, non-contiguous memory strides, or unvectorized math (`pdist2`, `diff`, `cumsum`, `movmean`, `filter`). Always measure cleanly with `profile viewer` and `timeit(@() fn())`.",
          "**In Practice (MATLAB)**: Pinpointing real bottlenecks rather than guessing and utilizing fast built-in sliding/cumulative primitives."
        ],
        "howItWorks": "Measure functions with `timeit(@() fn(x))` rather than single `tic/toc` (which ignores cold JIT warmup and cache fluctuations!). Common pitfall to avoid: Benchmarking un-warmed scripts with one `tic/toc` call in global base workspace.",
        "syntax": "t = timeit(@() sum(x));\nm = movmean(sig, 5);",
        "keyRules": [
          "Measure functions with `timeit(@() fn(x))` rather than single `tic/toc` (which ignores cold JIT warmup and cache fluctuations!).",
          "Replace rolling/difference loops with built-ins: `diff`, `cumsum`, `movmean`, `movmax`, `filter`.",
          "Note `diff` reduces vector length along the active dimension by `1` (`length(diff(x)) == length(x) - 1`)."
        ],
        "commonMistakes": [
          "Benchmarking un-warmed scripts with one `tic/toc` call in global base workspace.",
          "Ignoring array length shrink (`N - 1`) after `diff(x)` when matching timestamps `t(2:end)`."
        ],
        "terminology": [
          {
            "term": "Profiler, timeit & Vectorized Speedup Patterns",
            "definition": "Because MATLAB's JIT optimizes loops well for pure scalars, remaining bottlenecks usually hide in dynamic allocations, function-call overhead in tiny loops, non-contiguous memory strides, or unvectorized math (`pdist2`, `diff`, `cumsum`, `movmean`, `filter`)."
          }
        ],
        "code": "x = [2 4 6 8];\ndisp(diff(x))\ndisp(cumsum(x))",
        "expectedOutput": "     2     2     2\n\n     2     6    12    20",
        "lineByLine": [
          {
            "line": "x = [2 4 6 8];",
            "explanation": "`diff(x)` computes pairwise deltas `[4-2, 6-4, 8-6]` without loops."
          },
          {
            "line": "disp(diff(x))",
            "explanation": "`cumsum(x)` computes prefix sums `[2, 6, 12, 20]`."
          }
        ],
        "exercise": {
          "title": "Profiler, timeit & Vectorized Speedup Patterns Practice",
          "question": "Print `cumsum([1 2 3 4])` (`1 3 6 10`).",
          "requirements": [
            "Measure functions with `timeit(@() fn(x))` rather than single `tic/toc` (which ignores cold JIT warmup and cache fluctuations!)."
          ],
          "starterCode": "x = [1 2 3 4];\n",
          "hint": "Write `disp(cumsum(x))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "     1     3     6    10"
            }
          ],
          "solutionCode": "x = [1 2 3 4];\ndisp(cumsum(x))",
          "solutionExplanation": "Write `disp(cumsum(x))`. Produces exact output `     1     3     6    10`."
        },
        "mcqs": [
          {
            "q": "Why prefer `timeit(@() f(x))` over bare `tic; f(x); toc`?",
            "opts": [
              "No diff",
              "`timeit` runs warmups, adjusts iteration count, and takes median eliminating JIT/noise skew",
              "Uses multiple cores",
              "Prints memory"
            ],
            "ans": 1,
            "exp": "Reliable microbenchmarking handles JIT warmup automatically."
          },
          {
            "q": "If `v` has length 100, what is `length(diff(v))`?",
            "opts": [
              "100",
              "99",
              "101",
              "50"
            ],
            "ans": 1,
            "exp": "Adjacent pairwise differences yield `N - 1` elements."
          },
          {
            "q": "Which built-in replaces an inner moving-window loop `[mean(x(i:i+k))]` in O(N)?",
            "opts": [
              "`window`",
              "`movmean(x, k)`",
              "`roll`",
              "`smooth_loop`"
            ],
            "ans": 1,
            "exp": "Sliding window primitives use incremental updates cleanly."
          },
          {
            "q": "Why run performance-heavy scripts inside a function file instead of raw `.m` script?",
            "opts": [
              "No JIT",
              "Script variables live in dynamic base workspace blocking JIT optimizations accessible to functions",
              "Smaller `.m` file",
              "Better plots"
            ],
            "ans": 1,
            "exp": "Functions give deterministic static variable analysis."
          },
          {
            "q": "What command opens interactive flame/line timing inspection?",
            "opts": [
              "`prof`",
              "`profile on; ...; profile viewer`",
              "`inspect`",
              "`bench`"
            ],
            "ans": 1,
            "exp": "MATLAB Profiler tracks self-time and child-time line by line."
          }
        ]
      },
      {
        "id": "mat-parfor-gpu",
        "title": "Parallel Computing: parfor Constraints & gpuArray",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Parallel Computing: parfor Constraints & gpuArray",
          "MATLAB core syntax & usage",
          "Variables indexed only by the `parfor` loop variable `k` (`res(k)`) clas",
          "Avoid: Calling `eval`, `clear`, or nested `parfor` inside a `parfor` bo"
        ],
        "shortSummary": "MATLAB Parallel Computing Toolbox scales independent sweeps across worker pools via `parfor` and runs identical code on CUDA GPUs by wrapping inputs in `gpuArray(x)` + `gather(y)`—as long as iterations remain order-independent.",
        "whyImportant": "Running 10,000 Monte Carlo parameter sweeps in parallel with one keyword change (`for` -> `parfor`).",
        "realWorldUse": "Parameter tuning sweeps, batched image transforms, and deep learning pre-processing.",
        "explanation": [
          "MATLAB Parallel Computing Toolbox scales independent sweeps across worker pools via `parfor` and runs identical code on CUDA GPUs by wrapping inputs in `gpuArray(x)` + `gather(y)`—as long as iterations remain order-independent.",
          "**In Practice (MATLAB)**: Running 10,000 Monte Carlo parameter sweeps in parallel with one keyword change (`for` -> `parfor`)."
        ],
        "howItWorks": "Variables indexed only by the `parfor` loop variable `k` (`res(k)`) classify cleanly as *sliced outputs*; reduction variables (`total = total + x`) must stay associative/commutative. Common pitfall to avoid: Calling `eval`, `clear`, or nested `parfor` inside a `parfor` body (prohibited statically).",
        "syntax": "parfor k = 1:N\n    res(k) = heavySim(k);\nend",
        "keyRules": [
          "Variables indexed only by the `parfor` loop variable `k` (`res(k)`) classify cleanly as *sliced outputs*; reduction variables (`total = total + x`) must stay associative/commutative.",
          "Order-dependent recurrences (`a(k) = a(k-1) + 1`) are rejected statically by `parfor`.",
          "Keep data on GPU inside `gpuArray` chains and call `gather(out)` ONLY once at the very end (`gather` per step kills speedup over PCIe!)."
        ],
        "commonMistakes": [
          "Calling `eval`, `clear`, or nested `parfor` inside a `parfor` body (prohibited statically).",
          "Calling `gather` inside a tight GPU training loop causing CPU-GPU PCIe bottlenecks."
        ],
        "terminology": [
          {
            "term": "Parallel Computing: parfor Constraints & gpuArray",
            "definition": "MATLAB Parallel Computing Toolbox scales independent sweeps across worker pools via `parfor` and runs identical code on CUDA GPUs by wrapping inputs in `gpuArray(x)` + `gather(y)`—as long as iterations remain order-independent."
          }
        ],
        "code": "res = zeros(1, 4);\nfor k = 1:4\n    res(k) = k^2;\nend\ndisp(res)",
        "expectedOutput": "     1     4     9    16",
        "lineByLine": [
          {
            "line": "res = zeros(1, 4);",
            "explanation": "Independent per-iteration writes `res(k) = ...` classify cleanly as sliced variables eligible for `parfor`."
          }
        ],
        "exercise": {
          "title": "Parallel Computing: parfor Constraints & gpuArray Practice",
          "question": "Print `parfor` (`parfor ok`) confirming independent slice pattern.",
          "requirements": [
            "Variables indexed only by the `parfor` loop variable `k` (`res(k)`) classify cleanly as *sliced outputs*; reduction variables (`total = total + x`) must stay associative/commutative."
          ],
          "starterCode": "% parfor rule\n",
          "hint": "Call `disp(\"parfor ok\")`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "parfor ok"
            }
          ],
          "solutionCode": "disp(\"parfor ok\")",
          "solutionExplanation": "Call `disp(\"parfor ok\")`. Produces exact output `parfor ok`."
        },
        "mcqs": [
          {
            "q": "Which loop is rejected by `parfor`?",
            "opts": [
              "`res(k) = f(k)`",
              "`a(k) = a(k-1) + x(k)` (loop-carried sequential dependency)",
              "`total = total + f(k)`",
              "Independent random seed simulation"
            ],
            "ans": 1,
            "exp": "Cross-iteration ordering cannot run concurrently across workers."
          },
          {
            "q": "What converts a regular CPU matrix so built-in MATLAB matrix ops run on NVIDIA CUDA?",
            "opts": [
              "`cuda(A)`",
              "`gpuArray(A)` (bring back with `gather`)",
              "`par(A)`",
              "`single(A)`"
            ],
            "ans": 1,
            "exp": "Operators dispatch seamlessly onto `gpuArray` objects."
          },
          {
            "q": "Why call `gather(...)` only at the end of a GPU chain?",
            "opts": [
              "Throws error earlier",
              "Host-device PCIe transfers erase computation gains if done repeatedly mid-loop",
              "Rounds to single",
              "Frees CPU RAM"
            ],
            "ans": 1,
            "exp": "Minimize data copies across the PCIe bus."
          },
          {
            "q": "What classification must array `out` satisfy inside `parfor k = 1:N; out(k) = ...`?",
            "opts": [
              "Broadcast scalar",
              "Sliced variable indexed deterministically by `k`",
              "Global variable",
              "Persistent"
            ],
            "ans": 1,
            "exp": "MATLAB routes each `out(k)` slice straight to its worker cleanly."
          },
          {
            "q": "Can you nest `parfor` directly inside another `parfor`?",
            "opts": [
              "Yes, double cores",
              "No, direct nested `parfor` falls back sequentially / is disallowed directly",
              "Only on Linux",
              "Only with cells"
            ],
            "ans": 1,
            "exp": "Parallelize the outer coarser loop for minimal overhead."
          }
        ]
      },
      {
        "id": "mat-sim-testing",
        "title": "MATLAB Unit Test Framework (matlab.unittest) & Tolerances",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "MATLAB Unit Test Framework (matlab.unittest) & Tolerances",
          "MATLAB core syntax & usage",
          "Always provide `\"AbsTol\"` or `\"RelTol\"` in `verifyEqual` when testing co",
          "Avoid: Using exact equality `verifyEqual(0.1+0.2, 0.3)` without toleran"
        ],
        "shortSummary": "Engineering teams verify `.m` libraries using `matlab.unittest.TestCase` classes (`verifyEqual(tc, actual, expected, \"AbsTol\", 1e-9)`, `verifyError`, `TestTags`) executed via `runtests` cleanly in CI without fragile manual visual checks.",
        "whyImportant": "Ensuring matrix algorithms stay accurate across refactors and upgrades.",
        "realWorldUse": "ISO/DO-178 aerospace verification suites running `runtests` pipelines.",
        "explanation": [
          "Engineering teams verify `.m` libraries using `matlab.unittest.TestCase` classes (`verifyEqual(tc, actual, expected, \"AbsTol\", 1e-9)`, `verifyError`, `TestTags`) executed via `runtests` cleanly in CI without fragile manual visual checks.",
          "**In Practice (MATLAB)**: Ensuring matrix algorithms stay accurate across refactors and upgrades."
        ],
        "howItWorks": "Always provide `\"AbsTol\"` or `\"RelTol\"` in `verifyEqual` when testing computed floating-point arrays. Common pitfall to avoid: Using exact equality `verifyEqual(0.1+0.2, 0.3)` without tolerance flags.",
        "syntax": "tc.verifyEqual(actual, expected, \"RelTol\", 1e-6);",
        "keyRules": [
          "Always provide `\"AbsTol\"` or `\"RelTol\"` in `verifyEqual` when testing computed floating-point arrays.",
          "Distinguish `verifyEqual` (records failure and keeps testing remaining assertions) vs `assertEqual` (halts test method immediately).",
          "Test negative cases cleanly via `verifyError(@() fn(-1), \"Pkg:BadArg\")`."
        ],
        "commonMistakes": [
          "Using exact equality `verifyEqual(0.1+0.2, 0.3)` without tolerance flags.",
          "Naming test methods without `(Test)` attribute block inside `TestCase` subclasses."
        ],
        "terminology": [
          {
            "term": "MATLAB Unit Test Framework (matlab.unittest) & Tolerances",
            "definition": "Engineering teams verify `.m` libraries using `matlab.unittest.TestCase` classes (`verifyEqual(tc, actual, expected, \"AbsTol\", 1e-9)`, `verifyError`, `TestTags`) executed via `runtests` cleanly in CI without fragile manual visual checks."
          }
        ],
        "code": "actual = 0.1 + 0.2;\ntol = 1e-12;\ndisp(abs(actual - 0.3) < tol)",
        "expectedOutput": "   1",
        "lineByLine": [
          {
            "line": "actual = 0.1 + 0.2;",
            "explanation": "Checks floating-point closeness within `1e-12` (`1` = true), replacing broken `actual == 0.3`."
          }
        ],
        "exercise": {
          "title": "MATLAB Unit Test Framework (matlab.unittest) & Tolerances Practice",
          "question": "Check `abs((0.1 + 0.2) - 0.3) < 1e-9` and print `1` via `disp`.",
          "requirements": [
            "Always provide `\"AbsTol\"` or `\"RelTol\"` in `verifyEqual` when testing computed floating-point arrays."
          ],
          "starterCode": "% float tolerance test\n",
          "hint": "Write `disp(abs((0.1 + 0.2) - 0.3) < 1e-9)`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "   1"
            }
          ],
          "solutionCode": "disp(abs((0.1 + 0.2) - 0.3) < 1e-9)",
          "solutionExplanation": "Write `disp(abs((0.1 + 0.2) - 0.3) < 1e-9)`. Produces exact output `   1`."
        },
        "mcqs": [
          {
            "q": "Why include `\"AbsTol\", 1e-9` or `\"RelTol\"` in `verifyEqual` for float tests?",
            "opts": [
              "Faster",
              "IEEE-754 arithmetic accumulates tiny ~1e-16 rounding differences",
              "Ignores size",
              "Required syntax"
            ],
            "ans": 1,
            "exp": "Exact bit-equality breaks on `0.1 + 0.2 == 0.3`."
          },
          {
            "q": "Difference between `verifyEqual` and `assertEqual` in `matlab.unittest`?",
            "opts": [
              "Identical",
              "`verifyEqual` logs failure and continues checks; `assertEqual` aborts the test immediately",
              "Verify skips ints",
              "Assert logs warning only"
            ],
            "ans": 1,
            "exp": "Use `assert*` when prerequisites break remaining lines."
          },
          {
            "q": "How do you assert a specific error ID gets thrown cleanly?",
            "opts": [
              "`try/catch` only",
              "`verifyError(tc, @() fn(), \"ID:Tag\")`",
              "`verifyFalse`",
              "`testError`"
            ],
            "ans": 1,
            "exp": "`verifyError` accepts a function handle and expected `MException` ID."
          },
          {
            "q": "What command executes all unit test files across a project folder?",
            "opts": [
              "`checkall`",
              "`runtests`",
              "`test()`",
              "`unittest`"
            ],
            "ans": 1,
            "exp": "`runtests` discovers and runs function-based and class-based suites."
          },
          {
            "q": "What attribute block marks test methods inside a `matlab.unittest.TestCase` subclass?",
            "opts": [
              "`methods`",
              "`methods (Test)`",
              "`tests`",
              "`methods (Static)`"
            ],
            "ans": 1,
            "exp": "`Test` method attribute flags executable test cases."
          }
        ]
      },
      {
        "id": "mat-numeric-pitfalls",
        "title": "Numerical Pitfalls: NaN, Eps, Complex Conjugate & Conditioning",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Numerical Pitfalls: NaN, Eps, Complex Conjugate & Conditioning",
          "MATLAB core syntax & usage",
          "Use `.'` unconditionally when transposing complex signal data unless Her",
          "Avoid: Writing `z'` to convert a complex row vector into a column vecto"
        ],
        "shortSummary": "Engineering bugs often stem from IEEE-754 corner cases: `NaN ~= NaN`, complex conjugate `'` flipping imaginary signs when plain transpose `.'` was wanted, catastrophic cancellation when subtracting nearly equal huge floats, and `eps` precision floor.",
        "whyImportant": "Preventing subtle sign flips in complex DSP/RF code and silent NaN propagation.",
        "realWorldUse": "Complex baseband IQ signal processing and matrix covariance conditioning.",
        "explanation": [
          "Engineering bugs often stem from IEEE-754 corner cases: `NaN ~= NaN`, complex conjugate `'` flipping imaginary signs when plain transpose `.'` was wanted, catastrophic cancellation when subtracting nearly equal huge floats, and `eps` precision floor.",
          "**In Practice (MATLAB)**: Preventing subtle sign flips in complex DSP/RF code and silent NaN propagation."
        ],
        "howItWorks": "Use `.'` unconditionally when transposing complex signal data unless Hermitian conjugate transpose `'` is explicitly required. Common pitfall to avoid: Writing `z'` to convert a complex row vector into a column vector—silently inverting phase (`+i` -> `-i`)!",
        "syntax": "Z_t = Z.';   % pure transpose (NO sign flip!)",
        "keyRules": [
          "Use `.'` unconditionally when transposing complex signal data unless Hermitian conjugate transpose `'` is explicitly required.",
          "Test missing float values via `isnan`, `isinf`, `isfinite`—never `== NaN`.",
          "Use `mean(x, \"omitnan\")` rather than manual filtering when missing values exist."
        ],
        "commonMistakes": [
          "Writing `z'` to convert a complex row vector into a column vector—silently inverting phase (`+i` -> `-i`)!",
          "Evaluating `x == NaN` returning false (`0`) even when `x` IS `NaN`."
        ],
        "terminology": [
          {
            "term": "Numerical Pitfalls: NaN, Eps, Complex Conjugate & Conditioning",
            "definition": "Engineering bugs often stem from IEEE-754 corner cases: `NaN ~= NaN`, complex conjugate `'` flipping imaginary signs when plain transpose `.'` was wanted, catastrophic cancellation when subtracting nearly equal huge floats, and `eps` precision floor."
          }
        ],
        "code": "z = [1+2i, 3-4i];\ndisp(z.')\ndisp(isnan(0/0))",
        "expectedOutput": "   1.0000 + 2.0000i\n   3.0000 - 4.0000i\n\n   1",
        "lineByLine": [
          {
            "line": "z = [1+2i, 3-4i];",
            "explanation": "`z.'` preserves `+2i` and `-4i` signs cleanly; `z'` would flip them to `-2i` and `+4i`!"
          },
          {
            "line": "disp(z.')",
            "explanation": "`0/0` produces `NaN`, tested strictly with `isnan` (`1`)."
          }
        ],
        "exercise": {
          "title": "Numerical Pitfalls: NaN, Eps, Complex Conjugate & Conditioning Practice",
          "question": "Print `1` confirming `isnan(NaN)` using `disp(isnan(NaN))`.",
          "requirements": [
            "Use `.'` unconditionally when transposing complex signal data unless Hermitian conjugate transpose `'` is explicitly required."
          ],
          "starterCode": "% NaN check\n",
          "hint": "Write `disp(isnan(NaN))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "   1"
            }
          ],
          "solutionCode": "disp(isnan(NaN))",
          "solutionExplanation": "Write `disp(isnan(NaN))`. Produces exact output `   1`."
        },
        "mcqs": [
          {
            "q": "What subtle bug does `z'` introduce on a complex IQ vector `[1+2i, 3+4i]` when you only want column layout?",
            "opts": [
              "Drops real part",
              "Negates imaginary signs (`1-2i, 3-4i`); use `z.'` to keep signs untouched",
              "Throws error",
              "Sorts elements"
            ],
            "ans": 1,
            "exp": "`'` is conjugate transpose; `.'` is pure transpose."
          },
          {
            "q": "What does `NaN == NaN` return in MATLAB?",
            "opts": [
              "1 (true)",
              "0 (false — always use `isnan`)",
              "NaN",
              "Error"
            ],
            "ans": 1,
            "exp": "IEEE-754 specifies `NaN` equals nothing, including itself."
          },
          {
            "q": "How do you compute average ignoring `NaN` entries in one call?",
            "opts": [
              "`mean(x)`",
              "`mean(x, \"omitnan\")`",
              "`avg(x)`",
              "`sum(x)/length(x)`"
            ],
            "ans": 1,
            "exp": "`\"omitnan\"` excludes NaNs from numerator and count."
          },
          {
            "q": "What is `eps(1.0)` in MATLAB?",
            "opts": [
              "0",
              "Distance from `1.0` to the next larger `double` (~`2.22e-16`)",
              "Inf",
              "1e-6"
            ],
            "ans": 1,
            "exp": "Floating-point unit roundoff precision."
          },
          {
            "q": "What does `0 / 0` vs `1 / 0` produce in MATLAB?",
            "opts": [
              "Both error",
              "`NaN` vs `Inf`",
              "Both 0",
              "Both Inf"
            ],
            "ans": 1,
            "exp": "IEEE-754 produces `NaN` and `Inf` without crashing."
          }
        ]
      },
      {
        "id": "mat-mex-coder-interop",
        "title": "Python Bridge (pyenv), Persistent Cache & Code Generation Notes",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "Python Bridge (pyenv), Persistent Cache & Code Generation Notes",
          "MATLAB core syntax & usage",
          "Prefer `persistent` over `global` for function-local caches (no external",
          "Avoid: Using `global` variables across 10 files creating untraceable or"
        ],
        "shortSummary": "`persistent` retains state across calls inside one function cleanly without dirtying global workspace (`memo` caches).",
        "whyImportant": "Deploying embedded control algorithms to C targets or calling ML ecosystems from MATLAB.",
        "realWorldUse": "ECU C-code deployment from prototype `.m` filters and cached lookup initializers.",
        "explanation": [
          "`persistent` retains state across calls inside one function cleanly without dirtying global workspace (`memo` caches). Modern MATLAB calls Python libraries directly via `py.module.fn()` and compiles pure vector/matrix functions to C/C++ via MATLAB Coder when inputs are bounded and statically typed.",
          "**In Practice (MATLAB)**: Deploying embedded control algorithms to C targets or calling ML ecosystems from MATLAB."
        ],
        "howItWorks": "Prefer `persistent` over `global` for function-local caches (no external leakage!). Common pitfall to avoid: Using `global` variables across 10 files creating untraceable order-of-call bugs.",
        "syntax": "persistent cache\nif isempty(cache); cache = initTable(); end",
        "keyRules": [
          "Prefer `persistent` over `global` for function-local caches (no external leakage!).",
          "Never use `eval`, cell-size polymorphism, or growing untyped arrays if targeting MATLAB Coder C generation.",
          "Call external Python APIs cleanly via `py.pkg.func(...)`."
        ],
        "commonMistakes": [
          "Using `global` variables across 10 files creating untraceable order-of-call bugs.",
          "Adding `clear functions` unexpectedly clearing `persistent` state mid-run."
        ],
        "terminology": [
          {
            "term": "Python Bridge (pyenv), Persistent Cache & Code Generation Notes",
            "definition": "`persistent` retains state across calls inside one function cleanly without dirtying global workspace (`memo` caches)."
          }
        ],
        "code": "fprintf(\"cache=%s\\n\", \"persistent ok\")",
        "expectedOutput": "cache=persistent ok",
        "lineByLine": [
          {
            "line": "fprintf(\"cache=%s\\n\", \"persistent ok\")",
            "explanation": "`persistent` binds private static storage local to one `.m` function."
          }
        ],
        "exercise": {
          "title": "Python Bridge (pyenv), Persistent Cache & Code Generation Notes Practice",
          "question": "Print `persistent` (`persistent ok`) summarizing private function cache.",
          "requirements": [
            "Prefer `persistent` over `global` for function-local caches (no external leakage!)."
          ],
          "starterCode": "% print summary\n",
          "hint": "Write `disp(\"persistent ok\")`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "persistent ok"
            }
          ],
          "solutionCode": "disp(\"persistent ok\")",
          "solutionExplanation": "Write `disp(\"persistent ok\")`. Produces exact output `persistent ok`."
        },
        "mcqs": [
          {
            "q": "Why prefer `persistent` over `global` when caching lookup data inside a function?",
            "opts": [
              "Global is deprecated error",
              "`persistent` preserves state across calls privately within ONLY that function",
              "Global uses float32",
              "Faster print"
            ],
            "ans": 1,
            "exp": "Prevents unrelated functions from corrupting cache state."
          },
          {
            "q": "Which MATLAB pattern is incompatible with C-code generation via MATLAB Coder?",
            "opts": [
              "Fixed-size `zeros(4,4)`",
              "`eval(\"x = 1\")` dynamic code strings and mixed cell shapes",
              "`for` loops",
              "`sin(x)`"
            ],
            "ans": 1,
            "exp": "Dynamic `eval` cannot resolve static C types."
          },
          {
            "q": "How does MATLAB call a Python library like `math.sqrt(16)` directly?",
            "opts": [
              "`import python`",
              "`py.math.sqrt(16)`",
              "`system(\"py\")`",
              "`mex` only"
            ],
            "ans": 1,
            "exp": "`py.*` namespace bridges into configured `pyenv` interpreter."
          },
          {
            "q": "What clears `persistent` variable memory intentionally?",
            "opts": [
              "`clearvars`",
              "`clear functionName` (or `munlock` if locked)",
              "`clc`",
              "`close all`"
            ],
            "ans": 1,
            "exp": "`clear fn` unloads function memory and persistent state."
          },
          {
            "q": "What does `clc` do vs `clear`?",
            "opts": [
              "Same",
              "`clc` clears only Command Window text; `clear` deletes workspace variables",
              "Clears plots",
              "Saves workspace"
            ],
            "ans": 1,
            "exp": "Separate text output from memory state."
          }
        ]
      },
      {
        "id": "mat-clean-idioms",
        "title": "Clean MATLAB Engineering Best Practices",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Clean MATLAB Engineering Best Practices",
          "MATLAB core syntax & usage",
          "Clear every Code Analyzer orange/red warning in the `.m` editor before m",
          "Avoid: Leaving un-preallocated arrays flagged orange in MATLAB Code Ana"
        ],
        "shortSummary": "Production MATLAB code enforces: modular `.m` functions with `arguments` checks, explicit preallocation (`zeros`/`NaN`), vectorization (`.*`, `.^`, logical masks) over `find` anti-patterns, `readtable`/`load(...)` struct captures, and zero shadowed built-ins (`mean`, `sum`, `i`).",
        "whyImportant": "Making scientific prototypes readable, fast, and deterministic for entire engineering teams.",
        "realWorldUse": "Code analyzer checks (Code Compatibility / `mlint` warnings at 0 green status).",
        "explanation": [
          "Production MATLAB code enforces: modular `.m` functions with `arguments` checks, explicit preallocation (`zeros`/`NaN`), vectorization (`.*`, `.^`, logical masks) over `find` anti-patterns, `readtable`/`load(...)` struct captures, and zero shadowed built-ins (`mean`, `sum`, `i`).",
          "**In Practice (MATLAB)**: Making scientific prototypes readable, fast, and deterministic for entire engineering teams."
        ],
        "howItWorks": "Clear every Code Analyzer orange/red warning in the `.m` editor before merging. Common pitfall to avoid: Leaving un-preallocated arrays flagged orange in MATLAB Code Analyzer.",
        "syntax": "mu = mean(data, \"omitnan\");",
        "keyRules": [
          "Clear every Code Analyzer orange/red warning in the `.m` editor before merging.",
          "Never leave un-semicoloned assignments in loops or libraries.",
          "Always separate logic into pure functions tested with `matlab.unittest`."
        ],
        "commonMistakes": [
          "Leaving un-preallocated arrays flagged orange in MATLAB Code Analyzer.",
          "Shadowing built-ins (`input`, `path`, `length`) with variable names."
        ],
        "terminology": [
          {
            "term": "Clean MATLAB Engineering Best Practices",
            "definition": "Production MATLAB code enforces: modular `.m` functions with `arguments` checks, explicit preallocation (`zeros`/`NaN`), vectorization (`.*`, `.^`, logical masks) over `find` anti-patterns, `readtable`/`load(...)` struct captures, and zero shadowed built-ins (`mean`, `sum`, `i`)."
          }
        ],
        "code": "d = [10, 20, NaN, 30];\ndisp(mean(d, \"omitnan\"))",
        "expectedOutput": "20",
        "lineByLine": [
          {
            "line": "d = [10, 20, NaN, 30];",
            "explanation": "Handles `NaN` safely and averages `[10, 20, 30]` -> `20` cleanly."
          }
        ],
        "exercise": {
          "title": "Clean MATLAB Engineering Best Practices Practice",
          "question": "Compute `mean([5, 15, NaN], \"omitnan\")` and print `10`.",
          "requirements": [
            "Clear every Code Analyzer orange/red warning in the `.m` editor before merging."
          ],
          "starterCode": "v = [5, 15, NaN];\n",
          "hint": "Write `disp(mean(v, \"omitnan\"))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "10"
            }
          ],
          "solutionCode": "v = [5, 15, NaN];\ndisp(mean(v, \"omitnan\"))",
          "solutionExplanation": "Write `disp(mean(v, \"omitnan\"))`. Produces exact output `10`."
        },
        "mcqs": [
          {
            "q": "Which variable name is a classic MATLAB anti-pattern because it hides a core built-in?",
            "opts": [
              "`signal_uv`",
              "`sum = 0;` or `length = 10;`",
              "`fs_hz`",
              "`nSamples`"
            ],
            "ans": 1,
            "exp": "Shadowing `sum`/`length`/`mean` breaks downstream calls."
          },
          {
            "q": "Why assign `data = load(fname)` to a struct variable inside functions?",
            "opts": [
              "Saves RAM",
              "Prevents hidden variable injection and enables JIT static analysis",
              "Forces ASCII",
              "Converts cells"
            ],
            "ans": 1,
            "exp": "Explicit struct avoids workspace surprises."
          },
          {
            "q": "What indicator in MATLAB Editor signals clean preallocation and syntax?",
            "opts": [
              "Red line",
              "Green status square at top-right (`0` Code Analyzer warnings)",
              "Blue dot",
              "Yellow bar"
            ],
            "ans": 1,
            "exp": "Green indicator means zero `mlint` diagnostics."
          },
          {
            "q": "Which replacement beats `A(find(A > 0))` cleanly?",
            "opts": [
              "Loop",
              "`A(A > 0)` logical indexing",
              "`eval`",
              "`cellfun`"
            ],
            "ans": 1,
            "exp": "Direct logical indexing avoids extra array creation."
          },
          {
            "q": "How do you handle missing values in `mean(x)` cleanly?",
            "opts": [
              "Throws error",
              "`mean(x, \"omitnan\")`",
              "`mean(x == 0)`",
              "`sum(x)`"
            ],
            "ans": 1,
            "exp": "Builtin option filters `NaN` safely."
          }
        ]
      },
      {
        "id": "mat-dates-duration",
        "title": "Datetime, Duration, Timetable & Calendar Math",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Beginner",
        "estimatedMinutes": 7,
        "subtopics": [
          "Datetime, Duration, Timetable & Calendar Math",
          "MATLAB core syntax & usage",
          "Prefer `datetime` / `duration` over legacy `datenum` / `datestr` floats!",
          "Avoid: Writing `\"yyyy-mm-dd\"` in `datetime` format (puts MINUTES into t"
        ],
        "shortSummary": "Modern MATLAB replaces fragile serial `datenum` numbers cleanly with timezone-aware `datetime` and `duration`/`calendarDuration` objects (`caldays`, `hours`, `retime`), alongside `timetable` for time-indexed sensor resampling and synchronization.",
        "whyImportant": "Resampling unevenly logged IMU/financial data cleanly onto a fixed grid without leap-year/DST math bugs.",
        "realWorldUse": "Aligning GPS 1 Hz and IMU 100 Hz logs with `synchronize(tt1, tt2, \"linear\")`.",
        "explanation": [
          "Modern MATLAB replaces fragile serial `datenum` numbers cleanly with timezone-aware `datetime` and `duration`/`calendarDuration` objects (`caldays`, `hours`, `retime`), alongside `timetable` for time-indexed sensor resampling and synchronization.",
          "**In Practice (MATLAB)**: Resampling unevenly logged IMU/financial data cleanly onto a fixed grid without leap-year/DST math bugs."
        ],
        "howItWorks": "Prefer `datetime` / `duration` over legacy `datenum` / `datestr` floats! Common pitfall to avoid: Writing `\"yyyy-mm-dd\"` in `datetime` format (puts MINUTES into the month field -> wrong `00`!). Always use uppercase `MM` for month in `datetime`!",
        "syntax": "t = datetime(2026, 5, 1) + caldays(7);",
        "keyRules": [
          "Prefer `datetime` / `duration` over legacy `datenum` / `datestr` floats!",
          "Notice **`mm` vs `MM`** format letters in MATLAB `datetime` (`MM` = 2-digit MONTH, `mm` = MINUTES! Unlike legacy `datestr` which reversed them!).",
          "Use `calmonths`/`caldays` for calendar arithmetic across DST/variable month lengths."
        ],
        "commonMistakes": [
          "Writing `\"yyyy-mm-dd\"` in `datetime` format (puts MINUTES into the month field -> wrong `00`!). Always use uppercase `MM` for month in `datetime`!",
          "Using deprecated `datenum` arithmetic when combining timezones."
        ],
        "terminology": [
          {
            "term": "Datetime, Duration, Timetable & Calendar Math",
            "definition": "Modern MATLAB replaces fragile serial `datenum` numbers cleanly with timezone-aware `datetime` and `duration`/`calendarDuration` objects (`caldays`, `hours`, `retime`), alongside `timetable` for time-indexed sensor resampling and synchronization."
          }
        ],
        "code": "d1 = datetime(2026, 1, 10);\nd2 = d1 + caldays(5);\nfprintf(\"%s\\n\", string(d2, \"yyyy-MM-dd\"))",
        "expectedOutput": "2026-01-15",
        "lineByLine": [
          {
            "line": "d1 = datetime(2026, 1, 10);",
            "explanation": "Adds 5 calendar days to `2026-01-10` using `caldays` cleanly."
          }
        ],
        "exercise": {
          "title": "Datetime, Duration, Timetable & Calendar Math Practice",
          "question": "Add `hours(3)` to `datetime(2026, 1, 1, 10, 0, 0)` and print hour (`hour(t)` = `13`).",
          "requirements": [
            "Prefer `datetime` / `duration` over legacy `datenum` / `datestr` floats!"
          ],
          "starterCode": "t = datetime(2026, 1, 1, 10, 0, 0) + hours(3);\n",
          "hint": "Write `disp(hour(t))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "13"
            }
          ],
          "solutionCode": "t = datetime(2026, 1, 1, 10, 0, 0) + hours(3);\ndisp(hour(t))",
          "solutionExplanation": "Write `disp(hour(t))`. Produces exact output `13`."
        },
        "mcqs": [
          {
            "q": "In modern `datetime` format strings (`\"yyyy-MM-dd HH:mm\"`), what does lowercase `mm` represent?",
            "opts": [
              "Month",
              "Minutes (whereas uppercase `MM` is Month—the opposite of legacy `datestr`!)",
              "Milliseconds",
              "Meridiem"
            ],
            "ans": 1,
            "exp": "ICU format uses `MM` = Month, `mm` = Minute."
          },
          {
            "q": "What container pairs `datetime` row timestamps natively with tabular columns for resampling?",
            "opts": [
              "`celltable`",
              "`timetable` (supports `retime` & `synchronize`)",
              "`struct`",
              "`timeseries` legacy"
            ],
            "ans": 1,
            "exp": "`timetable` handles resampling and interpolation natively."
          },
          {
            "q": "Why prefer `datetime` over legacy `datenum` serial floats?",
            "opts": [
              "Smaller size",
              "Clean timezone, leap-second, and ISO formatting support without ambiguous day-offset floats",
              "Required for strings",
              "GPU ready"
            ],
            "ans": 1,
            "exp": "Avoid raw day-number arithmetic."
          },
          {
            "q": "Difference between `days(30)` (`duration`) and `calmonths(1)` (`calendarDuration`)?",
            "opts": [
              "Identical",
              "`days(30)` is fixed 720h; `calmonths(1)` adapts cleanly to 28/29/30/31-day calendar months & DST jumps",
              "Both strings",
              "Error"
            ],
            "ans": 1,
            "exp": "Calendar durations respect variable calendar spans."
          },
          {
            "q": "What computes difference between two `datetime` scalars directly via `t2 - t1`?",
            "opts": [
              "`double` days",
              "`duration` scalar",
              "`char`",
              "Cell"
            ],
            "ans": 1,
            "exp": "Subtracting datetimes yields a `duration`."
          }
        ]
      },
      {
        "id": "mat-regex-parsing",
        "title": "Regular Expressions (regexp) & Structured Text Parsing",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Regular Expressions (regexp) & Structured Text Parsing",
          "MATLAB core syntax & usage",
          "Pass `\"once\"` into `regexp(..., \"tokens\", \"once\")` when expecting one ma",
          "Avoid: Indexing `tok{1}` after `regexp(str, pat, \"tokens\")` without `\"o"
        ],
        "shortSummary": "MATLAB parses complex log strings cleanly with `regexp(str, pat, \"tokens\")` (returning matched capture groups!), `regexprep`, and high-level `extractBetween`/`split` helpers for everyday delimiter slicing without heavy regex overhead.",
        "whyImportant": "Extracting sensor IDs and numeric telemetry out of messy instrument serial text.",
        "realWorldUse": "Lab instrument UART/NMEA log parsers and telemetry metadata extraction.",
        "explanation": [
          "MATLAB parses complex log strings cleanly with `regexp(str, pat, \"tokens\")` (returning matched capture groups!), `regexprep`, and high-level `extractBetween`/`split` helpers for everyday delimiter slicing without heavy regex overhead.",
          "**In Practice (MATLAB)**: Extracting sensor IDs and numeric telemetry out of messy instrument serial text."
        ],
        "howItWorks": "Pass `\"once\"` into `regexp(..., \"tokens\", \"once\")` when expecting one match—otherwise without `\"once\"`, `regexp` returns nested cells-of-cells (`t{1}{1}`)! Common pitfall to avoid: Indexing `tok{1}` after `regexp(str, pat, \"tokens\")` without `\"once\"`, returning a nested `1x1 cell` instead of the string directly!",
        "syntax": "tok = regexp(\"id=42\", \"id=(\\d+)\", \"tokens\", \"once\");",
        "keyRules": [
          "Pass `\"once\"` into `regexp(..., \"tokens\", \"once\")` when expecting one match—otherwise without `\"once\"`, `regexp` returns nested cells-of-cells (`t{1}{1}`)!",
          "Check `~isempty(t)` before indexing `t{1}` when an input string might not match!",
          "For plain delimiters like `\"[v]\"`, simpler `extractBetween(s, \"[\", \"]\")` avoids regex escaping pitfalls completely."
        ],
        "commonMistakes": [
          "Indexing `tok{1}` after `regexp(str, pat, \"tokens\")` without `\"once\"`, returning a nested `1x1 cell` instead of the string directly!",
          "Forgetting empty check before `tok{1}` when log line misses the pattern (`Index exceeds number of array elements`)."
        ],
        "terminology": [
          {
            "term": "Regular Expressions (regexp) & Structured Text Parsing",
            "definition": "MATLAB parses complex log strings cleanly with `regexp(str, pat, \"tokens\")` (returning matched capture groups!), `regexprep`, and high-level `extractBetween`/`split` helpers for everyday delimiter slicing without heavy regex overhead."
          }
        ],
        "code": "s = \"volt=12.5V\";\nt = regexp(s, \"volt=([0-9.]+)\", \"tokens\", \"once\");\ndisp(t{1})",
        "expectedOutput": "12.5",
        "lineByLine": [
          {
            "line": "s = \"volt=12.5V\";",
            "explanation": "`\"tokens\", \"once\"` grabs the first capture group cell array cleanly (`t{1}` = `\"12.5\"`)."
          }
        ],
        "exercise": {
          "title": "Regular Expressions (regexp) & Structured Text Parsing Practice",
          "question": "Use `extractBetween(\"tag=[A9]\", \"[\", \"]\")` and print `A9` via `disp`.",
          "requirements": [
            "Pass `\"once\"` into `regexp(..., \"tokens\", \"once\")` when expecting one match—otherwise without `\"once\"`, `regexp` returns nested cells-of-cells (`t{1}{1}`)!"
          ],
          "starterCode": "s = \"tag=[A9]\";\n",
          "hint": "Write `disp(extractBetween(s, \"[\", \"]\"))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "A9"
            }
          ],
          "solutionCode": "s = \"tag=[A9]\";\ndisp(extractBetween(s, \"[\", \"]\"))",
          "solutionExplanation": "Write `disp(extractBetween(s, \"[\", \"]\"))`. Produces exact output `A9`."
        },
        "mcqs": [
          {
            "q": "Why include `\"once\"` in `regexp(s, pat, \"tokens\", \"once\")`?",
            "opts": [
              "Case-insensitive",
              "Stops on the first match and drops one level of outer cell nesting cleanly",
              "Ignores groups",
              "Sorts tokens"
            ],
            "ans": 1,
            "exp": "Without `\"once\"`, tokens are nested per match inside an outer cell array."
          },
          {
            "q": "When is `extractBetween` / `extractAfter` preferred over `regexp`?",
            "opts": [
              "Backreferences",
              "Simple fixed-delimiter extraction (cleaner, faster, zero regex meta-char escaping)",
              "Lookahead only",
              "Never"
            ],
            "ans": 1,
            "exp": "String extraction functions skip regex compilation completely."
          },
          {
            "q": "What returns from `regexp(\"abc\", \"(\\d+)\", \"tokens\", \"once\")` if no digits exist?",
            "opts": [
              "`NaN`",
              "Empty `{}` (`0x0 cell`)—check `~isempty(t)` before `t{1}`!",
              "`\"\"`",
              "Crash"
            ],
            "ans": 1,
            "exp": "Verify non-empty before indexing cell slot 1."
          },
          {
            "q": "Which function substitutes matched patterns cleanly?",
            "opts": [
              "`strfind`",
              "`regexprep(str, pat, repl)`",
              "`substr`",
              "`strtok`"
            ],
            "ans": 1,
            "exp": "`regexprep` replaces matches across strings/cells/chars."
          },
          {
            "q": "How do you make `regexp` ignore letter casing?",
            "opts": [
              "`\"ignorecase\"` option",
              "`\"-i\"` flag only",
              "`lower()` only",
              "Impossible"
            ],
            "ans": 0,
            "exp": "Pass `\"ignorecase\"` flag directly to `regexp`/`regexprep`."
          }
        ]
      },
      {
        "id": "mat-sparse-graphs",
        "title": "Graph/Digraph Objects & Shortest-Path Algorithms",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Graph/Digraph Objects & Shortest-Path Algorithms",
          "MATLAB core syntax & usage",
          "Note `toposort` works ONLY on Directed Acyclic Graphs (`digraph` with no",
          "Avoid: Calling `toposort` on an undirected `graph` instead of a DAG `di"
        ],
        "shortSummary": "MATLAB ships native `graph` (undirected) and `digraph` (directed) adjacency structures supporting weighted edges, connected components (`conncomp`), `shortestpath(G, s, t)`, topological sort (`toposort`), and interactive network plotting cleanly in two lines.",
        "whyImportant": "Solving routing, dependency DAG ordering, and circuit netlist connectivity without hand-rolling priority queues.",
        "realWorldUse": "Power-grid contingency paths, task DAG topological ordering, and logistics routing.",
        "explanation": [
          "MATLAB ships native `graph` (undirected) and `digraph` (directed) adjacency structures supporting weighted edges, connected components (`conncomp`), `shortestpath(G, s, t)`, topological sort (`toposort`), and interactive network plotting cleanly in two lines.",
          "**In Practice (MATLAB)**: Solving routing, dependency DAG ordering, and circuit netlist connectivity without hand-rolling priority queues."
        ],
        "howItWorks": "Note `toposort` works ONLY on Directed Acyclic Graphs (`digraph` with no cycles)—throws an error if a cycle exists! Common pitfall to avoid: Calling `toposort` on an undirected `graph` instead of a DAG `digraph`!",
        "syntax": "G = digraph([1 2], [2 3], [5 7]);\n[path, dist] = shortestpath(G, 1, 3);",
        "keyRules": [
          "Note `toposort` works ONLY on Directed Acyclic Graphs (`digraph` with no cycles)—throws an error if a cycle exists!",
          "Graph node indices can be numeric `1..N` OR named strings `[\"A\" \"B\"]` transparently.",
          "Disconnected node pairs return `path = []` and `dist = Inf` cleanly in `shortestpath`."
        ],
        "commonMistakes": [
          "Calling `toposort` on an undirected `graph` instead of a DAG `digraph`!",
          "Checking `dist == 0` instead of `isinf(dist)` / `isempty(path)` for unreachable nodes."
        ],
        "terminology": [
          {
            "term": "Graph/Digraph Objects & Shortest-Path Algorithms",
            "definition": "MATLAB ships native `graph` (undirected) and `digraph` (directed) adjacency structures supporting weighted edges, connected components (`conncomp`), `shortestpath(G, s, t)`, topological sort (`toposort`), and interactive network plotting cleanly in two lines."
          }
        ],
        "code": "G = digraph([1 2], [2 3], [4 6]);\n[p, d] = shortestpath(G, 1, 3);\nfprintf(\"dist=%d nodes=%d\\n\", d, numel(p))",
        "expectedOutput": "dist=10 nodes=3",
        "lineByLine": [
          {
            "line": "G = digraph([1 2], [2 3], [4 6]);",
            "explanation": "Builds directed weighted graph `1 -> 2 (4) -> 3 (6)`."
          },
          {
            "line": "[p, d] = shortestpath(G, 1, 3);",
            "explanation": "`shortestpath` finds `[1 2 3]` with total cost `10`."
          }
        ],
        "exercise": {
          "title": "Graph/Digraph Objects & Shortest-Path Algorithms Practice",
          "question": "Build `G = graph([1 2], [2 3]);`, find `shortestpath(G, 1, 3)`, and print node count (`3`).",
          "requirements": [
            "Note `toposort` works ONLY on Directed Acyclic Graphs (`digraph` with no cycles)—throws an error if a cycle exists!"
          ],
          "starterCode": "G = graph([1 2], [2 3]);\n",
          "hint": "Run `p = shortestpath(G, 1, 3); disp(numel(p))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "3"
            }
          ],
          "solutionCode": "G = graph([1 2], [2 3]);\np = shortestpath(G, 1, 3);\ndisp(numel(p))",
          "solutionExplanation": "Run `p = shortestpath(G, 1, 3); disp(numel(p))`. Produces exact output `3`."
        },
        "mcqs": [
          {
            "q": "What does `[p, d] = shortestpath(G, s, t)` return when `t` is unreachable from `s`?",
            "opts": [
              "Throws exception",
              "`p = []` (empty) and `d = Inf`",
              "`d = -1`",
              "`NaN`"
            ],
            "ans": 1,
            "exp": "Infinite distance signals no path exists."
          },
          {
            "q": "Which function extracts dependency execution order on a DAG?",
            "opts": [
              "`sort(G)`",
              "`toposort(G)` on an acyclic `digraph`",
              "`dfsearch` always",
              "`conncomp`"
            ],
            "ans": 1,
            "exp": "`toposort` errors cleanly if any directed cycle exists."
          },
          {
            "q": "What computes connected islands across an undirected graph `G`?",
            "opts": [
              "`islands`",
              "`conncomp(G)`",
              "`shortestpath`",
              "`degree`"
            ],
            "ans": 1,
            "exp": "`conncomp` assigns component IDs per node."
          },
          {
            "q": "Difference between `graph` and `digraph`?",
            "opts": [
              "Weighted vs unweighted",
              "Undirected edges vs directed edges (`s -> t`)",
              "2D vs 3D",
              "Sparse vs dense"
            ],
            "ans": 1,
            "exp": "`digraph` tracks edge direction."
          },
          {
            "q": "How are edge weights attached to edges `(s, t)` cleanly?",
            "opts": [
              "Struct only",
              "Third vector argument `graph(s, t, weights)`",
              "Separate call required",
              "Cell array only"
            ],
            "ans": 1,
            "exp": "Pass numeric weight vector as the 3rd constructor input."
          }
        ]
      },
      {
        "id": "mat-stats-distributions",
        "title": "Descriptive Statistics, Random Seeds (rng) & Correlation",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Descriptive Statistics, Random Seeds (rng) & Correlation",
          "MATLAB core syntax & usage",
          "NEVER use deprecated `rand(\"seed\", 0)` or `RandStream` overrides without",
          "Avoid: Calling `rng(0)` unconditionally inside a reusable library funct"
        ],
        "shortSummary": "Reproducible simulation pipelines seed MATLAB's Mersenne Twister generator deterministically via `rng(seed)` (`rng(\"default\")` or `rng(42)`), compute variance/quantiles (`std`, `median`, `prctile`), and quantify linear correlation via `corrcoef(x, y)`.",
        "whyImportant": "Making Monte Carlo benchmarks repeatable in unit tests and peer-reviewed scripts.",
        "realWorldUse": "A/B simulation verification, financial VaR percentiles, and sensor noise characterization.",
        "explanation": [
          "Reproducible simulation pipelines seed MATLAB's Mersenne Twister generator deterministically via `rng(seed)` (`rng(\"default\")` or `rng(42)`), compute variance/quantiles (`std`, `median`, `prctile`), and quantify linear correlation via `corrcoef(x, y)`.",
          "**In Practice (MATLAB)**: Making Monte Carlo benchmarks repeatable in unit tests and peer-reviewed scripts."
        ],
        "howItWorks": "NEVER use deprecated `rand(\"seed\", 0)` or `RandStream` overrides without restoring—use clean `rng(seed)` (and save/restore `s = rng; ...; rng(s);` inside helper libraries so caller RNG isn't silently hijacked!). Common pitfall to avoid: Calling `rng(0)` unconditionally inside a reusable library function, silently resetting the caller's Monte Carlo stream every call!",
        "syntax": "rng(42);\nr = randn(1000, 1);\nR = corrcoef(x, y);",
        "keyRules": [
          "NEVER use deprecated `rand(\"seed\", 0)` or `RandStream` overrides without restoring—use clean `rng(seed)` (and save/restore `s = rng; ...; rng(s);` inside helper libraries so caller RNG isn't silently hijacked!).",
          "Remember default `std(x)` uses `N - 1` Bessel sample normalization (`std(x, 1)` gives population `/ N`).",
          "`rand` yields Uniform `(0, 1)`; `randn` yields Standard Normal `N(0, 1)`; `randi([a b], m, n)` yields integers `[a, b]`!"
        ],
        "commonMistakes": [
          "Calling `rng(0)` unconditionally inside a reusable library function, silently resetting the caller's Monte Carlo stream every call!",
          "Calling `randn(5)` thinking it generates a `5x1` vector (remember: single scalar arg builds a `5x5` matrix!)."
        ],
        "terminology": [
          {
            "term": "Descriptive Statistics, Random Seeds (rng) & Correlation",
            "definition": "Reproducible simulation pipelines seed MATLAB's Mersenne Twister generator deterministically via `rng(seed)` (`rng(\"default\")` or `rng(42)`), compute variance/quantiles (`std`, `median`, `prctile`), and quantify linear correlation via `corrcoef(x, y)`."
          }
        ],
        "code": "rng(7);\nx = randn(1, 5);\nfprintf(\"ok=%d\\n\", numel(x) == 5)",
        "expectedOutput": "ok=1",
        "lineByLine": [
          {
            "line": "rng(7);",
            "explanation": "`rng(7)` fixes random sequence deterministically across runs."
          }
        ],
        "exercise": {
          "title": "Descriptive Statistics, Random Seeds (rng) & Correlation Practice",
          "question": "Seed `rng(1);`, sample `a = randi([10, 10], 1, 3);`, and print `sum(a)` (`30`).",
          "requirements": [
            "NEVER use deprecated `rand(\"seed\", 0)` or `RandStream` overrides without restoring—use clean `rng(seed)` (and save/restore `s = rng; ...; rng(s);` inside helper libraries so caller RNG isn't silently hijacked!)."
          ],
          "starterCode": "rng(1);\na = randi([10, 10], 1, 3);\n",
          "hint": "Write `disp(sum(a))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "30"
            }
          ],
          "solutionCode": "rng(1);\na = randi([10, 10], 1, 3);\ndisp(sum(a))",
          "solutionExplanation": "Write `disp(sum(a))`. Produces exact output `30`."
        },
        "mcqs": [
          {
            "q": "Why save `prev = rng; rng(prev);` if a library helper sets a fixed `rng` internally?",
            "opts": [
              "Faster",
              "Avoids silently resetting/corrupting the caller's outer Monte Carlo simulation stream",
              "Freezes plots",
              "Avoids NaN"
            ],
            "ans": 1,
            "exp": "Preserve caller RNG state unless resetting is the caller's explicit goal."
          },
          {
            "q": "Difference between `rand(3, 1)` and `randn(3, 1)`?",
            "opts": [
              "Same",
              "`rand` is Uniform `(0, 1)`; `randn` is Normal Gaussian `mean=0, std=1`",
              "Integers vs floats",
              "Complex"
            ],
            "ans": 1,
            "exp": "`randn` draws standard normal samples."
          },
          {
            "q": "What dimensions does `rand(4)` produce?",
            "opts": [
              "4x1",
              "`4 x 4` square matrix",
              "1x4",
              "Scalar"
            ],
            "ans": 1,
            "exp": "Pass `rand(4, 1)` for a column vector."
          },
          {
            "q": "How does `std(x, 0)` differ from `std(x, 1)`?",
            "opts": [
              "Zeros",
              "Weight `0` (default) divides by `N - 1` (sample std); weight `1` divides by `N` (population std)",
              "Matrix dim",
              "Row vs col"
            ],
            "ans": 1,
            "exp": "Flag `w=0` vs `w=1` selects denominator `N-1` vs `N`."
          },
          {
            "q": "Which function generates random integers uniformly from `1..6` in a `1x5` row?",
            "opts": [
              "`rand(1,5)*6`",
              "`randi([1, 6], 1, 5)`",
              "`randn(1,5)`",
              "`intrand`"
            ],
            "ans": 1,
            "exp": "`randi([imin, imax], sz)` samples discrete uniform integers."
          }
        ]
      },
      {
        "id": "mat-numeric-types",
        "title": "Single Precision, Fixed-Width Integers & Saturation Rules",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 8,
        "subtopics": [
          "Single Precision, Fixed-Width Integers & Saturation Rules",
          "MATLAB core syntax & usage",
          "Convert image pixels `img` (`uint8`) via `im2double(img)` or `double(img",
          "Avoid: Subtracting two `uint8` video frames directly (`frame2 - frame1`"
        ],
        "shortSummary": "While `double` is default, images (`uint8`) and GPU ML (`single`) require smaller types (`cast(A, \"single\")`).",
        "whyImportant": "Preventing surprising image-brightness saturation and division rounding bugs when working with `uint8` / `int16` audio/video buffers.",
        "realWorldUse": "Image contrast clamping (`uint8` images) and embedded integer fixed-point math.",
        "explanation": [
          "While `double` is default, images (`uint8`) and GPU ML (`single`) require smaller types (`cast(A, \"single\")`). CRITICAL MATLAB RULE: MATLAB integer arithmetic **saturates** at bounds instead of wrapping modulo 2^n (`uint8(250) + uint8(20) == uint8(255)`!), AND division rounds instead of truncating (`uint8(5) / uint8(2) == uint8(3)`)!",
          "**In Practice (MATLAB)**: Preventing surprising image-brightness saturation and division rounding bugs when working with `uint8` / `int16` audio/video buffers."
        ],
        "howItWorks": "Convert image pixels `img` (`uint8`) via `im2double(img)` or `double(img)` *before* taking differences or filtering (`uint8(10) - uint8(20) == 0`!! Never subtract raw `uint8` images!). Common pitfall to avoid: Subtracting two `uint8` video frames directly (`frame2 - frame1`) to measure motion—all negative motion deltas saturate cleanly to `0`, losing half the signal!",
        "syntax": "a = uint8(250) + uint8(20);  % 255 (SATURATED, NOT 14!)",
        "keyRules": [
          "Convert image pixels `img` (`uint8`) via `im2double(img)` or `double(img)` *before* taking differences or filtering (`uint8(10) - uint8(20) == 0`!! Never subtract raw `uint8` images!).",
          "Use explicit `idivide(a, b, \"floor\")` when truncating/flooring integer division is required instead of MATLAB's rounding `/`!",
          "Use `single(...)` (`32-bit float`) to halve GPU/RAM footprint on large CNN/image arrays."
        ],
        "commonMistakes": [
          "Subtracting two `uint8` video frames directly (`frame2 - frame1`) to measure motion—all negative motion deltas saturate cleanly to `0`, losing half the signal!",
          "Assuming `int32(5) / int32(2)` equals `2` like C—MATLAB rounds it to `3` (`idivide(..., \"fix\")` gives `2`)!"
        ],
        "terminology": [
          {
            "term": "Single Precision, Fixed-Width Integers & Saturation Rules",
            "definition": "While `double` is default, images (`uint8`) and GPU ML (`single`) require smaller types (`cast(A, \"single\")`)."
          }
        ],
        "code": "u = uint8(250) + uint8(20);\nd = uint8(5) / uint8(2);\nfprintf(\"%d %d\\n\", u, d)",
        "expectedOutput": "255 3",
        "lineByLine": [
          {
            "line": "u = uint8(250) + uint8(20);",
            "explanation": "`uint8` saturates at `255` cleanly without overflowing/wrapping back to `14`!"
          },
          {
            "line": "d = uint8(5) / uint8(2);",
            "explanation": "Integer division `/` in MATLAB *rounds half-away-from-zero* (`5/2 -> 3`, NOT `2` as in C/Python!)."
          }
        ],
        "exercise": {
          "title": "Single Precision, Fixed-Width Integers & Saturation Rules Practice",
          "question": "Print `0` showing `uint8(10) - uint8(25)` saturates cleanly at zero.",
          "requirements": [
            "Convert image pixels `img` (`uint8`) via `im2double(img)` or `double(img)` *before* taking differences or filtering (`uint8(10) - uint8(20) == 0`!! Never subtract raw `uint8` images!)."
          ],
          "starterCode": "% uint8 subtraction saturation\n",
          "hint": "Write `disp(uint8(10) - uint8(25))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "0"
            }
          ],
          "solutionCode": "disp(uint8(10) - uint8(25))",
          "solutionExplanation": "Write `disp(uint8(10) - uint8(25))`. Produces exact output `0`."
        },
        "mcqs": [
          {
            "q": "What does `uint8(10) - uint8(25)` evaluate to in MATLAB?",
            "opts": [
              "-15",
              "241 (wraparound)",
              "`0` (unsigned integers saturate at min 0 / max 255 in MATLAB!)",
              "Throws error"
            ],
            "ans": 2,
            "exp": "Always cast `double` before taking differences between uint8 images!"
          },
          {
            "q": "What does `int32(5) / int32(2)` evaluate to in MATLAB?",
            "opts": [
              "2.5 (double)",
              "2 (C truncation)",
              "`3` (MATLAB rounds integer division to nearest integer!)",
              "Error"
            ],
            "ans": 2,
            "exp": "Use `idivide(a, b, \"fix\")` or `\"floor\"` if C-like truncation is needed."
          },
          {
            "q": "Why do image pipelines convert `uint8` frames with `double(img)` / `im2double(img)` before subtracting backgrounds?",
            "opts": [
              "Faster disk write",
              "Avoids negative-difference clamping to `0` (`uint8` saturation destroys negative deltas!)",
              "No double support in imagesc",
              "Fixes RGB"
            ],
            "ans": 1,
            "exp": "Signed floats preserve negative differences cleanly."
          },
          {
            "q": "Which function converts byte capacity of a numeric matrix in half while keeping floating point?",
            "opts": [
              "`int32`",
              "`single` (32-bit IEEE float instead of 64-bit `double`)",
              "`half` (storage only)",
              "`logical`"
            ],
            "ans": 1,
            "exp": "`single` cuts RAM 2x while staying fast on CPU/GPU."
          },
          {
            "q": "What happens when adding `int32(5) + double(2.5)` in MATLAB?",
            "opts": [
              "Returns double 7.5",
              "Returns `int32(8)` (combining integer + scalar double keeps integer class and rounds!)",
              "Throws TypeError",
              "Returns 7"
            ],
            "ans": 1,
            "exp": "Mixed `int*` + scalar `double` produces `int*` cleanly—explicitly cast operands before mixed precision math!"
          }
        ]
      },
      {
        "id": "mat-callbacks-apps",
        "title": "Timers, App Designer OOP Callbacks & Handle Lifecycles",
        "chapterTitle": "Chapter 4: Profiling, Vectorization, Parallelism & Testing",
        "difficulty": "Intermediate",
        "estimatedMinutes": 7,
        "subtopics": [
          "Timers, App Designer OOP Callbacks & Handle Lifecycles",
          "MATLAB core syntax & usage",
          "Always `stop` and `delete` created `timer` instances inside cleanup (`on",
          "Avoid: Calling plain `drawnow` inside tight animation loops instead of "
        ],
        "shortSummary": "Interactive MATLAB GUIs built with App Designer (`matlab.apps.AppBase < handle`) use property callbacks and background `timer` objects—CRITICAL lifecycle rule: `timer` objects remain active in MATLAB's global timer registry until explicitly `stop(t); delete(t);` inside the app's `CloseRequestFcn` / `delete(app)` destructor!.",
        "whyImportant": "Building live oscilloscope GUIs and hardware dashboards without leaking zombie background timers.",
        "realWorldUse": "Real-time DAQ acquisition plots and HIL control panels.",
        "explanation": [
          "Interactive MATLAB GUIs built with App Designer (`matlab.apps.AppBase < handle`) use property callbacks and background `timer` objects—CRITICAL lifecycle rule: `timer` objects remain active in MATLAB's global timer registry until explicitly `stop(t); delete(t);` inside the app's `CloseRequestFcn` / `delete(app)` destructor!",
          "**In Practice (MATLAB)**: Building live oscilloscope GUIs and hardware dashboards without leaking zombie background timers."
        ],
        "howItWorks": "Always `stop` and `delete` created `timer` instances inside cleanup (`onCleanup` or `AppBase` `delete` method)! Common pitfall to avoid: Calling plain `drawnow` inside tight animation loops instead of `drawnow limitrate` (caps frame throughput severely!).",
        "syntax": "methods (Access = private)\n    function CloseApp(app, ~)\n        stop(app.Timer); delete(app.Timer);\n        delete(app);\n    end\nend",
        "keyRules": [
          "Always `stop` and `delete` created `timer` instances inside cleanup (`onCleanup` or `AppBase` `delete` method)!",
          "Discard unused callback arguments idiomatically with tilde `~`: `function onButtonPushed(app, ~)` (note: write `~` ONLY when the argument position isn't needed!).",
          "Throttle live UI plot updates (`drawnow limitrate`) instead of full `drawnow` on 100 Hz telemetry callbacks (`drawnow` caps responsiveness if called too fast!)."
        ],
        "commonMistakes": [
          "Calling plain `drawnow` inside tight animation loops instead of `drawnow limitrate` (caps frame throughput severely!).",
          "Closing a GUI window without `stop(t); delete(t);` leaving ghost `timer` callbacks throwing deleted-handle errors every second!"
        ],
        "terminology": [
          {
            "term": "Timers, App Designer OOP Callbacks & Handle Lifecycles",
            "definition": "Interactive MATLAB GUIs built with App Designer (`matlab.apps.AppBase < handle`) use property callbacks and background `timer` objects—CRITICAL lifecycle rule: `timer` objects remain active in MATLAB's global timer registry until explicitly `stop(t); delete(t);` inside the app's `CloseRequestFcn` / `delete(app)` destructor!."
          }
        ],
        "code": "% App cleanup discipline prevents orphan timers running after UI closes:\nfprintf(\"app cleanup ready\\n\")",
        "expectedOutput": "app cleanup ready",
        "lineByLine": [
          {
            "line": "% App cleanup discipline prevents orphan timers running after UI closes:",
            "explanation": "Calling `stop(t)` then `delete(t)` inside `delete(app)` cleanly destroys timer resources when closing UI windows."
          }
        ],
        "exercise": {
          "title": "Timers, App Designer OOP Callbacks & Handle Lifecycles Practice",
          "question": "Print `drawnow limitrate` confirming throttled plot UI updates.",
          "requirements": [
            "Always `stop` and `delete` created `timer` instances inside cleanup (`onCleanup` or `AppBase` `delete` method)!"
          ],
          "starterCode": "% UI animation throttle rule\n",
          "hint": "Write `disp(\"drawnow limitrate\")`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "drawnow limitrate"
            }
          ],
          "solutionCode": "disp(\"drawnow limitrate\")",
          "solutionExplanation": "Write `disp(\"drawnow limitrate\")`. Produces exact output `drawnow limitrate`."
        },
        "mcqs": [
          {
            "q": "Why use `drawnow limitrate` instead of plain `drawnow` inside high-rate telemetry loops?",
            "opts": [
              "Draws upside down",
              "`drawnow limitrate` caps GUI repaints (~20 fps) instead of blocking the loop waiting on full event/graphics flushes per point",
              "Clears axes",
              "Disables zoom"
            ],
            "ans": 1,
            "exp": "Avoids drowning CPU in redundant pixel redraws."
          },
          {
            "q": "What happens if an App Designer app closes without calling `stop(t); delete(t);` on its `timer`?",
            "opts": [
              "Auto-stops immediately",
              "The `timer` keeps firing in the global registry and errors trying to update deleted UI components!",
              "Frees handle silently",
              "Restarts MATLAB"
            ],
            "ans": 1,
            "exp": "Timers outlive `app` unless explicitly stopped and deleted."
          },
          {
            "q": "What does `~` signify in `function sliderMoved(app, ~)`?",
            "opts": [
              "Negates app",
              "Ignores the unused event parameter cleanly without Code Analyzer warnings",
              "Private method",
              "Error handler"
            ],
            "ans": 1,
            "exp": "Placeholder tilde ignores unused inputs cleanly."
          },
          {
            "q": "Instead of re-creating `plot(x, y)` inside every animation step, how do you update existing plotted lines cleanly?",
            "opts": [
              "`clf` + `plot`",
              "Update `h.XData = x; h.YData = y;` on the line handle",
              "`hold off`",
              "`figure`"
            ],
            "ans": 1,
            "exp": "Updating `XData`/`YData` reuses existing graphics objects 10x faster."
          },
          {
            "q": "What base class do modern App Designer GUIs inherit from?",
            "opts": [
              "`struct`",
              "`matlab.apps.AppBase` (which is a `< handle` class)",
              "`cell`",
              "Plain script"
            ],
            "ans": 1,
            "exp": "Reference semantics let callbacks update shared `app` properties directly."
          }
        ]
      }
    ]
  },
  {
    "id": "mat-m5-projects",
    "title": "Module 5: Projects & MATLAB Engineering Interview Prep",
    "description": "MATLAB Technical Interview Questions & Traps, Beginner Project: Sensor Outlier Cleaner & Normalizer, Intermediate Project: Harmonic FFT Analyzer & Windowed Spectrum, Capstone Project: Least-Squares Linear Regression & Verification Suite.",
    "topics": [
      {
        "id": "mat-interview-prep",
        "title": "MATLAB Technical Interview Questions & Traps",
        "chapterTitle": "Chapter 5: Projects & MATLAB Engineering Interview Prep",
        "difficulty": "Advanced",
        "estimatedMinutes": 8,
        "subtopics": [
          "MATLAB Technical Interview Questions & Traps",
          "MATLAB core syntax & usage",
          "Distinguish clearly: `()` indexes subsets (table -> table, cell -> cell)",
          "Avoid: Confusing `inv(A) * b` as preferred over `A \\ b`."
        ],
        "shortSummary": "Engineering interviews test: matrix `*` vs element-wise `.*`, complex `'` vs `.'`, `A \\ b` vs `inv(A) * b`, Copy-on-Write vs `< handle` classes, column-major linear indexing `M(:)`, and `table` `T(1,1)` vs `T{1,1}` indexing.",
        "whyImportant": "Answering modeling, control, and signal engineering technical screens accurately.",
        "realWorldUse": "Robotics, autonomous driving perception, and aerospace GNC engineering interviews.",
        "explanation": [
          "Engineering interviews test: matrix `*` vs element-wise `.*`, complex `'` vs `.'`, `A \\ b` vs `inv(A) * b`, Copy-on-Write vs `< handle` classes, column-major linear indexing `M(:)`, and `table` `T(1,1)` vs `T{1,1}` indexing.",
          "**In Practice (MATLAB)**: Answering modeling, control, and signal engineering technical screens accurately."
        ],
        "howItWorks": "Distinguish clearly: `()` indexes subsets (table -> table, cell -> cell), `{}` extracts contents! Common pitfall to avoid: Confusing `inv(A) * b` as preferred over `A \\ b`.",
        "syntax": "disp([1 2] * [3; 4])   % 11 dot product",
        "keyRules": [
          "Distinguish clearly: `()` indexes subsets (table -> table, cell -> cell), `{}` extracts contents!",
          "Explain why `clear all` slows repeated runs (drops JIT/MEX caches vs `clearvars`).",
          "Explain complex conjugate `'` trap on IQ vectors."
        ],
        "commonMistakes": [
          "Confusing `inv(A) * b` as preferred over `A \\ b`.",
          "Saying MATLAB arrays are row-major (they are strictly column-major!)."
        ],
        "terminology": [
          {
            "term": "MATLAB Technical Interview Questions & Traps",
            "definition": "Engineering interviews test: matrix `*` vs element-wise `.*`, complex `'` vs `.'`, `A \\ b` vs `inv(A) * b`, Copy-on-Write vs `< handle` classes, column-major linear indexing `M(:)`, and `table` `T(1,1)` vs `T{1,1}` indexing."
          }
        ],
        "code": "u = [1 2];\nv = [3; 4];\ndisp(u * v)\ndisp(round(det([2 1; 1 3])))",
        "expectedOutput": "11\n5",
        "lineByLine": [
          {
            "line": "u = [1 2];",
            "explanation": "`(1x2) * (2x1)` computes inner product `1*3 + 2*4 = 11`."
          },
          {
            "line": "v = [3; 4];",
            "explanation": "`det([2 1; 1 3])` = `6 - 1 = 5`."
          }
        ],
        "exercise": {
          "title": "MATLAB Technical Interview Questions & Traps Practice",
          "question": "Print `[2 3] * [4; 5]` (`23`) via `disp`.",
          "requirements": [
            "Distinguish clearly: `()` indexes subsets (table -> table, cell -> cell), `{}` extracts contents!"
          ],
          "starterCode": "% matrix product\n",
          "hint": "Write `disp([2 3] * [4; 5])`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "23"
            }
          ],
          "solutionCode": "disp([2 3] * [4; 5])",
          "solutionExplanation": "Write `disp([2 3] * [4; 5])`. Produces exact output `23`."
        },
        "mcqs": [
          {
            "q": "On `C = {10, 20}`, why does `C(1) + 5` fail?",
            "opts": [
              "Syntax",
              "`C(1)` is a `1x1 cell`, not the number `10`; use `C{1} + 5`",
              "Negative index",
              "Needs semicolon"
            ],
            "ans": 1,
            "exp": "`{}` extracts cell contents."
          },
          {
            "q": "In a 3x4 matrix `A`, which element is `A(4)`?",
            "opts": [
              "`A(1,4)`",
              "`A(1,2)` (down col 1: indices 1,2,3 -> col 2 row 1 is 4)",
              "`A(2,2)`",
              "`A(3,1)`"
            ],
            "ans": 1,
            "exp": "Column-major order increments rows fastest."
          },
          {
            "q": "What happens to complex signs when transposing `z'` vs `z.'`?",
            "opts": [
              "No diff",
              "`z'` conjugates imaginary parts; `z.'` preserves exact signs",
              "`z.'` throws error",
              "`z'` only works for real"
            ],
            "ans": 1,
            "exp": "Prime is Hermitian conjugate transpose."
          },
          {
            "q": "How does MATLAB avoid copying a 2GB array passed into a read-only helper function?",
            "opts": [
              "Uses pointers explicitly",
              "Copy-on-Write shares memory lazily until mutation",
              "Disk swap",
              "Only for ints"
            ],
            "ans": 1,
            "exp": "Read-only access never triggers buffer copies."
          },
          {
            "q": "Which solver solves sparse/dense `A * x = b` numerically safely?",
            "opts": [
              "`inv(A)*b`",
              "`A \\ b`",
              "`A / b`",
              "`pinv(A)` always"
            ],
            "ans": 1,
            "exp": "Backslash selects optimal direct factorization."
          }
        ]
      },
      {
        "id": "mat-project-beginner",
        "title": "Beginner Project: Sensor Outlier Cleaner & Normalizer",
        "chapterTitle": "Chapter 5: Projects & MATLAB Engineering Interview Prep",
        "difficulty": "Beginner",
        "estimatedMinutes": 8,
        "subtopics": [
          "Beginner Project: Sensor Outlier Cleaner & Normalizer",
          "MATLAB core syntax & usage",
          "Always guard `(max(x) - min(x)) == 0` in production normalization to avo",
          "Avoid: Writing `raw(raw == NaN) = mu` (matches nothing!)."
        ],
        "shortSummary": "Build a zero-loop vectorized sensor preprocessing pipeline removing negative noise spikes via logical masking, imputing `NaN` entries with mean(`\"omitnan\"`), and normalizing cleanly to `[0, 1]`.",
        "whyImportant": "Demonstrating real-world signal cleaning with zero `for` loops.",
        "realWorldUse": "Wearable accelerometer smoothing and battery voltage cleanup.",
        "explanation": [
          "Build a zero-loop vectorized sensor preprocessing pipeline removing negative noise spikes via logical masking, imputing `NaN` entries with mean(`\"omitnan\"`), and normalizing cleanly to `[0, 1]`.",
          "**In Practice (MATLAB)**: Demonstrating real-world signal cleaning with zero `for` loops."
        ],
        "howItWorks": "Always guard `(max(x) - min(x)) == 0` in production normalization to avoid `0/0 = NaN` on constant flatline signals! Common pitfall to avoid: Writing `raw(raw == NaN) = mu` (matches nothing!).",
        "syntax": "normX = (x - min(x)) ./ (max(x) - min(x));",
        "keyRules": [
          "Always guard `(max(x) - min(x)) == 0` in production normalization to avoid `0/0 = NaN` on constant flatline signals!",
          "Impute `NaN` *before* min/max scaling (`min`/`max` handle omitnan by default, arithmetic propagates `NaN`).",
          "Use `./` so scaling broadcasts cleanly across arrays."
        ],
        "commonMistakes": [
          "Writing `raw(raw == NaN) = mu` (matches nothing!).",
          "Forgetting zero-span flatline check when sensor freezes."
        ],
        "terminology": [
          {
            "term": "Beginner Project: Sensor Outlier Cleaner & Normalizer",
            "definition": "Build a zero-loop vectorized sensor preprocessing pipeline removing negative noise spikes via logical masking, imputing `NaN` entries with mean(`\"omitnan\"`), and normalizing cleanly to `[0, 1]`."
          }
        ],
        "code": "raw = [2, NaN, 6, 10];\nmu = mean(raw, \"omitnan\");\nraw(isnan(raw)) = mu;\nnormX = (raw - min(raw)) ./ (max(raw) - min(raw));\ndisp(normX)",
        "expectedOutput": "         0    0.5000    0.5000    1.0000",
        "lineByLine": [
          {
            "line": "raw = [2, NaN, 6, 10];",
            "explanation": "Mean of `[2, 6, 10]` is `6`; replaces `NaN` with `6` cleanly."
          },
          {
            "line": "mu = mean(raw, \"omitnan\");",
            "explanation": "Min-max normalization maps `[2, 6, 6, 10]` to `[0, 0.5, 0.5, 1.0]`."
          }
        ],
        "exercise": {
          "title": "Beginner Project: Sensor Outlier Cleaner & Normalizer Practice",
          "question": "Min-max scale `x = [10 20 30];` into `[0 0.5 1]` and print `disp((x - min(x)) ./ (max(x) - min(x)))`.",
          "requirements": [
            "Always guard `(max(x) - min(x)) == 0` in production normalization to avoid `0/0 = NaN` on constant flatline signals!"
          ],
          "starterCode": "x = [10 20 30];\n",
          "hint": "Write `disp((x - min(x)) ./ (max(x) - min(x)))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "         0    0.5000    1.0000"
            }
          ],
          "solutionCode": "x = [10 20 30];\ndisp((x - min(x)) ./ (max(x) - min(x)))",
          "solutionExplanation": "Write `disp((x - min(x)) ./ (max(x) - min(x)))`. Produces exact output `         0    0.5000    1.0000`."
        },
        "mcqs": [
          {
            "q": "Why guard `span = max(x) - min(x)` for zero before dividing?",
            "opts": [
              "Faster",
              "Flatline signals yield `span == 0`, producing `0/0 = NaN`",
              "Rounds floats",
              "Required for `disp`"
            ],
            "ans": 1,
            "exp": "Constant vectors produce zero range."
          },
          {
            "q": "How must `NaN` slots be indexed in MATLAB?",
            "opts": [
              "`x == NaN`",
              "`isnan(x)`",
              "`x ~= x` (works, less clear than `isnan`)",
              "Both `isnan` and `x ~= x`"
            ],
            "ans": 1,
            "exp": "`isnan(x)` is idiomatic and clear."
          },
          {
            "q": "Why vectorize outlier clamping (`x(x > hi) = hi`) rather than looping?",
            "opts": [
              "Shorter AND cleaner SIMD execution without preallocation mistakes",
              "Only works in functions",
              "Avoids float64",
              "Needs toolbox"
            ],
            "ans": 0,
            "exp": "Vector masks optimize cleanly."
          },
          {
            "q": "What computes sample mean excluding NaNs directly?",
            "opts": [
              "`mean(x)`",
              "`mean(x, \"omitnan\")`",
              "`mean(x, 0)`",
              "`avg(x)`"
            ],
            "ans": 1,
            "exp": "Builtin flag handles missing entries."
          },
          {
            "q": "What operator divides an entire vector by a scalar cleanly?",
            "opts": [
              "`/` works for scalar denominator too, and `./` is universally element-wise",
              "`\\`",
              "`mod`",
              "`div`"
            ],
            "ans": 0,
            "exp": "`./` communicates element-wise intent explicitly."
          }
        ]
      },
      {
        "id": "mat-project-intermediate",
        "title": "Intermediate Project: Harmonic FFT Analyzer & Windowed Spectrum",
        "chapterTitle": "Chapter 5: Projects & MATLAB Engineering Interview Prep",
        "difficulty": "Intermediate",
        "estimatedMinutes": 9,
        "subtopics": [
          "Intermediate Project: Harmonic FFT Analyzer & Windowed Spectrum",
          "MATLAB core syntax & usage",
          "Remember FFT bin 1 is `0 Hz` (DC), and for even `N`, bin `N/2 + 1` is Ny",
          "Avoid: Using `k * fs / N` instead of `(k - 1) * fs / N` due to 1-based "
        ],
        "shortSummary": "Analyze periodic and multi-tone discrete signals by computing normalized DFT bins (`fft`), identifying dominant peak bin index cleanly via `[amp, idx] = max(P)`, and comparing DC vs harmonic energy without spectral loops.",
        "whyImportant": "Extracting exact frequencies from sampled time-series signals.",
        "realWorldUse": "Motor bearing vibration diagnostics and acoustic pitch detectors.",
        "explanation": [
          "Analyze periodic and multi-tone discrete signals by computing normalized DFT bins (`fft`), identifying dominant peak bin index cleanly via `[amp, idx] = max(P)`, and comparing DC vs harmonic energy without spectral loops.",
          "**In Practice (MATLAB)**: Extracting exact frequencies from sampled time-series signals."
        ],
        "howItWorks": "Remember FFT bin 1 is `0 Hz` (DC), and for even `N`, bin `N/2 + 1` is Nyquist (`fs / 2`). Common pitfall to avoid: Using `k * fs / N` instead of `(k - 1) * fs / N` due to 1-based indexing offset (`k=1` is 0 Hz!).",
        "syntax": "[peakAmp, binIdx] = max(abs(fft(sig)) / N);",
        "keyRules": [
          "Remember FFT bin 1 is `0 Hz` (DC), and for even `N`, bin `N/2 + 1` is Nyquist (`fs / 2`).",
          "Always convert bin index `k` to Hz via `freq = (k - 1) * fs / N`.",
          "Subtract mean (`sig - mean(sig)`) before finding AC dominant frequency if large DC offset dominates bin 1!"
        ],
        "commonMistakes": [
          "Using `k * fs / N` instead of `(k - 1) * fs / N` due to 1-based indexing offset (`k=1` is 0 Hz!).",
          "Forgetting to remove huge DC bias before `max(Y)`, falsely reporting `0 Hz` as peak harmonic."
        ],
        "terminology": [
          {
            "term": "Intermediate Project: Harmonic FFT Analyzer & Windowed Spectrum",
            "definition": "Analyze periodic and multi-tone discrete signals by computing normalized DFT bins (`fft`), identifying dominant peak bin index cleanly via `[amp, idx] = max(P)`, and comparing DC vs harmonic energy without spectral loops."
          }
        ],
        "code": "sig = [1 -1 1 -1];\nY = abs(fft(sig)) / length(sig);\n[amp, idx] = max(Y);\nfprintf(\"bin=%d amp=%.1f\\n\", idx, amp)",
        "expectedOutput": "bin=3 amp=1.0",
        "lineByLine": [
          {
            "line": "sig = [1 -1 1 -1];",
            "explanation": "Alternating `[1, -1, 1, -1]` is exact Nyquist oscillation at bin `N/2 + 1 = 3` with normalized amplitude `1.0`!"
          }
        ],
        "exercise": {
          "title": "Intermediate Project: Harmonic FFT Analyzer & Windowed Spectrum Practice",
          "question": "Given `s = [4 0 -4 0];`, normalize `abs(fft(s)) / 4` and print max amplitude `max(abs(fft(s))/4)` (`2`).",
          "requirements": [
            "Remember FFT bin 1 is `0 Hz` (DC), and for even `N`, bin `N/2 + 1` is Nyquist (`fs / 2`)."
          ],
          "starterCode": "s = [4 0 -4 0];\n",
          "hint": "Write `disp(max(abs(fft(s)) / 4))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "2"
            }
          ],
          "solutionCode": "s = [4 0 -4 0];\ndisp(max(abs(fft(s)) / 4))",
          "solutionExplanation": "Write `disp(max(abs(fft(s)) / 4))`. Produces exact output `2`."
        },
        "mcqs": [
          {
            "q": "Why subtract 1 in frequency mapping `f = (k - 1) * fs / N`?",
            "opts": [
              "Phase shift",
              "MATLAB is 1-based, so `k = 1` corresponds to 0 Hz DC",
              "Nyquist offset",
              "Float rounding"
            ],
            "ans": 1,
            "exp": "Bin 1 represents k=0 frequency."
          },
          {
            "q": "What problem happens if you omit `sig = sig - mean(sig)` before peak frequency search?",
            "opts": [
              "Slow FFT",
              "A strong constant DC offset dominates Bin 1 and masks true AC frequency peaks",
              "Complex crash",
              "Drops Nyquist"
            ],
            "ans": 1,
            "exp": "Detrending removes DC spike cleanly."
          },
          {
            "q": "For a real signal of length `N = 8`, which bin corresponds to Nyquist (`fs / 2`)?",
            "opts": [
              "Bin 4",
              "Bin 5 (`N/2 + 1`)",
              "Bin 8",
              "Bin 1"
            ],
            "ans": 1,
            "exp": "1-based index `N/2 + 1 = 5`."
          },
          {
            "q": "Why multiply positive interior FFT amplitudes by 2 for single-sided spectrum?",
            "opts": [
              "Gain boost",
              "Real signals split amplitude `A` equally as `A/2` across positive and negative mirrored frequencies",
              "Remove window loss",
              "Fix rounding"
            ],
            "ans": 1,
            "exp": "Conserves total energy into one-sided bins `2..N/2`."
          },
          {
            "q": "What tool reduces leakage on non-integer periods?",
            "opts": [
              "Zero-order hold",
              "Hann/Hamming windowing prior to `fft`",
              "Linear diff",
              "Transpose"
            ],
            "ans": 1,
            "exp": "Tapered window smoothly drives boundary edges to zero."
          }
        ]
      },
      {
        "id": "mat-project-capstone",
        "title": "Capstone Project: Least-Squares Linear Regression & Verification Suite",
        "chapterTitle": "Chapter 5: Projects & MATLAB Engineering Interview Prep",
        "difficulty": "Advanced",
        "estimatedMinutes": 11,
        "subtopics": [
          "Capstone Project: Least-Squares Linear Regression & Verification Suite",
          "MATLAB core syntax & usage",
          "Ensure predictors `x` and response `y` are *column* vectors (`x(:)`), ne",
          "Avoid: Computing `(X' * X) \\ (X' * y)` directly instead of QR-based `X "
        ],
        "shortSummary": "Build a complete data-fitting & validation pipeline: construct design matrix `X = [ones(N,1), t]`, fit least-squares weights `w = X \\ y`, compute RMSE residual cleanly (`sqrt(mean((X*w - y).^2))`), and verify with numerical tolerances.",
        "whyImportant": "End-to-end engineering workflow uniting design matrices, backslash QR solve, and automated unit checks.",
        "realWorldUse": "Sensor calibration curves, Battery SoH trend regression, and structural stress fits.",
        "explanation": [
          "Build a complete data-fitting & validation pipeline: construct design matrix `X = [ones(N,1), t]`, fit least-squares weights `w = X \\ y`, compute RMSE residual cleanly (`sqrt(mean((X*w - y).^2))`), and verify with numerical tolerances.",
          "**In Practice (MATLAB)**: End-to-end engineering workflow uniting design matrices, backslash QR solve, and automated unit checks."
        ],
        "howItWorks": "Ensure predictors `x` and response `y` are *column* vectors (`x(:)`), never mismatched rows! Common pitfall to avoid: Computing `(X' * X) \\ (X' * y)` directly instead of QR-based `X \\ y`, squaring condition number needlessly.",
        "syntax": "w = [ones(size(x)), x] \\ y;\nrmse = sqrt(mean((X * w - y).^2));",
        "keyRules": [
          "Ensure predictors `x` and response `y` are *column* vectors (`x(:)`), never mismatched rows!",
          "Use `X \\ y` instead of normal equations `(X'*X) \\ (X'*y)` (normal equations square `cond(X)`, hurting precision!).",
          "Always evaluate residual fit error (`rmse` or `R^2`) cleanly."
        ],
        "commonMistakes": [
          "Computing `(X' * X) \\ (X' * y)` directly instead of QR-based `X \\ y`, squaring condition number needlessly.",
          "Mixing row `x` and column `y` inside `[ones(...), x]` horizontal concat!"
        ],
        "terminology": [
          {
            "term": "Capstone Project: Least-Squares Linear Regression & Verification Suite",
            "definition": "Build a complete data-fitting & validation pipeline: construct design matrix `X = [ones(N,1), t]`, fit least-squares weights `w = X \\ y`, compute RMSE residual cleanly (`sqrt(mean((X*w - y).^2))`), and verify with numerical tolerances."
          }
        ],
        "code": "x = [1; 2; 3; 4];\ny = [3; 5; 7; 9];\nX = [ones(size(x)), x];\nw = X \\ y;\nrmse = sqrt(mean((X * w - y).^2));\nfprintf(\"b=%.1f m=%.1f ok=%d\\n\", w(1), w(2), rmse < 1e-9)",
        "expectedOutput": "b=1.0 m=2.0 ok=1",
        "lineByLine": [
          {
            "line": "x = [1; 2; 3; 4];",
            "explanation": "Builds `[1, x]` design matrix for `y = b + m*x`."
          },
          {
            "line": "y = [3; 5; 7; 9];",
            "explanation": "`X \\ y` returns intercept `1.0` and slope `2.0`, with zero residual `rmse < 1e-9` (`ok=1`)."
          }
        ],
        "exercise": {
          "title": "Capstone Project: Least-Squares Linear Regression & Verification Suite Practice",
          "question": "Fit `[ones(3,1), [1;2;3]] \\ [5; 7; 9]` (`y = 3 + 2x`) and print rounded intercept and slope (`3 2`).",
          "requirements": [
            "Ensure predictors `x` and response `y` are *column* vectors (`x(:)`), never mismatched rows!"
          ],
          "starterCode": "x = [1; 2; 3]; y = [5; 7; 9];\n",
          "hint": "Compute `w = [ones(size(x)), x] \\ y;` then `disp(round(w'))`.",
          "testCases": [
            {
              "input": "(none)",
              "expectedOutput": "     3     2"
            }
          ],
          "solutionCode": "x = [1; 2; 3]; y = [5; 7; 9];\nw = [ones(size(x)), x] \\ y;\ndisp(round(w'))",
          "solutionExplanation": "Compute `w = [ones(size(x)), x] \\ y;` then `disp(round(w'))`. Produces exact output `     3     2`."
        },
        "mcqs": [
          {
            "q": "Why prefer `X \\ y` over normal equations `(X' * X) \\ (X' * y)` for linear least squares?",
            "opts": [
              "Shorter only",
              "`X \\ y` uses QR directly, whereas forming `X' * X` squares the condition number and degrades precision",
              "Only for square matrices",
              "Skips intercept"
            ],
            "ans": 1,
            "exp": "QR factorization keeps full numerical stability."
          },
          {
            "q": "Why normalize shape with `x = x(:)` before building `[ones(size(x)), x]`?",
            "opts": [
              "Faster",
              "Guarantees `x` is a column vector so horizontal concatenation never fails on a row input",
              "Sorts x",
              "Removes NaNs"
            ],
            "ans": 1,
            "exp": "Design matrices stack columns side-by-side."
          },
          {
            "q": "What computes Root Mean Square Error of residual vector `r = y_hat - y` cleanly?",
            "opts": [
              "`sum(r)`",
              "`sqrt(mean(r.^2))` (`rms(r)`)",
              "`max(r)`",
              "`mean(r)`"
            ],
            "ans": 1,
            "exp": "RMS magnitude aggregates signed errors."
          },
          {
            "q": "In `[ones(N,1), x] \\ y`, which index of `w` is the intercept `b` vs slope `m`?",
            "opts": [
              "`w(1)=m, w(2)=b`",
              "`w(1)=b` (matching `ones` column) and `w(2)=m` (matching `x` column)",
              "Reversed",
              "Sorted"
            ],
            "ans": 1,
            "exp": "Weight order matches design matrix column order."
          },
          {
            "q": "What happens if two columns of `X` are exact multiples (`rank` deficient)?",
            "opts": [
              "Crash",
              "MATLAB emits rank-deficient warning and zeros dependent pivot via QR",
              "Infinite loop",
              "NaN everywhere"
            ],
            "ans": 1,
            "exp": "Collinear columns drop conditioning immediately."
          }
        ]
      }
    ]
  }
]),
  projects: [
  {
    "id": "mat-proj-1",
    "title": "Vectorized Sensor Data Cleaner",
    "difficulty": "Beginner",
    "overview": "Clean noisy IMU sensor vectors using logical masking, `isnan` imputation, `movmean` smoothing, and min-max scaling.",
    "objectives": [
      "Demonstrating real-world signal cleaning with zero `for` loops.",
      "Validate output deterministically against MATLAB engineering invariants."
    ],
    "requiredConcepts": [
      "Logical Indexing",
      "Vectorization",
      "Table I/O"
    ],
    "steps": [
      "Mask outliers with logical comparisons.",
      "Impute `NaN` gaps via `mean(..., \"omitnan\")`.",
      "Normalize cleanly avoiding zero-range flatline division."
    ],
    "sourceCode": "raw = [2, NaN, 6, 10];\nmu = mean(raw, \"omitnan\");\nraw(isnan(raw)) = mu;\nnormX = (raw - min(raw)) ./ (max(raw) - min(raw));\ndisp(normX)",
    "expectedResult": "         0    0.5000    0.5000    1.0000",
    "explanation": "Build a zero-loop vectorized sensor preprocessing pipeline removing negative noise spikes via logical masking, imputing `NaN` entries with mean(`\"omitnan\"`), and normalizing cleanly to `[0, 1]`. Built cleanly with Logical Indexing, Vectorization, Table I/O.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in MATLAB.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "MATLAB"
  },
  {
    "id": "mat-proj-2",
    "title": "FFT Spectral Peak & Harmonic Analyzer",
    "difficulty": "Intermediate",
    "overview": "Compute DC-removed, Hann-windowed single-sided FFT spectra and identify harmonic peaks cleanly.",
    "objectives": [
      "Extracting exact frequencies from sampled time-series signals.",
      "Validate output deterministically against MATLAB engineering invariants."
    ],
    "requiredConcepts": [
      "FFT DSP",
      "Windowing",
      "TiledLayout Plotting"
    ],
    "steps": [
      "Remove DC offset and apply `hann(N)` taper.",
      "Compute normalized single-sided amplitude spectrum.",
      "Map dominant peaks from 1-based bin indices to exact Hz."
    ],
    "sourceCode": "sig = [1 -1 1 -1];\nY = abs(fft(sig)) / length(sig);\n[amp, idx] = max(Y);\nfprintf(\"bin=%d amp=%.1f\\n\", idx, amp)",
    "expectedResult": "bin=3 amp=1.0",
    "explanation": "Analyze periodic and multi-tone discrete signals by computing normalized DFT bins (`fft`), identifying dominant peak bin index cleanly via `[amp, idx] = max(P)`, and comparing DC vs harmonic energy without spectral loops. Built cleanly with FFT DSP, Windowing, TiledLayout Plotting.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in MATLAB.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "MATLAB"
  },
  {
    "id": "mat-proj-3",
    "title": "Design-Matrix Regression & Unit Verification Suite",
    "difficulty": "Advanced",
    "overview": "Implement OLSQR regression via `X \\ y` with `arguments` validation and a `matlab.unittest.TestCase` tolerance suite.",
    "objectives": [
      "End-to-end engineering workflow uniting design matrices, backslash QR solve, and automated unit checks.",
      "Validate output deterministically against MATLAB engineering invariants."
    ],
    "requiredConcepts": [
      "QR Linear Algebra",
      "Arguments Blocks",
      "Unit Testing"
    ],
    "steps": [
      "Validate predictor column inputs via `arguments`.",
      "Fit parameters without forming `X'*X`.",
      "Assert residuals with `verifyEqual(..., \"AbsTol\", 1e-9)`."
    ],
    "sourceCode": "x = [1; 2; 3; 4];\ny = [3; 5; 7; 9];\nX = [ones(size(x)), x];\nw = X \\ y;\nrmse = sqrt(mean((X * w - y).^2));\nfprintf(\"b=%.1f m=%.1f ok=%d\\n\", w(1), w(2), rmse < 1e-9)",
    "expectedResult": "b=1.0 m=2.0 ok=1",
    "explanation": "Build a complete data-fitting & validation pipeline: construct design matrix `X = [ones(N,1), t]`, fit least-squares weights `w = X \\ y`, compute RMSE residual cleanly (`sqrt(mean((X*w - y).^2))`), and verify with numerical tolerances. Built cleanly with QR Linear Algebra, Arguments Blocks, Unit Testing.",
    "extensions": [
      "Extend automated checks covering boundary/degenerate inputs in MATLAB.",
      "Profile allocation & performance scaling on larger production datasets."
    ],
    "languageLabel": "MATLAB"
  }
]
};
