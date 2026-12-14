import type { CurriculumModule, ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules: CurriculumModule[] = buildRichCourseModules('Bash', 'simulated', [
  {
    id: 'linux-m1-files-perms',
    title: 'Module 1: Linux Filesystem, Navigation, Permissions & Users',
    description: 'Master Unix FHS directories (`/etc`, `/var`, `/proc`), CLI file operations, octals & `chmod`/`chown`, pipelines, and `sudo` boundaries.',
    topics: [
      {
        id: 'linux-filesystem-hierarchy',
        title: 'Linux Filesystem Hierarchy Standard (FHS): `/etc`, `/var`, `/proc`, `/tmp`',
        chapterTitle: 'Chapter 1: Core Linux Filesystem & Permissions',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Unified Root Tree /', '/etc configs vs /var logs', '/proc & /sys virtual kernel FS', '/tmp sticky bit'],
        shortSummary: 'Navigate standard Linux server directories confidently knowing where configs, system logs, mounted volumes, and live kernel stats reside.',
        whyImportant: 'Knowing `/etc/nginx` holds configs, `/var/log` holds logs, and `/proc/cpuinfo` reads live kernel RAM stats speeds server diagnostics immediately.',
        realWorldUse: 'Locating nginx/systemd configs cleanly in SSH server triage sessions.',
        explanation: [
          'Linux mounts EVERY disk, USB, and virtual device inside ONE unified tree starting at `/`: **`/etc`** holds host configs, **`/var`** holds mutable logs/databases/queues, **`/usr`** holds installed binaries/libraries, **`/home`** holds user directories, and **`/tmp`** provides world-writable scratch space protected by the Sticky Bit (`mode 1777`, preventing deleting other users’ temp files).',
          'Special virtual filesystems **`/proc`** and **`/sys`** contain zero real disk bytes — reading `/proc/meminfo` or `/proc/<pid>/fd` queries live OS kernel tables straight in memory!'
        ],
        howItWorks: 'Inspect mount layouts via `lsblk` or `df -h`, inspect standard system directories via `ls -la`, and inspect live process metrics under `/proc`.',
        syntax: 'ls -la /etc/nginx /var/log\ncat /proc/cpuinfo | head -n 5\nls -ld /tmp   # drwxrwxrwt (Sticky bit prevents deleting peers files!)',
        keyRules: [
          'Never store persistent uploads or databases inside `/tmp` (routinely wiped on reboot or low disk!).',
          'Remember `/proc` reads virtual live kernel telemetry, not static disk backups.'
        ],
        commonMistakes: [
          'Deleting `/var/log` completely while trying to clean disk space (`truncate logs safely rather than deleting active files open by daemons!`).'
        ],
        terminology: [
          { term: 'FHS (Filesystem Hierarchy Standard)', definition: 'Standardized Linux layout assigning consistent roles to `/etc`, `/var`, `/usr`, `/proc`, and `/tmp`.' },
          { term: 'Sticky Bit (`1777`)', definition: 'Directory permission ensuring only file owners or root can unlink files inside shared `/tmp` folders.' }
        ],
        code: `ls -ld /etc /var/log /tmp\ncat /proc/loadavg\ndf -h /`,
        expectedOutput: `drwxr-xr-x /etc\ndrwxrwxrwt /tmp\n0.42 0.38 0.31 1/180 2410`,
        lineByLine: [
          { line: 'ls -ld /etc /var/log /tmp', explanation: 'Inspects permissions of the directories themselves (`-d`) cleanly verifying sticky `t` bit on `/tmp`.' },
          { line: 'cat /proc/loadavg', explanation: 'Reads 1/5/15-minute kernel CPU+I/O run-queue load averages straight from `/proc`.' }
        ],
        exercise: {
          title: 'Inspect Virtual Memory Telemetry and Sticky Temp',
          question: 'Verify sticky-bit permissions on `/tmp` (`ls -ld /tmp`) and read top memory fields cleanly (`head -n 3 /proc/meminfo`).',
          requirements: ['Use ls -ld avoiding listing contents inside /tmp', 'Read kernel /proc/meminfo cleanly'],
          starterCode: `# Inspect /tmp directory mode and top 3 lines of /proc/meminfo\n`,
          hint: 'Run `ls -ld /tmp` followed by `head -n 3 /proc/meminfo`.',
          testCases: [{ input: '', expectedOutput: 'drwxrwxrwt root root /tmp\nMemTotal: 16384000 kB' }],
          solutionCode: `ls -ld /tmp\nhead -n 3 /proc/meminfo`,
          solutionExplanation: 'Combines metadata inspection (`-d`) with live kernel virtual proc telemetry.'
        },
        mcqs: [
          { q: 'Standard Linux directory holding system-wide service configuration files like `nginx.conf` and `fstab`:', opts: ['`/tmp`', '`/etc`', '`/bin`', '`/proc`'], ans: 1, exp: '`/etc` centralizes host and daemon configs.' },
          { q: 'Why does `/tmp` display trailing `"t"` permission `drwxrwxrwt` (`1777`)?', opts: ['Temporary TLS', 'Sticky Bit: everyone can create files in `/tmp`, yet ONLY the creator or `root` can delete/rename their own files!', 'Executable folder', 'Read-only disk'], ans: 1, exp: 'Stops users from deleting peer sessions/sockets sitting in shared `/tmp`.' },
          { q: 'What happens physically on disk when you run `cat /proc/meminfo`?', opts: ['Reads SSD log file', 'Kernel dynamically formats live memory kernel structures in RAM with zero SSD disk I/O!', 'Runs `apt update`', 'Reboots swap'], ans: 1, exp: '`/proc` is a virtual kernel procfs interface.' },
          { q: 'Standard location for mutable daemon logs, mail spools, and variable server state:', opts: ['`/usr/bin`', '`/var` (`/var/log`)', '`/boot`', '`/dev`'], ans: 1, exp: 'Keep read-only binaries under `/usr` separate from growing `/var` state.' },
          { q: 'Why does `ls -ld /etc` behave differently from `ls -l /etc`?', opts: ['Faster sorting', '`-d` inspects the `/etc` directory inode metadata itself rather than listing 100 files inside it!', 'Hides permissions', 'Deletes files'], ans: 1, exp: 'Essential flag for auditing folder ownership & ACLs.' }
        ]
      },
      {
        id: 'linux-navigation-files',
        title: 'File Manipulation (`cp`, `mv`, `rm -i`, `mkdir -p`) & Globbing',
        chapterTitle: 'Chapter 1: Core Linux Filesystem & Permissions',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['mkdir -p nested creation', 'cp -a archive preservation', 'mv atomic same-FS rename', 'Safe rm guards & wildcard pitfalls'],
        shortSummary: 'Create nested folders (`mkdir -p`), duplicate trees preserving ownership (`cp -a`), rename cleanly with `mv`, and avoid catastrophic wildcard `rm` typos.',
        whyImportant: 'Adding one accidental space inside `rm -rf ./dist *` wipes the entire current folder — knowing `cp -a`, `--`, and quoting guards prevents catastrophic data loss.',
        realWorldUse: 'Safe asset staging, atomic directory swaps (`mv`), and automated recursive setup.',
        explanation: [
          '**`mkdir -p app/src/routes`** creates missing parent directories silently without failing if directories already exist! **`cp -a`** (`archive`) mirrors recursive directories preserving timestamps, permissions, and symlinks (`far better than plain cp -r`).',
          'Watch wildcard safety: filenames starting with hyphens (`-rf`) expand into dangerous `rm` flags unless guarded cleanly after **`--`** (`rm -- -badfile`), and **`mv`** on the same filesystem performs an instant metadata rename rather than copying gigabytes!'
        ],
        howItWorks: 'Pass `-p` on `mkdir`, `-a` on `cp`, verify targets before `rm -rf`, and double-dash `--` before untrusted or dash-prefixed filenames.',
        syntax: 'mkdir -p logs/archive/2026\ncp -a config/ config.bak/\nmv release.tmp release.live    # Atomic pointer swap on same filesystem!',
        keyRules: [
          'Double-check `echo rm target/*` before running destructive `rm -rf` glob expansions.',
          'Remember `mv` across DIFFERENT disks/mounts copies + deletes, whereas same-filesystem `mv` atomically swaps inodes in O(1)!',
          'Use `--` after commands when deleting weirdly named files starting with `-`.'
        ],
        commonMistakes: [
          'Running `cp -r` when copying app bundles with symlinks instead of `cp -a`, breaking symlinks or stripping file timestamps.'
        ],
        terminology: [
          { term: 'Archive Copy (`cp -a`)', definition: 'Recursive copy preserving symlinks, permissions, ownership, and timestamps (`-dR --preserve=all`).' },
          { term: 'End-of-Options (`--`)', definition: 'POSIX separator ensuring filenames starting with `-` are never misinterpreted as command switches.' }
        ],
        code: `mkdir -p deploy/releases/v2\ncp -a deploy/releases/v2 deploy/releases/v2.bak\nmv deploy/releases/v2.bak deploy/current\nls -la deploy/`,
        expectedOutput: `drwxr-xr-x current\ndrwxr-xr-x releases`,
        lineByLine: [
          { line: 'mkdir -p deploy/releases/v2', explanation: 'Creates full nested tree idempotently with zero errors if parents exist.' },
          { line: 'cp -a deploy/releases/v2 deploy/releases/v2.bak', explanation: 'Mirrors directory tree preserving permissions and timestamps.' }
        ],
        exercise: {
          title: 'Safe Recursive Scaffolding & Rename',
          question: 'Create nested `workspace/logs/daily` safely (`mkdir -p`), touch `app.log`, copy preserving attributes (`cp -a`) to `app.log.bak`, and inspect cleanly.',
          requirements: ['Use idempotent mkdir -p', 'Preserve attributes via cp -a'],
          starterCode: `# Create nested workspace/logs/daily, touch app.log, copy with -a to .bak\n`,
          hint: 'Run `mkdir -p workspace/logs/daily`, `touch workspace/logs/daily/app.log`, `cp -a workspace/logs/daily/app.log workspace/logs/daily/app.log.bak`.',
          testCases: [{ input: '', expectedOutput: 'app.log app.log.bak created' }],
          solutionCode: `mkdir -p workspace/logs/daily\ntouch workspace/logs/daily/app.log\ncp -a workspace/logs/daily/app.log workspace/logs/daily/app.log.bak`,
          solutionExplanation: 'Creates safe idempotent directories and attribute-preserving backups cleanly.'
        },
        mcqs: [
          { q: 'Why prefer `cp -a src/ dest/` over basic `cp -r src/ dest/` when backing up configs or app builds?', opts: ['Skips subdirectories', '`-a` preserves symlinks as symlinks, permissions, timestamps, and mode bits instead of dereferencing/resetting them!', 'Faster CPU only', 'Encrypts files'], ans: 1, exp: 'Preserves full file metadata and link targets accurately.' },
          { q: 'What does `-p` do in `mkdir -p a/b/c`?', opts: ['Prompts user', 'Creates missing parent dirs automatically and stays silent if `a/b/c` already exists (`idempotent!`)', 'Sets password', 'Deletes old dir'], ans: 1, exp: 'Safe standard inside provisioning and CI scripts.' },
          { q: 'How do you safely delete a stray accidental file literally named `-f` without `rm` interpreting it as a flag?', opts: ['`rm -f`', '`rm -- -f` (double-dash ends flag parsing!)', '`mv -f`', '`rmdir -f`'], ans: 1, exp: 'Or use `./-f` explicit relative path prefix.' },
          { q: 'Why is `mv staging_build.tar.gz live.tar.gz` safe for zero-downtime atomic artifact swaps on the SAME disk partition?', opts: ['Writes zero disk blocks', 'Swaps directory entry pointer atomically in one kernel rename syscall (`never exposing half-written bytes!`)', 'Auto restarts nginx', 'Skips permissions'], ans: 1, exp: 'Readers see either complete old file or complete new file cleanly.' },
          { q: 'Dangerous typo inside `rm -rf /var/app/tmp *`:', opts: ['No effect', 'That stray space before `*` tells `rm` to delete BOTH `tmp` AND EVERY file in your current working directory!', 'Slows deletion', 'SyntaxError'], ans: 1, exp: 'Inspect commands or echo glob targets before running `-rf`.' }
        ]
      },
      {
        id: 'linux-viewing-pagers',
        title: 'Inspecting Large Files & Live Logs (`less`, `head`, `tail -f`, `wc`)',
        chapterTitle: 'Chapter 1: Core Linux Filesystem & Permissions',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Why never cat 5GB logs', 'tail -F log rotation safe', 'less /pattern search', 'wc -l counting lines & bytes'],
        shortSummary: 'Stream gigantic 10 GB server logs smoothly without freezing terminals using `head`, `tail -F`, `less`, and `wc -l`.',
        whyImportant: 'Running `cat production.log` on a 4 GB file dumps millions of lines choking SSH sessions; `less` opens instantly in O(1) memory, and `tail -F` survives log rotation!',
        realWorldUse: 'Live-tailing `/var/log/nginx/error.log` across midnight `logrotate` rotations cleanly.',
        explanation: [
          '**`less`** pages huge files lazily reading strictly visible screen lines (`press /error then Enter to search forward, G for bottom, q to quit`).',
          'For live log streaming, **`tail -F`** (`capital -F`) surpasses lowercase `tail -f`: when `logrotate` renames `app.log -> app.log.1` and creates a fresh inode `app.log`, `-f` keeps staring blindly at rotated `.log.1` whereas **`-F` re-opens the fresh filename automatically**!'
        ],
        howItWorks: 'Slice top lines via `head -n 20`, inspect bottom or live stream via `tail -n 50` / `tail -F`, search interactively in `less`, and count lines with `wc -l`.',
        syntax: 'head -n 20 app.log\ntail -n 100 -F /var/log/app.log   # Survives logrotate!\nwc -l errors.txt',
        keyRules: [
          'ALWAYS use `tail -F` (not lowercase `-f`) when monitoring services managed by `logrotate`.',
          'Avoid dumping multi-megabyte binary/log streams with `cat` straight onto interactive terminals (`use less or head`).'
        ],
        commonMistakes: [
          'Monitoring `tail -f /var/log/app.log` overnight and missing live morning errors cleanly after midnight log rotation shifted the inode.'
        ],
        terminology: [
          { term: '`tail -F` vs `-f`', definition: 'Lowercase `-f` follows descriptor/inode forever; uppercase `-F` retries by path seamlessly across log rotations.' },
          { term: 'Lazy Paging (`less`)', definition: 'Reading file offsets on demand so gigabyte logs inspect instantaneously without loading into RAM.' }
        ],
        code: `head -n 15 /var/log/syslog\ntail -n 50 -F /var/log/nginx/error.log\nwc -l /var/log/nginx/error.log`,
        expectedOutput: `Dec 14 10:01:02 web kernel: initialized\n[following /var/log/nginx/error.log across rotations]\n1420 /var/log/nginx/error.log`,
        lineByLine: [
          { line: 'tail -n 50 -F /var/log/nginx/error.log', explanation: 'Prints trailing 50 entries and keeps tailing live across file rotations.' }
        ],
        exercise: {
          title: 'Slice Lines 101-120 From Huge File',
          question: 'Extract strictly lines 1 through 10 cleanly with `head`, and check exact line count with `wc -l` for `/var/log/auth.log`.',
          requirements: ['Use bounded head slice', 'Count lines explicitly with wc -l'],
          starterCode: `# Print top 10 lines cleanly and count lines in /var/log/auth.log\n`,
          hint: 'Use `head -n 10 /var/log/auth.log` followed by `wc -l /var/log/auth.log`.',
          testCases: [{ input: '', expectedOutput: '842 /var/log/auth.log' }],
          solutionCode: `head -n 10 /var/log/auth.log\nwc -l /var/log/auth.log`,
          solutionExplanation: 'Quickly previews structured headers and total row density in milliseconds.'
        },
        mcqs: [
          { q: 'Why prefer `tail -F` over lowercase `tail -f` when tailing active Linux server logs?', opts: ['Draws colors', '`-F` follows the filename path automatically if `logrotate` swaps/rotates the underlying file inode cleanly!', 'Compresses output', 'Faster SSH'], ans: 1, exp: 'Lowercase `-f` follows the old renamed inode forever.' },
          { q: 'Why does `less 10gb.log` open instantly without spiking RAM whereas editors like Nano/cat hang?', opts: ['Compresses file', '`less` reads and buffers strictly chunks near the viewport on demand cleanly', 'Deletes old lines', 'Uses GPU'], ans: 1, exp: 'Paging avoids eager whole-file reads.' },
          { q: 'Inside `less`, keys jumping directly to END of file vs searching `"Timeout"`:', opts: ['`q` and `s`', '`G` (capital G jumps to end) and `/Timeout` + Enter (`n` cycles next match)', '`Ctrl+S`', '`Esc`'], ans: 1, exp: 'Essential muscle memory inside log inspection.' },
          { q: 'Count strictly how many newline-delimited lines exist in `users.csv`:', opts: ['`wc -c users.csv`', '`wc -l users.csv`', '`tail users.csv`', '`ls -l`'], ans: 1, exp: '`-l` lines, `-w` words, `-c` bytes.' },
          { q: 'Check trailing 100 entries on a static log file cleanly:', opts: ['`cat`', '`tail -n 100 app.log`', '`head -n 100`', '`ls -lt`'], ans: 1, exp: 'Skips reading top millions of lines.' }
        ]
      },
      {
        id: 'linux-perms-pipes',
        title: 'Permissions (`chmod`, `chown`), Umask & Stream Pipelines (`|`)',
        chapterTitle: 'Chapter 1: Core Linux Filesystem & Permissions',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['rwx Owner/Group/Other octals', 'chown user:group recursive', 'umask defaults', 'Chaining stdin/stdout pipes'],
        shortSummary: 'Secure scripts, web roots, and private keys with `chmod` / `chown`, and compose Unix pipelines chaining small single-purpose tools seamlessly.',
        whyImportant: 'Incorrect ownership/modes break nginx/SSH immediately (`644` vs `600` vs `755`), while `|` pipelines eliminate manual spreadsheet cleanup.',
        realWorldUse: 'Locking private SSH keys (`chmod 600`), granting script execute bits (`chmod +x`), and filtering top error counts via pipes.',
        explanation: [
          'Every inode tracks Owner UID, Group GID, and 9 permission bits (**`r=4, w=2, x=1`** across Owner, Group, Others). Note on **directories**, **`x` (execute/traverse bit)** grants permission to enter/access files inside — without `x`, `r` alone only lists filenames without letting you open them!',
          'Pipe (`|`) joins standard output (`stdout`) of Command A directly to standard input (`stdin`) of Command B cleanly (`grep | sort | uniq -c | sort -nr | head`).'
        ],
        howItWorks: 'Apply `chmod 600` on secrets/keys, `chmod +x` on CLI scripts, `chown -R svc:svc` on data folders, and chain pure Unix stream filters cleanly via `|`.',
        syntax: 'chmod 600 ~/.ssh/id_ed25519    # Owner rw ONLY\nchmod 755 scripts/deploy.sh    # Owner rwx, group/others rx\nchown -R www-data:www-data /var/www/uploads',
        keyRules: [
          'Never assign `chmod 777` on production web/API directories — use least privilege (`755` dirs, `644` configs, `600` secrets) owned by the service account!',
          'Scripts need BOTH `chmod +x` AND a valid shebang (`#!/usr/bin/env bash`) to run directly via `./script.sh`.'
        ],
        commonMistakes: [
          'Removing `x` execute bit on a folder expecting users can still read `folder/index.html` cleanly (`dirs need x bit to traverse inodes!`).'
        ],
        terminology: [
          { term: 'Directory Traverse (`x`) Bit', definition: 'Permission allowing access into a directory and opening known paths inside it.' },
          { term: 'Unix Pipeline (`|`)', definition: 'Connecting `stdout` of one tool directly into `stdin` of the next via kernel pipe buffers.' }
        ],
        code: `chmod 600 ~/.ssh/deploy_key\nchmod 755 scripts/release.sh\ngrep "500" access.log | awk '{print $7}' | sort | uniq -c | sort -nr | head -n 5`,
        expectedOutput: `  48 /api/checkout\n  12 /api/login`,
        lineByLine: [
          { line: 'chmod 600 ~/.ssh/deploy_key', explanation: 'Locks private key strictly to owner read/write so SSH accepts it safely.' },
          { line: 'grep "500" access.log | awk ... | sort | uniq -c | sort -nr | head -n 5', explanation: 'Chains classic Unix pipeline summarizing top-5 HTTP 500 routes in 1 line!' }
        ],
        exercise: {
          title: 'Harden Secret Key and Summarize Error Logs via Pipe',
          question: 'Set permissions on `api.key` to `600`, make `run.sh` executable (`+x`), and pipe `app.log` filtering `"ERROR"` lines sorted uniquely with counts (`sort | uniq -c`).',
          requirements: ['Apply 600 on key', 'Add executable flag cleanly', 'Chain grep -> sort -> uniq -c'],
          starterCode: `# Lock api.key (600), mark run.sh executable, count unique ERROR lines in app.log\n`,
          hint: 'Run `chmod 600 api.key`, `chmod +x run.sh`, and `grep "ERROR" app.log | sort | uniq -c`.',
          testCases: [{ input: '', expectedOutput: '  14 ERROR DB_TIMEOUT' }],
          solutionCode: `chmod 600 api.key\nchmod +x run.sh\ngrep "ERROR" app.log | sort | uniq -c`,
          solutionExplanation: 'Enforces key security and composes sorted deduplicated error aggregation cleanly.'
        },
        mcqs: [
          { q: 'Why MUST `sort` precede `uniq -c` inside `grep ERR log | sort | uniq -c`?', opts: ['Pretty output', '`uniq` ONLY collapses **adjacent duplicate lines** (`O(N)` streaming), so sorting groups matching lines together first!', 'Saves CPU', 'Required by SSH'], ans: 1, exp: 'Forgetting `sort` leaves scattered identical errors ungrouped!' },
          { q: 'On a Linux **directory** `/var/data`, what does removing `+x` (`chmod 644 /var/data`) block?', opts: ['Deleting `/tmp`', 'Cannot `cd /var/data` or open `/var/data/file.txt` even though `r` allows listing filenames!', 'Network ports', 'Bash scripts only'], ans: 1, exp: 'Directories require execute (`x`) for inode path lookup.' },
          { q: 'Why does OpenSSH refuse private keys set to `644` (`rw-r--r--`)?', opts: ['Wrong owner only', 'Others on the server can read (`r`) your private secret key — set `chmod 600` cleanly!', 'Too small', 'Lacks `+x`'], ans: 1, exp: 'Strict private key permissions reject world/group visibility.' },
          { q: 'What does `chown -R appuser:appgroup /srv/data` change?', opts: ['File contents', 'Recursively updates Owner and Group of `/srv/data` and all contents cleanly', 'Only adds `+x`', 'Changes `$PATH`'], ans: 1, exp: 'Matches directory ownership cleanly to non-root service accounts.' },
          { q: 'Why does `uniq -c | sort -nr` appear after `sort | uniq -c`?', opts: ['Duplicates again', 'Re-sorts output numerically descending (`-nr`) so top highest error counts appear first!', 'Counts bytes', 'Replaces `grep`'], ans: 1, exp: 'First `sort` groups lines alphabetically; second `sort -nr` ranks counts descending.' }
        ]
      },
      {
        id: 'linux-users-sudo',
        title: 'Users, Groups, Least Privilege (`sudo`, `id`, `/etc/passwd`)',
        chapterTitle: 'Chapter 1: Core Linux Filesystem & Permissions',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['UID 0 vs normal accounts', 'id & groups checks', 'sudo scoped commands', 'Never login as raw root in prod'],
        shortSummary: 'Audit user IDs (`id`), group memberships (`docker`, `sudo`), and manage administrative commands safely with logged `sudo` rather than root shells.',
        whyImportant: 'Running daily terminals or SSH logins directly as `root` bypasses audit attribution and turns any accidental typo into instant server wipeout.',
        realWorldUse: 'Adding service deploy users cleanly (`usermod -aG`) and checking active privilege context via `id`.',
        explanation: [
          'Every Linux process carries numeric UID (`0 = root`, `1000+ = normal users`) and Group IDs (`id` prints exact UID/GID/groups). Login accounts live publicly in `/etc/passwd` (no passwords — hashed salts sit protected inside root-only `/etc/shadow`!).',
          'Use **`sudo <cmd>`** (`logged cleanly to journald/auth.log`) instead of opening permanent `sudo su` root shells. When adding an existing user to a group (`docker`), ALWAYS pass **`usermod -aG docker alice`** — forgetting **`-a`** (`append`) overwrites and REMOVES Alice from `sudo` and all other secondary groups!!'
        ],
        howItWorks: 'Check user/group context via `id`, inspect `sudo -l` allowed capabilities, and use `-aG` exclusively when appending secondary groups.',
        syntax: 'id                          # Print UID, GID & supplementary groups\nsudo -l                     # Show allowed sudo rules for current user\nsudo usermod -aG docker dev # ALWAYS pair -a with -G!',
        keyRules: [
          'NEVER omit `-a` (`append`) when calling `usermod -G group user` — missing `-a` strips the user from every other group (including `sudo`!).',
          'Note adding a user to group `docker` grants effective root-equivalent host privileges (treat `docker` group carefully!).'
        ],
        commonMistakes: [
          'Running `sudo usermod -G www-data deployuser` without `-a`, silently kicking `deployuser` out of `sudo`!'
        ],
        terminology: [
          { term: '`/etc/passwd` vs `/etc/shadow`', definition: 'Public account metadata file (`UID, shell, home`) vs strictly root-readable hashed passwords file.' },
          { term: 'Append Flag (`usermod -aG`)', definition: 'Adding supplementary groups non-destructively without wiping existing group memberships.' }
        ],
        code: `id\nsudo -l\nsudo usermod -aG www-data deploy`,
        expectedOutput: `uid=1000(deploy) gid=1000(deploy) groups=1000(deploy),27(sudo)\nUser deploy may run scoped commands via sudo`,
        lineByLine: [
          { line: 'sudo usermod -aG www-data deploy', explanation: 'Safely appends `www-data` alongside existing `sudo` group membership.' }
        ],
        exercise: {
          title: 'Audit Identity and Verify Sudo Scope',
          question: 'Print numeric UID/groups (`id`), check current effective user (`whoami`), and list allowed sudo entries (`sudo -l`).',
          requirements: ['Check identity and group context cleanly'],
          starterCode: `# Inspect UID/groups, effective user name, and sudo capabilities\n`,
          hint: 'Run `id`, `whoami`, `sudo -l`.',
          testCases: [{ input: '', expectedOutput: 'uid=1000(ops) gid=1000(ops)' }],
          solutionCode: `id\nwhoami\nsudo -l`,
          solutionExplanation: 'Quick pre-flight verification before modifying services or directories.'
        },
        mcqs: [
          { q: 'Catastrophic mistake running `sudo usermod -G docker alice` WITHOUT `-a`:', opts: ['Fails syntax', 'Replaces ALL of Alice’s existing groups with strictly `docker` (stripping her `sudo` access immediately!)', 'Deletes Alice', 'Adds 100 groups'], ans: 1, exp: 'ALWAYS combine `-a` and `-G` (`-aG`)!' },
          { q: 'Which file holds salted hashed user passwords readable strictly by `root`, NOT inside world-readable `/etc/passwd`?', opts: ['`/etc/hosts`', '`/etc/shadow`', '`/proc/pw`', '`/tmp/keys`'], ans: 1, exp: 'Keeping hashes in `/etc/shadow` stops unprivileged local users running offline crackers.' },
          { q: 'Why prefer targeted `sudo systemctl restart nginx` over logging in directly via `ssh root@prod`?', opts: ['Faster encryption', 'Creates accountable per-user audit trails in auth logs and forces deliberate privilege elevation per admin step', 'Works without passwords always', 'Bypasses firewalls'], ans: 1, exp: 'Least-privilege daily shells reduce blast radius sharply.' },
          { q: 'Note after adding yourself cleanly to a new group (`usermod -aG www-data me`), why does `id` in the SAME shell NOT show it immediately?', opts: ['Command failed', 'Group memberships load at login/new shell session (`re-login or run newgrp www-data`)!', 'Cache disk bug', 'Need reboot kernel'], ans: 1, exp: 'Existing processes keep inherited session token groups.' },
          { q: 'User ID `0` on every POSIX/Linux system ALWAYS represents:', opts: ['`nobody` unprivileged', '`root` omnipotent superuser', '`nginx`', '`daemon`'], ans: 1, exp: 'Any username assigned UID `0` holds complete kernel root bypasses.' }
        ]
      }
    ]
  },
  {
    id: 'linux-m2-text-search',
    title: 'Module 2: Finding Files, Text Processing (`grep`, `sed`, `awk`) & Archives',
    description: 'Locate files rapidly by size/mtime (`find`), stream-process gigabyte text cleanly (`grep`, `sed`, `awk`, `sort`), archive with `tar`, and manage links & cron.',
    topics: [
      {
        id: 'linux-find-grep',
        title: 'Surgical Search: `find`, `xargs` & `grep`/`ripgrep`',
        chapterTitle: 'Chapter 2: Search, Text Streams & Automation',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['find -name -type -mtime -size', 'find -exec ... + batching', 'grep -rnE recursive regex', 'Handling spaces via -print0 | xargs -0'],
        shortSummary: 'Locate oversized logs, old backups, or code patterns rapidly across deep directory trees using `find` and `grep -rn`, safely handling filenames containing spaces.',
        whyImportant: 'Finding which `.log` over `500M` filled disk or grepping an API key across 5,000 files takes 1 second with `find`/`grep` — and knowing `-print0` prevents space-in-filename crashes!',
        realWorldUse: 'Purging logs older than 14 days cleanly (`find /var/log -name "*.log" -mtime +14 -delete`) and recursive code searches.',
        explanation: [
          '**`find`** walks directory trees by metadata (`-type f`, `-name "*.ts"`, `-size +100M`, `-mtime +7`). Run batched actions via **`-exec cmd {} +`** (passing thousands per binary launch like `xargs`) or **`-print0 | xargs -0`** so filenames with spaces never split into broken args!',
          '**`grep -rn`** (`recursive`, `line-number`) searches file *contents* (`-i` case-insensitive, `-E` extended regex, `-l` print matching filenames only, `--exclude-dir=node_modules`).'
        ],
        howItWorks: 'Filter files cleanly with `find` predicates before acting (`never pipe unquoted filenames directly into xargs without -0`), and exclude noisy build trees in `grep`.',
        syntax: 'find /var/log -type f -name "*.log" -size +100M\nfind . -name "*.tmp" -print0 | xargs -0 rm -f\ngrep -rn --exclude-dir=node_modules "JWT_SECRET" src/',
        keyRules: [
          'Always pass `-print0 | xargs -0` (or `-exec ... +`) when piping `find` into destructive commands so spaces in filenames stay atomic!',
          'Add `--exclude-dir=node_modules --exclude-dir=.git` (or use `rg`) to avoid wasting minutes searching vendored junk.'
        ],
        commonMistakes: [
          'Running `find . | xargs rm` when a folder has `"My Document.txt"` -> `rm` receives `"My"` and `"Document.txt"` separately!'
        ],
        terminology: [
          { term: 'Null-Delimited Piping (`-print0` / `-0`)', definition: 'Separating paths with `\\0` NUL bytes cleanly so spaces, quotes, and newlines inside filenames never split arguments.' },
          { term: 'Batched Exec (`-exec ... +`)', definition: 'Passing multiple found paths per single command invocation instead of spawning 1 new process per file (`\\;`).' }
        ],
        code: `find /var/log -type f -name "*.log" -mtime +7 -size +10M\ngrep -rn --exclude-dir=node_modules -E "TODO|FIXME" src/\nfind . -type f -name "*.bak" -print0 | xargs -0 rm -f`,
        expectedOutput: `/var/log/api-old.log\nsrc/auth.ts:42:// TODO: rotate key cleanly`,
        lineByLine: [
          { line: 'find /var/log -type f -name "*.log" -mtime +7 -size +10M', explanation: 'Matches regular `.log` files older than 7 days exceeding 10 MiB.' },
          { line: 'find . -type f -name "*.bak" -print0 | xargs -0 rm -f', explanation: 'Handles spaces in `.bak` paths safely using NUL byte delimiters.' }
        ],
        exercise: {
          title: 'Recursive Safe Search Excluding Node Modules',
          question: 'Search recursively with line numbers (`-rn`) for `"process.env"` under `src/` excluding `.git`, and find regular `.log` files over `50M` in `/var/log`.',
          requirements: ['Exclude .git directory in grep', 'Filter find strictly for regular files (-type f) over +50M'],
          starterCode: `# Grep process.env under src/ excluding .git, then find .log >50M in /var/log\n`,
          hint: 'Use `grep -rn --exclude-dir=.git "process.env" src/` and `find /var/log -type f -name "*.log" -size +50M`.',
          testCases: [{ input: '', expectedOutput: 'src/config.ts:4:const port = process.env.PORT;' }],
          solutionCode: `grep -rn --exclude-dir=.git "process.env" src/\nfind /var/log -type f -name "*.log" -size +50M`,
          solutionExplanation: 'Quickly audits env config references and oversized log culprits cleanly.'
        },
        mcqs: [
          { q: 'Why does `find . -name "*.log" | xargs rm` crash or delete wrong filenames if a file is named `"app error.log"`?', opts: ['Uses uppercase', 'Whitespace splits `"app"` and `"error.log"` into TWO separate arguments — use `find ... -print0 | xargs -0 rm`!', 'Needs root', 'Sorts backwards'], ans: 1, exp: 'NUL characters (`\\0`) cannot appear in POSIX file paths, guaranteeing lossless split safety.' },
          { q: 'Difference between terminating `find -exec rm {} \\;` vs `find -exec rm {} +`:', opts: ['`+` fails spaces', '`\\;` spawns a separate `rm` process per single file (slow!); `+` batches hundreds safely per invocation like `xargs`!', 'Identical', '`+` previews only'], ans: 1, exp: 'Batched `+` slashes fork overhead dramatically.' },
          { q: 'Which `grep` flag prints ONLY filenames containing at least one match (handy to feed lists cleanly)?', opts: ['`-n`', '`-l` (`--files-with-matches`)', '`-v`', '`-i`'], ans: 1, exp: 'Note `-L` prints files with ZERO matches cleanly too!' },
          { q: 'Difference between `find . -mtime +7` vs `-mtime -7`:', opts: ['Size bytes', '`+7` selects files modified STRICTLY MORE than 7 days ago (`older`); `-7` selects files modified within the last 7 days (`newer`)!', 'Permission mask', 'Depth limit'], ans: 1, exp: '`+` older than threshold; `-` newer than threshold.' },
          { q: 'Flag telling `grep` to invert matches (print all lines that DO NOT match `"healthz"`):', opts: ['`-E`', '`-v` (`--invert-match`)', '`-r`', '`-c`'], ans: 1, exp: 'Invaluable for stripping noisy Kubernetes healthcheck hits out of access logs!' }
        ]
      },
      {
        id: 'linux-sed-awk-streams',
        title: 'Stream Editing & Column Extraction (`sed` & `awk`)',
        chapterTitle: 'Chapter 2: Search, Text Streams & Automation',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['sed search/replace delimiter tricks', 'In-place sed -i backups', 'awk $1 $NF field actions', 'awk pattern { sum += $3 } END'],
        shortSummary: 'Transform config files cleanly via `sed` using alternate `/` delimiters (`sed "s|old|new|g"`) and aggregate columns/sums smoothly in single-pass `awk`.',
        whyImportant: 'When changing paths like `/var/www/v1 -> /srv/v2` inside configs or summing CSV/log columns over SSH without Python, `sed` and `awk` solve tasks in milliseconds.',
        realWorldUse: 'Summing response bytes or parsing status code totals straight off multi-gigabyte Nginx access logs via `awk`.',
        explanation: [
          '**`sed`** streams line-by-line substitutions (`s/pattern/repl/g`). When paths themselves contain slashes (`/`), swap delimiter characters cleanly (**`s|/old/path|/new/path|g`** — avoiding unreadable `\\/` leaning-toothpick syntax!). Note macOS BSD `sed -i ""` requires an empty backup suffix while GNU Linux uses `sed -i`.',
          '**`awk`** splits every line cleanly into fields `$1, $2 ... $NF` (last field), filters pattern conditions (`/500/ { print $1, $7 }`), and runs `BEGIN {}` / `END {}` blocks to compute live sums, counts, and averages in one `O(N)` stream!'
        ],
        howItWorks: 'Preview `sed` output on `stdout` before `-i`, choose `|` delimiters around URLs/paths, and aggregate columns directly in `awk` (`-F","` for simple comma files).',
        syntax: 'sed "s|http://|https://|g" urls.txt\nawk -F"," \'$3 > 100 { sum += $3 } END { print sum }\' sales.csv',
        keyRules: [
          'Always test `sed` WITHOUT `-i` first before mutating config files in place!',
          'Use alternate delimiters (`|`, `#`, `@`) in `sed` whenever patterns hold file paths or URLs.',
          'Note `awk` `$0` is the entire line while `$1..$NF` represent split fields.'
        ],
        commonMistakes: [
          'Trying to redirect `sed "s/a/b/" file.txt > file.txt` in shell (`>` truncates `file.txt` to 0 bytes BEFORE `sed` even starts reading it!! Use `sed -i` or a temp file!).'
        ],
        terminology: [
          { term: 'Output Truncation Trap', definition: 'Shell opening `> target` clears `target` to 0 bytes before upstream pipeline commands even read it.' },
          { term: '`awk` Field Variables', definition: 'Built-in `$1..$NF` whitespace/FS split tokens (`$0` full line, `NR` line count, `NF` field count).' }
        ],
        code: `sed 's|http://|https://|g' endpoints.txt\nawk '$9 >= 500 { count++; bytes += $10 } END { print "5xx:", count, "Bytes:", bytes }' access.log`,
        expectedOutput: `https://api.codepulse.dev\n5xx: 14 Bytes: 32840`,
        lineByLine: [
          { line: "sed 's|http://|https://|g' endpoints.txt", explanation: 'Uses pipe delimiter `|` cleanly avoiding backslash escaping around `//` URLs.' },
          { line: "awk '$9 >= 500 { count++; bytes += $10 } END { ... }' access.log", explanation: 'Streams log aggregating server error count and byte totals in one single fast pass.' }
        ],
        exercise: {
          title: 'Safe Sed Upgrade + Awk Column Sum',
          question: 'Replace `/v1/api` with `/v2/api` cleanly without backslash escapes (`stdout` preview) and sum column `$2` across lines where `$1 == "PAID"` in `orders.tsv`.',
          requirements: ['Use alternate `|` delimiter in sed', 'Filter and sum via awk END block'],
          starterCode: `# Preview sed path replace, then awk sum col 2 where col 1 == "PAID"\n`,
          hint: 'Run `sed "s|/v1/api|/v2/api|g" routes.txt` and `awk \'$1 == "PAID" { s += $2 } END { print s }\' orders.tsv`.',
          testCases: [{ input: '', expectedOutput: '/v2/api/users\n4250' }],
          solutionCode: `sed 's|/v1/api|/v2/api|g' routes.txt\nawk '$1 == "PAID" { s += $2 } END { print s }' orders.tsv`,
          solutionExplanation: 'Clean readable delimiter avoids leaning slashes and single-pass `awk` handles tabular sums cleanly.'
        },
        mcqs: [
          { q: 'Why does `sed "s/foo/bar/" notes.txt > notes.txt` leave `notes.txt` completely EMPTY (`0 bytes`)?', opts: ['Sed syntax error', 'The shell opens `> notes.txt` FIRST and truncates the file to 0 bytes BEFORE `sed` reads a single character!', 'Needs `-g`', 'Permission bug'], ans: 1, exp: 'Either use `sed -i` or write to `notes.tmp && mv notes.tmp notes.txt`!' },
          { q: 'Inside `awk`, what does `$NF` always contain on every input line?', opts: ['Line number', 'Last field column of the current row (`Number of Fields`)', 'Filename', 'Zero'], ans: 1, exp: 'Useful when log prefixes vary slightly yet target field always sits last!' },
          { q: 'Cleanest `sed` trick converting `/opt/app/v1 -> /srv/app/v2` without ugly `\\/` backslashes everywhere:', opts: ['Use double `//`', 'Swap delimiter from `/` to `|` (`sed "s|/opt/app/v1|/srv/app/v2|g"`)', 'Use `grep`', 'Split into 5 calls'], ans: 1, exp: 'Sed treats any char right after `s` as the delimiter.' },
          { q: 'In `awk`, when does code inside `END { print sum }` execute?', opts: ['Per line', 'Strictly ONCE after every line in the file/stream completes (`matching END summary report!`)', 'Before line 1', 'Only on match'], ans: 1, exp: '`BEGIN` runs before line 1; main rules run per line; `END` runs at EOF.' },
          { q: 'Why add `-i.bak` (`sed -i.bak ...`) on critical production edits (`or test without -i first`)?', opts: ['Compresses logs', 'Preserves an instant exact pre-edit `.bak` backup copy in case regex matched unintended lines', 'Adds colors', 'Runs parallel'], ans: 1, exp: 'Cheap rollback safeguard against regex surprises.' }
        ]
      },
      {
        id: 'linux-sort-uniq-cut',
        title: 'Sorting, Deduplicating & Text Frequency (`sort`, `uniq`, `cut`, `tr`)',
        chapterTitle: 'Chapter 2: Search, Text Streams & Automation',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Numeric vs Version Sort (-n -V)', 'Key Column Sort (-k 2)', 'cut delimiter extraction', 'tr whitespace & case normalization'],
        shortSummary: 'Clean messy CLI text streams using `cut`, `tr`, version/numeric sorting (`-n`, `-k`, `-V`), and duplicate counting (`sort | uniq -c`).',
        whyImportant: 'Default alphabetical sort puts `"10"` before `"2"`, and `cut` collapses if spaces aren’t uniform unless `tr -s " "` squeezes whitespace first!',
        realWorldUse: 'Extracting top active IP addresses from logs cleanly (`cut` / `awk` -> `sort` -> `uniq -c`).',
        explanation: [
          '**`cut -d":" -f1 /etc/passwd`** slices fixed single-delimiter columns blazingly fast (`Note: cut treats multiple consecutive spaces as multiple empty delimiters — use awk or tr -s " " first on irregular whitespace!`).',
          'Customize **`sort`**: **`-n`** sorts numbers (`2` before `10`), **`-r`** reverses descending, **`-k2`** sorts by column 2, **`-V`** sorts SemVer software strings (`v1.2.0` before `v1.10.0`!), and **`-u`** outputs deduplicated unique lines directly.'
        ],
        howItWorks: 'Squeeze irregular spaces via `tr -s " "` cleanly before `cut`, sort with `-n` or `-k` appropriately, and rank counts via `uniq -c | sort -nr`.',
        syntax: 'cut -d":" -f1,7 /etc/passwd\ntr -s " " < messy.txt | cut -d" " -f2 | sort -n | uniq -c',
        keyRules: [
          'Use `sort -V` when ordering version tags (`v1.9` vs `v1.10`) so `10` stays after `9`!',
          'Use `awk` instead of `cut` whenever columns separate by varying amounts of whitespace (`ps aux`, `df -h`).'
        ],
        commonMistakes: [
          'Running `cut -d" " -f3` on `ps aux` output — breaking whenever extra alignment spaces shift column indices!'
        ],
        terminology: [
          { term: 'Version Sort (`sort -V`)', definition: 'Natural numeric-segment sorting handling dotted releases (`1.2 < 1.10`) properly.' },
          { term: 'Squeeze Repeats (`tr -s`)', definition: 'Collapsing consecutive repeated delimiters (`multiple spaces -> single space`) smoothly.' }
        ],
        code: `cut -d":" -f1 /etc/passwd | sort | head -n 5\necho -e "v1.10\\nv1.2\\nv1.9" | sort -V`,
        expectedOutput: `adm\nbin\ndaemon\nv1.2\nv1.9\nv1.10`,
        lineByLine: [
          { line: 'sort -V', explanation: 'Orders SemVer-style numbers naturally so `v1.10` ranks after `v1.9`.' }
        ],
        exercise: {
          title: 'Extract Clean CSV User Emails Unique Sorted',
          question: 'Extract column 2 (`email`) out of comma-delimited `users.csv`, lowercase everything via `tr "[:upper:]" "[:lower:]"`, and return sorted unique list (`sort -u`).',
          requirements: ['Use cut on comma delimiter', 'Normalize casing and deduplicate uniquely'],
          starterCode: `# Extract field 2 from comma CSV users.csv, lowercase, sort uniquely\n`,
          hint: 'Chain `cut -d"," -f2 users.csv | tr "[:upper:]" "[:lower:]" | sort -u`.',
          testCases: [{ input: '', expectedOutput: 'ada@dev.io\nbob@dev.io' }],
          solutionCode: `cut -d"," -f2 users.csv | tr "[:upper:]" "[:lower:]" | sort -u`,
          solutionExplanation: 'Normalizes email casing cleanly before deduplicating duplicate records.'
        },
        mcqs: [
          { q: 'Why does `echo -e "2\\n10\\n1" | sort` print `1, 10, 2` instead of `1, 2, 10`?', opts: ['Bug in Bash', 'Default `sort` orders lexicographically (`"10" < "2"` string comparison) — pass `sort -n` for numeric order!', 'Needs `uniq`', 'Reverses odd numbers'], ans: 1, exp: 'Remember `-n` numeric and `-V` natural version flags.' },
          { q: 'Why does `cut -d" " -f4` fail unpredictably on column-aligned tables like `ls -l` or `df -h`?', opts: ['No file access', 'Extra padding alignment spaces count as empty columns in `cut` — use `awk \'{print $4}\'` or `tr -s " "` first!', 'Too slow', 'Ignores newlines'], ans: 1, exp: '`awk` collapses variable whitespace tabs/spaces naturally as field separators.' },
          { q: 'Command sorting release tags `v2.2.0`, `v2.10.0`, `v2.1.0` accurately ascending:', opts: ['`sort -n`', '`sort -V` (natural version order)', '`sort -u`', '`sort -r`'], ans: 1, exp: '`v2.1.0 -> v2.2.0 -> v2.10.0`.' },
          { q: 'Single character filter stripping `\r` Windows CRLF line endings cleanly (`dos2unix` alternative):', opts: ['`cut -r`', '`tr -d "\\r" < win.sh > unix.sh`', '`uniq -r`', '`grep -r`'], ans: 1, exp: 'Eliminates subtle `bash: $`\\r`: command not found` errors on Linux.' },
          { q: 'Shortcut combining `sort` AND deduplication removing repeated entries in one command:', opts: ['`uniq -s`', '`sort -u`', '`cut -u`', '`tr -u`'], ans: 1, exp: '`sort -u` removes duplicates directly (`when counting frequencies, still pair sort | uniq -c`).' }
        ]
      },
      {
        id: 'linux-archives-tar-gzip',
        title: 'Archiving & Compression (`tar`, `gzip`, `zcat`, `rsync`)',
        chapterTitle: 'Chapter 2: Search, Text Streams & Automation',
        difficulty: 'Beginner',
        estimatedMinutes: 15,
        subtopics: ['tar -czvf vs -xzvf', 'Listing tar -tvf before extracting', 'Reading compressed logs via zgrep/zcat', 'Incremental rsync -avz'],
        shortSummary: 'Bundle and extract `.tar.gz` archives cleanly preserving permissions, inspect archives BEFORE extracting (`tar -tf`), grep compressed logs via `zgrep`, and mirror diffs fast with `rsync`.',
        whyImportant: 'Unpacking an untrusted archive without `-tf` inspection can dump 1,000 loose files straight onto your current folder ("tarbomb"!) — and `rsync` slashes deploy/backup copy times 10x.',
        realWorldUse: 'Creating compressed app backups, checking `.tar.gz` trees, and syncing static bundles incrementally via `rsync`.',
        explanation: [
          '**`tar`** bundles directory trees keeping permissions/symlinks (`-c` create, `-x` extract, `-t` list table of contents, `-z` gzip, `-f <file>` archive name). ALWAYS run **`tar -tzf archive.tar.gz`** (`-t`) first to inspect whether contents sit safely inside one wrapper folder!',
          'Read rotated `.log.gz` files straight without decompressing to disk using **`zcat` / `zgrep`**, and mirror folders incrementally across servers over SSH using **`rsync -avz --delete`** (`Note trailing slash difference on rsync: src/ copies CONTENTS inside dest; src copies FOLDER src into dest!`).'
        ],
        howItWorks: 'Bundle cleanly via `tar -czf`, verify layout via `tar -tf`, extract cleanly into target (`tar -xzf ... -C outdir`), and sync incremental deltas via `rsync -avz`.',
        syntax: 'tar -czf backup.tar.gz app/        # Bundle + gzip\ntar -tzf backup.tar.gz | head      # Inspect contents BEFORE extracting!\ntar -xzf backup.tar.gz -C /tmp/out # Extract into specific target directory',
        keyRules: [
          'Watch the `tar -f <filename>` order rule: `f` MUST come directly BEFORE the archive filename (`-czvf file.tar.gz`, NEVER `-czfv`)!',
          'Inspect archives with `tar -tzf` and target `-C <outdir>` so untrusted tarbombs don’t pollute your working folder.',
          'Check trailing slash carefully on `rsync -avz src/ dest/` (content merge) vs `rsync -avz src dest/` (creates `dest/src/`).'
        ],
        commonMistakes: [
          'Putting `-f` NOT at the end of clustered tar flags (`tar -cfz ...` creates an archive literally named `"z"`!).'
        ],
        terminology: [
          { term: 'Tarbomb', definition: 'Archive packing raw top-level files directly instead of inside a named root directory, cluttering the extraction folder unless extracted into `-C <subdir>`.' },
          { term: 'Delta Sync (`rsync`)', definition: 'Transferring only modified bytes/files across local or SSH links cleanly preserving metadata.' }
        ],
        code: `tar -czf site-backup.tar.gz public/\ntar -tzf site-backup.tar.gz | head -n 5\nzgrep -c "Timeout" /var/log/app.log.1.gz`,
        expectedOutput: `public/\npublic/index.html\n12`,
        lineByLine: [
          { line: 'tar -tzf site-backup.tar.gz | head -n 5', explanation: 'Previews internal paths inside compressed tarball cleanly before extraction.' },
          { line: 'zgrep -c "Timeout" /var/log/app.log.1.gz', explanation: 'Searches compressed `.gz` logs cleanly in memory without cluttering disk.' }
        ],
        exercise: {
          title: 'Safe Archive Extraction & Rsync Preview',
          question: 'Extract `bundle.tar.gz` safely into a dedicated target folder `/tmp/inspect` (`-C`), and run a dry-run incremental `rsync` mirror preview (`-avzn`) from `dist/` to `/srv/www/`.',
          requirements: ['Use mkdir + tar -C target extraction', 'Include rsync -n dry-run preview'],
          starterCode: `# Extract bundle.tar.gz into /tmp/inspect, then dry-run rsync dist/ -> /srv/www/\n`,
          hint: 'Run `mkdir -p /tmp/inspect && tar -xzf bundle.tar.gz -C /tmp/inspect` and `rsync -avzn dist/ /srv/www/`.',
          testCases: [{ input: '', expectedOutput: 'building file list ... done (DRY RUN)' }],
          solutionCode: `mkdir -p /tmp/inspect && tar -xzf bundle.tar.gz -C /tmp/inspect\nrsync -avzn dist/ /srv/www/`,
          solutionExplanation: 'Combines isolated extraction directory safety with risk-free `--dry-run` rsync inspection.'
        },
        mcqs: [
          { q: 'Why does `tar -cfz backup.tar.gz src/` fail unexpectedly instead of creating `backup.tar.gz`?', opts: ['Wrong OS', 'Because `f` expects the VERY NEXT token as filename — creating an uncompressed archive literally named `"z"` and trying to pack a missing file `"backup.tar.gz"`!', 'Out of RAM', 'Requires sudo'], ans: 1, exp: 'Keep `f` last in combined flag clusters (`-czf`)!' },
          { q: 'How do you search rotated compressed `/var/log/nginx/access.log.2.gz` WITHOUT running `gunzip` on disk first?', opts: ['`tar -xf`', '`zgrep "404" /var/log/nginx/access.log.2.gz`', '`grep` directly', '`head`'], ans: 1, exp: '`zgrep`, `zcat`, and `zless` stream `.gz` transparently in RAM.' },
          { q: 'Difference between `rsync -av src/ dest/` vs `rsync -av src dest/`:', opts: ['Identical', 'Trailing `/` copies **CONTENTS of `src`** directly into `dest/`; omitting `/` creates **`dest/src/`**!', 'Deletes dest', 'Compresses twice'], ans: 1, exp: 'Verify trailing slashes carefully with `-n` (`--dry-run`) whenever pairing `--delete`!' },
          { q: 'How to safely inspect filenames inside `release.tar.gz` BEFORE unpacking onto your live folder?', opts: ['Extract blindly', '`tar -tzf release.tar.gz`', '`cat release.tar.gz`', '`wc -l`'], ans: 1, exp: 'Lists paths cleanly so unexpected tarbombs go into a temp `-C` folder.' },
          { q: 'Extract `app.tar.gz` straight into `/opt/staging` cleanly in 1 command:', opts: ['`tar -xzf app.tar.gz > /opt/staging`', '`tar -xzf app.tar.gz -C /opt/staging`', '`tar -czf app.tar.gz /opt/staging`', '`mv app.tar.gz`'], ans: 1, exp: '`-C` sets extraction working directory cleanly.' }
        ]
      },
      {
        id: 'linux-cron-symlinks',
        title: 'Scheduled Tasks (`cron`), Symlinks (`ln -s`) & Hard Links',
        chapterTitle: 'Chapter 2: Search, Text Streams & Automation',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['5-field Cron syntax (* * * * *)', 'Cron minimal $PATH env trap', 'Hard links vs Symbolic links', 'Atomic zero-downtime ln -sfn'],
        shortSummary: 'Schedule reliable background automation via Cron without failing on empty `$PATH`, and perform atomic blue-green symlink swaps (`ln -sfn`) alongside understanding inode hard links.',
        whyImportant: 'Cron jobs run inside a bare minimal shell environment missing `$PATH`, causing scripts that worked interactively to silently fail under `cron` unless absolute paths or explicit `PATH=` are set!',
        realWorldUse: 'Swapping `/srv/current -> /srv/releases/v4` atomically with `ln -sfn` during zero-downtime Linux deploys.',
        explanation: [
          'A **Hard Link (`ln file1 file2`)** creates a second directory name pointing directly to the exact same disk inode (`file survives deleting file1 until link count hits 0; cannot cross filesystems or link directories`). A **Symbolic Link (`ln -s target link`)** stores a pathname shortcut (`supports folders & cross-disks; breaks if target moves`).',
          'Update an existing directory symlink atomically via **`ln -sfn /srv/v2 /srv/current`** (`-n` prevents nesting inside old dir!). Meanwhile, **Cron** formats `MIN HOUR DOM MONTH DOW`: remember `cron` gives a stripped `PATH=/usr/bin:/bin`, so always use absolute paths and redirect stdout/stderr into logs cleanly.'
        ],
        howItWorks: 'List crontabs via `crontab -l`, always quote absolute binary/script paths + log redirects (`>> log 2>&1`), and manage deployment symlinks strictly via `ln -sfn`.',
        syntax: '# Cron: 30 2 * * * /usr/bin/flock -n /tmp/bk.lock /opt/scripts/backup.sh >> /var/log/bk.log 2>&1\nln -sfn /srv/releases/2026-12-14 /srv/current',
        keyRules: [
          'Always pass `-n` (`ln -sfn`) when repointing an existing symlink pointing to a directory (`otherwise ln -s nests the new link INSIDE the old target directory!`).',
          'Set explicit `PATH=` or absolute paths inside crontabs, and lock overlapping slow cron runs with `flock`!'
        ],
        commonMistakes: [
          'Running `ln -sf /srv/v2 /srv/current` (omitting `-n`) when `/srv/current` already links to `/srv/v1` — silently creating `/srv/v1/v2` instead of updating `/srv/current`!'
        ],
        terminology: [
          { term: 'Hard vs Symbolic Link', definition: 'Direct shared inode entry (same FS, surviving delete) vs path reference shortcut (works across disks & folders).' },
          { term: 'Cron Environment Trap', definition: 'Minimal bare cron `$PATH` missing `~/.nvm`, `/usr/local/bin`, or user virtualenv paths unless explicitly specified.' }
        ],
        code: `ln -sfn /srv/releases/v2.1 /srv/current\nls -l /srv/current\ncrontab -l`,
        expectedOutput: `lrwxrwxrwx /srv/current -> /srv/releases/v2.1\n0 3 * * * /opt/scripts/cleanup.sh >> /var/log/cleanup.log 2>&1`,
        lineByLine: [
          { line: 'ln -sfn /srv/releases/v2.1 /srv/current', explanation: 'Atomically updates directory symlink pointer without descending inside old `/srv/v2.0`.' }
        ],
        exercise: {
          title: 'Cron Daily Schedule & Atomic Symlink Flip',
          question: 'Repoint symlink `/var/www/live` atomically to `/var/www/build_42` (`ln -sfn`) and read target path cleanly with `readlink -f /var/www/live`.',
          requirements: ['Use -sfn preventing nested directory symlink mistake', 'Resolve canonical target via readlink -f'],
          starterCode: `# Update /var/www/live atomically to /var/www/build_42 and resolve real path\n`,
          hint: 'Use `ln -sfn /var/www/build_42 /var/www/live` followed by `readlink -f /var/www/live`.',
          testCases: [{ input: '', expectedOutput: '/var/www/build_42' }],
          solutionCode: `ln -sfn /var/www/build_42 /var/www/live\nreadlink -f /var/www/live`,
          solutionExplanation: 'Standard zero-downtime deployment switchover pattern on bare-metal/VM hosts.'
        },
        mcqs: [
          { q: 'Why pass `-n` inside `ln -sfn /srv/v2 /srv/current` when `/srv/current` already points to folder `/srv/v1`?', opts: ['No effect', 'Without `-n`, `ln` dereferences the directory symlink and nests `/srv/v1/v2` INSIDE `v1` instead of replacing `/srv/current`!', 'Checks permissions', 'Creates hard link'], ans: 1, exp: 'Critical detail for deploy scripts updating active directory symlinks!' },
          { q: 'Why does a script using `node` or `pm2` work in your interactive SSH terminal yet fail silently inside `crontab`?', opts: ['Cron disables RAM', 'Cron runs under minimal stripped `$PATH` (`/bin:/usr/bin`), missing `~/.nvm` or `/usr/local/bin`!', 'Syntax reversed', 'Cron skips Tuesdays'], ans: 1, exp: 'Either export `PATH=` atop crontab or invoke full absolute binary paths.' },
          { q: 'Meaning of cron expression `15 4 * * 1`:', opts: ['Every 15 mins', '4:15 AM every Monday (Day-of-Week 1)', '1st of April', '4 times hourly'], ans: 1, exp: 'Fields: `min(15) hour(4) day-of-month(*) month(*) day-of-week(1)`.' },
          { q: 'What happens if `rm orig.txt` deletes `orig.txt` while BOTH a **Hard Link (`hard.txt`)** and a **Symbolic Link (`sym.txt`)** point to it?', opts: ['Both break', '`hard.txt` STILL stays 100% readable because its inode link count drops from `2 -> 1`, whereas `sym.txt` becomes a broken dangling link!', 'Both survive', 'Auto recovers'], ans: 1, exp: 'Data blocks only wipe once BOTH hard link count AND open file descriptors hit zero.' },
          { q: 'Why wrap slow backup cron commands in `flock -n /tmp/job.lock ...`?', opts: ['Encrypts tar', 'Prevents overlapping concurrent instances piling up if yesterday’s backup hasn’t finished yet!', 'Makes network faster', 'Prints colored logs'], ans: 1, exp: 'File locking prevents cron pile-up OOM storms.' }
        ]
      }
    ]
  },
  {
    id: 'linux-m3-proc-net-services',
    title: 'Module 3: Processes, Networking, Systemd Services & Security',
    description: 'Debug live processes, listening ports (`ss`/`lsof`), Systemd service logs (`journalctl`), DNS/HTTP connectivity (`dig`/`curl`), and SSH + `ufw` hardening.',
    topics: [
      {
        id: 'linux-ps-ports',
        title: 'Process Inspection (`ps`, `pgrep`), Open Ports (`ss`) & `lsof`',
        chapterTitle: 'Chapter 3: Processes, Services & Networking',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['ps aux filtering cleanly', 'ss -tulnp listening sockets', 'Finding which PID owns port 8080', 'Open deleted files (`lsof +L1`)'],
        shortSummary: 'Identify CPU/memory hogs (`ps`), find which process occupies port `8080` (`ss -tulnp` / `lsof -i :8080`), and spot hidden deleted-yet-open files holding disk space.',
        whyImportant: 'When an app crashes with `EADDRINUSE: port 3000 already bound` or `df` reports 100% full yet `du` shows free GB, `ss` and `lsof +L1` diagnose the exact PID in seconds!',
        realWorldUse: 'Locating orphan Node/Python processes occupying dev/prod ports and catching unlinked open logs.',
        explanation: [
          'Legacy `netstat` is deprecated on modern Linux — use fast Netlink-backed **`ss -tulnp`** (`TCP, UDP, Listening, Numeric ports, Process PID/name`)! Check single ports directly via **`sudo lsof -i :8080`**.',
          'Classic Linux riddle: **`df -h` says disk is 100% FULL, yet `du -sh /*` adds up to 50%!** Why? Somebody ran `rm huge.log` while a running daemon STILL held it open! Find those ghosts immediately via **`lsof +L1`** and restart or truncate (`: > huge.log`)!'
        ],
        howItWorks: 'Query sockets via `ss -tulnp`, filter processes cleanly via `pgrep -af node`, and spot deleted unclosed descriptors via `lsof +L1`.',
        syntax: 'ss -tulnp | grep 8080        # Fast listening socket + PID owner\nlsof -i :3000                  # Inspect port 3000 process\nps aux --sort=-%mem | head -n 6 # Top RAM consumers',
        keyRules: [
          'Truncate actively held growing logs (`: > app.log` or `truncate -s 0`) cleanly instead of `rm` if daemons aren’t signaled to reopen logs (`SIGHUP`/`copytruncate`).',
          'Exclude `grep` from `ps aux | grep node` cleanly using `[n]ode` trick or just use `pgrep -fa node`!'
        ],
        commonMistakes: [
          'Deleting a 30 GB open log with `rm` thinking disk space freed while the daemon stays alive holding that deleted inode!'
        ],
        terminology: [
          { term: '`ss -tulnp`', definition: 'Modern Linux socket inspector displaying TCP/UDP listeners numerically with owning process names/PIDs.' },
          { term: 'Unlinked Open File (`lsof +L1`)', definition: 'Deleted file whose inode stays allocated on disk because a running process still holds an open descriptor.' }
        ],
        code: `ss -tulnp\nps aux --sort=-%mem | head -n 6\nlsof +L1`,
        expectedOutput: `LISTEN 0 511 0.0.0.0:8080 users:(("node",pid=1420,fd=18))\nUSER PID %MEM COMMAND`,
        lineByLine: [
          { line: 'ss -tulnp', explanation: 'Lists every listening TCP/UDP socket without slow DNS lookups (`-n`), resolving PID (`-p`).' },
          { line: 'ps aux --sort=-%mem | head -n 6', explanation: 'Ranks heaviest RAM-consuming processes cleanly top-down.' }
        ],
        exercise: {
          title: 'Locate Port Conflict and Top CPU Process',
          question: 'Find which process listens on port `5432` via `ss -tulnp` filtered by `:5432`, and list top 5 CPU hogs using `ps aux --sort=-%cpu | head -n 6`.',
          requirements: ['Inspect socket listener cleanly with numeric flags', 'Sort ps aux by %cpu descending'],
          starterCode: `# Check port 5432 listener with ss and top 5 CPU processes\n`,
          hint: 'Run `ss -tulnp | grep :5432` and `ps aux --sort=-%cpu | head -n 6`.',
          testCases: [{ input: '', expectedOutput: 'LISTEN 0 244 127.0.0.1:5432 users:(("postgres",pid=901))' }],
          solutionCode: `ss -tulnp | grep :5432\nps aux --sort=-%cpu | head -n 6`,
          solutionExplanation: 'Quickly pinpoints port contention and active CPU runaway tasks.'
        },
        mcqs: [
          { q: '`df -h` shows `/` disk `100% Full`, yet `du -sh /*` shows only `40%` used! Most likely cause and diagnostic command:', opts: ['Broken disk', 'Deleted open log files still held by running services — inspect cleanly with **`lsof +L1`**!', 'SWAP full', 'DNS error'], ans: 1, exp: 'Linux keeps inode blocks until all open file handles close.' },
          { q: 'Modern fast replacement command for legacy `netstat -tulnp` showing listening ports and PIDs:', opts: ['`top`', '`ss -tulnp`', '`ip link`', '`dig`'], ans: 1, exp: '`ss` talks directly to kernel netlink sockets cleanly.' },
          { q: 'Why does `ps aux | grep [n]ode` omit the `grep` process itself from output cleanly?', opts: ['Ignores case', 'Regex `[n]ode` matches `"node"` in target commands without matching its own literal string `"[n]ode"`!', 'Sorts faster', 'Needs sudo'], ans: 1, exp: 'Clever classic trick (or simply use `pgrep -fa node`!).' },
          { q: 'Why truncate massive live daemon logs with `: > huge.log` (`truncate -s 0`) when restart is undesirable?', opts: ['Compresses bytes', 'Zeroes bytes right inside the existing inode immediately freeing disk blocks cleanly while keeping daemon fd intact!', 'Encrypts output', 'Moves file'], ans: 1, exp: 'Frees storage right away safely if `copytruncate` isn’t running.' },
          { q: 'In `ss -tulnp`, what does passing `-n` avoid cleanly?', opts: ['No headers', 'Avoids slow reverse DNS resolution stalling output trying to turn port `80` -> `http` or IPs -> hostnames!', 'Disables IPv6', 'Sorts PIDs'], ans: 1, exp: 'Numeric output prints instantaneously even on offline servers.' }
        ]
      },
      {
        id: 'linux-signals-kill-jobs',
        title: 'Process Signals (`SIGTERM` vs `SIGKILL`, `SIGHUP`), `nohup` & Job Control',
        chapterTitle: 'Chapter 3: Processes, Services & Networking',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['SIGTERM (15) Graceful vs SIGKILL (9)', 'SIGHUP Config Reload', 'Ctrl+Z / bg / fg', 'tmux / systemd vs bare SSH hangs'],
        shortSummary: 'Shut down services gracefully via `SIGTERM (15)` before reaching for uncatchable `SIGKILL (9)`, reload configs with `SIGHUP`, and prevent SSH disconnects from killing long tasks.',
        whyImportant: 'Defaulting reflexively to `kill -9` prevents databases and web servers from draining active requests or flushing buffers, corrupting state cleanly!',
        realWorldUse: 'Sending graceful `kill -15` (default `kill <pid>`) or keeping long migrations safe inside `tmux`.',
        explanation: [
          'Always prefer **`kill <pid>` (`SIGTERM 15`)** first: applications catch `SIGTERM`, stop accepting new work, finish in-flight database writes, close sockets, and exit cleanly. **`kill -9` (`SIGKILL`)** cannot be caught or blocked (`instant kernel kill` — reserve strictly for wedged zombies!).',
          'Long terminal jobs started directly over SSH receive **`SIGHUP`** when laptops close Wi-Fi, dying midway! Run critical maintenance inside **`tmux`** / `systemd` (or `nohup cmd > out.log 2>&1 &`).'
        ],
        howItWorks: 'Try `kill -TERM <pid>` -> wait a few seconds checking `ps` -> use `kill -KILL <pid>` only if hung; use `kill -HUP` to trigger graceful daemon config reload (`nginx`).',
        syntax: 'kill -TERM 1420     # Graceful cleanup shutdown (signal 15, default!)\nkill -HUP 801       # Reload daemon configs cleanly\nnohup ./migrate.sh > mig.log 2>&1 &',
        keyRules: [
          'NEVER jump straight to `kill -9` on stateful apps or databases without trying graceful `SIGTERM` (`kill <pid>`) first!',
          'Use `tmux` or `systemd` for multi-hour migrations so laptop sleep never aborts work mid-flight.'
        ],
        commonMistakes: [
          'Terminating Postgres or Redis habitually via `kill -9`, forcing slow crash recovery or losing buffered RDB state.'
        ],
        terminology: [
          { term: 'SIGTERM (`15`) vs SIGKILL (`9`)', definition: 'Catchable polite exit signal allowing buffer flush vs non-ignorable immediate kernel termination.' },
          { term: 'SIGHUP (`1`)', definition: 'Hangup signal repurposed by servers like Nginx/Prometheus to reload config files cleanly without dropping connections.' }
        ],
        code: `kill -TERM 1420\npkill -HUP nginx\njobs -l`,
        expectedOutput: `Sent SIGTERM (15) to PID 1420 cleanly\nReloaded nginx workers via SIGHUP (1)`,
        lineByLine: [
          { line: 'kill -TERM 1420', explanation: 'Requests graceful application cleanup before abrupt force kills.' },
          { line: 'pkill -HUP nginx', explanation: 'Triggers configuration reload without dropping open HTTP sockets.' }
        ],
        exercise: {
          title: 'Background Job Control and Graceful Stop',
          question: 'Start long task `./sync.sh` immune to SSH hangup (`nohup ... > sync.log 2>&1 &`), list active background jobs (`jobs -l`), and signal PID cleanly with default graceful `SIGTERM`.',
          requirements: ['Redirect output safely with nohup backgrounding', 'List job PIDs cleanly'],
          starterCode: `# Launch sync.sh safely under nohup background, list jobs\n`,
          hint: 'Run `nohup ./sync.sh > sync.log 2>&1 &` then `jobs -l`.',
          testCases: [{ input: '', expectedOutput: '[1] 2419 running nohup ./sync.sh' }],
          solutionCode: `nohup ./sync.sh > sync.log 2>&1 &\njobs -l`,
          solutionExplanation: 'Prevents dropped SSH connections from aborting long scripts prematurely.'
        },
        mcqs: [
          { q: 'Why try `kill <pid>` (`SIGTERM`, signal 15) BEFORE `kill -9` (`SIGKILL`, signal 9) on databases and APIs?', opts: ['Uses fewer registers', '`SIGTERM` can be caught by handlers to close active HTTP requests, flush disk buffers, and release locks; `SIGKILL` terminates instantaneously uncaught!', '`kill -9` skips kernel', 'SIGKILL is slower'], ans: 1, exp: 'Polite shutdown preserves data durability and avoids client 502 spikes.' },
          { q: 'Which signal traditionally tells Nginx or Prometheus to cleanly re-read configs without restarting the process?', opts: ['`SIGKILL (9)`', '`SIGHUP (1)`', '`SIGSTOP (19)`', '`SIGINT (2)`'], ans: 1, exp: 'Reloads config files cleanly zero-downtime.' },
          { q: 'You ran `Ctrl+Z` pausing Vim cleanly inside shell (`Stopped`). Command moving it back into interactive foreground:', opts: ['`bg`', '`fg`', '`exit`', '`ps`'], ans: 1, exp: '`fg` brings latest suspended job back to foreground (`bg` resumes running in background!).' },
          { q: 'Best tool to keep an interactive multi-hour migration safe if your SSH Wi-Fi drops mid-flight:', opts: ['Plain `bash migrate.sh`', '`tmux` / `screen` persistent terminal multiplexer session!', '`Ctrl+C`', '`less`'], ans: 1, exp: 'Reattach seamlessly via `tmux attach` without losing interactive terminal output.' },
          { q: 'Even after `kill -9 <pid>`, why can one single process (`State Z` zombie) STILL show in `ps aux`?', opts: ['Immortal rootkit', 'A Zombie (`Z`) process is ALREADY dead (`0` CPU/RAM); its parent simply hasn’t called `wait()` yet to reap its exit status!', 'Pending swap', 'Locked file'], ans: 1, exp: 'Signal the buggy parent or restart parent so init reaps the exit entry.' }
        ]
      },
      {
        id: 'linux-systemd-logs',
        title: 'Managing Services & Logs With `systemd` & `journalctl`',
        chapterTitle: 'Chapter 3: Processes, Services & Networking',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['systemctl status/start/reload/enable', 'Unit files (.service) Restart=on-failure', 'journalctl -u -f -since', 'systemctl daemon-reload'],
        shortSummary: 'Control production daemons reliably with `systemctl`, configure resilient auto-restart unit files, and slice service logs cleanly via `journalctl`.',
        whyImportant: 'Forgetting `systemctl enable` leaves services offline after VM reboots, and forgetting `daemon-reload` ignores `.service` file edits silently!',
        realWorldUse: 'Deploying Node/Go backend binaries cleanly as persistent supervised Systemd units.',
        explanation: [
          '**`systemctl start svc`** launches immediately yet stops on reboot unless you also run **`systemctl enable svc`** (shortcut: `enable --now`). Use **`reload`** when only reloading configs cleanly (`nginx`), and run **`sudo systemctl daemon-reload`** anytime you modify a `.service` unit file!',
          '**`journalctl`** queries structured binary logs cleanly across boots and times: **`journalctl -u api.service -f --since "15 minutes ago"`**.'
        ],
        howItWorks: 'Inspect failing services with `systemctl status api` + `journalctl -u api -n 50 --no-pager`, reload unit definitions with `daemon-reload` cleanly after editing, and configure `Restart=on-failure`.',
        syntax: 'sudo systemctl enable --now api.service\nsudo systemctl daemon-reload && sudo systemctl restart api.service\njournalctl -u api.service --since "10 min ago" -p err',
        keyRules: [
          'ALWAYS run `sudo systemctl daemon-reload` after editing `/etc/systemd/system/*.service` before restarting!',
          'Enable critical services with `systemctl enable` so unexpected host reboots bring traffic back automatically.'
        ],
        commonMistakes: [
          'Editing `api.service` port/env vars, running `systemctl restart api` WITHOUT `daemon-reload`, and wondering why old settings stayed active!'
        ],
        terminology: [
          { term: '`systemctl daemon-reload`', definition: 'Instructing Systemd PID 1 to re-parse edited `.service` unit files off disk before restart.' },
          { term: '`journalctl -u <unit>`', definition: 'Structured service-filtered log reader supporting priority (`-p err`), boot (`-b`), and time (`--since`) slicing.' }
        ],
        code: `sudo systemctl daemon-reload\nsudo systemctl enable --now codepulse-api.service\nsudo systemctl status codepulse-api.service --no-pager\njournalctl -u codepulse-api.service -n 30 --no-pager`,
        expectedOutput: `Loaded: loaded (/etc/systemd/system/codepulse-api.service; enabled)\nActive: active (running)`,
        lineByLine: [
          { line: 'sudo systemctl daemon-reload', explanation: 'Refreshes Systemd in-memory unit definitions after editing unit files.' },
          { line: 'sudo systemctl enable --now codepulse-api.service', explanation: 'Registers startup boot symlink AND starts the service immediately.' }
        ],
        exercise: {
          title: 'Filter Critical Service Errors Over Last Hour',
          question: 'Query `journalctl` cleanly for unit `postgres.service` over `--since "1 hour ago"` showing strictly error-and-higher logs (`-p err`) without pager prompts (`--no-pager`).',
          requirements: ['Filter strictly by service unit, time window, and err priority'],
          starterCode: `# Query journalctl for postgres.service err priority over last hour without pager\n`,
          hint: 'Use `journalctl -u postgres.service --since "1 hour ago" -p err --no-pager`.',
          testCases: [{ input: '', expectedOutput: '-- Logs begin at ... postgres[901]: FATAL' }],
          solutionCode: `journalctl -u postgres.service --since "1 hour ago" -p err --no-pager`,
          solutionExplanation: 'Slices massive system journals down cleanly to actionable recent service errors.'
        },
        mcqs: [
          { q: 'Why did `systemctl restart api` STILL use your OLD environment flag right after editing `/etc/systemd/system/api.service`?', opts: ['Cache in bash', 'You forgot `sudo systemctl daemon-reload` to reload updated unit files into Systemd PID 1!', 'Need reboot VM', 'Wrong chmod'], ans: 1, exp: 'Systemd warns clearly when unit file mtimes change without `daemon-reload`.' },
          { q: 'Difference between `systemctl start nginx` vs `systemctl enable nginx`:', opts: ['Identical', '`start` runs it right now until reboot; `enable` links it into boot targets so it starts automatically on reboot (`--now` does both!)', 'Enable stops service', 'Start installs apt'], ans: 1, exp: 'Unenabled services vanish silently after cloud host reboots!' },
          { q: 'Which flag prints `journalctl` logs purely from the *PREVIOUS* crashed boot (`before kernel reboot`)?', opts: ['`-b -1`', '`--last`', '`-r`', '`-u prev`'], ans: 0, exp: '`journalctl -b -1 -p err` reveals what triggered reboots cleanly (`Enable persistent Storage=persistent`).' },
          { q: 'Best `[Service]` restart policy in production `.service` units avoiding infinite reboot loops on intentional `exit 0` stops:', opts: ['`Restart=no`', '`Restart=on-failure` paired with `RestartSec=3`!', '`Restart=always` only', '`Restart=panic`'], ans: 1, exp: 'Restarts cleanly on crashes while honoring deliberate `0` shutdowns.' },
          { q: 'Check strictly failed Systemd units across the entire host in 1 command:', opts: ['`ps -ef`', '`systemctl --failed`', '`ls /etc`', '`df -h`'], ans: 1, exp: 'Immediately spotlights dead daemons during host health triage.' }
        ]
      },
      {
        id: 'linux-net-ss-curl-dig',
        title: 'Networking Diagnostics: `ip`, `curl -v`, `dig`, `traceroute` & `/etc/hosts`',
        chapterTitle: 'Chapter 3: Processes, Services & Networking',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['ip addr & ip route', 'dig +short / @8.8.8.8', 'curl -Iv TLS + HTTP headers', '/etc/hosts local overrides'],
        shortSummary: 'Diagnose DNS, firewall drops, wrong local routing, and TLS header failures rapidly from any Linux terminal using `ip`, `dig`, and `curl`.',
        whyImportant: 'Replacing obsolete `ifconfig`/`nslookup` guessing with deterministic `ip` -> `dig` -> `curl -Iv` checks isolates network vs backend bugs cleanly in 60 seconds.',
        realWorldUse: 'Testing whether a failure stems from local `/etc/hosts`, DNS resolver, port block, TLS certificate, or HTTP status.',
        explanation: [
          'Walk bottom-up cleanly when debugging network reachability: (1) **`ip -br addr`** & **`ip route`** verify local NIC IP and default gateway; (2) **`dig +short domain.com`** (or `dig @1.1.1.1 domain.com` to rule out broken local DNS) verifies DNS; (3) **`curl -Iv https://domain.com`** inspects exact TCP connect, TLS handshake, HTTP headers, and status!',
          'Note local **`/etc/hosts`** entries bypass external DNS (`useful for local staging tests — remember to remove old test overrides!`).'
        ],
        howItWorks: 'Check local interface + default gateway -> verify DNS resolution -> test direct TCP/TLS HTTP handshake with `curl -Iv` (`-sS` for clean script errors).',
        syntax: 'ip -br addr\ndig +short api.codepulse.dev @1.1.1.1\ncurl -Iv --connect-timeout 3 https://api.codepulse.dev/health',
        keyRules: [
          'Always use `-sS` with `curl` inside scripts (`silent progress meter + STILL print real errors` — `-s` alone swallows errors silently!).',
          'Pass `--fail` (`-f`) on `curl` CI checks so HTTP 404/500 responses return non-zero exit code `22` instead of succeeding cleanly with exit `0`!'
        ],
        commonMistakes: [
          'Checking CI endpoint readiness with bare `curl https://app/health` — returning `500 Internal Error` STILL exits `0` in `curl` unless `-f` (`--fail`) is passed!'
        ],
        terminology: [
          { term: '`curl -fsS` Trifecta', definition: 'Fail HTTP >=400 (`-f`), silent progress bar (`-s`), yet display real error diagnostics (`-S`).' },
          { term: '`ip -br addr`', definition: 'Brief concise summary showing NIC interface states (`UP/DOWN`) and IPv4/IPv6 addresses.' }
        ],
        code: `ip -br addr\ndig +short codepulse.dev @1.1.1.1\ncurl -fsS -o /dev/null -w "status:%{http_code} ttfb:%{time_starttransfer}\\n" https://codepulse.dev/`,
        expectedOutput: `eth0 UP 10.0.1.24/24\n76.76.21.21\nstatus:200 ttfb:0.042`,
        lineByLine: [
          { line: 'curl -fsS -o /dev/null -w ...', explanation: 'Verifies HTTP `<400` cleanly (`-f`) while timing exact origin TTFB cleanly.' }
        ],
        exercise: {
          title: 'Check Route, Query Custom DNS & Verify Strict Fail Curl',
          question: 'Print routing table (`ip route`), query `MX` records of `example.com` cleanly (`dig +short example.com MX`), and verify health URL with `--fail` flags (`curl -fsS`).',
          requirements: ['Inspect gateway routes', 'Query MX DNS record', 'Enforce non-zero exit on >=400 HTTP'],
          starterCode: `# Inspect routes, MX DNS records, and fail-on-error health probe\n`,
          hint: 'Run `ip route`, `dig +short example.com MX`, and `curl -fsS http://127.0.0.1:8080/health`.',
          testCases: [{ input: '', expectedOutput: 'default via 10.0.1.1 dev eth0' }],
          solutionCode: `ip route\ndig +short example.com MX\ncurl -fsS http://127.0.0.1:8080/health`,
          solutionExplanation: 'Isolates routing, DNS, and HTTP status failures sequentially.'
        },
        mcqs: [
          { q: 'Why did CI readiness loop `curl -s http://localhost:8080/health` exit `0` (PASS!) even though server returned `HTTP 503 Unavailable`?', opts: ['HTTP 503 means ready', 'Default `curl` exits `0` whenever TCP connects and receives an HTTP reply regardless of `4xx/5xx` — pass **`-f` (`--fail`)**!', 'Port wrong', 'Missing `-v`'], ans: 1, exp: 'Always put `-f` inside healthcheck & deploy scripts!' },
          { q: 'Quick command comparing whether local DNS resolver broke vs external Cloudflare DNS (`1.1.1.1`):', opts: ['`ping 1.1.1.1`', '`dig +short mydomain.com @1.1.1.1`', '`ls /etc`', '`ip route`'], ans: 1, exp: '`@<server>` bypasses `/etc/resolv.conf` directly.' },
          { q: 'Why pair `-s` with `-S` (`curl -fsS`) instead of bare `-s`?', opts: ['Encrypts traffic', '`-s` hides annoying `% progress bar`, while `-S` ensures real TLS/timeout failures STILL print error text!', 'Caches headers', 'Follows redirects'], ans: 1, exp: 'Quiet on success, loud on failure.' },
          { q: 'Why check `/etc/hosts` immediately if a developer sees old staging server data strictly on ONE machine despite updated public DNS?', opts: ['Swap full', 'Local `/etc/hosts` overrides DNS resolution statically ahead of public DNS queries!', 'Systemd hung', 'Tar error'], ans: 1, exp: 'Forgotten dev entries in `/etc/hosts` outlive remote IP changes.' },
          { q: 'Modern Linux replacement command inspecting routing tables and NIC interfaces cleanly replacing legacy `ifconfig`/`route`:', opts: ['`netcat`', '`ip addr` / `ip route` (`iproute2`)', '`lsof`', '`wc`'], ans: 1, exp: 'Standard across all modern Debian/Ubuntu/RHEL/Alpine systems.' }
        ]
      },
      {
        id: 'linux-ssh-firewall',
        title: 'SSH Hardening, Key Auth & Firewall Rules (`ufw` / `iptables`)',
        chapterTitle: 'Chapter 3: Processes, Services & Networking',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['SSH Ed25519 Keys vs Passwords', 'Disable root password SSH', 'ssh -L local port forwarding', 'ufw allow before enable!'],
        shortSummary: 'Lock down Linux edge servers using Ed25519 SSH keys, SSH local tunnel forwarding (`-L`), and `ufw` host firewalls — without accidentally locking yourself out of port 22!',
        whyImportant: 'Enabling `ufw enable` BEFORE adding `ufw allow 22/tcp` immediately severs your own live SSH session (`requiring cloud console rescue!`).',
        realWorldUse: 'Hardening fresh cloud VPS servers cleanly and forwarding internal Postgres ports (`5432`) safely over SSH `-L`.',
        explanation: [
          'Secure every fresh Linux host before production: switch OpenSSH (`/etc/ssh/sshd_config`) to **`PasswordAuthentication no`** and **`PermitRootLogin no`** after testing your `~/.ssh/authorized_keys` **Ed25519** key login in a separate terminal!',
          'With **`ufw`**, ALWAYS configure **`sudo ufw allow OpenSSH`** (`port 22/tcp`) and verify rules **BEFORE** running `sudo ufw enable`! Use **`ssh -L 5433:127.0.0.1:5432 bastion`** to tunnel internal private database ports safely without exposing Postgres publicly to the Internet!'
        ],
        howItWorks: 'Generate `ed25519` keys, verify login in a spare shell BEFORE disabling password login, `ufw allow OpenSSH` -> `ufw enable`, and bind local SSH tunnels when accessing internal services.',
        syntax: 'ssh-keygen -t ed25519 -C "ops@codepulse.dev"\nsudo ufw allow OpenSSH && sudo ufw allow 443/tcp && sudo ufw --force enable\nssh -N -L 5433:127.0.0.1:5432 ops@db-bastion',
        keyRules: [
          'NEVER disable SSH password auth or root login in your ONLY session without testing key login inside a SECOND open SSH tab first!',
          'ALWAYS allow SSH port `22` BEFORE running `ufw enable`!',
          'Never expose Redis/Postgres port `6379`/`5432` globally (`0.0.0.0`) on `ufw` — tunnel over SSH `-L` or restrict strictly by private VPC CIDR.'
        ],
        commonMistakes: [
          'Running `sudo ufw enable` directly after `ufw default deny incoming`, terminating your active SSH control connection immediately!'
        ],
        terminology: [
          { term: 'SSH Local Port Forwarding (`-L`)', definition: 'Binding a local loop port (`5433`) tunneled cleanly through encrypted SSH to reach internal VPC services (`127.0.0.1:5432`).' },
          { term: 'Two-Session Safety Rule', definition: 'Keeping one verified live admin SSH shell open while reloading `sshd` / firewall configs in a second test session.' }
        ],
        code: `sudo ufw default deny incoming\nsudo ufw allow OpenSSH\nsudo ufw allow 443/tcp\nsudo ufw status verbose`,
        expectedOutput: `Default: deny (incoming), allow (outgoing)\n22/tcp (OpenSSH) ALLOW IN Anywhere\n443/tcp ALLOW IN Anywhere`,
        lineByLine: [
          { line: 'sudo ufw allow OpenSSH', explanation: 'Explicitly whitelists SSH port 22 BEFORE activating firewall denial rules.' },
          { line: 'sudo ufw status verbose', explanation: 'Audits final active firewall rules confirming zero stray DB ports open.' }
        ],
        exercise: {
          title: 'Build Safe SSH DB Tunnel Without Exposing Port 5432',
          question: 'Generate an Ed25519 SSH key cleanly (`-t ed25519`), allow SSH + HTTPS in `ufw`, and forward local `15432` safely onto remote internal `127.0.0.1:5432` via `ssh -N -L`.',
          requirements: ['Keep Postgres closed publicly via ufw rules', 'Tunnel over local port forwarding -L cleanly'],
          starterCode: `# Allow OpenSSH & 443, deny other incoming, tunnel local 15432 -> remote 5432\n`,
          hint: 'Use `sudo ufw allow OpenSSH && sudo ufw allow 443/tcp` and `ssh -N -L 15432:127.0.0.1:5432 user@host`.',
          testCases: [{ input: '', expectedOutput: 'Rule added: OpenSSH & 443/tcp' }],
          solutionCode: `sudo ufw allow OpenSSH && sudo ufw allow 443/tcp\nssh -N -L 15432:127.0.0.1:5432 user@host`,
          solutionExplanation: 'Gives developers seamless encrypted local DB tooling while keeping production DB strictly private.'
        },
        mcqs: [
          { q: 'Critical survival order configuring `ufw` on a remote cloud VM over SSH:', opts: ['Enable `ufw` first then check rules', 'Run `ufw allow OpenSSH` (port 22) FIRST, inspect, and ONLY THEN run `ufw enable`!', 'Deny SSH port', 'Block loopback'], ans: 1, exp: 'Enabling default-deny before allowing 22 immediately kills your live SSH terminal.' },
          { q: 'How do engineers securely query a remote production Postgres listening only on `127.0.0.1:5432` WITHOUT opening 5432 in the firewall?', opts: ['Disable TLS', 'Bind local SSH tunnel `ssh -N -L 5433:127.0.0.1:5432 user@prod` and connect locally to `localhost:5433`!', 'Use FTP', 'Disable Postgres'], ans: 1, exp: 'Piggybacks strong encrypted SSH key authentication with zero firewall exposure.' },
          { q: 'Safest precaution BEFORE restarting `sshd` after setting `PasswordAuthentication no` in `/etc/ssh/sshd_config`:', opts: ['Log out immediately', 'Keep your current root/sudo shell OPEN untouched and test logging in cleanly from a NEW terminal tab first!', 'Delete keys', 'Disable ufw'], ans: 1, exp: 'If `authorized_keys` had wrong permissions, your existing open shell fixes it immediately.' },
          { q: 'Modern recommended SSH key algorithm superior in speed and security over legacy 2048-bit RSA:', opts: ['DSA', '`ed25519` (`ssh-keygen -t ed25519`)', 'MD5', 'SHA-1'], ans: 1, exp: 'Compact keys, instant verification, immune to weak-PRNG padding bugs.' },
          { q: 'If someone sets `PubkeyAuthentication` properly, why did SSH login STILL prompt for password on a new account?', opts: ['CPU full', 'Check `chmod 700 ~/.ssh` and `chmod 600 ~/.ssh/authorized_keys` (OpenSSH rejects world/group-writable `~/.ssh` paths!)', 'Wrong host DNS', 'TLS error'], ans: 1, exp: 'Strict Modes reject permissive `.ssh` directories automatically.' }
        ]
      }
    ]
  },
  {
    id: 'linux-m4-storage-internals',
    title: 'Module 4: Storage, Memory Telemetry & Container Primitives',
    description: 'Diagnose disk capacity & inode exhaustion (`df -i`), manage mounts/swap safely, interpret `free`/`vmstat` RAM buffers, and explore Linux container Namespaces.',
    topics: [
      {
        id: 'linux-disk-df-du-lsof',
        title: 'Disk & Inode Exhaustion (`df -h`, `df -i`, `du -sh`)',
        chapterTitle: 'Chapter 4: Storage, Memory & Linux Containers',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['df -h block capacity', 'df -i inode exhaustion ("disk full at 20%!")', 'du -h --max-depth=1 culprit scan', 'ncdu navigation'],
        shortSummary: 'Resolve BOTH block-space exhaustion (`df -h`) AND sneaky **inode exhaustion (`df -i`)** where millions of tiny 1-byte files report `"No space left on device"` at only 15% disk usage!',
        whyImportant: 'Servers fail writes with `"No space left on device"` even with 200 GB free whenever tiny uncleaned session/cache files consume 100% of filesystem inodes (`df -i`)!',
        realWorldUse: 'Finding top directory disk/inode culprits cleanly across `/var` during pager disk alerts.',
        explanation: [
          'Every file and directory requires ONE **inode** metadata entry regardless of file size. Writing 2 million tiny `100-byte` PHP/cache files consumes every inode cleanly while leaving 80% of gigabyte blocks idle -> **`df -i` exposes `IUse% = 100%` immediately!**',
          'To locate heavy directory trees safely without traversing external network mounts, run **`du -h --max-depth=1 /var | sort -hr`** (`-x` avoids crossing onto mounted volumes).'
        ],
        howItWorks: 'Run `df -hT` and `df -i` side-by-side first on disk alerts, then narrow culprit directory subtrees downward with sorted `du -xh --max-depth=1`.',
        syntax: 'df -hT && df -i\nsudo du -xh --max-depth=1 /var | sort -hr | head -n 10',
        keyRules: [
          'Always check BOTH `df -h` (blocks) AND `df -i` (inodes) when debugging `"No space left on device"`.',
          'Pass `-x` (`--one-file-system`) on `du` when auditing `/` so slow remote NFS/network mounts or virtual `/proc` aren’t scanned unnecessarily.'
        ],
        commonMistakes: [
          'Running `du -sh /*` blindly on `/` instead of `/var` or skipping `-i` on millions of tiny temp files.'
        ],
        terminology: [
          { term: 'Inode Exhaustion (`df -i`)', definition: 'Condition where 100% of filesystem metadata inode slots are claimed by millions of small files despite free byte space.' },
          { term: 'One-Filesystem Guard (`du -x`)', definition: 'Restricting disk usage walks strictly to the root target mount without descending into separate mounted volumes.' }
        ],
        code: `df -hT\ndf -i\nsudo du -xh --max-depth=1 /var | sort -hr | head -n 5`,
        expectedOutput: `/dev/nvme0n1p1 ext4 100G 42G 58G 42% /\n/dev/nvme0n1p1 6553600 184210 6369390 3% /`,
        lineByLine: [
          { line: 'df -i', explanation: 'Checks inode allocation ratios catching million-tiny-file exhaustion instantly.' },
          { line: 'du -xh --max-depth=1 /var | sort -hr', explanation: 'Ranks top `/var` subdirectories cleanly by human-readable size (`-h` sort!).' }
        ],
        exercise: {
          title: 'Audit Both Space and Inodes Safely Inside Root',
          question: 'Inspect filesystem blocks & types (`df -hT`), inspect inode usage (`df -i`), and find top-level subdirs under `/var/log` sorted largest first (`du -xh --max-depth=1 ... | sort -hr`).',
          requirements: ['Check both space and inodes', 'Sort human disk sizes cleanly descending'],
          starterCode: `# Run df -hT, df -i, and rank /var/log subdirs largest first\n`,
          hint: 'Run `df -hT`, `df -i`, and `du -xh --max-depth=1 /var/log | sort -hr`.',
          testCases: [{ input: '', expectedOutput: '2.4G /var/log/nginx' }],
          solutionCode: `df -hT\ndf -i\ndu -xh --max-depth=1 /var/log | sort -hr`,
          solutionExplanation: 'Pinpoints exact block, inode, and log growth bottlenecks reliably.'
        },
        mcqs: [
          { q: '`df -h` shows `80 GB FREE (20% used)`, yet writing a tiny config file fails `"No space left on device"`. Immediate check:', opts: ['Buy bigger SSD', 'Run **`df -i`** — millions of tiny cached/temp files likely consumed 100% of available **inodes**!', 'Run `mkdir -p`', 'Restart SSH'], ans: 1, exp: 'Every tiny file eats 1 inode slot.' },
          { q: 'Why pass `-h` on BOTH `du -xh` AND `sort -hr` (`du -xh --max-depth=1 | sort -hr`)?', opts: ['Color output', 'Numeric `-n` puts `4.0K` mistakenly above `2.0G` (`4 > 2`), whereas **`-hr`** compares human `G > M > K` units accurately!', 'Skips errors', 'Checks inodes'], ans: 1, exp: '`sort -h` parses human suffixes properly!' },
          { q: 'Why include `-x` inside `sudo du -xh --max-depth=1 /`?', opts: ['Faster encryption', 'Skips crossing into external mounted volumes (`/mnt/s3`, `/proc`, `/dev`) so you measure strictly local `/` disk culprits!', 'Deletes cache', 'Lists hidden files'], ans: 1, exp: 'Prevents misattributing attached volume size onto `/`.' },
          { q: 'How does modern `sort` handle finding which folder contains millions of tiny files exhausting inodes cleanly?', opts: ['`wc -l`', 'Count files per subdirectory (`for d in */; do echo "$(find "$d" -type f | wc -l) $d"; done`)!', '`tail -f`', '`chmod`'], ans: 1, exp: 'Pinpoints which cache/spool folder exploded file counts.' },
          { q: 'Notice `ext4` keeps `5%` reserved root blocks (`Avail < Size - Used`). Why?', opts: ['Filesystem bug', 'Prevents regular user processes filling 100% of disk from blocking `root` login/logging recovery!', 'Swap overhead', 'Hardware RAID'], ans: 1, exp: 'Reserves emergency breathing headroom cleanly for system admin recovery.' }
        ]
      },
      {
        id: 'linux-mounts-fstab-swap',
        title: 'Block Devices, Mounts (`/etc/fstab` `nofail`), & Swap Safety',
        chapterTitle: 'Chapter 4: Storage, Memory & Linux Containers',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['lsblk & blkid UUID mounts', '/etc/fstab persistent mounts', 'mount -a test BEFORE reboot!', 'Swapfile vs OOM behavior'],
        shortSummary: 'Attach cloud block volumes safely via immutable UUIDs inside `/etc/fstab` tested with `mount -a` and `nofail` so typo mounts never brick Linux boot!',
        whyImportant: 'Writing one bad `/dev/sdb` or typo line inside `/etc/fstab` WITHOUT testing `mount -a` drops the VM cleanly into unbootable emergency single-user mode on next reboot!',
        realWorldUse: 'Formatting attached EBS volumes, binding persistent UUID mounts with `nofail`, and adding swapfiles safely.',
        explanation: [
          'Always mount persistent disks by immutable **UUID (`blkid`)** inside `/etc/fstab` instead of fragile device names like `/dev/sdb` (which can swap cleanly to `/dev/sdc` across VM reboots!). Include **`nofail`** on secondary data mounts so an unplugged drive won’t halt OS boot completely.',
          'Golden rule after ANY `/etc/fstab` edit: run **`sudo mount -a`** immediately! If `mount -a` errors cleanly while your SSH session runs, fix it right there before rebooting into emergency shell!'
        ],
        howItWorks: 'Inspect devices via `lsblk -f` / `blkid`, mount by `UUID=...` with `defaults,nofail` inside `/etc/fstab`, and verify cleanly via `sudo mount -a && findmnt`.',
        syntax: 'lsblk -f\n# /etc/fstab: UUID=a1b2... /mnt/data ext4 defaults,nofail 0 2\nsudo mount -a   # MANDATORY validation test before rebooting!',
        keyRules: [
          'ALWAYS run `sudo mount -a` right after editing `/etc/fstab` before touching `reboot`!',
          'Use `UUID=` + `nofail` for non-OS data disks so boot stays resilient.'
        ],
        commonMistakes: [
          'Mounting `/dev/nvme1n1` directly by device letter instead of UUID and breaking boot ordering when hardware attaches another NVMe volume.'
        ],
        terminology: [
          { term: '`mount -a` Verification', definition: 'Dry-applying every `/etc/fstab` mount entry live to catch syntax/UUID typos safely prior to system reboot.' },
          { term: '`nofail` Mount Option', definition: 'Allowing boot sequence to proceed cleanly even if an external/secondary data disk is missing.' }
        ],
        code: `lsblk -f\nsudo mount -a\nfindmnt /mnt/data\nswapon --show`,
        expectedOutput: `nvme1n1 ext4 data a1b2-c3d4 /mnt/data\nTARGET SOURCE FSTYPE OPTIONS\n/mnt/data /dev/nvme1n1 ext4 rw,relatime`,
        lineByLine: [
          { line: 'sudo mount -a', explanation: 'Validates all `/etc/fstab` lines immediately without reboot risk.' },
          { line: 'swapon --show', explanation: 'Confirms active swap partitions/swapfiles and sizes.' }
        ],
        exercise: {
          title: 'Verify Block Devices and Live Mounts',
          question: 'List attached filesystems with UUIDs (`lsblk -f`), run `/etc/fstab` verification (`sudo mount -a`), and display active swap (`swapon --show`).',
          requirements: ['Inspect UUID mappings cleanly', 'Verify fstab parsing with mount -a'],
          starterCode: `# List block devices with filesystems, test fstab with mount -a, show swap\n`,
          hint: 'Run `lsblk -f`, `sudo mount -a`, `swapon --show`.',
          testCases: [{ input: '', expectedOutput: 'NAME FSTYPE UUID MOUNTPOINT' }],
          solutionCode: `lsblk -f\nsudo mount -a\nswapon --show`,
          solutionExplanation: 'Safe routine validation preventing cloud disk boot failures.'
        },
        mcqs: [
          { q: 'Mandatory command directly AFTER editing `/etc/fstab` BEFORE rebooting a server:', opts: ['`ls /etc`', '**`sudo mount -a`** (validates every fstab entry immediately while SSH is still live!)', '`df -i`', '`umount -a`'], ans: 1, exp: 'Catches syntax typos or wrong UUIDs safely before locking boot.' },
          { q: 'Why identify data volumes by `UUID=...` inside `/etc/fstab` rather than `/dev/sdb`?', opts: ['Faster read speed', 'Kernel device names (`/dev/sdb` vs `/dev/sdc`) can shift across reboots, whereas filesystem **UUIDs** stay permanently fixed!', 'UUIDs compress files', 'Required for NFS only'], ans: 1, exp: 'Immutable UUIDs keep mounts deterministic across hardware shifts.' },
          { q: 'Benefit of adding `nofail` to secondary non-root `/mnt/backups` entries in `/etc/fstab`:', opts: ['Zero backups lost', 'Prevents the entire server from hanging boot in emergency recovery if the backup drive detaches temporarily', 'Doubles IOPS', 'Skips fsck always'], ans: 1, exp: 'Keeps core OS reachable via SSH even when auxiliary disks drop.' },
          { q: 'Quick command showing exact device paths, filesystem types, UUIDs, and current mount points in one tree:', opts: ['`wc`', '`lsblk -f`', '`free -m`', '`ss -tulnp`'], ans: 1, exp: 'Clean visual mapping of disks, partitions, and mounts.' },
          { q: 'Safe command creating a swap file on modern Linux (`fallocate` vs `dd` caveat on some FS):', opts: ['`mkdir /swap`', '`sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile`', '`chmod 777`', '`ln -s /tmp`'], ans: 1, exp: 'Strict `600` permissions are required by `mkswap`/`swapon`!' }
        ]
      },
      {
        id: 'linux-memory-cpu-top',
        title: 'Interpreting `free -h` Available RAM, Load Averages & I/O Wait',
        chapterTitle: 'Chapter 4: Storage, Memory & Linux Containers',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Why "free" column looks low (`buff/cache`)', 'Available column truth', 'Load Avg vs CPU core count', '%wa iowait saturation'],
        shortSummary: 'Stop panicking over low raw `free` RAM numbers on Linux (`linuxatemyram`): read the **`available`** column cleanly, plus distinguish CPU saturation vs I/O disk wait (`%wa`) via `uptime`/`vmstat`.',
        whyImportant: 'Beginners routinely panic seeing only 200 MB in `free` when Linux smartly uses 12 GB of spare RAM as releasable disk **Page Cache** shown cleanly under **`available`**!',
        realWorldUse: 'Diagnosing slow hosts cleanly with `free -h`, `uptime`, and `vmstat 1` before blaming RAM leaks.',
        explanation: [
          'Linux never leaves paid RAM sitting uselessly idle: unused RAM automatically caches hot SSD blocks (**`buff/cache`**), instantly freeing them in microseconds whenever an application allocates heap! Read the **`available`** column in `free -h`, NOT raw `free`!',
          'Meanwhile, **`uptime` Load Averages** (`1m, 5m, 15m`) measure total runnable + uninterruptible-I/O tasks (`compare strictly against physical CPU count`: load `4.0` on a 16-core host = `25%` busy, NOT overloaded!). High `%wa` (`iowait`) inside `top`/`vmstat` proves CPUs sit idle stalled on slow disk writes!'
        ],
        howItWorks: 'Inspect real headroom using `free -h` (`available`), compare `nproc` against `uptime` load averages, and check `wa` (I/O wait) + `si/so` (swap thrashing) via `vmstat 1`.',
        syntax: 'free -h         # Check "available" column (ignores reclaimable page cache!)\nnproc && uptime # Compare core count against load average\nvmstat 1 5      # Watch wa (I/O wait) & si/so (swap activity)',
        keyRules: [
          'Use `available` (`NOT free`) inside `free -h` to judge true spare Linux memory.',
          'Always divide Load Average by `nproc` CPU count (`Load 8.0 / 8 cores = 1.00 saturated`; `Load 8.0 / 2 cores = 4.00 queued backlog`).',
          'Non-zero ongoing `si`/`so` (swap-in/swap-out) inside `vmstat 1` signals severe memory thrashing!'
        ],
        commonMistakes: [
          'Writing naive monitoring alerts on `MemFree < 10%` instead of `MemAvailable < 10%`, paging on-call engineers continuously over healthy Linux Page Cache!'
        ],
        terminology: [
          { term: 'Page Cache (`buff/cache`)', definition: 'Reclaimable OS file disk blocks cached cleanly in otherwise unused RAM to accelerate reads dramatically.' },
          { term: 'Linux `available` Memory', definition: 'Estimate of real RAM immediately usable by new apps without swapping, combining free + reclaimable page cache.' },
          { term: 'Load Average (`%wa`)', definition: 'Tasks running or waiting on CPU/uninterruptible disk I/O over 1, 5, and 15 minutes (`wa` measures I/O wait stalls).' }
        ],
        code: `free -h\nnproc\nuptime\nvmstat 1 3`,
        expectedOutput: `total: 15Gi  used: 4.1Gi  buff/cache: 9.8Gi  available: 11Gi\n8\nload average: 1.25, 1.10, 0.95`,
        lineByLine: [
          { line: 'free -h', explanation: 'Demonstrates `available: 11Gi` remains healthy even when raw `free` appears tiny under 9.8Gi page cache.' }
        ],
        exercise: {
          title: 'Memory & Saturation Health Snapshot',
          question: 'Run `free -h`, check CPU cores cleanly (`nproc`), inspect 1/5/15m load averages (`uptime`), and sample 2 one-second intervals of `vmstat 1 2`.',
          requirements: ['Check available RAM, core count, load, and vmstat swap/wa'],
          starterCode: `# Inspect available memory, CPU count, load average, and 2 samples of vmstat\n`,
          hint: 'Run `free -h`, `nproc`, `uptime`, and `vmstat 1 2`.',
          testCases: [{ input: '', expectedOutput: 'available: 11Gi' }],
          solutionCode: `free -h\nnproc\nuptime\nvmstat 1 2`,
          solutionExplanation: 'Standard non-intrusive 5-second server saturation check across RAM, CPU, and disk I/O.'
        },
        mcqs: [
          { q: '`free -h` reads: `total: 16Gi, used: 3Gi, free: 400Mi, buff/cache: 12.6Gi, available: 12.8Gi`. Is the machine about to OOM crash?', opts: ['YES immediately!', 'NO — Linux smartly caches files in `buff/cache` and `12.8Gi` stays cleanly **available** for applications!', 'Swap required', 'Disk broken'], ans: 1, exp: 'Linuxatemyram: always alert on `available`, never raw `free`.' },
          { q: 'System shows `load average: 6.0` cleanly on an `8-core` server (`nproc = 8`) vs a `2-core` server:', opts: ['Identical panic', '`6/8 = 75%` healthy capacity on 8 cores vs `300%` queued CPU/I/O overload on 2 cores!', 'CPU clock 6GHz', '6% used'], ans: 1, exp: 'Load metrics stay meaningless without normalizing by `nproc`.' },
          { q: 'High `wa` (`iowait > 40%`) inside `vmstat 1` paired with low `%us` user CPU means:', opts: ['Compute bottleneck', 'Cores sit mostly IDLE stalled waiting on slow disk/storage I/O queues (`check SSD/DB writes!`)', 'Network card unplugged', 'Too much RAM'], ans: 1, exp: 'Heavy unbuffered DB writes or swap stalls spike `%wa`.' },
          { q: 'Which two `vmstat 1` columns prove active painful **Swap Thrashing** right now (worse than just having old cold pages parked in swap)?', opts: ['`r` and `b`', 'Continuous non-zero **`si` (swap-in)** and **`so` (swap-out)** KB/s!', '`us` and `sy`', '`id` and `st`'], ans: 1, exp: 'Parked inactive pages consume zero CPU unless actively swapped back in/out continuously (`si/so`).' },
          { q: 'Note inside `vmstat 1 5`, why inspect lines 2..5 rather than trusting line 1 blindly?', opts: ['Line 1 fails permissions', 'Line 1 prints cumulative averages **since server boot**, whereas lines 2..5 print real-time **last-1-second** deltas!', 'Random numbers', 'Swap only'], ans: 1, exp: 'Always skip row 1 cumulative boot stats in `vmstat` / `iostat`.' }
        ]
      },
      {
        id: 'linux-namespaces-cgroups',
        title: 'Kernel Under Docker: Namespaces (`unshare`, `ip netns`), Cgroups & Capabilities',
        chapterTitle: 'Chapter 4: Storage, Memory & Linux Containers',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['Inspecting process namespaces (`lsns`)', 'Linux Capabilities (`setcap`/`capsh`)', 'Cgroups v2 limits', 'Why containers share host PIDs'],
        shortSummary: 'Explore real Linux Namespaces (`lsns`), Cgroup resource slices (`systemd-cgtop`), and fine-grained Capabilities without needing Docker installed.',
        whyImportant: 'Understanding `lsns`, `nsenter`, and Cgroups lets senior engineers debug container network/OOM failures directly from the Linux host.',
        realWorldUse: 'Attaching to isolated container network namespaces via `nsenter` to debug `tcpdump`/`ss` cleanly without putting debug tools inside Distroless images!',
        explanation: [
          'Remember: containers run as normal Linux processes visible from the host kernel (`ps aux`), merely wearing **Namespaces** (`pid, net, mnt, uts, ipc, user`) and **Cgroups** limits! Run **`lsns`** on any Linux box to list every active namespace.',
          'Pro host debugging superpower: when a minimal Distroless container holds NO `curl`, `ss`, or `/bin/sh` inside it, grab its host PID and run **`sudo nsenter -t <PID> -n ss -tulnp`** — stepping straight inside that container’s network namespace using host tools cleanly!'
        ],
        howItWorks: 'Inspect kernel namespaces via `lsns`, watch per-slice CPU/memory cgroup pressure via `systemd-cgtop`, and attach cleanly across network namespaces with `nsenter`.',
        syntax: 'lsns -t net\nsudo nsenter -t <containerPID> -n ss -tulnp   # Debug Distroless container sockets from host!\nsystemd-cgtop -n 1 --batch',
        keyRules: [
          'Use `nsenter -t <PID> -n` on hosts to inspect Distroless container ports/traffic without adding bloated shells inside production images.',
          'Grant narrow Linux capabilities (`CAP_NET_BIND_SERVICE`) instead of full UID `0` root whenever possible.'
        ],
        commonMistakes: [
          'Installing `curl`, `bash`, and `vim` permanently inside production containers just to debug rare network issues when `nsenter` or ephemeral debug containers work cleanly!'
        ],
        terminology: [
          { term: '`nsenter`', definition: 'Host utility entering an existing process’s kernel namespaces (`-n` net, `-m` mount) to run host troubleshooting binaries safely.' },
          { term: '`systemd-cgtop`', definition: 'Cgroup-aware live monitor ranking CPU, memory, and disk usage per systemd slice/container group.' }
        ],
        code: `lsns -t pid,net\nsudo nsenter -t 1420 -n ss -tulnp\nsystemd-cgtop --batch -n 1`,
        expectedOutput: `4026532192 net 2 1420 node\nLISTEN 0 511 0.0.0.0:8080`,
        lineByLine: [
          { line: 'sudo nsenter -t 1420 -n ss -tulnp', explanation: 'Enters PID 1420 network namespace safely using clean host `ss` binary.' }
        ],
        exercise: {
          title: 'Inspect Namespaces & Cgroup Resource Top',
          question: 'List network namespaces (`lsns -t net`) and snapshot top resource-consuming Cgroup slices non-interactively (`systemd-cgtop --batch -n 1`).',
          requirements: ['Inspect net namespaces via lsns', 'Run non-interactive batch systemd-cgtop snapshot'],
          starterCode: `# List net namespaces and snapshot Cgroups usage cleanly\n`,
          hint: 'Use `lsns -t net` then `systemd-cgtop --batch -n 1`.',
          testCases: [{ input: '', expectedOutput: '4026531840 net /init' }],
          solutionCode: `lsns -t net\nsystemd-cgtop --batch -n 1`,
          solutionExplanation: 'Directly inspects live kernel namespaces and cgroup slices without Docker client dependencies.'
        },
        mcqs: [
          { q: 'How can an SRE run `ss -tulnp` or `tcpdump` inside a hardened Distroless container lacking ANY `/bin/sh` or `ss` binary inside it?', opts: ['Rebuild image with debug tools', 'Find container PID on Linux host and run `sudo nsenter -t <PID> -n ss -tulnp`!', 'Reboot host', 'SSH directly to PID'], ans: 1, exp: '`nsenter` attaches host troubleshooting tools cleanly into the container’s exact namespace.' },
          { q: 'Which kernel capability lets a non-root binary bind privileged port `443` cleanly without full `root` rights?', opts: ['`CAP_SYS_ADMIN`', '`CAP_NET_BIND_SERVICE`', '`CAP_KILL`', '`CAP_DAC_OVERRIDE`'], ans: 1, exp: 'Narrow capability assignment limits blast radius cleanly.' },
          { q: 'Command listing all active kernel namespaces (`PID, NET, MNT, USER`) and owning PIDs:', opts: ['`lsmod`', '`lsns`', '`lsof`', '`lsblk`'], ans: 1, exp: 'Displays namespace IDs cleanly from `/proc/*/ns`.' },
          { q: 'When Docker exits a container with `Exit 137 (OOMKilled)`, which Linux kernel subsystem terminated it?', opts: ['OpenSSH', '**Cgroups v2 Memory Controller (`OOMKiller`)** enforcing `memory.max`!', '`systemd-journald`', '`ufw`'], ans: 1, exp: 'Cgroups meter RAM per container and protect host OS stability.' },
          { q: 'Inside `ps aux` on a Linux host running 10 Nginx Docker containers, why do container processes STILL show up on the host?', opts: ['Leak bug', 'Containers share ONE Linux host kernel — Namespaces merely hide host PIDs *from inside* the container view!', 'Virtual machine monitor', 'Cron job'], ans: 1, exp: 'Namespaces filter downward views without spinning separate OS kernels.' }
        ]
      }
    ]
  },
  {
    id: 'linux-m5-labs-interviews',
    title: 'Module 5: Troubleshooting Labs, Security Audits & Sysadmin Interviews',
    description: 'Run systematic multi-step Linux incident triage playbooks, host security checks, and master real SRE/DevOps troubleshooting interviews.',
    topics: [
      {
        id: 'linux-proj-incident-triage',
        title: 'Project: 60-Second Linux Performance & Outage Triage Kit',
        chapterTitle: 'Chapter 5: Linux Labs & Interview Playbook',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['USE Method (Utilization/Saturation/Errors)', '60-Second CLI Sequence', 'Combining dmesg + vmstat + ss + df'],
        shortSummary: 'Execute Brendan Gregg’s 60-second Linux observability checklist combining `uptime`, `dmesg -T`, `vmstat`, `free -h`, `df -hi`, and `ss` cleanly in one triage flow.',
        whyImportant: 'Having a calm 60-second repeatable diagnostic sequence eliminates random guessing during stressful server outages.',
        realWorldUse: 'Running first-minute host triage over SSH when alerts fire (`502`, high latency, or sudden host slowdown).',
        explanation: [
          'Walk top-to-bottom quickly in 6 commands: **`uptime`** (load trends) -> **`dmesg -T | tail`** (kernel OOMKill / hardware disk errors!) -> **`free -h`** (true `available` headroom) -> **`vmstat 1 3`** (runnable queue `r`, `wa` disk stall, `si/so` swap thrashing) -> **`df -h && df -i`** -> **`ss -tulnp` / `systemctl --failed`**.',
          'Checking **`dmesg -T`** catches hardware NIC resets and hidden kernel **`Out of memory: Killed process`** kills instantaneously!'
        ],
        howItWorks: 'Run read-only diagnostic commands systematically without altering production files until the true subsystem bottleneck (`CPU`, `RAM`, `Disk`, `Network`, or `Service`) confirms cleanly.',
        syntax: 'uptime && free -h && df -h && df -i && systemctl --failed && dmesg -T | tail -n 15',
        keyRules: [
          'Always verify `dmesg -T` kernel logs early during unexplained sudden worker disappearances (`OOMKiller` logs human-readable timestamps there!).',
          'Observe read-only FIRST (`uptime`, `free`, `vmstat`, `ss`) before restarting services blindly and wiping evidence.'
        ],
        commonMistakes: [
          'Restarting crashing apps repeatedly before checking `dmesg -T` / `journalctl` to spot obvious OOMKills or 100% full `/var/log`!'
        ],
        terminology: [
          { term: 'Kernel Ring Buffer (`dmesg -T`)', definition: 'OS kernel console log recording hardware errors, NIC link drops, and OOMKiller targets with readable dates (`-T`).' },
          { term: 'USE Method', definition: 'Observability methodology inspecting **Utilization**, **Saturation**, and **Errors** across every hardware resource.' }
        ],
        code: `uptime\nfree -h\ndf -hT && df -i\nsystemctl --failed --no-pager\ndmesg -T | tail -n 10`,
        expectedOutput: `up 42 days, load average: 0.85, 0.72, 0.65\navailable: 12Gi\n0 loaded units failed.`,
        lineByLine: [
          { line: 'dmesg -T | tail -n 10', explanation: 'Surfaces kernel OOMKills or NVMe/ext4 I/O errors with readable timestamps.' }
        ],
        exercise: {
          title: 'Capture Clean Health Triage Report',
          question: 'Run `uptime`, `free -h`, `df -h`, and `systemctl --failed --no-pager` cleanly in sequence to generate a baseline host health report.',
          requirements: ['Check load, available RAM, disk space, and failed systemd services'],
          starterCode: `# Run uptime, free -h, df -h, and failed systemd units\n`,
          hint: 'Invoke `uptime`, `free -h`, `df -h`, and `systemctl --failed --no-pager`.',
          testCases: [{ input: '', expectedOutput: '0 loaded units failed.' }],
          solutionCode: `uptime\nfree -h\ndf -h\nsystemctl --failed --no-pager`,
          solutionExplanation: 'Quick non-intrusive triage surfaces host resource and daemon states within 5 seconds.'
        },
        mcqs: [
          { q: 'Why inspect `dmesg -T | grep -i -E "oom|killed"` immediately if a database vanishes mysteriously without app logs?', opts: ['DNS logs live in dmesg', 'Kernel OOMKiller prints exact PID, score, and memory summary into `dmesg` when terminating runaway processes!', 'Cron history', 'SSH keys'], ans: 1, exp: 'Apps killed by `SIGKILL` from kernel OOM cannot write graceful app shutdown logs.' },
          { q: 'Purpose of `-T` inside `dmesg -T`:', opts: ['Truncates logs', 'Translates raw seconds-since-boot timestamps into readable local wall-clock dates!', 'Tests swap', 'Kills workers'], ans: 1, exp: 'Aligns kernel kills cleanly against API incident timelines.' },
          { q: 'Which resource pillar did **Brendan Gregg’s USE Method** NOT inspect per resource (`Utilization, Saturation, Errors`)?', opts: ['Utilization', 'Saturation', 'Revenue (`Marketing`)', 'Errors'], ans: 2, exp: 'Sysadmins audit Utilization %, Saturation queues, and hardware/OS Errors.' },
          { q: 'Why verify `ss -tulnp` alongside `systemctl --failed` during 502 Bad Gateway outages?', opts: ['No reason', 'Confirms both whether Systemd considers the service alive AND whether the app actually bound its expected listening port cleanly!', 'Checks DNS', 'Frees RAM'], ans: 1, exp: 'A misconfigured daemon can stay running bound strictly to wrong port or interface!' },
          { q: 'First mistake novices make clicking into a troubled production server:', opts: ['Reading `journalctl`', 'Immediately running `reboot` or deleting `/var/log`, erasing forensic logs before capturing why it failed!', 'Checking `df -i`', 'Using `less`'], ans: 1, exp: 'Triage logs/metrics in read-only seconds before destructive restarts.' }
        ]
      },
      {
        id: 'linux-proj-hardening-audit',
        title: 'Project: Host Security Posture & Open-Socket Audit Script',
        chapterTitle: 'Chapter 5: Linux Labs & Interview Playbook',
        difficulty: 'Intermediate',
        estimatedMinutes: 19,
        subtopics: ['Exposed 0.0.0.0 Port Scanning', 'SUID Binary Checks', 'SSH Config Audit', 'Unattended Security Upgrades'],
        shortSummary: 'Audit any Linux host cleanly for unintentional `0.0.0.0` DB listeners, permissive SSH auth settings, `777` world-writable traps, and active `ufw` status.',
        whyImportant: 'Default Redis (`6379`) or Mongo/Postgres installs on `0.0.0.0` get compromised automatically in hours unless verified via socket/firewall audits.',
        realWorldUse: 'Running a quick baseline compliance check on freshly provisioned Ubuntu cloud nodes.',
        explanation: [
          'Verify four core Linux baseline controls cleanly: (1) check `ss -tulnp` ensuring internal services bind strictly to `127.0.0.1` (`not 0.0.0.0`!) unless explicitly firewalled; (2) check `ufw status` active; (3) grep `/etc/ssh/sshd_config` confirming `PasswordAuthentication no` and `PermitRootLogin no`; (4) verify zero unexpected `chmod 777` scripts in app paths.'
        ],
        howItWorks: 'Inspect listening external binds (`0.0.0.0` / `*`), verify `sshd_config` effective overrides (`sshd -T`), check `ufw`, and audit file permissions.',
        syntax: 'ss -tulnp | grep -E "0\\.0\\.0\\.0|\\[::\\]"\nsudo sshd -T | grep -E "passwordauthentication|permitrootlogin"\nsudo ufw status',
        keyRules: [
          'Use `sudo sshd -T` (effective merged config including `/etc/ssh/sshd_config.d/*.conf` drop-ins!) rather than grepping ONLY `/etc/ssh/sshd_config`!',
          'Bind databases strictly to `127.0.0.1` or private VPC interfaces.'
        ],
        commonMistakes: [
          'Editing `PasswordAuthentication no` in `/etc/ssh/sshd_config` on Ubuntu 22+/24+ while ignoring higher-priority overrides inside `/etc/ssh/sshd_config.d/50-cloud-init.conf`!'
        ],
        terminology: [
          { term: '`sshd -T` Effective Test', definition: 'Printing merged effective OpenSSH daemon configuration after evaluating all `.d/` include drop-ins cleanly.' },
          { term: 'Wildcard Listen (`0.0.0.0`)', definition: 'Binding a socket across ALL network interfaces including public Internet NICs.' }
        ],
        code: `ss -tulnp\nsudo sshd -T | grep -E "passwordauthentication|permitrootlogin"\nsudo ufw status numbered`,
        expectedOutput: `passwordauthentication no\npermitrootlogin no\nStatus: active`,
        lineByLine: [
          { line: 'sudo sshd -T | grep ...', explanation: 'Verifies true live SSH enforcement including `sshd_config.d/` drop-in overrides cleanly!' }
        ],
        exercise: {
          title: 'Verify Merged SSH Settings & World-Writable Audit',
          question: 'Verify `sshd -T` reports safe auth flags and inspect `/` `/var/www` for unsafe `777` world-writable regular files (`find /var/www -type f -perm 0777`).',
          requirements: ['Use sshd -T effective test', 'Scan /var/www for world-writable files'],
          starterCode: `# Verify merged sshd config flags and scan /var/www for mode 0777 files\n`,
          hint: 'Run `sudo sshd -T | grep -E "passwordauthentication|permitrootlogin"` and `find /var/www -type f -perm 0777`.',
          testCases: [{ input: '', expectedOutput: 'permitrootlogin no' }],
          solutionCode: `sudo sshd -T | grep -E "passwordauthentication|permitrootlogin"\nfind /var/www -type f -perm 0777`,
          solutionExplanation: 'Catches cloud-init SSH drop-in overrides and accidental world-writable files reliably.'
        },
        mcqs: [
          { q: 'Why inspect effective SSH configuration via `sudo sshd -T` instead of merely `cat /etc/ssh/sshd_config` on modern Ubuntu cloud images?', opts: ['Shorter output', 'Cloud-init `/etc/ssh/sshd_config.d/*.conf` drop-in files appear earlier/higher-precedence and override lines below blindly unless audited with `sshd -T`!', 'Encrypts file', 'Shows keys'], ans: 1, exp: 'In OpenSSH, the FIRST matching directive wins across included `.d/` fragments!' },
          { q: 'Seeing `LISTEN 0.0.0.0:6379` in `ss -tulnp` on a public VPS means:', opts: ['Localhost safe', 'Redis binds EVERY public NIC interface directly on the Internet (`lock bind 127.0.0.1 + ufw immediately!`)', 'IPv6 only', 'Closed port'], ans: 1, exp: 'Public Redis instances without firewall/auth get hijacked within minutes.' },
          { q: 'Command checking whether `/var/app` contains dangerous world-writable executable files:', opts: ['`df -i`', '`find /var/app -type f -perm -0002` (any file writable by `others`)', '`ss -l`', '`ps aux`'], ans: 1, exp: 'Leading `-0002` checks the world-write bit cleanly even alongside other bits (`777`, `666`, etc.).' },
          { q: 'Why enable automatic security patching (`unattended-upgrades`) cleanly paired with staging tests?', opts: ['Upgrades kernels silently', 'Closes known critical OpenSSL/OpenSSH remote vulnerabilities quickly across fleets', 'Deletes logs', 'Reboots every hour'], ans: 1, exp: 'Shrinks CVE exposure windows.' },
          { q: 'Why prefer key-based SSH + `AllowUsers deploy` + `ufw` over relying purely on hiding SSH on port `2222`?', opts: ['No difference', 'Security by obscurity (`port 2222`) yields to simple 2-second port scans; cryptographic keys + firewalls stop attackers fundamentally!', 'Port 22 broken', 'SSH skips keys on 22'], ans: 1, exp: 'Keys + firewall rules enforce real security.' }
        ]
      },
      {
        id: 'linux-interview-ops',
        title: 'Linux Troubleshooting Scenarios & SRE/DevOps Interviews',
        chapterTitle: 'Chapter 5: Linux Labs & Interview Playbook',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['"Disk Full Yet du Shows Free"', '"Permission Denied Despite chmod +x"', '"Cannot Delete Inside /tmp"', 'Noexec Mount / CRLF Shebang'],
        shortSummary: 'Ace practical Linux operations interviews by diagnosing sneaky real-world puzzles: CRLF shebang errors, `noexec` mounts, open unlinked descriptors, and stale DNS/routes.',
        whyImportant: 'DevOps/SRE interviews test realistic failure mysteries ("You ran `chmod +x script.sh` cleanly, yet `./script.sh` still prints `No such file` or `Permission denied` — why?").',
        realWorldUse: 'Resolving subtle CRLF `^M`, `noexec` mount flags, and unlinked descriptor leaks calmly under pressure.',
        explanation: [
          'Classic Linux mysteries every SRE knows cold: (1) `./run.sh` says **`bad interpreter: /bin/bash^M: no such file`** -> edited with Windows CRLF (`\\r\\n`) (`fix: tr -d "\\r" / dos2unix`); (2) `./run.sh` says **`Permission denied` EVEN WITH `755`** -> mounted partition carries **`noexec`** flag (`check findmnt`); (3) `df -h` 100% full vs `du` 30% -> open deleted files (`lsof +L1`).',
          'Also note **`Permission denied` on redirect `sudo echo 1 > /etc/file`**: `sudo` elevated `echo`, NOT your bash `>` redirection! Use **`echo 1 | sudo tee /etc/file`** instead.'
        ],
        howItWorks: 'Check exact failure pattern against mount flags (`findmnt`), CRLF bytes (`cat -A`), unlinked handles (`lsof +L1`), and shell redirection ownership (`sudo tee`).',
        syntax: '# Wrong: sudo echo "vm.swappiness=10" >> /etc/sysctl.conf (bash opens >> without sudo!)\n# Right: echo "vm.swappiness=10" | sudo tee -a /etc/sysctl.conf > /dev/null',
        keyRules: [
          'NEVER write `sudo cmd > /root/protected` — pipe into **`sudo tee`** (`or tee -a`) so writes open under `root`!',
          'Inspect weird trailing hidden bytes (`\\r` CRLF) quickly via `head -n 1 script.sh | cat -A` (`shows ^M$!`).'
        ],
        commonMistakes: [
          'Running `sudo echo "text" > /etc/hosts` and getting confused why `Permission denied` fires immediately (`your non-root login shell opens > before invoking sudo!`).'
        ],
        terminology: [
          { term: '`sudo tee` Pattern', definition: 'Piping output into privileged `sudo tee [-a]` because shell output redirects (`>`) open strictly under the current unprivileged shell.' },
          { term: '`noexec` Mount Option', definition: 'Security mount flag (`e.g., on /tmp or /var`) blocking binary execution even when file modes carry `+x`.' }
        ],
        code: `echo "127.0.0.1 staging.local" | sudo tee -a /etc/hosts > /dev/null\nhead -n 1 ./deploy.sh | cat -A\nfindmnt -T /tmp`,
        expectedOutput: `#!/usr/bin/env bash$\nTARGET SOURCE FSTYPE OPTIONS\n/tmp   tmpfs  tmpfs  rw,nosuid,nodev,noexec`,
        lineByLine: [
          { line: 'echo "..." | sudo tee -a /etc/hosts > /dev/null', explanation: 'Grants root write access cleanly to protected `/etc/hosts` redirection.' },
          { line: 'head -n 1 ./deploy.sh | cat -A', explanation: 'Exposes invisible trailing `^M` Windows CR characters cleanly if present.' }
        ],
        exercise: {
          title: 'Write Protected System Config Safely With `sudo tee`',
          question: 'Append `"fs.file-max = 65536"` safely onto root-owned `/etc/sysctl.d/99-custom.conf` using `sudo tee -a` suppressing duplicate console echo (`> /dev/null`), and check CRLF via `cat -A`.',
          requirements: ['Use sudo tee -a instead of failing sudo echo >', 'Inspect file endings cleanly with cat -A'],
          starterCode: `# Safely append kernel param via sudo tee -a and verify clean line endings with cat -A\n`,
          hint: 'Run `echo "fs.file-max = 65536" | sudo tee -a /etc/sysctl.d/99-custom.conf > /dev/null` and `cat -A /etc/sysctl.d/99-custom.conf`.',
          testCases: [{ input: '', expectedOutput: 'fs.file-max = 65536$' }],
          solutionCode: `echo "fs.file-max = 65536" | sudo tee -a /etc/sysctl.d/99-custom.conf > /dev/null\ncat -A /etc/sysctl.d/99-custom.conf`,
          solutionExplanation: 'Solves one of the most frequent shell permission questions cleanly.'
        },
        mcqs: [
          { q: 'Why does `sudo echo "1" > /proc/sys/net/ipv4/ip_forward` STILL fail with `Permission denied`?', opts: ['Kernel read-only', 'The shell opens `> ...` as YOUR normal user BEFORE executing `sudo echo` — pipe to **`| sudo tee ...`** instead!', 'Echo invalid', 'Need `chmod +x`'], ans: 1, exp: 'Shell redirection happens before spawning `sudo`.' },
          { q: '`./start.sh` prints `/usr/bin/env: bash\\r: No such file or directory` even though `/bin/bash` exists and `ls` shows `./start.sh`. Cause:', opts: ['Noexec mount', 'File contains Windows CRLF (`\\r\\n`) line endings — strip `\\r` via `tr -d "\\r"` or `dos2unix`!', 'Memory full', 'Missing tag'], ans: 1, exp: 'The kernel literally searches for an executable named `"bash\\r"`!' },
          { q: 'Despite `chmod +x /tmp/tool.sh` showing `rwxr-xr-x`, executing `/tmp/tool.sh` fails `Permission denied` immediately. Why?', opts: ['Wrong user only', '`/tmp` partition is mounted with **`noexec`** security option (`verify with findmnt -T /tmp`)!', 'Swap full', 'Tar corrupted'], ans: 1, exp: 'Security-hardened hosts mount `/tmp` `nosuid,nodev,noexec`!' },
          { q: 'Which flag makes `cat -A file.sh` reveal invisible tabs (`^I`) and Windows carriage returns (`^M`) unambiguously?', opts: ['`-n`', '`-A` (`--show-all`)', '`-b`', '`-s`'], ans: 1, exp: 'Instant visibility into whitespace/CRLF glitches.' },
          { q: 'Order of diagnostics when a user reports `"ssh works slowly or times out intermittently"` vs `"refused immediately"`:', opts: ['Same root', '`Connection refused` immediately = port/service NOT listening (`ss`/`systemctl`); `Hang/Timeout` = firewall silently dropping packets (`ufw`/Cloud SG) or asymmetric routing!', 'DNS full', 'Swap full'], ans: 1, exp: 'Immediate TCP `RST` vs silent packet `DROP` cuts network triage time in half!' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'linux-proj-1',
    title: '60-Second Server Triage & Open-Socket Audit Utility',
    difficulty: 'Intermediate',
    overview: 'Combine essential Linux host observability commands (`uptime`, `free -h`, `df -hi`, `ss -tulnp`, `dmesg -T`) into a fast repeatable outage runbook.',
    objectives: ['Distinguish available memory vs reclaimable Linux cache', 'Detect inode exhaustion and open unlinked log handles'],
    requiredConcepts: ['Available RAM vs Free', 'Inode Checking (`df -i`)', 'Socket Inspection (`ss`)'],
    steps: [
      'Check system uptime load average alongside `nproc` core count.',
      'Audit available memory and both block (`df -h`) & inode (`df -i`) space.',
      'Inspect listening ports (`ss -tulnp`) and recent kernel messages (`dmesg -T`).'
    ],
    sourceCode: `uptime\nfree -h\ndf -hT && df -i\nss -tulnp\nsystemctl --failed --no-pager`,
    expectedResult: `load average: 0.45, 0.39, 0.31\navailable: 12Gi\n0 loaded units failed.`,
    explanation: 'Non-intrusive read-only sequence identifying CPU, RAM, Disk, Inode, or Daemon bottlenecks cleanly.',
    extensions: ['Append `lsof +L1` for deleted unclosed handles', 'Check `vmstat 1 3` for active swap `si/so` thrashing'],
    languageLabel: 'Bash'
  },
  {
    id: 'linux-proj-log-pipeline',
    title: 'Nginx Log Stream Analyzer & Rotation Safe Cleaner',
    difficulty: 'Intermediate',
    overview: 'Analyze massive compressed/live HTTP logs cleanly via `zgrep`, `awk`, `sort`, and `uniq -c` while sweeping stale logs safely using `-print0 | xargs -0`.',
    objectives: ['Aggregate 5xx HTTP errors per route cleanly in streaming memory', 'Delete aged temporary files safely handling arbitrary filenames'],
    requiredConcepts: ['Awk Field Aggregation', 'Compressed Log Streams (`zgrep`)', 'Null-Safe Find/Xargs'],
    steps: [
      'Filter 500-class status codes across live/gzipped logs.',
      'Count top affected endpoints via sorted `uniq -c`.',
      'Clean up rotated temp artifacts older than 14 days safely.'
    ],
    sourceCode: `grep " 500 " /var/log/nginx/access.log | awk '{print $7}' | sort | uniq -c | sort -nr | head -n 10\nfind /var/tmp -type f -name "*.tmp" -mtime +14 -print0 | xargs -0 rm -f`,
    expectedResult: `  23 /api/checkout\n   7 /api/orders`,
    explanation: 'Streams large files linearly in O(1) memory while guarding spaces in deleted paths.',
    extensions: ['Use `tail -F` across logrotate swaps', 'Track response byte totals via awk END summary'],
    languageLabel: 'Bash'
  },
  {
    id: 'linux-proj-ssh-systemd-deploy',
    title: 'Hardened Systemd Service + Atomic Symlink Switchover',
    difficulty: 'Advanced',
    overview: 'Verify SSH key-only enforcement (`sshd -T`), firewall rules (`ufw`), Systemd unit reload, and zero-downtime `ln -sfn` atomic release switching.',
    objectives: ['Verify merged OpenSSH hardening overrides cleanly', 'Execute safe atomic symlink flips & daemon reloads'],
    requiredConcepts: ['Systemd Daemon-Reload', 'Atomic `ln -sfn`', 'SSH/UFW Auditing'],
    steps: [
      'Validate effective `sshd -T` and `ufw status` compliance.',
      'Swap `/srv/current` cleanly onto freshly staged release build.',
      'Reload Systemd cleanly verifying service logs in `journalctl`.'
    ],
    sourceCode: `sudo sshd -T | grep -E "passwordauthentication|permitrootlogin"\nsudo ufw status numbered\nln -sfn /srv/releases/v2.5 /srv/current\nsudo systemctl daemon-reload && sudo systemctl restart app.service\njournalctl -u app.service -n 20 --no-pager`,
    expectedResult: `passwordauthentication no\nActive: active (running)`,
    explanation: 'Combines infrastructure hardening with atomic release deployment discipline.',
    extensions: ['Protect DB ports with `ssh -N -L` bastion tunnels', 'Test `/etc/fstab` changes with `sudo mount -a`'],
    languageLabel: 'Bash'
  }
];

export const batch7LinuxCourse = {
  modules,
  projects
};
