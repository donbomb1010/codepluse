import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules: CurriculumModule[] = buildRichCourseModules('Git CLI', 'simulated', [
  {
    id: 'git-m1-foundations',
    title: 'Module 1: Git Core Workflow, Staging & Undo Safety',
    description: 'Understand Git three-tree architecture (Working Tree, Staging Index, Commit Object Store), `.gitignore`, diffs, history inspection, and safe restores.',
    topics: [
      {
        id: 'git-basics',
        title: 'Initializing Repositories, Staging & Snapshot Commits',
        chapterTitle: 'Chapter 1: Repositories, Index & Commits',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Working Tree vs Index vs HEAD', 'git init & clone', 'git add selective staging', 'Atomic commit messages'],
        shortSummary: 'Move changes intentionally from your Working Directory through the Staging Index into permanent content-addressed SHA-1 commits.',
        whyImportant: 'Git never tracks diffs blindly by timer — explicit staging ensures half-finished debug logs never slip into shared commit history.',
        realWorldUse: 'Daily software development workflow initializing projects and committing focused logical edits cleanly.',
        explanation: [
          'Every Git repository balances three live zones: your **Working Directory** (files edited on disk), the **Staging Area / Index** (`git add` draft zone choosing exact edits for the next snapshot), and the immutable **Repository History (`.git` object store)** pointed to by `HEAD`.',
          'Each `git commit` records a complete compressed snapshot tree plus parent pointer and author metadata hashed into a 40-char SHA-1 digest (`a1b2c3d...`).'
        ],
        howItWorks: 'Run `git init` (or `git clone`), inspect modifications with `git status`, stage intended files with `git add`, and save an atomic snapshot via `git commit -m "..."`.',
        syntax: 'git init\ngit status -sb\ngit add src/app.ts\ngit commit -m "Initialize core application entry"',
        keyRules: [
          'Always check `git status` before staging so stray temp files stay excluded.',
          'Write imperative present-tense commit subjects ("Add login validation", not "Added stuff").',
          'Keep commits focused around one coherent logical task.'
        ],
        commonMistakes: [
          'Running `git add .` blindly without running `git status` first, accidentally committing `.env` keys or debug backups.',
          'Running `git commit` forgetting `git add`, leaving modified files unstaged and uncommitted.'
        ],
        terminology: [
          { term: 'Staging Area (Index)', definition: 'Draft snapshot index holding changes queued via `git add` for the upcoming commit.' },
          { term: 'HEAD', definition: 'Symbolic pointer indicating the currently checked-out branch reference or commit hash.' },
          { term: 'Snapshot Hash', definition: 'Cryptographic SHA digest uniquely identifying a commit tree, metadata, and ancestry.' }
        ],
        code: `git init -b main\ngit config user.name "Dev User"\ngit config user.email "dev@codepulse.dev"\ngit add README.md\ngit commit -m "chore: bootstrap main branch"`,
        expectedOutput: `Initialized empty Git repository in .git/ (branch main)\n[main (root-commit) 7a9f2c1] chore: bootstrap main branch`,
        lineByLine: [
          { line: 'git init -b main', explanation: 'Creates a fresh `.git` object store naming the initial default trunk `main`.' },
          { line: 'git add README.md', explanation: 'Hashes file blob contents and stages `README.md` into the Index.' },
          { line: 'git commit -m "chore: bootstrap main branch"', explanation: 'Writes permanent tree snapshot and updates `main` ref.' }
        ],
        exercise: {
          title: 'Stage and Commit App Entry',
          question: 'Write the three Git commands to check status (`git status -sb`), stage `src/server.ts`, and commit with message `"feat: add server boot"`.',
          requirements: ['Check short status', 'Stage `src/server.ts` explicitly', 'Commit with exact message'],
          starterCode: `# Check status, stage src/server.ts, and commit\n`,
          hint: 'Use `git status -sb`, `git add src/server.ts`, then `git commit -m "feat: add server boot"`.',
          testCases: [{ input: '', expectedOutput: '[main 4c8d21e] feat: add server boot' }],
          solutionCode: `git status -sb\ngit add src/server.ts\ngit commit -m "feat: add server boot"`,
          solutionExplanation: 'Reviews workspace state first, stages strictly targeted source files, and records a clean atomic commit.'
        },
        mcqs: [
          { q: 'Which Git zone holds edits queued explicitly by `git add` awaiting `git commit`?', opts: ['Remote Origin', 'Staging Area (Index)', 'Stash List', 'Reflog'], ans: 1, exp: 'The Index bridges Working Directory edits and permanent Repository snapshots.' },
          { q: 'What does `HEAD` normally point to when working cleanly on branch `main`?', opts: ['Remote URL', 'The symbolic branch ref `refs/heads/main`', 'Staging cache', 'Ignored files'], ans: 1, exp: '`HEAD` tracks your active checked-out branch (or a raw commit in detached HEAD state).' },
          { q: 'Why verify `git status` before running `git commit`?', opts: ['Faster encryption', 'Reveals unstaged edits, untracked files, or unwanted secrets before permanently committing them', 'Syncs with GitHub', 'Deletes logs'], ans: 1, exp: 'Quick visibility prevents noisy follow-up cleanup commits.' },
          { q: 'Preferred flag on modern `git init` to start repositories with `main` cleanly:', opts: ['`-b main`', '`--hard`', '`--force`', '`-p`'], ans: 0, exp: '`git init -b main` sets initial trunk branch name cleanly.' },
          { q: 'Why split massive edits into small logical commits?', opts: ['Smaller object IDs', 'Enables clean peer diffs, `git bisect` bug isolation, and targeted `git revert` later', 'Skips hooks', 'Requires fewer hashes'], ans: 1, exp: 'Atomic commits dramatically ease code archaeology and safe rollbacks.' }
        ]
      },
      {
        id: 'git-staging-diffs',
        title: 'Patch Staging (`git add -p`) & Inspecting Staged vs Unstaged Diffs',
        chapterTitle: 'Chapter 1: Repositories, Index & Commits',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['git diff (working vs staged)', 'git diff --staged', 'Interactive hunk staging (-p)', 'Splitting mixed edits'],
        shortSummary: 'Compare exact line changes between Working Directory, Staging Index, and `HEAD`, and interactively pick single code hunks via `git add -p`.',
        whyImportant: 'When a bugfix and a formatting cleanup happen side-by-side in one file, patch staging lets you commit them cleanly in two separate commits without losing edits.',
        realWorldUse: 'Leaving local debug logs unstaged while committing purely production feature hunks cleanly.',
        explanation: [
          'Running plain `git diff` compares Working Tree against the Staging Area — showing changes NOT YET staged! Once you run `git add file.ts`, plain `git diff` outputs empty; pass **`git diff --staged`** (or `--cached`) to inspect what will enter the next commit.',
          '**`git add -p`** walks through each edited chunk interactively (`y` stage hunk, `n` skip, `s` split smaller, `e` manually edit hunk lines) so unrelated edits separate effortlessly.'
        ],
        howItWorks: 'Compare Working <-> Index with `git diff`, compare Index <-> `HEAD` with `git diff --staged`, and split files cleanly via `git add -p`.',
        syntax: 'git diff                 # Unstaged edits (Working vs Index)\ngit diff --staged        # Staged edits ready to commit (Index vs HEAD)\ngit add -p src/api.ts    # Interactive hunk selection',
        keyRules: [
          'Always review `git diff --staged` right before running `git commit`.',
          'Never guess why `git diff` prints nothing after `git add` — use `--staged`.',
          'Split unrelated refactors from urgent bugfixes with `git add -p`.'
        ],
        commonMistakes: [
          'Thinking edits vanished because plain `git diff` turns empty immediately after `git add`.'
        ],
        terminology: [
          { term: 'Hunk', definition: 'Contiguous changed line block inside a unified diff with surrounding context lines.' },
          { term: 'Staged Diff (`--staged`)', definition: 'Comparison strictly between the Staging Index and the latest `HEAD` commit.' }
        ],
        code: `git diff src/auth.ts\ngit add -p src/auth.ts\ngit diff --staged --stat\ngit commit -m "fix: enforce token expiry check"`,
        expectedOutput: `1 file changed, 6 insertions(+), 2 deletions(-)\n[main 91d3a4b] fix: enforce token expiry check`,
        lineByLine: [
          { line: 'git diff --staged --stat', explanation: 'Summarizes staged files and +/- line counts already queued in Index vs HEAD.' }
        ],
        exercise: {
          title: 'Audit Both Staged and Full Branch Diffs',
          question: 'Show staged line changes (`git diff --staged`) and summarize files changed against `origin/main` (`git diff --stat origin/main...HEAD`).',
          requirements: ['Inspect Index vs HEAD cleanly', 'Compute triple-dot merge-base diff stat against origin/main'],
          starterCode: `# Compare staged changes, then triple-dot diff stat against origin/main\n`,
          hint: 'Use `git diff --staged` followed by `git diff --stat origin/main...HEAD`.',
          testCases: [{ input: '', expectedOutput: '2 files changed, 14 insertions(+)' }],
          solutionCode: `git diff --staged\ngit diff --stat origin/main...HEAD`,
          solutionExplanation: 'Triple-dot `origin/main...HEAD` isolates strictly changes introduced on your branch since divergence.'
        },
        mcqs: [
          { q: 'Which command displays edits ALREADY staged via `git add` that are queued for the next commit?', opts: ['`git diff`', '`git diff --staged`', '`git log`', '`git show-ref`'], ans: 1, exp: '`git diff --staged` (synonym `--cached`) compares Index vs HEAD.' },
          { q: 'Why does `git add -p file.ts` boost PR cleanliness significantly?', opts: ['Compresses PNGs', 'Lets you stage clean bugfix hunks while leaving temporary debug `console.log` lines unstaged!', 'Deletes remote branches', 'Bypasses tests'], ans: 1, exp: 'Hunk-level staging creates clean, self-contained commits.' },
          { q: 'Difference between `git diff main..feat` vs `git diff main...feat` (triple dot):', opts: ['Identical', 'Triple-dot compares `feat` against the **common ancestor merge-base** (like a GitHub PR diff!), ignoring newer unrelated commits pushed to `main`', 'Double-dot deletes files', 'Triple-dot skips staging'], ans: 1, exp: 'GitHub PR views use triple-dot merge-base semantics.' },
          { q: 'Why did plain `git diff` print empty output right after editing and running `git add app.ts`?', opts: ['Edits deleted', 'Working Directory now matches the Staging Index (`--staged` shows Index vs HEAD)', 'Branch switched', 'Git corrupted'], ans: 1, exp: 'Working Tree equals Index once staged.' },
          { q: 'Interactive prompt choice inside `git add -p` when one displayed diff chunk is too large and bundles two separate edits:', opts: ['`q`', '`s` (split hunk into smaller sub-hunks)', '`k`', '`d`'], ans: 1, exp: '`s` divides multi-gap regions into individual hunks cleanly.' }
        ]
      },
      {
        id: 'git-gitignore-clean',
        title: 'Ignoring Artifacts (`.gitignore`), Untracking Leaked Files & `git clean`',
        chapterTitle: 'Chapter 1: Repositories, Index & Commits',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['.gitignore glob rules', 'git rm --cached untracking', 'git check-ignore debugging', 'git clean -fd dry runs'],
        shortSummary: 'Keep build folders, OS junk, and `.env` secrets permanently ignored — and safely untrack accidentally committed files without deleting them from local disk.',
        whyImportant: 'Adding `.env` to `.gitignore` AFTER already committing `.env` does ZERO effect until you explicitly remove it from Git’s tracking index via `git rm --cached`!',
        realWorldUse: 'Removing `.env` / `dist/` from Git tracking cleanly while preserving local files on disk.',
        explanation: [
          '`.gitignore` applies strictly to **untracked** files! If a teammate already ran `git add .env && git commit`, Git continues tracking `.env` variations forever until untracked with **`git rm --cached .env`** (note `--cached` removes from Index ONLY, keeping local disk intact!).',
          'Use **`git check-ignore -v path`** to debug which ignore rule matched unexpectedly, and preview untracked cleanup with **`git clean -nd`** (`dry run!`) before deleting with `-fd`.'
        ],
        howItWorks: 'Add glob patterns (`node_modules/`, `dist/`, `.env*`), run `git rm --cached` for previously tracked artifacts, and check ignore resolution with `check-ignore -v`.',
        syntax: 'git rm --cached .env      # Keep file on disk, untrack in Git\ngit check-ignore -v file  # Trace exact matching ignore line\ngit clean -nd             # Dry-run untracked file cleanup',
        keyRules: [
          'Always use `git rm --cached` — plain `git rm` deletes the physical file off disk!',
          'Run dry-run `git clean -nd` before destructive `git clean -fdx`.',
          'Remember: untracking `.env` cleans future commits, yet previously pushed secrets STILL sit in old Git history and MUST be rotated immediately!'
        ],
        commonMistakes: [
          'Adding `*.log` to `.gitignore` and expecting already-tracked `server.log` changes to vanish without `git rm --cached`.'
        ],
        terminology: [
          { term: 'Untrack (`git rm --cached`)', definition: 'Removing a path strictly from Git staging/tracking while leaving the physical file untouched on local disk.' },
          { term: 'Dry Run (`-n`)', definition: 'Printing files Git would clean without removing any bytes yet.' }
        ],
        code: `git rm --cached .env\ngit check-ignore -v .env\ngit clean -nd`,
        expectedOutput: `rm '.env'\n.gitignore:3:.env\t.env\nWould remove build/tmp.log`,
        lineByLine: [
          { line: 'git rm --cached .env', explanation: 'Stops Git tracking `.env` from this commit forward while keeping local `.env` intact.' },
          { line: 'git check-ignore -v .env', explanation: 'Verifies exact `.gitignore` file and rule number ignoring `.env`.' }
        ],
        exercise: {
          title: 'Untrack Dist Safely and Preview Cleanup',
          question: 'Untrack already-committed `dist/bundle.js` preserving local file, then dry-run `git clean` across untracked files and directories (`-nd`).',
          requirements: ['Use --cached to preserve local artifact', 'Preview cleanup safely without deleting'],
          starterCode: `# Untrack dist/bundle.js keeping local copy, then dry-run untracked cleanup\n`,
          hint: 'Run `git rm --cached dist/bundle.js` and `git clean -nd`.',
          testCases: [{ input: '', expectedOutput: "rm 'dist/bundle.js'" }],
          solutionCode: `git rm --cached dist/bundle.js\ngit clean -nd`,
          solutionExplanation: 'Safely removes build output from repo tracking and previews untracked workspace cleanup.'
        },
        mcqs: [
          { q: 'Why did Git keep showing diffs for `.env` even AFTER adding `.env` inside `.gitignore`?', opts: ['Wrong filename', '`.gitignore` ONLY affects untracked files; `.env` was already committed earlier — run `git rm --cached .env` first!', 'Cache full', 'Need reboot'], ans: 1, exp: 'Stop tracking existing files with `--cached`, then rotate exposed keys.' },
          { q: 'Difference between `git rm secrets.txt` vs `git rm --cached secrets.txt`:', opts: ['Identical', '`git rm` deletes from Index AND disk permanently; `--cached` removes from Git tracking ONLY leaving disk file intact!', 'Cached deletes remote', 'Both dry run'], ans: 1, exp: 'Essential flag when removing `.env` or IDE folders safely.' },
          { q: 'Command showing exact `.gitignore` line number ignoring `src/gen/out.ts`:', opts: ['`git blame`', '`git check-ignore -v src/gen/out.ts`', '`git log`', '`git show`'], ans: 1, exp: 'Pinpoints global, local `.git/info/exclude`, or nested ignore matches.' },
          { q: 'Flag turning destructive `git clean -fd` into a safe read-only preview first:', opts: ['`-n` (`--dry-run`)', '`-x`', '`-f`', '`--hard`'], ans: 0, exp: 'Always verify `git clean -nd` before permanently deleting untracked directories.' },
          { q: 'If `.env` containing live Stripe keys already hit a public commit earlier, untracking it with `git rm --cached` alone:', opts: ['Protects keys', 'Does NOT erase historical commits (`rotate/revoke those Stripe keys immediately!`)', 'Encrypts history', 'Rewrites GitHub'], ans: 1, exp: 'Git snapshots preserve previous commits even after deletion.' }
        ]
      },
      {
        id: 'git-history-inspect',
        title: 'Navigating History: `git log --graph`, `show`, `blame` & Line Evolution',
        chapterTitle: 'Chapter 1: Repositories, Index & Commits',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['git log --oneline --graph', 'git show <hash>', 'git log -S pickaxe search', 'git blame -L whitespace ignore'],
        shortSummary: 'Investigate codebase history fast using compact graph logs, `git show`, pickaxe string search (`-S`), and line archaeology (`git log -L`).',
        whyImportant: 'Finding *when* and *why* an odd helper constant appeared saves hours compared to blind guessing during debugging.',
        realWorldUse: 'Running `git log -S "RETRY_LIMIT" -p` to locate the exact PR introducing a retry change.',
        explanation: [
          'Skip multi-page walls of raw `git log`: pair **`--oneline --graph --decorate`** to visualize branches concisely. Inspect single commit diffs completely via **`git show <sha>`**.',
          'Need to find WHICH commit added or deleted function `parseToken` anywhere in history? **`git log -S parseToken -p`** (pickaxe search!) locates every commit altering occurrence count of that token, while **`git log -L 10,25:file.ts`** traces a specific line range across renames!'
        ],
        howItWorks: 'Query commit graph summaries first (`log --oneline`), filter by file/author/string (`-S`), and trace individual lines ignoring reformatting (`git blame -w`).',
        syntax: 'git log --oneline --graph -n 10\ngit show a1b2c3d\ngit log -S "MAX_RETRIES" -p',
        keyRules: [
          'Use `git blame -w -C` (`-w` ignores whitespace reformats, `-C` follows copied/moved blocks) so Prettier commits do not mask original authors!',
          'Filter `git log -- <path>` with `--follow` to trace file history seamlessly across renames.'
        ],
        commonMistakes: [
          'Blaming the engineer who ran ESLint whitespace auto-format on line 42 instead of checking `git blame -w` or original commit.'
        ],
        terminology: [
          { term: 'Pickaxe Search (`-S`)', definition: 'Searching all commits whose diff changed the count of a specific string/symbol.' },
          { term: 'Whitespace-Blind Blame (`-w`)', definition: 'Ignoring formatting indentation changes during line authorship lookup.' }
        ],
        code: `git log --oneline --graph -n 5\ngit show 7a9f2c1 --stat\ngit log -S "TOKEN_TTL" --oneline`,
        expectedOutput: `* 7a9f2c1 (HEAD -> main) chore: bootstrap main branch\n README.md | 4 ++++`,
        lineByLine: [
          { line: 'git log --oneline --graph -n 5', explanation: 'Displays concise branch topology and commit summaries.' },
          { line: 'git log -S "TOKEN_TTL" --oneline', explanation: 'Finds exact commits introducing or deleting `TOKEN_TTL`.' }
        ],
        exercise: {
          title: 'Trace Renamed File and Blame Ignoring Formatting',
          question: 'Inspect commit history following renames for `src/auth.ts` (`--follow --oneline`) and run whitespace-safe blame on lines `1,20` (`-w -L 1,20`).',
          requirements: ['Include rename tracking on log', 'Skip whitespace diffs on blame'],
          starterCode: `# Follow rename history of src/auth.ts, then blame lines 1-20 ignoring whitespace\n`,
          hint: 'Use `git log --follow --oneline -- src/auth.ts` and `git blame -w -L 1,20 src/auth.ts`.',
          testCases: [{ input: '', expectedOutput: '81a2c3d rename login.ts -> src/auth.ts' }],
          solutionCode: `git log --follow --oneline -- src/auth.ts\ngit blame -w -L 1,20 src/auth.ts`,
          solutionExplanation: 'Preserves full feature archaeology across file refactors and linter runs.'
        },
        mcqs: [
          { q: 'Which flag makes `git log` trace history seamlessly across file renames (`old.ts -> new.ts`)?', opts: ['`--stat`', '`--follow`', '`--cached`', '`--patch`'], ans: 1, exp: '`git log --follow -- new.ts` tracks rename edges automatically.' },
          { q: 'Best command to locate the exact commit that added or deleted `"MAX_CONN"` anywhere in repository history:', opts: ['`git grep`', '`git log -S "MAX_CONN" -p`', '`git status`', '`git show HEAD`'], ans: 1, exp: 'Pickaxe `-S` searches commit diffs over time (`git grep` searches current snapshot only).' },
          { q: 'Why pass `-w` (`git blame -w`) when checking who authored logic on a line?', opts: ['Faster disk read', 'Skips pure formatting/indentation commits so true logic author surfaces', 'Includes untracked files', 'Deletes remote commits'], ans: 1, exp: 'Filters noisy linter reformat commits cleanly.' },
          { q: 'How do you view full commit metadata AND exact code patch of hash `9f3a1c2`?', opts: ['`git log 9f3a1c2`', '`git show 9f3a1c2`', '`git status`', '`git branch`'], ans: 1, exp: '`git show` displays message, author, date, and unified diff.' },
          { q: 'What separates `path` arguments safely from branch names when paths look ambiguous (`git log main -- main.ts`)?', opts: ['Comma', 'Double-dash `--` separator', 'Semicolon', 'Backslash'], ans: 1, exp: 'Everything after `--` parses strictly as file paths.' }
        ]
      },
      {
        id: 'git-undo-restore',
        title: 'Modern `git restore`: Discarding Local Edits & Unstaging Files Safely',
        chapterTitle: 'Chapter 1: Repositories, Index & Commits',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['git restore <file>', 'git restore --staged <file>', 'git restore --source=HEAD~1', 'Why restore beats overloaded checkout'],
        shortSummary: 'Replace confusing legacy `git checkout` mistakes with explicit `git restore` commands to unstage files or cleanly discard unstaged edits.',
        whyImportant: 'Historically `git checkout` overloaded branch switching AND irreversible file discarding — modern `git restore` separates Index unstaging from disk overwrites clearly.',
        realWorldUse: 'Unstaging an accidental `git add .env` cleanly with `git restore --staged .env`.',
        explanation: [
          'Always distinguish **Unstaging** (keeping your code edits on disk while removing them from `git add`) vs **Discarding** (wiping local Working Directory edits back to Index/`HEAD` — **irreversible!**).',
          'Modern Git separates navigation (`git switch`) from file restoration (`git restore`): **`git restore --staged <file>`** safely unstages without erasing edits, whereas **`git restore <file>`** resets Working Directory bytes back cleanly.'
        ],
        howItWorks: 'Pass `--staged` to roll back only Index staging, omit it to reset Working Tree from Index, or pass `--source=<commit>` to pull older file versions without altering commits.',
        syntax: 'git restore --staged config.json   # Safe unstage (keeps disk edits!)\ngit restore config.json            # WARNING: overwrites disk file from Index!',
        keyRules: [
          'Double-check `git diff` BEFORE running plain `git restore <file>` — discarded uncommitted local edits are NOT saved in `git reflog`!',
          'Use `git restore --staged` first when breaking up bloated staged files safely.'
        ],
        commonMistakes: [
          'Running `git restore .` before verifying unstaged work isn’t needed, permanently wiping unsaved afternoon edits!'
        ],
        terminology: [
          { term: 'Unstaging (`--staged`)', definition: 'Reverting Index state back to `HEAD` while preserving physical Working Tree edits untouched.' },
          { term: 'Detached File Restore (`--source`)', definition: 'Pulling a file snapshot straight from an older commit hash into Working Tree without switching branches.' }
        ],
        code: `git restore --staged secrets.txt\ngit restore --source=HEAD~1 -- src/legacy.ts\ngit status -sb`,
        expectedOutput: `Unstaged 'secrets.txt' while keeping local edits\nRestored 'src/legacy.ts' from HEAD~1`,
        lineByLine: [
          { line: 'git restore --staged secrets.txt', explanation: 'Removes `secrets.txt` from Staging Index while leaving local file bytes intact.' },
          { line: 'git restore --source=HEAD~1 -- src/legacy.ts', explanation: 'Fetches file state directly from parent commit without moving branch pointers.' }
        ],
        exercise: {
          title: 'Safe Unstage vs Working Reset',
          question: 'Unstage `config.json` safely (`--staged`) without losing disk edits, and discard experimental edits inside `sandbox.tmp` (`git restore`).',
          requirements: ['Unstage config.json keeping changes', 'Reset sandbox.tmp back to Index'],
          starterCode: `# Unstage config.json safely, then discard local changes in sandbox.tmp\n`,
          hint: 'Use `git restore --staged config.json` then `git restore sandbox.tmp`.',
          testCases: [{ input: '', expectedOutput: 'M  config.json (unstaged cleanly)' }],
          solutionCode: `git restore --staged config.json\ngit restore sandbox.tmp`,
          solutionExplanation: 'Separates safe unstaging from deliberate working-tree reset cleanly.'
        },
        mcqs: [
          { q: 'You accidentally ran `git add notes.md` and want to unstage it WITHOUT losing the new edits inside `notes.md`. Run:', opts: ['`git restore notes.md`', '`git restore --staged notes.md`', '`git reset --hard`', '`git clean -f`'], ans: 1, exp: '`--staged` resets Index only, keeping Working Tree untouched.' },
          { q: 'Can `git reflog` recover uncommitted edits wiped away by `git restore .` or `git checkout -- .`?', opts: ['Yes always', 'NO — Git only records committed objects/refs in reflog; uncommitted local changes wiped from Working Tree are lost!', 'Yes after push', 'In `.git/trash`'], ans: 1, exp: 'Commit early (`or git stash -u`) before discarding wide diffs.' },
          { q: 'Modern focused Git command split out from legacy `git checkout` specifically for switching branches:', opts: ['`git restore`', '`git switch`', '`git clean`', '`git blame`'], ans: 1, exp: '`git switch` changes branches; `git restore` changes file contents.' },
          { q: 'How to pull an old version of `schema.sql` from commit `abc1234` directly into your Working Directory?', opts: ['`git rebase abc1234`', '`git restore --source=abc1234 -- schema.sql`', '`git merge abc1234`', '`git tag abc1234`'], ans: 1, exp: '`--source` checks out one historical file snapshot cleanly.' },
          { q: 'By default WITHOUT `--staged`, where does `git restore file.ts` copy file contents from?', opts: ['Origin GitHub', 'The Staging Index (or HEAD if unchanged in Index)', 'Trash bin', 'HEAD~2'], ans: 1, exp: 'Restores Working Tree back to match Index.' }
        ]
      }
    ]
  },
  {
    id: 'git-m2-branching-merging',
    title: 'Module 2: Branching, Merging, Remotes & Conflict Resolution',
    description: 'Master lightweight branches, fast-forward vs 3-way merges, remote tracking, resolving merge conflicts cleanly, and annotated release tags.',
    topics: [
      {
        id: 'git-branches-switch',
        title: 'Creating, Switching & Safely Deleting Branches (`git switch`)',
        chapterTitle: 'Chapter 2: Branching & Merging',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Branch as 41-byte commit pointer', 'git switch -c', 'Merged (`-d`) vs Force Delete (`-D`)', 'Remote branch cleanup'],
        shortSummary: 'Create lightweight feature branches cleanly with `git switch -c`, list active pointers, and prune merged branches safely (`-d` vs `-D`).',
        whyImportant: 'Branches keep `main` cleanly deployable across parallel workstreams and cost mere bytes because Git simply stores a SHA reference pointer.',
        realWorldUse: 'Opening `feat/payment-retry` off `main`, merging PR, and cleaning up stale local branches safely.',
        explanation: [
          'Unlike centralized VCS copying entire directories, a Git **branch** is literally one lightweight text file holding a 40-character commit SHA.',
          'Modern **`git switch <branch>`** replaces overloaded `git checkout`: **`git switch -c feat/x`** creates and jumps immediately cleanly. Clean up merged work with **`git branch -d`** (safe: blocks if unmerged!) rather than force-deleting blindly with `-D`.'
        ],
        howItWorks: 'Branch off updated `main`, inspect tracking pointers with `git branch -vv`, switch cleanly with `git switch`, and delete safely via `git branch -d`.',
        syntax: 'git switch -c feat/login    # Create and switch\ngit branch -vv             # List local branches + upstream tracking\ngit branch -d feat/login   # Safe delete only if merged',
        keyRules: [
          'Always ensure `main` is freshly pulled (`git pull`) BEFORE cutting a new `git switch -c` branch.',
          'Prefer `git branch -d` over `-D` so Git warns you before losing unmerged commits.',
          'Keep branch names lowercase slash-grouped (`feat/auth`, `fix/timeout`).'
        ],
        commonMistakes: [
          'Cutting `feat/new-ui` while accidentally standing on an older unmerged `feat/old` branch instead of `main`!'
        ],
        terminology: [
          { term: 'Branch Pointer', definition: 'Named movable reference (`refs/heads/main`) pointing to the tip commit of a line of history.' },
          { term: 'Detached HEAD', definition: 'State where `HEAD` points directly to a raw commit hash instead of a named branch (`commits risk becoming unreachable unless a branch is created!`).' }
        ],
        code: `git switch main\ngit switch -c feat/user-profile\ngit branch -vv\ngit switch main\ngit branch -d feat/user-profile`,
        expectedOutput: `Switched to branch 'main'\nSwitched to a new branch 'feat/user-profile'\nDeleted branch feat/user-profile`,
        lineByLine: [
          { line: 'git switch -c feat/user-profile', explanation: 'Creates a brand-new branch pointer at `main` and switches `HEAD` onto it.' },
          { line: 'git branch -d feat/user-profile', explanation: 'Deletes branch safely after verifying zero unmerged unique commits would orphan.' }
        ],
        exercise: {
          title: 'Branch Recovery After Detached HEAD',
          question: 'Assume you checked out commit `a1b2c3d` into Detached HEAD and made a commit — run `git switch -c recover/wip` and inspect `git branch -v`.',
          requirements: ['Anchor detached commit safely onto a named branch'],
          starterCode: `# Anchor current detached HEAD onto recover/wip and inspect branches\n`,
          hint: 'Use `git switch -c recover/wip` then `git branch -v`.',
          testCases: [{ input: '', expectedOutput: "Switched to a new branch 'recover/wip'" }],
          solutionCode: `git switch -c recover/wip\ngit branch -v`,
          solutionExplanation: 'Creates a named branch ref immediately so commits made in detached HEAD are preserved safely.'
        },
        mcqs: [
          { q: 'Why does creating 100 branches in a 500 MB repo consume almost zero extra disk space?', opts: ['Deletes old files', 'Each Git branch is simply a ~41-byte file storing a 40-char commit SHA pointer!', 'Compresses PNGs', 'Stored only remotely'], ans: 1, exp: 'Objects are shared immutably across branch pointers.' },
          { q: 'Difference between `git branch -d feat` and `git branch -D feat`:', opts: ['Identical', '`-d` refuses deletion if `feat` has unmerged commits (safety net); `-D` forces deletion regardless!', '`-D` deletes remote branch too', '`-d` triggers push'], ans: 1, exp: 'Keep `-d` as your clean daily default.' },
          { q: 'You committed work while in **Detached HEAD** state and want to avoid losing commits upon switching away. Run:', opts: ['`git switch main` immediately', '`git switch -c keep-work` to attach a branch pointer at current `HEAD`!', '`git clean -fd`', '`git reset --hard`'], ans: 1, exp: 'Switching away cleanly without branching orphans detached commits into unreachable reflogs.' },
          { q: 'Which flag shows each local branch alongside its configured upstream tracking status (`[origin/main: ahead 1]`)?', opts: ['`git branch -vv`', '`git status -u`', '`git remote -v`', '`git tag`'], ans: 0, exp: 'Double `-vv` prints tracked upstream divergence clearly.' },
          { q: 'Before starting a new feature branch cleanly (`git switch -c feat/cart`), step one should be:', opts: ['Switch straight from old WIP branch', 'Switch to `main` and pull latest commits so you branch off current trunk!', 'Run `git init`', 'Delete remote'], ans: 1, exp: 'Clean trunk origin avoids dragging unrelated WIP commits into your new PR.' }
        ]
      },
      {
        id: 'git-fastforward-3way',
        title: 'Fast-Forward Merges vs 3-Way Merge Commits (`--no-ff`)',
        chapterTitle: 'Chapter 2: Branching & Merging',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['Fast-Forward pointer slide', '3-Way Merge Base + Commit', '--no-ff feature preservation', 'Squash Merge tradeoffs'],
        shortSummary: 'Distinguish linear Fast-Forward merges, 3-Way Merge commits with two parents, `--no-ff` grouping, and PR `--squash` merges.',
        whyImportant: 'Knowing Fast-Forward vs 3-Way vs Squash clarifies why commit hashes multiply, how PRs revert cleanly, and how commit history stays readable.',
        realWorldUse: 'Configuring repo merge policies (`Squash and Merge` vs `--no-ff` feature bubbles) cleanly.',
        explanation: [
          'If `main` has NOT moved since you branched `feat`, merging `feat` performs a **Fast-Forward**: Git literally slides `main` forward straight onto `feat` with zero merge commit!',
          'If `main` moved too, Git finds the **Merge Base** (common ancestor) and weaves a **3-Way Merge Commit** carrying two parents (`main` + `feat`). Passing **`--no-ff`** forces an explicit merge commit even when linear, grouping feature commits clearly (`or --squash collapses 15 WIP commits into 1 clean PR commit`).'
        ],
        howItWorks: 'Identify common ancestor (`git merge-base A B`), slide pointer forward on linear paths, or generate 3-way commit combining ancestor + both tips.',
        syntax: 'git merge feat/api             # Fast-forward if main is linear, else 3-way\ngit merge --no-ff feat/api     # Preserve explicit feature merge commit\ngit merge --squash feat/api    # Stage combined feature changes into single commit',
        keyRules: [
          'Use `--squash` for messy 20-commit WIP PRs (`"wip"`, `"fix typo"`), or `--no-ff` when keeping individual milestone commits grouped cleanly.',
          'Note `git merge --squash` stages the combined diff WITHOUT creating a commit — you must run `git commit` afterwards (and branch tip stays logically unmerged -> delete with `-D`)!'
        ],
        commonMistakes: [
          'Expecting `git merge --squash feat` to automatically create a commit and record `feat` as merged for `git branch -d` (`it intentionally leaves Staging Index ready for your commit!`).'
        ],
        terminology: [
          { term: 'Fast-Forward Merge', definition: 'Linear branch pointer advance performed when target branch holds zero newer commits since divergence.' },
          { term: '3-Way Merge Base', definition: 'Lowest common ancestor commit used by Git to compare changes from both diverged branches cleanly.' }
        ],
        code: `git merge-base main feat/payments\ngit merge --no-ff feat/payments -m "Merge PR #42: add payment webhooks"\ngit log --oneline --graph -n 4`,
        expectedOutput: `Merge made by the 'ort' strategy.\n*   8b2f109 (HEAD -> main) Merge PR #42: add payment webhooks`,
        lineByLine: [
          { line: 'git merge --no-ff feat/payments ...', explanation: 'Records an explicit two-parent merge commit even if `main` lacked intervening commits.' }
        ],
        exercise: {
          title: 'Squash Merge and Commit Cleanly',
          question: 'Combine all WIP commits from `feat/ui-polish` into `main` as a single clean squashed commit `"feat: polish profile cards"` (`--squash` + `commit`).',
          requirements: ['Use --squash on target branch', 'Commit combined staged Index'],
          starterCode: `# Squash-merge feat/ui-polish into main, then commit cleanly\n`,
          hint: 'Run `git merge --squash feat/ui-polish` then `git commit -m "feat: polish profile cards"`.',
          testCases: [{ input: '', expectedOutput: '[main 2f9d11a] feat: polish profile cards' }],
          solutionCode: `git merge --squash feat/ui-polish\ngit commit -m "feat: polish profile cards"`,
          solutionExplanation: 'Produces clean single-commit trunk history while discarding noisy intermediate WIP logs.'
        },
        mcqs: [
          { q: 'When does `git merge feat` automatically execute a **Fast-Forward** (unless blocked by `--no-ff`)?', opts: ['Always on Friday', 'When `main` has ZERO new commits since `feat` branched off (`feat` is strictly ahead linearly)', 'When files match', 'When conflicts exist'], ans: 1, exp: 'Pointer `main` simply steps forward without creating a 2-parent node.' },
          { q: 'What are the three commits Git inspects during a **3-Way Merge**?', opts: ['Last 3 commits on `main`', '**Merge Base (common ancestor)**, `HEAD` tip, and incoming branch tip!', 'Only tip and Index', 'Tag commits'], ans: 1, exp: 'Comparing both tips against their common ancestor distinguishes additions from intentional deletions!' },
          { q: 'What happens right after running `git merge --squash feat/x`?', opts: ['Push triggers', 'Combined edits sit STAGED in Index waiting for you to run `git commit` manually!', 'Deletes `feat/x`', 'Creates 2 parents'], ans: 1, exp: 'Squash skips recording a merge parent link, requiring final commit.' },
          { q: 'Why do teams pass `git merge --no-ff feat/x` intentionally?', opts: ['Skips conflicts', 'Creates an explicit 2-parent merge bubble preserving all feature commits grouped for clean 1-command `git revert -m 1`!', 'Squashes to 0 commits', 'Faster clone'], ans: 1, exp: 'Reverting one merge commit undoes the entire multi-commit feature cleanly.' },
          { q: 'Default modern merge algorithm powering recent Git versions:', opts: ['Recursive legacy', '`ort` (Ostensibly Recursive Twin — faster & cleaner on renames)', 'Tarjan', 'QuickSort'], ans: 1, exp: '`ort` replaced legacy `recursive` with major speed and correctness gains.' }
        ]
      },
      {
        id: 'git-pull-merge-conflicts',
        title: 'Fetching, Pulling & Resolving Merge Conflicts Without Panic',
        chapterTitle: 'Chapter 2: Branching & Merging',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['git fetch vs git pull', 'Reading conflict markers', 'git merge --abort escape', 'git checkout --ours / --theirs'],
        shortSummary: 'Fetch remote updates safely without auto-merging blindly, understand conflict markers (`<<<<<<<` / `=======` / `>>>>>>>`), and resolve or cleanly `--abort` conflicted merges.',
        whyImportant: 'Blindly choosing "Accept Current" or leaving broken `>>>>>>>` conflict markers in `.json`/`.ts` files causes production outages immediately.',
        realWorldUse: 'Syncing feature branches cleanly against updated `origin/main` and verifying tests after every conflict resolution.',
        explanation: [
          '**`git fetch`** safely downloads remote commits into `origin/main` **without touching your Working Tree or branches**, letting you inspect incoming changes (`git log HEAD..origin/main`). **`git pull`** runs `fetch` + immediate `merge` (or `--rebase`).',
          'When two commits edit overlapping lines, Git writes `<<<<<<< HEAD` (your current lines), `=======`, `>>>>>>> origin/main` (incoming lines). Edit the file into clean final logic, delete ALL three marker lines, run tests, `git add <file>`, and `git commit` (or escape cleanly anytime with **`git merge --abort`**!).'
        ],
        howItWorks: 'Fetch first (`git fetch origin`), merge `origin/main`, inspect unmerged paths via `git status`, fix files removing markers cleanly, test, `git add`, and finish `git commit --no-edit`.',
        syntax: 'git fetch origin\ngit merge origin/main\n# On conflict: edit files -> git add fixed.ts -> git commit --no-edit\n# Panic abort: git merge --abort',
        keyRules: [
          'Use `git merge --abort` (or `git rebase --abort`) anytime a conflict looks messy to jump straight back to clean pre-merge state!',
          'NEVER blindly accept `--ours` or `--theirs` across code files unless replacing opaque binary/lock files regenerated afterwards (`run npm install cleanly on lockfile conflicts!`).',
          'Run automated build/lint/tests right after fixing any merge conflict BEFORE committing.'
        ],
        commonMistakes: [
          'Checking in un-deleted `<<<<<<< HEAD` markers OR manually hand-hashing `package-lock.json` integrity blobs instead of re-running `npm install`!'
        ],
        terminology: [
          { term: '`git fetch` vs `git pull`', definition: '`fetch` safely updates `origin/*` refs read-only; `pull` fetches AND immediately merges/rebases into your current checked-out branch.' },
          { term: 'Conflict Resolution Cycle', definition: 'Edit file keeping valid logic -> strip markers -> run tests -> `git add` marks resolved -> `git commit`.' }
        ],
        code: `git fetch origin\ngit merge origin/main\ngit add src/routes.ts\ngit diff --check\ngit commit --no-edit`,
        expectedOutput: `Conflict resolved in src/routes.ts\n[feat/api 3d7e410] Merge remote-tracking branch 'origin/main'`,
        lineByLine: [
          { line: 'git diff --check', explanation: 'Scans Working Tree for leftover conflict markers and trailing whitespace defects before committing!' }
        ],
        exercise: {
          title: 'Clean Escape vs Lockfile Regeneration',
          question: 'Resolve a `package-lock.json` merge conflict cleanly by checking out `--theirs`, regenerating exact hashes, staging `package-lock.json`, and checking `git diff --check`.',
          requirements: ['Take base lockfile cleanly', 'Restage after resolution and check markers'],
          starterCode: `# Accept origin lockfile, mark resolved with add, check for stray markers\n`,
          hint: 'Run `git checkout --theirs package-lock.json`, `git add package-lock.json`, then `git diff --check`.',
          testCases: [{ input: '', expectedOutput: 'Resolved package-lock.json with 0 leftover markers' }],
          solutionCode: `git checkout --theirs package-lock.json\ngit add package-lock.json\ngit diff --check`,
          solutionExplanation: 'Prevents corrupted hand-edited JSON inside large auto-generated lockfiles before running `npm install`.'
        },
        mcqs: [
          { q: 'Safest command to download teammates’ new remote commits cleanly and inspect them BEFORE touching your current local branch:', opts: ['`git pull --force`', '`git fetch origin` (updates `origin/*` refs strictly without altering local branches)', '`git push`', '`git reset --hard`'], ans: 1, exp: 'Read-only `fetch` prevents surprise broken merges mid-work.' },
          { q: 'You ran `git merge origin/main`, saw 12 unexpected complex conflicts across files you thought were clean, and want out back to exact prior state:', opts: ['Delete `.git`', 'Run **`git merge --abort`**', 'Run `git commit`', 'Run `git push`'], ans: 1, exp: '`--abort` restores every file smoothly to before the merge ran.' },
          { q: 'Which useful built-in Git command verifies BEFORE committing that zero leftover `<<<<<<<` conflict markers or stray whitespace remain?', opts: ['`git branch`', '`git diff --check`', '`git tag`', '`git init`'], ans: 1, exp: 'Exits non-zero if any conflict marker remains anywhere in staged/working diffs!' },
          { q: 'During `git merge`, what does `<<<<<<< HEAD` represent vs `>>>>>>> origin/main`?', opts: ['Always opposite order', '`HEAD` holds YOUR current branch lines; below `=======` down to `>>>>>>>` sits the incoming branch!', 'Deleted cache', 'Stage vs Disk'], ans: 1, exp: '(Remember: during **REBASE**, `HEAD` temporarily switches onto upstream `origin/main` first, flipping `--ours`/`--theirs` meaning!).' },
          { q: 'Best practice resolving a massive 3,000-line `package-lock.json` conflict:', opts: ['Hand-edit 500 `sha512` hashes', 'Checkout clean lockfile, re-run `npm install` (or pnpm/yarn) so the package manager regenerates valid deterministic hashes cleanly, then `git add`', 'Delete `package.json`', 'Commit conflict markers'], ans: 1, exp: 'Tool regeneration guarantees structural validity.' }
        ]
      },
      {
        id: 'git-remotes-fetch-pull',
        title: 'Remotes, Upstream Tracking (`-u`), Fork Upstreams & Pruning',
        chapterTitle: 'Chapter 2: Branching & Merging',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['origin vs upstream fork remotes', 'git push -u tracking', 'git fetch --prune stale refs', 'pull.rebase config'],
        shortSummary: 'Connect multiple remotes cleanly (`origin` + OSS `upstream`), link tracking branches (`-u`), and prune deleted remote branches automatically.',
        whyImportant: 'Open-source contributors routinely confuse pushing to `upstream` vs their own `origin` fork, or keep dozens of stale `origin/deleted-feat` refs forever without `--prune`.',
        realWorldUse: 'Syncing an open-source fork cleanly from `upstream/main` and pushing feature PRs to `origin`.',
        explanation: [
          'Remotes are simply bookmarked URLs: `origin` typically points to your own GitHub repo/fork, while **`upstream`** bookmarks the original parent open-source project so you pull updates with `git fetch upstream` cleanly.',
          'First push on a fresh local branch fails until paired with **`git push -u origin feat/x`** (remembering remote tracking link for future bare `git push`/`git pull`). Add **`--prune` (`-p`)** on `git fetch` to sweep deleted remote branches locally.'
        ],
        howItWorks: 'Inspect remotes via `git remote -v`, bind branch upstreams cleanly with `git push -u origin <branch>`, and keep local tracking views tidy via `git fetch --prune`.',
        syntax: 'git remote add upstream https://github.com/org/repo.git\ngit fetch --all --prune\ngit push -u origin feat/oauth',
        keyRules: [
          'Always pass `-u` (`--set-upstream`) on your first push of a new branch.',
          'Configure `git config --global fetch.prune true` so dead merged remote branches disappear automatically from `git branch -r`.'
        ],
        commonMistakes: [
          'Running `git remote add origin` when `origin` already exists (`error: remote origin already exists` — use `git remote set-url origin <url>` instead!).'
        ],
        terminology: [
          { term: 'Upstream Tracking Branch', definition: 'Configured local-to-remote association (`origin/main`) powering bare `git status`, `git pull`, and `git push` ahead/behind counts.' },
          { term: 'Prune (`--prune`)', definition: 'Removing stale local `refs/remotes/origin/*` pointers whose remote branches were already deleted on GitHub.' }
        ],
        code: `git remote -v\ngit remote add upstream https://github.com/donbomb1010/codepluse.git\ngit fetch --all --prune\ngit push -u origin feat/batch7`,
        expectedOutput: `Fetching origin\nFetching upstream\nbranch 'feat/batch7' set up to track 'origin/feat/batch7'.`,
        lineByLine: [
          { line: 'git fetch --all --prune', explanation: 'Fetches both `origin` and `upstream` concurrently while deleting stale remote tracking refs.' }
        ],
        exercise: {
          title: 'Fix Origin URL Without Removing Remote',
          question: 'Update an existing `origin` remote URL cleanly to `https://github.com/team/app.git` (`set-url`) and verify with `git remote -v`.',
          requirements: ['Use `set-url` instead of failing `add`'],
          starterCode: `# Update existing origin remote URL cleanly and list remotes\n`,
          hint: 'Run `git remote set-url origin https://github.com/team/app.git` then `git remote -v`.',
          testCases: [{ input: '', expectedOutput: 'origin\thttps://github.com/team/app.git (fetch)' }],
          solutionCode: `git remote set-url origin https://github.com/team/app.git\ngit remote -v`,
          solutionExplanation: 'Swaps HTTPS <-> SSH or moved organization URLs seamlessly without breaking tracking branches.'
        },
        mcqs: [
          { q: 'Command updating the URL of an EXISTING `origin` remote from HTTPS to SSH without deleting tracking setups:', opts: ['`git remote add origin ...`', '`git remote set-url origin git@github.com:...`', '`git clone`', '`git switch`'], ans: 1, exp: '`set-url` edits existing bookmarks cleanly.' },
          { q: 'Why pass `-u` on `git push -u origin feat/x` for a brand-new branch?', opts: ['Uploads faster', 'Establishes upstream tracking (`feat/x -> origin/feat/x`) so future `git push`, `git pull`, and ahead/behind counts work automatically!', 'Bypasses branch rules', 'Signs commit'], ans: 1, exp: 'Also configures `push.autoSetupRemote true` globally in modern Git >= 2.37!' },
          { q: 'What does `git fetch --prune` clean up safely?', opts: ['Deletes unmerged local commits', 'Deletes obsolete local `origin/*` tracking pointers whose branches were already deleted on the server', 'Wipes `.gitignore`', 'Removes stashes'], ans: 1, exp: 'Never deletes your own local branches or commits — strictly cleans stale remote pointers.' },
          { q: 'Standard remote naming convention when cloning your personal GitHub fork of a popular library:', opts: ['Both named `origin`', '`origin` = YOUR personal fork; `upstream` = the original canonical library repo', '`origin` = local folder', '`main` = remote'], ans: 1, exp: 'Clear convention prevents mixing fork pushes with parent updates.' },
          { q: 'Enabling `git config pull.rebase true` changes `git pull` behavior to:', opts: ['Force overwrite remote', 'Fetch then rebase local unpushed commits cleanly atop `origin/branch` instead of creating noisy merge commits!', 'Delete local work', 'Skip fetch'], ans: 1, exp: 'Keeps local branch updates crisp and linear.' }
        ]
      },
      {
        id: 'git-tags-releases',
        title: 'Release Versioning: Lightweight vs Annotated Git Tags (`v1.2.0`)',
        chapterTitle: 'Chapter 2: Branching & Merging',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Annotated (-a -m) vs Lightweight Tags', 'GPG/SSH Signed Tags (-s)', 'Pushing Single Tags vs --tags', 'git describe versions'],
        shortSummary: 'Pin permanent production release markers (`v2.4.0`) cleanly using Annotated Tags (`-a`) pushed explicitly to CI/CD release triggers.',
        whyImportant: 'Branches move forward on new commits; Releases require immutable annotated tags carrying tagger metadata, timestamps, and release notes cleanly triggering CI pipelines.',
        realWorldUse: 'Cutting production SemVer releases (`git tag -a v3.0.0 -m "..." && git push origin v3.0.0`) triggering GitHub Releases.',
        explanation: [
          '**Lightweight Tags** (`git tag v1.0`) create just a raw bare pointer like an unmoving branch. **Annotated Tags (`git tag -a v1.0 -m "Release"`)** write a full checksummed Git tag object recording author, timestamp, release message, and optional GPG/SSH signature — required by `git describe` and standard release pipelines!',
          'Tags do NOT push automatically with `git push`! Push single tags deliberately (`git push origin v3.0.0`) rather than blasting experimental local tags with `--tags`.'
        ],
        howItWorks: 'Verify green CI on target commit, create annotated tag via `git tag -a`, inspect tag metadata via `git show v3.0.0`, and push exact tag ref cleanly.',
        syntax: 'git tag -a v2.1.0 -m "Release v2.1.0"\ngit push origin v2.1.0       # Push strictly this release tag!\ngit describe --tags --always # Print tag + commit offset',
        keyRules: [
          'Always use **Annotated Tags (`-a`)** for shared releases, keeping lightweight tags strictly local/throwaway.',
          'Push individual release tags (`git push origin v2.1.0`) instead of `git push --tags` to avoid triggering unintended workflows on scratch tags.',
          'Never move a published public SemVer tag onto a different commit (`ship v2.1.1 instead!`).'
        ],
        commonMistakes: [
          'Wondering why CI release workflow didn’t fire after pushing `main` — forgetting tags require an explicit `git push origin v1.x.x`!'
        ],
        terminology: [
          { term: 'Annotated Tag', definition: 'Full signed/timestamped Git object storing release author, date, and description pointing to a release commit.' },
          { term: '`git describe`', definition: 'Deriving human build labels (`v2.1.0-4-g8a1b2c`) from the nearest reachable annotated tag.' }
        ],
        code: `git tag -a v2.1.0 -m "Release v2.1.0: checkout improvements"\ngit show v2.1.0 --no-patch\ngit push origin v2.1.0`,
        expectedOutput: `tag v2.1.0\nTagger: Dev User\n* [new tag] v2.1.0 -> v2.1.0`,
        lineByLine: [
          { line: 'git tag -a v2.1.0 -m "..."', explanation: 'Creates a full checksummed annotated tag object at `HEAD`.' },
          { line: 'git push origin v2.1.0', explanation: 'Publishes strictly `v2.1.0` cleanly without pushing private scratch tags.' }
        ],
        exercise: {
          title: 'Retire and Recreate an Unpublished Local Tag Safely',
          question: 'Notice an unpushed typo tag `v2.1.0-typo`, delete it locally (`-d`), and tag current commit properly as `v2.1.1`.',
          requirements: ['Delete local mistake tag', 'Create clean annotated v2.1.1 tag'],
          starterCode: `# Remove unpublished v2.1.0-typo locally, create annotated tag v2.1.1\n`,
          hint: 'Use `git tag -d v2.1.0-typo` and `git tag -a v2.1.1 -m "Release v2.1.1"`.',
          testCases: [{ input: '', expectedOutput: "Deleted tag 'v2.1.0-typo'" }],
          solutionCode: `git tag -d v2.1.0-typo\ngit tag -a v2.1.1 -m "Release v2.1.1"`,
          solutionExplanation: 'Fixes accidental unpushed local tags smoothly before release broadcast.'
        },
        mcqs: [
          { q: 'Why do production release pipelines require **Annotated Tags (`git tag -a`)** over lightweight tags?', opts: ['No compression', 'Annotated tags store tagger identity, release date, changelog message, signatures, and work cleanly with `git describe`!', 'Lightweight breaks clones', 'Faster checkout'], ans: 1, exp: 'Full objects provide full auditability and cryptographic signing.' },
          { q: 'You created `git tag -a v1.4.0` locally and ran plain `git push origin main`. Why does GitHub still show zero tags?', opts: ['GitHub down', '`git push` does NOT push tags automatically; run `git push origin v1.4.0` explicitly!', 'Must merge again', 'Wrong message'], ans: 1, exp: 'Explicit tag pushing prevents leaking local temporary bookmarks.' },
          { q: 'Why avoid moving an ALREADY-published public tag `v1.4.0` after noticing a small typo bug?', opts: ['Syntax forbidden', 'Downstream caches, Go/npm resolvers, and builds pinning `v1.4.0` break checksums/trust — cut `v1.4.1` cleanly!', 'Uses extra disk', 'Deletes branch'], ans: 1, exp: 'Immutable public releases keep dependency tooling trustworthy.' },
          { q: 'Output style of `git describe --tags` 3 commits past `v2.0.0`:', opts: ['`main~3`', '`v2.0.0-3-g<shortsha>`', '`HEAD+3`', '`0.0.0`'], ans: 1, exp: 'Cleanly stamps build version banners inside CI artifacts.' },
          { q: 'Safer than `git push --tags` when shipping one single verified build:', opts: ['`git push --force`', '`git push origin v2.1.0` (exact single tag push)', '`git clean -f`', '`git tag -d`'], ans: 1, exp: 'Avoids blasting accidental scratch tags onto production CI.' }
        ]
      }
    ]
  },
  {
    id: 'git-m3-rewriting-recovery',
    title: 'Module 3: Rebase, Stash, Cherry-Pick, Reset, Revert & Reflog',
    description: 'Clean commit history with interactive rebase, juggle context shifts with stash/cherry-pick, distinguish public revert vs private reset, and recover lost work via reflog.',
    topics: [
      {
        id: 'git-rebase-interactive',
        title: 'Linear History & Interactive Rebase (`rebase -i`, `--force-with-lease`)',
        chapterTitle: 'Chapter 3: Rewriting History & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['pick / squash / fixup / reword', 'Golden Rule of Rebasing (never shared!)', 'git push --force-with-lease vs --force', 'rebase --onto'],
        shortSummary: 'Replay unpushed feature commits neatly onto updated `main` and polish noisy WIP commits via `git rebase -i` before PR review — safely updating your fork with `--force-with-lease`.',
        whyImportant: 'Rebasing shared public `main` breaks every teammate’s pull (`Golden Rule`), whereas rebasing your private PR branch cleanly makes reviews 5x easier — and `--force-with-lease` blocks clobbering peer pushes.',
        realWorldUse: 'Squashing 5 WIP commits cleanly with `git rebase -i HEAD~5` before force-with-lease pushing a solo PR.',
        explanation: [
          '**`git rebase main`** lifts your unpushed feature commits, replays them one-by-one cleanly on top of current `main` (generating brand-new commit SHAs!), delivering linear zero-noise history. **`git rebase -i HEAD~4`** opens a plan letting you `reword` messages, `squash` commits, or `drop` junk!',
          '**Golden Rule**: NEVER rebase commits already pushed to a shared team branch (`main`, `develop`). On your own personal PR branch after rebasing, ALWAYS use **`--force-with-lease`** instead of raw `--force` so Git aborts if anyone else pushed commits to that branch while you worked!'
        ],
        howItWorks: 'Update `main`, run `git rebase main` (fixing conflicts sequentially per replayed commit, then `git rebase --continue`), or reorder/squash commits with `rebase -i`.',
        syntax: 'git rebase -i HEAD~3           # Reword/squash/fixup last 3 commits\ngit push --force-with-lease    # Safe overwrite checking remote SHA first!',
        keyRules: [
          'Obey the **Golden Rule**: never rebase public shared commits others pulled from.',
          'ALWAYS use `--force-with-lease` instead of bare `--force` when updating rebased PRs.',
          'Abort messy conflicted rebases immediately with `git rebase --abort`.'
        ],
        commonMistakes: [
          'Running `git push --force` blindly, silently overwriting a teammate’s CI lint commit pushed 2 minutes earlier!'
        ],
        terminology: [
          { term: 'Interactive Rebase (`-i`)', definition: 'Editing commit list before replay using `pick`, `reword`, `squash`, `fixup`, or `drop`.' },
          { term: '`--force-with-lease`', definition: 'Safer force-push checking that remote branch still points to the last SHA you fetched locally before rewriting.' }
        ],
        code: `git fetch origin\ngit rebase origin/main\ngit rebase --continue\ngit push --force-with-lease origin feat/clean-pr`,
        expectedOutput: `Successfully rebased and updated refs/heads/feat/clean-pr.\n + 91a2..4c8d feat/clean-pr -> feat/clean-pr (forced update)`,
        lineByLine: [
          { line: 'git rebase origin/main', explanation: 'Replays unpushed local feature commits atop current `origin/main`.' },
          { line: 'git push --force-with-lease origin feat/clean-pr', explanation: 'Replaces rebased PR commits safely ONLY if remote wasn’t modified unexpectedly.' }
        ],
        exercise: {
          title: 'Cleanly Replay Unpushed Branch & Abort Test',
          question: 'Rebase local branch `feat/billing` onto `HEAD~3` interactively (`-i HEAD~3`), and show the safe force-push command pushing rewritten PR commits.',
          requirements: ['Use interactive rebase over last 3 commits', 'Push safely using `--force-with-lease`'],
          starterCode: `# Start interactive rebase of last 3 commits, then push cleanly with lease\n`,
          hint: 'Use `git rebase -i HEAD~3` followed by `git push --force-with-lease`.',
          testCases: [{ input: '', expectedOutput: 'Successfully rebased and updated refs/heads/feat/billing.' }],
          solutionCode: `git rebase -i HEAD~3\ngit push --force-with-lease`,
          solutionExplanation: 'Squashes noisy commits cleanly and guards against overwriting concurrent remote updates.'
        },
        mcqs: [
          { q: 'Why MUST `--force-with-lease` ALWAYS replace bare `--force` after rebasing a PR?', opts: ['Skips auth', 'Verifies the remote tip matches your last fetched commit so you never accidentally erase a teammate’s new commit!', 'Compresses objects', 'Bypasses branch rules'], ans: 1, exp: 'Prevents blind overwrite races cleanly.' },
          { q: 'The **Golden Rule of Rebasing** forbids rebasing commits that:', opts: ['Have failing tests', 'Were ALREADY pushed onto a shared branch (`main`) others based their work on!', 'Contain < 3 files', 'Use TypeScript'], ans: 1, exp: 'Rewriting shared history forces painful diverging conflicts across every teammate clone.' },
          { q: 'Interactive rebase keyword merging commit changes silently into the previous commit while DISCARDING its duplicate commit message:', opts: ['`reword`', '`fixup` (`squash` opens editor combining messages; `fixup` drops minor message automatically)', '`pick`', '`drop`'], ans: 1, exp: '`fixup` tidies `"fix typo"` commits cleanly.' },
          { q: 'Midway through rebasing 5 commits onto `main`, notice `--ours` vs `--theirs`: which branch is `HEAD` (ours) during a rebase?', opts: ['Your PR branch', 'The **target base branch (`main`)** you are replaying ONTO — flipped opposite of `git merge`!', 'Remote tag', 'Stash'], ans: 1, exp: 'Git checks out `main` first then replays your commits on top sequentially!' },
          { q: 'Immediate safe undo command if an interactive rebase gets tangled in conflicts:', opts: ['`git merge --abort`', '`git rebase --abort`', '`git clean -fdx`', '`git push -f`'], ans: 1, exp: 'Restores original pre-rebase branch head immediately.' }
        ]
      },
      {
        id: 'git-stash-cherrypick',
        title: 'Context Switching (`git stash -u`) & Selective `cherry-pick`',
        chapterTitle: 'Chapter 3: Rewriting History & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['git stash push -u -m', 'git stash pop vs apply', 'git cherry-pick <sha>', 'Multiple stashes management'],
        shortSummary: 'Shelve work-in-progress including untracked files (`git stash -u -m`) for urgent context switches, and port targeted hotfix commits across release branches via `cherry-pick`.',
        whyImportant: 'Plain `git stash` skips untracked new files cleanly! Meanwhile, `cherry-pick` saves urgent hotfix backports without merging unfinished feature code.',
        realWorldUse: 'Stashing half-written UI edits with `git stash push -u -m "wip nav"` to cherry-pick a crash fix cleanly onto `release/v2`.',
        explanation: [
          '**`git stash push -u -m "note"`** saves both tracked modifications AND newly created **untracked (`-u`)** files neatly onto a descriptive stack so you switch branches cleanly. Use `git stash pop` (applies and deletes top entry on clean apply) or `apply` (keeps stash intact).',
          '**`git cherry-pick <commitSha>`** extracts ONE exact commit diff from anywhere and replays it cleanly as a new commit on your current branch (`pass -x to append "(cherry picked from commit ...)" traceability!`).'
        ],
        howItWorks: 'Always name stashes (`-m`) and include `-u` for new untracked files; list stashes via `git stash list`, and backport hotfixes cleanly using `git cherry-pick -x <sha>`.',
        syntax: 'git stash push -u -m "wip: stripe retry"   # Tracks new files too!\ngit stash pop                              # Apply & drop top if clean\ngit cherry-pick -x 9f3a2c1                 # Replay 1 commit cleanly with reference',
        keyRules: [
          'Include **`-u`** on `git stash push` whenever you added brand-new untracked files.',
          'Never keep 12 unnamed stashes rotting for months — commit temporary WIP branches cleanly instead for long tasks.',
          'Pass `-x` on `git cherry-pick` to release branches so audits trace back straight to the original `main` fix commit.'
        ],
        commonMistakes: [
          'Running bare `git stash` with a newly created `newHelper.ts` file, expecting it stashed while `newHelper.ts` stays left behind on disk when switching branches!'
        ],
        terminology: [
          { term: 'Untracked Stash (`-u`)', definition: 'Saving modified tracked files AND brand-new untracked files together on the stash stack.' },
          { term: 'Cherry-Pick (`-x`)', definition: 'Replaying a single chosen commit onto another branch cleanly with a recorded source hash note.' }
        ],
        code: `git stash push -u -m "wip: dashboard filter"\ngit switch main\ngit cherry-pick -x 4b7c9d2\ngit switch feat/dash\ngit stash pop`,
        expectedOutput: `Saved working directory and index state On feat/dash: wip: dashboard filter\n[main 6e1a8f0] fix: prevent NaN total (cherry picked from commit 4b7c9d2)`,
        lineByLine: [
          { line: 'git stash push -u -m "wip: dashboard filter"', explanation: 'Shelve both edited and brand-new untracked files cleanly with clear label.' },
          { line: 'git cherry-pick -x 4b7c9d2', explanation: 'Backports single fix commit onto `main` recording provenance cleanly.' }
        ],
        exercise: {
          title: 'Named Untracked Stash & Selective Index Apply',
          question: 'Save local WIP including untracked files (`-u`) labeled `"auth-debug"`, inspect `git stash list`, then drop ONLY cleanly after verifying (`apply` then `drop`).',
          requirements: ['Use modern `push -u -m` syntax', 'Inspect stash list explicitly'],
          starterCode: `# Stash with -u and message "auth-debug", then list stashes\n`,
          hint: 'Run `git stash push -u -m "auth-debug"` followed by `git stash list`.',
          testCases: [{ input: '', expectedOutput: 'stash@{0}: On main: auth-debug' }],
          solutionCode: `git stash push -u -m "auth-debug"\ngit stash list`,
          solutionExplanation: 'Named `-u` stashes prevent accidentally losing untracked WIP files during context swaps.'
        },
        mcqs: [
          { q: 'Why did new file `helper.ts` remain floating in your folder after running plain `git stash`?', opts: ['Git bug', 'Plain `git stash` skips untracked files unless passed `-u` (`--include-untracked`)!', 'Filename too short', 'Needs root'], ans: 1, exp: 'Use `git stash push -u -m "msg"` cleanly.' },
          { q: 'Difference between `git stash pop` vs `git stash apply`:', opts: ['Identical', '`pop` applies AND deletes the stash entry if clean; `apply` applies edits while leaving stash intact on stack', 'Apply deletes branch', 'Pop skips untracked'], ans: 1, exp: 'Notice `pop` keeps the stash if a conflict stops clean merge!' },
          { q: 'Urgent bugfix commit `c8f219a` landed on `main`, and you need ONLY that single fix on `release/v2` cleanly:', opts: ['`git merge main` (pulls unreleased features!)', '`git cherry-pick -x c8f219a`', '`git rebase main`', '`git clean -fd`'], ans: 1, exp: 'Selective backporting avoids leaking half-built work onto stable releases.' },
          { q: 'What does `-x` add automatically during `git cherry-pick -x <sha>`?', opts: ['Deletes original branch', 'Appends `"(cherry picked from commit <sha>)"` into commit message for audit trails', 'Skips conflicts', 'Auto-pushes'], ans: 1, exp: 'Makes cross-branch backports traceable later.' },
          { q: 'Better alternative than hoarding 8 unnamed stashes for weeks:', opts: ['Zip folder', 'Push temporary `wip/...` commits on a feature branch (safe remote backup too!)', 'Delete `.git`', 'Copy files to Desktop'], ans: 1, exp: 'Committed branches survive disk resets and hold full commit history.' }
        ]
      },
      {
        id: 'git-reset-revert-reflog',
        title: '`git reset` (`--soft`/`--mixed`/`--hard`) vs Public `git revert`',
        chapterTitle: 'Chapter 3: Rewriting History & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Reset Soft vs Mixed vs Hard', 'Safe Public Undo via git revert', 'Reverting 2-Parent Merge (-m 1)', 'When NEVER to Reset'],
        shortSummary: 'Choose safely between moving branch pointers locally (`git reset --soft / --mixed / --hard`) vs creating inverse undo commits cleanly on shared branches (`git revert`).',
        whyImportant: 'Running `git reset --hard` on pushed `main` breaks every developer’s clone — whereas `git revert` cleanly reverses bad deploys forward without rewriting history!',
        realWorldUse: 'Reverting a broken production deploy commit straight on `main` (`git revert <sha>`) or uncommitting local WIP cleanly with `--soft HEAD~1`.',
        explanation: [
          '**`git reset` moves branch pointers backward**: `--soft HEAD~1` undoes commit ONLY keeping edits staged; default `--mixed` uncommits AND unstages keeping edits on disk; **`--hard HEAD~1`** wipes Working Tree and Staging Tree destructively!',
          'On **shared branches (`main`)**, NEVER reset backward — use **`git revert <sha>`**, which computes the exact mathematical opposite patch and writes a brand-new undo commit cleanly moving history forward (`for a merge commit, specify mainline parent -m 1`)!'
        ],
        howItWorks: 'Undo unpushed commit keeping edits via `reset --soft HEAD~1`; undo pushed prod bug cleanly via `revert <badSha>` or `revert -m 1 <mergeSha>`.',
        syntax: 'git reset --soft HEAD~1     # Uncommit ONLY (edits stay staged!)\ngit reset HEAD~1            # Mixed: uncommit + unstage (edits stay on disk)\ngit revert a1b2c3d          # Safe forward undo commit for shared main!',
        keyRules: [
          'Use `git revert` for ALL commits already pushed to shared branches (`main`/`release`).',
          'Use `git reset --soft HEAD~1` to amend/reorganize your latest unpushed local commit cleanly without losing edits.',
          'Respect `--hard`: only run it when intentionally discarding committed+uncommitted work locally.'
        ],
        commonMistakes: [
          'Attempting `git revert <mergeCommit>` without `-m 1` (`error: commit ... is a merge but no -m option was given`).'
        ],
        terminology: [
          { term: '`--soft` Reset', definition: 'Moves current branch ref back leaving Staging Index and Working Directory edits completely intact.' },
          { term: '`git revert`', definition: 'Forward undo operation creating a new inverse commit safe for shared public history.' },
          { term: 'Mainline Parent (`-m 1`)', definition: 'Flag telling `git revert` which branch side (trunk `1` vs merged feature `2`) to keep when undoing a merge commit.' }
        ],
        code: `git reset --soft HEAD~1\ngit status -sb\ngit revert --no-edit 8b2f109\ngit revert -m 1 --no-edit 5c3d901`,
        expectedOutput: `[main f12e890] Revert "feat: experimental cache"\n[main 9a44b11] Revert "Merge PR #42"`,
        lineByLine: [
          { line: 'git reset --soft HEAD~1', explanation: 'Rolls local branch back 1 commit while keeping all edited bytes safely staged.' },
          { line: 'git revert -m 1 --no-edit 5c3d901', explanation: 'Reverses an entire merged PR cleanly onto trunk `main` (parent `1`) without rewriting shared history.' }
        ],
        exercise: {
          title: 'Safe Production Revert & Local Uncommit',
          question: 'Create a safe forward undo commit reversing broken shared commit `deadb33` cleanly without prompt (`--no-edit`), OR roll back an unpushed commit keeping edits staged (`--soft`).',
          requirements: ['Undo shared commit cleanly with revert --no-edit', 'Uncommit local commit with --soft keeping stage'],
          starterCode: `# Revert shared commit deadb33 cleanly, then demonstrate soft uncommit of HEAD~1\n`,
          hint: 'Use `git revert --no-edit deadb33` then `git reset --soft HEAD~1`.',
          testCases: [{ input: '', expectedOutput: '[main 11ab22c] Revert "broken deploy"' }],
          solutionCode: `git revert --no-edit deadb33\ngit reset --soft HEAD~1`,
          solutionExplanation: 'Separates public forward rollbacks safely from local unpush-only history cleanup.'
        },
        mcqs: [
          { q: 'You committed a broken migration onto shared `origin/main` already pulled by 5 teammates. Cleanest production rollback command:', opts: ['`git reset --hard HEAD~1` + push force', '`git revert <badSha>` creating a new clean inverse undo commit moving `main` forward!', '`git clean -fdx`', '`git rebase -i`'], ans: 1, exp: 'Never rewrite shared `main`; forward revert integrates seamlessly for everyone.' },
          { q: 'You accidentally committed `HEAD` locally with missing test files and want to roll back the commit WHILE keeping all changes staged (`git add` ready). Run:', opts: ['`git reset --hard HEAD~1`', '`git reset --soft HEAD~1`', '`git restore .`', '`git clean -f`'], ans: 1, exp: '`--soft` leaves both Index and Working Directory intact!' },
          { q: 'What fails when running `git revert <mergeCommitSha>` unless you add `-m 1`?', opts: ['No files exist', 'Merge commits have TWO parents, so Git doesn’t know whether to keep `main` (`parent 1`) or the merged branch unless told `-m 1`!', 'Missing tag', 'Permission denied'], ans: 1, exp: '`-m 1` keeps trunk parent `1` and reverses parent `2` cleanly.' },
          { q: 'Subtle gotcha AFTER reverting PR #42 with `git revert <merge>` if you fix PR #42 and try re-merging the SAME old feature branch later:', opts: ['Works automatically', 'Old feature commits remain ancestors (`already merged`), skipping them unless you revert the revert (`or cherry-pick/rebase`)!', 'Deletes branch', 'Triggers tags'], ans: 1, exp: 'Known as "reverting a revert" when re-introducing fixed features cleanly.' },
          { q: 'What does `git reset --hard <sha>` mutate simultaneously across all three Git trees?', opts: ['Branch pointer ONLY', 'Moves branch pointer AND overwrites BOTH Staging Index AND Working Tree (wiping uncommitted edits permanently!)', 'Index only', 'Remote origin only'], ans: 1, exp: 'Treat `--hard` carefully whenever uncommitted modifications exist.' }
        ]
      },
      {
        id: 'git-amend-fixup-autosquash',
        title: 'Polishing Commits (`commit --amend`, `fixup --autosquash`)',
        chapterTitle: 'Chapter 3: Rewriting History & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['git commit --amend --no-edit', 'Adding missed file cleanly', 'git commit --fixup <sha>', 'git rebase -i --autosquash'],
        shortSummary: 'Fix typos or add forgotten files seamlessly into unpushed commits using `--amend`, or target earlier PR commits effortlessly with `--fixup` + `--autosquash`.',
        whyImportant: 'Instead of cluttering PRs with 6 follow-up `"fix lint"` / `"oops forgot file"` commits, `--fixup` automatically pairs corrections cleanly into their parent commits.',
        realWorldUse: 'Addressing code review comments cleanly on older commits before merging via `--fixup` + `--autosquash`.',
        explanation: [
          'Forgot to stage `test.spec.ts` or wrote a commit typo? Stage `test.spec.ts` and run **`git commit --amend --no-edit`** — replacing your unpushed top commit with a combined clean snapshot (`changes SHA hash cleanly, so amend unpushed commits only!`).',
          'Need to fix commit `3` commits back (`abc1234`)? Run **`git commit --fixup abc1234`**, then **`git rebase -i --autosquash main`** — Git automatically orders and swaps your fixup straight onto `abc1234` cleanly!'
        ],
        howItWorks: 'Stage forgotten patch -> `commit --amend --no-edit` for latest commit, or `commit --fixup <sha>` + `rebase -i --autosquash` for deeper commits.',
        syntax: 'git add missed.ts && git commit --amend --no-edit\ngit commit --fixup abc1234\ngit rebase -i --autosquash origin/main',
        keyRules: [
          'Only amend commits NOT pushed onto shared team branches (amending creates a brand-new commit SHA!).',
          'Combine `--amend` with `--no-edit` to keep the existing message fast cleanly.'
        ],
        commonMistakes: [
          'Amending a commit already pushed onto shared `main` (`causes diverged history conflict on push`).'
        ],
        terminology: [
          { term: 'Commit Amend', definition: 'Replacing the tip commit with a combined new commit incorporating newly staged changes or edited message.' },
          { term: 'Fixup + Autosquash', definition: 'Tagging follow-up fixes with target commit subjects (`fixup! ...`) so interactive rebase folds them seamlessly.' }
        ],
        code: `git add tests/login.test.ts\ngit commit --amend --no-edit\ngit commit --fixup 4c8d21e\ngit rebase -i --autosquash origin/main`,
        expectedOutput: `[feat/login 8f4e21a] feat: add login endpoint\nSuccessfully rebased and updated refs/heads/feat/login.`,
        lineByLine: [
          { line: 'git commit --amend --no-edit', explanation: 'Merges newly staged tests directly into latest commit without opening an editor.' },
          { line: 'git rebase -i --autosquash origin/main', explanation: 'Automatically arranges `fixup!` commits right under target commits seamlessly.' }
        ],
        exercise: {
          title: 'Amending a Forgotten Config File',
          question: 'Stage forgotten `.eslintrc.json` and fold it cleanly into the latest unpushed commit keeping the exact existing commit message (`--amend --no-edit`).',
          requirements: ['Stage `.eslintrc.json`', 'Amend without re-prompting message'],
          starterCode: `# Stage .eslintrc.json and amend into current commit keeping message\n`,
          hint: 'Run `git add .eslintrc.json` followed by `git commit --amend --no-edit`.',
          testCases: [{ input: '', expectedOutput: '[feat/lint 5a91bc0] setup linter' }],
          solutionCode: `git add .eslintrc.json\ngit commit --amend --no-edit`,
          solutionExplanation: 'Produces one self-contained commit instead of trailing `"add missing config"` clutter.'
        },
        mcqs: [
          { q: 'What happens to the SHA-1 commit hash when running `git commit --amend`?', opts: ['Stays identical', 'Generates a **brand-new commit hash** replacing the old tip commit cleanly!', 'Deletes repo', 'Updates remote directly'], ans: 1, exp: 'Git commit hashes derive directly from tree + parent + timestamp + message.' },
          { q: 'Flag letting `git commit --amend` absorb staged files immediately WITHOUT launching Vim/Nano message editor:', opts: ['`--quiet`', '`--no-edit`', '`--squash`', '`--hard`'], ans: 1, exp: 'Retains existing commit title cleanly.' },
          { q: 'Workflow cleaning up PR review feedback aimed 4 commits back (`b12c34d`) automatically:', opts: ['Manual patches', '`git commit --fixup b12c34d` followed by `git rebase -i --autosquash main`', '`git clean -f`', '`git merge --squash`'], ans: 1, exp: 'Autosquash matches `"fixup! <msg>"` targets effortlessly.' },
          { q: 'Can you safely run `git commit --amend` on a commit already merged onto shared team `main`?', opts: ['Yes anytime', 'NO — amending alters commit SHA, diverging from every teammate’s `main` (commit new follow-up instead)!', 'Only without `-m`', 'Only on Windows'], ans: 1, exp: 'Keep `--amend` strictly on unpushed local or personal PR branches.' },
          { q: 'Enable automatic `--autosquash` behavior globally whenever `git rebase -i` runs:', opts: ['`git config --global rebase.autoSquash true`', '`git init`', '`git tag -s`', '`git status`'], ans: 0, exp: 'Handy default saving repeated flags daily.' }
        ]
      },
      {
        id: 'git-reflog-rescue',
        title: 'Time-Travel Rescue With `git reflog` After Bad Reset/Rebase',
        chapterTitle: 'Chapter 3: Rewriting History & Recovery',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['HEAD@{n} local movement log', 'Recovering --hard resets', 'Recovering deleted branches', 'Dangling commits (`fsck`)'],
        shortSummary: 'Rescue commits "lost" after accidental `git reset --hard`, bad rebases, or forced `git branch -D` deletions cleanly within seconds via `git reflog`.',
        whyImportant: 'Knowing `git reflog` turns terrifying "I just deleted 3 hours of committed code!" panics into calm 10-second recoveries.',
        realWorldUse: 'Restoring a branch tip back to `HEAD@{2}` right before an accidental `reset --hard` or messy rebase.',
        explanation: [
          '**`git log`** walks parent links cleanly along commits. **`git reflog`** walks YOUR **local movements of `HEAD` and branch pointers** chronologically (commits, checkouts, resets, rebases, merges)! Even commits dropped by `--hard` resets or deleted branches remain safely stored in `.git/objects` for ~30–90 days until garbage collection (`gc`) sweeps unreferenced blobs.',
          'Spot the commit hash or `HEAD@{2}` entry BEFORE the disaster (`"before rebase"`), then simply create a safety branch (`git switch -c rescued HEAD@{2}`) or reset back!'
        ],
        howItWorks: 'Run `git reflog` (or `git reflog show <branch>`), find last healthy SHA before the reset/rebase, inspect it with `git show <sha>`, and point a branch ref cleanly back to it.',
        syntax: 'git reflog -n 10\ngit switch -c rescued HEAD@{2}   # Zero-risk recovery onto new branch!',
        keyRules: [
          '`reflog` is strictly **local to your machine** (not uploaded to GitHub) and expires unreferenced commits by default after 30 days (`gc.pruneExpire` / `reflogExpireUnreachable`).',
          '`reflog` can ONLY rescue states that were at least **committed** (or `git stash`ed!), NOT never-committed Working Tree files wiped by `restore`!'
        ],
        commonMistakes: [
          'Running `git gc --prune=now` blindly while panicking right after losing commits — clearing dangling objects prematurely!'
        ],
        terminology: [
          { term: 'Git Reflog', definition: 'Local chronological audit journal tracking every change of `HEAD` and branch refs (`HEAD@{0}, HEAD@{1}...`).' },
          { term: 'Dangling Commit', definition: 'Valid commit object still in `.git/objects` temporarily unreferenced by any active branch pointer.' }
        ],
        code: `git reflog -n 8\ngit show HEAD@{2} --stat\ngit switch -c rescued HEAD@{2}`,
        expectedOutput: `4a1f9c2 HEAD@{0}: reset: moving to HEAD~3\n8c7b210 HEAD@{2}: commit: feat: checkout complete\nSwitched to a new branch 'rescued'`,
        lineByLine: [
          { line: 'git reflog -n 8', explanation: 'Lists last 8 local `HEAD` transitions locating lost commit `8c7b210` immediately.' },
          { line: 'git switch -c rescued HEAD@{2}', explanation: 'Re-anchors rescued commit cleanly on branch `rescued` safely.' }
        ],
        exercise: {
          title: 'Rescue Branch After Bad Force Delete',
          question: 'Inspect `git reflog --date=relative -n 5` and reset current test branch safely back to `HEAD@{1}` (`reset --hard HEAD@{1}`).',
          requirements: ['Query reflog chronologically', 'Restore exact prior `HEAD@{1}` state'],
          starterCode: `# Inspect reflog with relative dates, then restore HEAD@{1}\n`,
          hint: 'Run `git reflog --date=relative -n 5` then `git reset --hard HEAD@{1}`.',
          testCases: [{ input: '', expectedOutput: 'HEAD is now at 8c7b210 feat: checkout complete' }],
          solutionCode: `git reflog --date=relative -n 5\ngit reset --hard HEAD@{1}`,
          solutionExplanation: 'Recovers pre-disaster pointer state in 2 commands using local reflog journal.'
        },
        mcqs: [
          { q: 'You committed 4 features on `feat/x`, accidentally ran `git reset --hard origin/main`, and `git log` no longer shows them. How do you rescue them cleanly?', opts: ['Impossible', 'Check `git reflog`, spot last pre-reset `HEAD@{k}` commit hash, and run `git switch -c rescued HEAD@{k}`!', 'Run `git pull`', 'Run `git clean`'], ans: 1, exp: 'Committed objects remain intact locally for weeks inside `.git` reflogs!' },
          { q: 'What CAN `git reflog` recover vs what can it NEVER recover?', opts: ['Recovers everything on disk even without Git', 'Recovers committed/stashed snapshots effortlessly; CANNOT recover never-committed local edits wiped before staging/commit!', 'Recovers only tags', 'Shared with teammates'], ans: 1, exp: 'Commit early (`even wip`), because uncommitted deletions stay absent from `.git/objects`.' },
          { q: 'Is `git reflog` pushed automatically to GitHub for teammates to query?', opts: ['Yes', 'NO — `reflog` is strictly your machine-local history log of ref updates', 'Only on tags', 'Inside README'], ans: 1, exp: 'Recover locally on the exact laptop where the reset ran.' },
          { q: 'Why does branching `git switch -c recover HEAD@{3}` beat `git reset --hard HEAD@{3}` when testing recovery?', opts: ['Faster', 'Safely creates an isolated check branch without overwriting current state until verified!', 'Clears cache', 'Updates origin'], ans: 1, exp: 'Non-destructive branches eliminate second-mistake risk.' },
          { q: 'Command NEVER to run before finishing an urgent lost-commit recovery:', opts: ['`git log`', '`git gc --prune=now` (aggressively sweeps unreachable dangling commits early!)', '`git status`', '`git show`'], ans: 1, exp: 'Leave garbage collection untouched until branches safely point back to lost commits.' }
        ]
      }
    ]
  },
  {
    id: 'git-m4-internals-workflows',
    title: 'Module 4: Git Internals, `bisect`, Worktrees & Enterprise Hooks',
    description: 'Look under the hood at Blob/Tree/Commit DAG objects, hunt bug-introducing commits automatically with `git bisect`, and master `worktree` + hooks.',
    topics: [
      {
        id: 'git-internals-objects',
        title: 'Under the Hood: Blobs, Trees, Commits & Content-Addressable DAG',
        chapterTitle: 'Chapter 4: Git Internals & Power Tools',
        difficulty: 'Advanced',
        estimatedMinutes: 17,
        subtopics: ['Content-Addressable SHA Store', 'Blob vs Tree vs Commit', 'Plumbing git cat-file -p', 'Packfile Delta Compression'],
        shortSummary: 'Demystify `.git/objects`: understand how Blobs store file bytes, Trees map filenames cleanly into nested folders, and Commits link immutable parent DAG snapshots.',
        whyImportant: 'Seeing Git as an immutable Content-Addressable Object Graph explains why branches cost 41 bytes, renames need no tracking metadata, and corrupted commits detect immediately.',
        realWorldUse: 'Inspecting `.git` objects via `git cat-file -p HEAD` to understand merge/rebase mechanics deeply.',
        explanation: [
          'Every file or commit inside `.git/objects` is hashed by exact content (**Content-Addressable**): **Blob** objects hold compressed raw file bytes ONLY (no filename!); **Tree** objects map `(mode, type, sha, name)` pointers to blobs and subtrees cleanly like folders; **Commit** objects store `(treeSha, parentSha[], author, committer, message)`!',
          'Two identical 50 MB files in different folders or 10 branches point to **one shared Blob SHA** seamlessly — zero wasted storage (`and later git gc delta-compresses packs neatly into .pack files`).'
        ],
        howItWorks: 'Inspect object type (`-t`) and pretty-printed contents (`-p`) via plumbing `git cat-file` commands starting cleanly from `HEAD`.',
        syntax: 'git cat-file -t HEAD         # commit\ngit cat-file -p HEAD         # prints tree SHA + parent SHA\ngit cat-file -p HEAD^{tree}  # lists blobs/subtrees inside root folder',
        keyRules: [
          'Git snapshots ENTIRE project tree references per commit rather than storing diffs per commit (diffs compute dynamically on demand between Trees!).',
          'Identical contents hash deterministically to identical Blob SHAs automatically deduplicated across branches.'
        ],
        commonMistakes: [
          'Assuming Git stores diffs per commit internally or breaks if a file renames without a special `git mv` metadata table (`renames match dynamically via similarity heuristics`).'
        ],
        terminology: [
          { term: 'Blob Object', definition: 'Immutable compressed file content block hashed purely from bytes without storing its filename.' },
          { term: 'Tree Object', definition: 'Directory node mapping filenames, POSIX permissions (`100644`/`040000`), and child Blob/Tree SHAs.' },
          { term: 'DAG (Directed Acyclic Graph)', definition: 'Immutable commit ancestry graph where children point backward to parent commit SHAs.' }
        ],
        code: `git cat-file -t HEAD\ngit cat-file -p HEAD\ngit ls-tree HEAD`,
        expectedOutput: `commit\ntree 9f3c210...\nauthor Dev User\n100644 blob a4b21... README.md`,
        lineByLine: [
          { line: 'git cat-file -p HEAD', explanation: 'Reveals underlying root `tree` SHA, `parent` SHA(s), and author/committer lines.' },
          { line: 'git ls-tree HEAD', explanation: 'Lists mode bits, object types (`blob`/`tree`), SHAs, and filenames at root tree.' }
        ],
        exercise: {
          title: 'Inspect Root Tree and File Blob Plumbing',
          question: 'Print type (`-t`) and formatted root contents (`ls-tree`) of `HEAD~1` cleanly via Git plumbing commands.',
          requirements: ['Use plumbing `cat-file -t` and `ls-tree` on `HEAD~1`'],
          starterCode: `# Check object type and list directory tree of HEAD~1\n`,
          hint: 'Run `git cat-file -t HEAD~1` then `git ls-tree HEAD~1`.',
          testCases: [{ input: '', expectedOutput: 'commit\n100644 blob 3a1f0... README.md' }],
          solutionCode: `git cat-file -t HEAD~1\ngit ls-tree HEAD~1`,
          solutionExplanation: 'Directly explores Git immutable DAG tree snapshots without high-level porcelain abstractions.'
        },
        mcqs: [
          { q: 'Which Git object type stores raw file bytes WITHOUT storing the file’s name or folder path?', opts: ['Tree', 'Commit', 'Blob (filenames live inside parent **Tree** objects!)', 'Tag'], ans: 2, exp: 'Identical file bytes placed in 5 different paths share ONE deduplicated Blob SHA.' },
          { q: 'Inside `.git/objects`, what is stored per commit (`snapshot` vs `diff`)?', opts: ['Reverse line diffs only', 'A pointer to the complete root **Tree snapshot** (with packfile delta compression applied invisibly below)', 'Encrypted ZIP per line', 'SQL rows'], ans: 1, exp: 'Tree-per-commit makes `git checkout` / switching branches instantaneous.' },
          { q: 'What POSIX modes typically appear inside `git ls-tree` for normal files vs executables vs subdirectories?', opts: ['`777`/`000`', '`100644` (normal file), `100755` (executable), and `040000` (subtree folder)', '`600`/`700`', '`120000` always'], ans: 1, exp: 'Git preserves the exact executable bit (`100755`) cleanly across clones.' },
          { q: 'Plumbing command decoding compressed `.git/objects` binary payloads readably for debugging:', opts: ['`git log`', '`git cat-file -p <sha>`', '`git status`', '`git push`'], ans: 1, exp: 'Pretty-prints Commit, Tree, Tag, or Blob objects cleanly.' },
          { q: 'Why does changing 1 single character deep inside `src/app.ts` create new Tree/Commit SHAs cascading all the way up to root?', opts: ['Disk full', 'Merkle DAG hashing: parent Tree hashes include child Blob/Tree SHAs, providing cryptographic tamper resistance!', 'Slower network', 'Branch reset'], ans: 1, exp: 'Every parent hash cryptographically commits to the entire directory hierarchy beneath it.' }
        ]
      },
      {
        id: 'git-bisect-blame',
        title: 'Binary-Searching Bug Regressions Automatically (`git bisect`)',
        chapterTitle: 'Chapter 4: Git Internals & Power Tools',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['O(log N) regression hunting', 'good / bad marks', 'Automated git bisect run npm test', 'git bisect reset'],
        shortSummary: 'Pinpoint the exact single commit out of 2,000 history snapshots that introduced a silent regression in ~11 steps via manual or automated `git bisect run`.',
        whyImportant: 'When a bug slipped into main 3 months ago across 1,500 commits, manually inspecting commits takes days — `git bisect` binary-searches straight to the culprit in minutes!',
        realWorldUse: 'Running `git bisect start HEAD v1.8.0` paired with `git bisect run npm test` unattended over coffee.',
        explanation: [
          'Suppose `v1.8.0` worked cleanly (`good`) and `HEAD` (`1,024` commits later!) fails (`bad`). **`git bisect`** binary-searches the commit DAG checking out exact midpoint commits cleanly in **`log2(1024) = 10` jumps**!',
          'Better yet: pass an automated exit-code test script (`0` = good, `1..127` excluding `125` = bad, **`125` = skip unbuildable commit!**) via **`git bisect run <cmd>`** to locate the offending commit hands-free!'
        ],
        howItWorks: 'Start bisect marking known bad (`HEAD`) and known good (`tag/sha`), run manual marks (`git bisect good/bad`) or automated `git bisect run npm test`, record the printed first bad commit, then exit cleanly with **`git bisect reset`**!',
        syntax: 'git bisect start HEAD v1.8.0\ngit bisect run npm test     # 0=good, non-zero=bad, 125=skip broken build\ngit bisect reset            # Restore original checked-out branch!',
        keyRules: [
          'ALWAYS finish with **`git bisect reset`** so you do not stay stranded in Detached HEAD at an ancient midpoint!',
          'Return exit code **`125`** inside custom bisect test scripts when an unrelated midpoint fails to compile (`skips commit instead of falsifying bug!`).',
          'Never skip testing `HEAD` and the known `good` anchor baseline first before bisecting.'
        ],
        commonMistakes: [
          'Forgetting `git bisect reset` afterwards and making new fixes accidentally on an ancient detached midpoint commit!'
        ],
        terminology: [
          { term: 'Automated Bisect (`bisect run`)', definition: 'Driving binary search hands-free using a script exit code (`0 = pass`, `1 = regression`, `125 = untestable skip`).' },
          { term: 'Exit `125` Skip Code', definition: 'Reserved exit status instructing `git bisect run` to test a nearby neighbor when the midpoint lacks buildable state.' }
        ],
        code: `git bisect start HEAD v1.8.0\ngit bisect run npm run test:smoke\ngit bisect reset`,
        expectedOutput: `a7c9e21 is the first bad commit\nSwitched back to branch 'main'`,
        lineByLine: [
          { line: 'git bisect start HEAD v1.8.0', explanation: 'Marks `HEAD` broken (`bad`) and `v1.8.0` working (`good`) in one step.' },
          { line: 'git bisect run npm run test:smoke', explanation: 'Binary-searches automatically until isolating first failing commit `a7c9e21`.' },
          { line: 'git bisect reset', explanation: 'Exits bisect session cleanly returning `HEAD` onto `main`.' }
        ],
        exercise: {
          title: 'Manual Bisect Isolation Sequence',
          question: 'Begin bisect manually marking current `HEAD` as `bad` and `a1b2c3d` as `good`, inspect current midpoint, and cleanly terminate bisect mode (`reset`).',
          requirements: ['Start manual bisect cleanly', 'Finish with bisect reset'],
          starterCode: `# Mark HEAD bad and a1b2c3d good, then cleanly exit with reset\n`,
          hint: 'Use `git bisect start HEAD a1b2c3d`, `git show --oneline`, then `git bisect reset`.',
          testCases: [{ input: '', expectedOutput: 'Switched back cleanly after bisect reset' }],
          solutionCode: `git bisect start HEAD a1b2c3d\ngit show --oneline -s\ngit bisect reset`,
          solutionExplanation: 'Demonstrates safe entry and guaranteed clean exit out of detached bisect mode.'
        },
        mcqs: [
          { q: 'Approximately how many commit tests does `git bisect` take to isolate 1 buggy commit across `1,000` history commits?', opts: ['500 steps', '1,000 steps', '~10 steps (`log2(1000) ≈ 10` binary splits!)', '100 steps'], ans: 2, exp: 'Exponentially halves candidate commit ranges per step.' },
          { q: 'Special reserved exit code inside a `git bisect run` script telling Git "this midpoint fails unrelated compile; SKIP cleanly and probe neighbor":', opts: ['`0`', '`1`', '`125`', '`255`'], ans: 2, exp: 'Distinguishes unbuildable noise (`125`) from real bug failures (`1..124`).' },
          { q: 'Mandatory command right after `git bisect` prints `"dead123 is the first bad commit"`:', opts: ['`git init`', '`git bisect reset` returning `HEAD` safely back onto your starting branch!', '`git push -f`', '`git clean -fd`'], ans: 1, exp: 'Prevents remaining stranded on an ancient historical commit.' },
          { q: 'Using modern terminology if you prefer "old broken -> new fixed" instead of "good -> bad" (hunting *what commit FIXED a bug*):', opts: ['Impossible', 'Use `git bisect terms --term-old=broken --term-new=fixed` (or `old`/`new`)!', 'Rewrite commits', 'Invert branch'], ans: 1, exp: 'Git natively supports locating progression commits too!' },
          { q: 'Why verify your reproducer script PASSES cleanly on the `good` baseline and FAILS on `HEAD` before running `git bisect run`?', opts: ['No reason', 'If the test already fails on `good` (missing fixture/env), bisect spins straight onto unrelated early commits!', 'Speeds network', 'Compresses pack'], ans: 1, exp: 'Confirm clean signal boundaries upfront.' }
        ]
      },
      {
        id: 'git-submodules-worktrees',
        title: 'Parallel Checkouts With `git worktree` & Submodule Traps',
        chapterTitle: 'Chapter 4: Git Internals & Power Tools',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Multiple simultaneous branch folders', 'git worktree add/remove', 'Shared .git object efficiency', 'Submodule detached pointer pitfalls'],
        shortSummary: 'Work on two branches simultaneously in separate directories without duplicating `node_modules` or stashing WIP using `git worktree`, and avoid common `git submodule` traps.',
        whyImportant: 'Running `git stash` + `git switch` mid-review breaks your running IDE, typechecker, and build caches; a second `git worktree` lets hotfix review build cleanly in parallel!',
        realWorldUse: 'Spawning `git worktree add ../repo-hotfix main` to review urgent prod hotfixes while keeping feature dev untouched.',
        explanation: [
          '**`git worktree add ../hotfix main`** checks out branch `main` into an adjacent directory linked to the **exact same shared `.git` store**! Your IDE, dev server, and TypeScript cache on `feat/v2` stay completely untouched — AND Git blocks checking out the exact same branch into two worktrees simultaneously so conflicts stay safe.',
          'Meanwhile, **Git Submodules** pin an external repository strictly to one exact commit hash (`not auto-tracking branch tips!`), requiring `--recursive` on clone and `git submodule update --init` when pulling parent pointer bumps.'
        ],
        howItWorks: 'Add linked parallel worktrees cleanly via `git worktree add <dir> <branch>`, list active checkouts (`git worktree list`), and remove cleanly via `git worktree remove <dir>` when done.',
        syntax: 'git worktree add ../hotfix-dir main\ngit worktree list\ngit worktree remove ../hotfix-dir',
        keyRules: [
          'Prefer `git worktree add` over cloning a repository twice (shares commits/refs automatically with instant sync!).',
          'Cleanup worktrees cleanly using `git worktree remove` (or `git worktree prune` if directory deleted manually).',
          'Wait before choosing Submodules vs npm packages/monorepos: submodules frequently trip collaborators skipping `submodule update`!'
        ],
        commonMistakes: [
          'Trying to checkout branch `main` inside a worktree while `main` is already checked out in the primary folder (`fatal: main is already used by worktree`!).'
        ],
        terminology: [
          { term: 'Git Worktree', definition: 'Additional linked working directory checked out simultaneously from one shared `.git` object database.' },
          { term: 'Git Submodule', definition: 'Nested external Git repo embedded inside a parent repo pinned strictly to a specific commit SHA.' }
        ],
        code: `git worktree add ../codepulse-hotfix -b fix/urg main\ngit worktree list\ngit worktree remove ../codepulse-hotfix`,
        expectedOutput: `Preparing worktree (new branch 'fix/urg')\n/repo/main  4a1f [feat/work]\n/repo-hotfix 9b2c [fix/urg]`,
        lineByLine: [
          { line: 'git worktree add ../codepulse-hotfix -b fix/urg main', explanation: 'Spins up an isolated hotfix workspace cut off `main` without interrupting active feature edits.' }
        ],
        exercise: {
          title: 'Inspect and Prune Stale Worktrees',
          question: 'List linked worktrees (`git worktree list`) and safely prune orphaned metadata (`git worktree prune`) after removing a folder manually.',
          requirements: ['Inspect worktree table', 'Clean dangling administrative locks via prune'],
          starterCode: `# List active worktrees cleanly and prune stale deleted directories\n`,
          hint: 'Run `git worktree list` followed by `git worktree prune`.',
          testCases: [{ input: '', expectedOutput: '/repo/app a1b2c3d [main]' }],
          solutionCode: `git worktree list\ngit worktree prune`,
          solutionExplanation: 'Keeps worktree locks accurate if temporary worktree directories were manually removed.'
        },
        mcqs: [
          { q: 'Major daily productivity advantage of `git worktree add ../review-pr pr-branch` over `git stash && git switch pr-branch`?', opts: ['Skips commits', 'Reviews and runs slow builds in a parallel folder WITHOUT destroying current dev server state, IDE tabs, or build cache!', 'Auto-merges code', 'Updates origin'], ans: 1, exp: 'Ideal when running parallel tests or long reviews.' },
          { q: 'Why does Git forbid checking out branch `main` inside two separate linked worktrees simultaneously?', opts: ['No RAM', 'Prevents conflicting concurrent `HEAD` advances corrupting Index state across directories!', 'Disk limit', 'Only allows 1 worktree'], ans: 1, exp: 'Use detached `origin/main` or separate branch names per active worktree.' },
          { q: 'After `rm -rf ../temp-wt` manually instead of `git worktree remove`, why won’t Git immediately reuse that branch elsewhere until fixed?', opts: ['GitHub locked it', 'Stale tracking entry in `.git/worktrees` needs `git worktree prune` to clean up!', 'Tags conflicted', 'Submodule error'], ans: 1, exp: 'Always prefer `git worktree remove` or follow manual delete with `prune`.' },
          { q: 'Common surprise for new teammates cloning a repository containing **Git Submodules**:', opts: ['Empty submodule folders unless running `git clone --recurse-submodules` or `git submodule update --init`!', 'No `.git` folder', 'Slow JSON', 'Deletes branches'], ans: 1, exp: 'Parent repo stores solely commit SHA pointers (`gitlinks`) cleanly.' },
          { q: 'Why prefer npm/package-registry artifacts or workspace monorepos cleanly over Submodules when possible?', opts: ['Bigger repos', 'Eliminates detached-HEAD submodule state bumps and manual two-step PR updates across linked repos', 'No commits', 'Breaks SemVer'], ans: 1, exp: 'Reserve submodules strictly for explicit pinned vendored source dependencies.' }
        ]
      },
      {
        id: 'git-hooks-lfs-signing',
        title: 'Git Hooks (Pre-Commit), Cryptographic Signing & Large Files (`LFS`)',
        chapterTitle: 'Chapter 4: Git Internals & Power Tools',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Local .git/hooks vs tracked Husky/pre-commit', 'Commit Signing (SSH/GPG)', 'Git LFS pointer files', 'Verified GitHub commits'],
        shortSummary: 'Enforce lint/secret checks automatically via versioned pre-commit hooks, sign verified commits via SSH/GPG, and understand how Git LFS prevents binary repo bloat.',
        whyImportant: 'Uncompressed 200 MB PSD/model binaries committed directly permanently bloat EVERY future clone forever (`even after deletion`) unless offloaded via Git LFS!',
        realWorldUse: 'Configuring SSH commit signing (`commit.gpgsign true`) and lightweight `pre-commit` secret/lint gates.',
        explanation: [
          'Files inside `.git/hooks/` are NOT tracked or cloned with your repository (`security guard!`), so teams use lightweight commit tooling (`Husky`, `pre-commit`) inside repo manifests that install local lint/secret-scan hooks automatically. Remember client hooks remain **client advisory only** — ALWAYS mirror enforcement on server CI!',
          'Use **`git commit -S`** (modern SSH key signing via `gpg.format = ssh`!) to prove cryptographic authorship, and offload massive static binaries via **Git LFS** (storing tiny SHA text pointers in Git while keeping blobs outside core history).'
        ],
        howItWorks: 'Enable SSH commit signing in Git >= 2.34 cleanly (`gpg.format ssh`, `user.signingkey ~/.ssh/id_ed25519.pub`), track binary extensions via `git lfs track "*.psd"`, and validate both client hooks & CI.',
        syntax: 'git config gpg.format ssh\ngit config user.signingkey ~/.ssh/id_ed25519.pub\ngit commit -S -m "feat: signed verified release"\ngit lfs track "*.bin"',
        keyRules: [
          'Remember `--no-verify` bypasses local pre-commit hooks trivially — enforce critical security, lint, and test rules unconditionally inside CI!',
          'Configure `git lfs track` BEFORE committing large binaries; retroactive cleanup requires full `git filter-repo` history rewrites.'
        ],
        commonMistakes: [
          'Placing custom scripts strictly inside `.git/hooks/pre-commit` expecting teammates pulling from GitHub to receive those hooks automatically (`.git/` stays local!).'
        ],
        terminology: [
          { term: 'Git LFS (Large File Storage)', definition: 'Extension replacing large binary assets inside Git commits with tiny text pointers while storing actual blobs externally.' },
          { term: 'SSH Commit Signing', definition: 'Verifying commit authorship badges on GitHub/GitLab directly with an existing developer Ed25519 SSH key.' }
        ],
        code: `git config gpg.format ssh\ngit config user.signingkey ~/.ssh/id_ed25519.pub\ngit config commit.gpgsign true\ngit log --show-signature -n 2`,
        expectedOutput: `Good "git" signature for dev@codepulse.dev with ED25519 key`,
        lineByLine: [
          { line: 'git config gpg.format ssh', explanation: 'Reuses standard SSH Ed25519 keys cleanly without fighting complex GPG keyrings.' }
        ],
        exercise: {
          title: 'Enable Git LFS Pattern Tracking Safely',
          question: 'Register `*.wasm` binaries cleanly in `.gitattributes` via `git lfs track` and stage `.gitattributes` alongside verification (`git lfs ls-files`).',
          requirements: ['Track *.wasm with LFS', 'Stage generated .gitattributes'],
          starterCode: `# Track *.wasm via LFS, stage .gitattributes, and inspect LFS status\n`,
          hint: 'Run `git lfs track "*.wasm"`, `git add .gitattributes`, then `git lfs ls-files`.',
          testCases: [{ input: '', expectedOutput: 'Tracking "*.wasm"' }],
          solutionCode: `git lfs track "*.wasm"\ngit add .gitattributes\ngit lfs ls-files`,
          solutionExplanation: 'Prevents multi-megabyte WebAssembly binaries from permanently bloating `.git` history.'
        },
        mcqs: [
          { q: 'Why do teammates NOT receive scripts you wrote manually inside `.git/hooks/pre-commit` upon running `git clone`?', opts: ['Permissions issue', 'Everything inside `.git/` stays strictly local and untracked (`to stop rogue repos from running scripts on clone!`)', 'Too slow', 'Linux only'], ans: 1, exp: 'Teams store hook configs inside tracked repo files installed via `npm prepare` / `pre-commit install`.' },
          { q: 'Why must critical security & test gates NEVER rely ONLY on pre-commit hooks without CI checks?', opts: ['No reason', 'Any developer can pass `git commit --no-verify` skipping local hooks completely!', 'SSH fails', 'Breaks tags'], ans: 1, exp: 'Client hooks give fast ergonomics; server branch protection guarantees compliance.' },
          { q: 'What problem does committing a 150 MB `.zip` asset directly into standard Git (without LFS) cause even AFTER deleting it in the next commit?', opts: ['Nothing bad', 'Every single future clone forever downloads that 150 MB object inside `.git` history unless rewritten via `filter-repo`!', 'Deletes tags', 'Breaks `.gitignore`'], ans: 1, exp: 'Keep heavy binaries in Releases/S3 or Git LFS from commit #1.' },
          { q: 'Modern low-friction alternative to managing complex GPG keys purely to get `"Verified"` commit badges on GitHub:', opts: ['Disable SSL', 'Sign commits natively with your existing Ed25519 SSH key (`git config gpg.format ssh`)', 'Rename email', 'Use `-f`'], ans: 1, exp: 'Supported natively across Git >= 2.34, GitHub, and GitLab.' },
          { q: 'Where does `git lfs track "*.mp4"` record tracking rules so every teammate clone applies LFS automatically?', opts: ['`.gitignore`', '`.gitattributes`', '`.git/config`', '`README.md`'], ans: 1, exp: '`.gitattributes` commits cleanly with the repository.' }
        ]
      }
    ]
  },
  {
    id: 'git-m5-releases-interviews',
    title: 'Module 5: Production Release Workflows, Projects & Git Interviews',
    description: 'Master safe multi-developer deployment flows, audit/rescue simulations, and senior Git architecture & incident interview scenarios.',
    topics: [
      {
        id: 'git-release-prod',
        title: 'Production Release Branches, Hotfixes & Tagging Pipelines',
        chapterTitle: 'Chapter 5: Production Releases & Interviews',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Release Stabilization Flow', 'Zero-Drift Cherry-Pick Hotfixes', 'SHA Tagging CI Deploys', 'Trunk-Based vs GitFlow Tradeoffs'],
        shortSummary: 'Ship predictable releases cleanly using Trunk-Based short branches, immutable annotated release tags, and crisp cherry-pick hotfix backports.',
        whyImportant: 'Heavy 5-branch GitFlow bureaucracies slow web SaaS teams down needlessly, while chaotic direct `main` commits break production daily — calibrate cleanly.',
        realWorldUse: 'Landing hotfix cleanly onto `main` first (`so future releases never regress!`) before cherry-picking `-x` onto active `release/v3`.',
        explanation: [
          'Modern continuous web SaaS teams prefer **Trunk-Based Development**: keep `main` green behind CI checks, merge short-lived PRs cleanly, and deploy tagged releases directly (`v3.2.0`).',
          'When fixing an urgent bug on an active released version `v3.2.0`: apply and verify the **hotfix on `main` FIRST** (`fix forward!` so tomorrow’s release NEVER ships the exact same regression again!), then **`git cherry-pick -x`** onto `release/v3.2` and tag `v3.2.1`!'
        ],
        howItWorks: 'Merge verified hotfix to `main` -> cherry-pick `-x` onto stable release branch -> tag signed/annotated patch -> push release branch + tag.',
        syntax: '# Fix forward FIRST on main, then cherry-pick to release branch:\ngit switch main && git pull\ngit switch release/v3.2 && git cherry-pick -x <hotfixSha>\ngit tag -a v3.2.1 -m "Hotfix v3.2.1" && git push origin release/v3.2 v3.2.1',
        keyRules: [
          'Fix bugs on `main` FIRST then cherry-pick back onto release branches (`fix-forward` eliminates accidental regression resurrections!).',
          'Never skip semantic patch bumps when shipping hotfixes.'
        ],
        commonMistakes: [
          'Committing a hotfix ONLY on `release/v3.2` and forgetting `main` — re-introducing the exact same P0 outage during next week’s `v3.3` release!'
        ],
        terminology: [
          { term: 'Fix-Forward Principle', definition: 'Landing production bugfixes on trunk (`main`) before backporting to release branches so future builds inherit fixes cleanly.' },
          { term: 'Trunk-Based Release', definition: 'Releasing continuously off one clean verified `main` trunk with short-lived PR branches and annotated version tags.' }
        ],
        code: `git switch main\ngit pull origin main\ngit switch release/v3.2\ngit cherry-pick -x 99e1a0c\ngit tag -a v3.2.1 -m "hotfix: handle empty webhook body"\ngit push origin release/v3.2 v3.2.1`,
        expectedOutput: `[release/v3.2 71bc204] fix: handle empty webhook body\n * [new tag] v3.2.1 -> v3.2.1`,
        lineByLine: [
          { line: 'git cherry-pick -x 99e1a0c', explanation: 'Replays verified `main` hotfix onto `release/v3.2` cleanly with commit linkage.' },
          { line: 'git push origin release/v3.2 v3.2.1', explanation: 'Publishes release branch and triggers patch release pipeline atomically.' }
        ],
        exercise: {
          title: 'Cut Annotated Hotfix Release Tag Safely',
          question: 'Backport `hotfixSha` `c0ffee1` cleanly with `-x` onto checked-out release branch, tag `v1.0.2` (`-a`), and push strictly branch + tag.',
          requirements: ['Keep cherry-pick provenance `-x`', 'Create annotated SemVer tag', 'Push explicit refs cleanly'],
          starterCode: `# Cherry-pick -x c0ffee1, annotate tag v1.0.2, and push release/v1.0 + tag\n`,
          hint: 'Run `git cherry-pick -x c0ffee1`, `git tag -a v1.0.2 -m "Hotfix v1.0.2"`, and `git push origin release/v1.0 v1.0.2`.',
          testCases: [{ input: '', expectedOutput: '[release/v1.0 d3a1e2f] fix: guard edge case' }],
          solutionCode: `git cherry-pick -x c0ffee1\ngit tag -a v1.0.2 -m "Hotfix v1.0.2"\ngit push origin release/v1.0 v1.0.2`,
          solutionExplanation: 'Ensures audit traceability and repeatable hotfix deployment triggers.'
        },
        mcqs: [
          { q: 'Why do engineering teams fix production bugs on `main` FIRST and cherry-pick onto `release/v2`, rather than patching ONLY `release/v2`?', opts: ['Faster merge', 'Guarantees `v2.1`/`v3.0` cut from `main` tomorrow never re-introduces the exact same fixed outage!', 'Avoids tests', 'Tags fail on main'], ans: 1, exp: 'Fix-forward protects all upcoming builds automatically.' },
          { q: 'When does heavy 5-branch **GitFlow** make sense vs **Trunk-Based Development**?', opts: ['Always use GitFlow everywhere', 'Trunk-Based excels for continuous web SaaS; GitFlow only helps legacy multi-version packaged client software with parallel release support!', 'Trunk forbids branches', 'GitFlow forbids PRs'], ans: 1, exp: 'Lightweight trunk delivery accelerates SaaS velocity.' },
          { q: 'Safe command publishing both `release/v3` and new tag `v3.0.1` without pushing random local scratch tags:', opts: ['`git push --all --tags`', '`git push origin release/v3 v3.0.1`', '`git push -f`', '`git fetch`'], ans: 1, exp: 'Explicit refspecs control exact server visibility.' },
          { q: 'Why attach `feature flags` directly inside Trunk-Based Git workflows?', opts: ['Adds colors', 'Allows merging incremental incomplete backend/UI slices safely onto `main` disabled without long-lived diverging branches', 'Skips CI', 'Replaces commits'], ans: 1, exp: 'Prevents multi-week branch drift and conflict nightmares.' },
          { q: 'Best practice for release rollback in CI triggered via Git tags:', opts: ['Force-push `v3.0.0` backward', 'Deploy previous stable immutable artifact SHA OR `git revert` on `main` + ship `v3.0.2` cleanly!', 'Delete `.git`', 'Use `--hard` on origin'], ans: 1, exp: 'Forward immutable tags eliminate downstream cache/audit breaks.' }
        ]
      },
      {
        id: 'git-proj-audit-bisect',
        title: 'Project: Complete Regression Hunt & Reflog Rescue Lab',
        chapterTitle: 'Chapter 5: Production Releases & Interviews',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['End-to-End Bisect Hunt', 'Reflog Detached Rescue', 'Tagging Verified Fix'],
        shortSummary: 'Execute a realistic incident workflow combining automated `git bisect` bug hunting, safe `git revert` forward rollback on `main`, and `reflog` verification.',
        whyImportant: 'Practicing bisect + revert + reflog together cements real production Git muscle memory before real outages hit.',
        realWorldUse: 'Triaging silent regressions cleanly across active team trunks without corrupting shared commit history.',
        explanation: [
          'Combining `git bisect run` to locate a breaking commit with `git revert --no-edit <badSha>` gives an auditable, zero-rewrite production recovery pipeline.',
          'Verifying clean recovery with `git log --oneline -n 5` and checking `git reflog` confirms zero orphaned work remains.'
        ],
        howItWorks: 'Bisect start `[HEAD, v1.2.0]` -> automated test script -> `bisect reset` -> `revert --no-edit <culprit>` -> push verified fix.',
        syntax: 'git bisect start HEAD v1.2.0 && git bisect run npm test && git bisect reset && git revert --no-edit <culprit>',
        keyRules: [
          'Always return to trunk (`git bisect reset`) BEFORE creating your `git revert` commit.',
          'Never force-push `main` when a forward `git revert` preserves clean shared history.'
        ],
        commonMistakes: [
          'Forgetting `git bisect reset` and accidentally running `git revert` while still in detached bisect mode!'
        ],
        terminology: [
          { term: 'Automated Incident Triage Flow', definition: 'Chaining binary regression discovery (`bisect run`) directly into forward history-safe rollback (`revert`).' }
        ],
        code: `git bisect start HEAD v1.2.0\ngit bisect run npm test\ngit bisect reset\ngit revert --no-edit 8e41f92\ngit log --oneline -n 3`,
        expectedOutput: `8e41f92 is the first bad commit\n[main 2a9c401] Revert "refactor: optimize tax rounding"`,
        lineByLine: [
          { line: 'git bisect reset', explanation: 'Exits bisect detached HEAD cleanly back to active `main` branch tip.' },
          { line: 'git revert --no-edit 8e41f92', explanation: 'Creates a safe public undo commit rolling back only the isolated culprit change.' }
        ],
        exercise: {
          title: 'Safe Revert + Smoke Verification',
          question: 'Reset out of bisect (`git bisect reset`), revert offending commit `b4d1234` cleanly (`--no-edit`), and verify top 2 commits (`git log --oneline -n 2`).',
          requirements: ['Exit bisect first', 'Emit forward revert commit cleanly', 'Inspect short log verification'],
          starterCode: `# Exit bisect cleanly, revert commit b4d1234, print top 2 oneline logs\n`,
          hint: 'Run `git bisect reset`, `git revert --no-edit b4d1234`, then `git log --oneline -n 2`.',
          testCases: [{ input: '', expectedOutput: '99ef120 Revert "bad change"' }],
          solutionCode: `git bisect reset\ngit revert --no-edit b4d1234\ngit log --oneline -n 2`,
          solutionExplanation: 'Safe sequence guaranteeing clean trunk rollback without detached HEAD mishaps.'
        },
        mcqs: [
          { q: 'Why MUST `git bisect reset` precede `git revert <culprit>`?', opts: ['Faster compression', 'Without `reset`, `HEAD` remains detached on an old historical commit, so reverting fails to advance `main`!', 'Deletes tags', 'Flushes remote'], ans: 1, exp: 'Only apply fixes back on top of your target branch.' },
          { q: 'Once `git revert <badSha>` finishes cleanly, why verify `npm test` again before pushing?', opts: ['No reason', 'Ensures intervening commits landing *after* `<badSha>` did not depend on `<badSha>` and build cleanly!', 'Creates tags', 'Clears reflog'], ans: 1, exp: 'Always validate green CI locally/remotely after rolling back older commits.' },
          { q: 'If `git revert` itself hits a merge conflict because newer commits edited nearby lines:', opts: ['Panic and delete `.git`', 'Edit conflict markers cleanly preserving newer valid code, `git add`, then `git revert --continue`!', 'Force push', 'Use `git init`'], ans: 1, exp: 'Conflicts during partial backout resolve cleanly like normal merges.' },
          { q: 'When `git bisect run ./check.sh` detects the bug, what did `./check.sh` print/return on healthy commits vs broken ones?', opts: ['`1` good, `0` bad', 'Exit code `0` for healthy/good commits and non-zero (not `125`) for failing/bad commits!', 'Both `0`', 'JSON output'], ans: 1, exp: 'Standard POSIX `0` = healthy pass!' },
          { q: 'How quickly could you recover if you accidentally ran `git reset --hard HEAD~5` on `main` locally before pushing?', opts: ['Lost permanently', 'Sub-minute rescue via `git reflog` + `git reset --hard HEAD@{1}` cleanly restoring all 5 commits!', 'Re-clone from zero', 'Contact GitHub support'], ans: 1, exp: 'Local `reflog` tracks every local pointer jump.' }
        ]
      },
      {
        id: 'git-interview-scenarios',
        title: 'Git Edge Scenarios & Engineering Interviews',
        chapterTitle: 'Chapter 5: Production Releases & Interviews',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Merge vs Rebase Tradeoffs', 'Fix Wrong-Branch Commit', 'Erase Accidental Secret Commit', 'Large Repo Performance (Shallow/Sparse)'],
        shortSummary: 'Solve classic senior developer Git interview questions cleanly: rescuing commits accidentally made on `main`, choosing Merge vs Rebase, and scrubbing accidental large/secret history.',
        whyImportant: '"You accidentally committed 2 commits straight to `main` instead of a feature branch — how do you move them without losing work?" is a top real-world interview test!',
        realWorldUse: 'Moving accidental `main` commits safely onto `feat/x` in 3 commands (`switch -c`, `switch main`, `reset --hard origin/main`).',
        explanation: [
          '**Scenario 1 — Committed on `main` accidentally instead of a feature branch**: (1) `git switch -c feat/my-work` (anchors commits safely on new branch!); (2) `git switch main && git reset --hard HEAD~2` (or `origin/main`) to rewind local `main` back cleanly!',
          '**Scenario 2 — Committed huge binary/secret onto `main` pushed publicly**: `git rm` leaves history polluted -> revoke/rotate secrets FIRST, then run modern `git filter-repo` (`faster/safer successor to filter-branch`) and verify remote refspecs.'
        ],
        howItWorks: 'Walk cleanly through non-destructive branch creation before rewinding pointers, pick `rebase` vs `merge` thoughtfully per branch publicity, and prefer `filter-repo` + secret rotation on historical purges.',
        syntax: '# Move accidental commits from main -> feat/work:\ngit switch -c feat/work && git switch main && git reset --hard HEAD~2',
        keyRules: [
          'Create the new feature branch BEFORE resetting `main` backward so commits never float unreferenced!',
          'Use `--depth=1` shallow clones (CI) or `git sparse-checkout` on multi-gigabyte monorepos cleanly.'
        ],
        commonMistakes: [
          'Running `git reset --hard HEAD~2` on `main` FIRST before creating `feat/work` — requiring `reflog` rescue!'
        ],
        terminology: [
          { term: '`git filter-repo`', definition: 'Modern fast history rewriting tool replacing deprecated `filter-branch` to purge historical blobs/secrets safely.' },
          { term: 'Shallow Clone (`--depth=1`)', definition: 'Fetching strictly the latest snapshot without deep history for ultra-fast CI runner clones.' }
        ],
        code: `git switch -c feat/rescued-work\ngit switch main\ngit reset --hard origin/main\ngit switch feat/rescued-work`,
        expectedOutput: `Switched to a new branch 'feat/rescued-work'\nHEAD is now at 10c9e21 (origin/main) latest clean main`,
        lineByLine: [
          { line: 'git switch -c feat/rescued-work', explanation: 'Anchors accidental commits safely FIRST on `feat/rescued-work` before touching `main`.' },
          { line: 'git reset --hard origin/main', explanation: 'Resets local `main` cleanly back to remote trunk without losing anything.' }
        ],
        exercise: {
          title: 'Rescue Accidental Main Commits + Shallow CI Clone',
          question: 'Perform shallow CI clone depth `1` cleanly (`--depth=1`) and demonstrate moving accidental local commit on `main` (`feat/moved`) before rewinding `main` back `HEAD~1`.',
          requirements: ['Use shallow `--depth=1` clone syntax', 'Branch before rewind order cleanly'],
          starterCode: `# Shallow clone depth 1, then move 1 accidental commit from main onto feat/moved\n`,
          hint: 'Use `git clone --depth=1 https://github.com/org/repo.git` then `git switch -c feat/moved`, `git switch main`, `git reset --hard HEAD~1`.',
          testCases: [{ input: '', expectedOutput: "Switched to a new branch 'feat/moved'" }],
          solutionCode: `git clone --depth=1 https://github.com/org/repo.git\ngit switch -c feat/moved\ngit switch main\ngit reset --hard HEAD~1`,
          solutionExplanation: 'Preserves accidental work seamlessly without risking unreferenced dangling commits.'
        },
        mcqs: [
          { q: 'You committed 2 WIP commits directly on `main` (not pushed!) instead of `feat/payments`. Cleanest 3-step fix:', opts: ['Delete repo', '`git switch -c feat/payments`, `git switch main`, `git reset --hard HEAD~2`!', '`git reset --hard` FIRST then switch', '`git revert HEAD`'], ans: 1, exp: 'Branching FIRST preserves commits cleanly before resetting `main`.' },
          { q: 'Why do modern CI runners pass `git clone --depth=1` cleanly on large repos?', opts: ['Encrypts repo', 'Downloads strictly latest tip snapshot skipping 10 years of unrelated commits, cutting CI clone speed 10x!', 'Checks out all branches', 'Removes `.gitignore`'], ans: 1, exp: 'Shallow clones save gigabytes of CI ingress bandwidth (fetch history when computing tags/changelogs).' },
          { q: 'What separates Merge vs Rebase concisely in engineering interviews?', opts: ['Merge deletes history', 'Merge preserves true historical branch topology via 2-parent commits; Rebase replays commits onto a new base producing linear readable history (never on shared branches!)', 'Rebase is faster networks', 'Identical'], ans: 1, exp: 'Combine private rebase cleanup with clean trunk merges/squashes.' },
          { q: 'If a teammate accidentally pushed an unrevoked `AWS_SECRET` to public GitHub 10 minutes ago, what MUST happen FIRST before rewriting Git history (`filter-repo`)?', opts: ['Run `git gc`', '**Revoke and rotate the leaked AWS key immediately in IAM console** — bots scrape public commits within seconds!', 'Amend local commit', 'Rename `.env`'], ans: 1, exp: 'Credential revocation stops live exploitation before history cleanup.' },
          { q: 'Modern supported replacement tool recommended by Git documentation over legacy `git filter-branch` for purging large blobs:', opts: ['`git clean -fdx`', '`git filter-repo`', '`git cherry-pick`', '`git rebase --onto`'], ans: 1, exp: '`git filter-repo` runs orders of magnitude faster without `filter-branch` pitfalls.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'git-proj-release-flow',
    title: 'Zero-Downtime Hotfix & Release Tagging Pipeline',
    difficulty: 'Intermediate',
    overview: 'Execute full trunk-based release engineering: fix-forward on main, cherry-pick `-x` onto stable release branches, tag annotated SemVer builds, and publish selectively.',
    objectives: ['Isolate hotfixes cleanly without merging unfinished trunk features', 'Publish immutable annotated SemVer tags selectively'],
    requiredConcepts: ['Fix-Forward Trunk', 'Cherry-Pick Provenance (-x)', 'Annotated SemVer Tags'],
    steps: [
      'Pull verified main containing the hotfix commit.',
      'Backport cleanly onto the stable release branch with `-x`.',
      'Tag an annotated release version and push strictly branch + tag.'
    ],
    sourceCode: `git switch main\ngit pull origin main\ngit switch release/v2.4\ngit cherry-pick -x a1b2c3d\ngit tag -a v2.4.1 -m "Release v2.4.1: fix auth header edge"\ngit push origin release/v2.4 v2.4.1`,
    expectedResult: `[release/v2.4 f8c12a9] fix: auth header edge (cherry picked from commit a1b2c3d)\n * [new tag] v2.4.1 -> v2.4.1`,
    explanation: 'Guarantees zero feature leaks onto production hotfix releases while keeping audit linkage back to main.',
    extensions: ['Add GPG/SSH `-s` signature verification to release tags', 'Wire GitHub Action release notes generation on `v*` tags'],
    languageLabel: 'Git'
  },
  {
    id: 'git-proj-bisect-rescue',
    title: 'Automated Regression Triage (`bisect run`) & Forward Revert',
    difficulty: 'Intermediate',
    overview: 'Locate silent bugs across long commit histories automatically with `git bisect run`, safely restore trunk, and roll back cleanly via forward `git revert`.',
    objectives: ['Run unattended O(log N) binary regression search', 'Exit bisect safely and execute public forward rollback'],
    requiredConcepts: ['git bisect run', 'Detached Exit Reset', 'Forward Safe Revert'],
    steps: [
      'Specify known bad `HEAD` and healthy release tag cleanly.',
      'Execute automated smoke test script across midpoints.',
      'Reset to trunk and emit non-destructive revert commit.'
    ],
    sourceCode: `git bisect start HEAD v2.0.0\ngit bisect run npm test\ngit bisect reset\ngit revert --no-edit 8e41f92\ngit status -sb`,
    expectedResult: `8e41f92 is the first bad commit\n[main 77a12be] Revert "refactor: tax calc"`,
    explanation: 'Combines logarithmic fault isolation with safe shared-branch rollback discipline.',
    extensions: ['Handle unrelated broken commits using exit code `125` skip handling', 'Pair with `git reflog` recovery drills'],
    languageLabel: 'Git'
  },
  {
    id: 'git-proj-rebase-worktree',
    title: 'Clean PR Squash-Rebase & Parallel Worktree Review',
    difficulty: 'Advanced',
    overview: 'Keep local feature PR branches spotless with interactive `--autosquash` rebasing, safe `--force-with-lease` updates, and zero-disruption `git worktree` reviews.',
    objectives: ['Maintain parallel buildable PR review directories via worktrees', 'Polish messy commits safely before lease-checked push'],
    requiredConcepts: ['Git Worktrees', 'Autosquash Fixup Rebase', '--force-with-lease Safety'],
    steps: [
      'Spawn isolated sibling review worktree off target PR branch.',
      'Fold targeted fixup commits cleanly via `--autosquash`.',
      'Push updated PR branch safely checking remote state with `--force-with-lease`.'
    ],
    sourceCode: `git worktree add ../pr-review origin/feat/billing\ngit worktree list\ngit worktree remove ../pr-review\ngit rebase -i --autosquash origin/main\ngit push --force-with-lease origin feat/billing`,
    expectedResult: `Preparing worktree (detached HEAD)\nSuccessfully rebased and updated refs/heads/feat/billing.`,
    explanation: 'Maximizes multi-tasking focus without corrupting dev caches or clobbering peer commits.',
    extensions: ['Configure `rebase.autoSquash true` globally', 'Add SSH commit signing (`gpg.format ssh`)'],
    languageLabel: 'Git'
  }
];

export const batch7GitCourse = {
  modules,
  projects
};
