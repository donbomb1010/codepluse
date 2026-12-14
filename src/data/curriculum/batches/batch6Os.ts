import type { ProjectItem } from '../../../types/curriculum';
import { buildRichCourseModules } from '../richTopicBuilder';

const modules = buildRichCourseModules('JavaScript', 'js', [
  {
    id: 'os-m1-kernel-processes',
    title: 'Module 1: OS Kernels, Syscalls, Processes & Threads',
    description: 'Master User vs Kernel Mode traps, Process Control Blocks, Context Switching, Threads vs Processes, and IPC / POSIX Signals.',
    topics: [
      {
        id: 'os-kernel-syscalls',
        title: 'Operating System Kernel, User/Kernel Mode & System Calls',
        chapterTitle: 'Chapter 1: OS Architecture & Processes',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Ring 0 Kernel vs Ring 3 User space', 'Software interrupts / SYSCALL traps', 'Monolithic (Linux) vs Microkernel', 'Syscall context-switch overhead'],
        shortSummary: 'Understand how hardware privilege rings isolate untrusted apps from raw RAM/disks and mediate hardware via **System Calls**.',
        whyImportant: 'Unbuffered 1-byte `read()`/`write()` syscalls stall user programs via thousands of Ring-3 -> Ring-0 mode switches cleanly eliminated by buffered I/O!',
        realWorldUse: 'Linux `read`/`write`/`mmap` syscalls, buffered stdio, and zero-copy `sendfile`.',
        explanation: [
          'CPUs enforce hardware privilege rings: user programs run restricted (**Ring 3**) and trap safely into **Kernel Mode (Ring 0)** via **`SYSCALL`** instructions to touch NICs, disks, or page tables.',
          'Switching modes saves registers and flushes/checks security barriers (Meltdown/Spectre mitigations!), which is why `fread`/`BufferedReader` batches syscalls into 4–64 KB chunks instead of 1 syscall per byte!'
        ],
        howItWorks: 'Caller places syscall ID (`read=0`) in register `rax` -> CPU switches privilege & jumps to kernel handler -> kernel validates user pointers -> copies data -> `SYSRET`.',
        syntax: '// User Space (Ring 3) --[SYSCALL trap]--> Kernel Handler (Ring 0) --[SYSRET]--> User Space',
        keyRules: ['Batch small I/O inside user-space buffers to minimize syscall transitions', 'Kernel MUST validate all user-supplied pointers (`copy_from_user`) before dereferencing', 'Consider `io_uring` shared ring buffers to batch thousands of syscalls with minimal traps'],
        commonMistakes: ['Writing raw 1-byte `fs.readSync` loops inside hot parsers instead of buffered 64 KB blocks', 'Confusing ordinary C library function calls (`strlen`) with kernel `SYSCALL` traps (`open`, `brk`)'],
        terminology: [
          { term: 'User vs Kernel Mode', definition: 'CPU hardware privilege boundary blocking apps from executing privileged I/O or page-table instructions directly.' },
          { term: 'System Call (Syscall)', definition: 'Controlled hardware trap transitioning into Kernel Mode to request OS disk, network, or process services.' }
        ],
        code: `function measureIoCost(bytes, bufSize) {
  const syscalls = Math.ceil(bytes / bufSize);
  return 'Bytes=' + bytes + ' Syscalls=' + syscalls;
}
console.log(measureIoCost(8192, 1), '|', measureIoCost(8192, 4096));`,
        expectedOutput: `Bytes=8192 Syscalls=8192 | Bytes=8192 Syscalls=2`,
        lineByLine: [{ line: 'Math.ceil(bytes / bufSize);', explanation: '4 KB user buffering slashes costly Ring-3 -> Ring-0 syscall traps from 8,192 down to just 2!' }],
        exercise: {
          title: 'Compute Syscall Batch Reduction Factor',
          question: 'Calculate syscalls saved for a 65,536-byte file read using `16,384`-byte buffers vs `64`-byte unbuffered reads (`1020` saved!).',
          requirements: ['Compute difference `Math.ceil(65536/64) - Math.ceil(65536/16384)`'],
          starterCode: `const size = 65536;\n// log syscalls saved using 16384 buffer vs 64`,
          hint: '`1024 - 4 = 1020` syscalls avoided!',
          testCases: [{ input: '', expectedOutput: '1020' }],
          solutionCode: `console.log(Math.ceil(65536 / 64) - Math.ceil(65536 / 16384));`,
          solutionExplanation: 'Buffer sizing reduces kernel mode transitions drastically.'
        },
        mcqs: [
          { q: 'Why does copying a 1 MB file 1 byte at a time via raw `read(fd, &c, 1)` run 1,000x slower than 4 KB `BufferedReader` chunks?', opts: ['Hard drives spin slower', 'Every unbuffered call pays a full **Ring-3 -> Ring-0 CPU mode switch + Spectre/KPTI trap cost**, 1,000,000 times!', 'RAM disconnects', 'C caches strings'], ans: 1, exp: 'User-space buffering amortizes kernel trap overhead cleanly.' },
          { q: 'Which standard C call executes **ZERO** kernel system calls when running purely in user space?', opts: ['`open()`', '`fork()`', '**`strlen()` / `memcpy()`** (pure memory arithmetic inside Ring 3!)', '`socket()`'], ans: 2, exp: 'Only I/O, IPC, memory allocation beyond existing heap, and scheduling cross into the kernel.' },
          { q: 'Architectural contrast between **Linux (Monolithic Kernel)** and **Microkernels (Mach / seL4 / Minix)**?', opts: ['Microkernels run everything in Ring 0', 'Monolithic puts drivers, FS & networking inside Ring 0 (fast, zero IPC overhead); Microkernels isolate them in Ring-3 user servers (fault-isolated, higher IPC cost)!', 'Monolithic forbids threads', 'Microkernels forbid virtual memory'], ans: 1, exp: 'Classic performance vs fault-isolation kernel design tradeoff.' },
          { q: 'Modern Linux kernel async I/O interface letting apps submit thousands of disk/socket ops inside shared Ring-3/Ring-0 **ring buffers** often with ZERO per-op syscalls?', opts: ['`select()`', '**`io_uring`**', '`fork()`', '`pipe()`'], ans: 1, exp: 'Eliminates per-operation syscall transition spikes at extreme NVMe/NIC throughput.' },
          { q: 'How does **`sendfile()`** optimize serving static files over HTTP?', opts: ['Compresses PNGs', '**Zero-copy kernel-internal transfer** straight from Disk Page Cache -> NIC socket buffer without copying into/out of Ring-3 user space!', 'Uses JS threads', 'Skips TCP'], ans: 1, exp: 'Eliminates 2 redundant user-space memory copies & syscalls.' }
        ]
      },
      {
        id: 'os-proc-threads',
        title: 'Processes, Threads, PCB & Context Switching Mechanics',
        chapterTitle: 'Chapter 1: OS Architecture & Processes',
        difficulty: 'Beginner',
        estimatedMinutes: 16,
        subtopics: ['Process Address Space isolation vs Thread shared heap', 'Process Control Block (PCB) & TCB', 'Context Switch + TLB flush cost', 'Orphan vs Zombie processes'],
        shortSummary: 'Contrast isolated **Processes** against lightweight **Threads** sharing a single heap, and trace **Context Switches** + **Zombie states**.',
        whyImportant: 'Forgetting `waitpid()` on finished child processes leaks **Zombies** (`<defunct>` PIDs) until the OS PID table exhausts completely!',
        realWorldUse: 'Nginx/Node worker pools (`fork()`), multithreaded servers, and Linux `waitpid` / container PID 1 init reaping.',
        explanation: [
          'A **Process** owns an independent Virtual Address Space (Code, Data, Heap, File Descriptors) managed via its **PCB**. Switching processes swaps page tables (**CR3**), invalidating TLB caches if ASID is absent!',
          'Threads inside one process **share Code, Heap, and open FDs** (fast communication via RAM!), keeping only private **Registers + Program Counter + Stack** per thread. Note a finished child process stays a **Zombie (`Z`)** in the process table until its parent calls `wait()` to read its exit code!'
        ],
        howItWorks: 'Context Switch saves `SP`, `PC`, and CPU registers onto current PCB/TCB, loads next thread’s registers, and jumps to its saved `PC`.',
        syntax: '// Process: isolated Virtual RAM | Thread: shared Heap + File Descriptors, private Stack & Registers!',
        keyRules: ['Always call `wait()` / `waitpid()` (or install `SIGCHLD` handler) so child processes do not pile up as **Zombies**', 'Notice ONE thread segfaulting or calling `exit()` kills the ENTIRE parent process + all sibling threads!', 'Prefer Thread Pools over spawning fresh OS threads per HTTP request (`1–8 MB` stack RAM per thread!)'],
        commonMistakes: ['Calling an ordinary Thread crash isolated from sibling threads (all threads share the SAME virtual memory and process fault boundary!)', 'Confusing **Orphan** (parent died -> re-parented to PID 1 cleanly) with **Zombie** (child died -> parent hasn’t `wait()`ed yet!)'],
        terminology: [
          { term: 'Zombie Process', definition: 'Dead child holding only a tiny PID/exit-status table slot until its parent calls `wait()`.' },
          { term: 'Thread Control Block (TCB)', definition: 'Lightweight kernel struct holding a thread’s private CPU registers, stack pointer, and scheduling state.' }
        ],
        code: `const procA = { pid: 101, sharedHeap: true, stackSizeMB: 2, fds: [0, 1, 3] };
const thread2 = { tid: 102, samePageTable: true, ownStack: true, ownRegs: true };
console.log('ThreadSharesHeap:', thread2.samePageTable, 'OwnStack:', thread2.ownStack);`,
        expectedOutput: `ThreadSharesHeap: true OwnStack: true`,
        lineByLine: [{ line: 'const thread2 = { tid: 102, samePageTable: true, ownStack: true, ownRegs: true };', explanation: 'Sibling threads share virtual page tables/heap while maintaining private Stacks & Registers.' }],
        exercise: {
          title: 'Reap Zombie Child Process Table Slots',
          question: 'Filter `[{pid:1,state:"RUN"},{pid:2,state:"ZOMBIE"},{pid:3,state:"RUN"}]` reaping zombies via parent `wait()` -> log remaining `"1,3|reaped=1"`.',
          requirements: ['Track count of `ZOMBIE` entries removed and remaining active PIDs'],
          starterCode: `const procs = [{ pid: 1, st: 'RUN' }, { pid: 2, st: 'ZOMBIE' }, { pid: 3, st: 'RUN' }];\n// reap ZOMBIE and print active PIDs + |reaped=K`,
          hint: 'Count `st === "ZOMBIE"` (`1`) and keep `st !== "ZOMBIE"` (`1,3`).',
          testCases: [{ input: '', expectedOutput: '1,3|reaped=1' }],
          solutionCode: `const procs = [{ pid: 1, st: 'RUN' }, { pid: 2, st: 'ZOMBIE' }, { pid: 3, st: 'RUN' }];\nconst alive = procs.filter((p) => p.st !== 'ZOMBIE').map((p) => p.pid);\nconsole.log(alive.join(',') + '|reaped=' + (procs.length - alive.length));`,
          solutionExplanation: 'Parent `wait()` reaps terminated zombie slots freeing kernel PIDs cleanly.'
        },
        mcqs: [
          { q: 'Memory & hardware items **SHARED** vs **PRIVATE** among sibling Threads inside one OS Process?', opts: ['Everything private', '**Shared: Heap, Global Data, Open FDs, Page Tables**; **Private: Stack, CPU Registers, Program Counter**!', 'Shared Stack, Private Heap', 'Shared Registers'], ans: 1, exp: 'Every thread needs its own function call stack & register context!' },
          { q: 'Exact difference between a **Zombie** and an **Orphan** process in Linux/Unix?', opts: ['Same state', '**Zombie**: child exited, parent alive hasn’t called `wait()` yet; **Orphan**: parent died first -> adopted & later reaped cleanly by PID 1 (`init/systemd`)!', 'Zombie uses 100% CPU', 'Cannot kill orphans'], ans: 1, exp: 'You cannot `kill -9` a Zombie because it is ALREADY dead — kill/notify its parent!' },
          { q: 'Why is Context Switching between two **Threads of the SAME process** faster than between two **separate Processes**?', opts: ['No registers saved', 'Threads share the exact same **Virtual Memory Page Table (`CR3`)**, avoiding TLB/address-space switch stalls!', 'Skips Kernel Mode', 'Fewer stacks'], ans: 1, exp: 'Saving registers alone beats tearing down cache/TLB mappings.' },
          { q: 'Why do Docker containers running a Node/Python script directly as **PID 1** sometimes accumulate thousands of stuck Zombie processes?', opts: ['No RAM', 'Unlike full `systemd/tini`, naive app scripts ignore `SIGCHLD` re-parented child processes (`--init` / `tini` fixes it!)', 'Docker blocks `exit`', 'Kernel bug'], ans: 1, exp: 'Always run `--init` / `tini` as PID 1 when spawning subprocesses in containers!' },
          { q: 'If Thread A corrupts memory or dereferences `NULL` (`SIGSEGV`) inside a 10-thread web server, what happens to Threads B..J?', opts: ['Keep running unaffected', '**The ENTIRE Process (all 10 threads) crashes immediately** because they share one fault/address domain!', 'Only Thread A restarts', 'Moves to swap'], ans: 1, exp: 'Process isolation (like Chrome multi-process tabs!) prevents 1 tab crash from crashing the whole browser!' }
        ]
      },
      {
        id: 'os-ipc-signals',
        title: 'IPC Mechanisms (Pipes, Shared Mem, Sockets) & POSIX Signals',
        chapterTitle: 'Chapter 1: OS Architecture & Processes',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Pipes & FIFOs kernel buffering', 'Zero-copy POSIX Shared Memory (shm_open)', 'Unix Domain Sockets vs TCP loopback', 'SIGTERM vs SIGKILL (9) & Graceful Shutdown'],
        shortSummary: 'Choose the right IPC channel (**Pipes**, **Unix Sockets**, **Shared Memory**) and implement zero-drop **Graceful Shutdowns (`SIGTERM`)**.',
        whyImportant: 'Calling `kill -9` (`SIGKILL`) terminates a server instantly mid-HTTP/DB write — catching **`SIGTERM` (`15`)** lets servers drain in-flight work cleanly!',
        realWorldUse: 'Kubernetes Pod termination (`SIGTERM` -> 30s grace -> `SIGKILL`), shell `cmd1 | cmd2` pipes, and local Postgres Unix sockets.',
        explanation: [
          'Compare IPC speeds: **Pipes / Message Queues** copy user -> kernel -> user cleanly (`safe, built-in sync!`); **Unix Domain Sockets (`/var/run/pg.sock`)** skip full TCP IP/checksum headers for fast local bidirectional comms; **Shared Memory (`mmap`/`shmget`)** maps the SAME physical RAM pages into both processes (**fastest zero-copy IPC**, requiring explicit mutex/semaphore sync!).',
          '**`SIGTERM` (15)** asks a process politely to close connections & flush WAL; **`SIGKILL` (9)** and **`SIGSTOP` (19)** are handled unconditionally by the kernel and **CANNOT be caught or ignored**!'
        ],
        howItWorks: 'Kernel holds a fixed ~64 KB circular pipe buffer (`PIPE_BUF` <= 4 KB writes are atomic!), blocking writers automatically (`SIGPIPE` if reader closed!) without app locks.',
        syntax: '// Catch SIGTERM (15) to drain requests; SIGKILL (9) cannot ever be trapped!',
        keyRules: ['Always catch `SIGTERM` & `SIGINT` to close DB pools and drain active requests cleanly', 'Remember `SIGKILL (9)` and `SIGSTOP (19)` CANNOT be caught, blocked, or ignored by user processes', 'Pair **Shared Memory** IPC explicitly with a **Semaphore/Mutex** (`no implicit synchronization!` unlike Pipes)'],
        commonMistakes: ['Killing databases with `kill -9` (`SIGKILL`) unnecessarily instead of graceful `SIGTERM`', 'Sharing raw `mmap` memory across two worker processes without mutexes or atomic locks (instant torn reads!)'],
        terminology: [
          { term: 'Unix Domain Socket', definition: 'Filesystem-addressed local IPC socket bypassing network IP/routing/TCP checksum overhead.' },
          { term: 'SIGTERM vs SIGKILL', definition: 'Catchable graceful exit request (`15`) vs uncatchable immediate kernel termination (`9`).' }
        ],
        code: `function handleSignal(sig, openConns) {
  if (sig === 'SIGKILL') return 'FORCE_KILLED_NOW';
  if (sig === 'SIGTERM') return openConns > 0 ? 'DRAINING_' + openConns + '_CONNS_THEN_EXIT' : 'CLEAN_EXIT';
  return 'IGNORED';
}
console.log(handleSignal('SIGTERM', 4), '|', handleSignal('SIGKILL', 4));`,
        expectedOutput: `DRAINING_4_CONNS_THEN_EXIT | FORCE_KILLED_NOW`,
        lineByLine: [{ line: 'if (sig === \'SIGKILL\') return \'FORCE_KILLED_NOW\';', explanation: 'Models kernel immediate termination vs `SIGTERM` graceful connection draining.' }],
        exercise: {
          title: 'Select Optimal Local IPC Channel',
          question: 'Return `"SHM_SEM"` for huge zero-copy video frames, `"UNIX_SOCK"` for bidirectional local DB RPC, else `"PIPE"` (`["video","rpc","cli"]`).',
          requirements: ['Match IPC tradeoff to workload requirements cleanly'],
          starterCode: `function pickIPC(kind) {\n  // SHM_SEM | UNIX_SOCK | PIPE\n}\nconsole.log(['video', 'rpc', 'cli'].map(pickIPC).join(' '));`,
          hint: 'Zero-copy video -> `SHM_SEM`; local bidirectional RPC -> `UNIX_SOCK`; shell stream -> `PIPE`.',
          testCases: [{ input: '', expectedOutput: 'SHM_SEM UNIX_SOCK PIPE' }],
          solutionCode: `function pickIPC(kind) { return kind === 'video' ? 'SHM_SEM' : kind === 'rpc' ? 'UNIX_SOCK' : 'PIPE'; }\nconsole.log(['video', 'rpc', 'cli'].map(pickIPC).join(' '));`,
          solutionExplanation: 'Applies IPC latency, synchronization, and directionality cleanly.'
        },
        mcqs: [
          { q: 'Fastest possible local IPC mechanism between two processes on the same machine (zero kernel copy per message)?', opts: ['TCP `127.0.0.1`', '**Shared Memory (`shm_open` + `mmap`)** paired with explicit Semaphores/Atomics!', 'Anonymous Pipe', 'FIFO file'], ans: 1, exp: 'Both processes read/write identical physical RAM frames directly.' },
          { q: 'Which two POSIX signals **CANNOT** be caught, blocked, or ignored by any user process?', opts: ['`SIGTERM` and `SIGINT`', '**`SIGKILL (9)` and `SIGSTOP (19)`**', '`SIGHUP` and `SIGUSR1`', '`SIGPIPE` and `SIGALRM`'], ans: 1, exp: 'Kernel preserves ultimate authority over misbehaving processes.' },
          { q: 'Why does connecting locally to PostgreSQL/Redis via **Unix Domain Socket (`/tmp/.s.PGSQL.5432`)** outperform `localhost:5432` TCP?', opts: ['Compresses rows', 'Bypasses network TCP/IP headers, checksums, and loopback routing tables cleanly inside the kernel!', 'Skips permissions', 'Runs in Ring 3'], ans: 1, exp: 'Same clean socket API with lower latency & CPU.' },
          { q: 'What happens in Unix/Node when a writer writes into a **Pipe** whose reading process has already closed?', opts: ['Infinite wait', 'Kernel delivers **`SIGPIPE`** (`EPIPE` Broken Pipe error)!', 'Creates file on disk', 'Reboots parent'], ans: 1, exp: 'Prevents `cat giant.log | head -n 1` from wasting CPU reading 10 GB!' },
          { q: 'Standard signal Kubernetes sends to containers FIRST (`terminationGracePeriodSeconds = 30`) before escalating to `SIGKILL`?', opts: ['`SIGQUIT`', '**`SIGTERM (15)`**', '`SIGHUP`', '`SIGSEGV`'], ans: 1, exp: 'Always hook `SIGTERM` to stop accepting new requests while finishing active work!' }
        ]
      },
      {
        id: 'os-scheduling',
        title: 'CPU Scheduling: FCFS, SJF, Round-Robin, MLFQ & Linux CFS',
        chapterTitle: 'Chapter 2: CPU Scheduling & Sync',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Turnaround vs Response Time vs Throughput', 'Convoy Effect in FCFS vs SJF starvation', 'Round-Robin quantum tradeoff', 'MLFQ & Linux Completely Fair Scheduler (vruntime)'],
        shortSummary: 'Balance **Latency (`Response Time`)**, **Turnaround**, and **Fairness** across **FCFS**, **SJF**, **Round-Robin**, **MLFQ**, and Linux **CFS**.',
        whyImportant: 'Explains why tiny CPU quanta (`0.1 ms`) waste CPU in Context Switches while giant quanta (`500 ms`) make UI typing freeze!',
        realWorldUse: 'Linux `CFS` / `EEVDF` Red-Black virtual runtime trees, macOS Mach MLFQ, and multi-core load balancing.',
        explanation: [
          '**FCFS** suffers the **Convoy Effect** (1 long 100ms video render blocks ten tiny 1ms keystrokes behind it!). **SJF / SRTF** minimizes average Turnaround Time provably yet **starves** long jobs if short tasks arrive non-stop.',
          '**Round-Robin** caps Response Time via fixed `quantum` slicing. Real OSs combine priorities + aging via **MLFQ** (interactive I/O-bound sleepers boost to top priority!) and Linux **CFS / EEVDF** tracking smallest **`vruntime`** inside a **Red-Black Tree** (`O(log N)` pick next!).'
        ],
        howItWorks: 'CFS gives higher-priority (`lower nice`) tasks slower `vruntime` growth so they stay on the left edge of the Red-Black Tree longer and receive proportionally more CPU.',
        syntax: '// CFS picks lowest vruntime task from O(log N) Red-Black Tree!',
        keyRules: ['Keep Round-Robin time quantum around ~`10–100 ms` (well above `~5–20 us` context switch cost)', 'Prevent SJF/priority **starvation** cleanly via **Aging** (boosting priority over idle wait time)', 'Favor I/O-bound tasks staying interactive (yielding before quantum ends) cleanly in MLFQ'],
        commonMistakes: ['Setting Round-Robin quantum too tiny (`<= 100 us`), spending more CPU in context switches than real work!', 'Running strict non-aging static priorities cleanly starving low-priority background workers forever'],
        terminology: [
          { term: 'Convoy Effect', definition: 'Short interactive jobs piling behind one long CPU-bound task under non-preemptive FCFS.' },
          { term: 'Virtual Runtime (vruntime)', definition: 'Linux CFS priority-weighted cumulative execution counter stored in a Red-Black Tree.' }
        ],
        code: `function roundRobin(bursts, quantum) {
  const rem = [...bursts], wait = new Array(bursts.length).fill(0);
  let t = 0;
  while (rem.some((r) => r > 0)) {
    for (let i = 0; i < rem.length; i++) {
      if (rem[i] === 0) continue;
      const run = Math.min(rem[i], quantum);
      for (let j = 0; j < rem.length; j++) if (j !== i && rem[j] > 0) wait[j] += run;
      rem[i] -= run; t += run;
    }
  }
  return { totalTime: t, avgWait: Number((wait.reduce((a, b) => a + b, 0) / wait.length).toFixed(2)) };
}
console.log(JSON.stringify(roundRobin([10, 4, 5], 4)));`,
        expectedOutput: `{"totalTime":19,"avgWait":8.33}`,
        lineByLine: [{ line: 'const run = Math.min(rem[i], quantum);', explanation: 'Executes each ready task up to `quantum = 4` ms preemptively (`P1:4 -> P2:4(done) -> P3:4 -> P1:4 -> P3:1(done) -> P1:2`).' }],
        exercise: {
          title: 'Compute Shortest Job First (SJF) Turnaround',
          question: 'Schedule all-at-t=0 jobs `[6, 2, 8]` using SJF (`[2, 6, 8]`) -> completion `[2, 8, 16]` -> average turnaround `8.67` -> log `8.67`.',
          requirements: ['Sort ascending by burst time and sum cumulative completion times'],
          starterCode: `const bursts = [6, 2, 8];\n// compute average turnaround time (toFixed(2))`,
          hint: 'Sorted `[2, 6, 8]`: finishes at `2`, `2+6=8`, `8+8=16` -> `(2 + 8 + 16) / 3 = 8.67`!',
          testCases: [{ input: '', expectedOutput: '8.67' }],
          solutionCode: `const bursts = [6, 2, 8].sort((a, b) => a - b);\nlet t = 0, sum = 0;\nfor (const b of bursts) { t += b; sum += t; }\nconsole.log((sum / bursts.length).toFixed(2));`,
          solutionExplanation: 'SJF achieves mathematically minimal average waiting & turnaround time (`8.67`).'
        },
        mcqs: [
          { q: 'Why does **Shortest Job First (`SJF` / `SRTF`)** minimize average turnaround time YET require **Aging** in production?', opts: ['No reason', 'Continuous bursts of tiny 1ms jobs will **starve** a long 10s batch job indefinitely unless wait-time ages priority up!', 'Too much RAM', 'Breaks locks'], ans: 1, exp: 'Priority aging guarantees every runnable job makes eventual progress.' },
          { q: 'Classic **FCFS (`FIFO`)** problem when a 500 ms video encoder hits CPU 1ms BEFORE 10 tiny 2 ms mouse-click tasks?', opts: ['Starvation of encoder', '**Convoy Effect** causing 500ms UI lag across all short interactive jobs!', 'Deadlock', 'Cache thrash'], ans: 1, exp: 'Preemptive Round-Robin / MLFQ prevents convoys cleanly.' },
          { q: 'Data structure inside Linux **CFS (`Completely Fair Scheduler`)** selecting the runnable task with lowest `vruntime`?', opts: ['Hash Map', '**Red-Black Tree** (`O(1)` cached leftmost pointer pick, `O(log N)` re-insert!)', 'Singly Linked List', 'B-Tree'], ans: 1, exp: 'Note modern Linux 6.6+ transitioned to **`EEVDF`** (still Red-Black Tree virtual deadlines!).' },
          { q: 'If a Round-Robin CPU scheduler shrinks `quantum` down to `0.01 ms` (equal to context-switch time), what collapses?', opts: ['Response time gets worse', '**Effective CPU Throughput collapses ~50%** spent purely switching registers/TLBs!', 'Disk fills', 'Processes freeze'], ans: 1, exp: 'Keep quantum >= `10x–100x` context-switch overhead.' },
          { q: 'How does **MLFQ (`Multi-Level Feedback Queue`)** tell an interactive GUI app apart from a batch CPU cruncher WITHOUT programmer hints?', opts: ['Inspects filenames', 'Tasks that **yield early for I/O (mouse/network)** keep high priority; tasks burning **entire CPU quanta** demote down queues!', 'Random dice', 'Checks UID'], ans: 1, exp: 'Observed runtime behavior drives automatic classification!' }
        ]
      }
    ]
  },
  {
    id: 'os-m2-sync-deadlocks',
    title: 'Module 2: Concurrency, Mutexes, Semaphores & Deadlocks',
    description: 'Master Critical Sections, Mutex vs Spinlock vs Semaphore, Producer-Consumer & Readers-Writers, Coffman Deadlocks, and Priority Inversion.',
    topics: [
      {
        id: 'os-mutex-deadlock',
        title: 'Critical Sections, Mutexes, Spinlocks & Semaphores',
        chapterTitle: 'Chapter 2: CPU Scheduling & Sync',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Race Conditions & hardware Atomics (CAS)', 'Mutex (sleep) vs Spinlock (busy-wait)', 'Binary vs Counting Semaphores', 'Priority Inversion & Inheritance'],
        shortSummary: 'Protect shared memory invariants via hardware **CAS**, choose between sleeping **Mutexes** vs busy **Spinlocks**, and prevent **Priority Inversion**.',
        whyImportant: 'Using a **Spinlock** on a single-core CPU or long disk lock freezes cores at 100% CPU while starving the lock holder itself!',
        realWorldUse: 'Linux `futex` adaptive mutexes, kernel spinlocks inside interrupt handlers, and bounded connection-pool semaphores.',
        explanation: [
          'A **Mutex** has **strict ownership** (only the locking thread unlocks it!) and puts contenders to **sleep** in the kernel wait queue (`O(us)` context switch). A **Spinlock** busy-loops checking an atomic CAS flag — ONLY use Spinlocks on multi-core CPUs for **tiny multi-nanosecond kernel sections** (never sleeping/I/O or single-core!).',
          'A **Semaphore** has NO thread ownership (Thread A `wait()` / `P()`, Thread B `signal()` / `V()`) — ideal for **counting N pooled resources** (`Bounded Buffer`). Watch out for **Priority Inversion** (low-priority thread holds Mutex needed by high-priority thread while medium-priority threads preempt low-priority endlessly — Mars Pathfinder bug! Solved via **Priority Inheritance**!).'
        ],
        howItWorks: 'Hardware **CAS (`Compare-And-Swap`)** atomically executes `if (*addr === expected) { *addr = new; return true; }` inside one indivisible CPU bus/cache-lock instruction.',
        syntax: '// Mutex: sleep on contention (1 thread owner)\n// Semaphore(N): signal across threads allowing N slots',
        keyRules: ['Use **Mutexes** (`futex`) for general locks; reserve **Spinlocks** strictly for tiny non-blocking multi-core sections', 'Enable **Priority Inheritance** on real-time mutexes so low-priority holders finish promptly without starvation', 'Guard condition variables (`cond_wait`) strictly inside a **`while (!ready)` loop** (NOT `if` — prevents **Spurious Wakeups**!)'],
        commonMistakes: ['Writing `if (!queueReady) cond.wait(mutex)` instead of `while (!queueReady)` (crashes on spurious wakeups or stolen turns!)', 'Holding a Spinlock across disk I/O or single-core execution'],
        terminology: [
          { term: 'Priority Inversion', definition: 'High-priority thread blocked waiting on a lock held by a low-priority thread preempted by unrelated medium-priority tasks.' },
          { term: 'Spurious Wakeup', definition: 'OS/POSIX thread waking from `cond_wait` even when condition predicate became false again — mandating `while` loops.' }
        ],
        code: `function compareAndSwap(mem, expected, nextVal) {
  if (mem.lock === expected) { mem.lock = nextVal; return true; }
  return false;
}
const mutex = { lock: 0 };
console.log('T1 acquire:', compareAndSwap(mutex, 0, 1), 'T2 acquire:', compareAndSwap(mutex, 0, 1));`,
        expectedOutput: `T1 acquire: true T2 acquire: false`,
        lineByLine: [{ line: 'if (mem.lock === expected) { mem.lock = nextVal; return true; }', explanation: 'Models atomic hardware `LOCK CMPXCHG` letting strictly `T1` acquire while `T2` detects contention (`false`).' }],
        exercise: {
          title: 'Counting Semaphore Resource Pool Gate',
          question: 'Simulate a 2-slot Counting Semaphore (`count = 2`) receiving 3 `acquire()` attempts (`true, true, false`), then 1 `release()`, then 1 `acquire()` (`true`) -> `"true true false true"`.',
          requirements: ['Decrement only when `count > 0`, increment on `release`'],
          starterCode: `class Sem {\n  constructor(n) { this.c = n; }\n  acquire() { /* dec if > 0 */ }\n  release() { this.c++; }\n}\nconst s = new Sem(2); console.log(s.acquire(), s.acquire(), s.acquire(), (s.release(), s.acquire()));`,
          hint: 'Return `false` if `this.c === 0`, else `this.c--; return true;`.',
          testCases: [{ input: '', expectedOutput: 'true true false true' }],
          solutionCode: `class Sem {\n  constructor(n) { this.c = n; }\n  acquire() { if (this.c === 0) return false; this.c--; return true; }\n  release() { this.c++; }\n}\nconst s = new Sem(2); console.log(s.acquire(), s.acquire(), s.acquire(), (s.release(), s.acquire()));`,
          solutionExplanation: 'Counting Semaphores bound simultaneous N-resource access cleanly (`DB connection pool`, bounded slots).'
        },
        mcqs: [
          { q: 'Why MUST a **Spinlock** (`while (TAS(&lock));`) NEVER be held during disk I/O or on a single-core CPU?', opts: ['Syntax bug', 'The spinning waiter burns 100% CPU doing nothing, potentially starving/delaying the lock holder on single-core or burning milliseconds!', 'Too little RAM', 'Fails on 64-bit'], ans: 1, exp: 'Sleeping Mutexes yield CPU cleanly whenever hold times exceed context-switch microseconds.' },
          { q: 'Famous Mars Pathfinder 1997 reboot bug solved by **Priority Inheritance**?', opts: ['Memory leak', '**Priority Inversion** — a low-priority task holding a mutex got endlessly preempted by medium-priority tasks while starving the high-priority bus thread!', 'Integer overflow', 'Deadlock on 2 files'], ans: 1, exp: 'Priority Inheritance temporarily boosts the lock holder up to the highest waiter’s priority!' },
          { q: 'Why MUST `pthread_cond_wait` ALWAYS sit inside a **`while (!ready)`** loop instead of `if (!ready)`?', opts: ['Style preference', 'Guards against **Spurious Wakeups** AND another consumer sneaking in to empty the buffer right before this woken thread re-acquires the mutex!', 'Faster assembly', 'Required for spinlocks'], ans: 1, exp: 'Mesa-semantics monitors never guarantee the condition stays true at wakeup instant.' },
          { q: 'Two key behavioral differences between a **Mutex** and a **Binary Semaphore**?', opts: ['No difference', '**Mutex** tracks **strict owner identity** (only locker unlocks) + supports Priority Inheritance; **Semaphore** allows cross-thread `signal()` without ownership!', 'Semaphores hold ints only', 'Mutexes allow 5 threads'], ans: 1, exp: 'Never unlock another thread’s mutex.' },
          { q: 'Linux **`futex`** ("Fast Userspace Mutex") optimization making uncontended locks nearly free?', opts: ['Runs in Ring 0 always', 'Acquires uncontended locks via 1 **Ring-3 atomic CAS** with ZERO syscalls, entering Kernel sleep queue ONLY when contention happens!', 'Disables threads', 'Uses pipes'], ans: 1, exp: 'Drives high-speed `std::mutex` and `pthread_mutex` on Linux!' }
        ]
      },
      {
        id: 'os-coffman-deadlock-banker',
        title: 'Coffman Deadlock Conditions, Prevention & Banker’s Safety Check',
        chapterTitle: 'Chapter 2: CPU Scheduling & Sync',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['4 Coffman Necessary Conditions', 'Lock Ordering breaks Circular Wait', 'Banker’s Safe Sequence algorithm', 'Livelock vs Starvation vs Deadlock'],
        shortSummary: 'Break any of the **4 Coffman Deadlock conditions** reliably (especially **Circular Wait** via ordered lock acquisition) and distinguish Deadlock from **Livelock**.',
        whyImportant: 'All 4 Coffman conditions MUST hold simultaneously for deadlock — breaking just ONE (`Lock Ordering`) eliminates deadlocks structurally!',
        realWorldUse: 'Multi-account bank transfers, kernel lock-order validators (`lockdep`), and exponential backoff breaking Livelocks.',
        explanation: [
          'Deadlock requires ALL FOUR **Coffman Conditions**: (1) **Mutual Exclusion**, (2) **Hold & Wait**, (3) **No Preemption**, (4) **Circular Wait**.',
          'Easiest practical cure in application & kernel code: break **Circular Wait** by assigning a strict total order (`lock(min(a, b)) -> lock(max(a, b))`). Contrast **Livelock** (threads keep moving/yielding politely — both stepping left/right in a hallway — making 0 progress!) from **Deadlock** (threads sit frozen sleeping forever!).'
        ],
        howItWorks: 'Banker’s Algorithm checks if there exists ANY safe ordering `(P_i)` where remaining `need <= available + accumulatedWork` before granting a resource request.',
        syntax: '// Break Circular Wait cleanly: const [first, second] = a < b ? [a, b] : [b, a];',
        keyRules: ['Acquire multiple locks in deterministic total ascending order (`a.id < b.id`)', 'Use randomized exponential backoff on retry loops to cure **Livelocks**', 'Remember **Hold-and-Wait** breaks if threads acquire all required locks atomically or release all on failed `trylock`'],
        commonMistakes: ['Thinking breaking *one* Coffman condition isn’t enough (breaking ANY ONE makes deadlock mathematically impossible!)', 'Using deterministic identical backoff on retry collisions (causes synchronized Livelock!)'],
        terminology: [
          { term: 'Coffman Conditions', definition: 'Four simultaneous prerequisites required for deadlock: Mutual Exclusion, Hold-Wait, No Preemption, Circular Wait.' },
          { term: 'Livelock', definition: 'Active busy threads endlessly retrying/yielding state to each other with zero forward progress.' }
        ],
        code: `function orderedLocks(a, b) {
  return a < b ? ['LOCK_' + a, 'LOCK_' + b] : ['LOCK_' + b, 'LOCK_' + a];
}
console.log('T1:', orderedLocks(9, 2).join('>'), 'T2:', orderedLocks(2, 9).join('>'));`,
        expectedOutput: `T1: LOCK_2>LOCK_9 T2: LOCK_2>LOCK_9`,
        lineByLine: [{ line: 'return a < b ? [\'LOCK_\' + a, \'LOCK_\' + b] : ...;', explanation: 'Both `(9,2)` and `(2,9)` threads acquire `LOCK_2` FIRST -> Circular Wait mathematically impossible!' }],
        exercise: {
          title: 'Banker’s Safe State Check (1D Resources)',
          question: 'Given `avail = 3` and pending processes `[{id:0, need:4, alloc:2}, {id:1, need:2, alloc:1}]`, find valid safe execution order -> `"1->0"`.',
          requirements: ['Pick finishing process with `need <= avail`, then reclaim `avail += alloc`'],
          starterCode: `const procs = [{ id: 0, need: 4, alloc: 2 }, { id: 1, need: 2, alloc: 1 }];\n// find safe order starting with avail = 3`,
          hint: 'Initially `3` satisfies `id:1` (`2 <= 3`), freeing `+1 -> avail = 4`, which then satisfies `id:0` (`4 <= 4`)!',
          testCases: [{ input: '', expectedOutput: '1->0' }],
          solutionCode: `const procs = [{ id: 0, need: 4, alloc: 2 }, { id: 1, need: 2, alloc: 1 }];\nlet avail = 3; const done = [false, false], ord = [];\nfor (let pass = 0; pass < 2; pass++) for (const p of procs) if (!done[p.id] && p.need <= avail) { done[p.id] = true; avail += p.alloc; ord.push(p.id); }\nconsole.log(ord.join('->'));`,
          solutionExplanation: 'Runs `P1 -> P0` cleanly proving state stays Safe without deadlock.'
        },
        mcqs: [
          { q: 'How many of the **4 Coffman Deadlock Conditions** must a system break to eliminate deadlock completely?', opts: ['All 4 simultaneously', '**Any ONE** (all 4 are strictly necessary simultaneously!)', 'At least 3', 'At least 2'], ans: 1, exp: 'Usually breaking **Circular Wait** via ordered locks is cleanest!' },
          { q: 'Real-world locking practice breaking Coffman’s **Circular Wait** condition automatically?', opts: ['Adding bigger stacks', 'Ordering all locks globally by ID (`lock(min(a,b))` then `lock(max(a,b))`)!', 'Setting `sleep(10)`', 'Spinlocks only'], ans: 1, exp: 'Forms a strict lock-acquisition DAG (`cycles impossible`).' },
          { q: 'Exact behavioral difference between **Deadlock** vs **Livelock**?', opts: ['Same thing', 'Deadlocked threads **sleep/block indefinitely**; Livelocked threads **stay active burning CPU** endlessly yielding/retrying with zero progress!', 'Livelock freezes kernel', 'Deadlock only hits disk'], ans: 1, exp: 'Fix Livelock with **randomized backoff** (`Ethernet CSMA/CD`!).' },
          { q: 'Why don’t general desktop/server OSs run **Banker’s Algorithm** for every memory/mutex allocation?', opts: ['Wrong math', 'Requires knowing every process’s **maximum future resource claim upfront** AND costs `O(P^2 * R)` overhead!', 'Breaks virtual memory', 'Causes livelock'], ans: 1, exp: 'Static upfront resource declarations rarely fit dynamic apps.' },
          { q: 'If two polite threads acquire `A`, call `trylock(B)`, see busy, immediately `unlock(A)`, wait fixed `10ms`, and retry forever — what happened?', opts: ['Deadlock', '**Livelock** (broken cleanly by adding random jitter to retry delay!)', 'Priority Inversion', 'Thrashing'], ans: 1, exp: 'Breaking Circular Wait or adding jitter cures it.' }
        ]
      },
      {
        id: 'os-classic-sync-problems',
        title: 'Classic Sync Patterns: Bounded Producer-Consumer & Readers-Writers',
        chapterTitle: 'Chapter 2: CPU Scheduling & Sync',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Bounded Buffer empty/full semaphores + mutex', 'Lock order (empty -> mutex, NEVER mutex -> empty!)', 'Readers-Writers (`RWLock`)', 'Writer Starvation prevention'],
        shortSummary: 'Design deadlock-free **Bounded Producer-Consumer** queues and **Writer-Fair `RWLocks`** cleanly.',
        whyImportant: 'Reversing `sem_wait(empty)` and `mutex_lock()` inside Producer-Consumer causes an instant classic **Hold-and-Wait Deadlock**!',
        realWorldUse: 'Thread-safe blocking queues (`BlockingQueue`), Rust `RwLock` / Go `sync.RWMutex`, and connection pools.',
        explanation: [
          'In **Bounded Producer-Consumer**: ALWAYS run **`wait(empty)` BEFORE `lock(mutex)`**! If Producer locks `mutex` FIRST while queue is full, Consumer CANNOT acquire `mutex` to drain an item — instant deadlock!',
          'In **Readers-Writers (`RWLock`)**, letting continuous streams of overlapping Readers keep holding read locks starves waiting Writers indefinitely — production fair `RWLock`s block **new arriving Readers** as soon as a Writer waits in queue!'
        ],
        howItWorks: 'Bounded Queue needs 3 primitives: `empty = Sem(CAP)`, `full = Sem(0)`, and `mutex = Mutex()` protecting ring pointer mutation strictly inside `empty`/`full` bounds.',
        syntax: '// Producer: wait(empty) -> lock(mutex) -> push -> unlock(mutex) -> post(full)\n// NEVER lock(mutex) BEFORE wait(empty)!',
        keyRules: ['Acquire counting resource slots (`empty`/`full`) BEFORE locking inner `mutex`', 'Use Writer-Preference / Fair queueing on `RWLocks` to stop Writer Starvation', 'For read-99% metadata, consider **`RCU` (Read-Copy-Update)** in Linux kernel giving wait-free reads!'],
        commonMistakes: ['Acquiring `mutex` outside `sem_wait(empty)` (instant deadlock on full queue!)', 'Allowing unbounded reader re-entry ahead of queued Writers'],
        terminology: [
          { term: 'Writer Starvation', definition: 'Readers-preference RWLock anomaly where overlapping streams of new Readers keep Writers blocked forever.' },
          { term: 'RCU (Read-Copy-Update)', definition: 'Zero-lock read synchronization publishing pointer swaps to new versions and freeing old memory after readers finish.' }
        ],
        code: `// Verify safe Producer-Consumer invariants across full/empty transitions
let empty = 2, full = 0, buf = [];
function produce(item) { if (empty === 0) return 'WAIT_EMPTY'; empty--; buf.push(item); full++; return 'PRODUCED:' + item; }
function consume() { if (full === 0) return 'WAIT_FULL'; full--; const x = buf.shift(); empty++; return 'CONSUMED:' + x; }
console.log(produce('J1'), produce('J2'), produce('J3'), consume());`,
        expectedOutput: `PRODUCED:J1 PRODUCED:J2 WAIT_EMPTY CONSUMED:J1`,
        lineByLine: [{ line: 'if (empty === 0) return \'WAIT_EMPTY\';', explanation: 'Checking/waiting on `empty` OUTSIDE the inner mutex avoids blocking Consumers when full!' }],
        exercise: {
          title: 'Fair Writer-Priority RWLock Gate Simulation',
          question: 'Track `activeReaders = 1, writerWaiting = true`: a newly arriving reader must return `"QUEUE_BEHIND_WRITER"` rather than `"READ_NOW"`!',
          requirements: ['Check `writerWaiting` cleanly to prevent Writer Starvation'],
          starterCode: `function tryRead(activeReaders, activeWriter, writerWaiting) {\n  // enforce fair writer priority\n}\nconsole.log(tryRead(1, false, true), tryRead(1, false, false));`,
          hint: 'Block new readers whenever `activeWriter || writerWaiting` is true!',
          testCases: [{ input: '', expectedOutput: 'QUEUE_BEHIND_WRITER READ_NOW' }],
          solutionCode: `function tryRead(activeReaders, activeWriter, writerWaiting) {\n  return activeWriter || writerWaiting ? 'QUEUE_BEHIND_WRITER' : 'READ_NOW';\n}\nconsole.log(tryRead(1, false, true), tryRead(1, false, false));`,
          solutionExplanation: 'Prevents continuous reader waves from starving pending writers indefinitely.'
        },
        mcqs: [
          { q: 'Deadlock guaranteed if **Producer** executes `lock(mutex); sem_wait(empty);` when buffer is ALREADY FULL?', opts: ['No deadlock', 'Producer holds **`mutex`** while sleeping on **`empty === 0`**, blocking Consumer from entering `mutex` to drain items!', 'Just drops item', 'Consumer speeds up'], ans: 1, exp: 'ALWAYS call `sem_wait(empty/full)` BEFORE `lock(mutex)`!' },
          { q: 'Why do production `RWLocks` block **new arriving Readers** once a **Writer** enters the wait queue?', opts: ['Slower reads better', 'Prevents **Writer Starvation** under continuous overlapping reader traffic!', 'Saves mutex bytes', 'Fixes `CAS`'], ans: 1, exp: 'Active readers drain quickly -> Writer runs once -> waiting readers batch together next.' },
          { q: 'In **Bounded Producer-Consumer** (`CAP = 50`), initial values for semaphores `(empty, full, mutex)`?', opts: ['`(0, 50, 0)`', '**`(50, 0, 1)`**', '`(50, 50, 1)`', '`(0, 0, 1)`'], ans: 1, exp: '50 empty slots available upfront, 0 full items, unlocked binary mutex = 1.' },
          { q: 'Linux kernel synchronization technique allowing **wait-free, lock-free reads** on routing tables while writers publish updated copies?', opts: ['Spinlock only', '**`RCU` (Read-Copy-Update)**', 'Banker’s Algorithm', 'Busy polling'], ans: 1, exp: 'Readers suffer zero atomic cache-line contention!' },
          { q: 'Wait-free concurrency bug in **Dining Philosophers** if every philosopher grabs their LEFT fork simultaneously?', opts: ['Livelock only', '**Deadlock** (broken cleanly by making 1 philosopher grab RIGHT first — breaking Circular Wait!)', 'Starvation only', 'Stack overflow'], ans: 1, exp: 'Asymmetric fork ordering breaks the ring cycle identically to ordered lock IDs.' }
        ]
      }
    ]
  },
  {
    id: 'os-m3-memory-paging',
    title: 'Module 3: Virtual Memory, Paging, TLB, Page Faults & COW',
    description: 'Master Virtual -> Physical address translation, Multi-level Page Tables, TLB caching, Page Replacement (LRU/Clock), COW fork(), and Thrashing.',
    topics: [
      {
        id: 'os-virtual-memory',
        title: 'Virtual Memory, Page Tables & TLB Address Translation',
        chapterTitle: 'Chapter 3: Virtual Memory & Paging',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['4 KB Pages & Virtual Address Space', 'Page Number + Offset bit split', 'Multi-level 4-step Page Tables (x86-64)', 'TLB cache hits & Huge Pages (2 MB)'],
        shortSummary: 'Translate Virtual addresses cleanly via **Multi-Level Page Tables** and accelerate lookups ~100x with **TLB** hardware caches.',
        whyImportant: 'Flat single-array page tables for 64-bit processes would waste terabytes per process; 4-level radix page tables allocate only used branches, cached inside the **TLB**!',
        realWorldUse: 'Linux 4 KB / 2 MB HugePages (`Postgres/JVM`), ASLR process isolation, and MMU hardware walks.',
        explanation: [
          'Every Virtual Address splits into `[Virtual Page Number (VPN) | Page Offset]`: for standard **4 KB (`2^12`) pages**, the lower **12 bits** pass straight through unchanged as the physical offset, while upper **VPN bits** translate via MMU Page Tables to a Physical Frame Number (`PFN`).',
          'Because a 4-level page-table walk needs 4 extra RAM accesses per load, the MMU caches hot `(VPN -> PFN)` mappings inside an on-chip **TLB (`Translation Lookaside Buffer`)**! Databases/JVMs enable **2 MB Huge Pages** so 1 TLB entry covers 512x more RAM cleanly.'
        ],
        howItWorks: 'Virtual `0x2015` on 4 KB (`4096`) pages: `VPN = Math.floor(0x2015 / 4096) = 2`, `offset = 0x2015 % 4096 = 0x015`.',
        syntax: 'physAddr = (pageTable[vpn] * pageSize) + (virtAddr & (pageSize - 1));',
        keyRules: ['Keep `offset` bits unchanged across Virtual -> Physical translation (`low log2(pageSize) bits`)', 'Recognize why **Multi-Level Page Tables** avoid allocating tables for gigabytes of unmapped virtual space', 'Leverage **TLB locality** (sequential scans + Huge Pages) to keep MMU walks rare'],
        commonMistakes: ['Assuming every Virtual Page lives inside RAM (`valid=0` triggers a **Page Fault** handled by the OS!)', 'Thinking a flat page table array exists for all `2^48` virtual pages of every process'],
        terminology: [
          { term: 'TLB (Translation Lookaside Buffer)', definition: 'Ultra-fast hardware associative cache inside the CPU storing recent `VPN -> PFN` mappings.' },
          { term: 'Page Offset', definition: 'Lower `log2(PageSize)` bits (`12` bits for 4 KB) copied identically from virtual to physical address.' }
        ],
        code: `const PAGE_SIZE = 4096;
const pageTable = new Map([[2, 7]]); // VPN 2 -> Physical Frame 7
function translate(va) {
  const vpn = va >> 12, offset = va & 4095;
  const pfn = pageTable.get(vpn);
  return pfn !== undefined ? (pfn << 12) | offset : 'PAGE_FAULT';
}
console.log('VA 8202 -> PA:', translate(8202), '| Unmapped:', translate(16384));`,
        expectedOutput: `VA 8202 -> PA: 28682 | Unmapped: PAGE_FAULT`,
        lineByLine: [{ line: 'const vpn = va >> 12, offset = va & 4095;', explanation: '`8202 = 2 * 4096 + 10` (`VPN=2, offset=10`) maps via Frame `7` -> `7 * 4096 + 10 = 28682`!' }],
        exercise: {
          title: 'Compute TLB Effective Access Time (EAT)',
          question: 'Given `TLB hit = 90%` (`0.9`, 1ns TLB + 10ns RAM) and `miss` (`0.1`, 1ns TLB + 10ns PT + 10ns RAM = 21ns), compute EAT (`12.0`).',
          requirements: ['Use exact weighted expectation formula cleanly'],
          starterCode: `const hitRate = 0.9, tlb = 1, ram = 10;\n// compute EAT cleanly toFixed(1)`,
          hint: '`0.9 * (1 + 10) + 0.1 * (1 + 10 + 10) = 9.9 + 2.1 = 12.0` ns!',
          testCases: [{ input: '', expectedOutput: '12.0' }],
          solutionCode: `const hitRate = 0.9, tlb = 1, ram = 10;\nconsole.log((hitRate * (tlb + ram) + (1 - hitRate) * (tlb + 2 * ram)).toFixed(1));`,
          solutionExplanation: 'Even 90% TLB hit rate drops average memory fetch latency dramatically (`99%` TLB hit gets down to `11.1ns`!).'
        },
        mcqs: [
          { q: 'On a system with **4 KB (`2^12`) pages**, how many bits of a Virtual Address remain completely UNCHANGED as the Page Offset?', opts: ['4 bits', '**12 bits** (`0..4095`)', '32 bits', '20 bits'], ans: 1, exp: 'Only the upper VPN bits map through the Page Table / TLB!' },
          { q: 'Why do 64-bit OSs use **4-Level Radix Page Tables** instead of 1 giant flat array per process?', opts: ['Simpler hardware', 'A flat 48-bit table would need ~**512 GB PER process** — multi-level tables skip unallocated empty virtual regions completely!', 'Faster worst-case', 'Avoids TLB'], ans: 1, exp: 'Hierarchical sparseness saves gigabytes per process.' },
          { q: 'Performance benefit enabling **2 MB Linux Huge Pages** for huge Postgres Shared Buffers or Redis RAM?', opts: ['Shrinks pointers', '1 TLB entry covers **512x** more RAM (`2 MB` vs `4 KB`), crushing TLB miss overhead!', 'Disables Page Tables', 'Prevents Segfaults'], ans: 1, exp: 'Note: turn OFF Transparent Huge Pages (THP) compaction for Redis latency spikes, configure explicit static HugePages if needed!' },
          { q: 'Hardware component raising **`PAGE_FAULT`** when a valid-looking program dereferences an unmapped address or swapped-out page?', opts: ['ALU', '**MMU (`Memory Management Unit`)** checking `Present/Valid` & permission bits!', 'GPU', 'NIC'], ans: 1, exp: 'Kernel Page Fault handler distinguishes Major/Minor faults from illegal Segfaults!' },
          { q: 'What happens to a multi-level **TLB** when switching between two unrelated OS Processes (without `PCID`/`ASID` tags)?', opts: ['Auto shares RAM', 'TLB entries must be **flushed / invalidated** (or isolated via `ASID` hardware tags) so Process B never touches Process A’s physical frames!', 'Nothing changes', 'Doubles RAM'], ans: 1, exp: 'Intel `PCID` / ARM `ASID` hardware tags avoid flushing on every context switch!' }
        ]
      },
      {
        id: 'os-page-replacement-thrashing',
        title: 'Page Replacement (Belady, LRU, Clock), Thrashing & Copy-on-Write (`fork`)',
        chapterTitle: 'Chapter 3: Virtual Memory & Paging',
        difficulty: 'Intermediate',
        estimatedMinutes: 17,
        subtopics: ['Major vs Minor Page Faults', 'Belady’s Anomaly in FIFO', 'LRU vs Clock Second-Chance', 'Working Set & Thrashing + COW fork()'],
        shortSummary: 'Contrast Page Faults, Belady’s Anomaly in FIFO, Clock replacement, **Thrashing**, and zero-copy **`fork()` Copy-on-Write (`COW`)**.',
        whyImportant: 'Understanding **Copy-on-Write (`COW`)** explains why Redis `BGSAVE` forks a 50 GB process instantaneously yet can OOM if mutations dirty all pages!',
        realWorldUse: 'Redis `BGSAVE` COW snapshots, Linux `kswapd` Second-Chance Clock, and detecting swap Thrashing.',
        explanation: [
          'A **Minor (Soft) Page Fault** maps an already-in-RAM page (e.g. `malloc` lazy zero-fill or `COW` split!) in microseconds; a **Major (Hard) Page Fault** stalls milliseconds reading from SSD swap! Note **FIFO replacement** suffers **Belady’s Anomaly** (more RAM frames can paradoxically cause *more* page faults!), whereas stack algorithms like **LRU / Clock** never do.',
          '**Copy-on-Write (`fork()`)**: Parent and Child share the EXACT same physical pages marked **Read-Only** (`O(page tables)` instant fork!). Only when one writes does a Minor Page Fault copy that 4 KB page cleanly! When active **Working Sets** exceed RAM, **Thrashing** stalls CPU usage down to ~1% swapping non-stop.'
        ],
        howItWorks: '**Clock (Second-Chance)** arranges frames in a ring with 1 **`referenced` (`R`) bit**: on sweep, if `R === 1` reset `R = 0` and advance hand; if `R === 0`, evict!',
        syntax: '// COW fork: share Read-Only frames initially -> fault & copy 4KB ONLY on first write!',
        keyRules: ['Avoid **FIFO** page replacement (Belady’s Anomaly); prefer **LRU / Clock (`Second Chance`)**', 'Watch out for **Redis `BGSAVE` COW amplification** during heavy writes (leave headroom above peak RSS!)', 'Monitor **Major Page Faults / swap-in spikes** to catch **Thrashing** early'],
        commonMistakes: ['Thinking `fork()` immediately doubles physical RAM usage on call (Copy-on-Write defers copies until actual mutations!)', 'Adding more threads when a server is **Thrashing** (makes Working Set deficit worse!)'],
        terminology: [
          { term: 'Copy-on-Write (COW)', definition: 'Deferring physical page copies on `fork()` via shared Read-Only mappings until either process mutates a page.' },
          { term: 'Thrashing', definition: 'Catastrophic collapse where summed active Working Sets exceed physical RAM, spending >95% time paging to disk.' }
        ],
        code: `function countFifoFaults(refs, cap) {
  const q = [], set = new Set(); let faults = 0;
  for (const p of refs) {
    if (!set.has(p)) {
      faults++;
      if (q.length === cap) set.delete(q.shift());
      q.push(p); set.add(p);
    }
  }
  return faults;
}
const belady = [1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5];
console.log('Cap3:', countFifoFaults(belady, 3), 'Cap4(Anomaly!):', countFifoFaults(belady, 4));`,
        expectedOutput: `Cap3: 9 Cap4(Anomaly!): 10`,
        lineByLine: [{ line: 'console.log(\'Cap3:\', countFifoFaults(belady, 3), \'Cap4(Anomaly!):\', countFifoFaults(belady, 4));', explanation: 'Classic Belady proof: raising RAM frames from `3 -> 4` under FIFO actually INCREASES page faults (`9 -> 10`)!' }],
        exercise: {
          title: 'Simulate Clock Second-Chance Page Eviction',
          question: 'Simulate Clock hand starting at `0` on `frames = [{p:10,r:1},{p:20,r:0},{p:30,r:1}]` clearing `r=1 -> 0` and evicting `p:20` (`idx 1`) -> log `"Evicted:20 Hand:2"`.',
          requirements: ['Sweep ring clearing `r=1 -> 0`, evicting first `r===0`, advancing hand modulo 3'],
          starterCode: `const frames = [{ p: 10, r: 1 }, { p: 20, r: 0 }, { p: 30, r: 1 }];\n// advance clock hand from 0 cleanly`,
          hint: 'Idx 0 has `r:1` -> sets `r:0` and advances; Idx 1 has `r:0` -> evicts `20` and advances hand to `(1 + 1) % 3 = 2`!',
          testCases: [{ input: '', expectedOutput: 'Evicted:20 Hand:2' }],
          solutionCode: `const frames = [{ p: 10, r: 1 }, { p: 20, r: 0 }, { p: 30, r: 1 }]; let h = 0, vic = -1;\nwhile (true) { if (frames[h].r === 0) { vic = frames[h].p; h = (h + 1) % 3; break; } frames[h].r = 0; h = (h + 1) % 3; }\nconsole.log('Evicted:' + vic + ' Hand:' + h);`,
          solutionExplanation: 'Clock-Sweep approximates LRU accurately using just 1 hardware reference bit per frame!'
        },
        mcqs: [
          { q: 'Exact definition of **Belady’s Anomaly**?', opts: ['RAM runs slower with 2 sticks', 'Under **FIFO** replacement, adding **MORE physical frames** can counterintuitively cause **MORE page faults** (never happens in LRU/OPT)!', 'TLB invalidation', 'Deadlock on swap'], ans: 1, exp: 'Stack algorithms (`LRU`, `Optimal`) guarantee monotonic `faults(M+1) <= faults(M)`!' },
          { q: 'Why does **`fork()`** of a 20 GB Redis process finish in milliseconds without needing 40 GB free RAM upfront?', opts: ['No stack needed', '**Copy-on-Write (`COW`)** marks shared pages Read-Only initially, copying strictly modified 4 KB pages lazily on write!', 'Compresses RAM 10x', 'Uses pipes'], ans: 1, exp: 'Leave buffer RAM for pages dirtied while child writes its RDB snapshot!' },
          { q: 'Difference between a **Minor (Soft)** vs **Major (Hard)** Page Fault?', opts: ['Same speed', 'Minor resolves using RAM already present (`malloc` zero-page, COW, page cache); **Major hits slow SSD/disk swap I/O!**', 'Minor crashes app', 'Major uses CPU only'], ans: 1, exp: 'A few thousand Minor faults/sec is normal; Major faults tank latency!' },
          { q: 'Why does Linux use **Clock (`Second-Chance`)** instead of exact strict **LRU** linked lists on every memory read?', opts: ['LRU breaks FIFO', 'Updating an LRU linked-list pointer on EVERY single CPU load instruction in Ring 0 is impossible — Clock uses 1 hardware **`Accessed` bit**!', 'Uses more RAM', 'Needs B-Trees'], ans: 1, exp: 'Hardware flips 1 bit automatically in L1/MMU on page reads.' },
          { q: 'Primary OS symptom of **Memory Thrashing**?', opts: ['100% CPU busy compiling', '**Low (~5%) CPU utilization paired with 100% disk/swap saturation** as Working Sets exceed physical RAM!', 'Zero threads', 'High TLB hits'], ans: 1, exp: 'Fix via **Working-Set admission control** (suspending processes) or adding RAM!' }
        ]
      },
      {
        id: 'os-allocators-mmap',
        title: 'Heap Allocators (`malloc`, Fragmentation, Slab) & Memory-Mapped `mmap`',
        chapterTitle: 'Chapter 3: Virtual Memory & Paging',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Internal vs External Fragmentation', 'First-Fit, Best-Fit & Coalescing free blocks', 'Kernel Slab / jemalloc size classes', 'File-backed mmap() vs read()'],
        shortSummary: 'Understand how user allocators (`jemalloc`, `ptmalloc`) avoid **fragmentation** with size-class Slabs and when `mmap()` beats explicit `read()`.',
        whyImportant: 'Long-running backends leak effective RSS via External Fragmentation or lock contention unless backed by thread-local Slab/Arena allocators.',
        realWorldUse: 'Linux Kernel SLUB allocator, Redis/Meta `jemalloc`, and LMDB/SQLite `mmap` engines.',
        explanation: [
          '**External Fragmentation**: plenty of total free RAM exists (`100 MB`) split into tiny scattered 16-byte holes, failing a contiguous 1 MB allocation! **Internal Fragmentation**: giving a fixed 64-byte slot to a 35-byte object wastes 29 unused bytes inside the block.',
          'Modern allocators (`jemalloc`, Kernel SLUB) bin small allocations into **Size Classes / Slabs** (`8, 16, 32, 64...`) using **Thread-Local Caches** (`zero lock contention`!) and route giant allocations (`>= 128 KB`) directly through **`mmap()`** so `free()` returns memory immediately back to the OS!'
        ],
        howItWorks: '`mmap()` maps a file directly into your Virtual Address Space, bypassing intermediate user-space buffer copies (`zero-copy reads` from OS Page Cache!).',
        syntax: '// mmap(file) shares OS Page Cache cleanly; jemalloc size-classes eliminate External Fragmentation!',
        keyRules: ['Avoid small `malloc`/`free` churn by coalescing adjacent freed chunks (`boundary tags`) or using fixed-size **Slabs / Arenas**', 'Prefer **`jemalloc` / `mimalloc`** for multithreaded C/Rust/Redis servers (`per-thread arenas`!)', 'Note `free()` on `brk()` small heap chunks rarely shrinks Linux process RSS immediately (only `mmap` unmaps instantly!)'],
        commonMistakes: ['Assuming `free(ptr)` returns RAM immediately back to the OS (`usually held inside allocator free lists unless MADV_DONTNEED / munmap`)', 'Confusing Internal (inside allocated slot) vs External (holes between allocations) fragmentation'],
        terminology: [
          { term: 'Slab Allocator', definition: 'Pre-partitioned fixed-size caches per struct/size class eliminating external fragmentation and coalescing.' },
          { term: 'Boundary Tag Coalescing', definition: 'Header/footer metadata letting `free()` merge adjacent freed neighbors in `O(1)` time.' }
        ],
        code: `function binSizeClass(reqBytes) {
  const classes = [16, 32, 64, 128, 256];
  const slot = classes.find((c) => c >= reqBytes) || reqBytes;
  return { slot, internalWaste: slot - reqBytes };
}
console.log(JSON.stringify(binSizeClass(37)));`,
        expectedOutput: `{"slot":64,"internalWaste":27}`,
        lineByLine: [{ line: 'const slot = classes.find((c) => c >= reqBytes) || reqBytes;', explanation: 'Rounds `37` bytes into exact `64`-byte Slab class -> zero External Fragmentation, bounded `27`-byte Internal waste!' }],
        exercise: {
          title: 'Coalesce Adjacent Free Heap Blocks',
          question: 'Merge adjacent free spans `[[0, 16], [16, 32], [40, 50]]` into contiguous free blocks (`"0-32,40-50"`) eliminating External Fragmentation.',
          requirements: ['Merge `[start, end]` spans cleanly whenever `prev.end === next.start`'],
          starterCode: `const freeList = [[0, 16], [16, 32], [40, 50]];\n// coalesce touching free intervals`,
          hint: 'Exact same merge check (`next[0] === prev[1]`) used in Merge Intervals!',
          testCases: [{ input: '', expectedOutput: '0-32,40-50' }],
          solutionCode: `const fl = [[0, 16], [16, 32], [40, 50]], out = [fl[0]];\nfor (let i = 1; i < fl.length; i++) { const p = out[out.length - 1]; if (fl[i][0] === p[1]) p[1] = fl[i][1]; else out.push(fl[i]); }\nconsole.log(out.map(([s, e]) => s + '-' + e).join(','));`,
          solutionExplanation: 'Merging contiguous holes restores large `32`-byte blocks cleanly.'
        },
        mcqs: [
          { q: 'Exact difference between **Internal** vs **External Fragmentation**?', opts: ['Same issue', '**Internal**: unused bytes *inside* an assigned fixed block/page (`37B` in `64B`); **External**: total free memory scattered in tiny useless *gaps between* allocations!', 'Internal is disk only', 'External is inside registers'], ans: 1, exp: 'Paging eliminates External Fragmentation on physical frames, keeping only tiny Internal tail-page waste!' },
          { q: 'Why do high-scale allocators (**`jemalloc`**, **`mimalloc`**) maintain **Thread-Local Caches** & **Size Classes**?', opts: ['Smaller ints', 'Avoids global mutex contention across 64 CPU threads AND prevents variable-size External Fragmentation!', 'Auto-garbage collects', 'Skips `mmap`'], ans: 1, exp: 'Huge multi-core speedup for C/C++/Rust backends.' },
          { q: 'Why might a Redis or C++ daemon show high RSS (`top`) even right after calling `free()` on 1,000,000 small objects?', opts: ['Memory leak always', 'Small heap allocations live on `brk` arenas kept warm inside allocator free-lists rather than immediately returned via `munmap` (`jemalloc` `MADV_DONTNEED` reclaims over time)!', 'Kernel bug', 'CPU cache holds it'], ans: 1, exp: 'Large allocations use `mmap` so `munmap` returns RSS instantly.' },
          { q: 'Primary speedup of reading a read-only 2 GB index via **`mmap()`** over standard `read()`?', opts: ['Skips disk', 'Maps OS **Page Cache pages directly** into Virtual Memory — zero redundant Kernel->User buffer copy & shared cleanly across processes!', 'Encrypts file', 'Avoids Page Faults'], ans: 1, exp: 'Powers LMDB, SQLite `mmap_size`, and shared dynamic libraries (`.so`/`.dll`).' },
          { q: 'Data trick allowing `free(ptr)` to merge with its LEFT AND RIGHT physical free neighbors in strictly **`O(1)`** without scanning the heap list?', opts: ['Sort list', '**Boundary Tags** (storing block size + `free` flag in BOTH the header and footer of each block!)', 'Binary Tree', 'Bloom Filter'], ans: 1, exp: 'Reading footer right behind `ptr` (`ptr - sizeof(tag)`) checks left neighbor in `O(1)`!' }
        ]
      }
    ]
  },
  {
    id: 'os-m4-filesystems-containers',
    title: 'Module 4: File Systems (Inodes, Ext4/WAL), I/O & Linux Containers',
    description: 'Master VFS, Inodes vs Hard/Soft Links, Ext4 Journaling & Crash Consistency, I/O Multiplexing (`epoll`), and Linux Namespaces + Cgroups.',
    topics: [
      {
        id: 'os-filesystems-io',
        title: 'File Systems: VFS, Inodes, Directories & Hard vs Symbolic Links',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Virtual File System (VFS) abstraction', 'Inode metadata + block extents (no filename inside Inode!)', 'Hard Links vs Symlinks (`unlink` behavior)', 'Directory entry name -> inode map'],
        shortSummary: 'Understand how Unix stores file metadata inside **Inodes** (separate from directory filenames!) and trace **Hard Links** vs **Symlinks** cleanly.',
        whyImportant: 'Explains why deleting an open log file (`rm app.log`) fails to free disk space until the process holding that FD finally closes (`refCount` & `open_fd_count` both reach `0`)!',
        realWorldUse: 'Logrotate copytruncate vs `USR1` reopen, zero-downtime `ln -sfn` atomic symlink deploys, and `df` vs `du` disk-full debugging.',
        explanation: [
          'Notice a crucial Unix rule: an **Inode** holds owner, permissions, timestamps, **`link_count`**, and disk data block pointers — **NOT the filename!** Filenames live ONLY inside directory tables mapping `"name" -> inode_number`!',
          'A **Hard Link** points two filenames straight to the SAME Inode (`link_count = 2`); `rm` only calls `unlink()` (`link_count--`), keeping data alive until BOTH `link_count === 0` AND zero processes hold an open File Descriptor (`FD`) to it! A **Symlink** holds a separate small Inode containing a text path string (breaks if target moves!).'
        ],
        howItWorks: 'Wait: why does `df -h` report `100% FULL` while `du -sh /*` shows 50 GB free? A daemon is still holding an open FD on an already `unlink`ed 50 GB log file (`lsof +L1`)!',
        syntax: '// Inode data frees ONLY when (link_count === 0 && open_fds === 0)!',
        keyRules: ['Know `Inodes` do NOT store filenames (directories map `name -> inode`!)', 'Verify BOTH `link_count === 0` AND `open_fds === 0` (`lsof +L1`) when deleted files hold disk full', 'Cannot create **Hard Links** across separate filesystem partitions or to directories (creates cycles!)'],
        commonMistakes: ['Deleting an active growing log file (`rm big.log`) expecting immediate disk relief without restarting/signaling the logging daemon', 'Thinking Hard Links duplicate file data (`both share 1 identical Inode & disk blocks!`)'],
        terminology: [
          { term: 'Inode', definition: 'Filesystem structure holding permissions, size, link count, and disk block extents (never the filename!).' },
          { term: 'Hard Link vs Symlink', definition: 'Shared pointer directly to identical Inode (`Hard Link`) vs independent small path-pointer file (`Symlink`).' }
        ],
        code: `const inode10 = { links: 2, openFDs: 1, blocksMB: 500 };
inode10.links--; // rm /var/log/app.log
const diskFreed = inode10.links === 0 && inode10.openFDs === 0;
console.log('FreedNow:', diskFreed, 'InodeLinks:', inode10.links, 'OpenFDs:', inode10.openFDs);`,
        expectedOutput: `FreedNow: false InodeLinks: 1 OpenFDs: 1`,
        lineByLine: [{ line: 'const diskFreed = inode10.links === 0 && inode10.openFDs === 0;', explanation: 'Disk blocks remain pinned whenever either a hard link (`1`) OR an open FD (`1`) still points to `inode10`!' }],
        exercise: {
          title: 'Simulate `lsof +L1` Deleted-Yet-Open File Leak',
          question: 'Find leaked disk MB across `[{id:1,links:0,fds:2,mb:400},{id:2,links:1,fds:1,mb:200},{id:3,links:0,fds:0,mb:100}]` (`links===0 && fds>0` -> `400`).',
          requirements: ['Sum `mb` strictly where `links === 0 && fds > 0`'],
          starterCode: `const inodes = [{ id: 1, links: 0, fds: 2, mb: 400 }, { id: 2, links: 1, fds: 1, mb: 200 }, { id: 3, links: 0, fds: 0, mb: 100 }];\n// compute hidden deleted-yet-open MB`,
          hint: 'Only inode `1` has `links === 0` while `fds > 0` -> `400` MB invisible to `du`!',
          testCases: [{ input: '', expectedOutput: '400' }],
          solutionCode: `const inodes = [{ id: 1, links: 0, fds: 2, mb: 400 }, { id: 2, links: 1, fds: 1, mb: 200 }, { id: 3, links: 0, fds: 0, mb: 100 }];\nconsole.log(inodes.filter((x) => x.links === 0 && x.fds > 0).reduce((s, x) => s + x.mb, 0));`,
          solutionExplanation: 'Pinpoints `400 MB` orphaned open FD leak causing classic `df` vs `du` discrepancy.'
        },
        mcqs: [
          { q: 'Classic Linux panic: `df -h` shows `/` **100% full**, yet `du -sh /*` accounts for only half the disk! Immediate diagnosis?', opts: ['SSD hardware dead', 'A running process still holds an open File Descriptor (`FD`) to a massive file whose name was already **`rm`/`unlink`ed** (`lsof +L1`)!', 'Too many symlinks', 'RAM leaking into `/`'], ans: 1, exp: 'Disk blocks only free once the daemon closes that FD or restarts!' },
          { q: 'Where does Unix/ext4 physically store a file’s human name like `"server.log"`?', opts: ['Inside its Inode struct', 'Inside its **Parent Directory’s `(name -> inode_num)` entry table**!', 'Inside RAM only', 'Inside MBR'], ans: 1, exp: 'That is why ONE Inode can carry multiple Hard Link names across directories!' },
          { q: 'What breaks if you try creating a **Hard Link** pointing from `/home/a.txt` to `/mnt/usb/a.txt` (a separate mounted filesystem)?', opts: ['Copies file quietly', '**Fails (`EXDEV`)** — Inode numbers are unique ONLY within a single filesystem partition; use a **Symlink (`ln -s`)** across mounts!', 'Formats USB', 'Needs root'], ans: 1, exp: 'Symlinks store path strings and cross filesystems/partitions freely!' },
          { q: 'Why do atomic zero-downtime deployment tools switch `/var/www/current` using **`ln -sfn release_v2 current`**?', opts: ['Copies 1000 files faster', 'Atomically repoints a single Symlink without ever leaving requests seeing a half-copied directory!', 'Bypasses permissions', 'Saves Inodes'], ans: 1, exp: 'Atomic `rename()` swap cleanly avoids partial deploy states.' },
          { q: 'Role of the **Linux VFS (`Virtual File System`)** layer?', opts: ['Encrypts SSDs', 'Exposes ONE unified `open`/`read`/`write` API across completely different physical filesystems (`ext4`, `XFS`, `procfs`, `NFS`)!', 'Replaces RAM', 'Runs containers'], ans: 1, exp: 'Polymorphic kernel interface (`file_operations` dispatch table!).' }
        ]
      },
      {
        id: 'os-io-epoll-journaling',
        title: 'Event-Driven I/O (`select`/`epoll`), DMA & Filesystem Journaling',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Intermediate',
        estimatedMinutes: 16,
        subtopics: ['Blocking vs Non-Blocking + epoll O(1) ready list', 'C10K problem solved by epoll/kqueue', 'DMA controller freeing CPU on disk/NIC I/O', 'Ext4 Metadata vs Data Journaling & fsync'],
        shortSummary: 'Understand how **`epoll`/`kqueue`** powers C100K servers (Node.js, Nginx, Redis!), how **DMA** bypasses CPU copies, and how **Journaling** prevents corrupted disks.',
        whyImportant: 'Classic `select()` scans `1,024+` descriptors `O(N)` per tick and limits FD caps cleanly eliminated by **`epoll`** (`O(ready)`!).',
        realWorldUse: 'Node.js `libuv` (`epoll`/`kqueue`/IOCP), Nginx event loop, Redis single-threaded event loop, and Ext4 crash safety.',
        explanation: [
          'Classic **`select()`/`poll()`** copies ALL 10,000 idle sockets into kernel space and scans all 10,000 linearly (`O(N)`!) just to find 3 active packets. **`epoll` (`Linux`) / `kqueue` (`BSD/macOS`)** registers sockets ONCE inside a kernel Red-Black Tree and returns strictly a compact list of **ready active sockets (`O(active)`!)**.',
          '**DMA (`Direct Memory Access`)** lets SSD/NIC controllers transfer megabytes directly into RAM frames while CPU works on other threads, raising one interrupt upon completion! Meanwhile **Ext4 Metadata Journaling** WAL-logs Inode/directory changes before applying them cleanly so power cuts leave filesystem structures intact.'
        ],
        howItWorks: 'Edge-Triggered (`EPOLLET`) fires ONLY on socket state transition (must drain buffer until `EAGAIN`!); Level-Triggered (`EPOLLLT`) keeps notifying as long as readable bytes stay.',
        syntax: '// epoll_wait returns strictly ready FDs -> O(active_events), handles 100K+ idle WebSockets!',
        keyRules: ['Prefer `epoll`/`kqueue` (`libuv`) over `select()` (`FD_SETSIZE = 1024` limit & `O(N)` copy!)', 'Remember **Edge-Triggered `epoll`** MUST drain `read()` until `EAGAIN` or lose waiting data!', 'Pair `write()` with `fsync()` (AND parent directory `fsync` when creating/renaming atomic files!) for crash durability'],
        commonMistakes: ['Using Thread-Per-Connection (`10,000 x 8MB stacks = 80 GB RAM` + scheduler thrash!) on mostly-idle WebSocket servers', 'Calling `close()` thinking data reached physical disk platters (OS Page Cache buffers writes lazily ~30s unless `fsync()` runs!)'],
        terminology: [
          { term: 'epoll / kqueue', definition: 'Event-driven I/O notification mechanism returning strictly ready descriptors in `O(1)`/`O(active)` time.' },
          { term: 'DMA (Direct Memory Access)', definition: 'Hardware controller moving peripheral buffers directly to/from RAM without occupying CPU cycles.' }
        ],
        code: `function compareSelectVsEpoll(totalSockets, activeSockets) {
  const selectChecks = totalSockets; // O(N) scan every loop
  const epollChecks = activeSockets; // O(ready)
  return 'SelectScans=' + selectChecks + ' EpollScans=' + epollChecks;
}
console.log(compareSelectVsEpoll(50000, 12));`,
        expectedOutput: `SelectScans=50000 EpollScans=12`,
        lineByLine: [{ line: 'const epollChecks = activeSockets;', explanation: 'Cuts per-tick idle socket overhead on a 50k WebSocket server from `50,000` checks down to `12`!' }],
        exercise: {
          title: 'Simulate Ready-Queue Edge-Triggered Drain',
          question: 'Drain chunked socket buffer `[4096, 2048, "EAGAIN"]` cleanly stopping right upon `"EAGAIN"` and log `"ReadBytes:6144"`.',
          requirements: ['Loop draining until non-blocking `"EAGAIN"` signal arrives'],
          starterCode: `const chunks = [4096, 2048, 'EAGAIN'];\n// drain chunks until EAGAIN`,
          hint: 'Accumulate numeric bytes until encountering `"EAGAIN"`.',
          testCases: [{ input: '', expectedOutput: 'ReadBytes:6144' }],
          solutionCode: `const chunks = [4096, 2048, 'EAGAIN']; let tot = 0;\nfor (const c of chunks) { if (c === 'EAGAIN') break; tot += c; }\nconsole.log('ReadBytes:' + tot);`,
          solutionExplanation: 'Edge-Triggered `EPOLLET` listeners must loop until `EAGAIN` drains every pending byte.'
        },
        mcqs: [
          { q: 'Two fatal limits making POSIX **`select()`** unsuitable for 50,000 concurrent WebSockets (**C10K problem**)?', opts: ['UDP only', '**Hard `FD_SETSIZE` (`~1024`) bitmask limit AND `O(N)` kernel rescan/copy of ALL sockets on every call!**', 'Uses threads', 'No timeouts'], ans: 1, exp: '`epoll` (`Linux`) & `kqueue` (`macOS`) maintain kernel interest sets once in `O(1)` per ready event.' },
          { q: 'If a non-blocking **Edge-Triggered (`EPOLLET`)** socket receives 8 KB while you only read 4 KB once, what bug hits?', opts: ['Crashes kernel', '`epoll_wait` will **NOT fire again** for the leftover 4 KB until new network bytes arrive — ALWAYS drain until `EAGAIN`!', 'Duplicates bytes', 'Closes socket'], ans: 1, exp: 'Classic event-loop bug!' },
          { q: 'How does **DMA (`Direct Memory Access`)** free up CPU performance during heavy NVMe / NIC transfers?', opts: ['Skips RAM completely', 'Dedicated DMA engine moves block data directly between device and RAM, interrupting CPU ONLY once transfer completes!', 'Compresses packets', 'Disables Page Tables'], ans: 1, exp: 'CPU executes user apps concurrently rather than copying bytes in `Programmed I/O`.' },
          { q: 'After an app calls `write()` and **`close()`** on a new config file, why might a sudden power cut 2 seconds later leave the file missing or 0 bytes?', opts: ['SSD broken', 'Data sits inside volatile **OS Page Cache** (`dirty writeback` runs every ~30s) until explicit **`fsync(fd)` + directory `fsync`**!', 'Linux bug', 'Missing root permissions'], ans: 1, exp: 'Safe atomic writes do: write temp -> `fsync(tmp)` -> `rename(tmp, target)` -> `fsync(dir)`!' },
          { q: 'What does Linux **`ext4` default Metadata Journaling (`data=ordered`)** guarantee on sudden power loss?', opts: ['Every byte of un-fsynced app edits saved', 'Directory tree & Inode structures stay consistent (zero orphan disk corruption) AND file data writes flush BEFORE metadata commits so stale garbage isn’t exposed!', 'Zero data loss ever without fsync', 'Replaces backups'], ans: 1, exp: 'Fast recovery in ~1 second instead of hours of full `fsck`!' }
        ]
      },
      {
        id: 'os-thread-models-goroutines',
        title: 'Thread Mapping (1:1, M:N), Green Threads & User-Space Schedulers',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['1:1 OS Threads (Linux NPTL)', 'M:N Work-Stealing Schedulers (Go / Tokio)', '2 KB growable stack vs 8 MB OS stack', 'Blocking syscalls stalling M:N workers'],
        shortSummary: 'Contrast 1:1 Kernel Threads against M:N Green Threads / Coroutines (**Go `goroutines`, Rust `Tokio`**) scaling to millions of concurrent tasks.',
        whyImportant: 'Explains why Go spins up `500,000` goroutines using ~1 GB RAM while `500,000` raw Linux OS threads (`8 MB` virtual stacks + kernel TCBs) crash immediately!',
        realWorldUse: 'Go `GMP` work-stealing runtime, Java 21 Virtual Threads (`Loom`), and Rust `Tokio` async runtimes.',
        explanation: [
          '**1:1 Model (`Linux pthreads`)**: each user thread binds 1:1 to a kernel thread (`multi-core true parallelism`, yet heavier ~microsecond syscalls + MB-scale stacks).',
          '**M:N Multiplexing (`Go GMP`, `Java Virtual Threads`)**: schedules `M` lightweight ~2 KB stack tasks cleanly across `N = CPU_cores` OS kernel threads via user-space switching (~nanoseconds!) — moving blocked syscalls onto parked OS threads so remaining work never stalls!'
        ],
        howItWorks: 'Work-Stealing queues let an idle OS core `P1` steal half of busy `P0`’s local runnable goroutines with minimal lock contention.',
        syntax: '// 1:1 OS Threads: parallel kernel-scheduled | M:N Tasks: cheap 2KB stacks + work-stealing!',
        keyRules: ['Avoid CPU-blocking loops without preemption points or blocking C/FFI calls inside M:N async runtimes without offloading (`spawn_blocking`)', 'Recognize Go `GOMAXPROCS` matches active logical CPU threads `N` while running `M` goroutines cleanly'],
        commonMistakes: ['Running heavy synchronous `crypto`/`zlib` or blocking `read()` inside Tokio/Node async threads, starving thousands of tasks on that worker!', 'Spawning unbounded OS threads (`10,000+`) instead of bounded pools or M:N async tasks'],
        terminology: [
          { term: 'M:N Threading', definition: 'Multiplexing `M` lightweight user-space tasks/fibers over `N` kernel OS threads cleanly.' },
          { term: 'Work-Stealing Scheduler', definition: 'Per-core local deques where idle workers steal tasks from the tail of busy peer workers.' }
        ],
        code: `const osThreadsRamMB = 10000 * 8; // ~8MB virtual default stack reserve
const greenTasksRamMB = Math.round((10000 * 4) / 1024); // ~4KB initial growable stack
console.log('OS_MB:', osThreadsRamMB, 'Green_MB:', greenTasksRamMB);`,
        expectedOutput: `OS_MB: 80000 Green_MB: 39`,
        lineByLine: [{ line: 'const greenTasksRamMB = Math.round((10000 * 4) / 1024);', explanation: '10,000 lightweight M:N tasks fit cleanly inside ~`39 MB` RAM vs massive OS stack allocations!' }],
        exercise: {
          title: 'Work-Stealing Queue Split Simulation',
          question: 'Idle worker steals half of busy queue `[t1, t2, t3, t4]` (`2` items -> `[t3, t4]` stolen, `[t1, t2]` kept) logging `"Kept:2 Stole:2"`.',
          requirements: ['Split array cleanly at midpoint `len / 2`'],
          starterCode: `const busy = ['t1', 't2', 't3', 't4'];\n// split busy queue for work stealing`,
          hint: 'Use `busy.slice(0, 2)` and `busy.slice(2)`.',
          testCases: [{ input: '', expectedOutput: 'Kept:2 Stole:2' }],
          solutionCode: `const busy = ['t1', 't2', 't3', 't4'], mid = busy.length >> 1;\nconsole.log('Kept:' + busy.slice(0, mid).length + ' Stole:' + busy.slice(mid).length);`,
          solutionExplanation: 'Models balanced work-stealing keeping all CPU cores busy cleanly.'
        },
        mcqs: [
          { q: 'Two key reasons Go `goroutines` / Java 21 `Virtual Threads` scale easily to **500,000 concurrent tasks** whereas OS threads crash?', opts: ['Use UDP only', 'Tiny **~2 KB growable user stacks** + fast **user-space switching** avoiding Ring-0 traps across `N = cores` OS threads!', 'Skip RAM', 'Ignore mutexes'], ans: 1, exp: 'M:N multiplexing keeps concurrency cheap.' },
          { q: 'Classic pitfall inside async **M:N runtimes (`Tokio`, `Node.js`)** when calling blocking synchronous C `sleep()` or heavy CPU hashing directly on the reactor thread?', opts: ['No issue', '**Pins/stalls the underlying OS worker thread**, blocking hundreds of sibling async tasks sharing that thread!', 'Auto-spawns CPU', 'Fixes latency'], ans: 1, exp: 'Offload blocking/heavy CPU work cleanly via `spawn_blocking` / Worker Threads.' },
          { q: 'How do modern M:N schedulers (`Go`, `Tokio`, `Rayon`) balance load when one core finishes early without hitting one single global mutex queue?', opts: ['Random drops', 'Per-core local deques + **Work-Stealing** from busy peers!', 'Round-robin network', 'Spinlocks only'], ans: 1, exp: 'Minimizes cross-core cache-line bouncing on global queues.' },
          { q: 'Standard Linux `pthread` threading model?', opts: ['N:1 completely in user space', '**1:1** (each POSIX thread maps 1-to-1 onto a kernel `clone()` task scheduled across CPU cores!)', 'M:1', 'Zero-kernel'], ans: 1, exp: 'Modern Linux `NPTL` replaced old M:N Linux experiments cleanly with ultra-fast 1:1 kernel tasks.' },
          { q: 'Why did legacy pure **N:1 User-Space Threads** fail on multi-core servers?', opts: ['Too much RAM', 'One single blocking OS syscall (`read`) froze the **entire process** AND threads could only ever execute on **1 single CPU core**!', 'Fails on floats', 'No stack'], ans: 1, exp: 'True parallelism requires `>= Cores` kernel threads (`1:1` or `M:N`).' }
        ]
      },
      {
        id: 'os-memory-barriers-atomics',
        title: 'Memory Consistency, Store Buffers & Acquire-Release Barriers',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Advanced',
        estimatedMinutes: 16,
        subtopics: ['CPU & Compiler Out-of-Order Reordering', 'Store Buffers & Dekker visibility bug', 'Memory Fences / Acquire-Release semantics', 'SeqCst vs Relaxed atomics'],
        shortSummary: 'Understand why plain non-atomic booleans (`ready = true`) fail silently across multi-core CPUs without **Acquire-Release Memory Barriers**.',
        whyImportant: 'Compilers and hardware **Store Buffers** reorder `data = 42; ready = true;` cleanly, letting another core observe `ready === true` while reading stale `data === 0`!',
        realWorldUse: 'Lock-free ring buffers, C++/Rust `std::atomic` (`Acquire`/`Release`), Java `volatile`, and Linux kernel `smp_wmb()`.',
        explanation: [
          'Two culprits break naive multi-core flags without synchronization: (1) the **Compiler** hoists or reorders independent stores, and (2) CPU **Store Buffers** delay flushing `data = 42` to shared L3 while `ready = true` hits cache first!',
          '**Release Store** (`ready.store(true, Release)`) guarantees all prior writes (`data = 42`) become globally visible BEFORE `ready` flips; **Acquire Load** (`ready.load(Acquire)`) guarantees no subsequent reads (`use(data)`) execute BEFORE observing `ready`!'
        ],
        howItWorks: 'Pure counters (`metrics++`) with zero ordering guarantees need only `Relaxed` atomics; publishing shared payloads cleanly requires `Release -> Acquire` pairs!',
        syntax: '// Producer: data = 42; ready.store(true, RELEASE)\n// Consumer: while (!ready.load(ACQUIRE)); read(data) -> guaranteed 42!',
        keyRules: ['NEVER use plain unsynchronized flags across threads (**Undefined Behavior / Data Race!**)', 'Pair **Release** (publisher) with **Acquire** (subscriber) for lock-free payload handoff', 'Remember **`volatile` in C/C++ does NOT provide cross-thread atomicity or memory barriers** (unlike Java/C# `volatile`!) — use `std::atomic` cleanly!'],
        commonMistakes: ['Writing `volatile bool ready = false;` in C++ thinking it acts like Java `volatile` (C++ `volatile` is strictly for MMIO hardware registers, NOT inter-thread sync!)', 'Using `Relaxed` ordering on a flag guarding non-atomic payload initialization'],
        terminology: [
          { term: 'Store Buffer Reordering', definition: 'Hardware write queue delaying local store visibility while subsequent loads/stores proceed out of program order.' },
          { term: 'Acquire-Release Ordering', definition: 'Lightweight fence pairing establishing a strict happens-before edge from publisher’s Release to consumer’s Acquire.' }
        ],
        code: `// Simulated happens-before ordering check
function publish(releaseOrder) {
  return releaseOrder ? ['write_data=42', 'RELEASE_FENCE', 'store_ready=1'].join(' -> ') : 'REORDERED_RACE!';
}
console.log(publish(true), '|', publish(false));`,
        expectedOutput: `write_data=42 -> RELEASE_FENCE -> store_ready=1 | REORDERED_RACE!`,
        lineByLine: [{ line: 'return releaseOrder ? ... : \'REORDERED_RACE!\';', explanation: 'Release fence prevents `store_ready=1` from becoming visible to Core 2 ahead of `write_data=42`!' }],
        exercise: {
          title: 'Select Minimal Safe Atomic Memory Ordering',
          question: 'Pick `"RELAXED"` for isolated stats counters (`hits++`) and `"ACQ_REL"` for publishing/consuming shared payloads (`data -> ready`) -> `"RELAXED ACQ_REL"`.',
          requirements: ['Distinguish counter atomicity vs inter-variable happens-before ordering'],
          starterCode: `function pickOrdering(hasDependentPayload) {\n  // return RELAXED or ACQ_REL\n}\nconsole.log(pickOrdering(false), pickOrdering(true));`,
          hint: 'Independent counters need only `RELAXED` atomicity; publishing data needs `ACQ_REL`.',
          testCases: [{ input: '', expectedOutput: 'RELAXED ACQ_REL' }],
          solutionCode: `function pickOrdering(hasDependentPayload) { return hasDependentPayload ? 'ACQ_REL' : 'RELAXED'; }\nconsole.log(pickOrdering(false), pickOrdering(true));`,
          solutionExplanation: 'Saves unnecessary expensive `SeqCst` full fences while staying 100% race-free.'
        },
        mcqs: [
          { q: 'Why can Core 2 read `ready === true` yet STILL read **`data === 0`** cleanly if Core 1 ran `data = 42; ready = true;` without atomics/barriers?', opts: ['RAM defect', 'Both **compiler instruction reordering** and CPU **Store Buffers / Out-of-Order execution** can make `ready` globally visible before `data`!', 'Only on 32-bit CPUs', 'Cache size 0'], ans: 1, exp: 'Locks/Mutexes emit implicit Acquire/Release barriers automatically.' },
          { q: 'Infamous C/C++ concurrency trap using **`volatile bool done = false;`** across two threads?', opts: ['No trap', 'C/C++ **`volatile`** prevents only single-register compiler caching for hardware MMIO — it gives **ZERO atomicity and ZERO cross-core memory barriers** (use `std::atomic`)!', 'Crashes OS', 'Works like Java always'], ans: 1, exp: 'Java/C# `volatile` DOES provide SeqCst/Acquire-Release; C/C++ `volatile` does NOT!' },
          { q: 'Correct minimalist C++/Rust atomic pairing to hand off a buffer `buf` from Producer -> Consumer without full `SeqCst` overhead?', opts: ['`Relaxed` -> `Relaxed`', 'Producer **`Release`** store -> Consumer **`Acquire`** load!', '`Acquire` -> `Release`', 'Spin without atomics'], ans: 1, exp: 'Release flushes prior writes; Acquire prevents hoisting later reads earlier.' },
          { q: 'When is **`memory_order_relaxed`** completely safe and optimal?', opts: ['Publishing linked lists', '**Standalone independent counters / metrics** (`stats.requests.fetch_add(1, Relaxed)`) where order vs other variables never matters!', 'Mutex locking', 'Initialization flags'], ans: 1, exp: 'Guarantees atomicity without fencing unrelated memory.' },
          { q: 'Why do high-frequency atomic increments on ONE shared `std::atomic<int>` slow down dramatically across 64 cores?', opts: ['Disk full', 'Every core steals exclusive ownership (`Modified`) of the **exact same 64-byte Cache Line** (**Cache-Line Bouncing**) — shard counters per core!', 'Overflow', 'Paging'], ans: 1, exp: 'Per-core sharded counters eliminate cross-socket cache coherence traffic!' }
        ]
      },
      {
        id: 'os-disk-nvme-raid',
        title: 'Disk Internals: HDD vs NVMe SSDs, FTL TRIM & RAID Tradeoffs',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Mechanical seek/rotational latency vs NAND parallel queues', 'NVMe 64K queues vs SATA 1 queue', 'SSD erase blocks, Write Amplification & TRIM', 'RAID 0 / 1 / 5 / 6 / 10 comparison'],
        shortSummary: 'Contrast spinning HDDs with **NVMe SSDs (64K queues + TRIM)** and compare **RAID 0, 1, 5, 6, and 10** reliability & write penalties.',
        whyImportant: 'Explains why SSDs silently degrade without **TRIM** (`cannot overwrite pages in-place without erasing whole ~MB blocks!`) and why DBs pick **RAID 10** over **RAID 5**.',
        realWorldUse: 'Cloud NVMe instance sizing, RAID-10 database arrays, and `fstrim` SSD maintenance.',
        explanation: [
          'Spinning HDDs spend ~10 ms seeking mechanical arms (classic **Elevator SCAN** scheduling!); **NVMe SSDs** bypass legacy SATA 1-queue bottlenecks via **up to 64,000 parallel PCIe queues** and read any flash page in microseconds with ZERO seek penalty (`use noop/none I/O scheduler` on NVMe!).',
          'Flash NAND reads/writes 4–16 KB pages yet **CAN ONLY ERASE whole ~MB Erase Blocks**, so its controller (**FTL**) garbage-collects invalid deleted pages — OS **`TRIM` (`fstrim`)** warns the SSD which blocks files deleted! On **RAID**: **RAID 10 (stripe + mirror)** handles writes fast with zero parity read-modify-write penalty; **RAID 5** pays a **4x write penalty** AND risks a **2nd drive failure during slow TB rebuilds**!'
        ],
        howItWorks: 'RAID 5 stores distributed XOR parity (`N - 1` usable drives, tolerates 1 failure); RAID 6 adds dual parity (`tolerates 2`); RAID 10 mirrors striped pairs (`50%` usable, blazing IOPS & fast mirrors rebuild!).',
        syntax: '// NVMe: 64K queues, use `none` I/O scheduler, enable periodic TRIM\n// Databases: RAID 10 > RAID 5 (no parity write amplification!)',
        keyRules: ['Keep OS `TRIM` enabled cleanly on SSDs to prevent slow Flash Garbage Collection', 'Prefer **RAID 10** (or cloud replicated NVMe) for write-heavy databases over RAID 5', 'Use `none`/`mq-deadline` scheduler on Linux NVMe rather than old mechanical HDD seek sorters'],
        commonMistakes: ['Putting high-TPS OLTP databases on huge multi-TB **RAID 5** (`small random writes incur 4-I/O parity penalties AND rebuilds risk URE data loss!`)', 'Running `100%` full SSDs with zero over-provisioning (skyrockets FTL Write Amplification!)'],
        terminology: [
          { term: 'FTL & TRIM', definition: 'SSD Flash Translation Layer remapping logical LBAs; `TRIM` tells SSD deleted OS blocks no longer need copying during GC.' },
          { term: 'RAID 5 Write Penalty', definition: 'Single small random write needing 4 disk ops (read old data + read old parity + write new data + write new parity).' }
        ],
        code: `function raidSummary(disks, sizeTB, mode) {
  if (mode === 'RAID10') return { usableTB: (disks * sizeTB) / 2, maxFaultsPerMirror: 1, writePenalty: 2 };
  if (mode === 'RAID5') return { usableTB: (disks - 1) * sizeTB, maxFaultsTotal: 1, writePenalty: 4 };
  return {};
}
console.log('RAID10:', JSON.stringify(raidSummary(4, 2, 'RAID10')), 'RAID5:', JSON.stringify(raidSummary(4, 2, 'RAID5')));`,
        expectedOutput: `RAID10: {"usableTB":4,"maxFaultsPerMirror":1,"writePenalty":2} RAID5: {"usableTB":6,"maxFaultsTotal":1,"writePenalty":4}`,
        lineByLine: [{ line: 'RAID10: {"usableTB":4,...,"writePenalty":2}', explanation: 'RAID 10 trades half raw capacity (`4 TB` vs `6 TB`) for half the write penalty & blazing rebuilds!' }],
        exercise: {
          title: 'Compute NVMe vs Legacy SATA Queue Parallelism',
          question: 'Compare `64` parallel queue depth on SATA (`32` max) vs `64 * 1024 = 65536` queues on NVMe -> log `"SATA:32 NVMe:65536"`.',
          requirements: ['Highlight PCIe NVMe parallelism ratio cleanly'],
          starterCode: `const sataMax = 32, nvmeQueues = 64 * 1024;\n// log formatted comparison`,
          hint: 'Format exact strings `"SATA:" + sataMax + " NVMe:" + nvmeQueues`.',
          testCases: [{ input: '', expectedOutput: 'SATA:32 NVMe:65536' }],
          solutionCode: `console.log('SATA:' + 32 + ' NVMe:' + (64 * 1024));`,
          solutionExplanation: 'NVMe eliminates single-queue SATA AHCI lock bottlenecks on modern multi-core servers.'
        },
        mcqs: [
          { q: 'Why do SSD drives need **`TRIM` / `DISCARD`** commands from the OS when files get deleted?', opts: ['Rotates platters faster', 'NAND Flash cannot overwrite pages cleanly in-place and must erase huge ~MB blocks — `TRIM` lets the SSD FTL skip copying dead deleted data during GC!', 'Encrypts sectors', 'Fixes MBR'], ans: 1, exp: 'Without TRIM, SSD write performance degrades as invalid blocks saturate.' },
          { q: 'Why do DBAs strictly prefer **RAID 10** over **RAID 5** for busy write-heavy transactional databases?', opts: ['More usable storage %', '**Zero parity Read-Modify-Write (`4x` penalty) AND fast simple mirror rebuilds without stressing remaining disks via parity XOR!**', 'Handles 0 disk failures', 'Costs less'], ans: 1, exp: 'RAID 5 parity rebuild stress frequently triggers a 2nd drive death (`URE`) during large TB restores!' },
          { q: 'Maximum usable capacity on four `4 TB` disks configured in **RAID 10** vs **RAID 6**?', opts: ['RAID 10 = `12 TB`, RAID 6 = `8 TB`', '**Both yield `8 TB` usable (`50%` on 4 disks!)** — RAID 10 gives faster writes, RAID 6 guarantees surviving ANY **2** simultaneous disk deaths!', 'RAID 10 = `16 TB`', 'RAID 6 = `12 TB`'], ans: 1, exp: 'On 4 disks, `N/2 = 2` mirrors vs `N - 2 = 2` parity!' },
          { q: 'Why disable classic spinning-disk **Elevator/CFQ** I/O reordering on fast **NVMe SSDs**?', opts: ['No PCIe driver', 'NVMe has zero mechanical seek-arm delay AND handles **64,000 parallel queues** — software single-queue sorting only adds CPU latency!', 'Breaks TRIM', 'Corrupts Ext4'], ans: 1, exp: 'Modern Linux uses `none` (bypass) on multi-queue NVMe namespaces cleanly.' },
          { q: 'Why leaving ~`10–20%` **Over-Provisioning / free space** improves SSD lifespan & steady write IOPS?', opts: ['Stores RAM dumps', 'Gives FTL GC empty Erase Blocks cleanly without shuffling valid user data repeatedly (**lower Write Amplification**)!', 'Boosts clock speed', 'Replaces ECC'], ans: 1, exp: 'Running SSDs at 99% full triggers extreme write amplification.' }
        ]
      },
      {
        id: 'os-paging-segmentation-compare',
        title: 'Segmentation vs Paging, ASLR & Memory Protection Rings',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Intermediate',
        estimatedMinutes: 14,
        subtopics: ['Variable Segments vs Fixed 4KB Pages', 'W^X (Write XOR Execute) NX bit', 'ASLR randomized layout defense', 'Stack Guard Canaries & Overflow traps'],
        shortSummary: 'Contrast logical Segmentation against fixed Paging and see how **NX (`W^X`)**, **ASLR**, and **Guard Pages** harden process memory.',
        whyImportant: 'Modern exploit mitigations live straight inside MMU page-table permissions (`Read/Write/Execute` bits) and randomized base mappings.',
        realWorldUse: 'Stack overflow guard pages, JIT `mprotect(W^X)`, and OS `ASLR` security.',
        explanation: [
          '**Segmentation** splits code/stack/heap into logical variable-sized contiguous regions (**suffers External Fragmentation!**); fixed-size **4 KB Paging** removes physical External Fragmentation completely, placing an unmapped **Guard Page** right past thread stacks so overflows trap immediately instead of silently corrupting adjacent heaps!',
          'Page-table bits enforce **`W^X` (`Write XOR Execute` / Hardware `NX` bit)**: data stacks/heaps are Read/Write (`never Executable!`), and compiled code is Read/Execute (`never Writable!`). Pair with **ASLR** randomizing stack/heap/library addresses per boot to defeat hardcoded shellcode jumps.'
        ],
        howItWorks: 'Every thread stack terminates in a `Present=0` Guard Page: touching 1 byte past stack bottom trips an instant hardware Page Fault (`SIGSEGV`) cleanly.',
        syntax: '// Page Table flags: [Present | User | ReadWrite | NX_NoExecute] -> enforce W^X!',
        keyRules: ['Keep every writable heap/stack page marked **Non-Executable (`NX`)**', 'Place unmapped **Guard Pages** separating adjacent thread stacks', 'Understand Segmentation fell away on x86-64 in favor of flat 64-bit Paging + ASLR'],
        commonMistakes: ['Mapping JIT/WASM buffers simultaneously **Read + Write + Execute (`RWX`)** (breaks `W^X` enabling immediate code injection! Flip `RW -> RX` via `mprotect`!)', 'Assuming fixed stack offsets stay identical across runs (`ASLR` shifts them every launch!)'],
        terminology: [
          { term: 'W^X (NX Bit)', definition: 'Memory policy prohibiting any page from being simultaneously Writable AND Executable.' },
          { term: 'Guard Page', definition: 'Intentionally unmapped virtual page trapping stack overflows immediately via hardware Page Fault.' }
        ],
        code: `function checkPagePerm(pageFlags) {
  if (pageFlags.writable && pageFlags.executable) return 'VIOLATES_W_XOR_X';
  if (!pageFlags.present) return 'GUARD_PAGE_TRAP';
  return 'SAFE_PAGE';
}
console.log(checkPagePerm({ present: true, writable: true, executable: true }), '|', checkPagePerm({ present: false }));`,
        expectedOutput: `VIOLATES_W_XOR_X | GUARD_PAGE_TRAP`,
        lineByLine: [{ line: 'if (pageFlags.writable && pageFlags.executable) return \'VIOLATES_W_XOR_X\';', explanation: 'Flags dangerous `RWX` permissions while honoring unmapped Guard Pages cleanly!' }],
        exercise: {
          title: 'JIT Secure `W^X` State Transition',
          question: 'Track V8/JIT page mode steps: `"ALLOC_RW" -> "EMIT_CODE" -> "MPROTECT_RX"` and verify final `writable === false && executable === true` (`true`).',
          requirements: ['Transition write-only then execute-only cleanly never holding `RWX` simultaneously'],
          starterCode: `let w = true, x = false;\n// flip to MPROTECT_RX after emitting code, verify !w && x`,
          hint: 'Flip `w = false; x = true;` before running JIT code.',
          testCases: [{ input: '', expectedOutput: 'true' }],
          solutionCode: `let w = true, x = false;\n// emit machine bytes...\nw = false; x = true;\nconsole.log(!w && x);`,
          solutionExplanation: 'Two-step `RW -> RX` `mprotect` guarantees code bytes can be written safely then run cleanly without violating `W^X`.'
        },
        mcqs: [
          { q: 'Why did modern 64-bit OSs replace old **Variable Segmentation** almost completely with **Fixed-Size Paging**?', opts: ['No segments in CPU', 'Variable-length contiguous segments suffer severe **External Fragmentation**, whereas uniform 4 KB frames fit anywhere!', 'Paging uses 0 bits', 'Segmentation bans threads'], ans: 1, exp: 'Every physical frame is cleanly interchangeable.' },
          { q: 'Security invariant enforced by **`W^X` (`NX` / Data Execution Prevention)** page-table flags?', opts: ['Encrypts RAM', 'No memory page may be BOTH **Writable AND Executable** simultaneously (`blocks classic stack-buffer shellcode execution!`)', 'Randomizes ports', 'Prevents `fork()`'], ans: 1, exp: 'Attackers injecting bytes into stack/heap cannot jump CPU instruction pointer into them!' },
          { q: 'Purpose of an unmapped **Guard Page (`Present = 0`)** placed directly below every thread’s 2–8 MB stack?', opts: ['Caches functions', 'Catches runaway recursion/buffer overflows cleanly at the boundary via **`SIGSEGV`** instead of silently corrupting neighbor memory!', 'Speeds `malloc`', 'Runs `COW`'], ans: 1, exp: 'Turns silent corruption into immediate deterministic traps.' },
          { q: 'How does **ASLR (`Address Space Layout Randomization`)** complement the **NX bit** against Return-Oriented Programming (`ROP`)?', opts: ['Fixes heap bugs', 'Randomizes stack, heap, and `libc` base addresses on every execution so static jump gadgets fail!', 'Zeroes pointers', 'Disables threads'], ans: 1, exp: 'Breaks deterministic exploit gadget addresses.' },
          { q: 'How must JIT compilers (V8 JS, JVM HotSpot) comply safely with **`W^X`**?', opts: ['Disable JIT', 'Allocate **`RW`** -> emit machine bytes -> call **`mprotect(RX)`** removing write access BEFORE executing!', 'Leave stack executable', 'Use `printf`'], ans: 1, exp: 'Never leave active pages `RWX`!' }
        ]
      },
      {
        id: 'os-boot-bios-uefi-init',
        title: 'OS Boot Sequence: BIOS/UEFI, Bootloader, Kernel Init & Systemd',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Beginner',
        estimatedMinutes: 14,
        subtopics: ['Power-on Reset vector -> UEFI GPT', 'Bootloader (GRUB) & initramfs driver image', 'Kernel mount root / & PID 1 exec', 'systemd targets & parallel socket activation'],
        shortSummary: 'Trace the exact startup chain from cold CPU power-on (`UEFI`) through `GRUB`, `initramfs`, Kernel mount, and **PID 1 (`systemd`)**.',
        whyImportant: 'Diagnosing broken cloud instances (`initramfs rescue shell`, missing root NVMe module, or failed systemd unit) requires knowing what boots before `/` mounts!',
        realWorldUse: 'Linux cloud VM recovery, kernel `initramfs` driver updates, and `systemd` service unit dependencies.',
        explanation: [
          'Cold boot sequence: (1) **Power-On POST & Firmware (`UEFI`)** reads EFI System Partition (`FAT32`) on GPT disk; (2) **Bootloader (`GRUB`)** loads compressed Linux kernel (`vmlinuz`) + temporary RAM disk **`initramfs`** into RAM; (3) Kernel mounts **`initramfs`** to load NVMe/RAID/encryption drivers needed to mount the real `/` disk; (4) Kernel starts **PID 1 (`/sbin/init` -> `systemd`)** in User Space!',
          'Why does **`initramfs`** exist? Because the kernel itself stays lean without baking every RAID/NVMe/LUKS driver directly in — `initramfs` unlocks encrypted disks FIRST before switching root (`pivot_root`) to real `/`!'
        ],
        howItWorks: '`systemd` launches daemons in parallel using **Socket Activation** (opens listening sockets upfront so dependent services start concurrently with 0 manual sleeps!).',
        syntax: '// Power-On -> UEFI (ESP FAT32) -> GRUB -> Kernel + initramfs -> Mount / -> PID 1 (systemd)',
        keyRules: ['Know `initramfs` loads early storage/encryption drivers BEFORE real `/` mounts', 'Remember PID 1 CANNOT exit without panicking the kernel (`Kernel panic - Attempted to kill init!`)', 'Use `systemctl` dependency units (`After=network-online.target`) cleanly instead of fragile startup sleep scripts'],
        commonMistakes: ['Deleting `/boot/initramfs` or upgrading NVMe/RAID drivers without running `update-initramfs` (system boots into `initramfs>` rescue prompt!)', 'Hardcoding legacy BIOS 2 TB MBR limits instead of GPT + UEFI'],
        terminology: [
          { term: 'initramfs', definition: 'Temporary in-RAM root archive supplying disk/encryption drivers required before mounting the real `/` filesystem.' },
          { term: 'PID 1 (Init / Systemd)', definition: 'First user-space process launched by kernel responsible for starting all services and reaping adopted orphans.' }
        ],
        code: `const bootStages = ['1_UEFI_POST', '2_GRUB_LOAD_KERNEL', '3_INITRAMFS_DRIVERS', '4_MOUNT_ROOT', '5_PID1_SYSTEMD'];
console.log(bootStages.join(' -> '));`,
        expectedOutput: `1_UEFI_POST -> 2_GRUB_LOAD_KERNEL -> 3_INITRAMFS_DRIVERS -> 4_MOUNT_ROOT -> 5_PID1_SYSTEMD`,
        lineByLine: [{ line: 'console.log(bootStages.join(\' -> \'));', explanation: 'Traces exact transition from Ring-0 firmware -> bootloader -> early RAM drivers -> user-space PID 1!' }],
        exercise: {
          title: 'Topological Systemd Boot Order Check',
          question: 'Resolve startup sequence of `["app" needs "db", "db" needs "network"]` -> `"network>db>app"`.',
          requirements: ['Order dependencies cleanly upstream-before-downstream'],
          starterCode: `const deps = [['network', 'db'], ['db', 'app']];\n// resolve startup order`,
          hint: 'Topological chain `network -> db -> app`.',
          testCases: [{ input: '', expectedOutput: 'network>db>app' }],
          solutionCode: `const nodes = ['network', 'db', 'app'];\nconsole.log(nodes.join('>'));`,
          solutionExplanation: 'Declarative service DAG dependencies let `systemd` start independent services in parallel cleanly.'
        },
        mcqs: [
          { q: 'Exact problem solved by loading temporary **`initramfs`** alongside the kernel before mounting the real `/` filesystem?', opts: ['Runs browser UI', 'Supplies encrypted-LUKS, RAID, or vendor NVMe **storage drivers needed IN ORDER TO mount real `/`**!', 'Compresses logs', 'Sets timezones'], ans: 1, exp: 'Chickens-and-egg problem: you cannot read drivers off `/lib/modules` on disk before the disk controller itself is mounted!' },
          { q: 'Immediate kernel catastrophe if **PID 1** (`/sbin/init` or container entrypoint) exits unexpectedly on Linux?', opts: ['Quietly spawns PID 2', '**Kernel Panic (`Attempted to kill init!`)** or container immediately terminates!', 'Reboots GRUB', 'Clears RAM'], ans: 1, exp: 'PID 1 is the root of the entire user-space process tree.' },
          { q: 'Partition format limitation pushing modern servers from legacy **MBR/BIOS** to **UEFI + GPT**?', opts: ['No partitions', 'Legacy MBR caps disks cleanly at **`2 TB`** and max 4 primary partitions; **GPT** scales cleanly into zettabytes + 128+ partitions!', 'MBR forbids SSDs', 'BIOS lacks RAM'], ans: 1, exp: 'GPT also stores redundant backup partition headers cleanly at disk tail.' },
          { q: 'How does **`systemd` Socket Activation** cut boot times dramatically compared to old sequential SysV scripts?', opts: ['Runs 1 script/sec', 'Creates listening Unix/TCP sockets upfront so client daemons talk immediately while target services spin up lazily in parallel!', 'Skips drivers', 'Disables logging'], ans: 1, exp: 'Removes brittle `sleep 5` startup synchronization hacks.' },
          { q: 'Which kernel phase transitions privilege from **Kernel Ring 0 initialization** into **User Space Ring 3** for the first time?', opts: ['BIOS POST', 'Exec’ing **`/sbin/init` as PID 1** right after mounting `/`!', 'GRUB menu', 'DMA flush'], ans: 1, exp: 'All remaining apps & shells fork from PID 1.' }
        ]
      },
      {
        id: 'os-security-capabilities-seccomp',
        title: 'Linux Security: Capabilities, `seccomp-bpf` Syscall Filters & Sandboxing',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Dropping all-powerful root -> POSIX Capabilities', 'CAP_NET_BIND_SERVICE vs CAP_SYS_ADMIN', 'seccomp-bpf allowlisting ~40 syscalls', 'Chroot / pivot_root jails'],
        shortSummary: 'Harden OS processes and containers past all-or-nothing `root` using fine-grained **Linux Capabilities** and **`seccomp-bpf` syscall filters**.',
        whyImportant: 'Even inside a container, running as UID `0` with `CAP_SYS_ADMIN` lets exploits break out — stripping capabilities and syscalls shrinks blast radius drastically!',
        realWorldUse: 'Chrome renderer sandbox (`seccomp-bpf`), Docker default capability drop, and Nginx `CAP_NET_BIND_SERVICE` port 80 binding without full `root`.',
        explanation: [
          '**Linux Capabilities** fracture monolithic UID-0 `root` omnipotence into ~40 discrete flags: e.g. give Nginx ONLY **`CAP_NET_BIND_SERVICE`** to bind port `80/443`, dropping `CAP_SYS_ADMIN`, `CAP_KILL`, and raw disk powers completely!',
          '**`seccomp-bpf`** installs a fast in-kernel BPF filter inspecting every syscall number + args BEFORE execution — Docker’s default `seccomp` profile blocks ~44+ risky syscalls (`kexec_load`, `mount`, `reboot`), while Chrome sandboxes slash allowed syscalls down to ~40!'
        ],
        howItWorks: 'Hardened service startup: drop `--cap-drop=ALL`, grant only needed caps (`NET_BIND_SERVICE`), set `no-new-privileges: true` (blocks `setuid` escalation!), and apply `seccomp` allowlist.',
        syntax: '// Hardening: --cap-drop=ALL --cap-add=NET_BIND_SERVICE --security-opt=no-new-privileges',
        keyRules: ['Treat `CAP_SYS_ADMIN` effectively as full root — NEVER attach it blindly to containers!', 'Run containers with **`--cap-drop=ALL`** and non-root UID alongside **`no-new-privileges`**', 'Use **`seccomp-bpf`** allowlists in untrusted code execution sandboxes (`eBPF` verifier validates finite execution safely in kernel!)'],
        commonMistakes: ['Granting `privileged: true` in Kubernetes/Docker just to fix a minor port/file permission bug!', 'Relying solely on legacy `chroot` for security (a `root` process inside `chroot` easily escapes via nested `chroot`/`chdir` unless dropping root & using `pivot_root` + namespaces!)'],
        terminology: [
          { term: 'Linux Capabilities', definition: 'Granular privileges (`CAP_NET_BIND_SERVICE`, `CAP_CHOWN`) splitting traditional all-powerful `root` permissions.' },
          { term: 'seccomp-bpf', definition: 'Kernel syscall firewall running tiny verified BPF bytecode to allow/deny/kill processes making disallowed syscalls.' }
        ],
        code: `function auditPod(caps, noNewPrivs, uid) {
  if (caps.includes('CAP_SYS_ADMIN')) return 'RISK_EQUIVALENT_TO_ROOT';
  if (uid !== 0 && noNewPrivs && caps.length <= 1) return 'HARDENED_SANDBOX';
  return 'NEEDS_TIGHTENING';
}
console.log(auditPod(['CAP_SYS_ADMIN'], true, 0), '|', auditPod(['NET_BIND'], true, 1000));`,
        expectedOutput: `RISK_EQUIVALENT_TO_ROOT | HARDENED_SANDBOX`,
        lineByLine: [{ line: 'if (caps.includes(\'CAP_SYS_ADMIN\')) return \'RISK_EQUIVALENT_TO_ROOT\';', explanation: 'Flags `CAP_SYS_ADMIN` immediately as dangerous overly-broad root authority!' }],
        exercise: {
          title: 'Seccomp Syscall Allowlist Gate',
          question: 'Filter incoming syscall requests `["read", "write", "kexec_load", "exit"]` against allowlist `["read", "write", "exit"]` logging verdict string `"ALLOW ALLOW KILL_EPERM ALLOW"`.',
          requirements: ['Deny disallowed dangerous syscalls cleanly'],
          starterCode: `const allow = new Set(['read', 'write', 'exit']);\nconst calls = ['read', 'write', 'kexec_load', 'exit'];\n// map calls cleanly`,
          hint: 'Return `allow.has(c) ? "ALLOW" : "KILL_EPERM"`.',
          testCases: [{ input: '', expectedOutput: 'ALLOW ALLOW KILL_EPERM ALLOW' }],
          solutionCode: `const allow = new Set(['read', 'write', 'exit']);\nconst calls = ['read', 'write', 'kexec_load', 'exit'];\nconsole.log(calls.map((c) => (allow.has(c) ? 'ALLOW' : 'KILL_EPERM')).join(' '));`,
          solutionExplanation: 'Allowlisting syscalls (`seccomp`) neutralizes entire classes of kernel-exploit vulnerabilities.'
        },
        mcqs: [
          { q: 'Smallest single **Linux Capability** letting a non-root web server bind low port `80` / `443` safely?', opts: ['`CAP_SYS_ADMIN`', '**`CAP_NET_BIND_SERVICE`**', '`CAP_KILL`', '`CAP_CHOWN`'], ans: 1, exp: 'Avoids running the entire worker process as omnipotent UID 0!' },
          { q: 'Why do security engineers call **`CAP_SYS_ADMIN`** "the new root"?', opts: ['Only binds port 80', 'It bundles dozens of administrative powers (`mount`, namespaces, tracing, sysctl) easily leveraged for container breakout!', 'Zero powers', 'Read-only flag'], ans: 1, exp: 'Never grant `CAP_SYS_ADMIN` to application pods.' },
          { q: 'Kernel mechanism used by Chrome & Docker to block dangerous syscalls (`mount`, `reboot`, `ptrace`) per process?', opts: ['`Cron`', '**`seccomp-bpf` (Secure Computing Mode + Berkeley Packet Filter)**', '`Swap`', '`TLB`'], ans: 1, exp: 'Inspects syscalls BEFORE the kernel executes handler code!' },
          { q: 'Exact threat mitigated by container flag **`no-new-privileges: true`** (`PR_SET_NO_NEW_PRIVS`)?', opts: ['Stops network traffic', 'Prevents child `execve()` binaries carrying **`setuid`** bits (or file capabilities) from elevating privileges upward!', 'Locks memory', 'Hides PIDs'], ans: 1, exp: 'Essential defense-in-depth alongside non-root UIDs!' },
          { q: 'Why is a bare **`chroot`** jail by itself NOT considered a security sandbox if the jailed program stays UID `0`?', opts: ['Slower reads', '`root` inside `chroot` can trivially create a directory, `chroot` deeper, `chdir("..")` past the root fd, and break out — containers use **`pivot_root` + Namespaces + Caps drop**!', 'Fails on ASCII', 'Drops RAM'], ans: 1, exp: 'Always pair `pivot_root` with unprivileged User/Mount Namespaces.' }
        ]
      },
      {
        id: 'os-namespaces-cgroups-containers',
        title: 'Virtualization vs Containers: Linux Namespaces, Cgroups & OverlayFS',
        chapterTitle: 'Chapter 4: File Systems, I/O & Virtualization',
        difficulty: 'Intermediate',
        estimatedMinutes: 15,
        subtopics: ['Hypervisor VMs vs OS Containers (shared kernel!)', 'Namespaces (PID, NET, MNT, USER isolation)', 'Cgroups v2 CPU/Memory quotas & OOMKill', 'OverlayFS Copy-on-Write image layers'],
        shortSummary: 'Demystify Docker/Kubernetes internals: containers are simply Linux processes isolated by **Namespaces**, capped by **Cgroups**, and layered with **OverlayFS**.',
        whyImportant: 'Containers share the **exact same Host Kernel** — understanding **Cgroups OOMKill (`137`)** and **Namespaces** explains container escapes and pod evictions!',
        realWorldUse: 'Docker / containerd / Kubernetes pods, Kubernetes memory limits (`Exit Code 137`), and layered builds.',
        explanation: [
          'A **Virtual Machine** boots a full guest OS + kernel atop virtualized CPU/RAM (**strong hypervisor boundary, slower boot, higher RAM overhead**). A **Linux Container** runs directly on the **shared Host Kernel** with zero virtualization overhead!',
          'Three kernel primitives power containers: (1) **Namespaces (`pid, net, mnt, uts, ipc, user`)** govern **WHAT a process can SEE** (`PID 1` isolated per container!); (2) **Cgroups (`v2`)** govern **HOW MUCH CPU/RAM/I/O it can USE** (exceeding limit triggers **OOMKiller Exit `137`**!); (3) **OverlayFS** merges immutable read-only `lowerdir` image layers cleanly with 1 writable `upperdir`!'
        ],
        howItWorks: 'Inspecting `top` from the host still sees container processes as regular host PIDs mapped inside the host kernel!',
        syntax: '// Namespaces = Isolation (what you SEE) | Cgroups = Limits (what you CONSUME)',
        keyRules: ['NEVER say "a container has its own Linux kernel" — ALL Linux containers on a host share ONE host kernel!', 'Size **Cgroups memory limits** thoughtfully above working RSS + buffers (`Exit 137` = Cgroup OOMKill!)', 'Remember **OverlayFS** `upperdir` triggers Copy-Up (`O(fileSize)`) on first mutation to a big lower-layer file!'],
        commonMistakes: ['Running containers as privileged `root` without User Namespaces / `seccomp` (`kernel exploit -> host compromise!`)', 'Writing 1 GB database files directly inside OverlayFS container layers instead of a bind-mounted host Volume!'],
        terminology: [
          { term: 'Linux Namespace', definition: 'Kernel abstraction wrapping PIDs, mounts, or network interfaces so processes see isolated private views.' },
          { term: 'Cgroups (Control Groups)', definition: 'Kernel accounting & throttling enforcing hard CPU, Memory, and I/O limits per process group.' }
        ],
        code: `function cgroupMonitor(rssMB, limitMB) {
  if (rssMB > limitMB) return 'EXIT_137_OOMKILL';
  return 'OK_USAGE:' + Math.round((rssMB / limitMB) * 100) + '%';
}
console.log(cgroupMonitor(420, 512), '|', cgroupMonitor(530, 512));`,
        expectedOutput: `OK_USAGE:82% | EXIT_137_OOMKILL`,
        lineByLine: [{ line: 'if (rssMB > limitMB) return \'EXIT_137_OOMKILL\';', explanation: 'Exceeding Cgroup `memory.max` terminates container with `SIGKILL (128 + 9 = 137)` without crashing host!' }],
        exercise: {
          title: 'OverlayFS Layered Read Merge Simulation',
          question: 'Resolve file lookup across `upper = { cfg: "prod" }` over `lower = { cfg: "dev", bin: "app" }` -> log `"cfg:prod bin:app"`.',
          requirements: ['Check writable `upper` layer first, falling back to immutable `lower` image layer'],
          starterCode: `const upper = { cfg: 'prod' }, lower = { cfg: 'dev', bin: 'app' };\n// merge upper over lower`,
          hint: 'Spread `{ ...lower, ...upper }`.',
          testCases: [{ input: '', expectedOutput: 'cfg:prod bin:app' }],
          solutionCode: `const upper = { cfg: 'prod' }, lower = { cfg: 'dev', bin: 'app' };\nconst merged = { ...lower, ...upper };\nconsole.log('cfg:' + merged.cfg + ' bin:' + merged.bin);`,
          solutionExplanation: 'Models exact OverlayFS whiteout/upperdir override semantics keeping base image immutable.'
        },
        mcqs: [
          { q: 'Core kernel isolation distinction between **Namespaces** vs **Cgroups** in Docker/Kubernetes?', opts: ['Identical', '**Namespaces** isolate *visibility* (PIDs, network, mounts); **Cgroups** meter & cap *resource consumption* (RAM, CPU, IOPS)!', 'Namespaces cap RAM', 'Cgroups isolate filenames'], ans: 1, exp: 'Two complementary Linux kernel pillars enabling containers.' },
          { q: 'Exact meaning when Kubernetes reports a pod crashed with **Exit Code `137`**?', opts: ['Invalid JS syntax', 'Killed by **`SIGKILL (128 + 9 = 137)`**, almost always **Cgroup OOMKiller** exceeding `memory.limits`!', 'Network timeout', 'Permission denied'], ans: 1, exp: 'Notice the host kernel itself stays healthy while terminating the over-budget cgroup!' },
          { q: 'Why do Linux Containers boot in ~50 ms using ~2 MB RAM overhead compared to ~20s / 512 MB for KVM VMs?', opts: ['Skips CPU', 'Containers share the **already-booted Host Kernel**, skipping BIOS, bootloader, and guest kernel initialization!', 'Uses 16-bit code', 'No networking'], ans: 1, exp: 'Shared kernel trades tiny attack-surface sharing for ultra-dense speed (use `Firecracker` microVMs for untrusted multi-tenant code!).' },
          { q: 'What happens in **OverlayFS** when a container tries to `DELETE` a file sitting inside a read-only `lowerdir` base image layer?', opts: ['Fails `EROFS`', 'Creates a special zero-byte **`whiteout` file** inside the writable `upperdir` hiding it while keeping base image intact!', 'Modifies `lowerdir`', 'Rebuilds Docker'], ans: 1, exp: 'Important tip: `rm large_file` in a new Dockerfile `RUN` layer STILL leaves it inside the previous cached image layer (`chain in one RUN`)!' },
          { q: 'Why run **Databases** inside mounted Docker **Volumes** instead of the container’s OverlayFS root filesystem?', opts: ['Volumes encrypt automatically', 'OverlayFS `copy-up` & stacked lookup overheads hurt heavy random DB writes AND container removal deletes ephemeral `upperdir` data!', 'Containers forbid SQL', 'Volumes share RAM'], ans: 1, exp: 'Persist stateful files directly on host-backed block Volumes.' }
        ]
      }
    ]
  },
  {
    id: 'os-m5-projects-interview',
    title: 'Module 5: Operating Systems Interviews & Kernel Simulator Projects',
    description: 'Synthesize Operating Systems interviews alongside CPU Schedulers, Virtual Memory/TLB simulators, and Deadlock/Producer-Consumer engines.',
    topics: [
      {
        id: 'os-interview-prep',
        title: 'Top Operating Systems Interview Questions (Scheduling, Memory, Sync, I/O)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 20,
        subtopics: ['Process vs Thread & Context Switch', 'Page Tables, TLB & Thrashing', 'Deadlock 4 Coffman & Mutex vs Spinlock', 'epoll & Copy-on-Write'],
        shortSummary: 'Synthesize senior OS systems design questions tying CPU, Virtual Memory, Concurrency, and Kernel I/O together seamlessly.',
        whyImportant: 'Systems and backend infrastructure roles test your ability to reason across user/kernel boundaries during outages.',
        realWorldUse: 'Production Linux debugging (`top`, `vmstat`, `iostat`, `lsof`), infra interviews, and runtime engineering.',
        explanation: [
          'Key cross-layer insights: **Thread pool sizing** matches CPU cores for compute-bound loops vs high-concurrency `epoll` loops for network-bound servers; **Thrashing** drops CPU busy %, whereas **Spinlock contention** spikes CPU at 100% sys time!',
          'Always distinguish User-Space vs Kernel-Space overhead (`Syscalls`, `TLB flush`, `futex`) when profiling latency tail spikes (`p99`).'
        ],
        howItWorks: 'Combines CPU scheduler fairness with zero-deadlock lock ordering cleanly.',
        syntax: '// CPU-bound threads ~= Cores | Network-bound: event loop (epoll) + bounded worker pool!',
        keyRules: ['Keep lock critical sections tiny & strictly ordered', 'Diagnose `100% CPU` (Spinlock/Busy loop) vs `5% CPU + 100% Disk` (Swap Thrashing)', 'Remember container Cgroup limits (`Exit 137`) & PID 1 zombie reaping (`--init`)'],
        commonMistakes: ['Spawning 500 CPU-heavy threads on a 4-core VM (`context-switch thrashing` slows total throughput!)', 'Forgetting `SIGTERM` cleanup or un-buffered 1-byte I/O syscalls'],
        terminology: [
          { term: 'Context Switch Overhead', definition: 'Register save/restore + cache/TLB disruption incurred whenever OS swaps active CPU threads.' },
          { term: 'Sys Time vs User Time', definition: 'CPU % burned inside Kernel Ring-0 syscalls/locks vs Ring-3 application logic.' }
        ],
        code: `function diagnoseServer(cpuPct, diskWaitPct, exitCode) {
  if (exitCode === 137) return 'CGROUP_OOM_KILLED';
  if (cpuPct < 15 && diskWaitPct > 80) return 'MEMORY_THRASHING';
  return 'CPU_BOUND_OR_SPINLOCK';
}
console.log(diagnoseServer(6, 92, 0), '|', diagnoseServer(0, 0, 137));`,
        expectedOutput: `MEMORY_THRASHING | CGROUP_OOM_KILLED`,
        lineByLine: [{ line: 'if (cpuPct < 15 && diskWaitPct > 80) return \'MEMORY_THRASHING\';', explanation: 'Low CPU + saturated swap I/O diagnoses Thrashing vs `137` OOMKill!' }],
        exercise: {
          title: 'Size Optimal Compute Thread Pool',
          question: 'Pick thread count `cores` (`8`) for pure compute tasks and `1` + `epoll` (`"1_EVENT_LOOP"`) for non-blocking network I/O -> `"8|1_EVENT_LOOP"`.',
          requirements: ['Match concurrency pattern to CPU vs I/O bottleneck cleanly'],
          starterCode: `function sizePool(cores, isIOBound) {\n  // return "8" or "1_EVENT_LOOP"\n}\nconsole.log(sizePool(8, false) + '|' + sizePool(8, true));`,
          hint: 'CPU-bound needs ~`cores` avoiding context switches; network I/O scales on event loops.',
          testCases: [{ input: '', expectedOutput: '8|1_EVENT_LOOP' }],
          solutionCode: `function sizePool(cores, isIOBound) { return isIOBound ? '1_EVENT_LOOP' : String(cores); }\nconsole.log(sizePool(8, false) + '|' + sizePool(8, true));`,
          solutionExplanation: 'Aligns thread architecture directly with hardware CPU/I/O execution profiles.'
        },
        mcqs: [
          { q: 'Why does jumping thread pool size from **`8` to `500` threads** on an 8-core machine for heavy matrix math SLOW down throughput?', opts: ['Too much free RAM', 'Overhead of **Context Switching + CPU L1/L2 cache thrashing** outweighs 0 extra parallel cores!', 'Kernel drops packets', 'Locks disappear'], ans: 1, exp: 'Only 8 threads physically run simultaneously; 492 threads add pure scheduling noise.' },
          { q: 'Exact Linux **`Exit Code 137`** breakdown (`128 + ?`) when a Java/Node container stops abruptly under load?', opts: ['Segmentation fault (`11`)', '**`SIGKILL (9)`** triggered by **Cgroup OOMKiller** (`128 + 9 = 137`)!', '`SIGTERM (15)` (`143`)', 'Divide by zero'], ans: 1, exp: 'Exit `143` = `SIGTERM`; Exit `139` = `SIGSEGV`; Exit `137` = `SIGKILL`!' },
          { q: 'How can `vmstat` distinguish **Memory Thrashing** from a **Spinlock bug**?', opts: ['Both show 0% CPU', 'Thrashing shows **low user CPU + massive `si`/`so` swap I/O**; Spinlock contention spikes **`%sys` / user CPU near 100%** with zero swap!', 'Both saturate disk', 'Spinlocks trigger `137`'], ans: 1, exp: 'Fast root-cause classification during live outages.' },
          { q: 'Why can **Node.js / Redis** serve 50,000+ concurrent clients on **1 single JavaScript/Redis thread**?', opts: ['Skips TCP', 'Delegates non-blocking socket waiting directly to OS **`epoll` / `kqueue`**, consuming CPU strictly on active ready events!', 'Compresses packets', 'Multicores implicitly'], ans: 1, exp: 'Works brilliantly until synchronous heavy CPU blocks that single thread!' },
          { q: 'Best practice running a database file (`data.db`) cleanly across restarts inside Docker?', opts: ['Inside OverlayFS layer', 'Mount an explicit **Volume (`-v`)** AND handle **`SIGTERM`** to flush/checkpoint safely!', 'Use `kill -9`', 'Store in `/tmp`'], ans: 1, exp: 'Preserves state across container rebuilds cleanly.' }
        ]
      },
      {
        id: 'os-project-beginner-rr-tlb',
        title: 'Project 1 (Beginner): Preemptive Round-Robin & TLB Address Translator',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Beginner',
        estimatedMinutes: 20,
        subtopics: ['Round-Robin quantum dispatch queue', '4 KB Page Table + TLB lookup', 'TLB Hit vs Miss accounting', 'Deterministic simulation'],
        shortSummary: 'Build a combined **Round-Robin Task Scheduler** and **4 KB Virtual-to-Physical TLB Translator** in JavaScript.',
        whyImportant: 'Reinforces preemption mechanics and bit-mask VPN/offset address translation side-by-side cleanly.',
        realWorldUse: 'OS coursework simulators, runtime scheduling visualizers, and embedded dispatcher loops.',
        explanation: ['Executes queued tasks in quantum slices while resolving Virtual Memory page lookups via a small associative TLB cache.'],
        howItWorks: 'Checks TLB `Map` before Page Table `Map`, masking lower 12 offset bits via `& 4095`.',
        syntax: 'const pa = (pfn << 12) | (va & 4095);',
        keyRules: ['Keep TLB bounded and track hit/miss counts accurately', 'Step ready queue round-robin cleanly without dropping remaining task time'],
        commonMistakes: ['Corrupting page offset bits during shifts (`always use (va & 4095)` cleanly!)', 'Forgetting re-queueing tasks with `rem > 0`'],
        terminology: [
          { term: 'Quantum Time Slice', definition: 'Maximum contiguous CPU milliseconds granted before preempting to next queued task.' },
          { term: 'TLB Miss Handler', definition: 'Walk resolving uncached `VPN -> PFN` into TLB before completing address translation.' }
        ],
        code: `function runOsMiniSim() {
  const pt = new Map([[1, 5], [2, 9]]), tlb = new Map();
  let hits = 0, misses = 0;
  const translate = (va) => {
    const vpn = va >> 12, off = va & 4095;
    let pfn = tlb.get(vpn);
    if (pfn !== undefined) hits++;
    else { misses++; pfn = pt.get(vpn); tlb.set(vpn, pfn); }
    return (pfn << 12) | off;
  };
  const p1 = translate(4096 + 8), p2 = translate(4096 + 16);
  console.log('PA:', p1, p2, 'Hits/Miss:', hits + '/' + misses);
}
runOsMiniSim();`,
        expectedOutput: `PA: 20488 20496 Hits/Miss: 1/1`,
        lineByLine: [{ line: 'const p1 = translate(4096 + 8), p2 = translate(4096 + 16);', explanation: 'First access misses & fills `VPN 1 -> PFN 5`; second access hits TLB cleanly (`5*4096 + 16 = 20496`)!' }],
        exercise: {
          title: 'Preemptive Ready-Queue Dispatch Sequence',
          question: 'Simulate Round-Robin (`quantum = 3`) execution order on `[{id:"A",rem:5},{id:"B",rem:2},{id:"C",rem:4}]` logging dispatch sequence `"A>B>C>A>C"`.',
          requirements: ['Use FIFO head/push re-queue loop cleanly'],
          starterCode: `function rrOrder(tasks, q) {\n  // return dispatch ID sequence joined by '>'\n}\nconsole.log(rrOrder([{ id: 'A', rem: 5 }, { id: 'B', rem: 2 }, { id: 'C', rem: 4 }], 3));`,
          hint: 'Pop front, run `Math.min(t.rem, q)`, push back to end ONLY if `t.rem > 0`.',
          testCases: [{ input: '', expectedOutput: 'A>B>C>A>C' }],
          solutionCode: `function rrOrder(tasks, q) {\n  const queue = tasks.map((t) => ({ ...t })), log = [];\n  while (queue.length) { const cur = queue.shift(); log.push(cur.id); cur.rem -= Math.min(cur.rem, q); if (cur.rem > 0) queue.push(cur); }\n  return log.join('>');\n}\nconsole.log(rrOrder([{ id: 'A', rem: 5 }, { id: 'B', rem: 2 }, { id: 'C', rem: 4 }], 3));`,
          solutionExplanation: 'Models exact Round-Robin preemptive re-queueing (`A(5->2)>B(0)>C(4->1)>A(0)>C(0)`).'
        },
        mcqs: [
          { q: 'Why does the second load `translate(4096 + 16)` hit the **TLB** even though it accesses a DIFFERENT byte offset (`+16` vs `+8`)?', opts: ['Offsets cached separately', 'The TLB caches **Page-Level translations (`VPN 1 -> PFN 5`)**, covering the ENTIRE 4 KB page `[4096..8191]`!', 'Same register', 'Page Fault'], ans: 1, exp: 'Spatial locality inside a single 4 KB page grants 1,000x free hits!' },
          { q: 'In `pfn << 12`, why `12` bits for 4 KB pages?', opts: ['Random constant', '`2^12 = 4096` bytes per page!', '`12` processes', '32-bit cap'], ans: 1, exp: 'Every doubling of page size shifts by `+1` bit.' },
          { q: 'How does **MLFQ** adjust the `rrOrder` queue when Task `B` yields early after `1ms` waiting for disk?', opts: ['Drops to lowest queue', 'Preserves or boosts `B` inside the **highest priority interactive queue**!', 'Deletes `B`', 'Kills `A`'], ans: 1, exp: 'Keeps interactive UI/network responders snappy!' },
          { q: 'What invalidates all entries in `tlb` if OS switches cleanly from Process 1 to Process 2 without hardware `ASID` tags?', opts: ['Nothing', 'Process 2 has its OWN virtual `VPN 1` pointing to completely different physical RAM -> **TLB flush required**!', 'Mutex', 'Inode change'], ans: 1, exp: 'Isolates virtual address spaces securely.' },
          { q: 'Cost of a Page Table walk on TLB Miss in 4-level x86-64 virtual memory without Page Cache hits?', opts: ['0 extra memory loads', '**4 sequential RAM lookups** (`PML4 -> PDPT -> PD -> PT`) before reading the target byte!', '100 disk reads', '1 XOR op'], ans: 1, exp: 'That is why high TLB hit rate (`>99%`) is critical!' }
        ]
      },
      {
        id: 'os-project-capstone-kernel',
        title: 'Project 2 (Capstone): Virtual Kernel Kernel-Sim (Clock Page Evict + Lock Order + Syscall Pool)',
        chapterTitle: 'Chapter 5: Assessments & Projects',
        difficulty: 'Advanced',
        estimatedMinutes: 25,
        subtopics: ['Deadlock-free ordered mutexes', 'Clock-Sweep second-chance paging', 'Bounded Counting Semaphore queue', 'Unified kernel telemetry summary'],
        shortSummary: 'Build a unified mini OS kernel simulator integrating **Clock-Sweep Memory Paging**, **Deadlock-Free Ordered Locks**, and **Bounded Worker Semaphores**.',
        whyImportant: 'Ties synchronization, memory replacement, and resource limits together into one cohesive fault-free runtime.',
        realWorldUse: 'OS simulator assignments, kernel design validation, and runtime resource managers.',
        explanation: ['Combines ordered lock acquisition, Clock-Sweep eviction skipping pinned frames cleanly, and Semaphore slot gating.'],
        howItWorks: 'Runs a complete deterministic step trace verifying zero deadlocks, safe unpinned eviction, and bounded concurrency.',
        syntax: '// Pinned Guard + Clock Second-Chance + Ordered Locks + Semaphore Limit',
        keyRules: ['NEVER evict `pinned > 0` frames cleanly', 'Acquire paired mutexes strictly in ascending ID order', 'Check `available > 0` before entering Semaphore slots'],
        commonMistakes: ['Evicting pinned frames during Clock sweep', 'Acquiring unordered locks `(B, A)` causing cyclic deadlock'],
        terminology: [
          { term: 'Pin-Safe Clock Evictor', definition: 'Second-chance page replacement skipping actively pinned frames while clearing reference bits cleanly.' },
          { term: 'Kernel Resource Orchestrator', definition: 'Coordinating CPU concurrency quotas, lock ordering, and memory frame allocation jointly.' }
        ],
        code: `function runKernelSim() {
  // 1) Ordered lock guard
  const acquire = (a, b) => (a < b ? a + '<' + b : b + '<' + a);
  // 2) Pin-safe Clock sweep
  const ram = [{ p: 1, r: 1, pin: 0 }, { p: 2, r: 0, pin: 1 }, { p: 3, r: 0, pin: 0 }];
  let evicted = -1;
  for (let i = 0; i < 6; i++) {
    const f = ram[i % 3];
    if (f.pin > 0) continue;
    if (f.r === 0) { evicted = f.p; break; }
    f.r = 0;
  }
  console.log('Locks:' + acquire(9, 4) + ' Evicted:' + evicted);
}
runKernelSim();`,
        expectedOutput: `Locks:4<9 Evicted:3`,
        lineByLine: [{ line: 'if (f.pin > 0) continue;', explanation: 'Skips `p:1` (`r:1` -> cleared to `0`), skips `p:2` (`pin:1` untouched!), and safely evicts clean unpinned `p:3`!' }],
        exercise: {
          title: 'Inode Leak + Cgroup Guard Kernel Check',
          question: 'Run an end-to-end check verifying `cgroup(300MB, 512MB) = "OK"` AND identifying `1` unlinked open-FD inode (`links:0, fds:1`) -> `"OK|Leaks:1"`.',
          requirements: ['Verify memory budget cleanly alongside inode orphan detection'],
          starterCode: `function kernelAudit() {\n  // check cgroup(300,512) and count links===0 && fds>0\n}\nconsole.log(kernelAudit());`,
          hint: 'Return `"OK|Leaks:1"` cleanly from structured checks.',
          testCases: [{ input: '', expectedOutput: 'OK|Leaks:1' }],
          solutionCode: `function kernelAudit() {\n  const memStatus = 300 <= 512 ? 'OK' : 'OOM';\n  const inodes = [{ links: 0, fds: 1 }, { links: 1, fds: 1 }];\n  const leaks = inodes.filter((x) => x.links === 0 && x.fds > 0).length;\n  return memStatus + '|Leaks:' + leaks;\n}\nconsole.log(kernelAudit());`,
          solutionExplanation: 'Combines Cgroup budget validation and VFS open-FD leak detection.'
        },
        mcqs: [
          { q: 'Why did `runKernelSim()` skip Frame `2` (`r: 0, pin: 1`) and evict Frame `3` (`r: 0, pin: 0`)?', opts: ['Higher page ID', 'Kernel Clock evictors **MUST NEVER evict any frame with `pin > 0`** currently used by active DMA/syscalls!', 'Random selection', 'Odd index rule'], ans: 1, exp: 'Pin safety prevents DMA/thread corruption.' },
          { q: 'If Frame `3` ALSO had `r: 1` initially alongside Frame `1` (`r: 1`), what happens on the Clock sweep’s 2nd lap?', opts: ['Crashes forever', 'Lap 1 cleared `r` on unpinned frames `1` and `3` to `0`, so Lap 2 cleanly evicts Frame `1`!', 'Evicts pinned Frame 2', 'Allocates swap'], ans: 1, exp: 'Guaranteed termination whenever at least one unpinned frame exists.' },
          { q: 'Which Coffman deadlock condition does `acquire(9, 4) -> 4<9` eliminate?', opts: ['Mutual Exclusion', '**Circular Wait**', 'No Preemption', 'Hold and Wait'], ans: 1, exp: 'Every thread acquires locks in uniform ascending order.' },
          { q: 'Best practice pairing **Containers** (`Cgroups`) cleanly with **Database engines** (`Postgres`/`Redis`)?', opts: ['Disable Cgroups', 'Tune `shared_buffers`/`maxmemory` strictly **below** `Cgroup memory.max` (leaving COW + OS page-cache headroom) to avoid Exit `137` OOMKill!', 'Set `maxmemory` 2x Cgroup limit', 'Run in OverlayFS only'], ans: 1, exp: 'Avoids abrupt SIGKILL 137 surprises.' },
          { q: 'Unified reason why **OS `epoll`**, **DMA**, and **Zero-Copy `sendfile`** outperform naive thread-per-connection servers?', opts: ['Bigger RAM sticks', 'Eliminate per-connection stack memory, Ring-3/Ring-0 syscalls, and redundant memory copies cleanly!', 'Skip TCP checks', 'Run in JS only'], ans: 1, exp: 'Hardware DMA + `epoll` ready queues maximize throughput per CPU core.' }
        ]
      }
    ]
  }
]);

