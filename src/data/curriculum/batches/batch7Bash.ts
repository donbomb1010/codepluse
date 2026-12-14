import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules: CurriculumModule[] = buildRichCourseModules('Bash', 'simulated', [
  {
    id: 'bash-m1-foundations',
    title: 'Module 1: Beginner Foundations',
    description: 'Shebangs, permissions, strict execution modes, variables, and quoting discipline in Bash.',
    topics: [
      {
        id: 'bash-hello',
        title: 'Shebangs, Permissions & Scripts',
        chapterTitle: 'Bash Architecture & Invocation',
        difficulty: 'Beginner',
        estimatedMinutes: 12,
        subtopics: ['Portable env shebang', 'chmod +x execute bits', 'LF line endings', 'Scalar assignment rules'],
        shortSummary: 'Execute shell scripts directly as standalone commands using portable env shebangs and proper Unix line endings.',
        whyImportant: 'Direct kernel execution lets scripts run like native CLI utilities without prefixing bash on every call.',
        realWorldUse: 'Container entrypoints, CI build wrappers, and server maintenance commands rely on portable shebangs.',
        explanation: [
          'The first two bytes (#!) form a shebang informing the Linux kernel which interpreter executes the script file.',
          'Using #!/usr/bin/env bash resolves whichever bash binary sits first on PATH across Linux, macOS, and CI containers.'
        ],
        howItWorks: 'Grant execute permissions via chmod +x, ensure Unix LF endings, and assign variables with zero spaces around =.',
        syntax: '#!/usr/bin/env bash\nchmod +x ./script.sh\n./script.sh',
        keyRules: [
          'Place the shebang on line 1 column 1 with Unix LF line endings.',
          'Never insert spaces around = during Bash variable assignment.',
          'Grant execute permissions with chmod +x before invoking ./script.sh.'
        ],
        commonMistakes: [
          'Writing APP_ENV = "staging" with spaces causes Bash to execute APP_ENV as a command.',
          'Saving Windows CRLF line endings triggers bad interpreter kernel errors on Linux.'
        ],
        terminology: [
          { term: 'Shebang', definition: 'Line-1 #! directive specifying the interpreter binary path for kernel execution.' },
          { term: 'Execute Bit (+x)', definition: 'POSIX filesystem permission enabling direct ./script.sh invocation.' }
        ],
        code: `#!/usr/bin/env bash
APP_ENV="staging"
echo "Booting $APP_ENV service on $(uname -s)"`,
        expectedOutput: 'Booting staging service on Linux',
        lineByLine: [
          { line: '#!/usr/bin/env bash', explanation: 'Resolves bash dynamically from PATH.' },
          { line: 'APP_ENV="staging"', explanation: 'Assigns scalar variable without spaces around equals.' },
          { line: 'echo "Booting $APP_ENV service on $(uname -s)"', explanation: 'Expands variable and command substitution safely inside double quotes.' }
        ],
        exercise: {
          title: 'Portable Script Output',
          question: 'Assign SERVICE="api-gw" without spaces around = and print "Service api-gw ready".',
          requirements: ['Keep #!/usr/bin/env bash', 'Assign SERVICE="api-gw"', 'Echo exact greeting'],
          starterCode: '#!/usr/bin/env bash\nSERVICE=\necho "Service $SERVICE ready"',
          hint: 'Assign SERVICE="api-gw" with no spaces around =.',
          testCases: [{ input: '', expectedOutput: 'Service api-gw ready' }],
          solutionCode: `#!/usr/bin/env bash
SERVICE="api-gw"
echo "Service $SERVICE ready"`,
          solutionExplanation: 'No-space assignment binds api-gw to SERVICE and prints cleanly inside double quotes.'
        },
        mcqs: [
          { q: 'Why is #!/usr/bin/env bash often preferred over #!/bin/bash?', opts: ['Disables quoting', 'Resolves bash via PATH across different OS installations', 'Compiles ELF machine code', 'Grants sudo automatically'], ans: 1, exp: 'macOS and BSD systems install newer bash outside /bin/bash.' },
          { q: 'What happens when a script is saved with Windows CRLF endings on Linux?', opts: ['Runs silently', 'Kernel sees bash\\r and throws bad interpreter', 'Skips comments only', 'Sets exit code 255'], ans: 1, exp: 'The kernel treats carriage return as part of the binary name.' },
          { q: 'Which command marks deploy.sh executable by the file owner?', opts: ['chown +x deploy.sh', 'chmod u+x deploy.sh', 'umask +x deploy.sh', 'exec deploy.sh'], ans: 1, exp: 'chmod u+x sets the owner execute bit.' },
          { q: 'Which statement validly assigns port 8080 in Bash?', opts: ['PORT = 8080', 'let PORT = 8080', 'PORT=8080', '$PORT=8080'], ans: 2, exp: 'Bash forbids whitespace around = during scalar assignment.' },
          { q: 'How do you check which bash executable resolves on PATH?', opts: ['command -v bash', 'ls -l env', 'printenv SHELL', 'chmod -v bash'], ans: 0, exp: 'command -v prints the resolved executable path cleanly.' }
        ],
        relatedTopicIds: ['bash-strict-prod', 'bash-quoting-test']
      },
      {
        id: 'bash-strict-prod',
        title: 'Strict Mode & Safe Traps',
        chapterTitle: 'Fail-Fast Bash Execution',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['set -euo pipefail', 'IFS hardening', 'EXIT cleanup traps', 'Safe unset defaults'],
        shortSummary: 'Stop broken scripts before cascading failures occur using set -euo pipefail and guaranteed cleanup traps.',
        whyImportant: 'Default Bash ignores intermediate pipeline errors and expands typos into empty strings inside destructive commands.',
        realWorldUse: 'Production backup runners, Terraform CI steps, and database migration wrappers.',
        explanation: [
          'Combining -e (errexit), -u (nounset), and -o pipefail aborts execution immediately on failing commands or typoed variables.',
          'Registering a trap cleanup EXIT deletes temporary files reliably on both success and error termination.'
        ],
        howItWorks: 'Place set -euo pipefail near line 2 and bind cleanup hooks with trap cleanup EXIT.',
        syntax: 'set -euo pipefail\ntrap cleanup EXIT',
        keyRules: [
          'set -e aborts on non-zero exit outside if/||/&& expressions.',
          'set -u raises errors when expanding uninitialized variables.',
          'set -o pipefail propagates failures anywhere along a pipe chain.'
        ],
        commonMistakes: [
          'Using ((count++)) starting from 0 triggers set -e because post-increment returns 0 (exit status 1). Use count=$((count + 1)).',
          'Forgetting quotes around "$WORK_DIR" in cleanup traps risks splitting filenames with spaces.'
        ],
        terminology: [
          { term: 'pipefail', definition: 'Option ensuring a pipeline returns the rightmost non-zero exit code instead of masking upstream crashes.' },
          { term: 'EXIT Trap', definition: 'Shell hook invoked automatically whenever the script terminates cleanly or via error.' }
        ],
        code: `#!/usr/bin/env bash
set -euo pipefail
WORK_DIR=$(mktemp -d)
cleanup() { rm -rf "$WORK_DIR"; }
trap cleanup EXIT
echo "Temp sandbox ready: $WORK_DIR"`,
        expectedOutput: 'Temp sandbox ready: /tmp/tmp.a8F9k2',
        lineByLine: [
          { line: 'set -euo pipefail', explanation: 'Turns on errexit, nounset, and pipefail guards.' },
          { line: 'WORK_DIR=$(mktemp -d)', explanation: 'Creates isolated temporary workspace directory.' },
          { line: 'trap cleanup EXIT', explanation: 'Schedules cleanup even if intermediate commands abort.' }
        ],
        exercise: {
          title: 'Enable Strict Mode Guard',
          question: 'Enable strict mode with set -euo pipefail, set GREETING="hello", and print "Strict OK: hello".',
          requirements: ['Enable set -euo pipefail', 'Assign GREETING="hello"', 'Print formatted line'],
          starterCode: '#!/usr/bin/env bash\nGREETING=\necho "Strict OK: $GREETING"',
          hint: 'Add set -euo pipefail on line 2 and set GREETING="hello".',
          testCases: [{ input: '', expectedOutput: 'Strict OK: hello' }],
          solutionCode: `#!/usr/bin/env bash
set -euo pipefail
GREETING="hello"
echo "Strict OK: $GREETING"`,
          solutionExplanation: 'Enforces fail-fast execution while cleanly expanding initialized variables.'
        },
        mcqs: [
          { q: 'What does set -u enforce?', opts: ['Forces UTC timezone', 'Fails immediately when referencing an unset variable', 'Exports all symbols', 'Disables subshells'], ans: 1, exp: 'nounset blocks silent empty-string expansion on variable typos.' },
          { q: 'Without pipefail, what exit code does false | true return?', opts: ['1', '0', '2', '127'], ans: 1, exp: 'Standard pipelines return only the final right-hand command status.' },
          { q: 'When does trap cleanup EXIT execute?', opts: ['Only on exit 0', 'Only on SIGKILL', 'Whenever the shell exits normally or via error', 'Never inside functions'], ans: 2, exp: 'EXIT fires on both clean completion and non-zero exits.' },
          { q: 'How do you safely supply a fallback under set -u?', opts: ['${VAR:-default}', '$VAR || default', 'unset VAR', 'echo $VAR?'], ans: 0, exp: 'Parameter fallback syntax avoids nounset failure.' },
          { q: 'Which increment expression exits 1 under set -e when x=0?', opts: ['x=$((x + 1))', '((x++))', 'let x=x+1', 'printf %d $((x+1))'], ans: 1, exp: 'Post-increment yields 0, causing ((0)) to return exit status 1.' }
        ],
        relatedTopicIds: ['bash-exit-errors', 'bash-signals-locks']
      },
      {
        id: 'bash-quoting-test',
        title: 'Quoting, Word Splitting & Globbing',
        chapterTitle: 'Quotes, Test Brackets & Spaces',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Double vs single quotes', '[[ ... ]] vs [ ... ]', 'IFS word splitting', 'Whitespace filename safety'],
        shortSummary: 'Prevent word splitting and wildcard expansion bugs using double quotes and Bash [[ ... ]] conditionals.',
        whyImportant: 'Unquoted filenames with spaces split into multiple arguments and break conditionals or file operations.',
        realWorldUse: 'Handling user upload filenames, Windows/macOS project paths with spaces, and safe string checks.',
        explanation: [
          'Double quotes ("$var") suppress word splitting and pathname globbing while still permitting variable and command expansion.',
          'Single quotes suppress all expansions literally, and Bash [[ ... ]] avoids splitting empty or space-filled operands.'
        ],
        howItWorks: 'Quote every variable expansion in commands and prefer [[ ... ]] over legacy single brackets.',
        syntax: '[[ -n "$file" && -f "$file" ]]',
        keyRules: [
          'Double-quote "$var" in every command invocation and echo statement.',
          'Prefer [[ ... ]] in Bash scripts for safe string, glob, and regex checks.',
          'Wrap literal text containing $ or * in single quotes.'
        ],
        commonMistakes: [
          'Writing [ -n $VAR ] crashes or evaluates wrong when $VAR is empty.',
          'Leaving filenames unquoted inside rm "$file" splits spaces into multiple delete paths.'
        ],
        terminology: [
          { term: 'Word Splitting', definition: 'Shell phase breaking unquoted expansions along IFS whitespace boundaries.' },
          { term: 'Globbing', definition: 'Expanding wildcard symbols such as * and ? into matching filesystem entries.' }
        ],
        code: `#!/usr/bin/env bash
FILE_NAME="report 2026.csv"
LITERAL='$FILE_NAME stays raw'
echo "Double: $FILE_NAME | Single: $LITERAL"
if [[ -n "$FILE_NAME" ]]; then echo "Safe check passed"; fi`,
        expectedOutput: `Double: report 2026.csv | Single: $FILE_NAME stays raw
Safe check passed`,
        lineByLine: [
          { line: 'FILE_NAME="report 2026.csv"', explanation: 'Stores filename containing spaces safely.' },
          { line: 'LITERAL=\'$FILE_NAME stays raw\'', explanation: 'Single quotes inhibit variable expansion.' },
          { line: 'if [[ -n "$FILE_NAME" ]]', explanation: 'Checks non-empty string cleanly.' }
        ],
        exercise: {
          title: 'Quoted Filename Check',
          question: 'Test TARGET="prod config.yaml" with [[ -n "$TARGET" ]] and print "Loaded: prod config.yaml".',
          requirements: ['Keep [[ -n "$TARGET" ]]', 'Quote "$TARGET" in echo'],
          starterCode: '#!/usr/bin/env bash\nTARGET="prod config.yaml"\nif [[ -n "$TARGET" ]]; then\n  echo ""\nfi',
          hint: 'Use echo "Loaded: $TARGET" inside the block.',
          testCases: [{ input: '', expectedOutput: 'Loaded: prod config.yaml' }],
          solutionCode: `#!/usr/bin/env bash
TARGET="prod config.yaml"
if [[ -n "$TARGET" ]]; then
  echo "Loaded: $TARGET"
fi`,
          solutionExplanation: 'Double quotes keep spaces intact while expanding $TARGET.'
        },
        mcqs: [
          { q: "What does echo '$USER' print?", opts: ['Current username', 'Literal $USER', 'Syntax error', 'Empty string'], ans: 1, exp: 'Single quotes block all parameter expansions.' },
          { q: 'Why is [[ -n "$x" ]] safer than [ -n $x ]?', opts: ['Skips disk I/O', 'Avoids word splitting and syntax failure on empty variables', 'Handles integers only', 'Disables subshells'], ans: 1, exp: 'Empty unquoted [ -n ] evaluates misleadingly true.' },
          { q: 'Which flag checks whether a path is a regular file?', opts: ['-d', '-f', '-z', '-x'], ans: 1, exp: '-f tests regular files; -d checks directories.' },
          { q: 'What does IFS configure in unquoted variable expansions?', opts: ['CPU limits', 'Internal Field Separator characters for splitting words', 'umask mask', 'Shell prompt'], ans: 1, exp: 'Default IFS splits on space, tab, and newline.' },
          { q: 'Which operator inside [[ ... ]] performs extended regex matching?', opts: ['==', '=~', '-eq', '*='], ans: 1, exp: '[[ "$s" =~ pattern ]] evaluates regular expressions.' }
        ],
        relatedTopicIds: ['bash-vars-env', 'bash-conditionals-case']
      },
      {
        id: 'bash-vars-env',
        title: 'Variables, Export & Environment Scope',
        chapterTitle: 'Shell vs Exported Environment',
        difficulty: 'Beginner',
        estimatedMinutes: 12,
        subtopics: ['export inheritance', 'readonly constants', 'Inline VAR=val cmd', 'source vs child execution'],
        shortSummary: 'Control whether configuration stays local to your script, immutable via readonly, or inherited by child processes.',
        whyImportant: 'Understanding process environment boundaries prevents accidentally leaking secrets or losing variables across subshells.',
        realWorldUse: 'Injecting per-command credentials while loading shared .env config via source.',
        explanation: [
          'Unexported variables stay invisible to spawned child commands; export writes values into child process environments.',
          'Because child processes run in forked address spaces, a child script can never mutate parent shell variables unless loaded via source.'
        ],
        howItWorks: 'Mark constants readonly, export runtime configuration selectively, and prefer inline KEY=VAL cmd for single-command scope.',
        syntax: 'readonly API_VERSION="v2"\nexport LOG_LEVEL="info"',
        keyRules: [
          'Unexported variables remain local to the current shell process.',
          'Inline prefixing KEY=VAL cmd exports KEY strictly for that single command.',
          'Use readonly for immutable runtime constants.'
        ],
        commonMistakes: [
          'Running ./env.sh expecting variables to survive in the caller shell; use source ./env.sh instead.',
          'Exporting sensitive tokens globally rather than scoping them per command.'
        ],
        terminology: [
          { term: 'Environment Variable', definition: 'Variable marked via export so forked child processes receive a copy.' },
          { term: 'source (.)', definition: 'Builtin executing commands inside the current shell process rather than a subshell.' }
        ],
        code: `#!/usr/bin/env bash
readonly API_VER="v2"
export LOG_LEVEL="warn"
bash -c 'echo "Child LOG_LEVEL=$LOG_LEVEL | API_VER=\${API_VER:-unset}"'`,
        expectedOutput: 'Child LOG_LEVEL=warn | API_VER=unset',
        lineByLine: [
          { line: 'readonly API_VER="v2"', explanation: 'Locks unexported immutable shell constant.' },
          { line: 'export LOG_LEVEL="warn"', explanation: 'Promotes variable to child process environment.' },
          { line: 'bash -c ...', explanation: 'Spawns child bash demonstrating exported vs unexported inheritance.' }
        ],
        exercise: {
          title: 'Scope Constants & Exports',
          question: 'Set readonly APP_PORT="9090" and export REGION="ap-south-1", then echo "9090 in ap-south-1".',
          requirements: ['Use readonly APP_PORT', 'Use export REGION', 'Echo formatted output'],
          starterCode: '#!/usr/bin/env bash\nreadonly APP_PORT=\nexport REGION=\necho "$APP_PORT in $REGION"',
          hint: 'Assign "9090" and "ap-south-1".',
          testCases: [{ input: '', expectedOutput: '9090 in ap-south-1' }],
          solutionCode: `#!/usr/bin/env bash
readonly APP_PORT="9090"
export REGION="ap-south-1"
echo "$APP_PORT in $REGION"`,
          solutionExplanation: 'Combines immutable constant declaration with environment export.'
        },
        mcqs: [
          { q: 'Which keyword exposes a shell variable to child subprocesses?', opts: ['local', 'export', 'readonly', 'declare -i'], ans: 1, exp: 'export adds the variable to child environment tables.' },
          { q: 'Can ./child.sh directly alter a variable in the parent shell?', opts: ['Yes via export -r', 'No, child processes run in isolated environments', 'Yes inside double quotes', 'Only with chmod 777'], ans: 1, exp: 'Unix processes isolate memory across fork/exec.' },
          { q: 'What happens if you assign a new value to a readonly variable?', opts: ['Silently ignored', 'Bash emits an error and fails assignment', 'Unexports symbol', 'Converts to array'], ans: 1, exp: 'Readonly bindings enforce immutability.' },
          { q: 'What is the scope of TZ=UTC date?', opts: ['Entire terminal session', 'Strictly that single date command invocation', 'Fails without export', 'Runs two commands'], ans: 1, exp: 'Inline assignments apply only to the following simple command.' },
          { q: 'How do you apply environment definitions to the active current shell?', opts: ['bash config.env', 'source config.env', 'chmod +x config.env', 'fork config.env'], ans: 1, exp: 'source executes directly inside the current shell.' }
        ],
        relatedTopicIds: ['bash-hello', 'bash-functions-local']
      },
      {
        id: 'bash-redirection-pipes',
        title: 'Streams, Redirection & Heredoc',
        chapterTitle: 'stdin, stdout, stderr & Here-Documents',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['FD 0/1/2 streams', 'stdout vs stderr separation', '> file 2>&1 order', 'Quoted heredocs'],
        shortSummary: 'Route standard output, standard error, and literal multi-line heredoc configs cleanly across commands and logs.',
        whyImportant: 'Separating diagnostic warnings onto stderr keeps structured JSON or CSV pipelines uncorrupted.',
        realWorldUse: 'Writing generated server config blocks and capturing both stdout and stderr in CI log files.',
        explanation: [
          'Every Unix process receives file descriptors 0 (stdin), 1 (stdout), and 2 (stderr).',
          'Because redirections evaluate left to right, cmd > file 2>&1 routes both stdout and stderr into file.'
        ],
        howItWorks: 'Direct warnings to >&2 and wrap literal multi-line templates inside single-quoted <<\'EOF\' heredocs.',
        syntax: "cmd > out.log 2>&1\ncat <<'EOF' > config.ini\nkey=value\nEOF",
        keyRules: [
          'Emit diagnostics on >&2 so stdout stays clean for downstream pipes.',
          'Single-quote <<\'EOF\' when literal $ variables must not expand.',
          'Always place > file BEFORE 2>&1.'
        ],
        commonMistakes: [
          'Writing cmd 2>&1 > log sends stderr to the screen instead of log because 2>&1 evaluates before > log.',
          'Unquoted <<EOF accidentally expands remote server variables locally when generating SSH scripts.'
        ],
        terminology: [
          { term: 'stderr (FD 2)', definition: 'Dedicated output descriptor reserved for errors, warnings, and progress messages.' },
          { term: 'Heredoc', definition: 'Inline multi-line input block terminated by a delimiter token such as EOF.' }
        ],
        code: `#!/usr/bin/env bash
echo "info: task started"
echo "warn: cache cold" >&2
cat <<'EOF'
mode=production
workers=4
EOF`,
        expectedOutput: `info: task started
warn: cache cold
mode=production
workers=4`,
        lineByLine: [
          { line: 'echo "info: task started"', explanation: 'Writes regular output to FD 1 (stdout).' },
          { line: 'echo "warn: cache cold" >&2', explanation: 'Routes warning text explicitly to FD 2 (stderr).' },
          { line: "cat <<'EOF'", explanation: 'Begins literal unexpanded multi-line input stream.' }
        ],
        exercise: {
          title: 'Quoted Heredoc Output',
          question: 'Print "ready" to stdout followed by "debug=true" from a quoted EOF heredoc.',
          requirements: ['Keep echo "ready"', 'Emit debug=true inside heredoc'],
          starterCode: "#!/usr/bin/env bash\necho \"ready\"\ncat <<'EOF'\n\nEOF",
          hint: 'Place debug=true between the heredoc lines.',
          testCases: [{ input: '', expectedOutput: 'ready\ndebug=true' }],
          solutionCode: `#!/usr/bin/env bash
echo "ready"
cat <<'EOF'
debug=true
EOF`,
          solutionExplanation: 'Combines standard output with literal heredoc streaming.'
        },
        mcqs: [
          { q: 'Which file descriptor corresponds to standard error (stderr)?', opts: ['0', '1', '2', '3'], ans: 2, exp: '0=stdin, 1=stdout, 2=stderr.' },
          { q: 'What does command > out.txt 2>&1 accomplish?', opts: ['Splits streams', 'Routes both stdout and stderr to out.txt', 'Reads out.txt as stdin', 'Appends stdout only'], ans: 1, exp: '> opens out.txt on FD 1, then 2>&1 duplicates FD 1 onto FD 2.' },
          { q: "How does <<'EOF' differ from <<EOF?", opts: ['Inhibits variable and command substitution inside the body', 'Appends to files', 'Triggers syntax error on blank lines', 'No difference'], ans: 0, exp: 'Quoting the heredoc marker keeps content verbatim.' },
          { q: 'Where should script diagnostic messages go?', opts: ['>&1', '>&2', '/dev/zero', 'stdin'], ans: 1, exp: 'Writing diagnostics to stderr avoids breaking piped stdout data.' },
          { q: 'Which operator appends stdout rather than overwriting existing contents?', opts: ['>', '>>', '<', '<<<'], ans: 1, exp: '>> appends while > truncates.' }
        ],
        relatedTopicIds: ['bash-quoting-test', 'bash-subshells-xargs']
      }
    ]
  },
  {
    id: 'bash-m2-core',
    title: 'Module 2: Core Control Flow & Parameter Expansion',
    description: 'Conditionals, loops, indexed arrays, parameter expansion, and modular Bash functions.',
    topics: [
      {
        id: 'bash-conditionals-case',
        title: 'Conditionals, Case & Regex Matching',
        chapterTitle: 'Branching & Pattern Matching',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['(( )) arithmetic comparison', '[[ =~ ]] regex matching', 'BASH_REMATCH captures', 'String vs integer operators'],
        shortSummary: 'Compare integers safely inside (( )) and validate string formats cleanly using [[ =~ ]] regular expressions.',
        whyImportant: 'Using string operators on numbers causes lexicographical bugs where "10" evaluates less than "2".',
        realWorldUse: 'Validating environment flags, HTTP response ranges, and host naming conventions.',
        explanation: [
          'Bash uses (( a >= b )) or -gt/-lt for arithmetic checks, reserving == and != for string equality inside [[ ... ]].',
          'Extended regex matching via [[ "$str" =~ regex ]] saves capture groups into the BASH_REMATCH array.'
        ],
        howItWorks: 'Keep regex patterns unquoted on the right side of =~ so anchors and quantifiers are interpreted instead of treated literally.',
        syntax: 'if [[ "$env" == "prod" && "$count" -ge 3 ]]; then\n  echo "ok"\nfi',
        keyRules: [
          'Use (( )) or -eq/-lt/-gt for integers; never < or > inside single brackets.',
          'Keep regex patterns unquoted on the right side of =~.',
          'Read capture groups from BASH_REMATCH[1].'
        ],
        commonMistakes: [
          'Writing [[ "10" < "2" ]] compares alphabetically rather than numerically.',
          'Quoting the regex right of =~ disables ^ and $ anchors.'
        ],
        terminology: [
          { term: 'BASH_REMATCH', definition: 'Built-in array populated after a successful [[ =~ ]] regex check.' },
          { term: 'Arithmetic Evaluation (( ))', definition: 'C-style numeric expression block evaluating integer conditions cleanly.' }
        ],
        code: `#!/usr/bin/env bash
CODE=200
HOST="api-prod-01"
if (( CODE >= 200 && CODE < 300 )) && [[ "$HOST" =~ ^api-prod-[0-9]+$ ]]; then
  echo "Healthy node: $HOST"
fi`,
        expectedOutput: 'Healthy node: api-prod-01',
        lineByLine: [
          { line: '(( CODE >= 200 && CODE < 300 ))', explanation: 'Checks HTTP 2xx range numerically.' },
          { line: '[[ "$HOST" =~ ^api-prod-[0-9]+$ ]]', explanation: 'Matches strict hostname regex.' },
          { line: 'echo "Healthy node: $HOST"', explanation: 'Outputs verified hostname.' }
        ],
        exercise: {
          title: 'Validate Threshold & Hostname',
          question: 'Print "Node verified" when RETRIES >= 3 numerically and HOST matches ^web-[0-9]+$.',
          requirements: ['Use (( RETRIES >= 3 ))', 'Match regex ^web-[0-9]+$', 'Echo Node verified'],
          starterCode: '#!/usr/bin/env bash\nRETRIES=3\nHOST="web-01"\nif (( RETRIES >= 3 )) && [[ "$HOST" =~ ^web-[0-9]+$ ]]; then\n  echo ""\nfi',
          hint: 'Insert Node verified inside the echo quotes.',
          testCases: [{ input: '', expectedOutput: 'Node verified' }],
          solutionCode: `#!/usr/bin/env bash
RETRIES=3
HOST="web-01"
if (( RETRIES >= 3 )) && [[ "$HOST" =~ ^web-[0-9]+$ ]]; then
  echo "Node verified"
fi`,
          solutionExplanation: 'Combines arithmetic verification with regex hostname validation.'
        },
        mcqs: [
          { q: 'Why does [[ "10" < "2" ]] evaluate true in Bash?', opts: ['Numeric rounding', '< compares lexicographically inside [[ ]]', 'Quotes negate integers', 'Bash uses octal'], ans: 1, exp: '"1" precedes "2" alphabetically; use (( 10 < 2 )).' },
          { q: 'Which variable captures regex parentheses matches after [[ =~ ]]?', opts: ['$MATCHES', '${BASH_REMATCH[@]}', '$REGEX_OUT', '$GROUPS'], ans: 1, exp: 'BASH_REMATCH[1] holds the first captured substring.' },
          { q: 'Which flag checks whether a file exists and is non-empty?', opts: ['-e', '-z', '-s', '-w'], ans: 2, exp: '-s checks existence and byte size > 0.' },
          { q: 'What happens if you quote the right operand of =~ like [[ $s =~ "^v1" ]]?', opts: ['Compiles faster', 'Anchors become literal characters instead of regex', 'Syntax error', 'Enables multiline'], ans: 1, exp: 'Quoting disables regex metacharacters in Bash.' },
          { q: 'Which syntax cleanly evaluates C-style integer comparisons?', opts: ['(( a > b ))', '[ a -gt b ]', '[[ a == b ]]', 'test a > b'], ans: 0, exp: '(( ... )) handles arithmetic cleanly.' }
        ],
        relatedTopicIds: ['bash-quoting-test', 'bash-loops-arrays']
      },
      {
        id: 'bash-loops-arrays',
        title: 'Loops, Arrays & Associative Maps',
        chapterTitle: 'Iteration & Collection Structures',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Indexed arrays', 'declare -A maps', '"${arr[@]}" preservation', 'while IFS= read -r'],
        shortSummary: 'Store and iterate lists or key-value maps cleanly while keeping whitespace inside elements intact.',
        whyImportant: 'Space-separated strings break on file paths containing spaces; proper arrays handle arbitrary elements cleanly.',
        realWorldUse: 'Building CLI option arrays dynamically and mapping service identifiers to port numbers.',
        explanation: [
          'Indexed arrays hold ordered items expanded cleanly via "${arr[@]}", while Bash 4+ declare -A creates string-keyed associative maps.',
          'Pairing while IFS= read -r line reads streams safely without stripping leading spaces or mangling backslashes.'
        ],
        howItWorks: 'Always quote "${arr[@]}" on expansion and retrieve map keys with "${!map[@]}".',
        syntax: 'SERVERS=("web 1" "web 2")\nfor s in "${SERVERS[@]}"; do echo "$s"; done',
        keyRules: [
          'Always expand indexed arrays using "${arr[@]}".',
          'Use "${!map[@]}" to enumerate associative array keys.',
          'Use while IFS= read -r line rather than for line in $(cat file).'
        ],
        commonMistakes: [
          'Looping with for f in $(ls *.txt) splits filenames on whitespace.',
          'Forgetting -r in read interprets backslashes as line continuations.'
        ],
        terminology: [
          { term: 'Associative Array', definition: 'String-keyed dictionary declared with declare -A in Bash 4+.' },
          { term: '"${arr[@]}"', definition: 'Safe expansion emitting each array element as a distinct quoted argument.' }
        ],
        code: `#!/usr/bin/env bash
declare -A PORTS=([api]=8080 [metrics]=9090)
for svc in api metrics; do
  echo "$svc:\${PORTS[$svc]}"
done`,
        expectedOutput: `api:8080
metrics:9090`,
        lineByLine: [
          { line: 'declare -A PORTS=([api]=8080 [metrics]=9090)', explanation: 'Initializes string-keyed associative map.' },
          { line: 'for svc in api metrics', explanation: 'Iterates deterministically across keys.' },
          { line: 'echo "$svc:${PORTS[$svc]}"', explanation: 'Looks up port cleanly by service key.' }
        ],
        exercise: {
          title: 'Quoted Array Iteration',
          question: 'Loop over TAGS=("v1.0" "v1.1") safely using "${TAGS[@]}" and echo each prefixed with "tag=".',
          requirements: ['Expand "${TAGS[@]}" in for loop', 'Echo tag=$t'],
          starterCode: '#!/usr/bin/env bash\nTAGS=("v1.0" "v1.1")\nfor t in ; do\n  echo "tag=$t"\ndone',
          hint: 'Insert "${TAGS[@]}" after in.',
          testCases: [{ input: '', expectedOutput: 'tag=v1.0\ntag=v1.1' }],
          solutionCode: `#!/usr/bin/env bash
TAGS=("v1.0" "v1.1")
for t in "\${TAGS[@]}"; do
  echo "tag=$t"
done`,
          solutionExplanation: 'Preserves individual array slots safely across loop iterations.'
        },
        mcqs: [
          { q: 'How do you expand array elements while preserving inner spaces?', opts: ['"$ITEMS"', '"${ITEMS[*]}"', '"${ITEMS[@]}"', '${ITEMS[@]}'], ans: 2, exp: '"${ITEMS[@]}" emits each slot individually quoted.' },
          { q: 'Which flag creates an associative dictionary in declare?', opts: ['declare -a', 'declare -A', 'local -k', 'export -M'], ans: 1, exp: '-A declares associative maps; -a declares indexed arrays.' },
          { q: 'How do you read the total element count of array arr?', opts: ['${#arr[@]}', '${arr.length}', '$(len arr)', '${!arr[@]}'], ans: 0, exp: '${#arr[@]} evaluates length.' },
          { q: 'Why include -r in while IFS= read -r line?', opts: ['Reads backwards', 'Treats backslashes literally instead of escaping characters', 'Retries EOF', 'Uppercases text'], ans: 1, exp: '-r disables backslash escape stripping.' },
          { q: 'What breaks on for f in $(cat list.txt) when a filename has a space?', opts: ['Runs once cleanly', 'Word splitting breaks it into two iterations', 'Syntax error', 'Auto-quotes'], ans: 1, exp: 'Use while IFS= read -r or mapfile instead.' }
        ],
        relatedTopicIds: ['bash-quoting-test', 'bash-param-exp']
      },
      {
        id: 'bash-param-exp',
        title: 'Parameter Expansion & Manipulation',
        chapterTitle: 'Built-In String Transforms Without Subprocesses',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['${VAR:-default} fallbacks', 'Prefix ## stripping', 'Suffix % stripping', '${VAR:?} assertions'],
        shortSummary: 'Slice paths, swap patterns, and enforce defaults directly inside Bash without forking sed or basename.',
        whyImportant: 'Pure parameter expansions execute in-process at microseconds rather than spawning external binaries in loops.',
        realWorldUse: 'Deriving archive stems, enforcing required secrets, and injecting environment fallbacks.',
        explanation: [
          '# removes matching prefixes from the left while % removes matching suffixes from the right (double ## or %% is greedy).',
          ':- supplies defaults for unset/empty vars and :? aborts immediately with a custom error message.'
        ],
        howItWorks: 'Chain ${VAR##*/} to strip directory paths and ${BASE%.tar.gz} to trim extensions natively.',
        syntax: '${VAR:-default}\n${FILE%.tar.gz}\n${PATH_STR##*/}\n${TEXT//old/new}',
        keyRules: [
          '# strips left prefix; % strips right suffix.',
          'Double ## or %% matches longest possible segment.',
          'Include colon (:-) so empty strings trigger default fallback.'
        ],
        commonMistakes: [
          'Spawning $(basename "$f") inside 10,000-file loops instead of "${f##*/}".',
          'Omitting colon in ${VAR-def} fails to fall back when VAR="".'
        ],
        terminology: [
          { term: 'Parameter Expansion', definition: 'Native ${...} syntax transforming variable values without spawning subprocesses.' },
          { term: 'Greedy Match (## / %%)', definition: 'Modifier stripping the longest matching glob pattern instead of shortest.' }
        ],
        code: `#!/usr/bin/env bash
ARCHIVE="/var/backups/db-prod.tar.gz"
BASE="\${ARCHIVE##*/}"
STEM="\${BASE%.tar.gz}"
MODE="\${DEPLOY_MODE:-dry-run}"
echo "stem=$STEM mode=$MODE"`,
        expectedOutput: 'stem=db-prod mode=dry-run',
        lineByLine: [
          { line: 'BASE="${ARCHIVE##*/}"', explanation: 'Strips folder path up to last slash.' },
          { line: 'STEM="${BASE%.tar.gz}"', explanation: 'Strips .tar.gz extension cleanly.' },
          { line: 'MODE="${DEPLOY_MODE:-dry-run}"', explanation: 'Falls back to dry-run if DEPLOY_MODE is unset.' }
        ],
        exercise: {
          title: 'Extract Filename Stem',
          question: 'Strip .zip suffix from NAME="${SRC##*/}" into STEM so echo outputs "Artifact: build".',
          requirements: ['Use ${NAME%.zip}', 'Echo Artifact: build'],
          starterCode: '#!/usr/bin/env bash\nSRC="/opt/app/build.zip"\nNAME="${SRC##*/}"\nSTEM=\necho "Artifact: $STEM"',
          hint: 'Assign STEM="${NAME%.zip}".',
          testCases: [{ input: '', expectedOutput: 'Artifact: build' }],
          solutionCode: `#!/usr/bin/env bash
SRC="/opt/app/build.zip"
NAME="\${SRC##*/}"
STEM="\${NAME%.zip}"
echo "Artifact: $STEM"`,
          solutionExplanation: 'Uses native suffix removal to compute filename stems in zero forks.'
        },
        mcqs: [
          { q: 'What does ${FILE%.log} return when FILE="app.2026.log"?', opts: ['app', 'app.2026', '.log', '2026.log'], ans: 1, exp: '% strips the shortest trailing .log match.' },
          { q: 'Which syntax exits immediately with error "Missing KEY" when KEY is empty or unset?', opts: ['${KEY:-Missing KEY}', '${KEY:=Missing KEY}', '${KEY:?Missing KEY}', '${KEY:+Missing KEY}'], ans: 2, exp: ':? prints the error to stderr and aborts.' },
          { q: 'What does ${STR//a/b} do?', opts: ['Replaces first a', 'Replaces all occurrences of a with b', 'Strips prefix', 'Compares strings'], ans: 1, exp: 'Double // replaces globally.' },
          { q: 'How do you get string length of MSG natively?', opts: ['$(strlen "$MSG")', '${#MSG}', '${MSG:len}', 'len($MSG)'], ans: 1, exp: '${#VAR} computes character length in-process.' },
          { q: 'What does ${PATH_STR##*/} discard?', opts: ['Extension', 'Everything through the final slash', 'Only root slash', 'Whitespace'], ans: 1, exp: '##*/ trims greedy left directory prefixes.' }
        ],
        relatedTopicIds: ['bash-loops-arrays', 'bash-functions-local']
      },
      {
        id: 'bash-functions-local',
        title: 'Functions, Local Scope & Return Codes',
        chapterTitle: 'Reusable Procedures & Scope Isolation',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['local variables', 'return codes 0-255', 'printf stdout data', 'local x=$(cmd) trap'],
        shortSummary: 'Build modular functions using local variables, explicit numeric return status, and safe printf output.',
        whyImportant: 'Without local, helper functions silently overwrite caller variables and break outer loops.',
        realWorldUse: 'Reusable logging functions, input validators, and retry helpers shared across scripts.',
        explanation: [
          'Bash variables inside functions default to global scope unless marked local.',
          'Functions return numeric status 0-255 via return and stream string values via stdout captured with $().'
        ],
        howItWorks: 'Always declare local x before assigning x=$(cmd) when running under set -e so local exit status 0 does not mask cmd failures.',
        syntax: 'log_info() {\n  local msg="$1"\n  printf "[INFO] %s\\n" "$msg"\n}',
        keyRules: [
          'Declare every parameter and helper variable local.',
          'Never write local out=$(cmd) on one line with set -e; split declaration and assignment.',
          'Prefer printf "%s\\n" over echo for arbitrary user values.'
        ],
        commonMistakes: [
          'Expecting return "string" to emit text; return only accepts 0-255 integers.',
          'Sharing un-localized loop variable i across caller and callee functions.'
        ],
        terminology: [
          { term: 'local', definition: 'Keyword confining a variable strictly to the enclosing function call scope.' },
          { term: 'printf', definition: 'Deterministic output command avoiding echo flag parsing quirks.' }
        ],
        code: `#!/usr/bin/env bash
format_tag() {
  local svc="$1"
  local ver="$2"
  printf "%s:%s\n" "$svc" "$ver"
}
TAG=$(format_tag "worker" "v3.2")
echo "Built $TAG"`,
        expectedOutput: 'Built worker:v3.2',
        lineByLine: [
          { line: 'local svc="$1"', explanation: 'Scoping arg 1 locally.' },
          { line: 'printf "%s:%s\\n" "$svc" "$ver"', explanation: 'Emits formatted output to stdout.' },
          { line: 'TAG=$(format_tag "worker" "v3.2")', explanation: 'Captures stdout into caller variable.' }
        ],
        exercise: {
          title: 'Local Greeting Function',
          question: 'Implement greet() with local name="$1" printing "Hello, $name" and call greet "Bash".',
          requirements: ['Use local name="$1"', 'Print Hello, Bash cleanly'],
          starterCode: '#!/usr/bin/env bash\ngreet() {\n  local name="$1"\n  \n}\ngreet "Bash"',
          hint: 'Use printf "Hello, %s\\n" "$name".',
          testCases: [{ input: '', expectedOutput: 'Hello, Bash' }],
          solutionCode: `#!/usr/bin/env bash
greet() {
  local name="$1"
  printf "Hello, %s\n" "$name"
}
greet "Bash"`,
          solutionExplanation: 'Demonstrates isolated local parameters and safe printf emission.'
        },
        mcqs: [
          { q: 'What happens if local x=$(false) executes under set -e?', opts: ['Aborts script', 'local exits 0 and masks false failure', 'Syntax error', 'Sets readonly'], ans: 1, exp: 'Split local x; x=$(false) to preserve command exit status.' },
          { q: 'What numeric range does return accept?', opts: ['Any 64-bit integer', '0 to 255', 'Strings', '-1 to 1'], ans: 1, exp: 'Unix exit codes wrap modulo 256.' },
          { q: 'What does $@ hold inside a Bash function?', opts: ['Script name', 'Positional args passed specifically to that function', 'Last exit status', 'Env count'], ans: 1, exp: 'Functions shadow positional arguments $1..$n.' },
          { q: 'Which command outputs raw arbitrary strings safely without interpreting -e or -n?', opts: ['echo', 'printf "%s\\n"', 'return', 'export'], ans: 1, exp: 'printf avoids echo option collisions.' },
          { q: 'Why localize loop counters inside helpers?', opts: ['Parallel execution', 'Prevents overwriting caller variables sharing the same name', 'Unlocks maps', 'Bypasses nounset'], ans: 1, exp: 'Dynamic scoping mutates caller globals unless localized.' }
        ],
        relatedTopicIds: ['bash-vars-env', 'bash-cli-getopts']
      },
      {
        id: 'bash-cli-getopts',
        title: 'CLI Argument Parsing & getopts',
        chapterTitle: 'Positional Args & Flag Options',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['getopts optstring', 'OPTARG & OPTIND', 'Silent leading colon', 'shift positional args'],
        shortSummary: 'Parse standard short flags regardless of order and shift parsed options out of positional arguments.',
        whyImportant: 'Hardcoding $1 and $2 breaks whenever operators reorder optional flags or pass arguments.',
        realWorldUse: 'Building operational scripts accepting -e <env> -v followed by target deployment manifests.',
        explanation: [
          'getopts iterates flags sequentially, populates OPTARG for options trailing with colons (:), and advances OPTIND.',
          'Calling shift $((OPTIND - 1)) clears processed options so $1 holds the first remaining positional argument.'
        ],
        howItWorks: 'Prefix optstrings with : to handle unknown flags or missing option values cleanly in script code.',
        syntax: 'while getopts ":e:vh" opt; do\n  echo "$opt"\ndone\nshift $((OPTIND - 1))',
        keyRules: [
          'Trailing colon (e:) marks an option requiring an argument.',
          'Leading colon (:e:v) enables silent script-controlled error reporting.',
          'Always reset OPTIND=1 when calling getopts multiple times inside functions.'
        ],
        commonMistakes: [
          'Forgetting shift $((OPTIND - 1)) reads flags instead of positional filenames in $1.',
          'Attempting --long-flag parsing directly with built-in getopts instead of a manual while/shift loop.'
        ],
        terminology: [
          { term: 'OPTARG', definition: 'Variable loaded with the value passed to the active flag.' },
          { term: 'OPTIND', definition: 'Index tracking the next unprocessed positional parameter.' }
        ],
        code: `#!/usr/bin/env bash
set -- -e prod -v deploy.yml
ENV="dev"
VERBOSE=0
while getopts ":e:vh" opt; do
  if [[ "$opt" == "e" ]]; then ENV="$OPTARG"; fi
  if [[ "$opt" == "v" ]]; then VERBOSE=1; fi
done
shift $((OPTIND - 1))
echo "env=$ENV verbose=$VERBOSE target=$1"`,
        expectedOutput: 'env=prod verbose=1 target=deploy.yml',
        lineByLine: [
          { line: 'set -- -e prod -v deploy.yml', explanation: 'Sets simulated CLI argument list.' },
          { line: 'while getopts ":e:vh" opt', explanation: 'Parses -e (with arg), -v, and -h cleanly.' },
          { line: 'shift $((OPTIND - 1))', explanation: 'Moves positional deploy.yml into $1.' }
        ],
        exercise: {
          title: 'Parse Port Flag with getopts',
          question: 'Parse -p 8080 via getopts ":p:" into PORT and echo "Port=8080".',
          requirements: ['Use getopts ":p:"', 'Update PORT="$OPTARG"', 'Print Port=8080'],
          starterCode: '#!/usr/bin/env bash\nset -- -p 8080\nPORT=3000\nwhile getopts ":p:" opt; do\n  if [[ "$opt" == "p" ]]; then PORT="$OPTARG"; fi\ndone\necho ""',
          hint: 'Print "Port=$PORT" after the loop.',
          testCases: [{ input: '', expectedOutput: 'Port=8080' }],
          solutionCode: `#!/usr/bin/env bash
set -- -p 8080
PORT=3000
while getopts ":p:" opt; do
  if [[ "$opt" == "p" ]]; then PORT="$OPTARG"; fi
done
echo "Port=$PORT"`,
          solutionExplanation: 'Extracts flag values cleanly into PORT regardless of CLI ordering.'
        },
        mcqs: [
          { q: 'What does a trailing colon (e.g., "f:") signify in getopts?', opts: ['Optional flag', 'Flag requires a value placed in OPTARG', 'Multiple files', 'Verbose output'], ans: 1, exp: 'Trailing colons declare required flag arguments.' },
          { q: 'What does a leading colon (":f:") enable?', opts: ['Mandatory flags', 'Silent error mode delegating errors to the script', 'Long flags', 'Auto-reset OPTIND'], ans: 1, exp: 'Leading colon lets scripts return custom usage messages on ? or :.' },
          { q: 'Why run shift $((OPTIND - 1)) after getopts finishes?', opts: ['Clears OPTARG', 'Shifts remaining positional arguments cleanly into $1', 'Exports vars', 'Casts ints'], ans: 1, exp: 'Drops parsed flags out of $@.' },
          { q: 'What must be reset if invoking getopts repeatedly in functions?', opts: ['OPTARG=""', 'OPTIND=1', 'BASHPID=0', 'SHIFT=1'], ans: 1, exp: 'Resetting local OPTIND=1 restarts parsing per call.' },
          { q: 'Does built-in Bash getopts parse GNU --long-options natively?', opts: ['Yes', 'No, short single-character flags only', 'Only in zsh', 'Only with set -o long'], ans: 1, exp: 'Use a manual while (($# > 0)) loop for --long-flags.' }
        ],
        relatedTopicIds: ['bash-functions-local', 'bash-cli-design']
      }
    ]
  },
  {
    id: 'bash-m3-intermediate',
    title: 'Module 3: Intermediate Streams, Subshells & Text Processing',
    description: 'Subshell scopes, process substitution, xargs safety, sed/awk parsing, and exit status pipelines.',
    topics: [
      {
        id: 'bash-subshells-xargs',
        title: 'Pipelines, Subshells & Process Substitution',
        chapterTitle: 'Subshell Variable Scope & Streaming',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Pipeline subshell fork', 'Process substitution < <()', 'diff <(a) <(b)', 'NUL-delimited xargs -0'],
        shortSummary: 'Preserve variable state across loops using process substitution < <(cmd) and handle filenames safely via NUL pipes.',
        whyImportant: 'Variables modified inside cmd | while read loops vanish silently because pipeline commands execute in subshells.',
        realWorldUse: 'Counting processed records accurately and parallelizing file processing safely with find -print0 | xargs -0.',
        explanation: [
          'Every command joined by | executes in a separate forked subshell whose variable updates disappear once the pipe closes.',
          'Feeding the while loop via < <(cmd) keeps the loop in the main parent shell while streaming cmd output cleanly.'
        ],
        howItWorks: 'Redirect streams with < <(producer) and delimit paths using find -print0 | xargs -0 whenever names may contain spaces.',
        syntax: 'while IFS= read -r item; do\n  count=$((count + 1))\ndone < <(printf "a\\nb\\n")',
        keyRules: [
          'Use < <(cmd) instead of cmd | while read when mutating parent variables.',
          'Pair find -print0 with xargs -0 for arbitrary paths.',
          'Compare command outputs without temporary files using diff <(cmd1) <(cmd2).'
        ],
        commonMistakes: [
          'Piping into while read leaves counters unchanged after loop exit.',
          'Passing find output to xargs without -0 splits paths on spaces and newlines.'
        ],
        terminology: [
          { term: 'Process Substitution', definition: 'Syntax < <(cmd) exposing command output as a readable /dev/fd path.' },
          { term: 'Subshell', definition: 'Forked child shell environment isolating variables from the parent shell.' }
        ],
        code: `#!/usr/bin/env bash
count=0
while IFS= read -r item; do
  count=$((count + 1))
done < <(printf "auth\nbilling\n")
echo "Processed $count services"`,
        expectedOutput: 'Processed 2 services',
        lineByLine: [
          { line: 'while IFS= read -r item', explanation: 'Executes loop directly inside parent shell.' },
          { line: 'count=$((count + 1))', explanation: 'Updates parent counter directly.' },
          { line: 'done < <(printf "auth\\nbilling\\n")', explanation: 'Streams producer output without piping while.' }
        ],
        exercise: {
          title: 'Count Rows via Process Substitution',
          question: 'Stream "web\\ncache\\n" via < <(printf "web\\ncache\\n") so count reaches 2 and prints "Total: 2".',
          requirements: ['Use process substitution < <(...)', 'Keep parent count variable'],
          starterCode: '#!/usr/bin/env bash\ncount=0\nwhile IFS= read -r svc; do\n  count=$((count + 1))\ndone < <()\necho "Total: $count"',
          hint: 'Insert printf "web\\ncache\\n" inside < <(...).',
          testCases: [{ input: '', expectedOutput: 'Total: 2' }],
          solutionCode: `#!/usr/bin/env bash
count=0
while IFS= read -r svc; do
  count=$((count + 1))
done < <(printf "web\ncache\n")
echo "Total: $count"`,
          solutionExplanation: 'Parent count retains every increment cleanly.'
        },
        mcqs: [
          { q: 'Why does cmd | while read x; do ((n++)); done leave n unchanged afterward?', opts: ['Needs export', 'Pipeline stages run in child subshells', 'while skips math', 'EOF resets ints'], ans: 1, exp: 'Child subshell mutations never propagate back to the parent.' },
          { q: 'How does < <(cmd) preserve loop variable mutations?', opts: ['Kernel threading', 'Runs the while loop in parent shell fed via /dev/fd', 'Exports variables globally', 'Disables forks'], ans: 1, exp: 'Only cmd executes in the background subshell.' },
          { q: 'Why pair find -print0 with xargs -0?', opts: ['Zero threads', 'Delimits paths with NUL bytes safe for spaces/newlines', 'Skips hidden files', 'Enables color'], ans: 1, exp: 'NUL bytes cannot exist in POSIX filenames.' },
          { q: 'What temp resource does diff <(curl a) <(curl b) skip creating?', opts: ['Sockets', 'Manual scratch temp files', 'Pipes', 'Exit codes'], ans: 1, exp: 'OS exposes virtual file descriptors directly to diff.' },
          { q: 'Which shopt makes the final pipeline stage run in the parent shell (Bash 4.2+)?', opts: ['shopt -s lastpipe', 'shopt -s pipefail', 'shopt -s globstar', 'shopt -s nullglob'], ans: 0, exp: 'lastpipe runs the tail stage in current shell when job control is off.' }
        ],
        relatedTopicIds: ['bash-redirection-pipes', 'bash-jobs-wait']
      },
      {
        id: 'bash-regex-sed-awk',
        title: 'Stream Editing with sed, awk & grep',
        chapterTitle: 'Structured Text & Log Extraction',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['awk -F field parsing', 'awk -v Bash variable binding', 'Single-quote script protection', 'grep -q status checks'],
        shortSummary: 'Filter and aggregate large structured logs in one C-speed pass using single-quoted awk and sed pipelines.',
        whyImportant: 'Looping line-by-line in Bash calling grep or sed forks thousands of processes slowly.',
        realWorldUse: 'Extracting 5xx spikes from Nginx access logs and updating config placeholders safely.',
        explanation: [
          'Single-quoting awk programs ensures Bash does not eat $1/$2 column markers prematurely.',
          'Passing Bash values with awk -v var="$VAR" injects dynamic thresholds cleanly without quoting injection bugs.'
        ],
        howItWorks: 'Combine filtering and column projection inside a single awk command instead of chaining grep | awk.',
        syntax: 'awk -F, \'$2 == "ERROR" { print $1 }\' app.log\nsed -E \'s/foo/bar/g\' file',
        keyRules: [
          'Enclose awk and sed programs in single quotes.',
          'Pass Bash variables with awk -v lim="$LIMIT".',
          'Use sed -i.bak for portable Linux/macOS in-place edits.'
        ],
        commonMistakes: [
          'Double-quoting awk "{print $1}" lets Bash expand $1 to empty string.',
          'Chaining grep pat file | awk ... when awk \'/pat/ { ... }\' handles both natively.'
        ],
        terminology: [
          { term: 'Field Separator (-F)', definition: 'Delimiter used by awk to split each input record into $1, $2, etc.' },
          { term: 'grep -q', definition: 'Quiet test mode exiting 0 on first match without emitting matched text.' }
        ],
        code: `#!/usr/bin/env bash
printf "auth,200,12\npay,500,84\nuser,200,9\n" | awk -F, '$2 >= 500 { printf "Alert %s status=%s ms=%s\n", $1, $2, $3 }'`,
        expectedOutput: 'Alert pay status=500 ms=84',
        lineByLine: [
          { line: 'printf "auth,200,12..."', explanation: 'Emits CSV rows.' },
          { line: 'awk -F, \'$2 >= 500 { ... }\'', explanation: 'Filters 5xx statuses and prints formatted report in one pass.' }
        ],
        exercise: {
          title: 'Filter Slow Services with awk',
          question: 'Filter lines where $2 > 100 using awk -F: to output "Slow: svc-b (120ms)".',
          requirements: ['Use single-quoted awk script', 'Filter $2 > 100'],
          starterCode: "#!/usr/bin/env bash\nprintf \"svc-a:45\\nsvc-b:120\\n\" | awk -F: ''",
          hint: "Pass '$2 > 100 { printf \"Slow: %s (%sms)\\n\", $1, $2 }' cleanly.",
          testCases: [{ input: '', expectedOutput: 'Slow: svc-b (120ms)' }],
          solutionCode: `#!/usr/bin/env bash
printf "svc-a:45\nsvc-b:120\n" | awk -F: '$2 > 100 { printf "Slow: %s (%sms)\n", $1, $2 }'`,
          solutionExplanation: 'Single-quoted awk filters and formats matching rows efficiently.'
        },
        mcqs: [
          { q: "Why wrap awk scripts like '{ print $2 }' in single quotes?", opts: ['Faster JIT', 'Prevents Bash from expanding $2 before awk runs', 'Double quotes break spaces', 'awk requires single quotes'], ans: 1, exp: 'Double quotes expand shell $2 prematurely.' },
          { q: 'How do you inject Bash LIMIT into awk cleanly?', opts: ['Double quotes', 'awk -v lim="$LIMIT" \'$1 > lim\'', 'export only', 'awk -e'], ans: 1, exp: '-v safely binds external values into awk variables.' },
          { q: 'What does awk -F: set?', opts: ['Output regex', 'Colon field delimiter', 'JSON mode', 'Symlink mode'], ans: 1, exp: '-F overrides whitespace delimiter.' },
          { q: 'Which grep option outputs count of matching lines?', opts: ['-n', '-c', '-v', '-q'], ans: 1, exp: '-c prints matched line count.' },
          { q: 'Why use grep -q inside if statements?', opts: ['Quotes regex', 'Exits silently with status 0/1 without stdout spam', 'Sorts lines', 'Ignores binary'], ans: 1, exp: '-q returns match status cleanly.' }
        ],
        relatedTopicIds: ['bash-param-exp', 'bash-proj-log-summary']
      },
      {
        id: 'bash-exit-errors',
        title: 'Exit Codes, PIPESTATUS & Error Handling',
        chapterTitle: 'Robust Failure Detection & Retries',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Exit codes 0-255', 'PIPESTATUS array capture', 'if ! cmd guards under -e', '126/127 standard codes'],
        shortSummary: 'Capture upstream pipeline failures immediately via PIPESTATUS and distinguish expected checks under set -e.',
        whyImportant: 'Commands like tee mask failing build commands unless PIPESTATUS[0] is captured immediately.',
        realWorldUse: 'Preserving compiler exit codes while streaming CI logs through tee to disk.',
        explanation: [
          'Every executed command overwrites $? and PIPESTATUS immediately on the very next statement.',
          'Conditions inside if, while, &&, and || stay exempt from set -e aborting so expected errors can trigger custom retries.'
        ],
        howItWorks: 'Assign rc="${PIPESTATUS[0]}" on the line directly after a pipeline.',
        syntax: 'build_cmd | tee build.log\nrc=${PIPESTATUS[0]}',
        keyRules: [
          'Capture $? or "${PIPESTATUS[@]}" immediately before running any echo or helper.',
          'Remember 127 = command not found, 126 = non-executable permissions.',
          'Handle expected non-zero tools (like grep finding 0 matches) inside if blocks under pipefail.'
        ],
        commonMistakes: [
          'Printing echo "finished" before inspecting ${PIPESTATUS[0]} resets PIPESTATUS to 0.',
          'Letting grep status 1 abort a pipeline unexpectedly under pipefail.'
        ],
        terminology: [
          { term: 'PIPESTATUS', definition: 'Bash array capturing exit codes for every stage of the preceding pipeline.' },
          { term: 'Exit 127', definition: 'Standard POSIX exit status indicating command not found on PATH.' }
        ],
        code: `#!/usr/bin/env bash
(exit 2) | cat
STATUS="\${PIPESTATUS[0]}"
echo "Upstream exited with code $STATUS"`,
        expectedOutput: 'Upstream exited with code 2',
        lineByLine: [
          { line: '(exit 2) | cat', explanation: 'Produces upstream exit status 2 while downstream cat exits 0.' },
          { line: 'STATUS="${PIPESTATUS[0]}"', explanation: 'Captures stage 0 exit code immediately.' }
        ],
        exercise: {
          title: 'Capture Upstream Pipeline Exit',
          question: 'Store stage-0 exit status of (exit 3) | cat into RC and print "Stage0=3".',
          requirements: ['Use ${PIPESTATUS[0]}', 'Print Stage0=3'],
          starterCode: '#!/usr/bin/env bash\n(exit 3) | cat\nRC=\necho "Stage0=$RC"',
          hint: 'Assign RC="${PIPESTATUS[0]}" on the line right after the pipe.',
          testCases: [{ input: '', expectedOutput: 'Stage0=3' }],
          solutionCode: `#!/usr/bin/env bash
(exit 3) | cat
RC="\${PIPESTATUS[0]}"
echo "Stage0=$RC"`,
          solutionExplanation: 'Saves upstream pipe failure code before echo resets it.'
        },
        mcqs: [
          { q: 'What does exit status 0 signify in Bash?', opts: ['False', 'Success / no error', 'Permission denied', 'Empty stdin'], ans: 1, exp: '0 always indicates success.' },
          { q: 'Which array preserves every command exit code from the last pipeline?', opts: ['BASH_EXIT', 'PIPESTATUS', 'ERR_CODES', 'STATUS_LIST'], ans: 1, exp: 'PIPESTATUS records stage codes indexed from 0.' },
          { q: 'Why read PIPESTATUS immediately after the pipeline?', opts: ['Expires after 1s', 'Every subsequent command overwrites it', 'Runs async', 'Subshell only'], ans: 1, exp: 'Even an echo resets PIPESTATUS.' },
          { q: 'Does if grep -q pat file fail the script under set -e when grep returns 1?', opts: ['Yes', 'No, if condition clauses are exempt from errexit', 'Only on empty files', 'Only with pipefail'], ans: 1, exp: 'POSIX exempts tested conditions from set -e.' },
          { q: 'Which exit code means "command not found"?', opts: ['1', '2', '126', '127'], ans: 3, exp: '127 is command not found; 126 is permission denied / non-executable.' }
        ],
        relatedTopicIds: ['bash-strict-prod', 'bash-signals-locks']
      },
      {
        id: 'bash-file-globs',
        title: 'Globbing, nullglob & Find Integration',
        chapterTitle: 'Safe Pathname Expansion',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['shopt -s nullglob', 'shopt -s globstar', 'Dotglob hidden files', 'Safe empty match handling'],
        shortSummary: 'Eliminate literal "*.log" wildcard failures on empty folders using shopt -s nullglob and globstar.',
        whyImportant: 'Unmatched wildcards default to expanding into literal pattern strings, causing unexpected rm or cp errors.',
        realWorldUse: 'Sweeping optional log archives cleanly and finding nested TypeScript sources recursively.',
        explanation: [
          'With shopt -s nullglob active, unmatched globs expand cleanly to zero words instead of passing literal "*.log" into loops.',
          'Bash 4+ globstar enables recursive ** directory traversal without manual find invocation on simple paths.'
        ],
        howItWorks: 'Set shopt -s nullglob before expanding globs into arrays, and inspect "${#arr[@]}" for match counts.',
        syntax: 'shopt -s nullglob globstar\nfor f in src/**/*.ts; do echo "$f"; done',
        keyRules: [
          'Enable shopt -s nullglob before looping optional globs.',
          'Enable shopt -s globstar to match ** across nested directories.',
          'Use find -print0 when filtering by file age, permissions, or byte size.'
        ],
        commonMistakes: [
          'Running for f in *.bak without nullglob executes once with literal f="*.bak" when no .bak files exist.',
          'Assuming * includes hidden dotfiles (use dotglob only when explicitly required).'
        ],
        terminology: [
          { term: 'nullglob', definition: 'Shell option making unmatched wildcard globs collapse to empty argument lists.' },
          { term: 'globstar', definition: 'Bash 4+ option enabling recursive ** directory matching.' }
        ],
        code: `#!/usr/bin/env bash
shopt -s nullglob
files=(/nonexistent-dir/*.json)
echo "Matched count=\${#files[@]}"`,
        expectedOutput: 'Matched count=0',
        lineByLine: [
          { line: 'shopt -s nullglob', explanation: 'Prevents unmatched globs from keeping literal strings.' },
          { line: 'files=(/nonexistent-dir/*.json)', explanation: 'Evaluates to empty array safely.' },
          { line: 'echo "Matched count=${#files[@]}"', explanation: 'Outputs 0 instead of 1.' }
        ],
        exercise: {
          title: 'Zero-Match Glob Safety',
          question: 'Enable shopt -s nullglob before expanding /tmp/none/*.log so array count prints "Logs: 0".',
          requirements: ['Add shopt -s nullglob', 'Print Logs: 0'],
          starterCode: '#!/usr/bin/env bash\n\nlogs=(/tmp/none/*.log)\necho "Logs: ${#logs[@]}"',
          hint: 'Insert shopt -s nullglob before logs=(...).',
          testCases: [{ input: '', expectedOutput: 'Logs: 0' }],
          solutionCode: `#!/usr/bin/env bash
shopt -s nullglob
logs=(/tmp/none/*.log)
echo "Logs: \${#logs[@]}"`,
          solutionExplanation: 'Prevents unmatched globs from yielding false single-element arrays.'
        },
        mcqs: [
          { q: 'What does shopt -s nullglob change?', opts: ['Deletes zero-byte files', 'Expands unmatched globs to zero items instead of literal patterns', 'Skips symlinks', 'Turns on regex'], ans: 1, exp: 'Empty globs expand to nothing cleanly.' },
          { q: 'Which option unlocks recursive **/*.ts matching in Bash 4+?', opts: ['extglob', 'globstar', 'dotglob', 'nocaseglob'], ans: 1, exp: 'globstar powers recursive ** matching.' },
          { q: 'Does * match dotfiles like .env by default?', opts: ['Yes', 'No unless dotglob is active', 'Only in /etc', 'Only dirs'], ans: 1, exp: 'Leading dots are skipped unless matched explicitly.' },
          { q: 'Why guard [[ -e "$f" ]] if nullglob is NOT set?', opts: ['Skips dirs', 'Stops literal unmatched pattern string from being processed', 'Checks read perms', 'Sorts paths'], ans: 1, exp: 'Defends loops against empty glob expansion behavior.' },
          { q: 'Which option enables negated globs like !(*.tmp)?', opts: ['shopt -s extglob', 'shopt -s nullglob', 'set -f', 'shopt -s globskip'], ans: 0, exp: 'extglob activates extended pattern operators.' }
        ],
        relatedTopicIds: ['bash-loops-arrays', 'bash-quoting-test']
      },
      {
        id: 'bash-jobs-wait',
        title: 'Background Jobs, Concurrency & wait',
        chapterTitle: 'Parallel Workers & Job Tracking',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Async & dispatch', '$! PID tracking', 'Explicit wait "$pid"', 'Bounded pools with wait -n'],
        shortSummary: 'Run background workers concurrently, record $! PIDs, and await each worker so failures never pass silently.',
        whyImportant: 'Calling bare wait without PIDs always exits 0, completely hiding failed background tasks.',
        realWorldUse: 'Running concurrent health probes across backend pods and aborting deploy if any probe fails.',
        explanation: [
          'Trailing & launches a subshell worker in the background and populates $! with its child PID.',
          'Looping wait "$p" over recorded PIDs propagates non-zero exit statuses, whereas wait -n supports bounded concurrency.'
        ],
        howItWorks: 'Append $! to a pids array immediately after launching each job and wait explicitly on every tracked PID.',
        syntax: 'pids=()\ncmd1 & pids+=($!)\ncmd2 & pids+=($!)\nfor p in "${pids[@]}"; do wait "$p"; done',
        keyRules: [
          'Record $! right after launching &.',
          'Wait on explicit PIDs rather than bare wait to preserve exit statuses.',
          'Throttle large queues using wait -n or xargs -P.'
        ],
        commonMistakes: [
          'Using bare wait masks failing child workers by returning 0.',
          'Spawning hundreds of parallel workers without capping concurrency with -P or wait -n.'
        ],
        terminology: [
          { term: '$!', definition: 'Special Bash parameter containing the PID of the most recently backgrounded job.' },
          { term: '$BASHPID', definition: 'Current actual process/subshell PID (unlike $$, which stays equal to the parent shell).' }
        ],
        code: `#!/usr/bin/env bash
pids=()
(echo "worker-1 done") & pids+=($!)
(echo "worker-2 done") & pids+=($!)
for p in "\${pids[@]}"; do wait "$p"; done
echo "All workers synced"`,
        expectedOutput: `worker-1 done
worker-2 done
All workers synced`,
        lineByLine: [
          { line: 'pids=()', explanation: 'Initializes array storing worker PIDs.' },
          { line: '(echo "worker-1 done") & pids+=($!)', explanation: 'Forks background job and records its PID.' },
          { line: 'for p in "${pids[@]}"; do wait "$p"; done', explanation: 'Joins every PID preserving exit codes.' }
        ],
        exercise: {
          title: 'Join Background Subshell',
          question: 'Wait on $pid after launching (echo "async ok") & so "joined" prints after completion.',
          requirements: ['Wait explicitly on "$pid"', 'Echo joined cleanly'],
          starterCode: '#!/usr/bin/env bash\n(echo "async ok") &\npid=$!\n\necho "joined"',
          hint: 'Call wait "$pid" before echo "joined".',
          testCases: [{ input: '', expectedOutput: 'async ok\njoined' }],
          solutionCode: `#!/usr/bin/env bash
(echo "async ok") &
pid=$!
wait "$pid"
echo "joined"`,
          solutionExplanation: 'Synchronizes parent progression cleanly after child worker finishes.'
        },
        mcqs: [
          { q: 'Which variable holds the PID of the last backgrounded job?', opts: ['$$', '$!', '$?', '$PPID'], ans: 1, exp: '$! tracks the most recent background process.' },
          { q: 'What does bare wait return if a background child exited 2?', opts: ['2', '0', '1', '127'], ans: 1, exp: 'wait without arguments always exits 0.' },
          { q: 'Which flag unblocks as soon as ANY single background job finishes (Bash 4.3+)?', opts: ['wait -1', 'wait -n', 'wait -a', 'wait -p'], ans: 1, exp: 'wait -n lets pools refill worker slots immediately.' },
          { q: 'Which xargs option sets max parallel subprocesses?', opts: ['-n', '-P', '-I', '-0'], ans: 1, exp: 'xargs -P N caps concurrent workers.' },
          { q: 'Inside a subshell, which variable gives the subshell PID rather than the parent shell PID?', opts: ['$$', '$BASHPID', '$PPID', '$0'], ans: 1, exp: '$$ stays constant; $BASHPID updates per subshell.' }
        ],
        relatedTopicIds: ['bash-subshells-xargs', 'bash-signals-locks']
      }
    ]
  },
  {
    id: 'bash-m4-advanced',
    title: 'Module 4: Advanced Reliability, Networking & Automation',
    description: 'Signals and lockfiles, JSON/HTTP automation, debugging traces, and production CLI architecture.',
    topics: [
      {
        id: 'bash-signals-locks',
        title: 'Signals, Traps & Flock Mutexes',
        chapterTitle: 'Cron Overlap Protection & Signal Safety',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['flock non-blocking locks', 'File descriptor locks', 'INT/TERM/EXIT handling', 'SIGKILL limits'],
        shortSummary: 'Prevent overlapping cron jobs and guarantee resource cleanup with kernel flock mutexes and signal traps.',
        whyImportant: 'Manual PID files leave stale locks after crashes, whereas kernel-held flock locks release automatically on death.',
        realWorldUse: 'Singleton nightly backup cron scripts and systemd automated maintenance jobs.',
        explanation: [
          'Opening a lockfile onto an explicit descriptor like exec 9>/var/lock/sync.lock and locking with flock -n 9 gives atomic mutual exclusion.',
          'Because SIGKILL (9) cannot be trapped, kernel file-descriptor cleanup is essential to prevent deadlocks.'
        ],
        howItWorks: 'Bind cleanup via trap EXIT and acquire non-blocking mutex locks early with flock -n 9 || exit 0.',
        syntax: 'exec 9>/var/lock/sync.lock\nflock -n 9 || exit 0',
        keyRules: [
          'Prefer kernel flock descriptors over plain PID files.',
          'Keep EXIT trap functions idempotent.',
          'Remember SIGKILL (-9) terminates without firing shell traps.'
        ],
        commonMistakes: [
          'Testing [[ -f /tmp/app.lock ]] suffers check-then-touch race conditions.',
          'Registering separate trap statements for the same signal overwrites earlier traps instead of chaining.'
        ],
        terminology: [
          { term: 'flock', definition: 'Kernel advisory lock tied to an open file descriptor that auto-releases when the process exits.' },
          { term: 'SIGTERM (15)', definition: 'Graceful termination signal catchable by Bash traps.' }
        ],
        code: `#!/usr/bin/env bash
LOCK_OK=1
cleanup() { echo "Trap cleanup ran cleanly"; }
trap cleanup EXIT
if (( LOCK_OK == 1 )); then echo "Critical section active"; fi`,
        expectedOutput: `Critical section active
Trap cleanup ran cleanly`,
        lineByLine: [
          { line: 'cleanup() { echo "Trap cleanup ran cleanly"; }', explanation: 'Defines idempotent teardown handler.' },
          { line: 'trap cleanup EXIT', explanation: 'Registers exit cleanup hook.' },
          { line: 'if (( LOCK_OK == 1 ))', explanation: 'Simulates critical section guarded by lock.' }
        ],
        exercise: {
          title: 'Register Deterministic EXIT Trap',
          question: 'Register trap "echo Done" EXIT before echo "Step 1" so cleanup prints "Done" last.',
          requirements: ['Use trap "echo Done" EXIT', 'Echo Step 1'],
          starterCode: '#!/usr/bin/env bash\ntrap "" EXIT\necho "Step 1"',
          hint: 'Set trap argument to "echo Done".',
          testCases: [{ input: '', expectedOutput: 'Step 1\nDone' }],
          solutionCode: `#!/usr/bin/env bash
trap "echo Done" EXIT
echo "Step 1"`,
          solutionExplanation: 'Executes cleanup hook automatically after main statements finish.'
        },
        mcqs: [
          { q: 'Why does kernel flock outperform checking [[ -f /tmp/job.pid ]]?', opts: ['Compresses logs', 'Kernel automatically releases flock on crash or SIGKILL', 'Works without files', 'Stores extra text'], ans: 1, exp: 'Eliminates permanent stale lockfiles after crashes.' },
          { q: 'What does flock -n 9 do if another job holds the lock?', opts: ['Blocks forever', 'Fails immediately non-blocking with exit code 1', 'Kills holder', 'Unlocks it'], ans: 1, exp: '-n prevents cron pile-ups.' },
          { q: 'Which signal cannot be caught or ignored by any Bash trap?', opts: ['SIGINT', 'SIGTERM', 'SIGKILL (9)', 'SIGHUP'], ans: 2, exp: 'Kernel terminates SIGKILL directly.' },
          { q: 'Which builtin tracks failing line numbers inside ERR traps?', opts: ['$LINENO', '$0', '$SHLVL', '$SECONDS'], ans: 0, exp: '$LINENO reports line context at error site.' },
          { q: 'What does exec 9>/tmp/job.lock accomplish?', opts: ['Replaces shell', 'Opens file descriptor 9 persistently for the active shell', 'Retries 9 times', 'Closes stdin'], ans: 1, exp: 'Persistent descriptor holds the lock until exit.' }
        ],
        relatedTopicIds: ['bash-strict-prod', 'bash-exit-errors']
      },
      {
        id: 'bash-api-json',
        title: 'REST APIs with curl, jq & Auth',
        chapterTitle: 'HTTP Automation & JSON Extraction',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['curl -fsSL reliability', 'jq -n --arg payload safety', 'jq -r raw outputs', 'Token hygiene off argv'],
        shortSummary: 'Automate REST API calls reliably using curl -fsSL and assemble injection-safe JSON payloads via jq -n.',
        whyImportant: 'Unchecked curl exits 0 on HTTP 500 pages and string-concatenated JSON breaks on quotes or newlines.',
        realWorldUse: 'Triggering CI webhooks, querying GitHub APIs, and Slack deployment notifications.',
        explanation: [
          'Adding -f causes curl to return exit status 22 on 4xx/5xx HTTP errors so set -e catches remote failures.',
          'Building payloads via jq -n --arg val "$STR" escapes quotes and special characters cleanly.'
        ],
        howItWorks: 'Always combine curl -fsSL --retry 3 with jq -r for parsing and jq -n for composing requests.',
        syntax: 'payload=$(jq -n --arg env "$ENV" \'{environment:$env}\')\ncurl -fsSL --retry 3 -H "Content-Type: application/json" -d "$payload" "$URL"',
        keyRules: [
          'Always pass -f to curl so HTTP 4xx/5xx fail cleanly.',
          'Never concatenate shell variables raw into JSON strings in production; use jq -n --arg.',
          'Avoid exposing bearer tokens directly on CLI argv lines visible in ps.'
        ],
        commonMistakes: [
          'Using curl -s without -f masks 404/500 responses behind exit code 0.',
          'Passing -H "Authorization: Bearer $SECRET" exposes tokens on multi-user systems.'
        ],
        terminology: [
          { term: 'curl -f (--fail)', definition: 'Flag forcing curl to exit non-zero on server HTTP 4xx/5xx status responses.' },
          { term: 'jq -r', definition: 'Raw-output flag stripping enclosing JSON string quotes for shell capture.' }
        ],
        code: `#!/usr/bin/env bash
ENV_NAME="prod"
JSON_PAYLOAD='{"env":"'"$ENV_NAME"'","ok":true}'
echo "POST body=$JSON_PAYLOAD"`,
        expectedOutput: 'POST body={"env":"prod","ok":true}',
        lineByLine: [
          { line: 'ENV_NAME="prod"', explanation: 'Defines environment label.' },
          { line: 'JSON_PAYLOAD=...', explanation: 'Formats valid JSON string payload.' },
          { line: 'echo "POST body=$JSON_PAYLOAD"', explanation: 'Emits ready payload.' }
        ],
        exercise: {
          title: 'Format Structured JSON Payload',
          question: 'Emit valid JSON string {"service":"billing","code":200} using SVC="billing" and CODE=200.',
          requirements: ['Use SVC and CODE variables', 'Preserve valid JSON quotes'],
          starterCode: '#!/usr/bin/env bash\nSVC="billing"\nCODE=200\necho ""',
          hint: 'Use single quotes outside or escaped double quotes around JSON keys.',
          testCases: [{ input: '', expectedOutput: '{"service":"billing","code":200}' }],
          solutionCode: `#!/usr/bin/env bash
SVC="billing"
CODE=200
echo '{"service":"'"$SVC"'","code":'"$CODE"'}'`,
          solutionExplanation: 'Produces exact uncorrupted JSON string output.'
        },
        mcqs: [
          { q: 'Why pass -f to curl under set -e?', opts: ['Follows redirects', 'Makes HTTP 4xx/5xx return non-zero exit code 22', 'Pretty-prints JSON', 'Uses HTTP/3'], ans: 1, exp: 'Without -f, HTTP errors silently exit 0.' },
          { q: 'What does jq -r do?', opts: ['Retries', 'Strips outer quotes from raw string outputs', 'Compacts output', 'Validates schema'], ans: 1, exp: '-r extracts bare values ready for variables.' },
          { q: 'Why compose JSON with jq -n --arg msg "$VAR" instead of strings?', opts: ['Strips whitespace', 'Safely escapes embedded quotes and control newlines', 'Compresses bytes', 'Validates TLS'], ans: 1, exp: '--arg guarantees valid JSON serialization.' },
          { q: 'Why avoid literal bearer tokens in CLI flags on shared boxes?', opts: ['curl rejects them', 'CLI flags appear in ps aux process listings', 'Fails TLS', 'Breaks quotes'], ans: 1, exp: 'Feed credentials via config file descriptors or env.' },
          { q: 'What does jq -e change?', opts: ['Deletes files', 'Reflects false/null expressions as exit status 1', 'Outputs YAML', 'Runs faster'], ans: 1, exp: '-e bridges JSON truthiness to shell if checks.' }
        ],
        relatedTopicIds: ['bash-signals-locks', 'bash-debugging-shellcheck']
      },
      {
        id: 'bash-debugging-shellcheck',
        title: 'Debugging, ShellCheck & BATS Testing',
        chapterTitle: 'Static Analysis & Trace Profiling',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['set -x with custom PS4', 'bash -n dry parse', 'ShellCheck static linter', 'BATS unit testing'],
        shortSummary: 'Catch subtle quoting errors before runtime with bash -n, ShellCheck, structured PS4 traces, and BATS tests.',
        whyImportant: 'Testing infrastructure scripts prevents broken CI deployments and accidental production outages.',
        realWorldUse: 'Running shellcheck and bats automated assertions in GitHub Actions PR pipelines.',
        explanation: [
          'Enriching PS4 with BASH_SOURCE and LINENO turns set -x into an exact source-mapped execution trace.',
          'Always mask secrets by calling set +x around token assignments so CI logs stay sanitized.'
        ],
        howItWorks: 'Lint with shellcheck, validate syntax via bash -n, and assert command exit codes + output in BATS.',
        syntax: "export PS4='+${BASH_SOURCE##*/}:${LINENO}: '\nset -x\nshellcheck script.sh",
        keyRules: [
          'Customize PS4 before running set -x.',
          'Run bash -n for zero-execution syntax validation.',
          'Wrap sensitive lines with set +x so secrets never echo into stderr trace logs.'
        ],
        commonMistakes: [
          'Leaving set -x active while assigning API keys prints secrets directly into CI logs.',
          'Suppressing ShellCheck warnings globally instead of quoting variables properly.'
        ],
        terminology: [
          { term: 'PS4', definition: 'Prompt string expanded before every traced command emitted by set -x.' },
          { term: 'BATS', definition: 'Bash Automated Testing System producing TAP assertions for shell functions.' }
        ],
        code: `#!/usr/bin/env bash
trace_step() {
  local line="$1"
  local msg="$2"
  printf "+line:%s %s\n" "$line" "$msg"
}
trace_step "$LINENO" "Validated script syntax"`,
        expectedOutput: '+line:6 Validated script syntax',
        lineByLine: [
          { line: 'trace_step() { ... }', explanation: 'Helper formatting structured line diagnostics.' },
          { line: 'trace_step "$LINENO" ...', explanation: 'Passes builtin line counter cleanly.' }
        ],
        exercise: {
          title: 'Uppercase Tool Status',
          question: 'Expand TOOL="shellcheck" in uppercase using ${TOOL^^} to output "SHELLCHECK: clean".',
          requirements: ['Use ${TOOL^^}', 'Output SHELLCHECK: clean'],
          starterCode: '#!/usr/bin/env bash\nTOOL="shellcheck"\necho ""',
          hint: 'Write echo "${TOOL^^}: clean".',
          testCases: [{ input: '', expectedOutput: 'SHELLCHECK: clean' }],
          solutionCode: `#!/usr/bin/env bash
TOOL="shellcheck"
echo "\${TOOL^^}: clean"`,
          solutionExplanation: 'Uses native Bash 4+ uppercase transform without spawning tr.'
        },
        mcqs: [
          { q: 'What does bash -n deploy.sh check?', opts: ['Network connectivity', 'Syntax errors without running any commands', 'Indentation', 'Disables strict mode'], ans: 1, exp: '-n parses AST statically (noexec).' },
          { q: 'Which prompt controls set -x trace prefixing?', opts: ['PS1', 'PS2', 'PS4', 'PROMPT_COMMAND'], ans: 2, exp: 'PS4 formats xtrace diagnostics.' },
          { q: 'Why disable set -x around credential reads?', opts: ['Breaks quotes', 'xtrace prints expanded secret values to stderr logs', 'Clears ENV', 'Slows down script'], ans: 1, exp: 'Protects secrets from leaking into CI consoles.' },
          { q: 'What is BATS used for?', opts: ['Binary compression', 'Automated unit/integration testing for Bash scripts', 'Apt mirroring', 'Socket trace'], ans: 1, exp: 'BATS verifies exit codes and stdout assertions.' },
          { q: 'Which builtin reports the active source line number?', opts: ['$LINE', '$LINENO', '$FUNCNAME', '$LINE_NUM'], ans: 1, exp: '$LINENO tracks current script line.' }
        ],
        relatedTopicIds: ['bash-strict-prod', 'bash-cli-design']
      },
      {
        id: 'bash-cli-design',
        title: 'CLI Design & Self-Documenting Scripts',
        chapterTitle: 'Idempotency, Dry-Run & Usage Help',
        difficulty: 'Advanced',
        estimatedMinutes: 15,
        subtopics: ['command -v bin checks', 'Idempotent mkdir/ln', '--dry-run run_step "$@"', 'Avoiding eval'],
        shortSummary: 'Design resilient operational CLIs with dependency guards, idempotent operations, and safe "$@" wrappers.',
        whyImportant: 'Safe tools fail upfront with clear dependency messages and never execute unquoted eval strings.',
        realWorldUse: 'Server bootstrap scripts and CI cleanup wrappers supporting --dry-run preview modes.',
        explanation: [
          'Always verify external tools with portable POSIX command -v rather than external which.',
          'Wrap mutating actions in a helper executing "$@" cleanly so --dry-run prints exact commands without running them.'
        ],
        howItWorks: 'Combine mkdir -p, ln -sfn, command -v guards, and "$@" argument forwarding.',
        syntax: 'require_bin() { command -v "$1" >/dev/null || die "Missing $1"; }',
        keyRules: [
          'Validate required tools upfront via command -v.',
          'Execute wrapped command vectors with "$@" (never eval "$str").',
          'Use idempotent primitives like mkdir -p and ln -sfn.'
        ],
        commonMistakes: [
          'Executing eval "$cmd" introduces word-splitting and injection hazards.',
          'Using which inside minimal Alpine containers where which is absent.'
        ],
        terminology: [
          { term: 'Idempotency', definition: 'Property ensuring repeated identical script runs converge safely to the same end state.' },
          { term: 'command -v', definition: 'POSIX builtin locating binaries reliably without spawning which.' }
        ],
        code: `#!/usr/bin/env bash
DRY_RUN=1
run_step() {
  if (( DRY_RUN == 1 )); then
    echo "[DRY-RUN] $*"
  else
    "$@"
  fi
}
run_step kubectl apply -f deploy.yaml`,
        expectedOutput: '[DRY-RUN] kubectl apply -f deploy.yaml',
        lineByLine: [
          { line: 'echo "[DRY-RUN] $*"', explanation: 'Formats entire command string cleanly for log preview.' },
          { line: '"$@"', explanation: 'Preserves exact argument boundaries when executing live.' }
        ],
        exercise: {
          title: 'Dry-Run Gatekeeper',
          question: 'When DRY_RUN=1, print "[DRY-RUN] sync /data".',
          requirements: ['Keep numeric (( DRY_RUN == 1 ))', 'Output exact dry-run line'],
          starterCode: '#!/usr/bin/env bash\nDRY_RUN=1\nif (( DRY_RUN == 1 )); then\n  echo ""\nfi',
          hint: 'Print "[DRY-RUN] sync /data" inside the condition.',
          testCases: [{ input: '', expectedOutput: '[DRY-RUN] sync /data' }],
          solutionCode: `#!/usr/bin/env bash
DRY_RUN=1
if (( DRY_RUN == 1 )); then
  echo "[DRY-RUN] sync /data"
fi`,
          solutionExplanation: 'Gates destructive changes safely behind preview inspection.'
        },
        mcqs: [
          { q: 'Why prefer command -v over which?', opts: ['Disk caching', 'POSIX builtin guaranteed present in minimal containers with predictable status', 'Requires sudo', 'Auto-installs tools'], ans: 1, exp: 'command -v avoids external binary dependencies.' },
          { q: 'How do "$*" and "$@" differ in run_step?', opts: ['Identical', '"$*" formats one single log string; "$@" preserves separate args for execution', '"$*" drops spaces', 'Reversed order'], ans: 1, exp: 'Use "$*" for human logs and "$@" for command execution.' },
          { q: 'What guarantees a setup script succeeds safely when executed 5 times?', opts: ['Polymorphism', 'Idempotency', 'Recursion', 'Piping'], ans: 1, exp: 'Idempotent commands converge without error.' },
          { q: 'Which ln flags replace an existing directory symlink without nesting inside it?', opts: ['ln -s', 'ln -sfn', 'ln -r', 'ln -v'], ans: 1, exp: '-n treats directory symlinks as files during replacement.' },
          { q: 'Why avoid eval "$cmd" in wrappers?', opts: ['Ignores stdout', 'Double parsing invites injection and quoting corruption', 'Fails set -u', 'Strips newlines'], ans: 1, exp: '"$@" safely dispatches command vectors directly.' }
        ],
        relatedTopicIds: ['bash-cli-getopts', 'bash-debugging-shellcheck']
      }
    ]
  },
  {
    id: 'bash-m5-projects-interview',
    title: 'Module 5: Projects & Interview Prep',
    description: 'Real-world production backup automation, log anomaly analyzer, and Bash systems interview prep.',
    topics: [
      {
        id: 'bash-proj-backup',
        title: 'Project: Rotating Tar Backup Runner',
        chapterTitle: 'Capstone Automation Utility',
        difficulty: 'Intermediate',
        estimatedMinutes: 20,
        subtopics: ['Atomic .part staging', 'tar -tzf verification', 'Post-verify retention pruning', '${VAR:?} delete guard'],
        shortSummary: 'Build a production-safe backup runner using strict mode, atomic staging, archive checks, and late pruning.',
        whyImportant: 'Naive backup scripts delete previous backups before realizing the new backup ran out of disk.',
        realWorldUse: 'Nightly server state snapshots and automated encrypted off-site transfers.',
        explanation: [
          'Always verify the newly created tarball with tar -tzf before renaming .part atomically and pruning older archives.',
          'Enforce ${BACKUP_DIR:?} guards prior to running any find -delete cleanup step.'
        ],
        howItWorks: 'Compress with tar -C parent ., test integrity, mv atomically, and prune aged archives last.',
        syntax: 'tar -czf "$OUT_FILE" -C "$SRC_DIR" .\nfind "$DEST" -mtime +7 -delete',
        keyRules: [
          'Stage archives to .part before atomic mv.',
          'Pass -C parent_dir to store clean relative paths in archives.',
          'Prune old backups ONLY after new archive verification succeeds.'
        ],
        commonMistakes: [
          'Deleting old backups before building the new archive.',
          'Leaving unguarded variables inside find "$DIR" -delete commands.'
        ],
        terminology: [
          { term: 'Atomic Rename (mv)', definition: 'Same-filesystem rename ensuring consumers never observe half-written archives.' },
          { term: 'tar -tzf', definition: 'Integrity test listing every compressed header block without writing extracted files.' }
        ],
        code: `#!/usr/bin/env bash
set -euo pipefail
STAMP="2026-04-12"
ARCHIVE="/backups/app-\${STAMP}.tar.gz"
echo "Created backup: $ARCHIVE (retention=7d)"`,
        expectedOutput: 'Created backup: /backups/app-2026-04-12.tar.gz (retention=7d)',
        lineByLine: [
          { line: 'set -euo pipefail', explanation: 'Stops immediately on tar or disk failure.' },
          { line: 'ARCHIVE="/backups/app-${STAMP}.tar.gz"', explanation: 'Constructs ISO-dated archive filename.' }
        ],
        exercise: {
          title: 'Versioned Backup Path',
          question: 'Construct ARCHIVE_NAME="svc-2026.tar.gz" from SVC="svc" and YEAR="2026" and print "Verified: svc-2026.tar.gz".',
          requirements: ['Use ${SVC} and ${YEAR} interpolation', 'Print Verified message'],
          starterCode: '#!/usr/bin/env bash\nSVC="svc"\nYEAR="2026"\nARCHIVE_NAME=""\necho "Verified: $ARCHIVE_NAME"',
          hint: 'Assign ARCHIVE_NAME="${SVC}-${YEAR}.tar.gz".',
          testCases: [{ input: '', expectedOutput: 'Verified: svc-2026.tar.gz' }],
          solutionCode: `#!/usr/bin/env bash
SVC="svc"
YEAR="2026"
ARCHIVE_NAME="\${SVC}-\${YEAR}.tar.gz"
echo "Verified: $ARCHIVE_NAME"`,
          solutionExplanation: 'Braces clearly separate variable names from adjacent hyphens and dots.'
        },
        mcqs: [
          { q: 'Why write backup.tar.gz.part and mv afterward?', opts: ['Compresses faster', 'Prevents uploaders from reading incomplete partial archives', 'Recomputes SHA256', 'Skips permissions'], ans: 1, exp: 'Atomic mv exposes only complete verified files.' },
          { q: 'What does tar -C /srv/app . achieve?', opts: ['Encrypts files', 'Creates relative archive paths without leading absolute dirs', 'Extracts archive', 'Skips ownership'], ans: 1, exp: '-C switches directory cleanly before archiving.' },
          { q: 'When should retention pruning delete stale archives?', opts: ['First line', 'Only after verifying the newly created archive', 'Inside SIGKILL', 'Before locking'], ans: 1, exp: 'Never discard old snapshots before new ones succeed.' },
          { q: 'How do you verify a .tar.gz archive without extracting files?', opts: ['tar -tzf archive.tar.gz >/dev/null', 'ls -lh', 'file archive', 'wc -c'], ans: 0, exp: '-t tests archive stream headers cleanly.' },
          { q: 'Why guard find "$DIR" -delete with set -u?', opts: ['Faster disk walk', 'Prevents deleting root/cwd if $DIR is uninitialized', 'Deletes empty folders', 'Sorts outputs'], ans: 1, exp: 'Catches missing env vars before running destructive pruning.' }
        ],
        relatedTopicIds: ['bash-signals-locks', 'bash-proj-log-summary']
      },
      {
        id: 'bash-proj-log-summary',
        title: 'Project: Streaming Log Summary Pipeline',
        chapterTitle: 'Capstone Telemetry Analyzer',
        difficulty: 'Intermediate',
        estimatedMinutes: 20,
        subtopics: ['awk associative aggregation', 'END block summaries', 'sort -rn ranking', 'Single-pass C speed'],
        shortSummary: 'Build a streaming single-pass telemetry analyzer counting error spikes by route directly inside awk.',
        whyImportant: 'Instant CLI triage on production load balancers without installing heavyweight agent dependencies.',
        realWorldUse: 'Identifying failing API routes and latency bottlenecks straight from Nginx or service logs.',
        explanation: [
          'Associative arrays inside awk tally per-endpoint failure counters in O(N) time without temp files.',
          'Output summaries in the END block and sort numerically descending with sort -rn.'
        ],
        howItWorks: 'Filter target codes, increment awk map buckets per endpoint, and print aggregated totals inside END.',
        syntax: 'awk \'$3 >= 500 { err[$2]++ } END { for (r in err) print err[r], r }\' access.log | sort -rn',
        keyRules: [
          'Accumulate frequency counts inside awk rather than shell loops.',
          'Sort numerical totals with sort -rn (never plain alphabetical sort).',
          'Pipe sort before uniq -c whenever deduplicating lines.'
        ],
        commonMistakes: [
          'Calling uniq without sorting first misses non-adjacent duplicates.',
          'Using default sort puts "20" ahead of "100".'
        ],
        terminology: [
          { term: 'awk END Block', definition: 'Section executing once after all input records have finished streaming.' },
          { term: 'sort -rn', definition: 'Reverse numeric sort placing largest frequency counts first.' }
        ],
        code: `#!/usr/bin/env bash
set -euo pipefail
printf "/pay 500\n/auth 200\n/pay 502\n" | awk '$2 >= 500 { errs[$1]++ } END { for (p in errs) printf "%s failures=%d\n", p, errs[p] }'`,
        expectedOutput: '/pay failures=2',
        lineByLine: [
          { line: 'printf "/pay 500..."', explanation: 'Streams three route telemetry entries.' },
          { line: '$2 >= 500 { errs[$1]++ }', explanation: 'Increments 5xx error counters per endpoint.' },
          { line: 'END { ... }', explanation: 'Prints aggregated summary counts once stream reaches EOF.' }
        ],
        exercise: {
          title: 'Aggregate Error Tally',
          question: 'Count ERR lines per service in "db ERR\\ncache OK\\ndb ERR\\n" via awk to print "db:2".',
          requirements: ['Use single-quoted awk expression', 'Output db:2'],
          starterCode: "#!/usr/bin/env bash\nprintf \"db ERR\\ncache OK\\ndb ERR\\n\" | awk ''",
          hint: "Count with '$2 == \"ERR\" { c[$1]++ } END { for (k in c) printf \"%s:%d\\n\", k, c[k] }'.",
          testCases: [{ input: '', expectedOutput: 'db:2' }],
          solutionCode: `#!/usr/bin/env bash
printf "db ERR\ncache OK\ndb ERR\n" | awk '$2 == "ERR" { c[$1]++ } END { for (k in c) printf "%s:%d\n", k, c[k] }'`,
          solutionExplanation: 'Aggregates per-service failures cleanly in a single pass.'
        },
        mcqs: [
          { q: 'Why run sort before uniq -c?', opts: ['Drops numbers', 'uniq only merges adjacent duplicates', 'Requires uppercase', 'Converts tabs'], ans: 1, exp: 'Sorting aligns matching lines consecutively.' },
          { q: 'Which flags sort numeric counts descending?', opts: ['-u', '-rn', '-k2', '-f'], ans: 1, exp: '-r reverses and -n sorts numerically.' },
          { q: 'When does an awk END block execute?', opts: ['Before line 1', 'Per line', 'Once after all lines finish processing', 'On crash only'], ans: 2, exp: 'END prints final accumulated statistics.' },
          { q: 'Why does single-pass awk crush Bash while loops on huge logs?', opts: ['Uses GPU', 'Avoids shell parsing and fork overhead per line', 'Bash caps 1000 lines', 'Skips RAM'], ans: 1, exp: 'Compiled C loops run orders of magnitude faster.' },
          { q: 'What does sort -u combine?', opts: ['Unzip', 'Sorting plus deduplication', 'Random shuffle', 'Word count'], ans: 1, exp: '-u strips duplicate lines while sorting.' }
        ],
        relatedTopicIds: ['bash-regex-sed-awk', 'bash-interview-prep']
      },
      {
        id: 'bash-interview-prep',
        title: 'Interview Prep: Bash Pitfalls & Internals',
        chapterTitle: 'POSIX vs Bash, Quoting & Fork Cost',
        difficulty: 'Advanced',
        estimatedMinutes: 18,
        subtopics: ['Alpine /bin/sh vs Bash', '"$@" vs "$*"', 'Option injection -- guard', 'Builtin vs fork cost'],
        shortSummary: 'Master system-engineering interview topics covering POSIX portability, option injection defenses, and fork cost.',
        whyImportant: 'Production outages often stem from Alpine sh incompatibility, unquoted arguments, or flag-injection bugs.',
        realWorldUse: 'SRE interviews and hardening containerized entrypoint wrappers across minimal base images.',
        explanation: [
          'Minimal Alpine images link /bin/sh to BusyBox ash, rejecting Bash extensions such as [[ ]], arrays, and process substitution.',
          'Always delimit user-controlled file arguments with -- (rm -f -- "$file") so filenames beginning with a hyphen are never parsed as flags.'
        ],
        howItWorks: 'Check command resolution precedence via type -a, forward arguments via "$@", and separate filenames with --.',
        syntax: 'type -a echo printf test\nrm -f -- "$target"',
        keyRules: [
          'Avoid bashisms inside #!/bin/sh scripts targeting Alpine containers.',
          'Forward command arguments cleanly via "$@" (never unquoted or "$*").',
          'Insert "--" end-of-options guards before dynamic filename arguments.'
        ],
        commonMistakes: [
          'Running rm "$user_file" allows filenames like "-rf" to act as CLI flags.',
          'Expecting [[ ... ]] to run under BusyBox /bin/sh.'
        ],
        terminology: [
          { term: 'Bashism', definition: 'Bash-specific syntax extension unsupported under strict POSIX /bin/sh.' },
          { term: 'End-of-Options (--)', definition: 'CLI marker telling utilities to parse all subsequent arguments strictly as literals, not flags.' }
        ],
        code: `#!/usr/bin/env bash
count_items() {
  local n="$#"
  printf "argc=%d\n" "$n"
}
count_items "one item" "two" "three"`,
        expectedOutput: 'argc=3',
        lineByLine: [
          { line: 'local n="$#"', explanation: 'Reads preserved argument count inside helper.' },
          { line: 'count_items "one item" "two" "three"', explanation: 'Passes 3 arguments keeping internal whitespace intact.' }
        ],
        exercise: {
          title: 'Preserve Quoted Argument Count',
          question: 'Invoke safe_args with "a b" and "c" so echo prints "count=2".',
          requirements: ['Pass two properly quoted arguments', 'Output count=2'],
          starterCode: '#!/usr/bin/env bash\nsafe_args() {\n  echo "count=$#"\n}\nsafe_args ',
          hint: 'Call safe_args "a b" "c".',
          testCases: [{ input: '', expectedOutput: 'count=2' }],
          solutionCode: `#!/usr/bin/env bash
safe_args() {
  echo "count=$#"
}
safe_args "a b" "c"`,
          solutionExplanation: 'Double quotes stop word splitting inside "a b", keeping count equal to 2.'
        },
        mcqs: [
          { q: 'Why do [[ ... ]] scripts fail on Alpine /bin/sh?', opts: ['No root', 'Alpine /bin/sh points to BusyBox POSIX ash lacking Bashisms', 'UTF-16 files', 'Read-only FS'], ans: 1, exp: 'Use #!/usr/bin/env bash (with bash installed) or stick to POSIX [ ].' },
          { q: 'What bug hits rm "$file" when file="-rf"?', opts: ['Syntax error', 'Option injection interpreting filename as command flags', 'Memory leak', 'Recursion'], ans: 1, exp: 'Always pass -- before arbitrary paths: rm -f -- "$file".' },
          { q: 'How do "$@" and "$*" differ?', opts: ['Identical', '"$@" preserves each argument cleanly; "$*" joins all args into one IFS-delimited string', '"$*" splits lines', '"$@" skips $1'], ans: 1, exp: '"$@" preserves argument boundaries.' },
          { q: 'Why are ${var%.txt} expansions dramatically faster than $(basename "$var" .txt) in loops?', opts: ['Disk caching', 'Avoids thousands of fork+exec child process spawns', 'Single threaded', 'Buffered stdout'], ans: 1, exp: 'Builtins and parameter expansions stay inside the shell process.' },
          { q: 'Which command displays whether a command resolves as an alias, keyword, builtin, or disk binary?', opts: ['ls -la', 'type -a cmd', 'env cmd', 'readlink cmd'], ans: 1, exp: 'type -a reveals Bash command lookup precedence.' }
        ],
        relatedTopicIds: ['bash-proj-backup', 'bash-cli-design']
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'bash-proj-1',
    title: 'Strict Production Backup & Pruning Script',
    difficulty: 'Beginner',
    overview: 'Build a fail-fast deployment backup script using strict mode, timestamped naming, flock locking, and EXIT cleanup.',
    objectives: [
      'Enable set -euo pipefail and strict IFS defaults',
      'Create temporary artifacts safely and clean them up via trap EXIT',
      'Guard directory deletion parameters before pruning old backups'
    ],
    requiredConcepts: ['Shebangs & Permissions', 'Strict Mode & Traps', 'Parameter Expansion'],
    steps: [
      'Start with #!/usr/bin/env bash and set -euo pipefail.',
      'Validate backup destination using ${BACKUP_DIR:?} safety check.',
      'Write archive atomically to .part before renaming into final location.',
      'Register trap cleanup EXIT to remove scratch temp directories.'
    ],
    sourceCode: `#!/usr/bin/env bash
set -euo pipefail
STAMP="2026-04-12"
DEST="/var/backups"
ARCHIVE="\${DEST}/db-\${STAMP}.tar.gz"
echo "Backup verified: $ARCHIVE"`,
    expectedResult: 'Backup verified: /var/backups/db-2026-04-12.tar.gz',
    explanation: 'Strict mode plus parameter expansion guards protect automated infrastructure scripts from silent failures and partial archive uploads.',
    extensions: [
      'Add flock -n 9 singleton locking to block overlapping cron executions.',
      'Ship completed archive checksums to object storage via aws s3 cp.'
    ],
    languageLabel: 'Bash'
  },
  {
    id: 'bash-proj-2',
    title: 'Parallel Microservice Health Probe CLI',
    difficulty: 'Intermediate',
    overview: 'Build a CLI tool with getopts configuration that runs concurrent service probes and reports aggregated exit status.',
    objectives: [
      'Parse CLI flags (-t timeout, -v verbose) with getopts and shift',
      'Dispatch asynchronous background checks and collect worker PIDs',
      'Join every PID explicitly so failed probes fail the run'
    ],
    requiredConcepts: ['getopts', 'Arrays & Loops', 'Background Jobs & wait'],
    steps: [
      'Define target endpoints in an indexed Bash array.',
      'Accept flag overrides via getopts while maintaining sensible defaults.',
      'Launch background checks and append $! to pids array.',
      'Await each PID sequentially and summarize service health.'
    ],
    sourceCode: `#!/usr/bin/env bash
set -euo pipefail
TARGETS=("auth:8080" "orders:8081")
pids=()
for t in "\${TARGETS[@]}"; do
  (echo "Healthy $t") & pids+=($!)
done
for p in "\${pids[@]}"; do wait "$p"; done
echo "All probes passed"`,
    expectedResult: `Healthy auth:8080
Healthy orders:8081
All probes passed`,
    explanation: 'Tracking explicit PIDs lets parallel worker pools fail fast instead of silently swallowing non-zero exits under bare wait.',
    extensions: [
      'Limit maximum active workers using wait -n concurrency window.',
      'Emit JSON summary objects via jq -n --arg.'
    ],
    languageLabel: 'Bash'
  },
  {
    id: 'bash-proj-3',
    title: 'Single-Pass Access Log Anomaly Analyzer',
    difficulty: 'Advanced',
    overview: 'Analyze HTTP access logs for 5xx error spikes and top slow routes using streaming awk aggregation and sorted outputs.',
    objectives: [
      'Process large streaming text inputs without per-line shell subshell forks',
      'Aggregate error counts and cumulative durations in awk associative arrays',
      'Sort summaries numerically and safely pass thresholds with -v'
    ],
    requiredConcepts: ['Streams & Pipes', 'awk & sed', 'PIPESTATUS'],
    steps: [
      'Define latency/status thresholds via environment flags.',
      'Pass threshold variables safely using awk -v limit="$THRESHOLD".',
      'Accumulate endpoint counts and compute average response metrics in END block.',
      'Sort output rows descending numerically.'
    ],
    sourceCode: `#!/usr/bin/env bash
set -euo pipefail
LIMIT=500
printf "/api/pay 502 140\n/api/login 200 18\n/api/pay 500 220\n" | awk -v code="$LIMIT" '$2 >= code { err[$1]++; ms[$1]+=$3 } END { for (k in err) printf "%s errs=%d avg=%dms\n", k, err[k], ms[k]/err[k] }'`,
    expectedResult: '/api/pay errs=2 avg=180ms',
    explanation: 'Single-pass awk aggregation executes at C speed without opening intermediate temporary files or spawning grep subshells per line.',
    extensions: [
      'Support compressed .log.gz inputs transparently with gzip -dc.',
      'Send Slack webhook summaries when error rate crosses SLA threshold.'
    ],
    languageLabel: 'Bash'
  }
];

export const batch7BashCourse: { modules: CurriculumModule[]; projects: ProjectItem[] } = {
  modules,
  projects
};