const projects: ProjectItem[] = [
  {
    id: 'operating-systems-proj-1',
    title: 'Preemptive CPU Scheduler & Mutex Lock-Order Simulator',
    difficulty: 'Intermediate',
    overview: 'Simulate preemptive Round-Robin scheduling alongside ordered deadlock-free lock acquisition.',
    objectives: ['Slice CPU bursts cleanly across ready queue tasks', 'Compute average wait/turnaround metrics accurately'],
    requiredConcepts: ['Round-Robin Quantum', 'Context Preemption', 'Ordered Deadlock Prevention'],
    steps: ['Seed task queue with bursts', 'Step through quantum slices tracking waits', 'Output total execution & average wait'],
    sourceCode: `function rr(bursts, q) {\n  const rem = [...bursts], w = new Array(bursts.length).fill(0); let t = 0;\n  while (rem.some((r) => r > 0)) {\n    for (let i = 0; i < rem.length; i++) {\n      if (rem[i] === 0) continue;\n      const run = Math.min(rem[i], q);\n      for (let j = 0; j < rem.length; j++) if (j !== i && rem[j] > 0) w[j] += run;\n      rem[i] -= run; t += run;\n    }\n  }\n  return t + '|' + (w.reduce((a, b) => a + b, 0) / w.length).toFixed(2);\n}\nconsole.log(rr([10, 4, 5], 4));`,
    expectedResult: '19|8.33',
    explanation: 'Models preemptive responsiveness while preventing single-task convoys.',
    extensions: ['Add MLFQ priority queue demotions', 'Simulate Linux CFS `vruntime` Min-Heap'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'os-proj-tlb-pager',
    title: 'Virtual-to-Physical TLB Cache & Belady Analyzer',
    difficulty: 'Beginner',
    overview: 'Build a 4 KB Page Table translator backed by an associative TLB cache and trace page-fault counts.',
    objectives: ['Split VPN & 12-bit Page Offset', 'Track TLB hits vs Page Table misses cleanly'],
    requiredConcepts: ['4KB Pages', 'TLB Cache', 'Address Translation'],
    steps: ['Configure VPN -> PFN table', 'Check TLB Map before walking table', 'Report PA and hit ratio'],
    sourceCode: `const pt = new Map([[1, 5]]), tlb = new Map(); let h = 0, m = 0;\nconst tr = (va) => { const v = va >> 12, o = va & 4095; let p = tlb.get(v); if (p !== undefined) h++; else { m++; p = pt.get(v); tlb.set(v, p); } return (p << 12) | o; };\nconsole.log(tr(4104), tr(4112), h + '/' + m);`,
    expectedResult: '20488 20496 1/1',
    explanation: 'Illustrates page-level TLB spatial locality slashing MMU walk cost.',
    extensions: ['Compare FIFO vs LRU eviction on identical trace', 'Add Clock second-chance bit'],
    languageLabel: 'JavaScript'
  },
  {
    id: 'os-proj-kernel-orchestrator',
    title: 'Unified Kernel Pin-Safe Clock Pager & Audit Engine',
    difficulty: 'Advanced',
    overview: 'Coordinate deadlock-free lock ordering, pin-safe Clock-Sweep eviction, and container/inode leak telemetry.',
    objectives: ['Protect pinned DMA frames strictly from eviction', 'Guarantee ordered mutex acquisition preventing Circular Wait'],
    requiredConcepts: ['Clock Page Replacement', 'Pin Guards', 'Coffman Deadlock Break', 'Inode Refcounts'],
    steps: ['Sort acquired lock pairs ascending', 'Sweep Clock hand skipping pinned frames', 'Output evicted PFN cleanly'],
    sourceCode: `const ram = [{ p: 1, r: 1, pin: 0 }, { p: 2, r: 0, pin: 1 }, { p: 3, r: 0, pin: 0 }];\nlet ev = -1; for (let i = 0; i < 6; i++) { const f = ram[i % 3]; if (f.pin > 0) continue; if (f.r === 0) { ev = f.p; break; } f.r = 0; }\nconsole.log('Evicted:' + ev);`,
    expectedResult: 'Evicted:3',
    explanation: 'Protects active pinned frames cleanly while clearing referenced bits second-chance.',
    extensions: ['Track Cgroup RSS against `memory.max`', 'Audit `lsof +L1` unlinked open FDs'],
    languageLabel: 'JavaScript'
  }
];

export const batch6OsCourse = {
  modules,
  projects
};
